// Superlearning Alpha v1.4: back button everywhere, a mistakes list per deck ("learn only what failed"),
// session summaries with history, and mistake drills in car mode.

/* ---------- mistakes: a card joins when you get it wrong and leaves after two right answers ---------- */
S.fails = S.fails || {}; S.hist = S.hist || [];
const Fails = {
  key: (d) => d.id + (S.swap[d.id] ? "~r" : ""),
  box(d) { return (S.fails[this.key(d)] ||= {}); },
  get(d, f) { return (S.fails[this.key(d)] || {})[f] || 0; },
  restore(d, f, v) { const b = this.box(d); if (v) b[f] = v; else delete b[f]; },
  mark(d, f, ok) { if (ok == null || !d) return; const b = this.box(d); if (!ok) b[f] = 2; else if (b[f]) { b[f]--; if (!b[f]) delete b[f]; } },
  list(d) { const b = S.fails[this.key(d)] || {}; return view(d).cards.filter((c) => b[c.f]).map((c) => c.f); },
  all() { return allDecks().map((d) => ({ d, n: this.list(d).length })).filter((x) => x.n).sort((a, b) => b.n - a.n); },
  total() { return this.all().reduce((s, x) => s + x.n, 0); }
};
window.Fails = Fails;
const _grade = grade;
grade = function (d, card, g) { _grade(d, card, g); Fails.mark(d, card.f, g === 0 ? false : g >= 2 ? true : null); save(); };
Object.assign(BADGES, { fixer: ["🔧", "Fixed 10 mistakes", "10 Fehler behoben"] });

/* ---------- session history and the summary numbers ---------- */
const MODE_NAME = { learn: ["🧠", "Learn", "Lernen"], quiz: ["🔘", "Quiz", "Quiz"], type: ["⌨️", "Type it", "Eintippen"], blitz: ["⚡", "Blitz", "Blitz"], concert: ["🎻", "Concert", "Konzert"], car: ["🚗", "Car", "Auto"] };
const fmtSecs = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const Hist = {
  add(o) { S.hist.push(Object.assign({ at: Date.now() }, o)); if (S.hist.length > 60) S.hist.splice(0, S.hist.length - 60); if (o.only === "fails" && o.right) { S.stats.fixed = (S.stats.fixed || 0) + o.right; if (S.stats.fixed >= 10) badge("fixer"); } save(); },
  prev(deck, mode) { const h = S.hist.filter((x) => x.deck === deck && x.mode === mode && x.total); return h.length > 1 ? h[h.length - 2] : null; },
  statsHtml(pct, right, total, wrong, secs, xp, extra) {
    const last = S.hist[S.hist.length - 1], p = last && this.prev(last.deck, last.mode), pp = p ? Math.round((p.right / p.total) * 100) : null, diff = pp == null ? null : pct - pp;
    const C = 2 * Math.PI * 42, col = pct >= 80 ? "var(--good)" : pct >= 50 ? "var(--sun)" : "var(--bad)";
    return `<div class="sumbox"><div class="sumring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" stroke="var(--card2)" stroke-width="9" fill="none"/><circle cx="50" cy="50" r="42" stroke="${col}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}" transform="rotate(-90 50 50)"/></svg><b>${pct}%</b></div>
      <div class="sumgrid"><div><b>✅ ${right}</b><small>${T("right", "richtig")}</small></div><div><b>❌ ${total - right}</b><small>${T("wrong", "falsch")}</small></div>
      <div><b>⏱️ ${fmtSecs(secs)}</b><small>${T("time", "Zeit")}</small></div><div><b>⚡ ${total ? (secs / total).toFixed(1) : 0}s</b><small>${T("per card", "pro Karte")}</small></div>
      <div><b>⭐ +${xp}</b><small>XP ${extra || ""}</small></div><div><b>${diff == null ? "🆕" : diff >= 0 ? "📈 +" + diff + "%" : "📉 " + diff + "%"}</b><small>${diff == null ? T("first time", "erstes Mal") : T("vs last time", "vs. letztes Mal")}</small></div></div></div>`;
  },
  listHtml(filter, n = 6) {
    const h = S.hist.filter(filter).slice(-n).reverse(); if (!h.length) return "";
    return h.map((x) => { const m = MODE_NAME[x.mode] || ["🃏", x.mode, x.mode], pct = x.total ? Math.round((x.right / x.total) * 100) : 0, dt = new Date(x.at);
      return `<div class="li"><span>${m[0]}</span><span class="f">${T(m[1], m[2])}${x.only === "fails" ? " · 🎯" : x.only ? " · 🔁" : ""}<small class="mut"> ${dt.toLocaleDateString(S.lang, { day: "numeric", month: "short" })} ${dt.toLocaleTimeString(S.lang, { hour: "2-digit", minute: "2-digit" })}</small></span><span class="b">${x.right}/${x.total} · ${pct}% · ${fmtSecs(x.secs || 0)}</span></div>`; }).join("");
  }
};
window.Hist = Hist;

/* ---------- back button: top bar, phone back gesture, Escape ---------- */
const NAV = []; let navArg = null, navBack = false, pushed = 0;
const _go0 = go;
go = function (v, arg) {
  if (!navBack && v !== current) { NAV.push([current, navArg]); if (NAV.length > 40) NAV.shift(); try { history.pushState({ sl: 1 }, "", "#" + v); pushed++; } catch {} }
  navBack = false; navArg = arg; _go0(v, arg); updBack();
};
function goBack() {
  if (!$("#sheetWrap").hidden) return closeSheet();
  const ov = $("#medOv"); if (ov) { const x = $("#mX", ov); return x ? x.click() : ov.remove(); }
  if ($("#carOv")) return Car.stop();
  let e; while ((e = NAV.pop()) && (e[0] === current || e[0] === "study")); // skip finished study sessions
  navBack = true; go(e ? e[0] : "home", e ? e[1] : undefined);
}
function backBtn() { if (pushed > 0 && $("#sheetWrap").hidden && !$("#medOv") && !$("#carOv")) { pushed--; history.back(); } else goBack(); }
function updBack() { const b = $("#backBtn"); if (b) b.hidden = current === "home" && !NAV.length; }
window.addEventListener("popstate", () => { pushed = Math.max(0, pushed - 1); goBack(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#sheetWrap").hidden && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) backBtn(); });
$("#homeBtn").insertAdjacentHTML("beforebegin", `<button class="icon backbtn" id="backBtn" aria-label="Back" hidden>‹</button>`);
$("#backBtn").onclick = backBtn;

/* ---------- learn only what failed: entry points ---------- */
const failsBtns = (d, n, id) => `<div class="row" style="margin-top:10px"><button class="btn pri sm" data-fx="learn" data-fd="${d.id}">🧠 ${T("Learn", "Lernen")}</button><button class="btn sm" data-fx="quiz" data-fd="${d.id}">🔘 Quiz</button><button class="btn sm" data-fx="type" data-fd="${d.id}">⌨️ ${T("Type", "Tippen")}</button><button class="btn sm" data-fx="car" data-fd="${d.id}">🚗 ${T("Car", "Auto")}</button><button class="btn sm" data-fx="clear" data-fd="${d.id}">🧹 ${T("Clear list", "Liste leeren")}</button></div>`;
function bindFails(root, after) {
  $$("[data-fx]", root).forEach((b) => b.onclick = () => {
    const d = deckById(b.dataset.fd), x = b.dataset.fx; if (!d) return;
    if (x === "clear") { if (!confirm(T("Clear the mistakes list of this deck?", "Fehlerliste dieses Decks leeren?"))) return; delete S.fails[Fails.key(d)]; save(); return after(); }
    if (x === "car") { S.deck = d.id; S.car.onlyFails = true; save(); return go("car"); }
    go("study", { deck: d.id, mode: x, only: Fails.list(d), fails: true });
  });
}
const _homeView3 = Views.home;
Views.home = (el, arg) => {
  _homeView3(el, arg);
  const all = Fails.all(); if (!all.length) return;
  const cur = all.find((x) => x.d.id === S.deck) || all[0], tot = all.reduce((s, x) => s + x.n, 0);
  const box = document.createElement("section"); box.className = "card failcard";
  box.innerHTML = `<h3>🎯 ${T("Only what you got wrong", "Nur was du falsch hattest")} <span class="pill">${tot}</span></h3>
    <div class="mut small">${cur.d.emoji} ${esc(cur.d.name)}: ${cur.n} ${T("mistakes", "Fehler")}${all.length > 1 ? ` · ${T("also in", "auch in")} ${all.filter((x) => x !== cur).slice(0, 3).map((x) => `${x.d.emoji} ${x.n}`).join(" · ")}` : ""}</div>${failsBtns(cur.d, cur.n)}`;
  const anchor = el.querySelector(".nowl") || el.querySelector(".stats"); (anchor ? anchor : el.firstElementChild).after(box);
  bindFails(box, () => go("home"));
};
const _deckView2 = Views.deck;
Views.deck = (el, id) => {
  _deckView2(el, id);
  const d = deckById(id); if (!d) return; const n = Fails.list(d).length, modes = el.querySelector(".modes");
  if (modes) {
    const box = document.createElement("section"); box.className = "card failcard";
    box.innerHTML = n ? `<h3>🎯 ${T("Learn only what failed", "Nur Fehler lernen")} <span class="pill">${n}</span></h3><div class="mut small">${T("Cards you got wrong in any mode. Each leaves the list after two right answers.", "Karten, die du in irgendeinem Modus falsch hattest. Jede verschwindet nach zwei richtigen Antworten.")}</div>${failsBtns(d, n)}`
      : `<h3>🎯 ${T("Learn only what failed", "Nur Fehler lernen")}</h3><div class="mut small">${T("No mistakes in this deck right now. Wrong answers will collect here.", "Gerade keine Fehler in diesem Deck. Falsche Antworten sammeln sich hier.")}</div>`;
    modes.before(box); bindFails(box, () => go("deck", id));
    const h = Hist.listHtml((x) => x.deck === d.id);
    if (h) modes.insertAdjacentHTML("afterend", `<section class="card"><h3>📈 ${T("Your last sessions", "Deine letzten Sessions")}</h3><div class="list">${h}</div></section>`);
  }
  // mark the failed cards in the card list
  const P = Fails.box(d); $$(".list .li", el).forEach((li) => { const f = li.querySelector(".f"); if (f && Object.keys(P).some((k) => { const t = f.textContent.trim(); return t === k || t.endsWith(" " + k); })) li.firstElementChild.textContent = "🎯"; });
};

/* ---------- car mode: drill mistakes, and a summary when you stop ---------- */
S.car.onlyFails = !!S.car.onlyFails;
const _carQueue = Car.queue;
Car.queue = function () { if (S.car.onlyFails) { const L = Fails.list(this.d0); if (L.length) return Loaders.shuffle(this.v.cards.filter((c) => L.includes(c.f))); } return _carQueue.call(this); };
const _carRoundEnd = Car.roundEnd;
Car.roundEnd = async function () {
  if (S.car.onlyFails && Fails.list(this.d0).length) { this.round++; Snd.sfx("win"); await this.say(T(`${Fails.list(this.d0).length} mistakes left. Again!`, `Noch ${Fails.list(this.d0).length} Fehler. Nochmal!`), T("en-US", "de-DE")); this.q = this.queue(); this.i = 0; return; }
  if (S.car.onlyFails) await this.say(T("All mistakes fixed! Now normal cards.", "Alle Fehler behoben! Jetzt normale Karten."), T("en-US", "de-DE")); return _carRoundEnd.call(this); };
const _carStart = Car.start;
Car.start = function () { this.t0 = Date.now(); return _carStart.call(this); };
const _carStop = Car.stop;
Car.stop = function () {
  const was = this.on, s = Object.assign({}, this.stats), d0 = this.d0; _carStop.call(this);
  if (!was || !s.done || !d0) return;
  const secs = Math.round((Date.now() - (this.t0 || Date.now())) / 1000), graded = s.known + s.again, pct = graded ? Math.round((s.known / graded) * 100) : 0, left = Fails.list(d0).length;
  Hist.add({ deck: d0.id, name: d0.name, emoji: d0.emoji, mode: "car", only: S.car.onlyFails ? "fails" : "", right: s.known, total: graded, wrong: s.again, secs });
  sheet(`<h2>🏁 ${T("Drive summary", "Fahrt-Zusammenfassung")}</h2><p class="mut">${d0.emoji} ${esc(d0.name)} · ${s.done} ${T("cards heard", "Karten gehört")}</p>
    ${Hist.statsHtml(pct, s.known, graded, s.again, secs, s.done + s.known, "")}
    ${left ? `<p class="mut">🎯 ${T(`${left} mistakes in this deck to fix.`, `${left} Fehler in diesem Deck zu beheben.`)}</p>` : ""}
    <div class="row" style="justify-content:center">${left ? `<button class="btn pri" id="csFails">🎯 ${T("Learn only these", "Nur diese lernen")} (${left})</button>` : ""}<button class="btn" onclick="closeSheet()">✓ ${T("Done", "Fertig")}</button></div>`, (sh) => {
    if ($("#csFails", sh)) $("#csFails", sh).onclick = () => { closeSheet(); go("study", { deck: d0.id, mode: "learn", only: Fails.list(d0), fails: true }); };
  });
};
const _carView2 = Views.car;
Views.car = (el) => {
  _carView2(el);
  const d = deckById(S.deck) || allDecks()[0], n = d ? Fails.list(d).length : 0, tw = $("#caTwice", el); if (!tw) return;
  tw.closest(".sw").insertAdjacentHTML("beforebegin", `<div class="sw"><div><b>🎯 ${T("Only my mistakes", "Nur meine Fehler")}${n ? ` (${n})` : ""}</b><div class="mut small">${n ? T("Drill just the cards you got wrong, then carry on normally", "Nur die falschen Karten üben, danach normal weiter") : T("No mistakes in this deck yet", "Noch keine Fehler in diesem Deck")}</div></div>${tog("caFails", S.car.onlyFails && n)}</div>`);
  $("#caFails", el).onclick = () => { S.car.onlyFails = !S.car.onlyFails; save(); go("car"); };
};

/* ---------- stats sheet gets the recent history ---------- */
document.addEventListener("click", (e) => { if (e.target.closest("#tBadges")) setTimeout(() => { const s = $("#sheet"), c = s && s.querySelector(".card"); const h = Hist.listHtml(() => true, 8); if (c && h) c.insertAdjacentHTML("afterend", `<div class="card"><h3>📈 ${T("Recent sessions", "Letzte Sessions")}</h3><div class="list">${h}</div><div class="mut small" style="margin-top:6px">🎯 ${Fails.total()} ${T("open mistakes", "offene Fehler")} · 🔧 ${S.stats.fixed || 0} ${T("fixed", "behoben")}</div></div>`); }, 0); });
updBack();
