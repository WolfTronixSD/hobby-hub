// Superlearning Alpha v1.9.0: spaced repetition everywhere, progress stats, offline car mode, quick quiz,
// paste-your-own decks and one-tap sleep / focus sounds.

/* ---------- 1. spaced repetition: due cards first, also in quiz, type and car mode ---------- */
const P_DAY = 864e5;
const isDue = (d, c) => { const p = progOf(d)[c.f]; return !!p && p.due <= Date.now(); };
function dueFirst(d, cards) { // due cards (most overdue first, lightly shuffled), then new ones, then the rest
  const P = progOf(d), due = [], fresh = [], rest = [];
  cards.forEach((c) => { const p = P[c.f]; (!p ? fresh : p.due <= Date.now() ? due : rest).push(c); });
  due.sort((a, b) => P[a.f].due - P[b.f].due);
  return [...due, ...Loaders.shuffle(fresh), ...rest.sort((a, b) => P[a.f].due - P[b.f].due)];
}
window.dueFirst = dueFirst;
function totalDue() { return allDecks().reduce((n, d) => n + view(d).cards.filter((c) => isDue(d, c)).length, 0); }
function mostDueDeck() { let best = null, n = 0; allDecks().forEach((d) => { const k = view(d).cards.filter((c) => isDue(d, c)).length; if (k > n) { n = k; best = d; } }); return best && { d: best, n }; }

// car mode: cards that are due come back even if they were already shown; silent mode lets the steering wheel grade
const _carQueueP = Car.queue;
Car.queue = function () {
  const q = _carQueueP.call(this);
  if (!S.car.read || !this.d0) return q;
  const inQ = new Set(q.map((c) => c.f)), due = this.v.cards.filter((c) => isDue(this.d0, c) && !inQ.has(c.f));
  return [...carMix(due), ...q];
};
// a card shown in silent car mode without a button press counts as "seen once": it gets a short first interval
const _carAdvP = Car.advance;
Car.advance = function (c, how) {
  if (S.car.read && how === "pass" && c && this.d0) { const P = progOf(this.d0); if (!P[c.f]) { P[c.f] = { ease: 2.5, int: 0.5, reps: 0, lapses: 0, due: Date.now() + 0.5 * P_DAY }; } }
  return _carAdvP.call(this, c, how);
};

/* ---------- 2. progress stats ---------- */
S.subjStats = S.subjStats || {}; S.revDays = S.revDays || {};
const _gradeP = grade;
grade = function (d, card, g) {
  _gradeP(d, card, g);
  const k = subjOfDeck(d), s = (S.subjStats[k] ||= { n: 0, r: 0 }); s.n++; if (g > 0) s.r++;
  const t = today(); S.revDays[t] = (S.revDays[t] || 0) + 1;
  const keys = Object.keys(S.revDays).sort(); if (keys.length > 400) keys.slice(0, keys.length - 400).forEach((x) => delete S.revDays[x]);
  save();
};
function bestStreak() {
  const days = new Set([...Object.keys(S.days || {}), ...Object.keys(S.revDays)]); let best = 0, run = 0, prev = null;
  [...days].sort().forEach((d) => { const t = new Date(d + "T12:00:00").getTime(); run = prev && Math.round((t - prev) / P_DAY) === 1 ? run + 1 : 1; prev = t; best = Math.max(best, run); });
  return Math.max(best, S.streak || 0);
}
Views.stats = (el) => {
  const st = S.stats, acc = st.cards ? Math.round((st.right / st.cards) * 100) : 0, t = today();
  const week = Array.from({ length: 7 }, (_, i) => { const d = localDay(Date.now() - (6 - i) * P_DAY); return [d, S.revDays[d] || 0]; }), max = Math.max(1, ...week.map((x) => x[1]));
  const subj = SUBJECTS.filter((s) => s[0] !== "all").concat([SUBJ_MINE]).map(([k, e]) => {
    const decks = allDecks().filter((d) => subjOfDeck(d) === k), cards = decks.reduce((n, d) => n + d.cards.length, 0); if (!cards && !S.subjStats[k]) return null;
    const s = S.subjStats[k] || { n: 0, r: 0 }, m = decks.length ? Math.round((decks.reduce((n, d) => n + mastery(d) * d.cards.length, 0) / Math.max(1, cards)) * 100) : 0;
    const due = decks.reduce((n, d) => n + view(d).cards.filter((c) => isDue(d, c)).length, 0);
    return { k, e, name: subjName(k), cards, n: s.n, acc: s.n ? Math.round((s.r / s.n) * 100) : null, m, due };
  }).filter(Boolean).sort((a, b) => b.n - a.n || b.cards - a.cards);
  el.innerHTML = `<section class="card"><h1>📊 ${T("Your progress", "Dein Fortschritt")}</h1>
    <div class="stats pstats">
      <div class="stat"><b>🔥 ${S.streak}</b><small>${T("day streak", "Tage in Folge")}</small></div>
      <div class="stat"><b>🏆 ${bestStreak()}</b><small>${T("best streak", "beste Serie")}</small></div>
      <div class="stat"><b>🃏 ${S.revDays[t] || 0}</b><small>${T("reviewed today", "heute geübt")}</small></div>
      <div class="stat"><b>📚 ${st.cards}</b><small>${T("reviews in total", "Abfragen gesamt")}</small></div>
      <div class="stat"><b>🎯 ${acc}%</b><small>${T("accuracy", "Trefferquote")}</small></div>
      <div class="stat"><b>⏰ ${totalDue()}</b><small>${T("due now", "jetzt fällig")}</small></div>
    </div>
    <h3>📅 ${T("Last 7 days", "Letzte 7 Tage")}</h3>
    <div class="weekbars">${week.map(([d, n]) => `<div><i style="height:${Math.max(4, (n / max) * 100)}%" title="${n}"></i><b>${n}</b><small>${new Date(d + "T12:00:00").toLocaleDateString(S.lang === "de" ? "de-DE" : undefined, { weekday: "short" })}</small></div>`).join("")}</div></section>
  <section class="card"><h3>🧭 ${T("By subject", "Nach Thema")}</h3>
    ${subj.length ? `<div class="subjstats">${subj.map((s) => `<div class="ss"><span class="em">${s.e}</span><div><b>${esc(s.name)}</b><small>${s.cards} ${T("cards", "Karten")} · ${s.n} ${T("reviews", "Abfragen")}${s.due ? ` · ⏰ ${s.due} ${T("due", "fällig")}` : ""}</small>
      <div class="ssbar"><i style="width:${s.m}%"></i></div><small>${T("mastered", "gemeistert")} ${s.m}%${s.acc !== null ? ` · ${T("accuracy", "Treffer")} ${s.acc}%` : ""}</small></div></div>`).join("")}</div>` : `<p class="mut">${T("Learn a few cards and your stats show up here.", "Lerne ein paar Karten, dann erscheinen hier deine Werte.")}</p>`}
    <p class="mut small">${T("Accuracy per subject counts from version 1.9 on.", "Treffer pro Thema zählen ab Version 1.9.")}</p></section>`;
};

/* ---------- 3. offline car mode: keep a stock of unseen cards on the phone ---------- */
const unseenCount = (d) => { const s = new Set(CarMix.seen(d)); return d.cards.filter((c) => !s.has(c.f)).length; };
async function saveOffline(d, target, progress) {
  let tries = 0;
  while (unseenCount(d) < target && tries < 4 && navigator.onLine !== false) { const n = await CarMix.topUp(d, Math.min(100, target - unseenCount(d) + 10), progress); tries++; if (!n) break; }
  S.carOffline = S.carOffline || {}; S.carOffline[d.id] = Date.now(); save(); return unseenCount(d);
}
// while online, quietly top up a car mix in the background when fewer than 60 unseen cards are left
const _carStartP = Car.start;
Car.start = function () {
  const r = _carStartP.call(this), d = this.d0;
  if (S.car.read && d && d.carmix && navigator.onLine !== false && unseenCount(d) < 60) setTimeout(() => { if (this.on) saveOffline(d, 120).catch(() => {}); }, 4000);
  return r;
};

/* ---------- 4. quick quiz: 10 cards, due ones first, tap or type ---------- */
function quickQuiz(mode) {
  const d = deckById(S.deck) || allDecks()[0]; if (!d) return;
  const v = view(d), pick = dueFirst(d, v.cards).slice(0, 10).map((c) => c.f);
  if (!pick.length) return toast(T("This deck has no cards yet", "Dieses Deck hat noch keine Karten"));
  go("study", { deck: d.id, mode: mode || (v.cards.length >= 4 ? "quiz" : "type"), only: pick, quick: true });
}
window.quickQuiz = quickQuiz;

/* ---------- 5. your own decks: paste a list ---------- */
function openPaste(done) {
  sheet(`<h2>📋 ${T("Make your own deck", "Eigenes Deck erstellen")}</h2>
    <p class="mut small">${T("One card per line: front and back separated by ; or a tab, | , = or -. A CSV from Excel or Google Sheets works too.", "Eine Karte pro Zeile: Vorder- und Rückseite getrennt durch ; oder Tab, | , = oder -. Eine CSV aus Excel oder Google Sheets geht auch.")}</p>
    <input type="text" id="pName" placeholder="${T("Deck name", "Name des Decks")}" value="${T("My deck", "Mein Deck")}">
    <textarea id="pText" rows="9" style="margin-top:8px;width:100%" placeholder="${T("dog ; Hund\ncat ; Katze\nCapital of France ; Paris", "Hund ; dog\nKatze ; cat\nHauptstadt von Frankreich ; Paris")}"></textarea>
    <div class="row sp" style="margin-top:8px"><span class="mut small" id="pCount">0 ${T("cards", "Karten")}</span><label class="btn sm">📄 CSV<input type="file" id="pFile" accept=".csv,.tsv,.txt" hidden></label></div>
    <div class="row" style="margin-top:10px"><button class="btn pri wide" id="pSave">✅ ${T("Create deck", "Deck erstellen")}</button></div>`, (s) => {
    const ta = $("#pText", s), cnt = () => { const n = Loaders.parse(ta.value).length; $("#pCount", s).textContent = `${n} ${T("cards", "Karten")}`; return n; };
    ta.oninput = cnt;
    $("#pFile", s).onchange = async (e) => { const f = e.target.files[0]; if (!f) return; ta.value = await f.text(); if ($("#pName", s).value === T("My deck", "Mein Deck")) $("#pName", s).value = f.name.replace(/\.\w+$/, ""); cnt(); };
    $("#pSave", s).onclick = () => {
      const cards = Loaders.parse(ta.value); if (!cards.length) return toast(T("No cards found. Use one card per line: front ; back", "Keine Karten gefunden. Eine Karte pro Zeile: vorne ; hinten"), 3500);
      const d = addDeck({ name: $("#pName", s).value.trim() || T("My deck", "Mein Deck"), emoji: "✍️", cards, subj: "mine" }); S.deck = d.id; save();
      closeSheet(); Snd.sfx("match"); Confetti.burst(80); toast(`✅ ${d.name}: ${cards.length} ${T("cards", "Karten")}`); (done || ((x) => go("deck", x.id)))(d);
    };
  });
}
window.openPaste = openPaste;
const _openLoaderP = openLoader;
openLoader = function () { _openLoaderP(); const s = $("#sheet"), h = s && s.querySelector("h2, h3"); if (h && !$("#ldPaste", s)) { h.insertAdjacentHTML("afterend", `<button class="btn pri wide" id="ldPaste" style="margin:8px 0">📋 ${T("Paste your own list", "Eigene Liste einfügen")}</button>`); $("#ldPaste", s).onclick = () => openPaste(); } };

/* ---------- 6. sleep & focus sounds: one-tap presets ---------- */
const PRESETS = {
  sleep: { emoji: "🌙", en: "Sleep", de: "Schlafen", wave: "delta", scape: "rain", mins: 45, sub: ["Delta 2.5 Hz · rain · fades out in 45 min", "Delta 2,5 Hz · Regen · blendet nach 45 min aus"] },
  nap: { emoji: "😴", en: "Power nap", de: "Powernap", wave: "theta", scape: "ocean", mins: 20, sub: ["Theta 6 Hz · ocean · 20 min", "Theta 6 Hz · Meer · 20 min"] },
  relax: { emoji: "🧘", en: "Unwind", de: "Abschalten", wave: "alpha", scape: "forest", mins: 0, sub: ["Alpha 10 Hz · forest birds", "Alpha 10 Hz · Waldvögel"] },
  focus: { emoji: "🎯", en: "Focus", de: "Fokus", wave: "beta", scape: "pink", mins: 0, sub: ["Beta 15 Hz · pink noise", "Beta 15 Hz · rosa Rauschen"] },
  deep: { emoji: "✨", en: "Deep work", de: "Tiefe Arbeit", wave: "gamma", scape: "brown", mins: 0, sub: ["Gamma 40 Hz · brown noise", "Gamma 40 Hz · braunes Rauschen"] }
};
function playPreset(k) {
  const p = PRESETS[k]; if (!p) return;
  if (Car.on && (p.wave === "delta" || p.wave === "theta")) return toast(T("😴 Not while driving", "😴 Nicht beim Fahren"));
  Snd.unlock(); Object.assign(Snd.o, { wave: p.wave, beatHz: WAVES[p.wave].hz }); Snd.startBeats(); Snd.o.beatsOn = true;
  Snd.startScape(p.scape); Snd.o.scapeOn = true; Snd.o.scape = p.scape; Sleep.set(p.mins); S.preset = k; save(); updateTop();
  toast(`${p.emoji} ${LT(p)}: ${S.lang === "de" ? p.sub[1] : p.sub[0]}`, 3000);
}
window.playPreset = playPreset;
const presetCard = () => `<section class="card"><h3>🎧 ${T("Sleep & focus sounds", "Schlaf- & Fokusklänge")}</h3><p class="mut small">${T("One tap: binaural beat plus a soundscape. Best with headphones.", "Ein Tipp: binauraler Beat plus Klangteppich. Am besten mit Kopfhörern.")}</p>
  <div class="grid presets">${Object.entries(PRESETS).map(([k, p]) => `<button class="tile ${S.preset === k && Snd.o.beatsOn ? "cur" : ""}" data-preset="${k}"><span class="em">${p.emoji}</span><b>${LT(p)}</b><small>${S.lang === "de" ? p.sub[1] : p.sub[0]}</small></button>`).join("")}
  <button class="tile" data-preset="off"><span class="em">⏹️</span><b>${T("Stop", "Stopp")}</b><small>${T("all sounds", "alle Klänge")}</small></button></div></section>`;
const bindPresets = (el) => $$("[data-preset]", el).forEach((b) => b.onclick = () => { const k = b.dataset.preset; if (k === "off") { Snd.stopBeats(); Snd.stopScape(); Snd.o.beatsOn = Snd.o.scapeOn = false; Sleep.set(0); updateTop(); } else playPreset(k); go(current); });
const _relaxP = Views.relax;
Views.relax = (el, arg) => { _relaxP(el, arg); const c = el.querySelector("section.card"); if (c) { c.insertAdjacentHTML("afterend", presetCard()); bindPresets(el); } };
if (Views.meditate) { const _medP = Views.meditate; Views.meditate = (el, arg) => { _medP(el, arg); el.insertAdjacentHTML("beforeend", presetCard()); bindPresets(el); }; }

/* ---------- home and car screens ---------- */
const _homeP = Views.home;
Views.home = (el, arg) => {
  _homeP(el, arg);
  const st = el.querySelector(".stats"), anchor = el.querySelector("section.card") || st; if (!anchor) return;
  const md = mostDueDeck();
  anchor.insertAdjacentHTML("afterend", `<section class="card plusbar">
    ${md ? `<button class="btn pri" id="hDue">⏰ ${T("Review", "Wiederholen")} ${md.n} ${T("due", "fällige")}</button>` : `<span class="mut small">✅ ${T("Nothing due right now", "Gerade nichts fällig")}</span>`}
    <button class="btn" id="hQuick">⚡ ${T("Quick quiz", "Schnell-Quiz")}</button>
    <button class="btn" id="hStats">📊 ${T("Stats", "Statistik")}</button>
    <button class="btn" id="hPaste">📋 ${T("Own deck", "Eigenes Deck")}</button></section>`);
  if (md) $("#hDue", el).onclick = () => { S.deck = md.d.id; save(); go("study", { deck: md.d.id, mode: "learn" }); };
  $("#hQuick", el).onclick = () => quickQuiz(); $("#hStats", el).onclick = () => go("stats"); $("#hPaste", el).onclick = () => openPaste();
  if (st) { st.style.cursor = "pointer"; st.onclick = () => go("stats"); }
};
const _deckP = Views.deck;
if (_deckP) Views.deck = (el, arg) => { _deckP(el, arg); const t = el.querySelector("[data-mode=quiz]"); if (t) { t.insertAdjacentHTML("beforebegin", `<button class="tile" id="dQuick"><span class="em">⚡</span><b>${T("Quick quiz", "Schnell-Quiz")}</b><small>${T("10 cards, due first", "10 Karten, fällige zuerst")}</small></button>`); $("#dQuick", el).onclick = () => quickQuiz(); } };
const _carViewP = Views.car;
Views.car = (el) => {
  _carViewP(el);
  const d = deckById(S.deck); if (!S.car.read || !d || !d.carmix) return;
  const box = $("#crLoad", el); if (!box) return;
  const n = unseenCount(d), when = S.carOffline && S.carOffline[d.id];
  box.insertAdjacentHTML("afterend", `<div class="offbox"><div><b>📥 ${T("Offline", "Offline")}: ${n} ${T("new cards saved on this phone", "neue Karten auf dem Handy")}</b>
    <small class="mut">${navigator.onLine === false ? T("You are offline. Car mode uses the saved cards.", "Du bist offline. Der Automodus nutzt die gespeicherten Karten.") : when ? T("Saved ", "Gespeichert ") + new Date(when).toLocaleString(S.lang === "de" ? "de-DE" : undefined, { weekday: "short", hour: "2-digit", minute: "2-digit" }) : T("Save a batch before a drive without signal.", "Vor einer Fahrt ohne Netz einen Stapel speichern.")}</small></div>
    <button class="btn sm" id="caOff" ${navigator.onLine === false ? "disabled" : ""}>📥 ${T("Save 150", "150 speichern")}</button></div>`);
  $("#caOff", el).onclick = async (e) => {
    const b = e.target; b.disabled = true; b.textContent = "⏳ …";
    const left = await saveOffline(d, 150, (a, m) => { b.textContent = `⏳ ${a}/${m}`; });
    Snd.sfx("match"); toast(`📥 ${left} ${T("cards ready for offline", "Karten offline bereit")}`, 3000); if (current === "car") go("car");
  };
};
