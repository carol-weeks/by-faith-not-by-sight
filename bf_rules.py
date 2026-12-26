"""The rules of By Faith, Not by Sight. No GTK in here, so it can be tested on its own.
Copyright (C) 2026 Carol and Josh (jhdrummer3). GNU AGPL version 3 or later.
"""
import copy
import json
import random

from bf_story import ENDINGS, FOES, GAMES, ITEMS, MOVED, SCENES, USUAL, WORDS

VIRTUES = ("faith", "courage", "wisdom", "love")
DIFFICULTY = {"gentle": ("Gentle: easy battles, enjoy the story", 0.5),
              "normal": ("Normal: a fair fight", 1.0),
              "brave": ("Brave: hard battles", 1.4)}
XP_LEVEL = 25


def join(items):
    items = list(items)
    return items[0] if len(items) == 1 else ", ".join(items[:-1]) + " and " + items[-1] if items else "nothing"


class State:
    """Everything that is saved."""

    def __init__(self, difficulty="normal"):
        self.d = dict(version=1, node="start", difficulty=difficulty, faith=1, courage=1, wisdom=1, love=1,
                      hp={"Sara": 24, "James": 24}, grace=5, level=1, xp=0, money=5,
                      items={"bandage": 1, "cake": 0, "hymn": 0}, flags=[], used=[], journal=[],
                      words={}, games={})

    def __getitem__(self, k):
        return self.d[k]

    def __setitem__(self, k, v):
        self.d[k] = v

    def dumps(self):
        return json.dumps(self.d)

    @classmethod
    def loads(cls, text):
        """Raises ValueError when the save is damaged."""
        s = cls()
        d = json.loads(text)
        if not isinstance(d, dict):
            raise ValueError("not a save file")
        d.setdefault("words", {})        # stories saved before version 2 have no words or games
        d.setdefault("games", {})
        d["node"] = MOVED.get(d.get("node"), d.get("node")) if isinstance(d.get("node"), str) else None
        for k, v in s.d.items():
            if k not in d or type(d[k]) is not type(v):
                raise ValueError(f"damaged save file: {k}")
        if d["node"] not in SCENES or d["difficulty"] not in DIFFICULTY:
            raise ValueError("damaged save file")
        for k in ("hp", "items"):
            if set(d[k]) != set(s.d[k]) or not all(type(n) is int for n in d[k].values()):
                raise ValueError(f"damaged save file: {k}")
        if not all(type(v) is str for v in d["words"].values()) or not all(type(v) is int for v in d["games"].values()):
            raise ValueError("damaged save file: words")
        s.d = {k: d[k] for k in s.d}
        return s

    def copy(self):
        s = State()
        s.d = copy.deepcopy(self.d)
        return s

    @property
    def max_hp(self):
        return 20 + 4 * self["level"]

    @property
    def max_grace(self):
        return 6 + self["faith"] // 4

    def heal(self, n, who=None):
        for h in ([who] if who else self["hp"]):
            self["hp"][h] = min(self.max_hp, self["hp"][h] + n)

    def add_grace(self, n):
        self["grace"] = max(0, min(self.max_grace, self["grace"] + n))

    def add_xp(self, n):
        """Returns a message when a level was gained."""
        self["xp"] += n
        old = self["level"]
        while self["xp"] >= XP_LEVEL:
            self["xp"] -= XP_LEVEL
            self["level"] += 1
        if self["level"] > old:
            self.heal(999)
            return f"Sara and James are stronger! They are now level {self['level']}."
        return ""

    def note(self, text):
        self["journal"].append(text)

    def fill(self, text):
        """Put the player's own words into a text."""
        for k, v in WORDS.items():
            text = text.replace("{" + k + "}", self["words"].get(k, v))
        return text

    # ------------------------------------------------------------ scenes
    def move(self, to):
        """Set the next scene. A town page goes on by itself after enough visits."""
        sc = SCENES[to]
        if sc.get("visits") and sum(f.startswith("v_") for f in set(self["flags"])) >= sc["visits"]:
            to = sc["then"]
        self["node"] = to

    def enter(self, node):
        """Go to a scene. Returns its text."""
        self["node"] = node
        sc = SCENES[node]
        first = "seen:" + node not in self["flags"]
        text = [sc["text"]]
        for flag, para in sc.get("extra", ()):
            if flag in self["flags"]:
                text.append(para)
        if first:
            self["flags"].append("seen:" + node)
            self.note(sc["title"])
            if sc.get("flag"):
                self["flags"].append(sc["flag"])
            if sc.get("heal"):
                self.heal(sc["heal"])
            for flag, items in sc.get("gifts", ()):
                if flag in self["flags"]:
                    for i in items:
                        self["items"][i] += 1
        out = "\n\n".join(text)
        if sc.get("ending"):
            name, para = self.ending()
            out = out.replace("{ending}", f"Your ending: {name}. {para}")
        return self.fill(out)

    def menu(self):
        """[(number, choice)]: the 3 choices of this scene, never more."""
        return [(i, c) for i, c in enumerate(SCENES[self["node"]].get("choices", ()))
                if not (c.get("without") and c["without"] in self["flags"])][:3]

    def choose(self, i):
        """Take choice number i of the scene. Returns what happened."""
        node = self["node"]
        c = SCENES[node]["choices"][i]
        if self["money"] < c.get("cost", 0):
            return f"That costs {c['cost']} dollars, and you have {self['money']}."
        self["money"] += c.get("money", 0) - c.get("cost", 0)
        if c.get("flag"):
            self["flags"].append(c["flag"])
        if c.get("word"):
            self["words"][c["word"][0]] = c["word"][1]
        out = [self.fill(c["say"])] if c["say"] else []
        gains = []
        for v in VIRTUES:
            if c.get(v):
                self[v] += c[v]
                gains.append(f"{v} up {c[v]}")
        if c.get("grace"):
            self.add_grace(c["grace"])
            gains.append("grace restored")
        if c.get("heal"):
            self.heal(c["heal"])
            gains.append("health restored")
        if c.get("item"):
            for item in [c["item"]] if isinstance(c["item"], str) else c["item"]:
                self["items"][item] += 1
                gains.append("you have a " + ITEMS[item][0].lower())
        if gains:
            out.append(join(gains).capitalize() + ".")
        if c.get("xp"):
            out.append(self.add_xp(c["xp"]))
        if c["say"] and not node.startswith("store"):
            self.note(f"You chose: {c['label']}")
        self.move(c["to"])
        return "\n\n".join(x for x in out if x)

    def finish_game(self, game):
        """The mini game of this scene is over: collect the reward, and go to the next
        scene. Returns the words to say."""
        sc = SCENES[self["node"]]
        first = sc["game"] not in self["games"]
        self["games"][sc["game"]] = max(game.score, self["games"].get(sc["game"], 0))
        out = []
        if game.type == "weave":
            self["words"][game.spec["word"]] = game.story()
        if first:
            n = 2 if game.perfect else 1
            self[sc["gain"]] += n
            out.append(f"{sc['gain'].capitalize()} up {n}.")
            if game.perfect and sc.get("item"):
                self["items"][sc["item"]] += 1
                out.append(f"And a present for a perfect game: a {ITEMS[sc['item']][0].lower()}.")
        self.note(f"You played {game.spec['name']}.")
        self.move(sc["win"])
        return " ".join(out)

    def skip_game(self):
        self.move(SCENES[self["node"]]["win"])

    def ending(self):
        # the virtue that grew the most; love wins a tie, for the greatest of these is charity
        best = max(("love", "faith", "wisdom", "courage"), key=lambda v: self[v] / USUAL[v])
        return ENDINGS[best]

    def status(self):
        inv = [f"{n} {ITEMS[k][0].lower()}{'s' if n != 1 else ''}" for k, n in self["items"].items() if n]
        return (f"Sara's health {self['hp']['Sara']} of {self.max_hp}. James's health {self['hp']['James']} of {self.max_hp}. "
                f"Grace {self['grace']} of {self.max_grace}. Level {self['level']}.\n\n"
                f"Faith {self['faith']}. Courage {self['courage']}. Wisdom {self['wisdom']}. Love {self['love']}.\n\n"
                f"You have {self['money']} dollars, and in your bag: {join(inv)}.\n\n"
                f"Mini games played: {len(self['games'])} of {len(GAMES)}.")


class Battle:
    """A fight against one outlaw. There are two ways to win:
    bring the outlaw's strength to 0, or calm the outlaw's anger to 0."""

    PLANS = {"charge": "is about to charge",
             "rope": "is getting ready to throw a rope",
             "wild": "is about to swing wildly at everyone",
             "waver": "is having second thoughts"}

    def __init__(self, state, foe, party, rng=None, tries=0):
        self.s, self.key, self.party = state, foe, list(party)
        self.rng = rng or random.Random()
        f = FOES[foe]
        self.name, self.hit = f["name"], f["hit"]
        ease = max(0.5, 1 - 0.15 * tries)       # each new try is a little easier
        self.strength = self.max_strength = max(1, round(f["strength"] * ease))
        self.anger = self.max_anger = max(1, round(f["anger"] * ease))
        for h in self.party:                    # everybody starts able to fight
            state["hp"][h] = max(state["hp"][h], state.max_hp // 2)
        if state["grace"] < 2:
            state["grace"] = 2
        self.result = None                      # "won", "peace" or "lost"
        self.miracle = False
        self.tied = set()
        self.new_round()

    def new_round(self):
        self.plan = self.rng.choices(list(self.PLANS), weights=(4, 2, 3, 2))[0]
        self.heard = self.guard = False
        self.todo = [h for h in self.party if self.s["hp"][h] > 0]

    @property
    def actor(self):
        return self.todo[0] if self.todo else None

    def status(self):
        hp = ". ".join(f"{h}: health {self.s['hp'][h]} of {self.s.max_hp}" for h in self.party)
        return (f"{self.name}: strength {self.strength} of {self.max_strength}, anger {self.anger} of {self.max_anger}. "
                f"{hp}. Grace {self.s['grace']}.")

    def actions(self):
        """[(id, words for the button)] for the person whose turn it is."""
        cane = "cane" if self.actor == "Sara" else "staff"
        out = [("strike", f"Strike with the {cane}")]
        if not self.heard:
            out.append(("listen", f"Listen, to learn what {self.name} will do"))
        out += [
               ("peace", "Speak peace, to calm anger"),
               ("guard", "Guard, to protect everyone"),
               ("pray", "Pray, to gain 3 grace")]
        if self.s["grace"] >= 2:
            out.append(("sing", "Sing a hymn, to heal everyone, for 2 grace"))
        if self.s["grace"] >= 5 and not self.miracle:
            out.append(("miracle", "Amazing Grace, the great prayer, for 5 grace"))
        for k, (name, what) in ITEMS.items():
            if self.s["items"][k]:
                out.append((k, f"Use a {name.lower()}, which {what}. You have {self.s['items'][k]}"))
        return out

    SHORT = {"strike": "Strike", "listen": "Listen", "peace": "Speak peace", "guard": "Guard",
             "pray": "Pray", "sing": "Sing a hymn", "miracle": "Amazing Grace"}

    def short(self, action):
        """A short name for an action, for the More button."""
        return self.SHORT.get(action) or "Use a " + ITEMS[action][0].lower()

    def pages(self):
        """The actions in pages, so a turn never shows more than 3 choices.
        Up to 3 actions fit on one page. Otherwise each page has 2 actions and a
        More button; Strike and Speak peace always come first."""
        acts = self.actions()
        acts = ([a for a in acts if a[0] == "strike"] + [a for a in acts if a[0] == "peace"]
                + [a for a in acts if a[0] not in ("strike", "peace")])
        if len(acts) <= 3:
            return [acts]
        return [acts[i:i + 2] for i in range(0, len(acts), 2)]

    def menu_page(self, page=0):
        """[(kind, value, words)] for one page, 3 at most. kind is "act" (value: the
        action) or "page" (value: the page it opens)."""
        pages = self.pages()
        page %= len(pages)
        out = [("act", a, words) for a, words in pages[page]]
        if len(pages) > 1:
            nxt = (page + 1) % len(pages)
            names = " and ".join(self.short(a) for a, _w in pages[nxt])
            out.append(("page", nxt, ("Back to the first choices: " if nxt == 0 else "More: ") + names))
        return out

    def act(self, action):
        """Do one action. Returns [(text, sound)]."""
        who, s, out = self.actor, self.s, []
        roll = self.rng.randint
        if who in self.tied:
            self.tied.discard(who)
            out.append((f"{who} shakes off the rope.", None))
        if action == "strike":
            hurt = 3 + s["level"] + s["courage"] // 4 + roll(0, 2)
            if self.heard:
                hurt = round(hurt * 1.5)
            self.strength = max(0, self.strength - hurt)
            out.append((f"{who} strikes{', aiming by sound' if self.heard else ''}. {self.name} loses {hurt} strength.", "hit"))
        elif action == "listen":
            self.heard = True
            bonus = 1 + s["wisdom"] // 8
            self.anger = max(1, self.anger - bonus)
            out.append((f"{who} listens. {self.name} {self.PLANS[self.plan]}! Blows and kind words will do more this round, and no rope can catch you.", "listen"))
        elif action == "peace":
            calm = 2 + s["level"] // 2 + s["love"] // 4 + roll(0, 2)
            if self.heard:
                calm = round(calm * 1.5)
            if self.plan == "waver":
                calm *= 2
                out.append((f"Something in {self.name} is listening.", None))
            self.anger = max(0, self.anger - calm)
            out.append((f"{who} speaks with kindness. {self.name}'s anger drops by {calm}.", "peace"))
        elif action == "guard":
            self.guard = True
            out.append((f"{who} stands guard.", "guard"))
        elif action == "pray":
            s.add_grace(3)
            out.append((f"{who} prays. You have {s['grace']} grace.", "pray"))
        elif action == "sing":
            n = 6 + s["faith"] // 4
            s["grace"] -= 2
            s.heal(n)
            out.append((f"{who} sings a hymn. Everyone gains up to {n} health.", "hymn"))
        elif action == "miracle":
            s["grace"] -= 5
            self.miracle = True
            s.heal(999)
            calm = 5 + s["faith"] // 3
            self.anger = max(0, self.anger - calm)
            out.append((f"{who} lifts up a prayer, and grace falls like rain. Everyone is healed, and {self.name}'s anger drops by {calm}.", "miracle"))
        elif action in ITEMS:
            s["items"][action] -= 1
            if action == "bandage":
                h = min(self.party, key=lambda p: s["hp"][p])
                s.heal(12, h)
                out.append((f"{who} uses a bandage. {h} now has {s['hp'][h]} health.", "pray"))
            elif action == "cake":
                s.heal(8)
                out.append((f"{who} shares a honey cake. Everyone gains up to 8 health.", "pray"))
            else:
                s.add_grace(4)
                out.append((f"{who} reads a hymn page. You have {s['grace']} grace.", "pray"))
        else:
            raise ValueError(action)
        if self.anger <= 0:
            self.result = "peace"
        elif self.strength <= 0:
            self.result = "won"
        if self.result:
            return out
        if action == "listen" and len(self.todo) == 1 and sum(s["hp"][h] > 0 for h in self.party) == 1:
            return out      # fighting alone, you may listen and then still act
        self.todo.pop(0)
        if not self.todo:
            out += self.foe_turn()
            if not self.result:
                self.new_round()
                # somebody roped loses this turn
                for h in [h for h in self.todo if h in self.tied]:
                    if len(self.todo) > 1:
                        self.todo.remove(h)
                        self.tied.discard(h)
                        out.append((f"{h} is busy with the rope and misses this turn.", None))
        return out

    def hurt(self, h, n, out):
        n = max(1, round(n * DIFFICULTY[self.s["difficulty"]][1]))
        if self.guard:
            n = max(1, n // 2)
        self.s["hp"][h] = max(0, self.s["hp"][h] - n)
        out.append((f"{h} loses {n} health." + ("" if self.s["hp"][h] else f" {h} is too hurt to fight!"), "hurt"))

    def foe_turn(self):
        out = []
        alive = [h for h in self.party if self.s["hp"][h] > 0]
        target = self.rng.choice(alive)
        if self.plan == "charge":
            if self.guard:
                n = 4 + self.s["level"]
                self.strength = max(0, self.strength - n)
                out.append((f"{self.name} charges straight into your guard, and loses {n} strength!", "hit"))
                if self.strength <= 0:
                    self.result = "won"
            else:
                out.append((f"{self.name} charges at {target}!", "steps"))
                self.hurt(target, self.hit + 2 + self.rng.randint(0, 2), out)
        elif self.plan == "rope":
            if self.heard:
                out.append((f"{self.name} throws a rope. You hear it coming, and duck.", "rope"))
            else:
                out.append((f"{self.name}'s rope catches {target}!", "rope"))
                self.tied.add(target)
                self.hurt(target, max(1, self.hit // 2), out)
        elif self.plan == "wild":
            out.append((f"{self.name} swings wildly!", "steps"))
            for h in alive:
                self.hurt(h, max(1, self.hit - 1 + self.rng.randint(0, 1)), out)
        else:
            out.append((f"{self.name} hesitates, and does nothing.", None))
        if not any(self.s["hp"][h] > 0 for h in self.party):
            self.result = "lost"
        return out

    def finish(self):
        """Collect the reward. Returns the words to say."""
        f = FOES[self.key]
        sc = SCENES[self.s["node"]]
        out = [sc["peace"] if self.result == "peace" else sc["won"]]
        self.s["money"] += f["money"]
        if self.result == "peace":
            self.s["love"] += 2
            self.s["flags"].append("peace_" + self.key)
            out.append("You won by making peace! Love up 2.")
        else:
            self.s["courage"] += 2
            out.append("You won the battle! Courage up 2.")
        if f["money"]:
            out.append(f"The thankful townsfolk give you {f['money']} dollars.")
        out.append(self.s.add_xp(f["xp"]))
        self.s.heal(8)
        for h in self.party:
            self.s["hp"][h] = max(1, self.s["hp"][h])
        self.s.note(f"{'Made peace with' if self.result == 'peace' else 'Defeated'} {self.name}.")
        return "\n\n".join(x for x in out if x)


def rng_sample(rng, things, n):
    """n of the things, in a mixed order."""
    return rng.sample(list(things), n)


class MiniGame:
    """One mini game. Every turn has a text, 3 options and sounds; pick(i) plays option i
    and returns (what happened, sound). Nobody can lose: the worst that can happen is
    a lower score. short: an easier and shorter game."""

    WAYS = ("left", "ahead", "right")
    WHERE = {"left": "On the left", "ahead": "Straight ahead", "right": "On the right"}
    TRICKS = ("water drips. Plip. Plop.", "wind moans through a crack.", "there is no sound at all.", "bats rustle.")
    STEPS = ("Step to the left", "Walk straight ahead", "Step to the right")

    def __init__(self, key, short=False, rng=None):
        self.key, self.spec, self.rng = key, GAMES[key], rng or random.Random()
        self.type, self.short = self.spec["type"], short
        self.score, self.at, self.over = 0, 0, False
        self.sounds = []
        sp = self.spec
        if self.type in ("quiz", "cue"):
            n = len(sp["rounds"]) if sp.get("whole") else 3 if short else sp["n"]
            pick = sorted(self.rng.sample(range(len(sp["rounds"])), n))
            if not sp.get("ordered"):
                self.rng.shuffle(pick)
            self.rounds = [sp["rounds"][i] for i in pick]
            self.total = n
        elif self.type == "hunt":
            self.rounds = rng_sample(self.rng, sp["rounds"], 3 if short else sp["n"])
            self.total = len(self.rounds)
        elif self.type == "cross":
            self.puzzle = self.rng.choice([p for p in sp["puzzles"] if bool(p.get("short")) == short])
            self.rounds = rng_sample(self.rng, self.puzzle["rows"], len(self.puzzle["rows"]))
            self.letters, self.total = [], len(self.rounds) + 1
        elif self.type == "match":
            self.boards = 1 if short else 2
            self.deck = rng_sample(self.rng, sp["cards"], 3 * self.boards)
            self.total, self.flips = 3, 0
        elif self.type == "tune":
            self.lengths = [2, 2, 3] if short else [2, 3, 4]
            self.total = len(self.lengths)
        elif self.type == "seek":
            self.total, self.steps = 3, 0
            self.x = self.rng.choice((-1, 1) if short else (-2, -1, 1, 2))
            self.y = 1 if short else self.rng.randint(2, 3)
            self.best = abs(self.x) + self.y
        elif self.type == "maze":
            self.total, self.clean = 3 if short else sp["n"], True
        else:
            self.total, self.built = len(sp["steps"]), []
        self.turn()

    @property
    def perfect(self):
        return self.score == self.total

    def story(self):
        return " ".join(self.built)

    def turn(self):
        """Get the next turn ready."""
        rng, sp = self.rng, self.spec
        if self.type == "quiz":
            ask, answers, sound = self.rounds[self.at]
            self.mix(answers)
            self.text, self.sounds = ask, [sound] if sound else []
        elif self.type == "cue":
            ask, self.right, sound = self.rounds[self.at]
            self.options = list(sp["choices"])
            self.text, self.sounds = ask, [sound] if sound else []
        elif self.type == "hunt":
            word, wrong, _clue = self.rounds[self.at]
            self.mix([word.capitalize(), *(w.capitalize() for w in wrong)])
            self.tries = 0
            k = 1 if self.short else 2
            while True:
                row = "".join(rng.choices("BCDFGHJKLMNPQRSTVWXZ", k=k)) + word + "".join(rng.choices("BCDFGHJKLMNPQRSTVWXZ", k=k))
                if not any(w in row for w in wrong) and row.count(word) == 1:
                    break
            self.row = ", ".join(row)
            self.text = f"The letters are: {self.row}. Which word is hiding there?"
        elif self.type == "cross":
            if self.at < len(self.rounds):
                clue, answers, _k = self.rounds[self.at]
                self.text = f"{clue} It has {len(answers[0])} letters."
                self.mix(answers)
            else:
                self.text = (f"Now the final answer! Your letters are {', '.join(self.letters)}, in mixed up order. "
                             f"The clue is: {self.puzzle['clue']} What is the final word?")
                self.mix([self.puzzle["final"], *self.puzzle["wrong"]])
        elif self.type == "match":
            # a new board: the same 3 cards in the top row and in the bottom row
            cards = [self.deck.pop() for _ in range(3)]
            self.rows = [rng_sample(rng, cards, 3), rng_sample(rng, cards, 3)]
            self.left = [[0, 1, 2], [0, 1, 2]]      # the places that still have a card
            self.first = None                       # the place of the card turned over in the top row
            self.deal(f"Board {self.at + 1} of {self.boards}. " if self.boards > 1 else "")
        elif self.type == "tune":
            self.seq = [rng.randrange(3) for _ in range(self.lengths[self.at])]
            self.tries = 0
            self.hear()
        elif self.type == "seek":
            self.place()
        elif self.type == "maze":
            self.way = rng.choice(self.WAYS)
            tricks = rng.sample(self.TRICKS, 2)
            lines = [f"{self.WHERE[w]}, " + ("water chuckles and runs." if w == self.way else tricks.pop()) for w in self.WAYS]
            rng.shuffle(lines)
            self.text = " ".join(lines) + f" Turns still to go: {self.total - self.at}. Which way?"
            self.options = ["Go left", "Go straight ahead", "Go right"]
            self.sounds = ["water-" + self.way]
        else:
            self.text, pieces = sp["steps"][self.at]
            self.options = [p[0] for p in pieces]

    def mix(self, answers):
        """Put 3 answers in a new order; the first one is right."""
        order = [0, 1, 2]
        self.rng.shuffle(order)
        self.right = order.index(0)
        self.options = [answers[k] for k in order]

    def deal(self, before=""):
        """Memory match: ask for the next card."""
        row = 0 if self.first is None else 1
        n = len(self.left[0])
        if row == 0:
            self.text = before + f"{n} pair{'s' if n > 1 else ''} to find. Turn over a card in the top row."
            self.right = 0
        else:
            card = self.rows[0][self.first]
            self.text = f"Now turn over a card in the bottom row. Where is the other card with {card[0]}?"
            self.right = next(k for k, p in enumerate(self.left[1]) if self.rows[1][p] == card)
        self.options = [f"{'Bottom' if row else 'Top'} card {p + 1}" for p in self.left[row]]
        self.sounds = []

    def hear(self):
        """Play the whole tune from the start."""
        sp = self.spec
        self.pos = 0
        names = ", ".join(sp["notes"][n].split()[0].lower() for n in self.seq)
        self.text = f"Tune {self.at + 1} of {self.total}. Listen: {names}. Now play it back. Which one is first?"
        self.options = list(sp["notes"])
        self.sounds = [sp["sounds"][n] for n in self.seq]

    def place(self):
        thing = self.spec["thing"]
        far = "far away" if self.y > 1 else "close" if self.y else "very close"
        side = "left" if self.x < 0 else "right" if self.x > 0 else "ahead"
        if self.x == 0:
            self.text = f"{thing} is straight ahead, {far}."
        elif self.y == 0:
            self.text = f"{thing} is right beside you, on your {side}."
        else:
            self.text = f"{thing} is on your {side}, and ahead, {far}."
        self.options = list(self.STEPS)
        self.sounds = [f"{self.spec['sound']}-{side}" + ("-far" if self.y > 1 else "")]

    def next(self):
        self.at += 1
        if self.at >= self.total:
            self.over = True
            self.sounds = []
        else:
            self.turn()

    def pick(self, i):
        sp, say, sound = self.spec, "", None
        if self.type in ("quiz", "cue"):
            if i == self.right:
                self.score += 1
                say, sound = self.rng.choice(sp["yes"]), "right"
            else:
                right = self.options[self.right]
                say, sound = f"{sp['no']} The answer was: {right}" + ("" if right[-1] in ".?!\"" else "."), "wrong"
            self.next()
        elif self.type == "hunt":
            if i == self.right:
                self.score += not self.tries
                say, sound = self.rng.choice(sp["yes"]), "right"
                self.next()
            else:
                sound = "wrong"
                self.tries += 1
                if self.tries == 1:
                    say = f"{sp['no']} Here is a clue. {self.rounds[self.at][2]}"
                    self.text = f"Once more, the letters are: {self.row}. Which word is hiding there?"
                else:
                    say = f"{sp['no']} The word was: {self.options[self.right]}."
                    self.next()
        elif self.type == "cross":
            word = self.options[self.right]
            if i == self.right:
                self.score += 1
                say, sound = self.rng.choice(sp["yes"]), "right"
            else:
                say, sound = f"{sp['no']} The answer was: {word}.", "wrong"
            if self.at < len(self.rounds):
                k = self.rounds[self.at][2]
                self.letters.append(word[k - 1].upper())
                say += f" Letter {k} of {word} is {self.letters[-1]}. Your letters so far: {', '.join(self.letters)}."
            else:
                say += f" The final word is {word}!"
            self.next()
        elif self.type == "match":
            sound = "page"                          # a card turns over, and then you hear what it is
            if self.first is None:
                self.first = self.left[0][i]
                card = self.rows[0][self.first]
                say = f"Top card {self.first + 1} is {card[0]}."
                self.deal()
                self.sounds = [card[1]]
            else:
                self.flips += 1
                place, top = self.left[1][i], self.rows[0][self.first]
                card = self.rows[1][place]
                say = f"Bottom card {place + 1} is {card[0]}. "
                found = card == top
                if found:
                    say += self.rng.choice(sp["yes"])
                    self.left[0].remove(self.first)
                    self.left[1].remove(place)
                else:
                    say += sp["no"]
                self.first = None
                if self.left[0]:
                    self.deal()
                    self.sounds = [card[1], "right" if found else "wrong"]
                else:
                    self.at += 1
                    if self.at < self.boards:
                        say += " The board is empty! Here is a new one."
                        self.turn()
                        self.sounds = [card[1], "right"]
                    else:
                        # a player who remembers every card needs 5 tries for a board at most
                        self.score = 3 if self.flips <= 5 * self.boards else 2 if self.flips <= 8 * self.boards else 1
                        self.over, self.sounds = True, []
                        say += f" That was the last pair. You needed {self.flips} tries."
        elif self.type == "tune":
            if i == self.seq[self.pos]:
                self.pos += 1
                sound = sp["sounds"][i]
                if self.pos == len(self.seq):
                    self.score += 1
                    say = "That's the whole tune! " + self.rng.choice(sp["yes"])
                    self.next()
                else:
                    self.text = f"Right! Now bell {self.pos + 1} of {len(self.seq)}. Which one comes next?"
                    self.sounds = []
            else:
                self.tries += 1
                sound = "wrong"
                if self.tries < 2:
                    say = f"{sp['no']} Listen once more."
                    self.hear()
                else:
                    say = f"{sp['no']} Never mind."
                    self.next()
        elif self.type == "seek":
            self.steps += 1
            if i == 1 and self.y == 0:
                say, sound = "You walk ahead, and the sound is behind you. You step back again.", "wrong"
            elif i != 1 and abs(self.x - (i - 1)) > 3:
                say, sound = "You bump into a fence, and step back again.", "wrong"
            else:
                if i == 1:
                    self.y -= 1
                else:
                    self.x -= i - 1
                sound = "steps"
            if self.x == 0 and self.y == 0:
                extra = self.steps - self.best
                self.score = 3 if extra <= 1 else 2 if extra <= 4 else 1
                self.over, self.sounds = True, []
                say, sound = sp["found"], "right"
            else:
                self.place()
        elif self.type == "maze":
            if self.WAYS[i] == self.way:
                self.score += self.clean
                self.clean = True
                say, sound = "Yes! The water is louder here.", "right"
                self.next()
            else:
                self.clean = False
                say, sound = "Your cane finds a wall. You turn back, and listen again.", "wrong"
                self.turn()
        else:
            self.built.append(sp["steps"][self.at][1][i][1])
            self.score += 1
            say, sound = self.built[-1], "page"
            self.next()
        return say, sound

    def result(self):
        """The words at the end of the game."""
        sp = self.spec
        if self.type == "weave":
            return f"Here it is, all together:\n\n{self.story()}\n\n{sp['end']}"
        score = f"You got {self.score} of {self.total} {sp['unit']}."
        return (sp["end"] + "\n\n" if sp.get("end") else "") + score + (" A perfect game!" if self.perfect else " Well done!")
