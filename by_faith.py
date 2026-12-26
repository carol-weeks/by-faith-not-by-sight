#!/usr/bin/env python3
"""By Faith, Not by Sight: an accessible frontier role-playing game for GTK3.

Sara and James Michael the Second, both blind, fall in love in the 1800s, face
outlaws with the grace of God, marry, and raise Tanya and little James. The player
builds the story, 3 choices at a time, with mini games along the way.

For blind and sighted players: every choice is a button and a number key, and
everything is spoken by your screen reader or by the game's own voice.

Copyright (C) 2026 Carol and Josh (jhdrummer3). Licensed under the GNU AGPL version 3 or later.
"""
import json
import os
import re
import socket
import sys
import time

import gi

gi.require_version("Atk", "1.0")
gi.require_version("Gtk", "3.0")
gi.require_version("Gdk", "3.0")
from gi.repository import Atk, Gdk, Gio, GLib, Gtk  # noqa: E402

import app_voices  # noqa: E402
import bf_art  # noqa: E402
from bf_rules import Battle, DIFFICULTY, MiniGame, State  # noqa: E402
from bf_sound import Sounds  # noqa: E402
from bf_story import FOES, GAMES, SCENES  # noqa: E402

APP_NAME = "By Faith, Not by Sight"
VERSION = "2.1.1"
SLUG = "by-faith-not-by-sight"
SAVE = os.path.join(GLib.get_user_data_dir(), SLUG, "save.json")
SLOTS = [os.path.join(GLib.get_user_data_dir(), SLUG, f"save-{n}.json") for n in (1, 2, 3)]
SETTINGS = os.path.join(GLib.get_user_config_dir(), SLUG, "settings.json")
READER = re.compile(rb"(^|/)\.?(orca|linda)(-wrapped)?$|/[a-z0-9]{32}-(linda|orca)-\d[^/]*/")
DEFAULTS = dict(voice="auto", rate=175, sounds=True, music=True, volume=70, size=18, contrast=False, pictures=True)

HELP = """By Faith, Not by Sight is a story that you help to tell.

Every part of the story asks you a question, with 3 choices. Press 1, 2 or 3 to choose. Or press Tab to move through the choices and buttons, and Enter to choose. The game saves by itself after every scene.

The story remembers you. A carving, a song, a favorite place, a promise: the things you choose come back later, and in your ending.

Mini games: there are 21 along the way, with memory match, trivia, word hunt, a crossword and fill in the blank too. You can play them all by ear. Before each one you can play it, play a shorter and easier one, or go on with the story. You can't lose a mini game. After a mini game you can play it again for fun. To play any of them at any time, choose More on the title page, and then Mini games.

Keys:
R: repeat this page.
L: in a mini game, hear the sounds again.
T: hear your health, grace, virtues and bag.
J: read your journal, the story so far.
P: describe the picture. Each new picture is also described after the story. You can turn that off in settings.
M: turn the music on or off.
Escape: stop speaking.
F1 or H: this help.
F2: settings, for the voice, sounds, text size and colors.
S or Control S: save your story in one of three places. Control N: go to the title page. Control Q: quit.

Battles: Sara and James take turns, and then the outlaw moves. There are two ways to win. Bring the outlaw's strength down to nothing with your cane and staff, or bring the outlaw's anger down to nothing by speaking peace. Outlaws you make peace with may help you later.
Each turn shows 3 choices at most. Strike and Speak peace come first. The last choice, More, says which actions are on the next page, like More: Listen and Guard. The last page has Back to the first choices.

Listen to learn what an outlaw will do next. If the outlaw will charge, guard. If the outlaw is having second thoughts, speak peace. Praying gives you grace, and grace lets you sing hymns that heal, or pray the great prayer, Amazing Grace.

You can't lose the game. If Sara and James fall, they can always get up and try again.

Your choices build faith, courage, wisdom and love. The one that grows the most decides which of the four endings you get."""


def screen_reader_running():
    """True when Linda or Orca is running."""
    for pid in os.listdir("/proc") if os.path.isdir("/proc") else ():
        if pid.isdigit():
            try:
                with open(f"/proc/{pid}/cmdline", "rb") as f:
                    args = f.read(4096).split(b"\0")[:5]
            except OSError:
                continue
            if any(READER.search(a) for a in args):
                return True
    return False


def screen_reader_can_reach_us():
    """False when the accessibility bus is broken, so a screen reader can't read this window."""
    try:
        bus = Gio.bus_get_sync(Gio.BusType.SESSION)
        addr = bus.call_sync("org.a11y.Bus", "/org/a11y/bus", "org.a11y.Bus", "GetAddress", None, None,
                             Gio.DBusCallFlags.NONE, 2000).unpack()[0]
    except GLib.Error:
        return False
    m = re.match(r"unix:path=([^,;]+)", addr)
    if not m:
        return bool(addr)
    with socket.socket(socket.AF_UNIX) as s:
        s.settimeout(2)
        try:
            s.connect(m.group(1))
        except OSError:
            return False
    return True


def label(widget, name, description=""):
    """Tell screen readers what a control is called, and what it is for."""
    acc = widget.get_accessible()
    acc.set_name(name)
    if description:
        acc.set_description(description)


def write_file(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path + ".tmp", "w", encoding="utf-8") as f:
        f.write(text)
    os.replace(path + ".tmp", path)


def spoken_end(words):
    """Words with one full stop at the end, also when they end in a quote."""
    return words if words.endswith(('."', '?"', '!"')) else words.rstrip('.') + '.'


class Game(Gtk.ApplicationWindow):
    def __init__(self, app):
        super().__init__(application=app, title=APP_NAME, default_width=900, default_height=780)
        self.cfg = dict(DEFAULTS)
        try:
            with open(SETTINGS, encoding="utf-8") as f:
                got = json.load(f)
            self.cfg.update({k: got[k] for k in DEFAULTS if type(got.get(k)) is type(DEFAULTS[k])})
        except (OSError, ValueError, AttributeError):
            pass
        running = screen_reader_running()
        self.reader = running and screen_reader_can_reach_us()
        self.cut_off = running and not self.reader
        self.speech = None
        self.sounds = Sounds()
        self.state = None
        self.battle = self.mini = None
        self.page = None            # what is on the screen now
        self.options = []
        self.css = Gtk.CssProvider()
        Gtk.StyleContext.add_provider_for_screen(Gdk.Screen.get_default(), self.css, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION)

        outer = Gtk.Box(orientation=Gtk.Orientation.VERTICAL)
        self.add(outer)
        self.picture = Gtk.DrawingArea(height_request=210)
        self.picture.connect("draw", self.on_draw)
        self.picture.set_can_focus(True)
        for sig in ("focus-in-event", "focus-out-event"):
            self.picture.connect_after(sig, lambda w, _e: w.queue_draw())
        self.picture.connect("focus-in-event", self.on_focus)
        outer.pack_start(self.picture, False, False, 0)
        self.art = "sunrise"
        self.described = None       # the picture described last
        self.picture.get_accessible().set_role(Atk.Role.IMAGE)
        self.scroll = Gtk.ScrolledWindow(hscrollbar_policy=Gtk.PolicyType.NEVER, can_focus=False)
        label(self.scroll, "Story page")
        outer.pack_start(self.scroll, True, True, 0)
        self.holder = Gtk.Box(orientation=Gtk.Orientation.VERTICAL)
        self.scroll.add(self.holder)
        self.holder.set_focus_vadjustment(self.scroll.get_vadjustment())
        bar = Gtk.Box(spacing=6, margin=8)
        label(bar, "Game tools")
        bar.get_accessible().set_role(Atk.Role.TOOL_BAR)
        for text, fn, name, key in (("Sa_ve (S)", self.save_page, "Save your story", "S"),
                                    ("_Repeat (R)", self.repeat, "Repeat this page", "R"),
                                    ("S_tatus (T)", self.show_status, "Status: health, grace and bag", "T"),
                                    ("_Journal (J)", self.show_journal, "Journal: the story so far", "J"),
                                    ("_Picture (P)", self.show_picture, "Describe the picture", "P"),
                                    ("_Help (F1)", self.show_help, "Help: how to play", "F1"),
                                    ("Settin_gs (F2)", self.show_settings, "Settings: voice, sound and text size", "F2")):
            b = Gtk.Button(label=text, use_underline=True)
            label(b, name, f"Shortcut key: {key}")
            b.connect("clicked", lambda _b, f=fn: f())
            b.connect("focus-in-event", self.on_focus)
            bar.pack_start(b, True, True, 0)
        outer.pack_end(bar, False, False, 0)
        self.connect("key-press-event", self.on_key)
        self.connect("destroy", lambda *a: (self.hush(), self.sounds.stop_all()))
        self.apply_settings()
        self.show_all()
        self.title_page()

    # ------------------------------------------------------------ speech
    @property
    def own_voice(self):
        # a screen reader that can't reach the game would leave its user in silence, so then always talk
        return self.cut_off or self.cfg["voice"] == "on" or (self.cfg["voice"] == "auto" and not self.reader)

    def hush(self):
        if self.speech:
            self.speech.terminate()
            self.speech = None

    def say(self, text):
        self.hush()
        if self.own_voice:
            self.speech = app_voices.start(text, self.cfg["rate"])
        else:
            acc = self.get_accessible()
            try:
                acc.emit("announcement", text)
            except TypeError:
                pass

    def on_focus(self, w, _e):
        if self.own_voice and not self.building:
            acc = w.get_accessible()
            kind = ", button. " if isinstance(w, Gtk.Button) else ". "
            self.say(acc.get_name() + kind + (acc.get_description() or ""))
        return False

    # ------------------------------------------------------------- pages
    building = False

    def show_page(self, title, text, options, art=None, sound=None, music=False, quiet=False, mc=0, wait=0):
        """Show a page. options: [(label, function)].
        mc: how many of the options, from the first, are answers of a multiple choice.
        wait: how long the game's own voice lets sounds be heard first, in milliseconds."""
        if not quiet:
            self.page = (title, text, options, art)
        self.options = options
        new_art = (art or self.art) != self.described
        self.art = art or self.art
        if new_art and self.cfg["pictures"] and not quiet:
            # describe each new picture as part of the page, after the story
            self.described = self.art
            text += "\n\nPicture: " + bf_art.ART[self.art][3]
            self.page = (title, text, options, self.art)
        self.picture.queue_draw()
        acc = self.picture.get_accessible()
        acc.set_name("Picture: " + bf_art.ART[self.art][3])
        choices = " ".join(f"{i}: {spoken_end(lab)}" for i, (lab, _f) in enumerate(options, 1))
        if mc:
            ways = " ".join(f"{i}: {spoken_end(lab)}" for i, (lab, _f) in enumerate(options[mc:], mc + 1))
            choices = (f"Multiple choice. Pick 1 of {mc}. "
                       + " ".join(f"{i}: {spoken_end(lab)}" for i, (lab, _f) in enumerate(options[:mc], 1))
                       + (f" Or {ways}" if ways else ""))
        elif len(options) > 1:
            choices = "Choices. " + choices
        self.spoken = f"{title}. {text}\n\n{choices}"
        self.building = True
        self.set_title(APP_NAME if title == APP_NAME else f"{title} - {APP_NAME}")
        # a new box each time, so a screen reader reads the new page when it gets the focus
        for c in self.holder.get_children():
            c.destroy()
        box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=10, margin=18)
        head = Gtk.Label(label=title, xalign=0, wrap=True)
        head.get_style_context().add_class("heading")
        head.get_accessible().set_role(Atk.Role.HEADING)
        box.pack_start(head, False, False, 0)
        story = Gtk.Label(label=text, xalign=0, wrap=True, selectable=True, can_focus=True)
        story.set_max_width_chars(80)
        story.get_style_context().add_class("story")
        story.get_accessible().set_name(self.spoken)
        box.pack_start(story, False, False, 0)
        choices_box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=10)
        label(choices_box, f"Multiple choice. Pick 1 of {mc}." if mc else "Choices")
        box.pack_start(choices_box, False, False, 0)
        if mc:
            mc_head = Gtk.Label(label=f"Multiple choice. Pick 1 of {mc}:", xalign=0, wrap=True)
            mc_head.get_style_context().add_class("story")
            choices_box.pack_start(mc_head, False, False, 0)
        for i, (lab, fn) in enumerate(options, 1):
            if mc and i == mc + 1:
                choices_box.pack_start(Gtk.Label(label="Or:", xalign=0), False, False, 0)
            num = f"{i}. " if i <= 9 else ""
            b = Gtk.Button()
            lw = Gtk.Label(label=num + lab, xalign=0, wrap=True)
            b.add(lw)
            if mc and i <= mc:
                about = f"Answer {i} of {mc}."
            elif mc:
                about = ""
            else:
                about = f"Choice {i} of {len(options)}." if len(options) > 1 else ""
            label(b, num + lab, about)
            b.get_style_context().add_class("choice")
            b.connect("clicked", lambda _b, k=i - 1: self.pick(k))
            b.connect("focus-in-event", self.on_focus)
            choices_box.pack_start(b, False, False, 0)
        self.holder.pack_start(box, True, True, 0)
        box.show_all()
        self.story = story
        self.scroll.get_vadjustment().set_value(0)
        story.grab_focus()
        story.select_region(0, 0)
        self.building = False
        self.sounds.play(sound)
        if music:
            self.sounds.play_music()
        if self.own_voice:
            # let a sound effect be heard first
            GLib.timeout_add(wait or (700 if sound else 50), self.speak_page, story)

    def speak_page(self, story):
        if story is self.story:
            self.say(self.spoken)
        return False

    def pick(self, k):
        if 0 <= k < len(self.options):
            self.hush()
            fn = self.options[k][1]
            self.options = []        # one press, one choice
            self.sounds.play("click")
            fn()

    def repeat(self):
        if self.own_voice:
            self.say(self.spoken)
        else:
            # leaving and coming back makes the screen reader read it all again
            self.set_focus(None)
            self.story.grab_focus()
            self.story.select_region(0, 0)
            self.say(self.spoken)

    def back(self):
        title, text, options, art = self.page
        self.show_page(title, text, options, art)

    def side_page(self, title, text, options=(), sound=None):
        self.show_page(title, text, [*options, ("Go back", self.back)], quiet=True, sound=sound)

    # ------------------------------------------------------------- title
    def title_page(self):
        self.battle = self.mini = None
        opts = [("Begin a new story", self.new_page), ("More: mini games, saved stories and quit", self.more_page)]
        if os.path.exists(SAVE):
            opts.insert(0, ("Continue your story", self.load))
        else:
            opts.insert(1, ("How to play", self.show_help))
        self.show_page(APP_NAME, "A story of love, faith and courage in the 1800s. You help to tell it.\n\n"
                       "Sara and James are both blind. Together they will face outlaws, find love, play a great many games, and walk by the grace of God.\n\n"
                       "\"For we walk by faith, not by sight.\" Second Corinthians 5:7.", opts, "sunrise", music=True)

    def more_page(self):
        self.show_page("More", "What would you like to do? Help and settings are on the buttons at the bottom, or press F1 and F2. Control N brings you back to the title page.",
                       [("Play a mini game", self.porch), ("Open a story you saved", self.load_page), ("Quit", self.close)], "sunrise")

    def new_page(self, sure=False):
        if os.path.exists(SAVE) and not sure:
            self.show_page("A New Story", "You already have a story under Continue. A new one will replace it. Stories in your three save places are kept.",
                           [("Begin a new story anyway", lambda: self.new_page(True)), ("Go back, and keep my story", self.title_page)])
            return
        self.show_page("A New Story", "How hard should the battles be?", [(lab, lambda k=k: self.new(k)) for k, (lab, _m) in DIFFICULTY.items()])

    # -------------------------------------------------------- mini games
    def porch(self, page=0):
        """Every mini game, 2 at a time, and a button for the next ones."""
        keys = list(GAMES)
        pages = [keys[i:i + 2] for i in range(0, len(keys), 2)]
        nxt = (page + 1) % len(pages)
        opts = [(GAMES[k]["name"], lambda k=k: self.mini_intro(k, page)) for k in pages[page]]
        opts.append((("More: " if nxt else "Back to the first games: ") + " and ".join(GAMES[k]["name"] for k in pages[nxt]), lambda: self.porch(nxt)))
        self.show_page("Mini Games", f"Page {page + 1} of {len(pages)}. Play as often as you like. Control N goes back to the title page.", opts, "home")

    def mini_intro(self, key, page):
        art = next(sc["art"] for sc in SCENES.values() if sc.get("game") == key)
        weave = GAMES[key]["type"] == "weave"
        self.show_page(GAMES[key]["name"], GAMES[key]["how"] + self.again_tip(GAMES[key]),
                       [("Begin" if weave else "Play", lambda: self.mini_start(key, False, art, page)),
                        ("Choose for me, and let me hear it" if weave else "Play a shorter, easier game", lambda: self.mini_start(key, None if weave else True, art, page)),
                        ("Go back to the mini games", lambda: self.porch(page))], art)

    @staticmethod
    def again_tip(spec):
        heard = spec["type"] in ("cue", "tune", "seek", "maze", "match") or any(r[2] for r in spec.get("rounds", ()) if spec["type"] == "quiz")
        return "" if not heard else " Press L to hear the sounds again."

    def mini_start(self, key, short, art, page=None):
        """short: an easier game. None: let the game choose every piece by itself.
        page: the page of the mini game list, or None when this is part of the story."""
        self.mini = MiniGame(key, bool(short))
        self.mini_art, self.mini_page, self.mini_short = art, page, short
        if short is None:
            while not self.mini.over:
                self.mini.pick(self.mini.rng.randrange(3))
            self.mini_end("")
        else:
            self.mini_turn("")

    def mini_turn(self, before):
        m = self.mini
        where = f"{m.at + 1} of {m.total}. " if m.type not in ("tune", "seek", "maze", "match") else ""
        self.show_page(m.spec["name"], (before + "\n\n" if before else "") + where + m.text,
                       [(o, lambda i=i: self.mini_pick(i)) for i, o in enumerate(m.options)], self.mini_art, mc=len(m.options),
                       wait=700 + 650 * len(m.sounds) if m.sounds else 450)
        self.turn_sounds(450)

    def turn_sounds(self, start=0):
        """Play the sounds of this turn, one after another."""
        for i, snd in enumerate(self.mini.sounds):
            GLib.timeout_add(start + 650 * i + 1, self.play_turn, snd, self.story)

    def listen_again(self):
        if self.mini and self.mini.sounds:
            self.hush()
            self.turn_sounds()
        else:
            self.say("There are no sounds to hear again on this page.")

    def play_turn(self, snd, story):
        """A sound of a mini game turn, unless the player is already further on."""
        if story is self.story:
            self.sounds.play(snd)
        return False

    def mini_pick(self, i):
        say, sound = self.mini.pick(i)
        self.sounds.play(sound)
        if self.mini.over:
            self.mini_end(say)
        else:
            self.mini_turn(say)

    def mini_end(self, before):
        m = self.mini
        self.mini = None
        text = (before + "\n\n" if before and m.type != "weave" else "") + m.result()
        again = lambda: self.mini_start(m.key, self.mini_short, self.mini_art, -1 if self.mini_page is None else self.mini_page)  # noqa: E731
        if self.mini_page is None:       # part of the story: the reward, only once
            reward = self.state.finish_game(m)
            self.saved = self.state.dumps()
            self.save()
            text += "\n\n" + reward if reward else ""
        elif self.mini_page == -1 and m.type == "weave":     # made again: the story remembers the newest one
            self.state["words"][m.spec["word"]] = m.story()
            self.saved = self.state.dumps()
            self.save()
        if self.mini_page in (None, -1):
            opts = [("Go on with the story", self.go), ("Make a different one" if m.type == "weave" else "Play it again, just for fun", again)]
        else:
            opts = [("Play it again", again), ("Go back to the mini games", lambda p=self.mini_page: self.porch(p)), ("Go to the title page", self.title_page)]
        self.show_page(m.spec["name"], text, opts, self.mini_art, "victory" if m.perfect else "right")

    def mini_skip(self):
        self.state.skip_game()
        self.go()

    def new(self, difficulty):
        self.state = State(difficulty)
        self.go()

    def load(self, path=SAVE):
        try:
            with open(path, encoding="utf-8") as f:
                self.state = State.loads(f.read())
        except (OSError, ValueError, TypeError, KeyError):
            # keep the damaged file, in case somebody can mend it
            try:
                os.replace(path, path + ".damaged")
            except OSError:
                pass
            self.show_page("Your Saved Story", "I'm sorry, your saved story could not be opened.", [("Go to the title page", self.title_page)])
            return
        self.go("Welcome back.")

    @staticmethod
    def slot_text(n):
        """What is in save place n."""
        try:
            with open(SLOTS[n], encoding="utf-8") as f:
                s = State.loads(f.read())
            when = time.strftime("%B %d at %I:%M %p", time.localtime(os.path.getmtime(SLOTS[n]))).replace(" 0", " ")
            return f"{SCENES[s['node']]['title']}, level {s['level']}, saved {when}"
        except FileNotFoundError:
            return "empty"
        except (OSError, ValueError, TypeError, KeyError):
            return "cannot be read"

    def save_page(self):
        if not self.state:
            self.side_page("Save Your Story", "There is no story to save yet. Begin or continue a story first.")
            return
        extra = " You are in a battle, so this will save from the start of the battle." if self.battle else " You are in a mini game, so this will save from the start of the mini game." if self.mini and self.state else ""
        self.side_page("Save Your Story", "Choose a place to save. The game also saves by itself after every scene." + extra,
                       [(f"Save place {n + 1}: {self.slot_text(n)}", lambda n=n: self.save_slot(n)) for n in range(len(SLOTS))])

    def save_slot(self, n, sure=False):
        if os.path.exists(SLOTS[n]) and not sure:
            self.side_page("Replace It?", f"Save place {n + 1} already has a story: {self.slot_text(n)}. Replace it with this one?",
                           [("Yes, replace it", lambda: self.save_slot(n, True)), ("No, choose another place", self.save_page)])
            return
        try:
            write_file(SLOTS[n], self.saved)
        except OSError as e:
            self.side_page("Not Saved", f"Your story could not be saved. {e.strerror}.")
            return
        self.side_page("Saved", f"Your story is saved in place {n + 1}. To come back to it, choose Open a story you saved, on the title page.", sound="right")

    def load_page(self):
        opts = [(f"Place {n + 1}: {self.slot_text(n)}", lambda p=p: self.load(p)) for n, p in enumerate(SLOTS) if os.path.exists(p)]
        if not opts:
            self.show_page("Open a Saved Story", "You have not saved a story in one of the three places yet. Press S while you play to save one.", [("Go to the title page", self.title_page)])
            return
        self.show_page("Open a Saved Story", "Which story would you like to open? It will become the story under Continue.", opts + [("Go back", self.title_page)])

    def save(self):
        try:
            write_file(SAVE, self.saved)
        except OSError as e:
            self.say(f"Your story could not be saved. {e.strerror}.")

    # ------------------------------------------------------------- story
    def go(self, before="", tries=0):
        """Show the scene the story is at."""
        s = self.state
        sc = SCENES[s["node"]]
        # the save is made before entering, so loading it enters the scene properly
        self.saved = s.dumps()
        self.save()
        self.battle = self.mini = None
        text = s.enter(s["node"])
        if sc["kind"] == "battle":
            self.start_battle(before, tries)
        elif sc["kind"] == "game":
            spec = GAMES[sc["game"]]
            weave = spec["type"] == "weave"
            opts = [("Begin" if weave else "Play", lambda: self.mini_start(sc["game"], False, sc["art"])),
                    ("Choose for me, and let me hear it" if weave else "Play a shorter, easier game", lambda: self.mini_start(sc["game"], None if weave else True, sc["art"])),
                    (sc["skip"], self.mini_skip)]
            self.show_page("Mini Game: " + sc["title"], (before + "\n\n" if before else "") + text + "\n\nHow to play: " + spec["how"] + self.again_tip(spec), opts, sc["art"], sc["sound"], mc=3)
        else:
            opts = [(s.fill(c["label"]), lambda i=i: self.choose(i)) for i, c in s.menu()]
            mc = len(opts)
            if sc.get("ending"):
                opts, mc = [("Go to the title page", self.title_page)], 0
            self.show_page(sc["title"], (before + "\n\n" if before else "") + text, opts, sc["art"], sc["sound"], sc.get("music", False), mc=mc)

    def choose(self, i):
        self.go(self.state.choose(i))

    # ------------------------------------------------------------ battle
    def start_battle(self, before, tries):
        self.before_battle = self.saved
        self.tries = tries
        sc = SCENES[self.state["node"]]
        self.battle = Battle(self.state, sc["foe"], sc["party"], tries=tries)
        f = FOES[sc["foe"]]
        self.battle_page((before + "\n\n" if before else "") + f"{sc['text']} You face {f['name']}, {f['about']}", sc["sound"])

    def battle_page(self, text, sound=None, page=0):
        """One turn of a battle: never more than 3 choices. More opens the next page."""
        b = self.battle
        sc = SCENES[self.state["node"]]
        opts = []
        for kind, val, lab in b.menu_page(page):
            if kind == "act":
                opts.append((lab, lambda a=val: self.act(a)))
            else:
                opts.append((lab, lambda p=val: self.battle_page("", page=p)))
        title = f"{b.actor}'s turn" + (", more choices" if page else "")
        self.show_page(title, (f"{text}\n\n" if text else "") + f"{b.status()}\n\nWhat will {b.actor} do?", opts, sc["art"], sound, mc=len(opts))

    def act(self, action):
        b = self.battle
        results = b.act(action)
        delay = 0
        for _t, snd in results:
            if snd:
                GLib.timeout_add(delay + 1, self.play_once, snd)
                delay += 350
        text = " ".join(t for t, _s in results)
        if b.result in ("won", "peace"):
            reward = b.finish()
            self.state.move(SCENES[self.state["node"]]["win"])
            self.saved = self.state.dumps()
            self.save()
            self.battle = None
            self.show_page("Peace!" if b.result == "peace" else "Victory!", f"{text}\n\n{reward}", [("Go on", self.go)], sound="victory")
        elif b.result == "lost":
            self.battle = None
            self.show_page("Fallen, but Not Forsaken", f"{text}\n\nSara and James are down. But \"My grace is sufficient for thee: for my strength is made perfect in weakness.\" "
                           "They can rise and try again, and it will be a little easier.",
                           [("Rise, and try again", self.retry), ("Go to the title page", self.title_page)], sound="pray")
        else:
            self.battle_page(text)

    def play_once(self, snd):
        self.sounds.play(snd)
        return False

    def retry(self):
        self.state = State.loads(self.before_battle)
        self.state.heal(999)
        self.state.add_grace(99)
        self.go("By the grace of God, you rise.", self.tries + 1)

    # -------------------------------------------------------- side pages
    def show_status(self):
        if not self.state:
            self.side_page("Status", "Your story has not begun yet.")
        else:
            extra = self.battle.status() + "\n\n" if self.battle else ""
            self.side_page("Status", extra + self.state.status())

    def show_journal(self):
        lines = self.state["journal"] if self.state else []
        self.side_page("Your Journal", "\n".join(lines) or "Nothing has happened yet.")

    def show_picture(self):
        self.side_page("The Picture", bf_art.ART[self.art][3])

    def show_help(self):
        self.side_page("How to Play", HELP)

    # ---------------------------------------------------------- settings
    def apply_settings(self):
        c = self.cfg
        self.sounds.on, self.sounds.music_on, self.sounds.volume = c["sounds"], c["music"], c["volume"] / 100
        if not c["music"]:
            self.sounds.stop_music()
        size = max(10, min(48, c["size"]))
        if c["contrast"]:
            look = ("window, dialog, box, scrolledwindow, viewport { background: #000; } label, checkbutton { color: #ff0; } "
                    "button { background: #000; color: #ff0; border: 2px solid #ff0; } button:focus, label:focus { outline: 4px solid #fff; } "
                    "button:focus { background: #330; }")
        else:
            look = (".heading { color: #6b2d0f; } window { background: #fbf4e4; } .story { color: #241507; } .choice { background: #fffaf0; color: #241507; } "
                    "button:focus, label:focus { outline: 3px solid #1a4fa0; } .choice:focus { background: #dbe8ff; }")
        self.css.load_from_data(f"* {{ font-size: {size}px; text-shadow: none; }} .heading {{ font-size: {int(size * 1.5)}px; font-weight: bold; }} "
                                f".choice {{ padding: 8px 12px; background-image: none; }} button {{ background-image: none; }} {look}".encode())

    def save_settings(self):
        self.apply_settings()
        try:
            write_file(SETTINGS, json.dumps(self.cfg))
        except OSError:
            pass

    def show_settings(self):
        self.hush()
        d = Gtk.Dialog(title="Settings", transient_for=self, modal=True)
        label(d.add_button("_Close", Gtk.ResponseType.CLOSE), "Close settings")
        box = d.get_content_area()
        box.set_spacing(10)
        box.set_border_width(16)

        def put(key, v):
            self.cfg[key] = v
            self.save_settings()

        def row(text, w):
            r = Gtk.Box(spacing=8)
            lab = Gtk.Label(label=text, use_underline=True, xalign=0)
            lab.set_mnemonic_widget(w)
            r.pack_start(lab, True, True, 0)
            r.pack_start(w, False, False, 0)
            box.pack_start(r, False, False, 0)

        box.pack_start(Gtk.Label(label="The game's own voice:", xalign=0), False, False, 0)
        first = None
        for k, t, what in (("auto", "_Automatic", "The game talks only when no screen reader can read it"),
                           ("on", "Always o_n", "The game always talks"), ("off", "Always o_ff", "The game talks only if your screen reader stops working with it")):
            rb = Gtk.RadioButton.new_with_mnemonic_from_widget(first, t)
            first = first or rb
            label(rb, "The game's own voice: " + t.replace("_", "").lower(), what)
            rb.set_active(k == self.cfg["voice"])
            rb.connect("toggled", lambda w, k=k: w.get_active() and put("voice", k))
            box.pack_start(rb, False, False, 0)
        # plain buttons, because screen readers can't always read a GTK drop-down list
        names = app_voices.voices()
        ids = [v for v, _n in names]
        voices = Gtk.Box(spacing=8)
        shown = Gtk.Label(xalign=0)
        voices.pack_start(shown, True, True, 0)
        buttons = []

        def show_voice():
            v = app_voices.get_voice()
            name = names[ids.index(v)][1] if v in ids else "not chosen"
            shown.set_text("Voice for all my apps: " + name)
            for w, what in buttons:
                label(w, what, f"Voice for all my apps is now {name}")

        def change_voice(step):
            v = app_voices.get_voice()
            k = (ids.index(v) + step) % len(ids) if v in ids else 0
            app_voices.set_voice(ids[k])
            show_voice()
            self.hush()
            self.speech = app_voices.start(f"{names[k][1]}. Hello, this is my voice.", self.cfg["rate"])

        for text, what, step in (("Pre_vious voice", "Previous voice", -1), ("Ne_xt voice", "Next voice", 1)):
            w = Gtk.Button(label=text, use_underline=True)
            w.connect("clicked", lambda _w, s=step: change_voice(s))
            buttons.append((w, what))
            voices.pack_start(w, False, False, 0)
        show_voice()
        box.pack_start(voices, False, False, 0)
        for key, text, lo, hi, step in (("rate", "Speaking s_peed:", 80, 400, 10), ("volume", "Sound v_olume:", 0, 100, 5), ("size", "Text si_ze:", 10, 48, 2)):
            sp = Gtk.SpinButton.new_with_range(lo, hi, step)
            sp.set_value(self.cfg[key])
            label(sp, text.replace("_", "").rstrip(":"), f"From {lo} to {hi}. Use the Up and Down arrow keys.")
            sp.connect("value-changed", lambda w, k=key: put(k, w.get_value_as_int()))
            row(text, sp)
        for key, text in (("sounds", "Sound _effects"), ("music", "_Music"), ("pictures", "Describe each new _picture"), ("contrast", "_High contrast, yellow on black")):
            cb = Gtk.CheckButton(label=text, use_underline=True, active=self.cfg[key])
            cb.connect("toggled", lambda w, k=key: put(k, w.get_active()))
            box.pack_start(cb, False, False, 0)
        if self.own_voice:
            def speak(w, _e):
                acc = w.get_accessible()
                val = ""
                if isinstance(w, Gtk.SpinButton):
                    val = f", {w.get_value_as_int()}"
                elif isinstance(w, Gtk.RadioButton):
                    val = ", radio button, " + ("selected" if w.get_active() else "not selected")
                elif isinstance(w, Gtk.CheckButton):
                    val = ", check box, " + ("checked" if w.get_active() else "not checked")
                self.say(f"{acc.get_name()}{val}. {acc.get_description() or ''}")
                return False

            def hook(w):
                if isinstance(w, (Gtk.SpinButton, Gtk.Button)) and w.get_can_focus():
                    w.connect("focus-in-event", speak)
                    if isinstance(w, Gtk.SpinButton):
                        w.connect("value-changed", lambda s: self.say(str(s.get_value_as_int())))
                    elif isinstance(w, Gtk.CheckButton):
                        w.connect("toggled", lambda c: c.has_focus() and self.say("checked" if c.get_active() else "not checked"))
                if isinstance(w, Gtk.Container):
                    w.forall(hook)
            hook(d)
        d.show_all()
        d.run()
        d.destroy()
        self.hush()
        self.back()

    def toggle_music(self):
        self.cfg["music"] = not self.cfg["music"]
        self.save_settings()
        if self.cfg["music"]:
            self.sounds.play_music()
        self.say("Music on." if self.cfg["music"] else "Music off.")

    # ------------------------------------------------------------- input
    def on_key(self, _w, e):
        ctrl = e.state & Gdk.ModifierType.CONTROL_MASK
        if e.state & (Gdk.ModifierType.MOD1_MASK | Gdk.ModifierType.SUPER_MASK):
            return False
        name = Gdk.keyval_name(e.keyval) or ""
        key = name.lower()
        if ctrl:
            fn = {"s": self.save_page, "n": self.title_page, "q": self.close}.get(key)
        elif key.replace("kp_", "") in "123456789" and key:
            fn = lambda: self.pick(int(key.replace("kp_", "")) - 1)  # noqa: E731
        else:
            fn = {"s": self.save_page, "r": self.repeat, "t": self.show_status, "j": self.show_journal, "h": self.show_help, "f1": self.show_help,
                  "f2": self.show_settings, "m": self.toggle_music, "escape": self.hush,
                  "p": self.show_picture, "l": self.listen_again}.get(key)
        if fn:
            fn()
            return True
        return False

    def on_draw(self, w, cr):
        bf_art.draw(cr, w.get_allocated_width(), w.get_allocated_height(), self.art)
        if w.has_focus():
            cr.set_source_rgb(1, 1, 0)
            cr.set_line_width(8)
            cr.rectangle(0, 0, w.get_allocated_width(), w.get_allocated_height())
            cr.stroke()
        return False


class App(Gtk.Application):
    def __init__(self):
        super().__init__(application_id="io.github.carol_weeks.ByFaithNotBySight")

    def do_activate(self):
        if self.get_active_window():
            self.get_active_window().present()
        else:
            Game(self)


def main():
    if "--version" in sys.argv:
        print(f"{APP_NAME} {VERSION}")
        return
    GLib.set_prgname(SLUG)
    GLib.set_application_name(APP_NAME)
    App().run()


if __name__ == "__main__":
    main()
