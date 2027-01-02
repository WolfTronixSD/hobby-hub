// Superlearning Alpha: app shell, state, home, relax, listen, mixer and settings. Cards and memory live in cards.js.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const KEY = "superlearn-v1";
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const localDay = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const today = () => localDay(); // local calendar day, so streaks roll over at your midnight, not UTC

const S = Object.assign({
  lang: (navigator.language || "en").startsWith("de") ? "de" : "en", theme: "ocean", xp: 0, streak: 0, lastDay: "", goal: 30, todayXp: 0, todayDay: "",
  decks: [], prog: {}, best: {}, badges: [], stats: { cards: 0, right: 0, relaxMin: 0, memWins: 0, listened: 0 },
  sfx: true, autoSpeak: true, newPerDay: 15, voices: {}, rate: 0.95, pitch: 1, fun: "normal",
  mix: null, relax: { pattern: "box", mins: 5, wave: "alpha", guide: true, then: "concert" }, flow: { relax: true, concert: true, learn: true, memory: true }, deck: "de-en", swap: {}
}, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
S.stats = Object.assign({ cards: 0, right: 0, relaxMin: 0, memWins: 0, listened: 0 }, S.stats);
let saveWarned = false;
const save = () => { try { S.mix = Snd.o; localStorage.setItem(KEY, JSON.stringify(S)); } catch { if (!saveWarned && window.toast) { saveWarned = true; toast(T("⚠️ Storage full: progress not saved. Export a backup in Settings.", "⚠️ Speicher voll: Fortschritt nicht gespeichert. Sicherung in den Einstellungen exportieren."), 5000); } } };
if (S.mix) Object.assign(Snd.o, S.mix, { beatsOn: false, scapeOn: false, musicOn: false });
const T = (en, de) => (S.lang === "de" ? de : en);
const LT = (o) => (S.lang === "de" ? o.de : o.en);

/* ---------- little helpers: toast, haptics, confetti ---------- */
let toastT;
function toast(msg, ms = 2200) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), ms); }
function buzz(ms = 12) { try { if (navigator.vibrate) navigator.vibrate(ms); else $("#hapticSw").click(); } catch {} }
const Confetti = {
  parts: [], run: false,
  burst(n = 140, x = 0.5, y = 0.35) {
    const c = $("#confetti"), dpr = devicePixelRatio || 1; c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    const cols = ["#46e0c8", "#8b7bff", "#ff7aa8", "#ffc65c", "#4ade80", "#5ad1ff"], em = ["🧠", "⭐", "✨", "🎉", "🌊"];
    for (let i = 0; i < n; i++) this.parts.push({ x: x * c.width, y: y * c.height, vx: (Math.random() - 0.5) * 16 * dpr, vy: (Math.random() * -14 - 4) * dpr, g: 0.35 * dpr, s: (6 + Math.random() * 8) * dpr, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: cols[i % cols.length], e: i % 12 === 0 ? em[i % em.length] : null, life: 160 });
    if (!this.run) { this.run = true; this.tick(); }
  },
  tick() {
    const c = $("#confetti"), x = c.getContext("2d"); x.clearRect(0, 0, c.width, c.height);
    this.parts = this.parts.filter((p) => p.life-- > 0 && p.y < c.height + 40);
    for (const p of this.parts) {
      p.vy += p.g; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = Math.min(1, p.life / 40);
      if (p.e) { x.font = `${p.s * 2.4}px serif`; x.fillText(p.e, 0, 0); } else { x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); }
      x.restore();
    }
    if (this.parts.length) requestAnimationFrame(() => this.tick()); else { this.run = false; x.clearRect(0, 0, c.width, c.height); }
  }
};

/* ---------- XP, levels, streak, badges ---------- */
const LEVELS = [["🐠", "Goldfish", "Goldfisch"], ["🐿️", "Squirrel", "Eichhörnchen"], ["🦜", "Parrot", "Papagei"], ["🐬", "Dolphin", "Delfin"], ["🐘", "Elephant", "Elefant"], ["🦉", "Wise owl", "Weise Eule"], ["🐙", "Octopus (9 brains!)", "Krake (9 Gehirne!)"], ["🥷", "Memory ninja", "Gedächtnis-Ninja"], ["🧑‍🔬", "Einstein clone", "Einstein-Klon"], ["🌌", "Galaxy brain", "Galaxy Brain"]];
const lvlOf = (xp) => { let l = 0, need = 150; while (xp >= need && l < LEVELS.length - 1) { xp -= need; l++; need = Math.round(need * 1.45); } return { l, into: xp, need }; };
const BADGES = {
  relax1: ["🧘", "First chill", "Erste Entspannung"], cards100: ["💯", "100 cards", "100 Karten"], streak3: ["🔥", "3 day streak", "3 Tage in Folge"], streak7: ["🌋", "7 day streak", "7 Tage in Folge"],
  memory1: ["🧩", "Memory master", "Memory-Meister"], perfect: ["🎯", "Perfect round", "Perfekte Runde"], owl: ["🦉", "Night owl", "Nachteule"], bird: ["🐦", "Early bird", "Frühaufsteher"],
  concert: ["🎻", "Lozanov concert", "Lozanov-Konzert"], loader: ["🌐", "Deck hunter", "Deck-Jäger"], listener: ["🎧", "Good listener", "Guter Zuhörer"], session: ["🚀", "Full session", "Komplette Session"]
};
function badge(id) { if (S.badges.includes(id)) return; S.badges.push(id); const b = BADGES[id]; setTimeout(() => { toast(`${b[0]} ${T("Badge", "Abzeichen")}: ${T(b[1], b[2])}!`, 3000); Snd.sfx("level"); Confetti.burst(80); }, 600); save(); }
function addXp(n) {
  const before = lvlOf(S.xp).l, d = today();
  if (S.todayDay !== d) { S.todayDay = d; S.todayXp = 0; }
  if (S.lastDay !== d) { const y = localDay(Date.now() - 864e5); S.streak = S.lastDay === y ? S.streak + 1 : 1; S.lastDay = d; if (S.streak >= 3) badge("streak3"); if (S.streak >= 7) badge("streak7"); }
  S.xp += n; S.todayXp += n;
  const h = new Date().getHours(); if (h >= 23 || h < 4) badge("owl"); if (h >= 4 && h < 7) badge("bird");
  const after = lvlOf(S.xp).l;
  if (after > before) { const L = LEVELS[after]; setTimeout(() => { Snd.sfx("level"); Confetti.burst(200); toast(`${L[0]} Level ${after + 1}: ${T(L[1], L[2])}!`, 3500); Voice.say(T(`Level up! You are now a ${L[1]}`, `Level up! Du bist jetzt ${L[2]}`), T("en-US", "de-DE")); }, 400); }
  if (S.todayXp >= S.goal && S.todayXp - n < S.goal) setTimeout(() => { toast(T("🎯 Daily goal reached!", "🎯 Tagesziel geschafft!")); Confetti.burst(120); }, 900);
  save(); updateTop();
}

/* ---------- mascot ---------- */
const QUIPS = {
  hi: [["Ready to grow some new neurons?", "Bereit für ein paar neue Neuronen?"], ["Deep breath. Your brain is a sponge today.", "Tief durchatmen. Dein Gehirn ist heute ein Schwamm."], ["I have 86 billion neurons and they all believe in you.", "Ich habe 86 Milliarden Neuronen und alle glauben an dich."], ["Fun fact: sleeping after learning locks it in.", "Fun Fact: Schlafen nach dem Lernen speichert alles ab."], ["Let's make Ebbinghaus proud.", "Lass uns Ebbinghaus stolz machen."], ["Headphones on, world off.", "Kopfhörer auf, Welt aus."]],
  right: [["Brilliant!", "Genial!"], ["Neurons high-five!", "Neuronen-High-Five!"], ["Nailed it!", "Volltreffer!"], ["Big brain energy!", "Großhirn-Energie!"], ["Einstein is jealous.", "Einstein ist neidisch."], ["Synapse fired!", "Synapse gefeuert!"], ["Wunderbar!", "Wunderbar!"]],
  wrong: [["Oops! It comes back soon.", "Hoppla! Die kommt gleich wieder."], ["Mistakes = learning in disguise.", "Fehler sind verkleidetes Lernen."], ["Not yet. Next time!", "Noch nicht. Nächstes Mal!"], ["My goldfish cousin forgets too.", "Mein Goldfisch-Cousin vergisst das auch."], ["We'll repeat that one.", "Die wiederholen wir."]],
  tap: [["Hey, that tickles!", "Hey, das kitzelt!"], ["Boing! 🧠", "Boing! 🧠"], ["Did you know? Your brain uses 20% of your energy.", "Wusstest du? Dein Gehirn verbraucht 20 % deiner Energie."], ["Octopuses have nine brains. Show-offs.", "Kraken haben neun Gehirne. Angeber."], ["I'm not a muscle, but I like workouts.", "Ich bin kein Muskel, aber ich mag Training."], ["Hydrate! Brains are 75% water.", "Trink was! Gehirne sind zu 75 % Wasser."]]
};
const quip = (k) => { const a = QUIPS[k], q = a[Math.random() * a.length | 0]; return T(q[0], q[1]); };
const mascotSVG = (mood = "cool") => `<svg class="mascot" id="mascot" viewBox="0 0 120 120" aria-label="Brainy">
  <defs><radialGradient id="mg" cx="40%" cy="30%"><stop offset="0" stop-color="#ffd1e3"/><stop offset="1" stop-color="#ff7aa8"/></radialGradient></defs>
  <path d="M60 14c-10-8-28-4-31 9-13 0-21 13-15 24-9 7-8 22 3 27-1 12 11 21 23 17 6 9 22 10 28 0 12 4 24-5 23-17 11-5 12-20 3-27 6-11-2-24-15-24-3-13-21-17-31-9z" fill="url(#mg)" stroke="#d94f86" stroke-width="2.5"/>
  <path d="M60 18v84M36 40c8 2 12 8 10 16M84 40c-8 2-12 8-10 16M30 70c8-3 16 0 18 8M90 70c-8-3-16 0-18 8" stroke="#d94f86" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>
  ${mood === "cool" ? `<path d="M30 50h60l-4 14c-2 6-16 6-20 0l-2-6h-8l-2 6c-4 6-18 6-20 0z" fill="#111"/><path d="M36 53l8 0" stroke="#fff8" stroke-width="2.5" stroke-linecap="round"/>`
    : `<g class="eye"><circle cx="46" cy="56" r="8" fill="#fff"/><circle cx="48" cy="57" r="4" fill="#222"/></g><g class="eye"><circle cx="74" cy="56" r="8" fill="#fff"/><circle cx="76" cy="57" r="4" fill="#222"/></g>`}
  <path d="${mood === "sad" ? "M48 84c6-5 18-5 24 0" : "M46 78c6 8 22 8 28 0"}" stroke="#7a1f45" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <circle cx="36" cy="74" r="5" fill="#ff4f8b" opacity=".5"/><circle cx="84" cy="74" r="5" fill="#ff4f8b" opacity=".5"/></svg>`;

/* ---------- router ---------- */
const Views = {};
let current = "home", cleanup = null;
function go(v, arg) {
  if (cleanup) { try { cleanup(); } catch {} cleanup = null; }
  current = v; $$("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.v === v || (v === "deck" || v === "study" || v === "library") && b.dataset.v === "cards"));
  const el = $("#view"); el.innerHTML = ""; el.className = "fadein"; void el.offsetWidth;
  (Views[v] || Views.home)(el, arg); scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  history.replaceState(null, "", "#" + v);
}
function sheet(html, onOpen) {
  const w = $("#sheetWrap"), s = $("#sheet"); s.innerHTML = `<div class="grab"></div>` + html; w.hidden = false;
  w.onclick = (e) => { if (e.target === w) closeSheet(); };
  onOpen && onOpen(s);
}
function closeSheet() { $("#sheetWrap").hidden = true; $("#sheet").innerHTML = ""; }
const tog = (id, on) => `<button class="tog ${on ? "on" : ""}" id="${id}" role="switch" aria-checked="${!!on}"></button>`;
function i18nStatic() { $$("[data-t]").forEach((e) => { const [en, de] = e.dataset.t.split("|"); e.textContent = T(en, de); }); document.documentElement.lang = S.lang; }

/* ---------- top bar mixer pill ---------- */
function updateTop() {
  const o = Snd.o, p = $("#mixPill"), on = o.beatsOn || o.scapeOn || o.musicOn;
  p.classList.toggle("on", on);
  p.style.setProperty("--beat", (o.beatsOn ? Math.max(0.12, 1 / Math.max(1, Snd.currentBeat())) : 1.2) + "s");
  $("#mixTxt").innerHTML = on ? [o.beatsOn ? `${(+Snd.currentBeat()).toFixed(1)} Hz` : "", o.scapeOn ? SCAPES[o.scape].emoji : "", o.musicOn ? "🎻" : ""].filter(Boolean).join(" ") : `🎛️<span class="mw"> ${T("Sound", "Klang")}</span>`;
}
setInterval(() => { if (Snd.o.beatsOn) updateTop(); }, 1000);

/* ---------- sound mixer sheet ---------- */
function openMixer() {
  Snd.unlock();
  const o = Snd.o;
  const draw = () => sheet(`
    <h2>🎛️ ${T("Sound carpet", "Klangteppich")}</h2>
    <p class="mut small">${T("Mix binaural beats, nature sounds and calm baroque music. It keeps playing under everything else in the app.", "Mische binaurale Beats, Naturklänge und ruhige Barockmusik. Läuft unter allem anderen in der App weiter.")}</p>
    <div class="card">
      <div class="sw"><div><b>🎧 ${T("Brainwave beats", "Gehirnwellen-Beats")}</b><div class="mut small">${o.mode === "binaural" ? T("Binaural: needs headphones", "Binaural: Kopfhörer nötig") : T("Isochronic: works on speakers", "Isochron: geht auch mit Lautsprecher")}</div></div>${tog("mxBeats", o.beatsOn)}</div>
      <div class="chips" style="margin:10px 0">${Object.entries(WAVES).map(([k, w]) => `<button class="chip ${o.wave === k ? "on" : ""}" data-wave="${k}">${w.emoji} ${LT(w)} <span class="mut">${w.hz} Hz</span></button>`).join("")}</div>
      <label class="lbl">${T("Beat", "Beat")} <b id="mxHzV">${(+o.beatHz).toFixed(1)}</b> Hz</label><input type="range" id="mxHz" min="1" max="40" step="0.5" value="${o.beatHz}">
      <label class="lbl">${T("Carrier tone", "Trägerton")} <b id="mxCarV">${o.carrier}</b> Hz</label><input type="range" id="mxCar" min="100" max="440" step="1" value="${o.carrier}">
      <div class="chips"><button class="chip ${o.mode === "binaural" ? "on" : ""}" data-mode="binaural">🎧 Binaural</button><button class="chip ${o.mode === "iso" ? "on" : ""}" data-mode="iso">🔊 ${T("Isochronic", "Isochron")}</button></div>
      <label class="lbl">${T("Volume", "Lautstärke")}</label><input type="range" id="mxBV" min="0" max="100" value="${o.beatVol}">
    </div>
    <div class="card">
      <div class="sw"><b>🌊 ${T("Background sound", "Hintergrund")}</b>${tog("mxScape", o.scapeOn)}</div>
      <div class="chips" style="margin:10px 0">${Object.entries(SCAPES).filter(([k]) => k !== "none").map(([k, s]) => `<button class="chip ${o.scape === k ? "on" : ""}" data-scape="${k}">${s.emoji} ${LT(s)}</button>`).join("")}</div>
      <label class="lbl">${T("Volume", "Lautstärke")}</label><input type="range" id="mxSV" min="0" max="100" value="${o.scapeVol}">
    </div>
    <div class="card">
      <div class="sw"><div><b>🎻 ${T("Lozanov baroque pad · 60 BPM", "Lozanov-Barock · 60 BPM")}</b><div class="mut small">${T("Slow largo rhythm, the classic superlearning tempo", "Langsames Largo, das klassische Superlearning-Tempo")}</div></div>${tog("mxMusic", o.musicOn)}</div>
      <div class="chips" style="margin-top:8px">${[["strings", "🎻", "Strings pad", "Streicher"], ["harpsi", "🎹", "Harpsichord", "Cembalo"]].map(([k, e, en, de]) => `<button class="chip ${(o.musicStyle || "strings") === k ? "on" : ""}" data-mstyle="${k}">${e} ${T(en, de)}</button>`).join("")}</div>
      <label class="lbl">${T("Volume", "Lautstärke")}</label><input type="range" id="mxMV" min="0" max="100" value="${o.musicVol}">
    </div>
    <div class="card">
      <label class="lbl">🎵 ${T("Your audio files", "Deine Audiodateien")}</label><input type="range" id="mxDV" min="0" max="100" value="${o.mediaVol}">
      <div class="sw"><div><b>🦆 ${T("Duck under voices", "Leiser bei Stimmen")}</b><div class="mut small">${T("Lowers the background while something is read or played", "Senkt den Hintergrund, während vorgelesen oder abgespielt wird")}</div></div>${tog("mxDuck", o.duck)}</div>
      <label class="lbl">⏲️ ${T("Sleep timer: fade everything out", "Schlaf-Timer: alles ausblenden")}</label>
      <div class="chips">${[0, 15, 30, 45, 60, 90].map((m) => `<button class="chip ${(Sleep.mins || 0) === m ? "on" : ""}" data-sleep="${m}">${m ? m + " min" : T("Off", "Aus")}</button>`).join("")}</div>
    </div>
    <button class="btn wide" id="mxAll">⏹️ ${T("Stop all sound", "Alles stoppen")}</button>`, bind);
  const bind = (s) => {
    const re = () => { save(); updateTop(); draw(); };
    $("#mxBeats", s).onclick = () => { o.beatsOn ? Snd.stopBeats() : Snd.startBeats(); re(); };
    $$("[data-wave]", s).forEach((b) => b.onclick = () => { o.wave = b.dataset.wave; Snd.setBeat(WAVES[o.wave].hz, 3); if (!o.beatsOn) Snd.startBeats(); re(); });
    $$("[data-mode]", s).forEach((b) => b.onclick = () => { o.mode = b.dataset.mode; if (o.beatsOn) Snd.startBeats(); Snd.applyVolumes(); re(); });
    $$("[data-scape]", s).forEach((b) => b.onclick = () => { Snd.startScape(b.dataset.scape); re(); });
    $$("[data-sleep]", s).forEach((b) => b.onclick = () => { Sleep.set(+b.dataset.sleep); re(); });
    $("#mxScape", s).onclick = () => { o.scapeOn ? Snd.stopScape() : Snd.startScape(o.scape === "none" ? "ocean" : o.scape); re(); };
    $$("[data-mstyle]", s).forEach((x) => x.onclick = () => { o.musicStyle = x.dataset.mstyle; if (o.musicOn) Snd.startMusic(); re(); });
    $("#mxMusic", s).onclick = () => { o.musicOn ? Snd.stopMusic() : Snd.startMusic(); re(); };
    $("#mxDuck", s).onclick = () => { o.duck = !o.duck; Snd.applyVolumes(); re(); };
    $("#mxAll", s).onclick = () => { Snd.stopBeats(); Snd.stopScape(); Snd.stopMusic(); Player.pause(); Voice.stop(); re(); };
    const rng = (id, fn) => { const r = $(id, s); r.oninput = () => { fn(+r.value); updateTop(); }; r.onchange = save; };
    rng("#mxHz", (v) => { $("#mxHzV").textContent = v.toFixed(1); Snd.setBeat(v, 0.3); });
    rng("#mxCar", (v) => { $("#mxCarV").textContent = v; Snd.setCarrier(v); });
    rng("#mxBV", (v) => { o.beatVol = v; Snd.applyVolumes(); });
    rng("#mxSV", (v) => { o.scapeVol = v; Snd.applyVolumes(); });
    rng("#mxMV", (v) => { o.musicVol = v; Snd.applyVolumes(); });
    rng("#mxDV", (v) => { o.mediaVol = v; Snd.applyVolumes(); });
  };
  draw();
}
const Sleep = {
  mins: 0, t: null,
  set(m) {
    clearTimeout(this.t); this.mins = m; if (!m) return;
    toast(T(`⏲️ Fading out in ${m} min`, `⏲️ Blende in ${m} min aus`));
    this.t = setTimeout(() => {
      const steps = 30; let i = 0; const start = Snd.master.gain.value;
      const iv = setInterval(() => { i++; Snd.master.gain.value = start * (1 - i / steps); try { Player.el.volume = Math.max(0, 1 - i / steps); } catch {} if (i >= steps) { clearInterval(iv); Snd.stopBeats(); Snd.stopScape(); Snd.stopMusic(); Player.pause(); Voice.stop(); $("#stream").pause(); setTimeout(() => { Snd.master.gain.value = start; try { Player.el.volume = 1; } catch {} }, 2500); this.mins = 0; updateTop(); } }, 2000);
    }, m * 60000);
  }
};

/* ---------- settings sheet ---------- */
function openSettings() {
  const langs = [...new Set(["de", "en", ...allDecks().flatMap((d) => [d.fl, d.bl]).map((l) => Voice.base(l))])];
  const vsel = (b) => { const list = Voice.voices.filter((v) => Voice.base(v.lang) === b); const cur = Voice.voiceFor(b === "en" ? "en-US" : b + "-" + b.toUpperCase());
    return `<div class="row" style="flex-wrap:nowrap"><select data-vl="${b}">${list.length ? list.map((v) => `<option value="${esc(v.voiceURI)}" ${cur && cur.voiceURI === v.voiceURI ? "selected" : ""}>${esc(v.name)} (${v.lang})</option>`).join("") : `<option>${T("no voice installed", "keine Stimme installiert")}</option>`}</select><button class="btn sm" data-try="${b}">▶️</button></div>`; };
  const LN = { de: "Deutsch", en: "English", es: "Español", fr: "Français", it: "Italiano", pt: "Português", nl: "Nederlands", sv: "Svenska", pl: "Polski", tr: "Türkçe" };
  sheet(`<h2>⚙️ ${T("Settings", "Einstellungen")}</h2>
    <div class="card">
      <div class="sw"><b>🌍 ${T("Language", "Sprache")}</b><div class="chips"><button class="chip ${S.lang === "de" ? "on" : ""}" data-lang="de">🇩🇪 Deutsch</button><button class="chip ${S.lang === "en" ? "on" : ""}" data-lang="en">🇺🇸 English</button></div></div>
      <label class="lbl">🎨 ${T("Theme", "Design")}</label>
      <div class="chips">${[["ocean", "🌊 Ocean night"], ["sunset", "🌅 Sunset beach"], ["aurora", "🌌 Aurora"], ["paper", "📜 Paper"]].map(([k, n]) => `<button class="chip ${S.theme === k ? "on" : ""}" data-theme="${k}">${n}</button>`).join("")}</div>
    </div>
    <div class="card">
      <h3>🗣️ ${T("Voices", "Stimmen")}</h3>
      <div class="sw"><b>${T("Read cards aloud", "Karten vorlesen")}</b>${tog("stSpeak", S.autoSpeak)}</div>
      ${langs.map((b) => `<label class="lbl">${LN[b] || b}</label>${vsel(b)}`).join("")}
      <p class="mut small">${T("iPhone tip: more natural voices under Settings → Accessibility → Spoken Content → Voices (download an Enhanced or Premium voice).", "iPhone-Tipp: Schönere Stimmen unter Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen (eine „Erweitert“- oder „Premium“-Stimme laden).")}</p>
      <label class="lbl">${T("Speed", "Tempo")} <b id="stRateV">${S.rate}</b></label><input type="range" id="stRate" min="0.5" max="1.6" step="0.05" value="${S.rate}">
      <label class="lbl">${T("Pitch", "Tonhöhe")} <b id="stPitchV">${S.pitch}</b></label><input type="range" id="stPitch" min="0.5" max="1.6" step="0.05" value="${S.pitch}">
      <label class="lbl">🤪 ${T("Funny voice mode", "Lustige Stimme")}</label>
      <div class="chips">${Object.entries(Voice.FUN).map(([k, f]) => `<button class="chip ${S.fun === k ? "on" : ""}" data-fun="${k}">${f.emoji} ${LT(f)}</button>`).join("")}</div>
    </div>
    <div class="card">
      <h3>🃏 ${T("Learning", "Lernen")}</h3>
      <div class="sw"><b>🔔 ${T("Sound effects", "Soundeffekte")}</b>${tog("stSfx", S.sfx)}</div>
      <label class="lbl">${T("New cards per day", "Neue Karten pro Tag")} <b id="stNewV">${S.newPerDay}</b></label><input type="range" id="stNew" min="5" max="50" step="5" value="${S.newPerDay}">
      <label class="lbl">${T("Daily XP goal", "Tägliches XP-Ziel")} <b id="stGoalV">${S.goal}</b></label><input type="range" id="stGoal" min="10" max="200" step="10" value="${S.goal}">
    </div>
    <div class="card">
      <h3>💾 ${T("Backup", "Sicherung")}</h3>
      <div class="row"><button class="btn sm" id="stExp">⬇️ ${T("Export", "Exportieren")}</button><label class="btn sm">⬆️ ${T("Import", "Importieren")}<input type="file" id="stImp" accept=".json,application/json" hidden></label><button class="btn sm bad" id="stReset">🗑️ ${T("Reset progress", "Fortschritt löschen")}</button></div>
      <p class="mut small">${T("Everything is stored on this device only.", "Alles wird nur auf diesem Gerät gespeichert.")} · Superlearning Alpha v${window.SL_VERSION || "1.10.0"}</p>
    </div>
    <button class="btn wide pri" id="stDone">✓ ${T("Done", "Fertig")}</button>`, (s) => {
    $$("[data-lang]", s).forEach((b) => b.onclick = () => { S.lang = b.dataset.lang; save(); i18nStatic(); closeSheet(); go(current); updateTop(); });
    $$("[data-theme]", s).forEach((b) => b.onclick = () => { S.theme = b.dataset.theme; applyTheme(); save(); openSettings(); });
    $$("[data-fun]", s).forEach((b) => b.onclick = () => { S.fun = Voice.fun = b.dataset.fun; save(); Voice.say(T("Hello, I am your learning buddy!", "Hallo, ich bin dein Lernkumpel!"), T("en-US", "de-DE"), { force: true }); openSettings(); });
    $$("[data-vl]", s).forEach((sel) => sel.onchange = () => { S.voices[sel.dataset.vl] = Voice.pick[sel.dataset.vl] = sel.value; save(); });
    const SAMPLE = { de: "Hallo! Lernen macht Spaß.", en: "Hello! Learning is fun.", es: "¡Hola! Aprender es divertido.", fr: "Bonjour ! Apprendre, c'est amusant.", it: "Ciao! Imparare è divertente.", pt: "Olá! Aprender é divertido.", nl: "Hallo! Leren is leuk.", sv: "Hej! Att lära sig är roligt.", pl: "Cześć! Nauka to zabawa.", tr: "Merhaba! Öğrenmek eğlencelidir." };
    $$("[data-try]", s).forEach((b) => b.onclick = () => { const l = b.dataset.try; Voice.say(SAMPLE[l] || "Hello", l === "en" ? "en-US" : l + "-" + l.toUpperCase(), { force: true }); });
    $("#stSpeak", s).onclick = () => { S.autoSpeak = Voice.on = !S.autoSpeak; save(); openSettings(); };
    $("#stSfx", s).onclick = () => { S.sfx = window.SFX_ON = !S.sfx; save(); openSettings(); };
    const rng = (id, k, fn) => { const r = $(id, s); r.oninput = () => { S[k] = +r.value; $(id + "V").textContent = r.value; fn && fn(); save(); }; };
    rng("#stRate", "rate", () => (Voice.rate = S.rate)); rng("#stPitch", "pitch", () => (Voice.pitch = S.pitch)); rng("#stNew", "newPerDay"); rng("#stGoal", "goal");
    $("#stExp", s).onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" })); a.download = `superlearning-backup-${today()}.json`; a.click(); };
    $("#stImp", s).onchange = async (e) => { try { const f = e.target.files[0]; if (!f) return; const j = JSON.parse(await f.text()); e.target.value = "";
      if (!j || typeof j !== "object" || Array.isArray(j) || typeof j.xp !== "number" || !Array.isArray(j.decks)) throw 0;
      if (!confirm(T(`Restore this backup (${j.xp} XP, ${j.decks.length} own decks)? Your current progress on this device is replaced.`, `Diese Sicherung laden (${j.xp} XP, ${j.decks.length} eigene Decks)? Dein aktueller Fortschritt auf diesem Gerät wird ersetzt.`))) return;
      localStorage.setItem(KEY, JSON.stringify(j)); toast("✅ " + T("Backup restored", "Sicherung geladen")); setTimeout(() => location.reload(), 900); } catch { toast("❌ " + T("Not a valid backup", "Keine gültige Sicherung")); } };
    $("#stReset", s).onclick = () => { if (!confirm(T("Delete all progress, XP and your own decks?", "Gesamten Fortschritt, XP und eigene Decks löschen?"))) return; localStorage.removeItem(KEY); location.reload(); };
    $("#stDone", s).onclick = closeSheet;
  });
}
function applyTheme() { document.documentElement.dataset.theme = S.theme; const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#071226"; }

/* ---------- guided superlearning session ---------- */
const Flow = {
  steps: [], i: -1, active: false,
  start() {
    this.steps = ["relax", "concert", "learn", "memory"].filter((k) => S.flow[k]); if (!this.steps.length) return toast(T("Pick at least one step", "Wähle mindestens einen Schritt"));
    this.active = true; this.i = -1; Snd.unlock(); this.next();
  },
  next() {
    this.i++;
    if (this.i >= this.steps.length) { this.active = false; badge("session"); addXp(40); Confetti.burst(250); Snd.sfx("win"); toast(T("🚀 Session complete! +40 XP", "🚀 Session geschafft! +40 XP"), 3500); return go("home"); }
    const k = this.steps[this.i], d = S.deck;
    if (k === "relax") go("relax", { auto: true });
    else if (k === "concert") go("study", { deck: d, mode: "concert", flow: true });
    else if (k === "learn") go("study", { deck: d, mode: "learn", flow: true });
    else if (k === "memory") go("memory", { deck: d, flow: true });
  },
  done() { if (this.active) setTimeout(() => this.next(), 1200); },
  bar() { if (!this.active) return ""; return `<div class="flow">${this.steps.map((k, j) => `<span class="chip ${j === this.i ? "on" : ""}">${j < this.i ? "✅" : { relax: "🧘", concert: "🎻", learn: "🧠", memory: "🧩" }[k]} ${{ relax: T("Relax", "Entspannen"), concert: T("Concert", "Konzert"), learn: T("Recall", "Abfragen"), memory: "Memory" }[k]}</span>`).join("")}<button class="chip" id="flowSkip">⏭️ ${T("Skip", "Weiter")}</button></div>`; },
  bindSkip(el) { const b = $("#flowSkip", el); if (b) b.onclick = () => this.next(); }
};

/* ---------- HOME ---------- */
Views.home = (el) => {
  const L = lvlOf(S.xp), lv = LEVELS[L.l], d = deckById(S.deck) || allDecks()[0], due = d ? dueCount(d) : 0;
  const h = new Date().getHours(), greet = h < 11 ? T("Good morning", "Guten Morgen") : h < 18 ? T("Hi there", "Hallo") : T("Good evening", "Guten Abend");
  el.innerHTML = `
  <section class="card hero">${mascotSVG(S.streak > 2 ? "cool" : "happy")}<div><h1>${greet}! 👋</h1><div class="bubble" id="bub">${quip("hi")}</div></div></section>
  <div class="stats">
    <div class="stat"><b>${lv[0]} ${L.l + 1}</b><small>${T(lv[1], lv[2])}</small><div class="bar" style="margin-top:6px"><i style="width:${(L.into / L.need) * 100}%"></i></div></div>
    <div class="stat"><b>🔥 ${S.streak}</b><small>${T("day streak", "Tage in Folge")}</small></div>
    <div class="stat"><b>🎯 ${Math.min(S.todayDay === today() ? S.todayXp : 0, 999)}/${S.goal}</b><small>${T("XP today", "XP heute")}</small><div class="bar" style="margin-top:6px"><i style="width:${Math.min(100, ((S.todayDay === today() ? S.todayXp : 0) / S.goal) * 100)}%"></i></div></div>
  </div>
  <section class="card">
    <h2>🚀 ${T("Superlearning session", "Superlearning-Session")}</h2>
    <p class="mut">${T("Relax into alpha with binaural beats and ocean waves, hear your cards as a slow baroque concert, then test yourself and finish with a memory game.", "Mit binauralen Beats und Meeresrauschen in den Alpha-Zustand gleiten, deine Karten als langsames Barockkonzert hören, dich dann abfragen und mit Memory abschließen.")}</p>
    <div class="flow">${[["relax", "🧘", T("Relax", "Entspannen")], ["concert", "🎻", T("Concert", "Konzert")], ["learn", "🧠", T("Recall", "Abfragen")], ["memory", "🧩", "Memory"]].map(([k, e, n]) => `<button class="chip ${S.flow[k] ? "on" : ""}" data-flow="${k}">${S.flow[k] ? "✓" : "○"} ${e} ${n}</button>`).join("")}</div>
    <button class="btn wide" id="pickDeck" style="justify-content:space-between;margin-bottom:10px"><span>${d ? d.emoji + " " + esc(d.name) : "—"}</span><span class="mut">${due} ${T("due", "fällig")} ›</span></button>
    <button class="btn pri big wide" id="goFlow">▶ ${T("Start session", "Session starten")}</button>
  </section>
  <div class="grid">
    <button class="tile" data-go="relax"><span class="em">🧘</span><b>${T("Relax", "Entspannen")}</b><small>${T("Breathing orb + beats", "Atem-Kugel + Beats")}</small></button>
    <button class="tile" data-go="listen"><span class="em">🎧</span><b>${T("Listen", "Hören")}</b><small>${T("Your files, news, Wikipedia", "Deine Dateien, News, Wikipedia")}</small></button>
    <button class="tile" data-go="cards"><span class="em">🃏</span><b>${T("Flashcards", "Lernkarten")}</b><small>${T("Wrong ones come back", "Falsche kommen wieder")}</small></button>
    <button class="tile" data-go="memory"><span class="em">🧩</span><b>Memory</b><small>${T("Find the pairs", "Finde die Paare")}</small></button>
    <button class="tile" id="tMix"><span class="em">🎛️</span><b>${T("Sound carpet", "Klangteppich")}</b><small>${T("Beats, waves, rain, gulls", "Beats, Wellen, Regen, Möwen")}</small></button>
    <button class="tile" data-go="library"><span class="em">📚</span><b>${T("Card library", "Kartenbibliothek")}</b><small>${T(`${LIB.length + GENERATORS.length} free decks, 12 subjects`, `${LIB.length + GENERATORS.length} Gratis-Decks, 12 Themen`)}</small></button>
    <button class="tile" id="tBadges"><span class="em">🏆</span><b>${T("Badges", "Abzeichen")}</b><small>${S.badges.length}/${Object.keys(BADGES).length}</small></button>
  </div>`;
  $("#mascot").onclick = () => { Snd.unlock(); Snd.sfx("boing"); buzz(); const q = quip("tap"); $("#bub").textContent = q; Voice.say(q, T("en-US", "de-DE"), { force: true, fun: Math.random() < 0.5 ? "chipmunk" : S.fun }); };
  $$("[data-flow]", el).forEach((b) => b.onclick = () => { S.flow[b.dataset.flow] = !S.flow[b.dataset.flow]; save(); go("home"); });
  $$("[data-go]", el).forEach((b) => b.onclick = () => go(b.dataset.go));
  $("#goFlow").onclick = () => Flow.start();
  $("#pickDeck").onclick = () => pickDeckSheet((id) => { S.deck = id; save(); go("home"); });
  $("#tMix").onclick = openMixer;
  $("#tBadges").onclick = () => sheet(`<h2>🏆 ${T("Badges", "Abzeichen")}</h2><div class="grid">${Object.entries(BADGES).map(([k, b]) => `<div class="tile" style="min-height:90px;${S.badges.includes(k) ? "" : "opacity:.35;filter:grayscale(1)"}"><span class="em">${b[0]}</span><b>${T(b[1], b[2])}</b></div>`).join("")}</div>
    <div class="card" style="margin-top:14px"><h3>📊 ${T("Stats", "Statistik")}</h3><div class="mut">🃏 ${S.stats.cards} ${T("cards answered", "Karten beantwortet")} · ✅ ${S.stats.cards ? Math.round((S.stats.right / S.stats.cards) * 100) : 0}% · 🧘 ${S.stats.relaxMin} min · 🧩 ${S.stats.memWins} · ⭐ ${S.xp} XP</div></div>
    <button class="btn wide" onclick="closeSheet()">OK</button>`);
};

/* ---------- RELAX ---------- */
const PATTERNS = {
  box: { en: "Box 4-4-4-4", de: "Box 4-4-4-4", seq: [["in", 4], ["hold", 4], ["out", 4], ["hold", 4]] },
  calm: { en: "Calm 4-6", de: "Ruhe 4-6", seq: [["in", 4], ["out", 6]] },
  coherent: { en: "Coherent 5.5", de: "Kohärent 5,5", seq: [["in", 5.5], ["out", 5.5]] },
  sleep: { en: "4-7-8 sleepy", de: "4-7-8 Einschlafen", seq: [["in", 4], ["hold", 7], ["out", 8]] }
};
Views.relax = (el, arg = {}) => {
  const r = S.relax, P = PATTERNS[r.pattern];
  el.innerHTML = `${Flow.bar()}
  <section class="card center">
    <h1>🧘 ${T("Relax into alpha", "Ab in den Alpha-Zustand")}</h1>
    <p class="mut">${T("Headphones on, follow the orb. The beat glides slowly from awake beta down to your target wave.", "Kopfhörer auf, folge der Kugel. Der Beat gleitet langsam vom wachen Beta hinunter zu deiner Zielwelle.")}</p>
    <div class="orbbox"><div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" stroke="var(--card2)" stroke-width="3" fill="none"/><circle id="rProg" cx="50" cy="50" r="47" stroke="var(--acc)" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="295.3" stroke-dashoffset="295.3"/></svg>
      <div class="orb" id="orb"><span id="orbTxt">${T("Ready?", "Bereit?")}</span></div><div class="orbtime" id="orbTime">${r.mins}:00</div></div></div>
    <div class="ears" aria-hidden="true"><i class="ear" id="earL"></i><i class="ear" id="earR"></i></div>
    <div class="mut small" id="beatInfo">🎧 ${WAVES[r.wave].emoji} ${LT(WAVES[r.wave])}</div>
    <div class="row" style="justify-content:center;margin-top:14px"><button class="btn pri big" id="rGo">▶ ${T("Start", "Start")}</button><button class="btn big" id="rStop" hidden>⏹ ${T("Stop", "Stopp")}</button></div>
  </section>
  <section class="card" id="rOpts">
    <label class="lbl">⏱️ ${T("Duration", "Dauer")}</label><div class="chips">${[2, 5, 10, 15, 20, 30].map((m) => `<button class="chip ${r.mins === m ? "on" : ""}" data-min="${m}">${m} min</button>`).join("")}</div>
    <label class="lbl">🌬️ ${T("Breathing", "Atmung")}</label><div class="chips">${Object.entries(PATTERNS).map(([k, p]) => `<button class="chip ${r.pattern === k ? "on" : ""}" data-pat="${k}">${LT(p)}</button>`).join("")}</div>
    <label class="lbl">🧠 ${T("Target brainwave", "Ziel-Gehirnwelle")}</label><div class="chips">${["alpha", "theta", "delta"].map((k) => `<button class="chip ${r.wave === k ? "on" : ""}" data-rw="${k}">${WAVES[k].emoji} ${LT(WAVES[k])}</button>`).join("")}</div>
    <label class="lbl">🌊 ${T("Background", "Hintergrund")}</label><div class="chips">${Object.entries(SCAPES).map(([k, s]) => `<button class="chip ${Snd.o.scape === k ? "on" : ""}" data-rs="${k}">${s.emoji} ${LT(s)}</button>`).join("")}</div>
    <div class="sw" style="margin-top:8px"><div><b>🗣️ ${T("Voice guidance", "Sprachführung")}</b><div class="mut small">${T("A calm voice says in, hold, out", "Eine ruhige Stimme sagt ein, halten, aus")}</div></div>${tog("rGuide", r.guide)}</div>
    <label class="lbl">➡️ ${T("Afterwards", "Danach")}</label><div class="chips">${[["none", "🛑", T("Just stop", "Einfach stoppen")], ["listen", "🎧", T("Play my audio", "Meine Audios")], ["concert", "🎻", T("Card concert", "Karten-Konzert")], ["learn", "🧠", T("Flashcards", "Lernkarten")]].map(([k, e, n]) => `<button class="chip ${r.then === k ? "on" : ""}" data-then="${k}">${e} ${n}</button>`).join("")}</div>
  </section>`;
  Flow.bindSkip(el);
  const re = () => { save(); go("relax", arg); };
  $$("[data-min]", el).forEach((b) => b.onclick = () => { r.mins = +b.dataset.min; re(); });
  $$("[data-pat]", el).forEach((b) => b.onclick = () => { r.pattern = b.dataset.pat; re(); });
  $$("[data-rw]", el).forEach((b) => b.onclick = () => { r.wave = b.dataset.rw; re(); });
  $$("[data-rs]", el).forEach((b) => b.onclick = () => { Snd.o.scape = b.dataset.rs; if (Snd.o.scapeOn || b.dataset.rs !== "none") Snd.startScape(b.dataset.rs); updateTop(); re(); });
  $$("[data-then]", el).forEach((b) => b.onclick = () => { r.then = b.dataset.then; re(); });
  $("#rGuide").onclick = () => { r.guide = !r.guide; re(); };

  let running = false, timers = [], raf, t0, total;
  const stop = (finished) => {
    running = false; timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); document.body.classList.remove("calm");
    if (!finished) { Voice.stop(); }
    const orb = $("#orb"); if (orb) { orb.style.transitionDuration = "1.5s"; orb.style.transform = "scale(.6)"; }
    const go1 = $("#rGo"), st = $("#rStop"); if (go1) { go1.hidden = false; st.hidden = true; $("#rOpts").hidden = false; }
    if (screenLock) { screenLock.release().catch(() => {}); screenLock = null; }
  };
  const breathe = (k = 0) => {
    if (!running) return;
    const [ph, secs] = P.seq[k % P.seq.length], orb = $("#orb"); if (!orb) return;
    const word = { in: T("Breathe in", "Einatmen"), hold: T("Hold", "Halten"), out: T("Breathe out", "Ausatmen") }[ph];
    $("#orbTxt").textContent = word; orb.style.transitionDuration = secs + "s";
    if (ph === "in") orb.style.transform = "scale(1)"; else if (ph === "out") orb.style.transform = "scale(.6)";
    if (r.guide) Voice.say(word, T("en-US", "de-DE"), { force: true, rate: 0.75, pitch: 0.9, fun: "normal" });
    buzz(ph === "hold" ? 5 : 15);
    timers.push(setTimeout(() => breathe(k + 1), secs * 1000));
  };
  const tick = () => {
    if (!running) return;
    const left = Math.max(0, total - (Date.now() - t0) / 1000), m = Math.floor(left / 60), s = Math.floor(left % 60);
    const tt = $("#orbTime"); if (!tt) return; tt.textContent = `${m}:${String(s).padStart(2, "0")}`;
    $("#rProg").style.strokeDashoffset = 295.3 * (left / total);
    const hz = Snd.currentBeat(), per = 1000 / Math.max(0.5, hz), on = (Date.now() % per) < per / 2;
    $("#earL").style.opacity = 0.5 + 0.5 * on; $("#earR").style.opacity = 1 - 0.5 * on;
    $("#beatInfo").textContent = `🎧 ${hz.toFixed(1)} Hz · ${hz > 12 ? "Beta ⚡" : hz > 8 ? "Alpha 🌊" : hz > 4 ? "Theta 💭" : "Delta 🌙"}`;
    if (left <= 0) return finish();
    raf = requestAnimationFrame(tick);
  };
  const finish = () => {
    stop(true); Snd.sfx("bell"); S.stats.relaxMin += r.mins; addXp(r.mins * 3); badge("relax1");
    $("#orbTxt").textContent = "✨"; Voice.say(T("Wonderful. You are relaxed and ready to learn.", "Wunderbar. Du bist entspannt und bereit zum Lernen."), T("en-US", "de-DE"), { force: true, rate: 0.8 });
    toast(T(`🌊 ${r.mins} min of calm, +${r.mins * 3} XP`, `🌊 ${r.mins} Min. Ruhe, +${r.mins * 3} XP`), 3000);
    if (Flow.active) return Flow.done();
    setTimeout(() => { if (r.then === "listen") go("listen", { autoplay: true }); else if (r.then === "concert") go("study", { deck: S.deck, mode: "concert" }); else if (r.then === "learn") go("study", { deck: S.deck, mode: "learn" }); }, 3500);
  };
  const start = async () => {
    Snd.unlock(); running = true; total = r.mins * 60; t0 = Date.now(); document.body.classList.add("calm");
    $("#rGo").hidden = true; $("#rStop").hidden = false; $("#rOpts").hidden = true;
    Snd.o.wave = r.wave; Snd.o.beatHz = 15; Snd.startBeats(); Snd.setBeat(WAVES[r.wave].hz, total * 0.6);
    if (!Snd.o.scapeOn && Snd.o.scape !== "none") Snd.startScape(Snd.o.scape || "ocean");
    updateTop(); save();
    try { if (navigator.wakeLock) screenLock = await navigator.wakeLock.request("screen"); } catch {}
    if (r.guide) await Voice.say(T("Get comfortable. Close your eyes if you like, and follow my voice.", "Mach es dir bequem. Schließ die Augen, wenn du magst, und folge meiner Stimme."), T("en-US", "de-DE"), { force: true, rate: 0.8 });
    breathe(); tick();
  };
  $("#rGo").onclick = start; $("#rStop").onclick = () => stop(false);
  cleanup = () => stop(false);
  if (arg.auto) setTimeout(start, 400);
};
let screenLock = null;

/* ---------- LISTEN: own files (kept in IndexedDB), news + Wikipedia read aloud, streams ---------- */
const IDB = {
  db: null,
  open() { if (this.db) return Promise.resolve(this.db); return new Promise((ok, no) => { const r = indexedDB.open("superlearn", 1); r.onupgradeneeded = () => r.result.createObjectStore("files", { keyPath: "id" }); r.onsuccess = () => ok((this.db = r.result)); r.onerror = () => no(r.error); }); },
  async all() { const db = await this.open(); return new Promise((ok) => { const q = db.transaction("files").objectStore("files").getAll(); q.onsuccess = () => ok(q.result || []); q.onerror = () => ok([]); }); },
  async put(x) { const db = await this.open(); return new Promise((ok) => { const t = db.transaction("files", "readwrite"); t.objectStore("files").put(x); t.oncomplete = ok; t.onerror = ok; }); },
  async del(id) { const db = await this.open(); return new Promise((ok) => { const t = db.transaction("files", "readwrite"); t.objectStore("files").delete(id); t.oncomplete = ok; t.onerror = ok; }); }
};
const Player = {
  el: $("#player"), list: [], i: -1, src: null, loop: false, speed: 1,
  route() { if (this.src || !Snd.ctx) return; try { this.src = Snd.ctx.createMediaElementSource(this.el); this.src.connect(Snd.buses.media); } catch {} },
  async load() { try { this.list = (await IDB.all()).sort((a, b) => a.added - b.added); } catch { this.list = this.list || []; } },
  play(i) {
    if (i != null) { this.i = i; const t = this.list[i]; if (!t) return; if (this.url) URL.revokeObjectURL(this.url); this.url = URL.createObjectURL(t.blob); this.el.src = this.url; }
    if (this.i < 0 && this.list.length) return this.play(0);
    Snd.unlock(); this.route(); this.el.playbackRate = this.speed; this.el.play().catch(() => {});
    const t = this.list[this.i]; if (t && "mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: t.name, artist: "Superlearning Alpha" });
  },
  pause() { this.el.pause(); },
  next(d = 1) { if (!this.list.length) return; this.play((this.i + d + this.list.length) % this.list.length); }
};
Player.el.addEventListener("play", () => { Snd.duck(true); S.stats.listened++; if (S.stats.listened >= 5) badge("listener"); });
Player.el.addEventListener("pause", () => Snd.duck(false));
Player.el.addEventListener("ended", () => { Snd.duck(false); addXp(5); if (Player.loop) Player.play(Player.i); else if (Player.i < Player.list.length - 1) Player.next(); });
if ("mediaSession" in navigator) { try { navigator.mediaSession.setActionHandler("nexttrack", () => Player.next()); navigator.mediaSession.setActionHandler("previoustrack", () => Player.next(-1)); } catch {} }

const NEWS_TOPICS = [["wn-world", "🌍", "World", "Welt"], ["wn-de", "🇩🇪", "Germany", "Deutschland"], ["wn-usa", "🇺🇸", "USA", "USA"], ["wn-eu", "🇪🇺", "Europe", "Europa"], ["wn-tech", "💻", "Tech", "Technik"], ["wn-science", "🔬", "Science", "Wissenschaft"], ["wn-health", "🩺", "Health", "Gesundheit"], ["longevity", "🧬", "Longevity", "Langlebigkeit"], ["ai", "🤖", "AI", "KI"], ["wn-business", "💼", "Business", "Wirtschaft"], ["sp-de", "⚽", "Sports DE", "Sport DE"], ["ham-main", "📡", "Ham radio", "Amateurfunk"], ["sd-news", "🌴", "San Diego", "San Diego"]];
const STREAMS = [
  ["📻", "Deutschlandfunk", "https://st01.sslstream.dlf.de/dlf/01/128/mp3/stream.mp3"],
  ["🎙️", "NPR News", "https://npr-ice.streamguys1.com/live.mp3"],
  ["🌌", "SomaFM Drone Zone", "https://ice1.somafm.com/dronezone-128-mp3"],
  ["🌿", "SomaFM Groove Salad", "https://ice1.somafm.com/groovesalad-128-mp3"]
];
const Reader = {
  items: [], i: -1, on: false, lang: "en-US", topic: "wn-world",
  async fetchNews(topic) {
    const urls = ["https://raw.githubusercontent.com/WolfTronixSD/hobby-hub/news/news.json", "../news.json", "https://wolftronixsd.github.io/hobby-hub/news.json"];
    for (const u of urls) { try { const r = await fetch(u, { cache: "no-cache" }); if (r.ok) { const d = await r.json(); return (d.topics && d.topics[topic]) || []; } } catch {} }
    throw new Error("offline");
  },
  async run(onItem) {
    this.on = true;
    while (this.on && this.i < this.items.length - 1) {
      this.i++; onItem(this.i); const it = this.items[this.i];
      await Voice.say(it.title, it.lang || this.lang, { force: true, fun: "normal" }); if (!this.on) break;
      if (it.summary) await Voice.say(it.summary.replace(/…read more|\[…\]|Continue reading.*/gi, ""), it.lang || this.lang, { force: true, fun: "normal", queue: false });
      if (!this.on) break; addXp(1);
      await new Promise((r) => setTimeout(r, 1200));
    }
    this.on = false; onItem(this.i);
  },
  stop() { this.on = false; Voice.stop(); }
};
Views.listen = async (el, arg = {}) => {
  await Player.load();
  const fmt = (s) => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";
  el.innerHTML = `${Flow.bar()}
  <h1>🎧 ${T("Listen & absorb", "Hören & aufsaugen")}</h1>
  <p class="mut">${T("Everything here plays on top of your sound carpet. Tip: start the beats in 🎛️ first.", "Alles hier läuft über deinem Klangteppich. Tipp: zuerst die Beats in 🎛️ starten.")}</p>
  <div class="row" style="margin-bottom:12px"><button class="btn sm" id="lMix">🎛️ ${T("Sound carpet", "Klangteppich")}</button><button class="btn sm" id="lAlpha">🌊 ${T("Quick alpha + ocean", "Schnell Alpha + Meer")}</button></div>
  <section class="card">
    <div class="row sp"><h2>🎵 ${T("My audio files", "Meine Audiodateien")}</h2><label class="btn sm pri">＋ ${T("Add files", "Dateien")}<input type="file" id="lFiles" accept="audio/*,.mp3,.m4a,.wav,.aac,.ogg,.flac" multiple hidden></label></div>
    <p class="mut small">${T("Audiobooks, language lessons, podcasts you downloaded, your own recordings. They stay saved on this device.", "Hörbücher, Sprachkurse, geladene Podcasts, eigene Aufnahmen. Sie bleiben auf diesem Gerät gespeichert.")}</p>
    <div id="lList"></div>
    <canvas class="viz" id="lViz"></canvas>
    <div class="seek" style="margin-top:8px"><span id="lCur">0:00</span><input type="range" id="lSeek" min="0" max="1000" value="0"><span id="lDur">0:00</span></div>
    <div class="row" style="justify-content:center;margin-top:6px">
      <button class="btn" id="lPrev">⏮️</button><button class="btn pri big" id="lPlay">▶</button><button class="btn" id="lNext">⏭️</button>
      <button class="btn sm ${Player.loop ? "pri" : ""}" id="lLoop">🔁</button>
      <select id="lSpeed" style="width:auto">${[0.75, 0.9, 1, 1.15, 1.25, 1.5, 1.75, 2].map((s) => `<option value="${s}" ${Player.speed == s ? "selected" : ""}>${s}×</option>`).join("")}</select>
    </div>
  </section>
  <section class="card">
    <h2>📰 ${T("News read aloud", "Nachrichten vorgelesen")}</h2>
    <p class="mut small">${T("Fresh headlines from your Hobby Hub, read by your chosen voice over the beats.", "Frische Schlagzeilen aus deinem Hobby Hub, vorgelesen von deiner Stimme über den Beats.")}</p>
    <div class="chips" id="nTopics">${NEWS_TOPICS.map(([k, e, en, de]) => `<button class="chip ${Reader.topic === k ? "on" : ""}" data-topic="${k}">${e} ${T(en, de)}</button>`).join("")}</div>
    <div class="row" style="margin:12px 0"><button class="btn pri" id="nPlay">▶ ${T("Read to me", "Vorlesen")}</button><button class="btn" id="nStop">⏹</button><button class="btn sm" id="nWiki">📚 ${T("Random Wikipedia", "Zufalls-Wikipedia")}</button></div>
    <div id="nList" class="list"></div>
  </section>
  <section class="card">
    <h2>📻 ${T("Live radio & podcast links", "Live-Radio & Podcast-Links")}</h2>
    <div class="chips">${STREAMS.map((s, i) => `<button class="chip" data-st="${i}">${s[0]} ${esc(s[1].split(" → ").pop())}</button>`).join("")}</div>
    <div class="row" style="margin-top:10px;flex-wrap:nowrap"><input type="url" id="stUrl" placeholder="${T("Paste an MP3 or stream link", "MP3- oder Stream-Link einfügen")}"><button class="btn" id="stGo">▶</button><button class="btn" id="stStop">⏹</button></div>
    <p class="mut small" id="stNow"></p>
  </section>`;
  Flow.bindSkip(el);
  const listEl = $("#lList");
  const drawList = () => {
    listEl.innerHTML = Player.list.length ? Player.list.map((t, i) => `<div class="track ${i === Player.i ? "on" : ""}"><button class="btn sm" data-pl="${i}">${i === Player.i && !Player.el.paused ? "⏸" : "▶"}</button><span class="nm">${esc(t.name)}</span><button class="btn sm" data-del="${i}">✕</button></div>`).join("")
      : `<div class="mut center" style="padding:14px">📂 ${T("No files yet. Tap ＋ to add some.", "Noch keine Dateien. Tippe auf ＋.")}</div>`;
    $$("[data-pl]", listEl).forEach((b) => b.onclick = () => { const i = +b.dataset.pl; if (i === Player.i && !Player.el.paused) Player.pause(); else Player.play(i === Player.i ? null : i); });
    $$("[data-del]", listEl).forEach((b) => b.onclick = async () => { const t = Player.list[+b.dataset.del]; await IDB.del(t.id); if (+b.dataset.del === Player.i) { Player.pause(); Player.i = -1; } await Player.load(); drawList(); });
    $("#lPlay").textContent = Player.el.paused ? "▶" : "⏸";
  };
  drawList();
  $("#lFiles").onchange = async (e) => {
    const files = [...e.target.files]; let n = 0;
    for (const f of files) { const item = { id: Date.now() + "-" + Math.random().toString(36).slice(2), name: f.name.replace(/\.[^.]+$/, ""), blob: f, added: Date.now() }; try { await IDB.put(item); } catch { Player.list.push(item); } n++; }
    await Player.load(); if (!Player.list.length) Player.list = files.map((f, i) => ({ id: i, name: f.name, blob: f }));
    drawList(); toast(`🎵 ${n} ${T("added", "hinzugefügt")}`);
  };
  $("#lPlay").onclick = () => { if (!Player.list.length) return toast(T("Add a file first 🙂", "Erst eine Datei hinzufügen 🙂")); Player.el.paused ? Player.play() : Player.pause(); };
  $("#lPrev").onclick = () => Player.next(-1); $("#lNext").onclick = () => Player.next(1);
  $("#lLoop").onclick = (e) => { Player.loop = !Player.loop; e.target.classList.toggle("pri", Player.loop); };
  $("#lSpeed").onchange = (e) => { Player.speed = +e.target.value; Player.el.playbackRate = Player.speed; };
  const seek = $("#lSeek"); seek.oninput = () => { if (Player.el.duration) Player.el.currentTime = (seek.value / 1000) * Player.el.duration; };
  const onTime = () => { $("#lCur").textContent = fmt(Player.el.currentTime); $("#lDur").textContent = fmt(Player.el.duration); if (Player.el.duration) seek.value = (Player.el.currentTime / Player.el.duration) * 1000; };
  const onState = () => drawList();
  ["timeupdate", "loadedmetadata"].forEach((ev) => Player.el.addEventListener(ev, onTime)); ["play", "pause", "ended"].forEach((ev) => Player.el.addEventListener(ev, onState));
  onTime();
  // visualizer
  const cv = $("#lViz"), cx = cv.getContext("2d"); let vr;
  const viz = () => {
    const w = (cv.width = cv.clientWidth * 2), h = (cv.height = 128); cx.clearRect(0, 0, w, h);
    if (Snd.analyser) { const a = new Uint8Array(Snd.analyser.frequencyBinCount); Snd.analyser.getByteFrequencyData(a); const n = 64, bw = w / n, acc = getComputedStyle(document.documentElement).getPropertyValue("--acc");
      for (let i = 0; i < n; i++) { const v = a[Math.floor(i * a.length / n / 2)] / 255; cx.fillStyle = acc; cx.globalAlpha = 0.35 + v * 0.65; const bh = Math.max(3, v * h * 0.9); cx.fillRect(i * bw + 2, (h - bh) / 2, bw - 4, bh); } }
    vr = requestAnimationFrame(viz);
  };
  viz();
  $("#lMix").onclick = openMixer;
  $("#lAlpha").onclick = () => { Snd.unlock(); Snd.o.wave = "alpha"; Snd.o.beatHz = 10; Snd.startBeats(); Snd.startScape("ocean"); updateTop(); save(); toast("🌊 Alpha 10 Hz + " + T("ocean", "Meer")); };
  // news
  const nList = $("#nList");
  const drawNews = () => { nList.innerHTML = Reader.items.map((it, i) => `<div class="news ${i === Reader.i && Reader.on ? "on" : ""}" data-n="${i}"><b>${esc(it.title)}</b><small>${esc(it.source || "")}</small></div>`).join(""); const cur = $(".news.on", nList); if (cur) cur.scrollIntoView({ block: "nearest", behavior: "smooth" });
    $$("[data-n]", nList).forEach((d) => d.onclick = () => { Reader.stop(); Reader.i = +d.dataset.n - 1; setTimeout(() => Reader.run(drawNews), 150); }); };
  const loadTopic = async () => { nList.innerHTML = `<div class="mut">⏳ …</div>`; try { const items = await Reader.fetchNews(Reader.topic); Reader.items = items.slice(0, 15).map((x) => ({ ...x, lang: Reader.topic === "wn-de" || Reader.topic === "sp-de" ? "de-DE" : "en-US" })); Reader.i = -1; drawNews(); } catch { nList.innerHTML = `<div class="mut">📡 ${T("News not reachable right now.", "Nachrichten gerade nicht erreichbar.")}</div>`; } };
  $$("[data-topic]", el).forEach((b) => b.onclick = () => { Reader.stop(); Reader.topic = b.dataset.topic; $$("[data-topic]").forEach((x) => x.classList.toggle("on", x === b)); loadTopic(); });
  $("#nPlay").onclick = () => { Snd.unlock(); if (!Reader.items.length) return; if (Reader.i >= Reader.items.length - 1) Reader.i = -1; Reader.stop(); setTimeout(() => Reader.run(drawNews), 100); };
  $("#nStop").onclick = () => { Reader.stop(); drawNews(); };
  $("#nWiki").onclick = async () => {
    Reader.stop(); nList.innerHTML = `<div class="mut">⏳ Wikipedia …</div>`; const lang = S.lang;
    const out = []; for (let k = 0; k < 6; k++) { try { const r = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/random/summary`); const d = await r.json(); if (d.extract && d.type === "standard") out.push({ title: d.title, summary: d.extract, source: "Wikipedia", lang: lang === "de" ? "de-DE" : "en-US" }); } catch {} }
    if (!out.length) { nList.innerHTML = `<div class="mut">📡 ${T("Wikipedia not reachable.", "Wikipedia nicht erreichbar.")}</div>`; return; }
    Reader.items = out; Reader.i = -1; drawNews(); Reader.run(drawNews);
  };
  loadTopic();
  // streams (played directly; cross-origin streams cannot go through the mixer)
  const stream = $("#stream");
  const playStream = (url, name) => { Snd.unlock(); stream.src = url; stream.play().then(() => { $("#stNow").textContent = "🔴 " + T("Live: ", "Live: ") + name; Snd.duck(true); }).catch(() => toast(T("❌ That link didn't play", "❌ Der Link ließ sich nicht abspielen"))); };
  $$("[data-st]", el).forEach((b) => b.onclick = () => { const s = STREAMS[+b.dataset.st]; playStream(s[2], s[1].split(" → ").pop()); });
  $("#stGo").onclick = () => { const u = $("#stUrl").value.trim(); if (u) playStream(u, u.split("/").pop()); };
  $("#stStop").onclick = () => { if (!stream.paused) Snd.duck(false); stream.pause(); $("#stNow").textContent = ""; };
  cleanup = () => { cancelAnimationFrame(vr); ["timeupdate", "loadedmetadata"].forEach((ev) => Player.el.removeEventListener(ev, onTime)); ["play", "pause", "ended"].forEach((ev) => Player.el.removeEventListener(ev, onState)); Reader.stop(); };
  if (arg.autoplay && Player.list.length) Player.play();
};

/* ---------- boot ---------- */
function boot() {
  applyTheme(); i18nStatic();
  window.SFX_ON = S.sfx; Voice.on = S.autoSpeak; Voice.rate = S.rate; Voice.pitch = S.pitch; Voice.fun = S.fun; Voice.pick = Object.assign({}, S.voices);
  Voice.init();
  $$("#tabs button").forEach((b) => b.onclick = () => { Snd.unlock(); buzz(8); go(b.dataset.v); });
  $("#homeBtn").onclick = () => go("home"); $("#mixPill").onclick = openMixer; $("#setBtn").onclick = openSettings;
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#sheetWrap").hidden) closeSheet(); });
  const first = () => { Snd.unlock(); try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } catch {} document.removeEventListener("pointerdown", first); }; document.addEventListener("pointerdown", first);
  updateTop();
  const h = (location.hash || "").slice(1);
  go(["relax", "listen", "cards", "memory", "library", "car", "meditate", "ham", "stats"].includes(h) ? h : "home");
}
document.addEventListener("DOMContentLoaded", () => setTimeout(boot, 0));
