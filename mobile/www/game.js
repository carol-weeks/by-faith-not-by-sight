// By Faith, Not by Sight for Android: the screens. Copyright (C) 2026 Carol and Josh (jhdrummer3). GNU AGPL v3 or later.
"use strict";
const $ = id => document.getElementById(id), native = window.AppNative || null;
const NAME = "By Faith, Not by Sight";
const HELP = `By Faith, Not by Sight is a story that you help to tell.

Every part of the story asks you a question, with 3 choices. With TalkBack, swipe right to move through them, and double tap to choose. The game saves by itself after every scene.

The story remembers you. A carving, a song, a favorite place, a promise: the things you choose come back later, and in your ending.

Mini games: there are 21 along the way, with memory match, trivia, word hunt, a crossword and fill in the blank too. You can play them all by ear. Before each one you can play it, play a shorter and easier one, or go on with the story. You can't lose a mini game. After a mini game you can play it again for fun. To play any of them at any time, choose More on the title page, and then Mini games.

The buttons at the bottom of every page save your story in one of three places, repeat the page, tell you your status, open your journal, describe the picture, and open this help and the settings. Each new picture is also described after the story. You can turn that off in settings. Your phone's Back button goes back.

Battles: Sara and James take turns, and then the outlaw moves. There are two ways to win. Bring the outlaw's strength down to nothing with your cane and staff, or bring the outlaw's anger down to nothing by speaking peace. Outlaws you make peace with may help you later.

Listen to learn what an outlaw will do next. If the outlaw will charge, guard. If the outlaw is having second thoughts, speak peace. Praying gives you grace, and grace lets you sing hymns that heal, or pray the great prayer, Amazing Grace.

You can't lose the game. If Sara and James fall, they can always get up and try again.

Your choices build faith, courage, wisdom and love. The one that grows the most decides which of the four endings you get.`;

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
};
const prefs = { speech: true, sound: true, music: true, vibrate: true, pictures: true, dark: false, size: 20, rate: 1 };
try { const p = JSON.parse(store.get("prefs")) || {}; for (const k in prefs) if (typeof p[k] === typeof prefs[k]) prefs[k] = p[k]; } catch (e) { /* use the normal settings */ }

// ---------------------------------------------------------------- speech
const talkBack = () => !!(native && native.isScreenReaderOn());
function speak(text) { if (native && prefs.speech && !talkBack()) native.speak(text, prefs.rate, true); }
function hush() { if (native) native.stop(); }
// a short message, without changing the page
let flip = false;
function tell(text) { flip = !flip; $("live").textContent = text + (flip ? " " : ""); speak(text); }

// ---------------------------------------------------------------- sound
let ac = null, music = null;
const buffers = {};
function audio() { if (!ac) ac = new AudioContext(); if (ac.state === "suspended" && !document.hidden) ac.resume(); return ac; }
async function load(name) {
  if (!buffers[name]) buffers[name] = fetch(`sounds/${name}.wav`).then(r => r.arrayBuffer()).then(b => audio().decodeAudioData(b));
  return buffers[name];
}
async function start(name, volume, wait = 0) {
  try {
    const buf = await load(name), src = ac.createBufferSource(), g = ac.createGain();
    src.buffer = buf; g.gain.value = volume; src.connect(g).connect(ac.destination); src.start(ac.currentTime + wait);
    return src;
  } catch (e) { delete buffers[name]; return null; }
}
function play(name, wait = 0) {
  if (!name) return;
  if (prefs.sound) start(name, .8, wait);
  if (prefs.vibrate && navigator.vibrate && ["hit", "hurt", "wrong", "thunder"].includes(name)) navigator.vibrate(name === "hit" ? 40 : 120);
}
let musicTurn = 0;
function stopMusic() { musicTurn++; if (music) { try { music.stop(); } catch (e) { /* already over */ } music = null; } }
async function playMusic() {
  stopMusic(); if (!prefs.music) return;
  const turn = musicTurn, m = await start("grace", .25);
  if (turn === musicTurn) music = m; else if (m) m.stop();
}
document.addEventListener("visibilitychange", () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });

// ---------------------------------------------------------------- pages
let page = null, side = false, spoken = "", art = "sunrise", described = "";
let state = null, battle = null, mini = null, saved = "", beforeBattle = "", tries = 0;
function make(tag, props, ...kids) { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; }
function button(text, fn) { return make("button", { type: "button", textContent: text, onclick: fn }); }

// options: [[words, function]]
function show(p) {
  art = p.art || art;
  if (!p.side && art !== described && prefs.pictures) {
    // describe each new picture as part of the page, after the story
    described = art;
    p = { ...p, art, text: p.text + "\n\nPicture: " + STORY.PICTURES[art] };
  }
  if (!p.side) page = p;
  side = !!p.side;
  const pic = $("picture");
  pic.src = `pictures/${art}.png`; pic.alt = "Picture: " + STORY.PICTURES[art];
  const n = p.options.length, words = `${p.title}. ${p.text}`, mc = p.mc || 0;
  const said = (list, from) => list.map(([t], i) => `${i + from}: ${/[.?!]"$/.test(t) ? t : t.replace(/\.$/, "") + "."}`).join(" ");
  spoken = words + "\n\n" + (mc ? `Multiple choice. Pick 1 of ${mc}. ${said(p.options.slice(0, mc), 1)}`
    + (n > mc ? " Or " + said(p.options.slice(mc), mc + 1) : "") : (n > 1 ? "Choices. " : "") + said(p.options, 1));
  const main = $("main"), old = [...main.children];
  // TalkBack reads all of this when it gets the focus; swiping moves through the pieces
  const story = make("div", { className: "story", tabIndex: -1 }, make("h1", { textContent: p.title }), ...p.text.split("\n\n").map(t => make("p", { textContent: t })));
  story.setAttribute("role", "group");
  story.setAttribute("aria-label", `${words} ${mc ? `Multiple choice follows. Pick 1 of ${mc}.` : n > 1 ? n + " choices follow." : ""}`);
  main.append(story, ...(p.extra || []));
  let done = false;                          // one tap, one choice
  const list = make("div", {});
  if (mc) { list.setAttribute("role", "group"); list.setAttribute("aria-label", `Multiple choice. Pick 1 of ${mc}.`); list.append(make("p", { textContent: `Multiple choice. Pick 1 of ${mc}:` })); }
  p.options.forEach(([t, fn], i) => {
    if (mc && i === mc) list.append(make("p", { textContent: "Or:" }));
    const b = button(mc && i < mc ? `${i + 1}. ${t}` : t, () => { if (done) return; done = true; hush(); play("click"); fn(); });
    if (mc && i < mc) b.setAttribute("aria-label", `${t}. Answer ${i + 1} of ${mc}.`);
    list.append(b);
  });
  main.append(list);
  // move the focus first and clear the old page after, or TalkBack loses its place
  story.focus({ preventScroll: true });
  for (const o of old) o.remove();
  scrollTo(0, 0);
  if (p.sound) play(p.sound);
  if (p.music) playMusic();
  const now = spoken;
  setTimeout(() => { if (now === spoken) speak(spoken); }, p.wait || (p.sound ? 700 : 50));
}
function goBack() { show({ ...page, sound: null, music: false }); }
function sidePage(title, text, extra, options = [], sound) { hush(); show({ title, text, extra, sound, side: true, options: [...options, ["Go back", goBack]] }); }
function repeat() {
  const n = mini && !side ? mini.sounds.length : 0, now = spoken;
  if (n) { hush(); turnSounds(0); setTimeout(() => { if (now === spoken) speak(spoken); }, 250 + 650 * n); } else speak(spoken);
  const s = $("main").querySelector(".story"); s.blur(); setTimeout(() => s.focus(), 100);
  scrollTo(0, 0);
}
window.voiceReady = () => { if (page && page.title === NAME) speak(spoken); };
window.appBack = () => {
  hush();
  if (side) goBack(); else if (page.title === NAME) { stopMusic(); return false; } else titlePage();
  return true;
};

function titlePage() {
  battle = mini = null;
  const has = store.get("save");
  show({ title: NAME, text: "A story of love, faith and courage in the 1800s. You help to tell it.\n\nSara and James are both blind. Together they will face outlaws, find love, play a great many games, and walk by the grace of God.\n\n\"For we walk by faith, not by sight.\" Second Corinthians 5:7.",
    options: [...(has ? [["Continue your story", loadGame]] : []), ["Begin a new story", () => newPage()], ...(has ? [] : [["How to play", helpPage]]), ["More: mini games and saved stories", morePage]], art: "sunrise", music: true });
}
function morePage() {
  show({ title: "More", text: "What would you like to do? Help and settings are on the buttons at the bottom.", art: "sunrise",
    options: [["Play a mini game", () => porch(0)], ["Open a story you saved", loadPage], ["Go back", titlePage]] });
}
function newPage(sure) {
  if (store.get("save") && !sure) show({ title: "A New Story", text: "You already have a story under Continue. A new one will replace it. Stories in your three save places are kept.",
    options: [["Begin a new story anyway", () => newPage(true)], ["Go back, and keep my story", titlePage]] });
  else show({ title: "A New Story", text: "How hard should the battles be?", options: Object.entries(STORY.DIFFICULTY).map(([k, [t]]) => [t, () => { state = new State(k); go(); }]) });
}

// ----------------------------------------------------------- mini games
const isWeave = k => STORY.GAMES[k].type === "weave";
// every mini game, 2 at a time, and a button for the next ones
function porch(p) {
  const keys = Object.keys(STORY.GAMES), n = Math.ceil(keys.length / 2), on = q => keys.slice(q * 2, q * 2 + 2), nxt = (p + 1) % n, name = k => STORY.GAMES[k].name;
  show({ title: "Mini Games", text: `Page ${p + 1} of ${n}. Play as often as you like. Your phone's Back button goes to the title page.`, art: "home",
    options: [...on(p).map(k => [name(k), () => miniIntro(k, p)]), [(nxt ? "More: " : "Back to the first games: ") + on(nxt).map(name).join(" and "), () => porch(nxt)]] });
}
function miniIntro(k, p) {
  const a = Object.values(STORY.SCENES).find(sc => sc.game === k).art, w = isWeave(k);
  show({ title: STORY.GAMES[k].name, text: STORY.GAMES[k].how + againTip(k), art: a, options: [[w ? "Begin" : "Play", () => miniStart(k, false, a, p)],
    [w ? "Choose for me, and let me hear it" : "Play a shorter, easier game", () => miniStart(k, w ? null : true, a, p)], ["Go back to the mini games", () => porch(p)]] });
}
// short: an easier game; null: the game chooses every piece by itself.
// p: the page of the mini game list; null: a part of the story; -1: again, for fun, in the story
function miniStart(key, short, a, p = null) {
  mini = new MiniGame(key, !!short); Object.assign(mini, { art: a, page: p, how: short });
  if (short === null) { while (!mini.over) mini.pick(roll(0, 2)); miniEnd(""); } else miniTurn("");
}
function miniTurn(before) {
  const m = mini, where = !["tune", "seek", "maze", "match"].includes(m.type) ? `${m.at + 1} of ${m.total}. ` : "";
  show({ title: m.spec.name, text: after(before, where + m.text), art: m.art, mc: m.options.length, wait: m.sounds.length ? 700 + 650 * m.sounds.length : 450, options: m.options.map((o, i) => [o, () => miniPick(i)]) });
  turnSounds(450);
}
// the sounds of this turn, one after another
function turnSounds(from) { const now = spoken; mini.sounds.forEach((s, i) => setTimeout(() => { if (now === spoken) play(s); }, from + 650 * i)); }
const hasSounds = g => ["cue", "tune", "seek", "maze", "match"].includes(g.type) || (g.type === "quiz" && g.rounds.some(r => r[2]));
const againTip = k => !hasSounds(STORY.GAMES[k]) ? "" : " Press Repeat to hear the sounds again.";
function miniPick(i) { const [say, sound] = mini.pick(i); play(sound); if (mini.over) miniEnd(say); else miniTurn(say); }
function miniEnd(before) {
  const m = mini, w = m.type === "weave"; mini = null;
  let text = after(w ? "" : before, m.result());
  const again = () => miniStart(m.key, m.how, m.art, m.page === null ? -1 : m.page);
  if (m.page === null) { const r = state.finishGame(m); if (r) text += "\n\n" + r; saved = state.dumps(); save(); }
  else if (m.page === -1 && w) { state.words[m.spec.word] = m.story(); saved = state.dumps(); save(); }   // the story remembers the newest one
  show({ title: m.spec.name, text, art: m.art, sound: m.perfect ? "victory" : "right", options: m.page === null || m.page === -1
    ? [["Go on with the story", () => go()], [w ? "Make a different one" : "Play it again, just for fun", again]]
    : [["Play it again", again], ["Go back to the mini games", () => porch(m.page)], ["Go to the title page", titlePage]] });
}
function loadGame() { openStory("save", store.get("save")); }
function openStory(key, text) {
  try { state = State.loads(text); }
  catch (e) {
    store.set(key + "-damaged", store.get(key) || "");
    try { localStorage.removeItem(key); } catch (e2) { /* nothing to do */ }
    show({ title: "Your Saved Story", text: "I'm sorry, your saved story could not be opened.", options: [["Go to the title page", titlePage]] });
    return;
  }
  go("Welcome back.");
}
// three places to keep stories; each holds {when, story}
const SLOTS = ["slot-1", "slot-2", "slot-3"];
function readSlot(k) { try { return JSON.parse(store.get(k)); } catch (e) { return null; } }
function slotText(k) {
  if (!store.get(k)) return "empty";
  try {
    const d = readSlot(k), s = State.loads(d.story);
    const when = new Date(d.when).toLocaleString("en-US", { month: "long", day: "numeric", hour: "numeric", minute: "2-digit" });
    return `${STORY.SCENES[s.node].title}, level ${s.level}, saved ${when}`;
  } catch (e) { return "cannot be read"; }
}
function savePage() {
  if (!state) { sidePage("Save Your Story", "There is no story to save yet. Begin or continue a story first."); return; }
  sidePage("Save Your Story", "Choose a place to save. The game also saves by itself after every scene." + (battle ? " You are in a battle, so this will save from the start of the battle." : mini ? " You are in a mini game, so this will save from the start of the mini game." : ""), [],
    SLOTS.map((k, i) => [`Save place ${i + 1}: ${slotText(k)}`, () => saveSlot(i)]));
}
function saveSlot(i, sure) {
  const k = SLOTS[i];
  if (store.get(k) && !sure) {
    sidePage("Replace It?", `Save place ${i + 1} already has a story: ${slotText(k)}. Replace it with this one?`, [],
      [["Yes, replace it", () => saveSlot(i, true)], ["No, choose another place", savePage]]);
  } else if (store.set(k, JSON.stringify({ when: Date.now(), story: saved })))
    sidePage("Saved", `Your story is saved in place ${i + 1}. To come back to it, choose Open a story you saved, on the title page.`, [], [], "right");
  else sidePage("Not Saved", "Your story could not be saved. The phone's storage may be full.");
}
function loadPage() {
  if (!SLOTS.some(k => store.get(k))) { show({ title: "Open a Saved Story", text: "You have not saved a story in one of the three places yet. Press Save while you play to save one.", options: [["Go to the title page", titlePage]] }); return; }
  show({ title: "Open a Saved Story", text: "Which story would you like to open? It will become the story under Continue.",
    options: [...SLOTS.map((k, i) => [k, i]).filter(([k]) => store.get(k)).map(([k, i]) => [`Place ${i + 1}: ${slotText(k)}`, () => openStory(k, (readSlot(k) || {}).story)]), ["Go back", titlePage]] });
}
function save() { if (!store.set("save", saved)) tell("Your story could not be saved. The phone's storage may be full."); }
const after = (before, text) => (before ? before + "\n\n" : "") + text;

function go(before = "", newTries = 0) {
  const sc = STORY.SCENES[state.node];
  saved = state.dumps(); save();
  battle = mini = null;
  const text = state.enter();
  if (sc.kind === "battle") {
    beforeBattle = saved; tries = newTries;
    battle = new Battle(state, sc.foe, sc.party, tries);
    const f = STORY.FOES[sc.foe];
    battlePage(after(before, `${sc.text} You face ${f.name}, ${f.about}`), sc.sound);
  } else if (sc.kind === "game") {
    const spec = STORY.GAMES[sc.game], w = isWeave(sc.game);
    show({ title: "Mini Game: " + sc.title, text: after(before, text) + "\n\nHow to play: " + spec.how + againTip(sc.game), art: sc.art, sound: sc.sound, mc: 3, options: [
      [w ? "Begin" : "Play", () => miniStart(sc.game, false, sc.art)], [w ? "Choose for me, and let me hear it" : "Play a shorter, easier game", () => miniStart(sc.game, w ? null : true, sc.art)],
      [sc.skip, () => { state.skipGame(); go(); }]] });
  } else {
    const list = state.menu();
    show({ title: sc.title, text: after(before, text), art: sc.art, sound: sc.sound, music: sc.music, mc: sc.ending ? 0 : list.length,
      options: sc.ending ? [["Go to the title page", titlePage]] : list.map(([i, c]) => [state.fill(c.label), () => go(state.choose(i))]) });
  }
}
// One turn of a battle: never more than 3 choices. More opens the next page.
function battlePage(text, sound, page = 0) {
  const options = battle.menuPage(page).map(([kind, v, t]) => [t, kind === "act" ? () => act(v) : () => battlePage("", null, v)]);
  show({ title: `${battle.actor}'s turn${page ? ", more choices" : ""}`, text: `${text ? text + "\n\n" : ""}${battle.status()}\n\nWhat will ${battle.actor} do?`, art: STORY.SCENES[state.node].art, sound,
    mc: options.length, options });
}
function act(a) {
  const results = battle.act(a), text = results.map(r => r[0]).join(" "), b = battle;
  results.filter(r => r[1]).forEach((r, i) => play(r[1], i * .35));
  if (b.result === "won" || b.result === "peace") {
    const reward = b.finish();
    state.move(STORY.SCENES[state.node].win); saved = state.dumps(); save(); battle = null;
    show({ title: b.result === "peace" ? "Peace!" : "Victory!", text: `${text}\n\n${reward}`, options: [["Go on", () => go()]], sound: "victory" });
  } else if (b.result === "lost") {
    battle = null;
    show({ title: "Fallen, but Not Forsaken", text: `${text}\n\nSara and James are down. But "My grace is sufficient for thee: for my strength is made perfect in weakness." They can rise and try again, and it will be a little easier.`,
      options: [["Rise, and try again", () => { state = State.loads(beforeBattle); state.heal(999); state.addGrace(99); go("By the grace of God, you rise.", tries + 1); }], ["Go to the title page", titlePage]], sound: "pray" });
  } else battlePage(text);
}
// ----------------------------------------------------------- side pages
function statusPage() { sidePage("Status", state ? (battle ? battle.status() + "\n\n" : "") + state.status() : "Your story has not begun yet."); }
function journalPage() { sidePage("Your Journal", state && state.journal.length ? state.journal.join("\n\n") : "Nothing has happened yet."); }
function picturePage() { sidePage("The Picture", STORY.PICTURES[art]); }
function helpPage() { sidePage("How to Play", HELP); }
function applyPrefs() {
  document.body.classList.toggle("dark", prefs.dark);
  document.body.style.fontSize = prefs.size + "px";
  store.set("prefs", JSON.stringify(prefs));
  if (!prefs.music) stopMusic();
  if (!prefs.speech) hush();
}
function settingsPage() {
  const extra = [];
  for (const [k, t] of [["speech", "Read aloud when TalkBack is off"], ["sound", "Sound effects"], ["music", "Music"], ["vibrate", "Vibration"], ["pictures", "Describe each new picture"], ["dark", "High contrast, yellow on black"]]) {
    const box = make("input", { type: "checkbox", checked: prefs[k], onchange: e => { prefs[k] = e.target.checked; applyPrefs(); if (k === "music" && prefs.music) playMusic(); speak(`${t}, ${prefs[k] ? "on" : "off"}`); } });
    extra.push(make("label", { className: "check" }, box, " " + t));
  }
  for (const [k, t, opts] of [["size", "Text size", [["16", "Small"], ["20", "Normal"], ["26", "Large"], ["34", "Very large"]]],
    ["rate", "Reading speed", [["0.75", "Slow"], ["1", "Normal"], ["1.5", "Fast"], ["2", "Very fast"]]]]) {
    const sel = make("select", { onchange: e => { prefs[k] = Number(e.target.value); applyPrefs(); speak(`${t}, ${sel.selectedOptions[0].textContent}`); } }, ...opts.map(([v, n]) => make("option", { value: v, textContent: n })));
    sel.value = String(prefs[k]);
    extra.push(make("label", {}, t, sel));
  }
  sidePage("Settings", "Change these the way you like. They are saved right away.", extra);
}
for (const [t, fn] of [["Save", savePage], ["Repeat", repeat], ["Status", statusPage], ["Journal", journalPage], ["Picture", picturePage], ["How to play", helpPage], ["Settings", settingsPage]]) $("bar").append(button(t, fn));
applyPrefs();
titlePage();
// when the app has just opened, TalkBack may not be ready to read the first page yet
setTimeout(() => { if (talkBack() && page.title === NAME && !side) repeat(); }, 1500);
