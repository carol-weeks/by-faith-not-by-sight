// Plays the phone's rules many times: node mobile/test_rules.js
const fs = require("fs"), path = require("path"), www = path.join(__dirname, "www");
const R = new Function("module", fs.readFileSync(www + "/story.js", "utf8") + fs.readFileSync(www + "/rules.js", "utf8") + ";return {State,Battle,MiniGame,oneOf,SCENES,GAMES,ENDINGS,STORY};")(undefined);
const { State, Battle, MiniGame, oneOf, SCENES, GAMES, ENDINGS, STORY } = R, seen = new Set(), ends = {}, report = {}, sounds = new Set(STORY.SOUNDS);
const check = (ok, why) => { if (!ok) throw new Error(why); };
for (const s of sounds) check(fs.existsSync(`${www}/sounds/${s}.wav`), "no sound file " + s);
for (const sc of Object.values(SCENES)) { check(fs.existsSync(`${www}/pictures/${sc.art}.png`), "no picture " + sc.art); check(!sc.sound || sounds.has(sc.sound), "sound " + sc.sound); }
// what a player who listens well would do
function best(g) {
  if (["quiz", "cue", "hunt", "cross", "match"].includes(g.type)) return g.right;
  if (g.type === "tune") return g.seq[g.pos];
  if (g.type === "seek") return g.text.includes("straight ahead") ? 1 : g.text.includes("on your left") ? 0 : 2;
  if (g.type === "maze") { const l = g.text.split(/(?=On the |Straight )/).find(x => x.includes("chuckles")); return l.includes("left") ? 0 : l.includes("right") ? 2 : 1; }
  return 0;
}
function playMini(key, good, short) {
  const g = new MiniGame(key, short);
  for (let n = 0; n < 400 && !g.over; n++) {
    check((g.options.length === 3 || (g.type === "match" && g.options.length)) && new Set(g.options).size === g.options.length, "3 options " + key); check(g.sounds.every(s => sounds.has(s)), "sounds " + key);
    const [, snd] = g.pick(good ? best(g) : oneOf(g.options.map((_, i) => i))); check(sounds.has(snd), "sound " + key);
  }
  check(g.over && g.score >= 0 && g.score <= g.total, "over " + key); check(!good || g.perfect, "perfect " + key); check(!/[{}]|undefined/.test(g.result()), "result " + key);
  return g;
}
for (const key in GAMES) for (let i = 0; i < 100; i++) for (const good of [true, false]) for (const short of [true, false]) playMini(key, good, short);
for (const diff of ["gentle", "normal", "brave"]) for (const style of ["strike", "peace", "random"]) { let losses = 0;
  for (let g = 0; g < 60; g++) {
    let s = new State(diff);
    for (let n = 0; ; n++) {
      check(n < 2000, "never ends");
      s = State.loads(s.dumps()); const sc = SCENES[s.node]; seen.add(s.node);
      check(!/[{}]|undefined/.test(s.enter()), "text " + s.node);
      if (sc.kind === "battle") {
        const before = s.dumps();
        for (let t = 0; ; t++) {
          s = State.loads(before); const b = new Battle(s, sc.foe, sc.party, t); let k = 0;
          while (!b.result && k++ < 400) {
            const acts = b.actions().map(a => a[0]), low = Math.min(...b.party.map(h => s.hp[h])) < s.maxHp * .4;
            const heal = low && style !== "random" && ["miracle", "sing", "cake", "bandage", "pray"].find(a => acts.includes(a));
            const want = heal || (style === "random" ? oneOf(acts) : style);
            // Walk the pages like a player: 3 choices at most on each, and every action can be reached.
            let page = 0, found = false;
            for (let p = 0; p < 10 && !found; p++) { const m = b.menuPage(page); check(m.length >= 1 && m.length <= 3, m.length + " choices on a battle page"); if (m.some(([k, v]) => k === "act" && v === want)) found = true; else { const nx = m.find(([k]) => k === "page"); check(nx, want + " cannot be reached"); page = nx[1]; } }
            check(found, want + " is too far away");
            b.act(want);
          }
          if (b.result === "won" || b.result === "peace") { b.finish(); s.move(sc.win); break; }
          losses++; check(t < 200, "battle");
        }
      } else if (sc.kind === "game") { if (Math.random() < .2) s.skipGame(); else s.finishGame(playMini(sc.game, Math.random() < .5, Math.random() < .5)); }
      else if (sc.ending) { for (const f of ["married", "tanya", "james3"]) check(s.has(f), f); const e = s.ending()[0]; ends[e] = (ends[e] || 0) + 1; break; }
      else { const m = s.menu(); check(m.length === 3, "3 choices " + s.node); check(!/[{}]|undefined/.test(s.choose(oneOf(m)[0])), "say"); }
    }
  } report[diff + " " + style] = (losses / 60).toFixed(2) + " losses a game"; }
check(seen.size === Object.keys(SCENES).length, "some scenes were not reached");
check(Object.keys(ends).length === 4, "an ending cannot be reached");
// stories saved by version 1 still open
const old = JSON.parse(new State().dumps()); delete old.words; delete old.games;
for (const [a, b] of [...Object.entries(STORY.MOVED), ["cave", "cave"], ["b_silas", "b_silas"]]) check(State.loads(JSON.stringify({ ...old, node: a })).node === b, "old save " + a);
for (const bad of ["", "null", "[]", "{}", '{"node":"x"}']) { let ok = false; try { State.loads(bad); } catch (e) { ok = true; } check(ok, "bad save " + bad); }
console.log(report, ends); console.log("All tests passed.");
