// Superlearning Alpha card library screen: free decks by subject, endless generators, online sources.
const libAdded = (id) => S.decks.find((d) => d.libId === id);
function libDeck(e) { return { name: libName(e), emoji: e.emoji, fl: e.fl, bl: e.bl, src: T("Superlearning library", "Superlearning-Bibliothek"), cards: libCards(e), libId: e.id, subj: e.subj }; }
function genDeck(g) { return { name: `${S.lang === "de" ? g.name[1] : g.name[0]} 🎲`, emoji: g.emoji, fl: "en-US", bl: "en-US", src: T("Generated", "Generiert"), cards: g.make(), subj: g.subj }; }
function addAndGo(d, mode) {
  const deck = addDeck(d); addXp(5); Snd.sfx("match"); Confetti.burst(70);
  toast(`✅ ${deck.emoji} ${deck.name} · ${deck.cards.length} ${T("cards", "Karten")}`); closeSheet();
  go(mode ? "study" : "deck", mode ? { deck: deck.id, mode } : deck.id);
}
function libPreview(e, gen) {
  const d = gen ? genDeck(e) : libDeck(e), have = !gen && libAdded(e.id);
  sheet(`<div class="deckhead"><span class="em">${d.emoji}</span><div><h2 style="margin:0">${esc(d.name)}</h2><div class="mut small">${gen ? T("Endless: a fresh random set every time", "Endlos: jedes Mal ein neuer Zufallssatz") : d.cards.length + " " + T("cards", "Karten")}</div></div></div>
    <div class="card list" style="margin-top:12px">${d.cards.slice(0, 12).map((c) => `<div class="li"><span class="f">${c.e ? c.e + " " : ""}${esc(c.f)}</span><span class="b">${esc(c.b)}</span></div>`).join("")}${d.cards.length > 12 ? `<div class="mut small center" style="padding:8px">+ ${d.cards.length - 12} ${T("more", "weitere")}</div>` : ""}</div>
    <div class="row">${have ? `<button class="btn pri" id="lpOpen">📂 ${T("Open my copy", "Meine Kopie öffnen")}</button>` : `<button class="btn pri" id="lpStudy">🧠 ${T("Add & learn", "Hinzufügen & lernen")}</button><button class="btn" id="lpQuiz">🔘 ${T("Add & quiz", "Hinzufügen & Quiz")}</button><button class="btn" id="lpAdd">＋ ${T("Just add", "Nur hinzufügen")}</button>`}<button class="btn" id="lpSay" aria-label="listen">🔊</button></div>`, (s) => {
    if (have) $("#lpOpen", s).onclick = () => { closeSheet(); go("deck", have.id); };
    else { $("#lpStudy", s).onclick = () => addAndGo(d, "learn"); $("#lpQuiz", s).onclick = () => addAndGo(d, "quiz"); $("#lpAdd", s).onclick = () => addAndGo(d); }
    $("#lpSay", s).onclick = async () => { Snd.unlock(); const c = d.cards[0]; await Voice.say(c.f, d.fl, { force: true }); Voice.say(c.b, d.bl, { force: true }); };
  });
}
Views.library = (el) => {
  let subj = S.libSubj || "all", q = "";
  const match = (e, gen) => {
    if (subj !== "all" && e.subj !== subj) return false;
    if (!q) return true;
    const n = norm(q); if (norm(e.name.join(" ")).includes(n)) return true;
    return !gen && norm(e.text).includes(n);
  };
  const subjOf = (k) => SUBJECTS.find((x) => x[0] === k) || SUBJECTS[0];
  const draw = () => {
    const libs = LIB.filter((e) => match(e)), gens = GENERATORS.filter((g) => match(g, true));
    $("#libBody").innerHTML = `
      ${!q && subj === "all" ? `<button class="tile" id="libBuffet" style="min-height:0;margin-bottom:14px;flex-direction:row;align-items:center;gap:14px;width:100%"><span class="em">🍱</span><span><b>${T("Brain buffet", "Gehirn-Buffet")}</b><br><small>${T("20 random cards from every subject, new each time", "20 Zufallskarten aus allen Themen, jedes Mal neu")}</small></span></button>` : ""}
      ${gens.length ? `<h3>🎲 ${T("Endless practice", "Endlos üben")}</h3><div class="grid">${gens.map((g) => `<button class="tile" data-gen="${g.id}"><span class="em">${g.emoji}</span><b>${esc(S.lang === "de" ? g.name[1] : g.name[0])}</b><small>${subjOf(g.subj)[1]} ${T("fresh every time", "immer neu")}</small><span class="badge pill">∞</span></button>`).join("")}</div>` : ""}
      ${libs.length ? `<h3 style="margin-top:16px">📦 ${T("Ready-made decks", "Fertige Decks")} <span class="mut small">${libs.length}</span></h3><div class="grid">${libs.map((e) => `<button class="tile" data-lib="${e.id}"><span class="em">${e.emoji}</span><b>${esc(libName(e))}</b><small>${subjOf(e.subj)[1]} ${libCards(e).length} ${T("cards", "Karten")}</small>${libAdded(e.id) ? `<span class="badge pill">✓</span>` : ""}</button>`).join("")}</div>` : ""}
      ${!libs.length && !gens.length ? `<div class="card center mut">🔍 ${T("Nothing found. Try the online sources below.", "Nichts gefunden. Probier die Online-Quellen unten.")}</div>` : ""}
      <h3 style="margin-top:18px">🌐 ${T("Free online sources", "Gratis Online-Quellen")}</h3>
      <div class="card"><b>❓ The Trivia API</b> <span class="mut small">· ${T("20 fresh questions, English", "20 neue Fragen, Englisch")}</span><div class="chips" style="margin-top:8px">${OnlineMore.TRIVIA_API.map((c) => `<button class="chip" data-tapi="${c[0]}">${c[1]} ${T(c[2], c[3])}</button>`).join("")}</div></div>
      <div class="card"><b>🧠 Wikidata</b> <span class="mut small">· ${T("live from the free knowledge base, in your language", "live aus der freien Wissensdatenbank, in deiner Sprache")}</span><div class="chips" style="margin-top:8px">${OnlineMore.WIKIDATA.map((c) => `<button class="chip" data-wd="${c[0]}">${c[1]} ${T(c[2], c[3])}</button>`).join("")}</div></div>
      <button class="btn wide" id="libMore">🌐 ${T("More: vocab in 10 languages, Open Trivia DB (24 topics), flags, Wikipedia, CSV…", "Mehr: Vokabeln in 10 Sprachen, Open Trivia DB (24 Themen), Flaggen, Wikipedia, CSV…")}</button>`;
    $$("[data-lib]", el).forEach((b) => b.onclick = () => libPreview(LIB.find((e) => e.id === b.dataset.lib)));
    $$("[data-gen]", el).forEach((b) => b.onclick = () => libPreview(GENERATORS.find((g) => g.id === b.dataset.gen), true));
    const bf = $("#libBuffet", el);
    if (bf) bf.onclick = () => {
      const pick = Loaders.shuffle(LIB.flatMap((e) => libCards(e))).slice(0, 20);
      libPreview({ id: "buffet", emoji: "🍱", name: [`Brain buffet ${new Date().toLocaleDateString("en-US")}`, `Gehirn-Buffet ${new Date().toLocaleDateString("de-DE")}`], make: () => pick }, true);
    };
    const run = async (btn, fn) => {
      const old = btn.innerHTML; btn.disabled = true; btn.innerHTML = "⏳ " + old;
      try { const d = await fn(); badge("loader"); addAndGo(d); }
      catch (e) { btn.disabled = false; btn.innerHTML = old; toast("📡 " + T("Couldn't load that right now", "Gerade nicht ladbar") + ` (${e.message || e})`, 3500); }
    };
    $$("[data-tapi]", el).forEach((b) => b.onclick = () => run(b, () => OnlineMore.triviaApi({ cat: b.dataset.tapi })));
    $$("[data-wd]", el).forEach((b) => b.onclick = () => run(b, () => OnlineMore.wikidata(b.dataset.wd, S.lang)));
    $("#libMore", el).onclick = openLoader;
  };
  const total = LIB.reduce((s, e) => s + libCards(e).length, 0);
  el.innerHTML = `<button class="btn sm" id="libBack">‹ ${T("My decks", "Meine Decks")}</button>
    <h1 style="margin-top:12px">📚 ${T("Card library", "Kartenbibliothek")}</h1>
    <p class="mut">${T(`${LIB.length} free decks with ${total} cards, ${GENERATORS.length} endless practice decks and live online sources. Tap one to preview, then add it.`, `${LIB.length} Gratis-Decks mit ${total} Karten, ${GENERATORS.length} Endlos-Übungen und Live-Online-Quellen. Antippen für die Vorschau, dann hinzufügen.`)}</p>
    <input type="text" id="libQ" placeholder="🔍 ${T("Search: elements, Italian, Git, capitals…", "Suchen: Elemente, Italienisch, Git, Hauptstädte…")}" style="margin-bottom:10px">
    <div class="chips" id="libSubj" style="margin-bottom:14px">${SUBJECTS.map(([k, e, en, de]) => `<button class="chip ${subj === k ? "on" : ""}" data-subj="${k}">${e} ${T(en, de)}</button>`).join("")}</div>
    <div id="libBody"></div>`;
  $("#libBack").onclick = () => go("cards");
  $("#libQ").oninput = (e) => { q = e.target.value.trim(); draw(); };
  $$("[data-subj]", el).forEach((b) => b.onclick = () => { subj = S.libSubj = b.dataset.subj; save(); $$("[data-subj]", el).forEach((x) => x.classList.toggle("on", x === b)); draw(); });
  draw();
};
