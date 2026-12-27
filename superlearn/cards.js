// Superlearning Alpha: decks, spaced repetition, study modes (learn, type, quiz, concert, blitz) and the memory game.
const allDecks = () => [...BUILTIN_DECKS.map((d) => ({ ...d, builtin: true })), ...S.decks];
const deckById = (id) => allDecks().find((d) => d.id === id);
function view(d) { // deck with the swap (reverse direction) applied
  if (!S.swap[d.id]) return d;
  return { ...d, fl: d.bl, bl: d.fl, cards: d.cards.map((c) => ({ ...c, f: c.b, b: c.f, c: null })) };
}
const progOf = (d) => (S.prog[d.id + (S.swap[d.id] ? "~r" : "")] ||= {});
const DAY = 864e5;
function dueCount(d) { const P = progOf(d), now = Date.now(); const v = view(d); let due = 0, fresh = 0; v.cards.forEach((c) => { const p = P[c.f]; if (!p) fresh++; else if (p.due <= now) due++; }); return due + Math.min(fresh, S.newPerDay); }
function mastery(d) { const P = progOf(d), v = view(d); if (!v.cards.length) return 0; return v.cards.reduce((s, c) => s + Math.min(1, ((P[c.f] && P[c.f].int) || 0) / 21), 0) / v.cards.length; }
// SM-2 style scheduling. grade: 0 again, 1 hard, 2 good, 3 easy
function grade(d, card, g) {
  const P = progOf(d), p = P[card.f] ||= { ease: 2.5, int: 0, reps: 0, lapses: 0, due: 0 };
  if (g === 0) { p.lapses++; p.reps = 0; p.int = 0; p.ease = Math.max(1.3, p.ease - 0.2); p.due = Date.now() + 60e3; }
  else {
    p.reps++;
    if (g === 1) { p.int = Math.max(1, p.int * 1.2 || 1); p.ease = Math.max(1.3, p.ease - 0.15); }
    else if (g === 2) p.int = p.int ? p.int * p.ease : 1;
    else { p.int = p.int ? p.int * p.ease * 1.3 : 4; p.ease += 0.15; }
    p.int = Math.min(365, Math.round(p.int * 10) / 10); p.due = Date.now() + p.int * DAY;
  }
  S.stats.cards++; if (g > 0) S.stats.right++; if (S.stats.cards >= 100) badge("cards100");
  save();
}
function sessionCards(d, all) {
  const v = view(d), P = progOf(d), now = Date.now();
  if (all) return Loaders.shuffle(v.cards.slice());
  const due = v.cards.filter((c) => P[c.f] && P[c.f].due <= now).sort((a, b) => P[a.f].due - P[b.f].due);
  const fresh = v.cards.filter((c) => !P[c.f]).slice(0, S.newPerDay);
  let out = [...due, ...fresh];
  if (!out.length) out = v.cards.slice().sort((a, b) => ((P[a.f] || {}).due || 0) - ((P[b.f] || {}).due || 0)).slice(0, 10); // nothing due: review the oldest
  return out;
}
const isLong = (s) => String(s).length > 38;
const speakSide = (d, side, card) => Voice.say(side === "f" ? card.f : card.b, side === "f" ? d.fl : d.bl);
// quiz questions ("Which of these…") only make sense with their choices: official A-D order for exam pools, shuffled otherwise
const cardOpts = (c) => c.c && c.c.length ? (c.ord ? c.ord.slice() : Loaders.shuffle([c.b, ...c.c])) : null;
const optsHtml = (opts, mark, tag = "div") => opts ? `<div class="chs ${opts.every((o) => String(o).length <= 11) ? "short" : ""}">${opts.map((o, i) => `<${tag} class="ch ${mark ? mark(o) : ""}" data-ch="${i}"><b>${"ABCDEFGH"[i]}</b><span>${esc(o)}</span></${tag}>`).join("")}</div>` : "";
const frontText = (c, opts) => opts ? `${c.f} ... ${opts.map((o, i) => `${"ABCDEFGH"[i]}: ${o}`).join(". ")}` : c.f;
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/^(the|to|a|an|der|die|das|el|la|los|las|le|les|il|lo)\s+/, "").replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").trim();
function similar(a, b) {
  a = norm(a); b = norm(b); if (!a || !b) return 0; if (a === b) return 1;
  const alts = b.split(/\s*(?:\/|,|;| or | oder )\s*/).map(norm); if (alts.includes(a)) return 1;
  const m = a.length, n = b.length, dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]); for (let j = 1; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return 1 - dp[m][n] / Math.max(m, n);
}

function pickDeckSheet(cb) {
  sheet(`<h2>🃏 ${T("Choose a deck", "Deck wählen")}</h2><div class="grid">${allDecks().map((d) => `<button class="tile" data-pk="${d.id}" style="min-height:96px"><span class="em">${d.emoji}</span><b>${esc(d.name)}</b><small>${d.cards.length} ${T("cards", "Karten")} · ${dueCount(d)} ${T("due", "fällig")}</small></button>`).join("")}</div>`,
    (s) => $$("[data-pk]", s).forEach((b) => b.onclick = () => { closeSheet(); cb(b.dataset.pk); }));
}

/* ---------- CARDS: deck library + loaders ---------- */
Views.cards = (el) => {
  el.innerHTML = `
  <div class="row sp"><h1>🃏 ${T("Your decks", "Deine Decks")}</h1><div class="row"><button class="btn pri" id="cLib">📚 ${T("Card library", "Kartenbibliothek")}</button><button class="btn" id="cLoad">🌐 ${T("Online", "Online")}</button></div></div>
  <p class="mut">${T("Wrong answers come back a few cards later until you know them. Right ones wait longer and longer (spaced repetition).", "Falsche Antworten kommen ein paar Karten später wieder, bis du sie kannst. Richtige warten immer länger (Spaced Repetition).")}</p>
  <div class="grid">${allDecks().map((d) => { const m = mastery(d), due = dueCount(d); return `<button class="tile" data-deck="${d.id}"><span class="em">${d.emoji}</span><b>${esc(d.name)}</b><small>${d.cards.length} ${T("cards", "Karten")}${S.swap[d.id] ? " · 🔁" : ""}</small><div class="bar" style="margin-top:auto"><i style="width:${Math.round(m * 100)}%"></i></div>${due ? `<span class="badge pill">${due}</span>` : ""}</button>`; }).join("")}
    <button class="tile" id="cNew"><span class="em">✍️</span><b>${T("Make your own", "Eigenes Deck")}</b><small>${T("Type or paste a list", "Liste tippen oder einfügen")}</small></button></div>`;
  $$("[data-deck]", el).forEach((b) => b.onclick = () => go("deck", b.dataset.deck));
  $("#cLoad").onclick = openLoader; $("#cLib").onclick = () => go("library"); $("#cNew").onclick = () => editDeck();
};

function addDeck(d) {
  const id = "u" + Date.now().toString(36); const deck = { id, name: d.name, emoji: d.emoji || "📦", fl: d.fl || "en-US", bl: d.bl || "en-US", src: d.src || "", cards: d.cards }; if (d.libId) deck.libId = d.libId; if (d.subj) deck.subj = d.subj; if (d.online) deck.online = d.online;
  S.decks.push(deck); save(); return deck;
}
function openLoader() {
  const LG = Loaders.LANGS, lopt = (sel) => Object.entries(LG).map(([k, v]) => `<option value="${k}" ${k === sel ? "selected" : ""}>${v[0]}</option>`).join("");
  sheet(`<h2>🌐 ${T("Load decks from open sources", "Decks aus offenen Quellen laden")}</h2>
  <p class="mut small">${T("Free and open data, no account needed. The deck is saved on your device.", "Freie, offene Daten, kein Konto nötig. Das Deck wird auf deinem Gerät gespeichert.")}</p>
  <div class="card"><h3>🔤 ${T("Vocabulary trainer", "Vokabeltrainer")}</h3><p class="mut small">${T("The most common words of a language (from movie subtitles), translated automatically.", "Die häufigsten Wörter einer Sprache (aus Filmuntertiteln), automatisch übersetzt.")}</p>
    <div class="row" style="flex-wrap:nowrap"><select id="vFrom">${lopt(S.lang === "de" ? "es" : "de")}</select><span>→</span><select id="vTo">${lopt(S.lang)}</select></div>
    <label class="lbl">${T("Level", "Stufe")}</label><div class="chips" id="vLvl">${[[50, "🐣 Top 50–75"], [150, "🐥 150+"], [400, "🦅 400+"], [1000, "🐉 1000+"], [3000, "🧙 3000+"]].map(([v, n], i) => `<button class="chip ${i === 0 ? "on" : ""}" data-v="${v}">${n}</button>`).join("")}</div>
    <button class="btn pri wide" id="vGo" style="margin-top:12px">⬇️ ${T("Load 25 words", "25 Wörter laden")}</button></div>
  <div class="card"><h3>❓ Open Trivia DB</h3><div class="chips" id="tCat">${Loaders.TRIVIA_CATS.map((c, i) => `<button class="chip ${i === 0 ? "on" : ""}" data-v="${c[0]}">${c[1]} ${T(c[2], c[3])}</button>`).join("")}</div>
    <div class="chips" id="tDiff" style="margin-top:8px">${[["", T("Mixed", "Gemischt")], ["easy", T("Easy", "Leicht")], ["medium", T("Medium", "Mittel")], ["hard", T("Hard", "Schwer")]].map(([v, n], i) => `<button class="chip ${i === 0 ? "on" : ""}" data-v="${v}">${n}</button>`).join("")}</div>
    <button class="btn pri wide" id="tGo" style="margin-top:12px">⬇️ ${T("Load 20 questions (English)", "20 Fragen laden (Englisch)")}</button></div>
  <div class="card"><h3>🌍 ${T("Countries", "Länder")}</h3>
    <div class="chips" id="coReg">${[["europe", "🇪🇺", "Europe", "Europa"], ["asia", "🌏", "Asia", "Asien"], ["africa", "🌍", "Africa", "Afrika"], ["americas", "🌎", "Americas", "Amerika"], ["oceania", "🏝️", "Oceania", "Ozeanien"], ["all", "🌐", "World", "Welt"]].map(([v, e, en, de], i) => `<button class="chip ${i === 0 ? "on" : ""}" data-v="${v}">${e} ${T(en, de)}</button>`).join("")}</div>
    <div class="row" style="margin-top:12px"><button class="btn pri" id="coCap">🏙️ ${T("Capitals", "Hauptstädte")}</button><button class="btn pri" id="coFlag">🏳️ ${T("Flags", "Flaggen")}</button></div></div>
  <div class="card"><h3>📚 Wikipedia</h3><div class="row"><button class="btn pri" id="wRand">🎲 ${T("Random knowledge", "Zufallswissen")}</button><button class="btn pri" id="wDay">📅 ${T("On this day", "Heute vor … Jahren")}</button></div></div>
  <div class="card"><h3>🔗 ${T("From a link or file", "Aus Link oder Datei")}</h3><p class="mut small">${T("CSV, TSV or text with one card per line (front ; back). Works with Anki text exports and Google Sheets “publish as CSV” links.", "CSV, TSV oder Text, eine Karte pro Zeile (Vorderseite ; Rückseite). Klappt mit Anki-Textexporten und „Als CSV veröffentlichen“-Links aus Google Sheets.")}</p>
    <div class="row" style="flex-wrap:nowrap"><input type="url" id="uUrl" placeholder="https://…"><button class="btn" id="uGo">⬇️</button></div>
    <label class="btn wide" style="margin-top:10px">📄 ${T("Open a file", "Datei öffnen")}<input type="file" id="uFile" accept=".csv,.tsv,.txt,.json" hidden></label></div>
  <p class="mut small">${T("Sources: Open Trivia DB (CC BY-SA), REST Countries, Wikipedia (CC BY-SA), FrequencyWords (MIT) + MyMemory translations, mledoze/countries (ODbL).", "Quellen: Open Trivia DB (CC BY-SA), REST Countries, Wikipedia (CC BY-SA), FrequencyWords (MIT) + MyMemory-Übersetzungen, mledoze/countries (ODbL).")}</p>`, (s) => {
    const chipGroup = (id) => { const g = $(id, s); $$(".chip", g).forEach((c) => c.onclick = () => { $$(".chip", g).forEach((x) => x.classList.remove("on")); c.classList.add("on"); }); return () => $(".chip.on", g).dataset.v; };
    const lvl = chipGroup("#vLvl"), cat = chipGroup("#tCat"), diff = chipGroup("#tDiff"), reg = chipGroup("#coReg");
    const run = async (btn, fn) => {
      const old = btn.innerHTML; btn.disabled = true; btn.innerHTML = "⏳ " + T("Loading…", "Lädt…");
      try { const d = await fn((a, b) => (btn.innerHTML = `⏳ ${a}/${b}`)); const deck = addDeck(d); badge("loader"); addXp(10); closeSheet(); Snd.sfx("match"); Confetti.burst(90); toast(`✅ ${deck.cards.length} ${T("cards loaded", "Karten geladen")}`); go("deck", deck.id); }
      catch (e) { btn.disabled = false; btn.innerHTML = old; toast("📡 " + T("Couldn't load that: ", "Konnte nicht laden: ") + (e.message || e), 3500); }
    };
    $("#vGo", s).onclick = (e) => { const f = $("#vFrom", s).value, t = $("#vTo", s).value; if (f === t) return toast(T("Pick two different languages", "Zwei verschiedene Sprachen wählen")); run(e.currentTarget, (p) => Loaders.vocab({ from: f, to: t, start: +lvl(), amount: 25 }, p)); };
    $("#tGo", s).onclick = (e) => run(e.currentTarget, () => Loaders.trivia({ cat: cat(), difficulty: diff() }));
    $("#coCap", s).onclick = (e) => run(e.currentTarget, () => Loaders.countries({ region: reg(), mode: "capital", lang: S.lang }));
    $("#coFlag", s).onclick = (e) => run(e.currentTarget, () => Loaders.countries({ region: reg(), mode: "flag", lang: S.lang }));
    $("#wRand", s).onclick = (e) => run(e.currentTarget, (p) => Loaders.wiki({ lang: S.lang, amount: 12 }, p));
    $("#wDay", s).onclick = (e) => run(e.currentTarget, () => Loaders.onThisDay({ lang: S.lang }));
    $("#uGo", s).onclick = (e) => { const u = $("#uUrl", s).value.trim(); if (u) run(e.currentTarget, () => Loaders.url(u)); };
    $("#uFile", s).onchange = async (e) => { const f = e.target.files[0]; if (!f) return; const cards = Loaders.parse(await f.text()); if (!cards.length) return toast(T("No cards found in that file", "Keine Karten in der Datei gefunden")); const deck = addDeck({ name: f.name.replace(/\.[^.]+$/, ""), emoji: "📄", cards }); closeSheet(); toast(`✅ ${cards.length} ${T("cards", "Karten")}`); go("deck", deck.id); };
  });
}
function editDeck(d) {
  const LG = Loaders.LANGS, opt = (sel) => Object.entries(LG).map(([k, v]) => `<option value="${v[1]}" ${v[1] === sel ? "selected" : ""}>${v[0]}</option>`).join("");
  const text = d ? d.cards.map((c) => [c.f, c.b, c.e].filter((x, i) => i < 2 || x).join(" ; ")).join("\n") : "";
  sheet(`<h2>✍️ ${d ? T("Edit deck", "Deck bearbeiten") : T("New deck", "Neues Deck")}</h2>
    <div class="row" style="flex-wrap:nowrap"><input type="text" id="eEmoji" value="${esc(d ? d.emoji : "⭐")}" style="width:64px;text-align:center;font-size:22px"><input type="text" id="eName" placeholder="${T("Deck name", "Name des Decks")}" value="${esc(d ? d.name : "")}"></div>
    <div class="row" style="flex-wrap:nowrap;margin-top:10px"><div style="flex:1"><label class="lbl">${T("Front language", "Sprache vorne")}</label><select id="eFl">${opt(d ? d.fl : S.lang === "de" ? "de-DE" : "en-US")}</select></div><div style="flex:1"><label class="lbl">${T("Back language", "Sprache hinten")}</label><select id="eBl">${opt(d ? d.bl : "en-US")}</select></div></div>
    <label class="lbl">${T("Cards, one per line: front ; back ; emoji (optional)", "Karten, eine pro Zeile: vorne ; hinten ; Emoji (optional)")}</label>
    <textarea id="eText" rows="10" placeholder="${T("house ; Haus ; 🏠\nocean ; Meer ; 🌊", "Haus ; house ; 🏠\nMeer ; ocean ; 🌊")}">${esc(text)}</textarea>
    <div class="row" style="margin-top:12px"><button class="btn pri" id="eSave">💾 ${T("Save", "Speichern")}</button>${d ? `<button class="btn bad" id="eDel">🗑️ ${T("Delete", "Löschen")}</button>` : ""}<button class="btn" id="eCancel">${T("Cancel", "Abbrechen")}</button></div>`, (s) => {
    $("#eCancel", s).onclick = closeSheet;
    $("#eSave", s).onclick = () => {
      const cards = Loaders.parse($("#eText", s).value); if (!cards.length) return toast(T("Add at least one line like: front ; back", "Mindestens eine Zeile wie: vorne ; hinten"));
      if (d) { const key = (c) => Loaders.parse([c.f, c.b].join(" ; ")).map((x) => x.f + "\n" + x.b)[0], old = new Map(d.cards.filter((c) => c.c).map((c) => [key(c), c])); cards.forEach((c) => { const o = old.get(c.f + "\n" + c.b); if (o) { c.f = o.f; c.b = o.b; c.c = o.c; } }); } // the text box has no choices: keep them
      const vals = { name: $("#eName", s).value.trim() || T("My deck", "Mein Deck"), emoji: $("#eEmoji", s).value.trim() || "⭐", fl: $("#eFl", s).value, bl: $("#eBl", s).value, cards };
      let id; if (d) { Object.assign(S.decks.find((x) => x.id === d.id), vals); id = d.id; save(); } else id = addDeck(vals).id;
      closeSheet(); toast("💾 " + T("Saved", "Gespeichert")); go("deck", id);
    };
    if (d) $("#eDel", s).onclick = () => { if (!confirm(T("Delete this deck?", "Dieses Deck löschen?"))) return; S.decks = S.decks.filter((x) => x.id !== d.id); delete S.prog[d.id]; save(); closeSheet(); go("cards"); };
  });
}

/* ---------- DECK detail ---------- */
Views.deck = (el, id) => {
  const d = deckById(id); if (!d) return go("cards");
  const v = view(d), P = progOf(d), due = dueCount(d), m = mastery(d), now = Date.now();
  const st = (c) => { const p = P[c.f]; if (!p) return "🆕"; if (p.due <= now) return "⏰"; if (p.int >= 21) return "⭐"; return "🌱"; };
  el.innerHTML = `
  <button class="btn sm" id="dBack">‹ ${T("Decks", "Decks")}</button>
  <section class="card" style="margin-top:12px"><div class="deckhead"><span class="em">${d.emoji}</span><div style="flex:1"><h2 style="margin:0">${esc(d.name)}</h2><div class="mut small">${d.cards.length} ${T("cards", "Karten")} · ${due} ${T("due today", "heute fällig")} · ${Math.round(m * 100)}% ${T("mastered", "gemeistert")}${d.src ? " · " + esc(d.src) : ""}</div></div></div>
    <div class="bar" style="margin-top:12px"><i style="width:${Math.round(m * 100)}%"></i></div>
    <div class="row" style="margin-top:12px"><button class="btn sm ${S.swap[d.id] ? "pri" : ""}" id="dSwap">🔁 ${T("Reverse direction", "Richtung umdrehen")}</button><button class="btn sm" id="dPlay">🔊 ${T("Hear first card", "Erste Karte hören")}</button>${d.builtin ? "" : `<button class="btn sm" id="dEdit">✏️ ${T("Edit", "Bearbeiten")}</button>`}<button class="btn sm" id="dHome">🏠 ${T("Use in session", "Für Session nutzen")}</button></div></section>
  <div class="modes">
    <button class="tile" data-mode="learn"><span class="em">🧠</span><b>${T("Learn", "Lernen")}</b><small>${T("Flip & rate, wrong ones repeat", "Umdrehen & bewerten, Fehler kommen wieder")}</small></button>
    <button class="tile" data-mode="quiz"><span class="em">🔘</span><b>Quiz</b><small>${T("Multiple choice + combos", "Multiple Choice + Kombos")}</small></button>
    <button class="tile" data-mode="type"><span class="em">⌨️</span><b>${T("Type it", "Eintippen")}</b><small>${T("Spelling, typo-friendly", "Rechtschreibung, Tippfehler ok")}</small></button>
    <button class="tile" data-mode="concert"><span class="em">🎻</span><b>${T("Concert", "Konzert")}</b><small>${T("Lean back and listen (Lozanov)", "Zurücklehnen und hören (Lozanov)")}</small></button>
    <button class="tile" data-mode="blitz"><span class="em">⚡</span><b>Blitz 60s</b><small>${T("True or false, fast!", "Richtig oder falsch, schnell!")}</small></button>
    <button class="tile" id="dMem"><span class="em">🧩</span><b>Memory</b><small>${T("Match the pairs", "Paare finden")}</small></button>
  </div>
  <section class="card"><h3>📋 ${T("Cards", "Karten")} <span class="mut small">🆕 ${T("new", "neu")} · ⏰ ${T("due", "fällig")} · 🌱 ${T("learning", "lernend")} · ⭐ ${T("mastered", "gemeistert")}</span></h3>
    <div class="list">${v.cards.map((c) => `<div class="li"><span>${st(c)}</span><span class="f">${c.e ? c.e + " " : ""}${esc(c.f)}</span><span class="b">${esc(c.b)}</span></div>`).join("")}</div></section>`;
  $("#dBack").onclick = () => go("cards");
  $("#dSwap").onclick = () => { S.swap[d.id] = !S.swap[d.id]; save(); go("deck", id); };
  $("#dPlay").onclick = async () => { Snd.unlock(); await speakSide(v, "f", v.cards[0]); speakSide(v, "b", v.cards[0]); };
  if (!d.builtin) $("#dEdit").onclick = () => editDeck(d);
  $("#dHome").onclick = () => { S.deck = d.id; save(); toast(T("✅ Deck set for your session", "✅ Deck für deine Session gewählt")); go("home"); };
  $$("[data-mode]", el).forEach((b) => b.onclick = () => go("study", { deck: d.id, mode: b.dataset.mode }));
  $("#dMem").onclick = () => go("memory", { deck: d.id });
};

/* ---------- STUDY modes ---------- */
Views.study = (el, a) => {
  const d0 = deckById(a.deck) || allDecks()[0], d = view(d0);
  if (!d.cards.length) return go("cards");
  Snd.unlock();
  const exit = () => { if (a.flow && Flow.active) Flow.done(); else go("deck", d0.id); };
  const header = (title, extra = "") => `${Flow.bar()}<div class="row sp"><button class="btn sm" id="sBack">‹ ${esc(d0.name)}</button><span class="pill">${title}</span>${extra}</div>`;
  const bindBack = () => { $("#sBack").onclick = () => { if (a.flow) Flow.active = false; go("deck", d0.id); }; Flow.bindSkip(el); };
  const reaction = (ok) => { Snd.sfx(ok ? "good" : "bad"); buzz(ok ? 10 : 40); };
  let timers = [], keyH = null, alive = true; const t0 = Date.now();
  cleanup = () => { alive = false; timers.forEach(clearTimeout); timers.forEach(clearInterval); if (keyH) document.removeEventListener("keydown", keyH); Voice.stop(); };
  const onKey = (fn) => { keyH = (e) => { if (e.target.tagName === "INPUT" && e.key !== "Enter") return; fn(e); }; document.addEventListener("keydown", keyH); };
  const summary = (right, total, wrongs, xp, extra = "") => {
    const pct = total ? Math.round((right / total) * 100) : 0; if (pct === 100 && total >= 5) badge("perfect");
    const secs = Math.round((Date.now() - t0) / 1000), left = Fails.list(d0).length;
    Hist.add({ deck: d0.id, name: d0.name, emoji: d0.emoji, mode: a.mode, only: a.only ? (a.fails ? "fails" : "wrong") : "", right, total, wrong: wrongs.length, secs, daily: !!a.daily });
    Snd.sfx(pct >= 60 ? "win" : "boing"); if (pct >= 60) Confetti.burst(160);
    el.innerHTML = `${Flow.bar()}<section class="card center fadein">${mascotSVG(pct >= 60 ? "cool" : "sad")}<h1>${pct >= 90 ? T("Legendary!", "Legendär!") : pct >= 60 ? T("Great job!", "Super gemacht!") : T("Good practice!", "Gutes Training!")}</h1>
      ${Hist.statsHtml(pct, right, total, wrongs.length, secs, xp, extra)}
      ${a.fails ? `<p class="mut">${left ? T(`🎯 ${left} mistakes left in this deck. A card leaves the list after you get it right twice.`, `🎯 Noch ${left} Fehler in diesem Deck. Eine Karte verschwindet, wenn du sie zweimal richtig hast.`) : T("🏅 All mistakes in this deck are fixed!", "🏅 Alle Fehler in diesem Deck sind behoben!")}</p>` : ""}
      ${wrongs.length ? `<div class="card" style="text-align:left"><h3>❌ ${T("Got wrong this time", "Diesmal falsch")} (${wrongs.length})</h3>${wrongs.map((c) => `<div class="li"><span class="f">${esc(c.f)}</span><span class="b">${esc(c.b)}${listText(c) ? `<small class="mut"> (${esc(listText(c))})</small>` : ""}</span></div>`).join("")}</div>` : ""}
      <div class="row" style="justify-content:center">${wrongs.length ? `<button class="btn pri" id="smWrong">🔁 ${T("Learn only these", "Nur diese lernen")} (${wrongs.length})</button>` : ""}${left ? `<button class="btn ${wrongs.length ? "" : "pri"}" id="smFails">🎯 ${T("All my mistakes", "Alle meine Fehler")} (${left})</button>` : ""}<button class="btn" id="smAgain">🔄 ${T("Again", "Nochmal")}</button><button class="btn" id="smDone">${Flow.active ? "➡️ " + T("Next step", "Nächster Schritt") : "✓ " + T("Done", "Fertig")}</button></div></section>`;
    Flow.bindSkip(el);
    if (wrongs.length) $("#smWrong").onclick = () => go("study", { ...a, mode: a.mode === "blitz" || a.mode === "concert" ? "learn" : a.mode, only: wrongs.map((c) => c.f), fails: false });
    if ($("#smFails")) $("#smFails").onclick = () => go("study", { deck: d0.id, mode: a.mode === "blitz" || a.mode === "concert" ? "learn" : a.mode, only: Fails.list(d0), fails: true });
    $("#smAgain").onclick = () => go("study", { ...a, only: a.fails ? Fails.list(d0) : null });
    $("#smDone").onclick = exit;
    addXp(xp);
    Voice.say(pct >= 60 ? quip("right") : quip("wrong"), T("en-US", "de-DE"));
  };
  const pool = () => { let c = a.only ? d.cards.filter((x) => a.only.includes(x.f)) : a.mode === "learn" ? sessionCards(d0) : (a.mode === "quiz" || a.mode === "type") && window.dueFirst ? dueFirst(d0, d.cards) : Loaders.shuffle(d.cards.slice()); return a.mode === "learn" && !a.only ? c.map((x) => d.cards.find((y) => y.f === x.f) || x) : c; };

  /* --- learn: flip and rate; wrong cards are put back 3 cards later --- */
  if (a.mode === "learn") {
    const q = pool(), seen = new Set(), wrongSet = new Map(); let right = 0, answered = 0, flipped = false, card, opts, picked;
    const total0 = q.length;
    const draw = () => {
      if (!alive) return;
      if (!q.length) return summary(right, answered, [...wrongSet.values()], Math.round(right * 3 + answered));
      card = q[0]; flipped = false; opts = cardOpts(card); picked = null;
      el.innerHTML = `${header("🧠 " + T(a.fails ? "Mistakes" : "Learn", a.fails ? "Fehler" : "Lernen"), `${undo.length ? `<button class="btn sm" id="sUndo" title="${T("Previous card", "Vorherige Karte")}">↩ ${T("Previous", "Zurück")}</button>` : ""}<span class="pill">📚 ${q.length}</span>`)}
        <div class="progress" style="margin-top:12px"><div class="bar"><i style="width:${Math.min(100, (seen.size / total0) * 100)}%"></i></div></div>
        <div class="stage"><div class="flash ${opts || listHtml(card) ? "haschs" : ""}" id="fc">
          <div class="face front"><button class="btn sm spk" data-say="f">🔊</button>${card.e ? `<div class="em">${card.e}</div>` : ""}<div class="txt ${isLong(card.f) ? "long" : ""}">${esc(card.f)}</div>${optsHtml(opts, null, "button")}<div class="hint">${opts ? T("tap your answer", "tipp deine Antwort an") : T("tap to flip · space", "tippen zum Umdrehen · Leertaste")}</div></div>
          <div class="face back"><button class="btn sm spk" data-say="b">🔊</button>${card.e ? `<div class="em">${card.e}</div>` : ""}<div class="txt ${isLong(card.b) ? "long" : ""}">${esc(card.b)}</div>${listHtml(card)}${optsHtml(opts, (o) => o === card.b ? "right" : "")}<div class="hint">${T("swipe ← again · good →", "wischen ← nochmal · gut →")}</div></div>
        </div></div>
        <div class="rate" id="rate" style="visibility:hidden">
          <button class="btn bad" data-g="0"><span>😵</span>${T("Again", "Nochmal")}</button><button class="btn" data-g="1"><span>😬</span>${T("Hard", "Schwer")}</button>
          <button class="btn good" data-g="2"><span>🙂</span>${T("Good", "Gut")}</button><button class="btn good" data-g="3"><span>😎</span>${T("Easy", "Leicht")}</button></div>`;
      bindBack(); if ($("#sUndo")) $("#sUndo").onclick = back1;
      const fc = $("#fc");
      const sayBack = async () => { await speakSide(d, "b", card); if (alive && flipped && $("#fc") === fc) sayList(card); };
      const flip = () => { flipped = !flipped; fc.classList.toggle("flip", flipped); Snd.sfx("flip"); if (flipped) { $("#rate").style.visibility = "visible"; if (S.autoSpeak) sayBack(); } };
      const choose = (i) => { if (picked != null || flipped) return; picked = i; if (opts[i] !== card.b) $$(".back .ch", fc)[i].classList.add("wrong"); flip(); };
      const sayFront = () => Voice.say(frontText(card, opts), d.fl);
      fc.onclick = (e) => { if (e.target.closest("[data-say]")) return; const ch = e.target.closest(".front .ch"); if (ch && picked == null) choose(+ch.dataset.ch); else flip(); };
      $$("[data-say]", el).forEach((b) => b.onclick = () => b.dataset.say === "f" ? sayFront() : sayBack());
      $$("[data-g]", el).forEach((b) => b.onclick = () => rate(+b.dataset.g));
      // swipe
      let sx = null; fc.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
      fc.addEventListener("touchmove", (e) => { if (sx == null || !flipped) return; const dx = e.touches[0].clientX - sx; fc.style.transform = `rotateY(180deg) translateX(${-dx}px) rotate(${-dx / 20}deg)`; }, { passive: true });
      fc.addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; fc.style.transform = ""; sx = null; if (flipped && Math.abs(dx) > 80) rate(dx > 0 ? 2 : 0); });
      if (S.autoSpeak) timers.push(setTimeout(sayFront, 250));
      keyH && document.removeEventListener("keydown", keyH);
      onKey((e) => { if (e.code === "Space" || e.key === "Enter") { e.preventDefault(); if (!flipped) flip(); else rate(2); } else if (flipped && "1234".includes(e.key)) rate(+e.key - 1); else if (opts && +e.key >= 1 && +e.key <= opts.length) choose(+e.key - 1); else if (e.key === "Backspace" || (e.key === "z" && (e.ctrlKey || e.metaKey))) { e.preventDefault(); back1(); } });
    };
    const undo = [];
    const back1 = () => { const u = undo.pop(); if (!u) return; const P = progOf(d0); if (u.p) P[u.f] = u.p; else delete P[u.f]; Fails.restore(d0, u.f, u.fail);
      q.splice(0, q.length, ...u.q); right = u.right; answered = u.answered; seen.clear(); u.seen.forEach((x) => seen.add(x)); wrongSet.clear(); u.wrong.forEach(([k, v]) => wrongSet.set(k, v));
      S.stats.cards = Math.max(0, S.stats.cards - 1); if (u.g > 0) S.stats.right = Math.max(0, S.stats.right - 1); save(); Snd.sfx("flip"); Voice.stop(); draw(); };
    const rate = (g) => {
      const P0 = progOf(d0)[card.f]; undo.push({ f: card.f, g, p: P0 ? { ...P0 } : null, fail: Fails.get(d0, card.f), q: q.slice(), right, answered, seen: [...seen], wrong: [...wrongSet] }); if (undo.length > 30) undo.shift();
      grade(d0, card, g); seen.add(card.f); answered++; q.shift();
      if (g === 0) { wrongSet.set(card.f, card); q.splice(Math.min(3, q.length), 0, card); toast("🔁 " + quip("wrong"), 1300); reaction(false); }
      else { right++; reaction(true); if (Math.random() < 0.25) toast("✨ " + quip("right"), 1100); }
      Voice.stop(); draw();
    };
    return draw();
  }

  /* --- quiz: multiple choice with combo, wrong ones come back --- */
  if (a.mode === "quiz") {
    const q = pool(), wrongs = new Map(); let right = 0, answered = 0, combo = 0, xp = 0;
    const draw = () => {
      if (!alive) return; if (!q.length) return summary(right, answered, [...wrongs.values()], xp, combo > 2 ? `· 🔥 ${combo}` : "");
      const card = q[0], others = Loaders.shuffle(d.cards.filter((c) => c.b !== card.b).map((c) => c.b)), opts = card.ord ? card.ord.slice() : Loaders.shuffle([card.b, ...(card.c && card.c.length >= 3 ? card.c.slice(0, 3) : [...new Set(others)].slice(0, 3))]); // official A-D order for exam pools
      el.innerHTML = `${header("🔘 Quiz", `<span class="combo">${combo > 1 ? "🔥×" + combo : ""}</span>`)}
        <div class="stage"><div class="flash" style="height:auto;min-height:180px;cursor:default"><div class="face front" style="position:relative;min-height:180px"><button class="btn sm spk" id="qSay">🔊</button>${card.e ? `<div class="em">${card.e}</div>` : ""}<div class="txt ${isLong(card.f) ? "long" : ""}">${esc(card.f)}</div></div></div></div>
        <div class="timerbar"><i id="qT" style="width:100%"></i></div>
        <div class="opts">${opts.map((o, i) => `<button class="opt" data-o="${esc(o)}"><span class="mut">${i + 1}</span> &nbsp;${esc(o)}</button>`).join("")}</div>`;
      bindBack(); $("#qSay").onclick = () => speakSide(d, "f", card); if (S.autoSpeak) speakSide(d, "f", card);
      const t0 = Date.now(), lim = 15000; let done = false;
      const iv = setInterval(() => { const l = 1 - (Date.now() - t0) / lim; const bar = $("#qT"); if (bar) bar.style.width = Math.max(0, l * 100) + "%"; if (l <= 0) pick(null); }, 100); timers.push(iv);
      const pick = (o) => {
        if (done) return; done = true; clearInterval(iv); answered++; q.shift();
        const ok = o === card.b; $$(".opt", el).forEach((b) => { if (b.dataset.o === card.b) b.classList.add("right"); else if (b.dataset.o === o) b.classList.add("wrong"); });
        if (ok) { right++; combo++; const bonus = Math.max(1, Math.round((1 - (Date.now() - t0) / lim) * 5)); xp += 3 + bonus + Math.min(combo, 10); if (combo % 5 === 0) { toast(`🔥 ${combo} ${T("in a row!", "in Folge!")}`); Confetti.burst(60); } }
        else { combo = 0; wrongs.set(card.f, card); q.splice(Math.min(3, q.length), 0, card); }
        reaction(ok); grade(d0, card, ok ? 2 : 0);
        const L = listHtml(card), nx = setTimeout(draw, Math.max(ok ? 700 : 1600, listMs(card))); timers.push(nx);
        if (L) { $(".opts", el).insertAdjacentHTML("beforebegin", L); $(".alist", el).onclick = () => { clearTimeout(nx); draw(); }; } // tap the list to go on
        if (!ok && S.autoSpeak) speakSide(d, "b", card);
      };
      $$(".opt", el).forEach((b) => b.onclick = () => pick(b.dataset.o));
      keyH && document.removeEventListener("keydown", keyH); onKey((e) => { const n = +e.key; if (n >= 1 && n <= opts.length) pick(opts[n - 1]); });
    };
    return draw();
  }

  /* --- type: write the answer, typo-friendly --- */
  if (a.mode === "type") {
    const q = pool(), wrongs = new Map(); let right = 0, answered = 0;
    const draw = () => {
      if (!alive) return; if (!q.length) return summary(right, answered, [...wrongs.values()], right * 5 + answered);
      const card = q[0], opts = cardOpts(card);
      el.innerHTML = `${header("⌨️ " + T("Type it", "Eintippen"), `<span class="pill">📚 ${q.length}</span>`)}
        <div class="stage"><div class="flash ${opts ? "haschs" : ""}" style="height:auto;min-height:180px;cursor:default"><div class="face front" style="position:relative;min-height:180px"><button class="btn sm spk" id="tSay">🔊</button>${card.e ? `<div class="em">${card.e}</div>` : ""}<div class="txt ${isLong(card.f) ? "long" : ""}">${esc(card.f)}</div>${optsHtml(opts)}</div></div></div>
        <div style="max-width:560px;margin:0 auto"><div class="row" style="flex-wrap:nowrap"><input type="text" id="tIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${T("Your answer…", "Deine Antwort…")}"><button class="btn pri" id="tOk">✓</button></div>
        <div class="row" style="margin-top:8px"><button class="btn sm" id="tHint">💡 ${T("Hint", "Tipp")}</button><button class="btn sm" id="tSkip">🤷 ${T("No idea", "Keine Ahnung")}</button></div><div id="tRes" style="margin-top:12px;font-size:18px"></div></div>`;
      bindBack(); const inp = $("#tIn"); setTimeout(() => inp.focus(), 100);
      const sayFront = () => Voice.say(frontText(card, opts), d.fl); $("#tSay").onclick = sayFront; if (S.autoSpeak) sayFront();
      let hint = 0, done = false, nx;
      $("#tHint").onclick = () => { hint = Math.min(card.b.length, hint + 1); inp.value = card.b.slice(0, hint); inp.focus(); };
      const check = (skip) => {
        if (done) { clearTimeout(nx); draw(); return; }
        const sim = skip ? 0 : similar(inp.value, card.b), ok = sim >= 0.8; done = true; answered++; q.shift();
        $("#tRes").innerHTML = ok ? `✅ ${sim < 1 ? T("Almost perfect: ", "Fast perfekt: ") : ""}<b>${esc(card.b)}</b>` : `❌ ${T("Correct:", "Richtig:")} <b>${esc(card.b)}</b>`;
        $("#tRes").insertAdjacentHTML("beforeend", listHtml(card));
        if (ok) right++; else { wrongs.set(card.f, card); q.splice(Math.min(3, q.length), 0, card); }
        reaction(ok); grade(d0, card, ok ? (hint ? 1 : 2) : 0); speakSide(d, "b", card);
        $("#tOk").textContent = "➡️"; timers.push(nx = setTimeout(() => { if (alive && done && $("#tRes")) draw(); }, Math.max(ok ? 1400 : 3500, listMs(card))));
      };
      $("#tOk").onclick = () => check(false); $("#tSkip").onclick = () => check(true);
      inp.onkeydown = (e) => { if (e.key === "Enter") check(false); };
    };
    return draw();
  }

  /* --- concert: passive listening in a slow rhythm over baroque music (Lozanov) --- */
  if (a.mode === "concert") {
    const q = (a.only ? pool() : Loaders.shuffle(d.cards.slice())).slice(0, 20); let i = 0, paused = false, startedMusic = false;
    if (!Snd.o.musicOn) { Snd.startMusic(); startedMusic = true; updateTop(); }
    const INTON = [{ rate: 1, pitch: 1, en: "normal", de: "normal" }, { rate: 0.8, pitch: 0.85, en: "soft", de: "sanft" }, { rate: 0.95, pitch: 1.2, en: "bright", de: "hell" }];
    el.innerHTML = `${header("🎻 " + T("Concert", "Konzert"))}
      <p class="mut center" style="margin-top:10px">${T("Just relax and listen. Each card is read in a calm rhythm, with three different intonations, over 60 BPM music.", "Einfach entspannen und zuhören. Jede Karte wird ruhig vorgelesen, in drei Betonungen, über Musik mit 60 BPM.")}</p>
      <div class="stage concert"><div class="flash" id="cFl" style="cursor:default"><div class="face front"><div class="em" id="cEm"></div><div class="txt" id="cF"></div><div id="cCh"></div><div class="txt long mut" id="cB" style="margin-top:14px;opacity:0"></div><div class="hint" id="cN"></div></div></div></div>
      <div class="row" style="justify-content:center"><button class="btn big" id="cPause">⏸</button><button class="btn big" id="cNext">⏭️</button><button class="btn big pri" id="cDone">✓ ${T("Finish", "Beenden")}</button></div>`;
    bindBack();
    const wait = (ms) => new Promise((r) => timers.push(setTimeout(r, ms)));
    const loop = async () => {
      while (alive && i < q.length) {
        if (paused) { await wait(300); continue; }
        const c = q[i], it = INTON[i % 3], opts = cardOpts(c); if (!$("#cF")) return; const big = !!opts || !!listHtml(c);
        $("#cCh").innerHTML = optsHtml(opts); $("#cFl").classList.toggle("haschs", big);
        $("#cEm").textContent = c.e || ""; $("#cF").textContent = c.f; $("#cF").className = "txt" + (isLong(c.f) ? " long" : ""); $("#cB").style.opacity = 0; $("#cB").innerHTML = esc(c.b) + listHtml(c); $("#cN").textContent = `${i + 1} / ${q.length} · ${LT(it)}`;
        await Voice.say(frontText(c, opts), d.fl, { force: true, rate: S.rate * it.rate, pitch: S.pitch * it.pitch }); if (!alive) return;
        await wait(1500); if (!alive || !$("#cB")) return; $("#cB").style.opacity = 1;
        await Voice.say(c.b, d.bl, { force: true, rate: S.rate * it.rate, pitch: S.pitch * it.pitch }); if (!alive) return;
        await sayList(c, { force: true, rate: S.rate * it.rate, pitch: S.pitch * it.pitch }); if (!alive) return;
        await wait(3000); i++;
      }
      if (alive) { badge("concert"); addXp(10 + q.length); Snd.sfx("bell"); toast(T("🎻 Bravo! Concert finished", "🎻 Bravo! Konzert beendet"), 2500); if (startedMusic && !Flow.active) { Snd.stopMusic(); updateTop(); } exit(); }
    };
    $("#cPause").onclick = (e) => { paused = !paused; e.target.textContent = paused ? "▶" : "⏸"; if (paused) Voice.stop(); };
    $("#cNext").onclick = () => { Voice.stop(); i++; };
    $("#cDone").onclick = () => { alive = false; Voice.stop(); if (startedMusic && !Flow.active) { Snd.stopMusic(); updateTop(); } addXp(Math.min(i, q.length) + 2); exit(); };
    const oldCleanup = cleanup; cleanup = () => { oldCleanup(); if (startedMusic && !Flow.active) { Snd.stopMusic(); updateTop(); } };
    timers.push(setTimeout(loop, 600));
    return;
  }

  /* --- blitz: 60 seconds of true / false --- */
  if (a.mode === "blitz") {
    if (d.cards.length < 3) return toast(T("Needs at least 3 cards", "Braucht mindestens 3 Karten"));
    let score = 0, n = 0, streak = 0, best = S.best["blitz-" + d0.id] || 0, end = 0, cur;
    const wrongs = new Map();
    const next = () => {
      const c = d.cards[Math.random() * d.cards.length | 0], truth = Math.random() < 0.5, other = d.cards.filter((x) => x.b !== c.b)[Math.random() * (d.cards.length - 1) | 0] || c;
      cur = { c, truth, shown: truth ? c.b : c.c && c.c.length ? c.c[Math.random() * c.c.length | 0] : other.b }; // a wrong answer that fits the question
      $("#bF").textContent = (c.e ? c.e + " " : "") + c.f; $("#bB").textContent = "= " + cur.shown;
    };
    const ans = (yes) => {
      if (!end || Date.now() > end) return; n++;
      const ok = yes === cur.truth; if (ok) { streak++; score += 1 + Math.floor(streak / 5); } else { streak = 0; wrongs.set(cur.c.f, cur.c); } Fails.mark(d0, cur.c.f, ok);
      reaction(ok); $("#bS").textContent = score; $("#bSt").textContent = streak > 2 ? `🔥${streak}` : "";
      const card = $("#bCard"); card.classList.remove("right", "wrong"); void card.offsetWidth; card.classList.add(ok ? "right" : "wrong");
      next();
    };
    el.innerHTML = `${header("⚡ Blitz", `<span class="pill">🏆 ${best}</span>`)}
      <div class="center" style="margin-top:10px"><span class="combo" style="font-size:40px" id="bS">0</span> <span class="combo" id="bSt"></span></div>
      <div class="timerbar"><i id="bT" style="width:100%"></i></div>
      <div class="opt" id="bCard" style="max-width:560px;margin:14px auto;text-align:center;padding:26px"><div class="txt" style="font-family:var(--head);font-size:26px" id="bF">${T("Ready?", "Bereit?")}</div><div style="font-size:20px;margin-top:10px" id="bB">${T("Is the pair right?", "Stimmt das Paar?")}</div></div>
      <div class="rate" style="grid-template-columns:1fr 1fr"><button class="btn bad big" id="bNo">❌ ${T("Wrong", "Falsch")} <small class="mut">←</small></button><button class="btn good big" id="bYes">✅ ${T("Right", "Richtig")} <small class="mut">→</small></button></div>
      <div class="center" style="margin-top:14px"><button class="btn pri big" id="bGo">⚡ ${T("Go!", "Los!")}</button></div>`;
    bindBack();
    $("#bYes").onclick = () => ans(true); $("#bNo").onclick = () => ans(false);
    onKey((e) => { if (e.key === "ArrowRight") ans(true); if (e.key === "ArrowLeft") ans(false); });
    $("#bGo").onclick = () => {
      $("#bGo").hidden = true; end = Date.now() + 60000; next(); Snd.sfx("boing");
      const iv = setInterval(() => {
        const l = (end - Date.now()) / 60000, bar = $("#bT"); if (!bar) return clearInterval(iv); bar.style.width = Math.max(0, l * 100) + "%";
        if (l < 0.17 && Math.random() < 0.15) Snd.sfx("tick");
        if (l <= 0) { clearInterval(iv); if (score > best) { S.best["blitz-" + d0.id] = score; toast(T("🏆 New record!", "🏆 Neuer Rekord!"), 2500); } save(); summary(n - wrongs.size, n, [...wrongs.values()], score * 2, `· ⚡ ${score} ${T("points", "Punkte")}`); }
      }, 100); timers.push(iv);
    };
    return;
  }
};

/* ---------- MEMORY ---------- */
Views.memory = (el, a = {}) => {
  const d0 = deckById((a && a.deck) || S.memDeck || S.deck) || allDecks()[0], d = view(d0);
  S.memDeck = d0.id;
  const size = S.memSize || 8, two = !!S.memTwo;
  let timers = [], alive = true;
  cleanup = () => { alive = false; timers.forEach(clearInterval); timers.forEach(clearTimeout); Voice.stop(); };
  const pairs = Loaders.shuffle(d.cards.slice()).slice(0, Math.min(size, d.cards.length));
  const tiles = Loaders.shuffle(pairs.flatMap((c, i) => [{ k: i, side: "f", t: c.f, e: c.e, lang: d.fl }, { k: i, side: "b", t: c.b, e: "", lang: d.bl }]));
  const cols = tiles.length <= 12 ? 4 : tiles.length <= 16 ? 4 : tiles.length <= 20 ? 5 : 6;
  const key = `mem-${d0.id}-${size}`, best = S.best[key];
  el.innerHTML = `${Flow.bar()}
    <div class="row sp"><h1 style="margin:0">🧩 Memory</h1><button class="btn sm" id="mDeck">${d0.emoji} ${esc(d0.name)} ›</button></div>
    <div class="chips" style="margin:10px 0">${[6, 8, 10, 12].map((n) => `<button class="chip ${size === n ? "on" : ""}" data-sz="${n}">${n} ${T("pairs", "Paare")}</button>`).join("")}<button class="chip ${two ? "on" : ""}" id="mTwo">👥 ${T("2 players", "2 Spieler")}</button></div>
    <div class="mscore" id="mScore"></div>
    <div class="mem" id="mGrid" style="grid-template-columns:repeat(${cols},1fr)">${tiles.map((t, i) => `<button class="mc" data-i="${i}" aria-label="card"><div class="in"><div class="fr"></div><div class="bk">${t.e ? `<span class="e">${t.e}</span>` : ""}${esc(t.t)}</div></div></button>`).join("")}</div>
    <p class="mut small center">${T("Find each word and its partner. Each flip is read aloud.", "Finde jedes Wort und seinen Partner. Jede Karte wird vorgelesen.")}${best ? ` · 🏆 ${best.moves} ${T("moves", "Züge")} / ${best.secs}s` : ""}</p>`;
  Flow.bindSkip(el);
  $("#mDeck").onclick = () => pickDeckSheet((id) => go("memory", { deck: id, flow: a && a.flow }));
  $$("[data-sz]", el).forEach((b) => b.onclick = () => { S.memSize = +b.dataset.sz; save(); go("memory", { deck: d0.id, flow: a && a.flow }); });
  $("#mTwo").onclick = () => { S.memTwo = !two; save(); go("memory", { deck: d0.id, flow: a && a.flow }); };
  let open = [], moves = 0, found = 0, t0 = 0, lock = false, turn = 0; const pts = [0, 0];
  const score = () => { const secs = t0 ? Math.round((Date.now() - t0) / 1000) : 0; $("#mScore").innerHTML = two ? `<span class="pill ${turn === 0 ? "turn" : ""}">🦊 ${T("Player 1", "Spieler 1")}: ${pts[0]}</span><span class="pill ${turn === 1 ? "turn" : ""}">🐼 ${T("Player 2", "Spieler 2")}: ${pts[1]}</span>` : `<span class="pill">👣 ${moves} ${T("moves", "Züge")}</span><span class="pill">⏱️ ${secs}s</span><span class="pill">✅ ${found}/${pairs.length}</span>`; };
  score(); timers.push(setInterval(() => alive && t0 && found < pairs.length && score(), 1000));
  $$(".mc", el).forEach((b) => b.onclick = () => {
    if (lock || b.classList.contains("open") || b.classList.contains("done")) return;
    if (!t0) t0 = Date.now(); Snd.unlock();
    const t = tiles[+b.dataset.i]; b.classList.add("open"); Snd.sfx("flip"); buzz(6); open.push(b);
    if (S.autoSpeak) Voice.say(t.t, t.lang, { queue: open.length === 2 });
    if (open.length === 2) {
      moves++; lock = true;
      const [x, y] = open.map((o) => tiles[+o.dataset.i]);
      if (x.k === y.k) {
        timers.push(setTimeout(() => { open.forEach((o) => { o.classList.remove("open"); o.classList.add("done"); }); open = []; lock = false; found++; pts[turn]++; Snd.sfx("match"); buzz(20); score();
          if (found === pairs.length) win(); }, 450));
      } else {
        timers.push(setTimeout(() => { open.forEach((o) => o.classList.add("miss")); }, 500));
        timers.push(setTimeout(() => { open.forEach((o) => o.classList.remove("open", "miss")); open = []; lock = false; if (two) turn = 1 - turn; score(); }, 1300));
      }
    }
  });
  const win = () => {
    const secs = Math.round((Date.now() - t0) / 1000), perfect = moves === pairs.length; S.stats.memWins++; badge("memory1"); if (perfect) badge("perfect");
    let rec = false; if (!two && (!best || moves < best.moves || (moves === best.moves && secs < best.secs))) { S.best[key] = { moves, secs }; rec = true; }
    const xp = 20 + pairs.length * 3 + (rec ? 15 : 0); addXp(xp); Snd.sfx("win"); Confetti.burst(220);
    const msg = two ? (pts[0] === pts[1] ? T("It's a tie! 🤝", "Unentschieden! 🤝") : `${pts[0] > pts[1] ? "🦊 " + T("Player 1", "Spieler 1") : "🐼 " + T("Player 2", "Spieler 2")} ${T("wins!", "gewinnt!")} 🏆`) : `${moves} ${T("moves", "Züge")} · ${secs}s${rec ? " · 🏆 " + T("record!", "Rekord!") : ""}`;
    timers.push(setTimeout(() => sheet(`<div class="center">${mascotSVG("cool")}<h1>${T("All pairs found!", "Alle Paare gefunden!")}</h1><p style="font-size:20px">${msg}</p><p>⭐ +${xp} XP</p>
      <div class="row" style="justify-content:center"><button class="btn pri" id="wAgain">🔄 ${T("Play again", "Nochmal")}</button><button class="btn" id="wOk">${Flow.active ? "➡️ " + T("Next", "Weiter") : "✓ OK"}</button></div></div>`, (s) => {
      $("#wAgain", s).onclick = () => { closeSheet(); go("memory", { deck: d0.id, flow: a && a.flow }); };
      $("#wOk", s).onclick = () => { closeSheet(); if (Flow.active) Flow.done(); };
    }), 700));
    Voice.say(two ? msg : quip("right"), T("en-US", "de-DE"));
  };
};
