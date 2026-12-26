"""Plays the whole game many times by itself, to check that it can always be finished."""
import json
import random
import re
from collections import Counter

from bf_rules import Battle, DIFFICULTY, MiniGame, State
from bf_story import ENDINGS, FOES, GAMES, MOVED, SCENES, WORDS
from bf_sound import NAMES


def policy(b, rng, style):
    acts = [a for a, _ in b.actions()]
    if style == "random":
        return rng.choice(acts)
    if min(b.s["hp"][h] for h in b.party) < b.s.max_hp * 0.4:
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
        page = [v for k, v, _w in menu if k == "page"][0]
    raise AssertionError(f"{action} is too far away")


def best(g):
    """What a player who listens well would do. Uses only what the game tells the player."""
    if g.type in ("quiz", "cue", "hunt", "cross", "match"):
        return g.right
    if g.type == "tune":
        return g.seq[g.pos]
    if g.type == "seek":
        return 1 if "straight ahead" in g.text else 0 if "on your left" in g.text else 2
    if g.type == "maze":
        line = next(x for x in re.split(r"(?=On the |Straight )", g.text) if "chuckles" in x)
        return 0 if "left" in line else 2 if "right" in line else 1
    return 0


def play_mini(key, rng, how, short=False):
    g = MiniGame(key, short, rng)
    for n in range(400):
        if g.over:
            break
        # the pairs that were found are gone from a memory match board
        assert (len(g.options) == 3 or g.type == "match" and g.options) and len(set(g.options)) == len(g.options), (key, g.options)
        assert g.text and set(g.sounds) <= NAMES, (key, g.sounds)
        say, sound = g.pick(best(g) if how == "good" else rng.randrange(len(g.options)))
        assert sound in NAMES, (key, sound)
        assert ".." not in say, say
    assert g.over and 0 <= g.score <= g.total, key
    if how == "good":
        assert g.perfect, (key, g.score, g.total)
    assert "{" not in g.result()
    return g


def play(rng, style, diff, heart=None):
    """heart: a virtue this player always chooses, when it is offered."""
    s = State(diff)
    losses, fights, seen, pages = Counter(), Counter(), set(), 0
    for step in range(2000):
        node = s["node"]
        sc = SCENES[node]
        seen.add(node)
        text = s.enter(node)
        assert "{" not in text, node
        s = State.loads(s.dumps())
        pages += 1
        if sc["kind"] == "battle":
            tries = 0
            while True:
                trial = s.copy()
                b = Battle(trial, sc["foe"], sc["party"], rng, tries)
                n = 0
                while not b.result and n < 400:
                    b.act(reach(b, policy(b, rng, style)))
                    n += 1
                if b.result in ("won", "peace"):
                    b.finish()
                    s = trial
                    s.move(sc["win"])
                    fights[b.key] += n
                    break
                losses[b.key] += 1
                tries += 1
                assert tries < 200, (node, style)
        elif sc["kind"] == "game":
            if rng.random() < .2:
                s.skip_game()
            else:
                s.finish_game(play_mini(sc["game"], rng, rng.choice(("good", "random")), rng.random() < .5))
        elif sc.get("ending"):
            for f in ("married", "tanya", "james3"):
                assert f in s["flags"], f
            return s, losses, fights, seen, pages
        else:
            opts = s.menu()
            assert len(opts) == 3, (node, len(opts))
            mine = [o for o in opts if heart and o[1].get(heart)]
            say = s.choose(rng.choice(mine or opts)[0])
            assert "{" not in say, node
    raise AssertionError("never finished")


def check_words():
    """The crosswords really spell their final word, and wrong answers fit the squares too."""
    for p in GAMES["cross"]["puzzles"]:
        got = [a[0][k - 1].upper() for _c, a, k in p["rows"]]
        assert sorted(got) == sorted(p["final"].upper()), (p["final"], got)
        for answers in [a for _c, a, _k in p["rows"]] + [[p["final"], *p["wrong"]]]:
            assert len({len(a) for a in answers}) == 1 and len(set(answers)) == 3, answers
        assert all(sorted(w.upper()) != sorted(got) for w in p["wrong"])
    for word, wrong, clue in GAMES["hunt"]["rounds"]:
        assert not any(w in word for w in wrong) and len({word, *wrong}) == 3 and word.lower() not in clue.lower(), word
    for i in range(300):
        g = MiniGame("hunt", i % 2 == 0, random.Random(i))
        while not g.over:
            row = g.row.replace(", ", "")
            assert [o.upper() in row for o in g.options].count(True) == 1 and g.options[g.right].upper() in row
            g.pick(g.right)
        # memory match: a player who only remembers what was said always gets a perfect game
        g, said, tops, bottoms, top = MiniGame("match", i % 2 == 0, random.Random(i)), "", {}, {}, None
        while not g.over:
            assert 1 <= len(g.options) <= 3
            row = [int(o[-1]) for o in g.options]
            if g.options[0].startswith("Top"):
                pick = row[0]
            else:
                known = [p for p in row if bottoms.get(p) == tops[top]]
                pick = known[0] if known else next(p for p in row if p not in bottoms)
            board = g.at
            is_top = g.options[0].startswith("Top")
            said, _s = g.pick(row.index(pick))
            name = re.search(r"card (\d) is (an? \w+)", said)
            assert int(name[1]) == pick
            (tops if is_top else bottoms)[pick] = name[2]
            top = pick
            if g.at != board:
                tops, bottoms = {}, {}
        assert g.perfect, g.flips


def main():
    check_words()
    for key in GAMES:
        for i in range(60):
            for how in ("good", "random"):
                for short in (False, True):
                    play_mini(key, random.Random(f"{key}{i}"), how, short)
    allseen, ends = set(), Counter()
    for diff in DIFFICULTY:
        for style in ("strike", "peace", "random"):
            loss, fights, n, pages = Counter(), Counter(), 60, 0
            for i in range(n):
                s, l, f, seen, p = play(random.Random(f"{diff}{style}{i}"), style, diff)
                loss += l
                fights += f
                allseen |= seen
                pages += p
                ends[s.ending()[0]] += 1
            print(f"{diff:7} {style:7} {pages // n} scenes", {k: f"{fights[k]/n:.0f} turns, {loss[k]/n:.2f} losses" for k in FOES})
    print("endings", dict(ends))
    for heart, (name, _t) in ENDINGS.items():      # what you choose decides your ending
        got = Counter(play(random.Random(f"{heart}{i}"), "strike" if i % 2 else "peace", "normal", heart)[0].ending()[0] for i in range(40))
        assert got[name] >= 36, (heart, got)
    used = set()
    for k, sc in SCENES.items():
        assert sc["sound"] is None or sc["sound"] in NAMES, (k, sc["sound"])
        used |= set(re.findall(r"\{(\w+)\}", json.dumps(sc)))
        if sc["kind"] == "story" and not sc.get("ending"):
            assert len(sc["choices"]) == 3 or sc.get("visits"), k
    assert used - {"ending"} == set(WORDS), used ^ set(WORDS)
    assert allseen == set(SCENES), set(SCENES) - allseen
    assert set(ends) == {v[0] for v in ENDINGS.values()}, "an ending cannot be reached"
    # stories saved by version 1 still open
    old = State().d
    del old["words"], old["games"]
    for node in list(MOVED) + ["start", "b_silas", "cave", "end"]:
        s = State.loads(json.dumps(dict(old, node=node)))
        assert s["node"] == MOVED.get(node, node)
        assert "{" not in s.enter(s["node"])
    for bad in ("", "[]", "{}", '{"node":"start"}', '{"node":[]}', State().dumps().replace('"start"', '"nowhere"')):
        try:
            State.loads(bad)
        except ValueError:
            continue
        raise AssertionError("damaged save was accepted: " + bad)
    print("All tests passed.")


if __name__ == "__main__":
    main()
