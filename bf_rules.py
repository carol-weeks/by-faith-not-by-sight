"""The rules of By Faith, Not by Sight. No GTK in here, so it can be tested on its own.
Copyright (C) 2026 carol. GNU AGPL version 3 or later.
"""
import copy
import json
import random

from bf_story import ENDINGS, FOES, ITEMS, SCENES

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
                      items={"bandage": 1, "cake": 0, "hymn": 0}, flags=[], used=[], journal=[])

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
        for k, v in s.d.items():
            if k not in d or type(d[k]) is not type(v):
                raise ValueError(f"damaged save file: {k}")
        if d["node"] not in SCENES or d["difficulty"] not in DIFFICULTY:
            raise ValueError("damaged save file")
        for k in ("hp", "items"):
            if set(d[k]) != set(s.d[k]) or not all(type(n) is int for n in d[k].values()):
                raise ValueError(f"damaged save file: {k}")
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

    # ------------------------------------------------------------ scenes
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
        return out

    def key(self, node, i):
        return f"{node}:{i}"

    def choices(self, node=None):
        node = node or self["node"]
        out = []
        for i, c in enumerate(SCENES[node].get("choices", ())):
            if c.get("skip_empty") and not any(not d.get("leave") for _j, d in self.choices(c["to"])):
                continue
            if c.get("need") and c["need"] not in self["flags"]:
                continue
            if c.get("without") and c["without"] in self["flags"]:
                continue
            if c.get("once") and self.key(node, i) in self["used"]:
                continue
            out.append((i, c))
        return out

    def menu(self):
        """(answers, ways): the multiple choice and the ways back (like "Go back to
        the town square"). Never more than 3 buttons in all."""
        shown = self.choices()
        ways = [x for x in shown if x[1].get("leave")]
        return [x for x in shown if not x[1].get("leave")][:3 - len(ways)], ways

    def choose(self, i):
        """Take choice number i of the scene. Returns what happened."""
        node = self["node"]
        c = SCENES[node]["choices"][i]
        if self["money"] < c.get("cost", 0):
            return f"That costs {c['cost']} dollars, and you have {self['money']}."
        self["money"] += c.get("money", 0) - c.get("cost", 0)
        if c.get("once"):
            self["used"].append(self.key(node, i))
        if c.get("flag"):
            self["flags"].append(c["flag"])
        out = [c["say"]] if c["say"] else []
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
            self["items"][c["item"]] += 1
            gains.append("you have a " + ITEMS[c["item"]][0].lower())
        if gains:
            out.append(join(gains).capitalize() + ".")
        if c.get("xp"):
            out.append(self.add_xp(c["xp"]))
        if c["say"] and not node.startswith("store"):
            self.note(f"You chose: {c['label']}")
        self["node"] = c["to"]
        return "\n\n".join(x for x in out if x)

    def ending(self):
        # the highest virtue; love wins a tie, for the greatest of these is charity
        best = max(("love", "faith", "wisdom", "courage"), key=lambda v: self[v])
        return ENDINGS[best]

    def status(self):
        inv = [f"{n} {ITEMS[k][0].lower()}{'s' if n != 1 else ''}" for k, n in self["items"].items() if n]
        return (f"Sara's health {self['hp']['Sara']} of {self.max_hp}. James's health {self['hp']['James']} of {self.max_hp}. "
                f"Grace {self['grace']} of {self.max_grace}. Level {self['level']}.\n\n"
                f"Faith {self['faith']}. Courage {self['courage']}. Wisdom {self['wisdom']}. Love {self['love']}.\n\n"
                f"You have {self['money']} dollars, and in your bag: {join(inv)}.")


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


class Cave:
    """The maze in the dark. Every turn has running water one way, and tricks the other ways."""
    WAYS = ("left", "ahead", "right")
    GOOD = {"left": "On the left, water chuckles and runs.",
            "ahead": "Straight ahead, water chuckles and runs.",
            "right": "On the right, water chuckles and runs."}
    BAD = {"drip": "water drips. Plip. Plop.", "wind": "wind moans through a crack.",
           "still": "there is no sound at all.", "bats": "bats rustle."}

    def __init__(self, steps, rng=None):
        self.rng = rng or random.Random()
        self.left = steps
        self.turn()

    def turn(self):
        self.way = self.rng.choice(self.WAYS)
        bad = self.rng.sample(sorted(self.BAD), 2)
        lines = [self.GOOD[self.way]]
        for w, b in zip([w for w in self.WAYS if w != self.way], bad):
            lines.append({"left": "On the left, ", "ahead": "Straight ahead, ", "right": "On the right, "}[w] + self.BAD[b])
        self.rng.shuffle(lines)
        self.text = " ".join(lines)

    def go(self, way):
        """True when that was the right way."""
        ok = way == self.way
        if ok:
            self.left -= 1
        if self.left:
            self.turn()
        return ok
