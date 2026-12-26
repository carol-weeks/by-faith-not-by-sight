// The rules, the same as bf_rules.py. Copyright (C) 2026 Carol and Josh (jhdrummer3). GNU AGPL v3 or later.
"use strict";
const VIRTUES = ["faith", "courage", "wisdom", "love"], { SCENES, GAMES, WORDS, MOVED, USUAL, FOES, ITEMS, ENDINGS, DIFFICULTY } = STORY;
let random = Math.random;
const roll = (a, b) => a + Math.floor(random() * (b - a + 1)), oneOf = a => a[roll(0, a.length - 1)], div = (a, b) => Math.floor(a / b);
const joinAnd = a => !a.length ? "nothing" : a.length === 1 ? a[0] : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
function mixUp(a) { for (let i = a.length - 1; i > 0; i--) { const j = roll(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }

class State {
  constructor(difficulty = "normal") {
    Object.assign(this, { version: 1, node: "start", difficulty, faith: 1, courage: 1, wisdom: 1, love: 1, hp: { Sara: 24, James: 24 }, grace: 5,
      level: 1, xp: 0, money: 5, items: { bandage: 1, cake: 0, hymn: 0 }, flags: [], used: [], journal: [], words: {}, games: {} });
  }
  dumps() { return JSON.stringify(this); }
  static loads(text) {
    const s = new State(), d = JSON.parse(text);
    if (!d || typeof d !== "object") throw new Error("damaged save");
    if (!("words" in d)) d.words = {};       // stories saved before version 2 have no words or games
    if (!("games" in d)) d.games = {};
    if (typeof d.node === "string" && Object.hasOwn(MOVED, d.node)) d.node = MOVED[d.node];
    for (const k of Object.keys(s)) {
      if (typeof d[k] !== typeof s[k] || d[k] === null || Array.isArray(d[k]) !== Array.isArray(s[k])) throw new Error("damaged save: " + k);
    }
    for (const k of ["hp", "items"]) for (const n of Object.keys(s[k])) if (!Number.isInteger(d[k][n])) throw new Error("damaged save: " + k);
    if (!Object.values(d.words).every(v => typeof v === "string") || !Object.values(d.games).every(Number.isInteger)) throw new Error("damaged save: words");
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
  // put the player's own words into a text
  fill(text) { for (const k in WORDS) text = text.replaceAll("{" + k + "}", Object.hasOwn(this.words, k) ? this.words[k] : WORDS[k]); return text; }
  // set the next scene; a town page goes on by itself after enough visits
  move(to) {
    const sc = SCENES[to];
    if (sc.visits && new Set(this.flags.filter(f => f.startsWith("v_"))).size >= sc.visits) to = sc.then;
    this.node = to;
  }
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
    return this.fill(out);
  }
  // [[number, choice]]: the 3 choices of this scene, never more
  menu() { return (SCENES[this.node].choices || []).map((c, i) => [i, c]).filter(([, c]) => !(c.without && this.has(c.without))).slice(0, 3); }
  choose(i) {
    const node = this.node, c = SCENES[node].choices[i], out = [], gains = [];
    if (this.money < (c.cost || 0)) return `That costs ${c.cost} dollars, and you have ${this.money}.`;
    this.money += (c.money || 0) - (c.cost || 0);
    if (c.flag) this.flags.push(c.flag);
    if (c.word) this.words[c.word[0]] = c.word[1];
    if (c.say) out.push(this.fill(c.say));
    for (const v of VIRTUES) if (c[v]) { this[v] += c[v]; gains.push(`${v} up ${c[v]}`); }
    if (c.grace) { this.addGrace(c.grace); gains.push("grace restored"); }
    if (c.heal) { this.heal(c.heal); gains.push("health restored"); }
    for (const it of [].concat(c.item || [])) { this.items[it]++; gains.push("you have a " + ITEMS[it][0].toLowerCase()); }
    if (gains.length) { const g = joinAnd(gains); out.push(g[0].toUpperCase() + g.slice(1) + "."); }
    if (c.xp) out.push(this.addXp(c.xp));
    if (c.say && !node.startsWith("store")) this.journal.push("You chose: " + c.label);
    this.move(c.to);
    return out.filter(Boolean).join("\n\n");
  }
  // the mini game of this scene is over: collect the reward, and go to the next scene
  finishGame(g) {
    const sc = SCENES[this.node], first = !Object.hasOwn(this.games, sc.game), out = [];
    this.games[sc.game] = Math.max(g.score, this.games[sc.game] || 0);
    if (g.type === "weave") this.words[g.spec.word] = g.story();
    if (first) {
      const n = g.perfect ? 2 : 1; this[sc.gain] += n;
      out.push(`${sc.gain[0].toUpperCase() + sc.gain.slice(1)} up ${n}.`);
      if (g.perfect && sc.item) { this.items[sc.item]++; out.push(`And a present for a perfect game: a ${ITEMS[sc.item][0].toLowerCase()}.`); }
    }
    this.journal.push(`You played ${g.spec.name}.`);
    this.move(sc.win);
    return out.join(" ");
  }
  skipGame() { this.move(SCENES[this.node].win); }
  ending() {
    let best = "love";
    for (const v of ["faith", "wisdom", "courage"]) if (this[v] / USUAL[v] > this[best] / USUAL[best]) best = v;
    return ENDINGS[best];
  }
  status() {
    const inv = Object.entries(this.items).filter(([, n]) => n).map(([k, n]) => `${n} ${ITEMS[k][0].toLowerCase()}${n !== 1 ? "s" : ""}`);
    return `Sara's health ${this.hp.Sara} of ${this.maxHp}. James's health ${this.hp.James} of ${this.maxHp}. Grace ${this.grace} of ${this.maxGrace}. Level ${this.level}.\n\n` +
      `Faith ${this.faith}. Courage ${this.courage}. Wisdom ${this.wisdom}. Love ${this.love}.\n\nYou have ${this.money} dollars, and in your bag: ${joinAnd(inv)}.\n\nMini games played: ${Object.keys(this.games).length} of ${Object.keys(GAMES).length}.`;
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

// One mini game, the same as MiniGame in bf_rules.py. pick(i) returns [what happened, sound].
const WAYS = ["left", "ahead", "right"], WHERE = { left: "On the left", ahead: "Straight ahead", right: "On the right" };
const TRICKS = ["water drips. Plip. Plop.", "wind moans through a crack.", "there is no sound at all.", "bats rustle."];
class MiniGame {
  constructor(key, short = false) {
    const sp = GAMES[key];
    Object.assign(this, { key, spec: sp, type: sp.type, short, score: 0, at: 0, over: false, sounds: [] });
    if (this.type === "quiz" || this.type === "cue") {
      const n = sp.whole ? sp.rounds.length : short ? 3 : sp.n;
      let pick = mixUp(sp.rounds.map((_, i) => i)).slice(0, n);
      if (sp.ordered) pick.sort((a, b) => a - b);
      this.rounds = pick.map(i => sp.rounds[i]); this.total = n;
    } else if (this.type === "hunt") { this.rounds = mixUp([...sp.rounds]).slice(0, short ? 3 : sp.n); this.total = this.rounds.length; }
    else if (this.type === "cross") {
      this.puzzle = oneOf(sp.puzzles.filter(p => !!p.short === short)); this.rounds = mixUp([...this.puzzle.rows]); this.letters = []; this.total = this.rounds.length + 1;
    } else if (this.type === "match") {
      this.boards = short ? 1 : 2; this.deck = mixUp([...sp.cards]).slice(0, 3 * this.boards); this.total = 3; this.flips = 0;
    } else if (this.type === "tune") { this.lengths = short ? [2, 2, 3] : [2, 3, 4]; this.total = 3; }
    else if (this.type === "seek") {
      this.total = 3; this.steps = 0; this.x = oneOf(short ? [-1, 1] : [-2, -1, 1, 2]); this.y = short ? 1 : roll(2, 3);
      this.best = Math.abs(this.x) + this.y;
    } else if (this.type === "maze") { this.total = short ? 3 : sp.n; this.clean = true; }
    else { this.total = sp.steps.length; this.built = []; }
    this.turn();
  }
  get perfect() { return this.score === this.total; }
  story() { return this.built.join(" "); }
  turn() {
    const sp = this.spec;
    if (this.type === "quiz") {
      const [ask, answers, sound] = this.rounds[this.at];
      this.mix(answers); this.text = ask; this.sounds = sound ? [sound] : [];
    } else if (this.type === "cue") {
      const [ask, right, sound] = this.rounds[this.at];
      this.right = right; this.options = [...sp.choices]; this.text = ask; this.sounds = sound ? [sound] : [];
    } else if (this.type === "hunt") {
      const [word, wrong] = this.rounds[this.at], cap = w => w[0] + w.slice(1).toLowerCase(), fill = () => Array.from({ length: this.short ? 1 : 2 }, () => oneOf([..."BCDFGHJKLMNPQRSTVWXZ"])).join("");
      let row; do row = fill() + word + fill(); while (wrong.some(w => row.includes(w)) || row.split(word).length !== 2);
      this.mix([word, ...wrong].map(cap)); this.tries = 0; this.row = [...row].join(", ");
      this.text = `The letters are: ${this.row}. Which word is hiding there?`;
    } else if (this.type === "cross") {
      if (this.at < this.rounds.length) { const [clue, answers] = this.rounds[this.at]; this.text = `${clue} It has ${answers[0].length} letters.`; this.mix(answers); }
      else {
        this.text = `Now the final answer! Your letters are ${this.letters.join(", ")}, in mixed up order. The clue is: ${this.puzzle.clue} What is the final word?`;
        this.mix([this.puzzle.final, ...this.puzzle.wrong]);
      }
    } else if (this.type === "match") {
      // a new board: the same 3 cards in the top row and in the bottom row
      const cards = [0, 1, 2].map(() => this.deck.pop());
      this.rows = [mixUp([...cards]), mixUp([...cards])]; this.left = [[0, 1, 2], [0, 1, 2]]; this.first = null;
      this.deal(this.boards > 1 ? `Board ${this.at + 1} of ${this.boards}. ` : "");
    } else if (this.type === "tune") { this.seq = Array.from({ length: this.lengths[this.at] }, () => roll(0, 2)); this.tries = 0; this.hear(); }
    else if (this.type === "seek") this.place();
    else if (this.type === "maze") {
      const tricks = mixUp([...TRICKS]); this.way = oneOf(WAYS);
      this.text = mixUp(WAYS.map(w => `${WHERE[w]}, ` + (w === this.way ? "water chuckles and runs." : tricks.pop()))).join(" ") + ` Turns still to go: ${this.total - this.at}. Which way?`;
      this.options = ["Go left", "Go straight ahead", "Go right"]; this.sounds = ["water-" + this.way];
    } else { this.text = sp.steps[this.at][0]; this.options = sp.steps[this.at][1].map(p => p[0]); }
  }
  // put 3 answers in a new order; the first one is right
  mix(answers) { const order = mixUp([0, 1, 2]); this.right = order.indexOf(0); this.options = order.map(k => answers[k]); }
  // memory match: ask for the next card
  deal(before = "") {
    const row = this.first === null ? 0 : 1, n = this.left[0].length;
    if (!row) { this.text = `${before}${n} pair${n > 1 ? "s" : ""} to find. Turn over a card in the top row.`; this.right = 0; }
    else {
      const card = this.rows[0][this.first];
      this.text = `Now turn over a card in the bottom row. Where is the other card with ${card[0]}?`;
      this.right = this.left[1].findIndex(p => this.rows[1][p] === card);
    }
    this.options = this.left[row].map(p => `${row ? "Bottom" : "Top"} card ${p + 1}`); this.sounds = [];
  }
  hear() {
    const sp = this.spec; this.pos = 0;
    this.text = `Tune ${this.at + 1} of ${this.total}. Listen: ${this.seq.map(n => sp.notes[n].split(" ")[0].toLowerCase()).join(", ")}. Now play it back. Which one is first?`;
    this.options = [...sp.notes]; this.sounds = this.seq.map(n => sp.sounds[n]);
  }
  place() {
    const thing = this.spec.thing, far = this.y > 1 ? "far away" : this.y ? "close" : "very close", side = this.x < 0 ? "left" : this.x > 0 ? "right" : "ahead";
    this.text = !this.x ? `${thing} is straight ahead, ${far}.` : !this.y ? `${thing} is right beside you, on your ${side}.` : `${thing} is on your ${side}, and ahead, ${far}.`;
    this.options = ["Step to the left", "Walk straight ahead", "Step to the right"];
    this.sounds = [`${this.spec.sound}-${side}${this.y > 1 ? "-far" : ""}`];
  }
  next() { if (++this.at >= this.total) { this.over = true; this.sounds = []; } else this.turn(); }
  pick(i) {
    const sp = this.spec; let say = "", sound = null;
    if (this.type === "quiz" || this.type === "cue") {
      if (i === this.right) { this.score++; say = oneOf(sp.yes); sound = "right"; }
      else { const r = this.options[this.right]; say = `${sp.no} The answer was: ${r}${/[.?!"]$/.test(r) ? "" : "."}`; sound = "wrong"; }
      this.next();
    } else if (this.type === "hunt") {
      if (i === this.right) { if (!this.tries) this.score++; say = oneOf(sp.yes); sound = "right"; this.next(); }
      else {
        sound = "wrong";
        if (++this.tries === 1) { say = `${sp.no} Here is a clue. ${this.rounds[this.at][2]}`; this.text = `Once more, the letters are: ${this.row}. Which word is hiding there?`; }
        else { say = `${sp.no} The word was: ${this.options[this.right]}.`; this.next(); }
      }
    } else if (this.type === "cross") {
      const word = this.options[this.right];
      if (i === this.right) { this.score++; say = oneOf(sp.yes); sound = "right"; } else { say = `${sp.no} The answer was: ${word}.`; sound = "wrong"; }
      if (this.at < this.rounds.length) {
        const k = this.rounds[this.at][2]; this.letters.push(word[k - 1].toUpperCase());
        say += ` Letter ${k} of ${word} is ${word[k - 1].toUpperCase()}. Your letters so far: ${this.letters.join(", ")}.`;
      } else say += ` The final word is ${word}!`;
      this.next();
    } else if (this.type === "match") {
      sound = "page";                            // a card turns over, and then you hear what it is
      if (this.first === null) {
        this.first = this.left[0][i]; const card = this.rows[0][this.first];
        say = `Top card ${this.first + 1} is ${card[0]}.`; this.deal(); this.sounds = [card[1]];
      } else {
        this.flips++;
        const place = this.left[1][i], card = this.rows[1][place], found = card === this.rows[0][this.first];
        say = `Bottom card ${place + 1} is ${card[0]}. ` + (found ? oneOf(sp.yes) : sp.no);
        if (found) { this.left[0] = this.left[0].filter(p => p !== this.first); this.left[1] = this.left[1].filter(p => p !== place); }
        this.first = null;
        if (this.left[0].length) { this.deal(); this.sounds = [card[1], found ? "right" : "wrong"]; }
        else if (++this.at < this.boards) { say += " The board is empty! Here is a new one."; this.turn(); this.sounds = [card[1], "right"]; }
        else {
          // a player who remembers every card needs 5 tries for a board at most
          this.score = this.flips <= 5 * this.boards ? 3 : this.flips <= 8 * this.boards ? 2 : 1;
          this.over = true; this.sounds = []; say += ` That was the last pair. You needed ${this.flips} tries.`;
        }
      }
    } else if (this.type === "tune") {
      if (i === this.seq[this.pos]) {
        sound = sp.sounds[i];
        if (++this.pos === this.seq.length) { this.score++; say = "That's the whole tune! " + oneOf(sp.yes); this.next(); }
        else { this.text = `Right! Now bell ${this.pos + 1} of ${this.seq.length}. Which one comes next?`; this.sounds = []; }
      } else {
        sound = "wrong";
        if (++this.tries < 2) { say = `${sp.no} Listen once more.`; this.hear(); } else { say = `${sp.no} Never mind.`; this.next(); }
      }
    } else if (this.type === "seek") {
      this.steps++;
      if (i === 1 && !this.y) { say = "You walk ahead, and the sound is behind you. You step back again."; sound = "wrong"; }
      else if (i !== 1 && Math.abs(this.x - (i - 1)) > 3) { say = "You bump into a fence, and step back again."; sound = "wrong"; }
      else { if (i === 1) this.y--; else this.x -= i - 1; sound = "steps"; }
      if (!this.x && !this.y) {
        const extra = this.steps - this.best; this.score = extra <= 1 ? 3 : extra <= 4 ? 2 : 1;
        this.over = true; this.sounds = []; say = sp.found; sound = "right";
      } else this.place();
    } else if (this.type === "maze") {
      if (WAYS[i] === this.way) { this.score += this.clean ? 1 : 0; this.clean = true; say = "Yes! The water is louder here."; sound = "right"; this.next(); }
      else { this.clean = false; say = "Your cane finds a wall. You turn back, and listen again."; sound = "wrong"; this.turn(); }
    } else { say = sp.steps[this.at][1][i][1]; this.built.push(say); this.score++; sound = "page"; this.next(); }
    return [say, sound];
  }
  result() {
    const sp = this.spec;
    if (this.type === "weave") return `Here it is, all together:\n\n${this.story()}\n\n${sp.end}`;
    return (sp.end ? sp.end + "\n\n" : "") + `You got ${this.score} of ${this.total} ${sp.unit}.` + (this.perfect ? " A perfect game!" : " Well done!");
  }
}
if (typeof module !== "undefined") module.exports = { State, Battle, MiniGame, oneOf };
