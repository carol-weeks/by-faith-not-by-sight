// Plays the phone's rules many times: node mobile/test_rules.js
const fs = require("fs"), path = require("path"), www = path.join(__dirname, "www");
const R = new Function("module", fs.readFileSync(www + "/story.js", "utf8") + fs.readFileSync(www + "/rules.js", "utf8") + ";return {State,Battle,Cave,oneOf,SCENES,ENDINGS};")(undefined);
const { State, Battle, Cave, oneOf, SCENES, ENDINGS } = R, seen = new Set(), ends = {}, report = {};
const check = (ok, why) => { if (!ok) throw new Error(why); };
for (const diff of ["gentle", "normal", "brave"]) for (const style of ["strike", "peace", "random"]) { let losses = 0;
  for (let g = 0; g < 150; g++) {
    let s = new State(diff);
    for (let n = 0; ; n++) {
      check(n < 2000, "never ends");
      s = State.loads(s.dumps()); const sc = SCENES[s.node]; seen.add(s.node);
      check(!s.enter().includes("{"), "text"); 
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
          if (b.result === "won" || b.result === "peace") { b.finish(); s.node = sc.win; break; }
          losses++; check(t < 200, "battle");
        }
      } else if (sc.kind === "cave") { const c = new Cave(sc.steps); while (c.left) { check(c.text.split("chuckles").length === 2, "cave"); c.go(oneOf(["left", "ahead", "right"])); } s.node = sc.win; }
      else if (sc.ending) { for (const f of ["married", "tanya", "james3"]) check(s.has(f), f); const e = s.ending()[0]; ends[e] = (ends[e] || 0) + 1; break; }
      else { const [a, w] = s.menu(); check(a.length + w.length === 3 || (["c2", "c2_visit"].includes(s.node) && a.length + w.length < 3), "3 buttons " + s.node); const o = [...a, ...w]; check(o.length, s.node); s.choose(oneOf(o)[0]); }
    }
  } report[diff + " " + style] = (losses / 150).toFixed(2) + " losses a game"; }
check(seen.size === Object.keys(SCENES).length, "some scenes were not reached");
for (const bad of ["", "null", "[]", "{}", '{"node":"x"}']) { let ok = false; try { State.loads(bad); } catch (e) { ok = true; } check(ok, "bad save " + bad); }
console.log(report, ends); console.log("All tests passed.");
