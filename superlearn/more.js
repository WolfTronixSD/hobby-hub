// Superlearning Alpha v1.2: subjects front and centre, bulk loading 25/50/100 cards from the internet,
// card of the day, surprise subject, new badges and a clearer home and decks screen.
const SUBJ_MINE = ["mine", "✍️", "My own", "Eigene"];
const BUILTIN_SUBJ = { "de-en": "lang", "es-en": "lang", nato: "radio", qcodes: "radio", capitals: "geo", brain: "science" };
const subjInfo = (k) => SUBJECTS.find((x) => x[0] === k) || SUBJ_MINE;
const subjName = (k) => { const s = subjInfo(k); return T(s[2], s[3]); };
function subjOfDeck(d) {
  if (!d) return "mine";
  if (d.subj) return d.subj;
  if (d.libId) { const e = LIB.find((x) => x.id === d.libId); if (e) return e.subj; }
  if (BUILTIN_SUBJ[d.id]) return BUILTIN_SUBJ[d.id];
  const s = `${d.src || ""} ${d.name}`;
  if (/FrequencyWords|MyMemory/.test(s)) return "lang";
  if (/Countries|Capitals|Hauptstädte|Flags|Flaggen/i.test(s)) return "geo";
  if (/On this day|Heute vor/i.test(s)) return "history";
  if (/Trivia|Wikipedia|Wikidata/i.test(s)) return "fun";
  return "mine";
}
Object.assign(BADGES, {
  road: ["🚗", "Road scholar", "Lernen auf Rädern"], hoarder: ["📦", "Card collector (500)", "Kartensammler (500)"],
  polymath: ["🌈", "Polymath: 6 subjects", "Universalgenie: 6 Themen"], lucky: ["🎰", "Feeling lucky", "Glückspilz"], bulk: ["🚚", "100 cards in one go", "100 Karten auf einmal"]
});
function checkCollector() {
  if (S.decks.reduce((n, d) => n + d.cards.length, 0) >= 500) badge("hoarder");
  if (new Set(S.decks.map(subjOfDeck).filter((k) => k !== "mine")).size >= 6) badge("polymath");
}

/* ---------- bulk loading from free sources ---------- */
const BULK = {
  tdb: { science: [17, 30], math: [19], geo: [22], history: [23], tech: [18], electronics: [30, 18], music: [12, 25, 13], life: [27, 17], fun: [9, 11, 14, 15, 16, 10], radio: [28, 30] },
  tapi: { science: ["science"], geo: ["geography"], history: ["history"], music: ["music", "arts_and_literature"], life: ["food_and_drink", "society_and_culture"], fun: ["general_knowledge", "film_and_tv", "sport_and_leisure"] },
  get srcName() { return { tdb: "Open Trivia DB", tapi: "The Trivia API", vocab: "MyMemory", gen: T("generated", "generiert"), lib: T("library", "Bibliothek") }; },
  token: null, lastTdb: 0,
  wait: (ms) => new Promise((r) => setTimeout(r, ms)),
  async tdbBatch(cat, amount) {
    try { if (!this.token) this.token = (await Loaders.json("https://opentdb.com/api_token.php?command=request")).token; } catch {}
    const gap = 5200 - (Date.now() - this.lastTdb); if (gap > 0) await this.wait(gap); // Open Trivia DB allows one request every 5 seconds
    this.lastTdb = Date.now();
    const d = await Loaders.json(`https://opentdb.com/api.php?amount=${amount}&category=${cat}&type=multiple&encode=url3986${this.token ? "&token=" + this.token : ""}`);
    if (d.response_code === 1 && amount > 10) return this.tdbBatch(cat, 10);
    return (d.results || []).map((q) => ({ f: Loaders.decode(q.question), b: Loaders.decode(q.correct_answer), c: q.incorrect_answers.map((x) => Loaders.decode(x)) }));
  },
  async tapiBatch(cat, amount) {
    const d = await Loaders.json(`https://the-trivia-api.com/v2/questions?limit=${Math.min(50, amount)}&categories=${cat}`);
    return (Array.isArray(d) ? d : []).map((q) => ({ f: q.question.text, b: q.correctAnswer, c: q.incorrectAnswers }));
  },
  fromGenerators(subj, n) {
    const gens = GENERATORS.filter((g) => g.subj === subj); if (!gens.length) return [];
    const out = new Map();
    for (let k = 0; out.size < n && k < 40; k++) for (const c of gens[k % gens.length].make()) if (out.size < n && !out.has(c.f)) out.set(c.f, c);
    return Loaders.shuffle([...out.values()]);
  },
  fromLibrary(subj, n, have) { return Loaders.shuffle(LIB.filter((e) => e.subj === subj || subj === "all").flatMap(libCards).filter((c) => !have.has(c.f))).slice(0, n); },
  // collect n new cards for a subject; online first, then generators and the built-in library as a fallback
  async collect(subj, n, have, progress) {
    const got = new Map(), add = (list, src) => { let k = 0; for (const c of list) if (got.size < n && c.f && c.b && !have.has(c.f) && !got.has(c.f)) { got.set(c.f, c); k++; } used[src] = (used[src] || 0) + k; progress && progress(got.size, n); return k; };
    const used = {}, jobs = [];
    (this.tapi[subj] || []).forEach((c) => jobs.push(["tapi", c])); (this.tdb[subj] || []).forEach((c) => jobs.push(["tdb", c]));
    Loaders.shuffle(jobs);
    let fails = 0, idle = 0;
    for (let k = 0; got.size < n && jobs.length && k < 14 && idle < jobs.length * 2; k++) {
      const [kind, cat] = jobs[k % jobs.length], need = Math.min(50, n - got.size);
      try { const list = kind === "tdb" ? await this.tdbBatch(cat, need) : await this.tapiBatch(cat, need); if (!add(list, kind)) idle++; }
      catch { fails++; idle++; if (fails >= 3) break; }
    }
    if (got.size < n) add(this.fromGenerators(subj, (n - got.size) * 2), "gen");
    if (got.size < n) add(this.fromLibrary(subj, n - got.size, new Set([...have, ...got.keys()])), "lib");
    return { cards: [...got.values()], used };
  },
  vocabPair(d) {
    const LG = Loaders.LANGS, b = (l) => Voice.base(l);
    if (d && subjOfDeck(d) === "lang" && b(d.fl) !== b(d.bl) && LG[b(d.fl)] && LG[b(d.bl)]) return [b(d.fl), b(d.bl)];
    return [S.lang === "de" ? (S.vocabFrom || "es") : (S.vocabFrom || "de"), S.lang];
  },
  // load n more cards for a subject into its "Internet" deck (or a vocab deck for a language pair) and make it the current deck
  async more(subj, n, opts = {}, progress) {
    let deck, list, used = {};
    if (subj === "lang") {
      const [from, to] = opts.pair || this.vocabPair(deckById(S.deck)), key = `${from}-${to}`, LG = Loaders.LANGS;
      deck = S.decks.find((x) => x.online === "lang-" + key);
      if (!deck) deck = addDeck({ name: `${LG[from][0]} → ${LG[to][0]} · ${T("Top words", "Top-Wörter")}`, emoji: "🔤", fl: LG[from][1], bl: LG[to][1], src: "FrequencyWords + MyMemory", cards: [], subj: "lang", online: "lang-" + key });
      S.vocabNext = S.vocabNext || {}; const start = S.vocabNext[key] || 40;
      try { list = (await Loaders.vocab({ from, to, start, amount: n }, progress)).cards; S.vocabNext[key] = start + n; used.vocab = list.length; }
      catch {
        const have = new Set(deck.cards.map((c) => c.f));
        list = Loaders.shuffle(LIB.filter((e) => e.subj === "lang" && Voice.base(e.fl) === from).flatMap(libCards).filter((c) => !have.has(c.f))).slice(0, n); used.lib = list.length;
        if (!list.length) throw new Error(T("The word list needs an internet connection.", "Die Wortliste braucht eine Internetverbindung."));
      }
    } else {
      deck = S.decks.find((x) => x.online === subj);
      if (!deck) deck = addDeck({ name: `${subjName(subj)} · ${T("Internet mix", "Internet-Mix")}`, emoji: subjInfo(subj)[1], fl: "en-US", bl: "en-US", src: "Open Trivia DB · The Trivia API", cards: [], subj, online: subj });
      ({ cards: list, used } = await this.collect(subj, n, new Set(deck.cards.map((c) => c.f)), progress));
    }
    const have = new Set(deck.cards.map((c) => c.f)), fresh = list.filter((c) => !have.has(c.f));
    deck.cards.push(...fresh); S.deck = deck.id; save();
    if (fresh.length >= 100) badge("bulk"); badge("loader"); checkCollector();
    return { deck, added: fresh.length, used };
  }
};
async function loadMore(subj, n, opts = {}) {
  const host = opts.host, old = host ? host.innerHTML : "";
  if (host) host.innerHTML = `<div class="loadbox"><div class="row sp"><b>⏳ ${T("Fetching", "Lade")} ${n} ${subjName(subj)} ${T("cards…", "Karten…")}</b><span id="lmN">0/${n}</span></div><div class="bar" style="margin-top:8px"><i id="lmBar" style="width:2%"></i></div><p class="mut small" style="margin:6px 0 0">${T("Trivia sites allow one request every few seconds, so 100 cards take about half a minute.", "Quiz-Seiten erlauben nur alle paar Sekunden eine Anfrage, 100 Karten dauern etwa eine halbe Minute.")}</p></div>`;
  const prog = (a, b) => { const x = $("#lmN"), y = $("#lmBar"); if (x) x.textContent = `${a}/${b}`; if (y) y.style.width = Math.max(2, (a / b) * 100) + "%"; };
  try {
    const r = await BULK.more(subj, n, opts, prog);
    if (!r.added) { toast("📡 " + T("No new cards found right now. Try another subject.", "Gerade keine neuen Karten gefunden. Probier ein anderes Thema."), 3500); if (host) host.innerHTML = old; return null; }
    const src = Object.entries(r.used).filter(([, v]) => v).map(([k, v]) => `${v} ${BULK.srcName[k] || k}`).join(" · ");
    Snd.sfx("match"); Confetti.burst(r.added >= 50 ? 160 : 90); addXp(Math.min(20, Math.round(r.added / 5)));
    toast(`✅ +${r.added} ${subjName(subj)} → ${r.deck.name}${src ? " (" + src + ")" : ""}`, 4000);
    return r;
  } catch (e) { toast("📡 " + (e.message || e), 3000); if (host) host.innerHTML = old; return null; }
}
const amountBtns = (subj) => `<div class="amounts">${[25, 50, 100].map((n) => `<button class="btn amt" data-more="${n}" data-subj="${subj}"><b>+${n}</b><small>${T("cards", "Karten")}</small></button>`).join("")}</div>`;

/* ---------- subject picker: what do you want to learn? ---------- */
function openSubjectPicker(onDone, startSubj) {
  const done = onDone || ((deck) => go("deck", deck.id));
  const counts = (k) => S.decks.filter((d) => subjOfDeck(d) === k).length + BUILTIN_DECKS.filter((d) => BUILTIN_SUBJ[d.id] === k).length;
  const grid = () => sheet(`<h2>🎯 ${T("What do you want to learn?", "Was willst du lernen?")}</h2>
    <div class="subjgrid">${SUBJECTS.filter((s) => s[0] !== "all").map(([k, e, en, de]) => `<button class="subjtile" data-pick="${k}"><span>${e}</span><b>${T(en, de)}</b><small>${counts(k) ? counts(k) + " " + T("decks", "Decks") : T("new!", "neu!")}</small></button>`).join("")}
    ${S.decks.some((d) => subjOfDeck(d) === "mine") ? `<button class="subjtile" data-pick="mine"><span>✍️</span><b>${T("My own", "Eigene")}</b><small>${counts("mine")} ${T("decks", "Decks")}</small></button>` : ""}</div>
    <button class="btn wide" id="spLucky" style="margin-top:12px">🎰 ${T("Surprise me!", "Überrasch mich!")}</button>`, (s) => {
    $$("[data-pick]", s).forEach((b) => b.onclick = () => page(b.dataset.pick));
    $("#spLucky", s).onclick = () => { closeSheet(); surprise(); };
  });
  const page = (k) => {
    const [, e] = subjInfo(k), mine = allDecks().filter((d) => subjOfDeck(d) === k), libs = LIB.filter((x) => x.subj === k && !libAdded(x.id)), gens = GENERATORS.filter((g) => g.subj === k);
    const LG = Loaders.LANGS, pair = BULK.vocabPair(deckById(S.deck));
    sheet(`<button class="btn sm" id="spBack">‹ ${T("Subjects", "Themen")}</button>
      <div class="subjhead"><span>${e}</span><h2>${subjName(k)}</h2></div>
      ${k !== "mine" ? `<div class="card"><h3>🌐 ${T("New cards from the internet", "Neue Karten aus dem Internet")}</h3>
        ${k === "lang" ? `<div class="row" style="flex-wrap:nowrap;margin-bottom:8px"><select id="spFrom">${Object.entries(LG).map(([c, v]) => `<option value="${c}" ${c === pair[0] ? "selected" : ""}>${v[0]}</option>`).join("")}</select><span>→</span><select id="spTo">${Object.entries(LG).map(([c, v]) => `<option value="${c}" ${c === pair[1] ? "selected" : ""}>${v[0]}</option>`).join("")}</select></div>` : ""}
        <div id="spLoad">${amountBtns(k)}</div><p class="mut small" style="margin:8px 0 0">${k === "lang" ? T("The most common words, translated. Each load continues where the last one stopped.", "Die häufigsten Wörter, übersetzt. Jeder Abruf macht da weiter, wo der letzte aufgehört hat.") : T("Free quiz questions, topped up with generated and library cards when offline.", "Gratis-Quizfragen, offline aufgefüllt mit generierten und Bibliothekskarten.")}</p></div>` : ""}
      ${mine.length ? `<h3>📂 ${T("Your decks", "Deine Decks")}</h3><div class="grid">${mine.map((d) => `<button class="tile ${d.id === S.deck ? "cur" : ""}" data-use="${d.id}"><span class="em">${d.emoji}</span><b>${esc(d.name)}</b><small>${d.cards.length} ${T("cards", "Karten")} · ${dueCount(d)} ${T("due", "fällig")}</small></button>`).join("")}</div>` : ""}
      ${libs.length || gens.length ? `<h3 style="margin-top:14px">📚 ${T("Free from the library", "Gratis aus der Bibliothek")}</h3><div class="grid">${gens.map((g) => `<button class="tile" data-sgen="${g.id}"><span class="em">${g.emoji}</span><b>${esc(S.lang === "de" ? g.name[1] : g.name[0])}</b><small>∞ ${T("endless", "endlos")}</small></button>`).join("")}${libs.map((x) => `<button class="tile" data-slib="${x.id}"><span class="em">${x.emoji}</span><b>${esc(libName(x))}</b><small>${libCards(x).length} ${T("cards", "Karten")}</small></button>`).join("")}</div>` : ""}`, (s) => {
      $("#spBack", s).onclick = grid;
      $$("[data-use]", s).forEach((b) => b.onclick = () => { S.deck = b.dataset.use; save(); closeSheet(); toast(`🎯 ${deckById(S.deck).name}`); done(deckById(S.deck)); });
      $$("[data-slib]", s).forEach((b) => b.onclick = () => { const d = addDeck(libDeck(LIB.find((x) => x.id === b.dataset.slib))); S.deck = d.id; save(); checkCollector(); closeSheet(); Snd.sfx("match"); toast(`✅ ${d.name}`); done(d); });
      $$("[data-sgen]", s).forEach((b) => b.onclick = () => { const d = addDeck(genDeck(GENERATORS.find((g) => g.id === b.dataset.sgen))); S.deck = d.id; save(); closeSheet(); Snd.sfx("match"); toast(`✅ ${d.name}`); done(d); });
      $$("[data-more]", s).forEach((b) => b.onclick = async () => {
        const opts = { host: $("#spLoad", s) };
        if (k === "lang") { const f = $("#spFrom", s).value, t = $("#spTo", s).value; if (f === t) return toast(T("Pick two different languages", "Zwei verschiedene Sprachen wählen")); opts.pair = [f, t]; S.vocabFrom = f; }
        const r = await loadMore(k, +b.dataset.more, opts); if (r) { closeSheet(); done(r.deck); }
      });
    });
  };
  startSubj ? page(startSubj) : grid();
}

/* ---------- surprise me: slot machine picks a subject ---------- */
function surprise() {
  Snd.unlock();
  const subs = SUBJECTS.filter((s) => s[0] !== "all");
  sheet(`<div class="center"><h2>🎰 ${T("Spinning…", "Dreht…")}</h2><div class="reel" id="reel">❓</div><div id="reelName" class="mut" style="min-height:24px"></div><div id="reelLoad"></div></div>`, async (s) => {
    let k = 0, delay = 50; const pick = subs[Math.random() * subs.length | 0];
    const open = () => !!$("#reel", s) && s.isConnected && !$("#sheetWrap").hidden;
    while (delay < 360) { if (!open()) return; const x = subs[k++ % subs.length]; $("#reel", s).textContent = x[1]; $("#reelName", s).textContent = T(x[2], x[3]); Snd.sfx("tick"); await new Promise((r) => setTimeout(r, delay)); delay *= 1.13; }
    if (!open()) return; $("#reel", s).textContent = pick[1]; $("#reel", s).classList.add("win"); $("#reelName", s).innerHTML = `<b style="font-size:22px;color:var(--tx)">${T(pick[2], pick[3])}!</b>`;
    Snd.sfx("win"); buzz(30); badge("lucky"); Voice.say(T(`Today you learn ${pick[2]}!`, `Heute lernst du ${pick[3]}!`), T("en-US", "de-DE"), { force: true });
    const r = await loadMore(pick[0], 25, { host: $("#reelLoad", s) });
    if (r && open()) { closeSheet(); go("study", { deck: r.deck.id, mode: "learn" }); }
  });
}

/* ---------- card of the day ---------- */
function cardOfDay() {
  const day = Math.floor(Date.now() / 864e5), all = LIB.flatMap((e) => libCards(e).map((c) => ({ c, e })));
  return all[(day * 7919) % all.length];
}

/* ---------- home: "now learning" first ---------- */
const _homeView = Views.home;
Views.home = (el) => {
  _homeView(el);
  const d = deckById(S.deck) || allDecks()[0]; if (!d) return;
  const k = subjOfDeck(d), m = mastery(d), due = dueCount(d), cod = cardOfDay(), o = Snd.o;
  const now = document.createElement("section"); now.className = "card nowl";
  now.innerHTML = `<div class="nowtop"><span class="subjchip" id="nlSubj">${subjInfo(k)[1]} ${subjName(k)} ▾</span><span class="mut small">${T("Now learning", "Du lernst gerade")}</span></div>
    <button class="nowdeck" id="nlPick"><span class="em">${d.emoji}</span><span class="nm"><b>${esc(d.name)}</b><small>${d.cards.length} ${T("cards", "Karten")} · ${due} ${T("due", "fällig")} · ${Math.round(m * 100)}% ${T("mastered", "gemeistert")}</small></span><span class="mut">›</span></button>
    <div class="bar" style="margin:10px 0 12px"><i style="width:${Math.round(m * 100)}%"></i></div>
    <div class="nowgo"><button class="btn pri big" id="nlLearn">🧠 ${T("Learn", "Lernen")}</button><button class="btn big" id="nlCar">🚗 ${T("Car mode", "Automodus")}</button></div>
    ${k !== "mine" ? `<div class="mut small" style="margin:12px 0 6px">🌐 ${T(`Get more ${subjName(k)} cards from the internet:`, `Mehr ${subjName(k)}-Karten aus dem Internet:`)}</div><div id="nlLoad">${amountBtns(k)}</div>` : ""}
    <div class="row" style="margin-top:10px"><button class="btn sm" id="nlOther">🎯 ${T("Other subject", "Anderes Thema")}</button><button class="btn sm" id="nlLucky">🎰 ${T("Surprise me", "Überrasch mich")}</button><button class="btn sm ${o.musicOn ? "pri" : ""}" id="nlMusic">🎻 ${T("Baroque 60 BPM", "Barock 60 BPM")} ${o.musicOn ? "✓" : ""}</button></div>`;
  el.prepend(now);
  const cd = document.createElement("section"); cd.className = "card cod";
  cd.innerHTML = `<div class="row sp"><b>📅 ${T("Card of the day", "Karte des Tages")}</b><span class="mut small">${cod.e.emoji} ${esc(libName(cod.e))}</span></div>
    <div class="codf">${cod.c.e ? cod.c.e + " " : ""}${esc(cod.c.f)}</div><div class="codb" id="codB">👆 ${T("tap to reveal", "zum Aufdecken tippen")}</div>
    <div class="row"><button class="btn sm" id="codSay">🔊</button><button class="btn sm" id="codAdd">${libAdded(cod.e.id) ? "✓" : "＋"} ${T("this deck", "dieses Deck")}</button></div>`;
  el.querySelector(".stats").after(cd);
  const grid = el.querySelector(".grid"); grid.insertAdjacentHTML("afterbegin", `<button class="tile" data-go="car"><span class="em">🚗</span><b>${T("Car mode", "Automodus")}</b><small>${T("Hands-free, voice & wheel buttons", "Freihändig, Stimme & Lenkradtasten")}</small></button>`);
  $("[data-go=car]", grid).onclick = () => go("car");
  $("#nlPick").onclick = $("#nlOther").onclick = () => openSubjectPicker(() => go("home"));
  $("#nlSubj").onclick = () => openSubjectPicker(() => go("home"), k === "mine" ? null : k);
  $("#nlLearn").onclick = () => go("study", { deck: d.id, mode: "learn" });
  $("#nlCar").onclick = () => go("car");
  $("#nlLucky").onclick = surprise;
  $("#nlMusic").onclick = () => { Snd.unlock(); o.musicOn ? Snd.stopMusic() : Snd.startMusic(); updateTop(); save(); go("home"); };
  $$("[data-more]", now).forEach((b) => b.onclick = async () => { const r = await loadMore(k, +b.dataset.more, { host: $("#nlLoad") }); if (r) go("home"); });
  $("#codB").onclick = (e) => { e.currentTarget.innerHTML = `<b>${esc(cod.c.b)}</b>`; Snd.sfx("flip"); };
  $("#codSay").onclick = async () => { Snd.unlock(); await Voice.say(cod.c.f, cod.e.fl, { force: true }); Voice.say(cod.c.b, cod.e.bl, { force: true }); };
  $("#codAdd").onclick = () => { const have = libAdded(cod.e.id); if (have) return go("deck", have.id); const nd = addDeck(libDeck(cod.e)); toast(`✅ ${nd.name}`); go("deck", nd.id); };
};

/* ---------- decks screen grouped by subject ---------- */
Views.cards = (el) => {
  const groups = new Map(); allDecks().forEach((d) => { const k = subjOfDeck(d); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(d); });
  const order = [...SUBJECTS.map((s) => s[0]), "mine"].filter((k) => groups.has(k));
  const cur = deckById(S.deck);
  el.innerHTML = `
  <div class="row sp"><h1>🃏 ${T("Your decks", "Deine Decks")}</h1><button class="btn" id="cNew2">✍️ ${T("Make your own", "Eigenes")}</button></div>
  <div class="getbar"><button class="btn pri big" id="cGet">🌐 ${T("Get new cards: 25 · 50 · 100", "Neue Karten holen: 25 · 50 · 100")}</button><button class="btn big" id="cLib">📚 ${T("Library", "Bibliothek")}</button></div>
  <p class="mut small">${T("Wrong answers come back a few cards later until you know them. Right ones wait longer and longer.", "Falsche Antworten kommen ein paar Karten später wieder, bis du sie kannst. Richtige warten immer länger.")}</p>
  ${order.map((k) => `<div class="subjsec"><div class="row sp"><h2>${subjInfo(k)[1]} ${subjName(k)} <span class="mut small">${groups.get(k).length}</span></h2>${k !== "mine" ? `<button class="btn sm" data-gmore="${k}">＋ ${T("more", "mehr")}</button>` : ""}</div>
    <div class="grid">${groups.get(k).map((d) => { const m = mastery(d), due = dueCount(d); return `<button class="tile ${cur && cur.id === d.id ? "cur" : ""}" data-deck="${d.id}"><span class="em">${d.emoji}</span><b>${esc(d.name)}</b><small>${d.cards.length} ${T("cards", "Karten")}${S.swap[d.id] ? " · 🔁" : ""}</small><div class="bar" style="margin-top:auto"><i style="width:${Math.round(m * 100)}%"></i></div>${due ? `<span class="badge pill">${due}</span>` : ""}</button>`; }).join("")}</div></div>`).join("")}`;
  $$("[data-deck]", el).forEach((b) => b.onclick = () => go("deck", b.dataset.deck));
  $$("[data-gmore]", el).forEach((b) => b.onclick = () => openSubjectPicker(null, b.dataset.gmore));
  $("#cGet").onclick = () => openSubjectPicker();
  $("#cLib").onclick = () => go("library"); $("#cNew2").onclick = () => editDeck();
};

/* ---------- deck screen: subject chip, more cards, car mode ---------- */
const _deckView = Views.deck;
Views.deck = (el, id) => {
  _deckView(el, id);
  const d = deckById(id); if (!d) return;
  const k = subjOfDeck(d), head = el.querySelector(".deckhead");
  if (head) head.insertAdjacentHTML("beforebegin", `<span class="subjchip" id="dSubj" style="margin-bottom:10px">${subjInfo(k)[1]} ${subjName(k)}</span>`);
  $("#dSubj").onclick = () => openSubjectPicker(null, k === "mine" ? null : k);
  const modes = el.querySelector(".modes");
  modes.insertAdjacentHTML("afterbegin", `<button class="tile" id="dCar"><span class="em">🚗</span><b>${T("Car mode", "Automodus")}</b><small>${T("Hands-free: listen, think, hear the answer", "Freihändig: hören, denken, Antwort hören")}</small></button>`);
  $("#dCar").onclick = () => { S.deck = d.id; save(); go("car"); };
  if (k !== "mine") {
    modes.insertAdjacentHTML("afterend", `<section class="card"><h3>🌐 ${T(`More ${subjName(k)} cards from the internet`, `Mehr ${subjName(k)}-Karten aus dem Internet`)}</h3><div id="dLoad">${amountBtns(k)}</div></section>`);
    $$("[data-more]", el).forEach((b) => b.onclick = async () => { const r = await loadMore(k, +b.dataset.more, { host: $("#dLoad") }); if (r) go("deck", r.deck.id); });
  }
};
