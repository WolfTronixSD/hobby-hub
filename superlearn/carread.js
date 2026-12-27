// Superlearning Alpha v1.8.0 (v1.8.1 shuffle): silent car mode. No voice, no taps: show the question, wait, show the answer, move on.
// Pick a subject with one tap and get a big mixed deck (100+ cards from your decks, the library, generators and the internet).
// When every card has been shown, new cards are fetched automatically; if none can be found, the deck starts over shuffled.
if (!S.car.readV) { S.car.readV = 1; S.car.read = true; }
S.car = Object.assign({ qSec: 3, aSec: 3 }, S.car);
S.carSeen = S.carSeen || {};

const CarMix = {
  deckFor(subj) { return S.decks.find((d) => d.carmix === subj); },
  // all offline cards for a subject, without duplicates
  gather(subj) {
    const out = new Map(), add = (list) => list.forEach((c) => { if (c && c.f && c.b && !out.has(c.f)) out.set(c.f, { f: c.f, b: c.b, e: c.e, c: c.c }); });
    allDecks().filter((d) => !d.carmix && !d.ham && subjOfDeck(d) === subj).forEach((d) => add(d.cards));
    LIB.filter((e) => e.subj === subj).forEach((e) => add(libCards(e)));
    add(BULK.fromGenerators(subj, 150));
    return [...out.values()];
  },
  build(subj) {
    let d = this.deckFor(subj);
    if (!d) { d = addDeck({ name: `${subjName(subj)} · ${T("Car mix", "Auto-Mix")}`, emoji: subjInfo(subj)[1], fl: subj === "lang" ? "en-US" : "en-US", bl: "en-US", src: T("Your decks, library, generators and internet", "Deine Decks, Bibliothek, Generatoren und Internet"), cards: [], subj }); d.carmix = subj; }
    const have = new Set(d.cards.map((c) => c.f));
    d.cards.push(...Loaders.shuffle(this.gather(subj).filter((c) => !have.has(c.f))));
    save(); return d;
  },
  // fetch n new cards from the internet (with offline generators as a fallback) into the mix deck
  async topUp(d, n, progress) {
    const subj = d.carmix, have = new Set(d.cards.map((c) => c.f)); let list = [];
    if (subj === "mine") return 0;
    if (subj === "lang") { const keep = S.deck; try { const r = await BULK.more("lang", n, {}, progress); list = r.deck.cards; } catch {} S.deck = keep; }
    else { try { list = (await BULK.collect(subj, n, have, progress)).cards; } catch {} }
    const fresh = list.filter((c) => c.f && c.b && !have.has(c.f)).slice(0, n).map((c) => ({ f: c.f, b: c.b, e: c.e, c: c.c }));
    d.cards.push(...fresh); save(); return fresh.length;
  },
  async ensure(subj, min, progress) {
    const d = this.build(subj);
    if (d.cards.length < min && navigator.onLine !== false) await this.topUp(d, Math.min(100, min + 20 - d.cards.length), progress);
    return d;
  },
  seen(d) { return (S.carSeen[d.id] ||= []); }
};
window.CarMix = CarMix;

const readMs = (s, base, per) => base * 1000 + Math.max(0, String(s || "").length - 40) * per;

const _carSayR = Car.say;
Car.say = function (text, lang, opts) { if (S.car.read) return Promise.resolve(); return _carSayR.call(this, text, lang, opts); };
// v1.8.1: a fresh random order every time, without two cards of the same kind (like "2^15" then "2^17") in a row
// and without starting with the card that was just shown
const cardKind = (c) => String(c.f).replace(/\d+/g, "#").replace(/\s+/g, " ").trim().slice(0, 12);
function carMix(list, last) {
  const pool = Loaders.shuffle(list.slice()), out = [];
  let prev = last ? cardKind(last) : null;
  while (pool.length) {
    let k = pool.findIndex((c) => cardKind(c) !== prev && (!last || out.length || c.f !== last.f));
    if (k < 0) k = 0;
    const [c] = pool.splice(k, 1); out.push(c); prev = cardKind(c);
  }
  return out;
}
window.carMix = carMix;
const _carQueueR = Car.queue;
Car.queue = function () {
  const last = this.q && this.q[this.i - 1];
  if (!S.car.read) return carMix(_carQueueR.call(this), last);
  const seen = new Set(CarMix.seen(this.d0));
  return carMix(this.v.cards.filter((c) => !seen.has(c.f)), last);
};
const _carAdvR = Car.advance;
Car.advance = function (c, how) {
  if (S.car.read && c && this.d0) { const L = CarMix.seen(this.d0); if (!L.includes(c.f)) { L.push(c.f); if (L.length > 6000) L.splice(0, L.length - 6000); } }
  return _carAdvR.call(this, c, how);
};
Car.status = function (txt) { const s = $("#cState"); if (s) s.textContent = txt; };
Car.timer = function (ms) {
  let t = $("#cTimer"); if (!t) { const m = $("#cMain"); if (!m) return; m.insertAdjacentHTML("beforeend", `<div class="ctimer"><i id="cTimer"></i></div>`); t = $("#cTimer"); }
  t.style.transition = "none"; t.style.width = "100%"; void t.offsetWidth; t.style.transition = `width ${ms}ms linear`; t.style.width = "0%";
};
const _carRoundEndR = Car.roundEnd;
Car.roundEnd = async function () {
  if (!S.car.read) return _carRoundEndR.call(this);
  this.round++; Snd.sfx("win"); Confetti.burst(100);
  const d = this.d0;
  this.status(`🌐 ${T("All cards done! Loading new ones…", "Alle Karten durch! Lade neue…")}`); this.render(null, false);
  let added = 0;
  if (d.carmix && navigator.onLine !== false) added = await CarMix.topUp(d, 50, (a, b) => this.status(`🌐 ${T("Loading new cards", "Lade neue Karten")} ${a}/${b}`));
  else if (!d.builtin && S.car.autoMore && subjOfDeck(d) !== "mine" && !d.ham) { try { const r = await BULK.more(subjOfDeck(d), 50); if (r.added) { this.d0 = r.deck; } } catch {} }
  if (!this.on) return;
  this.v = view(this.d0);
  if (!added && !this.queue().length) { S.carSeen[this.d0.id] = []; toast(T("🔁 No new cards found, starting the deck over", "🔁 Keine neuen Karten gefunden, das Deck startet von vorn"), 3000); }
  else if (added) toast(`✅ +${added} ${T("new cards", "neue Karten")}`, 2500);
  save();
  const dk = $(".cdeck"); if (dk) dk.textContent = `${this.d0.emoji} ${this.d0.name}`;
  this.q = this.queue(); this.i = 0;
};
const _carLoopR = Car.loop;
Car.loop = async function () {
  if (!S.car.read) return _carLoopR.call(this);
  document.body.classList.add("carread");
  while (this.on) {
    if (this.action) { const a = this.action; this.action = null; this.handle(a); if (!this.on) break; }
    if (this.paused) { this.render(this.q[this.i], false); await this.nap(600000); continue; }
    if (this.i >= this.q.length) { await this.roundEnd(); if (!this.q.length) { await this.nap(3000); } continue; }
    const gen = this.gen, ok = () => gen === this.gen && this.on, c = this.q[this.i];
    this.opts = c.c && c.c.length ? (c.ord ? c.ord.slice() : Loaders.shuffle([c.b, ...c.c])) : null; this.optsFor = c.f;
    this.heard(""); this.render(c, false); Snd.sfx("chime");
    const qms = readMs(c.f + (this.opts ? this.opts.join(" ") : ""), S.car.qSec, 25); this.timer(qms);
    await this.nap(qms); if (!ok()) continue;
    this.render(c, true);
    const ams = readMs(c.b, S.car.aSec, 30) + listMs(c); this.timer(ams);
    await this.nap(ams); if (!ok()) continue;
    this.advance(c, "pass");
  }
  document.body.classList.remove("carread");
};
const _carStopR = Car.stop;
Car.stop = function () { document.body.classList.remove("carread"); return _carStopR.call(this); };

// setup screen: silent mode on top, one-tap subjects, timing
const _carViewR = Views.car;
Views.car = (el) => {
  _carViewR(el);
  const o = S.car, d = deckById(S.deck) || allDecks()[0], cur = d && d.carmix;
  const secs = el.querySelectorAll("section");
  const hero = secs[0]; if (!hero) return;
  const chip = (key, val, label) => `<button class="chip ${o[key] === val ? "on" : ""}" data-rk="${key}" data-rv="${val}">${label}</button>`;
  hero.insertAdjacentHTML("afterbegin", `<div class="chips crmode">${chip("read", true, "📖 " + T("Silent: just read", "Leise: nur lesen"))}${chip("read", false, "🔊 " + T("With voice", "Mit Stimme"))}</div>`);
  if (o.read) {
    const p = $("p.mut", hero); if (p) p.textContent = T("No voice, no taps. Each card shows the question, waits, shows the answer and moves on by itself. When all cards are done, new ones are loaded.", "Ohne Stimme, ohne Tippen. Jede Karte zeigt die Frage, wartet, zeigt die Antwort und geht von selbst weiter. Sind alle Karten durch, werden neue geladen.");
    const counts = (k) => { const m = CarMix.deckFor(k); return m ? m.cards.length : 0; };
    hero.insertAdjacentHTML("afterend", `<section class="card"><h3>🎯 ${T("Pick a subject", "Thema wählen")}</h3>
      <div class="subjgrid crsubj">${SUBJECTS.filter((s) => s[0] !== "all").map(([k, e, en, de]) => `<button class="subjtile ${cur === k ? "cur" : ""}" data-crs="${k}"><span>${e}</span><b>${T(en, de)}</b><small>${counts(k) ? counts(k) + " " + T("cards", "Karten") : "100+"}</small></button>`).join("")}</div>
      <p class="mut small" id="crLoad" style="margin:8px 0 0">${T("One tap mixes every card of that subject: your decks, the library, generators and the internet.", "Ein Tipp mischt alle Karten des Themas: deine Decks, Bibliothek, Generatoren und Internet.")}</p>
      <label class="lbl">❓ ${T("Question shows for", "Frage steht")}</label><div class="chips">${[3, 5, 8, 12].map((s) => chip("qSec", s, s + " s")).join("")}</div>
      <label class="lbl">✅ ${T("Answer shows for", "Antwort steht")}</label><div class="chips">${[2, 3, 5, 8].map((s) => chip("aSec", s, s + " s")).join("")}</div>
      <p class="mut small" style="margin:8px 0 0">${T("Long cards get a little extra time. 🛣️ Only glance when it is safe.", "Lange Karten bekommen etwas mehr Zeit. 🛣️ Nur hinschauen, wenn es sicher ist.")}</p></section>`);
    if (secs[1]) secs[1].hidden = true; // voice settings are not needed
  }
  $$("[data-rk]", el).forEach((b) => b.onclick = () => { const k = b.dataset.rk, v = b.dataset.rv; o[k] = v === "true" ? true : v === "false" ? false : +v; save(); go("car"); });
  $$("[data-crs]", el).forEach((b) => b.onclick = async () => {
    if (b.disabled) return; $$("[data-crs]", el).forEach((x) => x.disabled = true); b.classList.add("cur");
    const msg = $("#crLoad", el), prog = (a, n) => { if (msg) msg.textContent = `⏳ ${T("Loading cards", "Lade Karten")} ${a}/${n}…`; };
    if (msg) msg.textContent = `⏳ ${T("Mixing cards…", "Mische Karten…")}`;
    const dk = await CarMix.ensure(b.dataset.crs, 100, prog);
    S.deck = dk.id; save(); Snd.sfx("match"); toast(`🎯 ${dk.name}: ${dk.cards.length} ${T("cards", "Karten")}`, 2500);
    if (current === "car") go("car");
  });
};
