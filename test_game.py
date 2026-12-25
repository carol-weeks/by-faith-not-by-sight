"""Plays the whole game many times by itself, to check that it can always be finished."""
import random
from collections import Counter

from bf_rules import Battle, Cave, State, DIFFICULTY
from bf_story import FOES, ENDINGS, SCENES


def policy(b, rng, style):
    acts = [a for a, _ in b.actions()]
    if style == "random":
        return rng.choice(acts)
    low = min(b.s["hp"][h] for h in b.party) < b.s.max_hp * 0.4
    if low:
        for a in ("miracle", "sing", "cake", "bandage", "pray"):
            if a in acts:
                return a
    return style


def reach(b, action):
    """Walk the battle pages like a player until the action shows up.
    Every page has 3 choices at most, and every action can be reached."""
    page = 0
    for _ in range(10):
        menu = b.menu_page(page)
        assert 1 <= len(menu) <= 3, f"{len(menu)} choices on a battle page"
        if any(k == "act" and v == action for k, v, _w in menu):
            return action
        nxt = [v for k, v, _w in menu if k == "page"]
        assert nxt, f"{action} cannot be reached"
        page = nxt[0]
    raise AssertionError(f"{action} is too far away")


def play(rng, style, diff):
    s = State(diff)
    losses, fights, seen = Counter(), Counter(), set()
    for step in range(2000):
        node = s["node"]
        sc = SCENES[node]
        seen.add(node)
        text = s.enter(node)
        assert "{" not in text
        s = State.loads(s.dumps())
        if sc["kind"] == "battle":
            tries = 0
            while True:
                trial = s.copy()
                b = Battle(trial, sc["foe"], sc["party"], rng, tries)
                n = 0
                while not b.result:
                    assert b.actor
                    b.act(reach(b, policy(b, rng, style)))
                    n += 1
                    if n > 400:
                        break
                if b.result in ("won", "peace"):
                    b.finish()
                    s = trial
                    s["node"] = sc["win"]
                    fights[b.key] = n
                    break
                losses[b.key] += 1
                tries += 1
                assert tries < 200, (node, style)
        elif sc["kind"] == "cave":
            c = Cave(sc["steps"], rng)
            while c.left:
                assert c.text.count("chuckles") == 1
                c.go(rng.choice(c.WAYS))
            s["node"] = sc["win"]
        elif sc.get("ending"):
            for f in ("married", "tanya", "james3"):
                assert f in s["flags"], f
            return s, losses, fights, seen
        else:
            answers, ways = s.menu()
            # every story page has 3 buttons, never more; only the places in
            # town run short, after most of them are visited
            assert len(answers) + len(ways) == 3 or (node in ("c2", "c2_visit") and len(answers) + len(ways) < 3), (node, len(answers), len(ways))
            opts = answers + ways
            assert 1 <= len(opts) <= 9, node
            s.choose(rng.choice(opts)[0])
    raise AssertionError("never finished")


def main():
    allseen, ends = set(), Counter()
    for diff in DIFFICULTY:
        for style in ("strike", "peace", "random"):
            loss, fights, n = Counter(), Counter(), 150
            for i in range(n):
                s, l, f, seen = play(random.Random(f"{diff}{style}{i}"), style, diff)
                loss += l
                fights += f
                allseen |= seen
                ends[s.ending()[0]] += 1
            print(f"{diff:7} {style:7}", {k: f"{fights[k]/n:.0f} turns, {loss[k]/n:.2f} losses" for k in FOES})
    print("endings", dict(ends))
    for k, sc in SCENES.items():
        if sc["kind"] == "story" and not sc.get("ending"):
            n = sum(not c.get("leave") for c in sc["choices"])
            assert n == 3 or (k == "c2_visit" and n == 4), (k, n)
    assert allseen == set(SCENES), set(SCENES) - allseen
    assert set(ends) == {v[0] for v in ENDINGS.values()}, "an ending cannot be reached"
    for bad in ("", "[]", "{}", '{"node":"start"}', State().dumps().replace('"start"', '"nowhere"')):
        try:
            State.loads(bad)
        except ValueError:
            continue
        raise AssertionError("damaged save was accepted: " + bad)
    print("All tests passed.")


if __name__ == "__main__":
    main()
