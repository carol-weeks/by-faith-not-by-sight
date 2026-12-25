// The rules, the same as bf_rules.py. Copyright (C) 2026 carol. GNU AGPL v3 or later.
"use strict";
const VIRTUES = ["faith", "courage", "wisdom", "love"], { SCENES, FOES, ITEMS, ENDINGS, DIFFICULTY } = STORY;
let random = Math.random;
const roll = (a, b) => a + Math.floor(random() * (b - a + 1)), oneOf = a => a[roll(0, a.length - 1)], div = (a, b) => Math.floor(a / b);
const joinAnd = a => !a.length ? "nothing" : a.length === 1 ? a[0] : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
function mixUp(a) { for (let i = a.length - 1; i > 0; i--) { const j = roll(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }

class State {
  constructor(difficulty = "normal") {
    Object.assign(this, { version: 1, node: "start", difficulty, faith: 1, courage: 1, wisdom: 1, love: 1, hp: { Sara: 24, James: 24 }, grace: 5,
      level: 1, xp: 0, money: 5, items: { bandage: 1, cake: 0, hymn: 0 }, flags: [], used: [], journal: [] });
  }
  dumps() { return JSON.stringify(this); }
  static loads(text) {
    const s = new State(), d = JSON.parse(text);
    if (!d || typeof d !== "object") throw new Error("damaged save");
    for (const k of Object.keys(s)) {
      if (typeof d[k] !== typeof s[k] || d[k] === null || Array.isArray(d[k]) !== Array.isArray(s[k])) throw new Error("damaged save: " + k);
    }
    for (const k of ["hp", "items"]) for (const n of Object.keys(s[k])) if (!Number.isInteger(d[k][n])) throw new Error("damaged save: " + k);
    if (!Object.hasOwn(SCENES, d.node) || !Object.hasOwn(DIFFICULTY, d.difficulty)) throw new Error("damaged save");
    for (const k of Object.keys(s)) s[k] = d[k];
    return s;
  }
  get maxHp() { return 20 + 4 * this.level; }
  get maxGrace() { return 6 + div(this.faith, 4); }
  heal(n, who) { for (const h of who ? [who] : Object.keys(this.hp)) this.hp[h] = Math.min(this.maxHp, this.hp[h] + n); }
  addGrace(n) { this.grace = Math.max(0, Math.min(this.maxGrace, this.grace + n)); }
  addXp(n) {
    this.xp += n; const old = this.level;
    while (this.xp >= 25) { this.xp -= 25; this.level++; }
    if (this.level === old) return "";
    this.heal(999); return `Sara and James are stronger! They are now level ${this.level}.`;
  }
  has(f) { return this.flags.includes(f); }
  enter() {
    const sc = SCENES[this.node], text = [sc.text];
    for (const [f, para] of sc.extra || []) if (this.has(f)) text.push(para);
    if (!this.has("seen:" + this.node)) {
      this.flags.push("seen:" + this.node); this.journal.push(sc.title);
      if (sc.flag) this.flags.push(sc.flag);
      if (sc.heal) this.heal(sc.heal);
      for (const [f, items] of sc.gifts || []) if (this.has(f)) for (const i of items) this.items[i]++;
    }
    let out = text.join("\n\n");
    if (sc.ending) { const [name, para] = this.ending(); out = out.replace("{ending}", `Your ending: ${name}. ${para}`); }
    return out;
  }
  choices(node = this.node) {
    return (SCENES[node].choices || []).map((c, i) => [i, c]).filter(([i, c]) =>
      !(c.skip_empty && !this.choices(c.to).some(([, d]) => !d.leave)) &&
      !(c.need && !this.has(c.need)) && !(c.without && this.has(c.without)) && !(c.once && this.used.includes(node + ":" + i)));
  }
  // the multiple choice and the ways back; never more than 3 buttons in all
  menu() {
    const shown = this.choices(), ways = shown.filter(([, c]) => c.leave);
    return [shown.filter(([, c]) => !c.leave).slice(0, 3 - ways.length), ways];
  }
  choose(i) {
    const node = this.node, c = SCENES[node].choices[i], out = [], gains = [];
    if (this.money < (c.cost || 0)) return `That costs ${c.cost} dollars, and you have ${this.money}.`;
    this.money += (c.money || 0) - (c.cost || 0);
    if (c.once) this.used.push(node + ":" + i);
    if (c.flag) this.flags.push(c.flag);
    if (c.say) out.push(c.say);
    for (const v of VIRTUES) if (c[v]) { this[v] += c[v]; gains.push(`${v} up ${c[v]}`); }
    if (c.grace) { this.addGrace(c.grace); gains.push("grace restored"); }
    if (c.heal) { this.heal(c.heal); gains.push("health restored"); }
    if (c.item) { this.items[c.item]++; gains.push("you have a " + ITEMS[c.item][0].toLowerCase()); }
    if (gains.length) { const g = joinAnd(gains); out.push(g[0].toUpperCase() + g.slice(1) + "."); }
    if (c.xp) out.push(this.addXp(c.xp));
    if (c.say && !node.startsWith("store")) this.journal.push("You chose: " + c.label);
    this.node = c.to;
    return out.filter(Boolean).join("\n\n");
  }
  ending() {
    let best = "love";
    for (const v of ["faith", "wisdom", "courage"]) if (this[v] > this[best]) best = v;
    return ENDINGS[best];
  }
  status() {
    const inv = Object.entries(this.items).filter(([, n]) => n).map(([k, n]) => `${n} ${ITEMS[k][0].toLowerCase()}${n !== 1 ? "s" : ""}`);
    return `Sara's health ${this.hp.Sara} of ${this.maxHp}. James's health ${this.hp.James} of ${this.maxHp}. Grace ${this.grace} of ${this.maxGrace}. Level ${this.level}.\n\n` +
      `Faith ${this.faith}. Courage ${this.courage}. Wisdom ${this.wisdom}. Love ${this.love}.\n\nYou have ${this.money} dollars, and in your bag: ${joinAnd(inv)}.`;
  }
}

const PLANS = { charge: ["is about to charge", 4], rope: ["is getting ready to throw a rope", 2], wild: ["is about to swing wildly at everyone", 3], waver: ["is having second thoughts", 2] };
class Battle {
  constructor(state, foe, party, tries = 0) {
    const f = FOES[foe], ease = Math.max(.5, 1 - .15 * tries);
    Object.assign(this, { s: state, key: foe, party: [...party], name: f.name, hit: f.hit, result: null, miracle: false, tied: new Set() });
    this.strength = this.maxStrength = Math.max(1, Math.round(f.strength * ease));
    this.anger = this.maxAnger = Math.max(1, Math.round(f.anger * ease));
    for (const h of this.party) state.hp[h] = Math.max(state.hp[h], div(state.maxHp, 2));
    if (state.grace < 2) state.grace = 2;
    this.newRound();
  }
  newRound() {
    let n = roll(1, 11);
    for (const [p, [, w]] of Object.entries(PLANS)) { if (n <= w) { this.plan = p; break; } n -= w; }
    this.heard = this.guard = false;
    this.todo = this.party.filter(h => this.s.hp[h] > 0);
  }
  get actor() { return this.todo[0]; }
  status() {
    return `${this.name}: strength ${this.strength} of ${this.maxStrength}, anger ${this.anger} of ${this.maxAnger}. ` +
      this.party.map(h => `${h}: health ${this.s.hp[h]} of ${this.s.maxHp}`).join(". ") + `. Grace ${this.s.grace}.`;
  }
  actions() {
    const out = [["strike", `Strike with the ${this.actor === "Sara" ? "cane" : "staff"}`], ...(this.heard ? [] : [["listen", `Listen, to learn what ${this.name} will do`]]),
      ["peace", "Speak peace, to calm anger"], ["guard", "Guard, to protect everyone"], ["pray", "Pray, to gain 3 grace"]];
    if (this.s.grace >= 2) out.push(["sing", "Sing a hymn, to heal everyone, for 2 grace"]);
    if (this.s.grace >= 5 && !this.miracle) out.push(["miracle", "Amazing Grace, the great prayer, for 5 grace"]);
    for (const [k, [name, what]] of Object.entries(ITEMS)) if (this.s.items[k]) out.push([k, `Use a ${name.toLowerCase()}, which ${what}. You have ${this.s.items[k]}`]);
    return out;
  }
  // A short name for an action, for the More button.
  short(a) { return ({ strike: "Strike", listen: "Listen", peace: "Speak peace", guard: "Guard", pray: "Pray", sing: "Sing a hymn", miracle: "Amazing Grace" })[a] || "Use a " + ITEMS[a][0].toLowerCase(); }
  // The actions in pages, so a turn never shows more than 3 choices (same as bf_rules.py).
  pages() {
    let acts = this.actions();
    acts = [...acts.filter(a => a[0] === "strike"), ...acts.filter(a => a[0] === "peace"), ...acts.filter(a => a[0] !== "strike" && a[0] !== "peace")];
    if (acts.length <= 3) return [acts];
    const out = []; for (let i = 0; i < acts.length; i += 2) out.push(acts.slice(i, i + 2)); return out;
  }
  // [[kind, value, words]] for one page, 3 at most: kind "act" (an action) or "page" (the page it opens).
  menuPage(page = 0) {
    const pages = this.pages(); page %= pages.length;
    const out = pages[page].map(([a, t]) => ["act", a, t]);
    if (pages.length > 1) { const nxt = (page + 1) % pages.length; out.push(["page", nxt, (nxt === 0 ? "Back to the first choices: " : "More: ") + pages[nxt].map(([a]) => this.short(a)).join(" and ")]); }
    return out;
  }
  act(a) {
    const who = this.actor, s = this.s, out = [], f = this.name;
    if (this.tied.delete(who)) out.push([`${who} shakes off the rope.`, null]);
    if (a === "strike") {
      let n = 3 + s.level + div(s.courage, 4) + roll(0, 2);
      if (this.heard) n = Math.round(n * 1.5);
      this.strength = Math.max(0, this.strength - n);
      out.push([`${who} strikes${this.heard ? ", aiming by sound" : ""}. ${f} loses ${n} strength.`, "hit"]);
    } else if (a === "listen") {
      this.heard = true;
      this.anger = Math.max(1, this.anger - 1 - div(s.wisdom, 8));
      out.push([`${who} listens. ${f} ${PLANS[this.plan][0]}! Blows and kind words will do more this round, and no rope can catch you.`, "listen"]);
    } else if (a === "peace") {
      let n = 2 + div(s.level, 2) + div(s.love, 4) + roll(0, 2);
      if (this.heard) n = Math.round(n * 1.5);
      if (this.plan === "waver") { n *= 2; out.push([`Something in ${f} is listening.`, null]); }
      this.anger = Math.max(0, this.anger - n);
      out.push([`${who} speaks with kindness. ${f}'s anger drops by ${n}.`, "peace"]);
    } else if (a === "guard") { this.guard = true; out.push([`${who} stands guard.`, "guard"]); }
    else if (a === "pray") { s.addGrace(3); out.push([`${who} prays. You have ${s.grace} grace.`, "pray"]); }
    else if (a === "sing") {
      const n = 6 + div(s.faith, 4); s.grace -= 2; s.heal(n);
      out.push([`${who} sings a hymn. Everyone gains up to ${n} health.`, "hymn"]);
    } else if (a === "miracle") {
      const n = 5 + div(s.faith, 3); s.grace -= 5; this.miracle = true; s.heal(999);
      this.anger = Math.max(0, this.anger - n);
      out.push([`${who} lifts up a prayer, and grace falls like rain. Everyone is healed, and ${f}'s anger drops by ${n}.`, "miracle"]);
    } else if (ITEMS[a]) {
      s.items[a]--;
      if (a === "bandage") {
        const h = this.party.reduce((x, y) => s.hp[y] < s.hp[x] ? y : x); s.heal(12, h);
        out.push([`${who} uses a bandage. ${h} now has ${s.hp[h]} health.`, "pray"]);
      } else if (a === "cake") { s.heal(8); out.push([`${who} shares a honey cake. Everyone gains up to 8 health.`, "pray"]); }
      else { s.addGrace(4); out.push([`${who} reads a hymn page. You have ${s.grace} grace.`, "pray"]); }
    } else throw new Error(a);
    if (this.anger <= 0) this.result = "peace"; else if (this.strength <= 0) this.result = "won";
    if (this.result) return out;
    // fighting alone, you may listen and then still act
    if (a === "listen" && this.todo.length === 1 && this.party.filter(h => s.hp[h] > 0).length === 1) return out;
    this.todo.shift();
    if (!this.todo.length) {
      this.foeTurn(out);
      if (!this.result) {
        this.newRound();
        for (const h of [...this.todo]) if (this.tied.has(h) && this.todo.length > 1) {
          this.todo.splice(this.todo.indexOf(h), 1); this.tied.delete(h);
          out.push([`${h} is busy with the rope and misses this turn.`, null]);
        }
      }
    }
    return out;
  }
  hurt(h, n, out) {
    n = Math.max(1, Math.round(n * DIFFICULTY[this.s.difficulty][1]));
    if (this.guard) n = Math.max(1, div(n, 2));
    this.s.hp[h] = Math.max(0, this.s.hp[h] - n);
    out.push([`${h} loses ${n} health.${this.s.hp[h] ? "" : ` ${h} is too hurt to fight!`}`, "hurt"]);
  }
  foeTurn(out) {
    const alive = this.party.filter(h => this.s.hp[h] > 0), target = oneOf(alive), f = this.name;
    if (this.plan === "charge") {
      if (this.guard) {
        const n = 4 + this.s.level; this.strength = Math.max(0, this.strength - n);
        out.push([`${f} charges straight into your guard, and loses ${n} strength!`, "hit"]);
        if (this.strength <= 0) this.result = "won";
      } else { out.push([`${f} charges at ${target}!`, "steps"]); this.hurt(target, this.hit + 2 + roll(0, 2), out); }
    } else if (this.plan === "rope") {
      if (this.heard) out.push([`${f} throws a rope. You hear it coming, and duck.`, "rope"]);
      else { out.push([`${f}'s rope catches ${target}!`, "rope"]); this.tied.add(target); this.hurt(target, Math.max(1, div(this.hit, 2)), out); }
    } else if (this.plan === "wild") {
      out.push([`${f} swings wildly!`, "steps"]);
      for (const h of alive) this.hurt(h, Math.max(1, this.hit - 1 + roll(0, 1)), out);
    } else out.push([`${f} hesitates, and does nothing.`, null]);
    if (!this.party.some(h => this.s.hp[h] > 0)) this.result = "lost";
  }
  finish() {
    const f = FOES[this.key], sc = SCENES[this.s.node], peace = this.result === "peace", out = [peace ? sc.peace : sc.won];
    this.s.money += f.money;
    if (peace) { this.s.love += 2; this.s.flags.push("peace_" + this.key); out.push("You won by making peace! Love up 2."); }
    else { this.s.courage += 2; out.push("You won the battle! Courage up 2."); }
    if (f.money) out.push(`The thankful townsfolk give you ${f.money} dollars.`);
    out.push(this.s.addXp(f.xp)); this.s.heal(8);
    for (const h of this.party) this.s.hp[h] = Math.max(1, this.s.hp[h]);
    this.s.journal.push(`${peace ? "Made peace with" : "Defeated"} ${this.name}.`);
    return out.filter(Boolean).join("\n\n");
  }
}

class Cave {
  constructor(steps) { this.left = steps; this.turn(); }
  turn() {
    const where = { left: "On the left, ", ahead: "Straight ahead, ", right: "On the right, " }, ways = Object.keys(where);
    const bad = mixUp(["water drips. Plip. Plop.", "wind moans through a crack.", "there is no sound at all.", "bats rustle."]);
    this.way = oneOf(ways);
    this.text = mixUp(ways.map(w => where[w] + (w === this.way ? "water chuckles and runs." : bad.pop()))).join(" ");
  }
  go(way) { const ok = way === this.way; if (ok) this.left--; if (this.left) this.turn(); return ok; }
}
if (typeof module !== "undefined") module.exports = { State, Battle, Cave, oneOf };
