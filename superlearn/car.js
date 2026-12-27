// Superlearning Alpha car mode: hands-free learning. Reads the question, waits, says the answer and moves on.
// Control it by voice ("next", "again", "I knew it"…), with the steering wheel / headphone media buttons, or with huge buttons.
const CarSR = window.SpeechRecognition || window.webkitSpeechRecognition;
S.car = Object.assign({ mode: "listen", pause: 5, twice: false, choices: true, cmds: !!CarSR, autoMore: true, bg: "none", music: false }, S.car || {});
S.stats.car = S.stats.car || 0;

const CMD = [
  ["exit", /\b(exit|quit|end car|beenden|aussteigen)\b/],
  ["pause", /\b(pause|stop|stopp|halt|wait|warte)\b/],
  ["play", /\b(play|resume|continue|go on|weiter machen|fortsetzen|los)\b/],
  ["knew", /\b(knew it|i knew|got it|correct|easy|yes|gewusst|wusste ich|richtig|leicht|ja)\b/],
  ["again", /\b(again|wrong|don'?t know|no idea|no|nochmal falsch|nicht gewusst|weiß nicht|weiss nicht|keine ahnung|falsch|nein)\b/],
  ["repeat", /\b(repeat|say again|what|wiederhol|nochmal|wie bitte)\w*/],
  ["prev", /\b(back|previous|zurück|zurueck|vorherige)\b/],
  ["next", /\b(next|skip|weiter|nächste|naechste|überspringen)\b/],
  ["slower", /\b(slower|langsamer)\b/], ["faster", /\b(faster|schneller)\b/]
];
const parseCmd = (alts) => { for (const t of alts || []) { const s = " " + t.toLowerCase() + " "; for (const [k, re] of CMD) if (re.test(s)) return k; } return null; };

// add car sounds to the sound engine
const _sfxBase = Snd.sfx.bind(Snd);
Snd.sfx = function (kind) {
  if (!this.ctx || !window.SFX_ON) return;
  const t = this.now() + 0.01, out = this.buses.fx, c = (o) => this.chirp(out, o);
  if (kind === "vroom") { c({ type: "sawtooth", f0: 45, f1: 110, f2: 70, t, dur: 1.4, vol: 0.09, bp: 400, q: 0.7, vib: 18, vibD: 6 }); this.burst(out, { t, fr: 180, dur: 1.2, vol: 0.12, atk: 0.1 }); }
  else if (kind === "honk") { [370, 466].forEach((f) => c({ type: "square", f0: f, t, dur: 0.28, vol: 0.035, bp: 900, q: 1 })); }
  else if (kind === "chime") { c({ type: "sine", f0: 880, t, dur: 0.5, vol: 0.05 }); c({ type: "sine", f0: 1320, t: t + 0.12, dur: 0.6, vol: 0.035 }); }
  else _sfxBase(kind);
};

function silentWavUrl() {
  const sr = 8000, n = sr * 2, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), w = (o, s) => [...s].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)));
  w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, (Math.random() - 0.5) * 6, true);
  return URL.createObjectURL(new Blob([b], { type: "audio/wav" }));
}

const Car = {
  TAIL: 1100, // ms of quiet after the answer so car/Bluetooth speakers finish before the mic or next card starts
  on: false, paused: false, gen: 0, action: null, wakers: [], rec: null, q: [], i: 0, d0: null, v: null, round: 1, stats: { done: 0, known: 0, again: 0 },
  nap(ms) { return new Promise((r) => { let t; const done = () => { clearTimeout(t); r(); }; t = setTimeout(done, ms); this.wakers.push(done); }); },
  wake() { const w = this.wakers; this.wakers = []; w.forEach((f) => f()); },
  say(text, lang, opts = {}) { if (!this.on) return Promise.resolve(); return Voice.say(text, lang, Object.assign({ force: true, fun: "normal" }, opts)); },
  listen(lang, ms) {
    if (!CarSR || !this.on) return this.nap(ms).then(() => null);
    return new Promise((res) => {
      let r, best = null, finished = false;
      const end = () => { if (finished) return; finished = true; clearTimeout(t); this.rec = null; this.mic(false); res(best); };
      try { r = new CarSR(); } catch { return this.nap(ms).then(() => res(null)); }
      r.lang = lang; r.interimResults = false; r.maxAlternatives = 4; r.continuous = false;
      r.onresult = (e) => { const alts = []; for (const x of e.results[0]) alts.push(x.transcript.trim()); best = alts; };
      r.onend = end; r.onerror = (e) => { if (e.error === "not-allowed" || e.error === "service-not-allowed") { S.car.cmds = false; if (S.car.mode === "answer") S.car.mode = "listen"; toast(T("🎙️ Microphone blocked: buttons only", "🎙️ Mikrofon gesperrt: nur Tasten")); save(); } end(); };
      const t = setTimeout(() => { try { r.stop(); } catch {} setTimeout(end, 600); }, ms);
      this.rec = r; this.mic(true);
      try { r.start(); } catch { end(); }
      this.wakers.push(() => { try { r.abort(); } catch {} end(); });
    });
  },
  waitOrListen(ms) { return S.car.cmds && CarSR ? this.listen(S.lang === "de" ? "de-DE" : "en-US", ms) : this.nap(ms).then(() => null); },
  mic(on) { const m = $("#cMic"); if (m) m.classList.toggle("on", on); },
  act(a) { if (!this.on) return; this.action = a; this.gen++; Voice.stop(); this.wake(); },

  async start() {
    const d0 = deckById(S.deck) || allDecks()[0]; if (!d0) return;
    Snd.unlock(); this.d0 = d0; this.v = view(d0); this.on = true; this.paused = false; this.round = 1; this.stats = { done: 0, known: 0, again: 0 };
    this.q = this.queue(); this.i = 0;
    // safety: no sleepy brainwaves while driving
    if (Snd.o.beatsOn && Snd.currentBeat() < 8) { Snd.stopBeats(); toast(T("😴 Sleepy beats are off while driving", "😴 Schläfrige Beats sind beim Fahren aus"), 3000); }
    this.startedScape = false; if (S.car.bg !== "none" && !Snd.o.scapeOn) { Snd.startScape(S.car.bg); this.startedScape = true; }
    this.startedMusic = false; if (S.car.music && !Snd.o.musicOn) { Snd.startMusic(); this.startedMusic = true; }
    updateTop();
    this.overlay();
    try { if (navigator.wakeLock) this.lock = await navigator.wakeLock.request("screen"); } catch {}
    this.media(true);
    Snd.sfx("vroom"); buzz(40);
    await this.say(T(`Car mode. ${d0.name}. ${this.q.length} cards. Let's go!`, `Automodus. ${d0.name}. ${this.q.length} Karten. Los geht's!`), T("en-US", "de-DE"));
    this.loop();
  },
  queue() { const list = sessionCards(this.d0); return (list.length >= 5 ? list : Loaders.shuffle(this.v.cards.slice())).slice(0, 40).map((c) => this.v.cards.find((x) => x.f === c.f) || c); },
  stop() {
    if (!this.on) return; this.on = false; this.gen++; Voice.stop(); this.wake();
    try { this.rec && this.rec.abort(); } catch {}
    if (this.startedScape) Snd.stopScape(); if (this.startedMusic) Snd.stopMusic(); updateTop();
    if (this.lock) { this.lock.release().catch(() => {}); this.lock = null; }
    this.media(false);
    const ov = $("#carOv"); if (ov) ov.remove(); document.body.classList.remove("driving");
    S.stats.car += 0; save();
    if (this.stats.done) toast(T(`🏁 ${this.stats.done} cards on the road, ${this.stats.known} known`, `🏁 ${this.stats.done} Karten unterwegs, ${this.stats.known} gewusst`), 3500);
    if (current === "car") go("car");
  },
  media(on) {
    if (!("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession, set = (k, f) => { try { ms.setActionHandler(k, f); } catch {} };
    if (on) {
      if (!this.silent) { this.silent = new window.Audio(silentWavUrl()); this.silent.loop = true; this.silent.volume = 0.05; this.silent.setAttribute("playsinline", ""); }
      this.silent.play().catch(() => {});
      set("play", () => this.act("play")); set("pause", () => this.act("pause")); set("nexttrack", () => this.act("next")); set("previoustrack", () => this.act("repeat"));
      set("seekforward", () => this.act("knew")); set("seekbackward", () => this.act("again"));
    } else {
      if (this.silent) this.silent.pause();
      ["play", "pause", "seekforward", "seekbackward"].forEach((k) => set(k, null));
      set("nexttrack", () => Player.next()); set("previoustrack", () => Player.next(-1));
    }
  },
  meta(title, artist) { try { if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: String(title).slice(0, 120), artist: artist || `🚗 ${this.d0.name}`, album: "Superlearning Alpha", artwork: [{ src: "icons/icon-512.png", sizes: "512x512", type: "image/png" }] }); } catch {} },

  overlay() {
    document.body.classList.add("driving");
    const ov = document.createElement("div"); ov.id = "carOv"; ov.className = "carov";
    ov.innerHTML = `<div class="ctop"><span class="cdeck">${this.d0.emoji} ${esc(this.d0.name)}</span><span class="cmic" id="cMic" title="mic">🎙️</span><span class="codo" id="cOdo">🏁 0</span><button class="cx" id="cX" aria-label="exit">✕</button></div>
      <div class="cmain" id="cMain"><div class="cstate" id="cState"></div><div class="cq" id="cF"></div><div class="copts" id="cOpts"></div><div class="ca" id="cB"></div><div class="cheard" id="cH"></div></div>
      <div class="cprog"><i id="cProg"></i></div>
      <div class="cbtns"><button data-ca="again" class="cbad">👎<small>${T("Again", "Nochmal")}</small></button><button data-ca="repeat">🔁<small>${T("Repeat", "Wiederh.")}</small></button><button data-ca="toggle" id="cPP">⏸<small>${T("Pause", "Pause")}</small></button><button data-ca="next">⏭<small>${T("Next", "Weiter")}</small></button><button data-ca="knew" class="cgood">👍<small>${T("Knew it", "Gewusst")}</small></button></div>`;
    document.body.appendChild(ov);
    $$("[data-ca]", ov).forEach((b) => b.onclick = () => { buzz(15); const a = b.dataset.ca; this.act(a === "toggle" ? (this.paused ? "play" : "pause") : a); });
    $("#cMain", ov).onclick = () => this.act(this.paused ? "play" : "pause");
    $("#cX", ov).onclick = () => this.stop();
  },
  render(c, revealed, verdict) {
    const F = $("#cF"); if (!F) return;
    F.textContent = c ? (c.e ? c.e + " " : "") + c.f : ""; F.classList.toggle("long", !!c && c.f.length > 60);
    $("#cB").innerHTML = c && revealed ? esc(c.b) + listHtml(c) : ""; $("#cB").className = "ca" + (verdict === true ? " right" : verdict === false ? " wrong" : "");
    $("#cOpts").innerHTML = c && this.opts && this.optsFor === c.f ? this.opts.map((o, k) => `<span class="${revealed && o === c.b ? "right" : ""}">${"ABCD"[k]} ${esc(o)}</span>`).join("") : "";
    $("#cOdo").textContent = `🏁 ${this.stats.done} · 👍 ${this.stats.known}`;
    $("#cProg").style.width = Math.min(100, (this.i / Math.max(1, this.q.length)) * 100) + "%";
    $("#cState").textContent = this.paused ? T("⏸ Paused · tap or say “play”", "⏸ Pause · tippen oder „weiter machen“ sagen") : `${T("Round", "Runde")} ${this.round} · ${Math.min(this.i + 1, this.q.length)}/${this.q.length}`;
    const pp = $("#cPP"); if (pp) pp.innerHTML = this.paused ? `▶<small>${T("Play", "Weiter")}</small>` : `⏸<small>${T("Pause", "Pause")}</small>`;
    if (c && !revealed) this.meta(c.f); else if (c) this.meta(c.f, "✅ " + c.b + (listText(c) ? ": " + listText(c) : ""));
  },
  heard(txt) { const h = $("#cH"); if (h) h.textContent = txt ? `🎙️ “${txt}”` : ""; },

  advance(c, how) {
    this.stats.done++; S.stats.car++; this.i++;
    if (how === "again") { grade(this.d0, c, 0); this.stats.again++; this.q.splice(Math.min(this.i + 3, this.q.length), 0, c); Snd.sfx("honk"); }
    else if (how === "knew") { grade(this.d0, c, 2); this.stats.known++; Snd.sfx("good"); }
    addXp(how === "knew" ? 2 : 1);
    if (S.stats.car >= 50) badge("road");
    if (this.stats.done % 10 === 0) { Snd.sfx("level"); Confetti.burst(60); this.milestone = true; }
    save();
  },
  handle(a) {
    const c = this.q[this.i];
    if (a === "pause") { this.paused = true; Snd.duck(true); setTimeout(() => Snd.duck(false), 50); }
    else if (a === "play") this.paused = false;
    else if (a === "next" && c) this.advance(c, "pass");
    else if (a === "knew" && c) this.advance(c, "knew");
    else if (a === "again" && c) this.advance(c, "again");
    else if (a === "prev") this.i = Math.max(0, this.i - 1);
    else if (a === "slower" || a === "faster") { S.rate = Voice.rate = Math.max(0.5, Math.min(1.6, +(S.rate + (a === "faster" ? 0.1 : -0.1)).toFixed(2))); save(); toast(`🗣️ ${T("Speed", "Tempo")} ${S.rate}`); }
    else if (a === "exit") this.stop();
    this.render(this.q[this.i], false);
  },
  async roundEnd() {
    const s = this.stats; this.round++;
    Snd.sfx("win"); Confetti.burst(120);
    await this.say(T(`Round done! ${s.known} of ${s.done} known.`, `Runde geschafft! ${s.known} von ${s.done} gewusst.`), T("en-US", "de-DE"));
    let q = this.queue();
    const k = subjOfDeck(this.d0);
    if (q.filter((c) => { const p = progOf(this.d0)[c.f]; return !p || p.due <= Date.now(); }).length < 5 && S.car.autoMore && k !== "mine") {
      await this.say(T("Fetching 25 new cards.", "Ich hole 25 neue Karten."), T("en-US", "de-DE"));
      try { const r = await BULK.more(k, 25); if (r.added) { this.d0 = r.deck; this.v = view(r.deck); q = this.queue(); const dk = $(".cdeck"); if (dk) dk.textContent = `${r.deck.emoji} ${r.deck.name}`; } } catch {}
    }
    this.q = q; this.i = 0;
  },
  async loop() {
    const UI = T("en-US", "de-DE");
    while (this.on) {
      if (this.action) { const a = this.action; this.action = null; this.handle(a); if (!this.on) break; }
      if (this.paused) { this.render(this.q[this.i], false); await this.nap(600000); continue; }
      if (this.i >= this.q.length) { await this.roundEnd(); continue; }
      if (this.milestone) { this.milestone = false; await this.say(quip("right") + " " + T(`${this.stats.done} cards!`, `${this.stats.done} Karten!`), UI); }
      const gen = this.gen, ok = () => gen === this.gen && this.on, c = this.q[this.i], d = this.v;
      this.heard(""); this.opts = null; this.render(c, false); Snd.sfx("chime");
      await this.nap(350); if (!ok()) continue;
      await this.say(c.f, d.fl); if (!ok()) continue;
      if (S.car.choices && c.c && c.c.length) {
        this.opts = c.ord ? c.ord.slice() : Loaders.shuffle([c.b, ...c.c]); this.optsFor = c.f; this.render(c, false);
        for (let k = 0; k < this.opts.length && ok(); k++) await this.say(`${"ABCD"[k]}: ${this.opts[k]}`, d.bl, { rate: S.rate * 1.05 });
        if (!ok()) continue;
      }
      let verdict = null;
      if (S.car.mode === "answer" && CarSR) {
        Snd.sfx("tick");
        const heard = await this.listen(d.bl, S.car.pause * 1000 + 4000); if (!ok()) continue;
        if (heard) {
          this.heard(heard[0]);
          const letter = this.opts && heard.map((h) => h.trim().toUpperCase().replace(/[^A-D]/g, "")).find((x) => x.length === 1);
          const sim = Math.max(...heard.map((h) => similar(h, c.b)), letter && this.opts[" ABCD".indexOf(letter) - 1] === c.b ? 1 : 0);
          const cmd = parseCmd(heard);
          if (sim >= 0.75) verdict = true;
          else if (cmd && cmd !== "knew" && cmd !== "again") { this.act(cmd); continue; }
          else verdict = false;
        }
      } else {
        const heard = await this.waitOrListen(S.car.pause * 1000); if (!ok()) continue;
        const cmd = parseCmd(heard); if (heard) this.heard(heard[0]);
        if (cmd === "knew" || cmd === "again") verdict = cmd === "knew" ? true : false;
        else if (cmd) { this.act(cmd); continue; }
      }
      this.render(c, true, verdict);
      if (verdict === true) { Snd.sfx("good"); await this.say(quip("right"), UI); }
      else if (verdict === false) { Snd.sfx("bad"); await this.say(T("The answer is:", "Die Antwort ist:"), UI); }
      if (!ok()) continue;
      await this.say(c.b, d.bl, { tail: Car.TAIL }); if (!ok()) continue;
      if (S.car.twice) { await this.nap(600); if (!ok()) continue; await this.say(c.b, d.bl, { rate: S.rate * 0.85, tail: Car.TAIL }); if (!ok()) continue; }
      if (listText(c)) { await this.say(listText(c), UI, { tail: Car.TAIL }); if (!ok()) continue; }
      const after = await this.waitOrListen(verdict === null ? 2600 : 1600); if (!ok()) continue;
      const cmd2 = parseCmd(after);
      if (cmd2 && cmd2 !== "next") { if (after) this.heard(after[0]); this.act(cmd2); continue; }
      this.advance(c, verdict === true ? "knew" : verdict === false ? "again" : "pass");
    }
  }
};

Views.car = (el) => {
  const d = deckById(S.deck) || allDecks()[0], k = subjOfDeck(d), o = S.car;
  const chip = (key, val, label) => `<button class="chip ${o[key] === val ? "on" : ""}" data-ck="${key}" data-cv="${val}">${label}</button>`;
  el.innerHTML = `
  <section class="card carhero">
    <h1>🚗 ${T("Car mode", "Automodus")}</h1>
    <p class="mut">${T("Learn while you drive. Each card is read aloud, the app waits while you think, then says the answer and moves on. No buttons needed.", "Lernen beim Fahren. Jede Karte wird vorgelesen, die App wartet, während du nachdenkst, sagt dann die Antwort und macht weiter. Ohne Tippen.")}</p>
    <button class="nowdeck" id="caPick"><span class="em">${d.emoji}</span><span class="nm"><span class="subjchip">${subjInfo(k)[1]} ${subjName(k)}</span><b>${esc(d.name)}</b><small>${d.cards.length} ${T("cards", "Karten")} · ${dueCount(d)} ${T("due", "fällig")}</small></span><span class="mut">${T("change", "ändern")} ›</span></button>
    <button class="btn pri big wide" id="caGo" style="margin-top:14px;min-height:72px;font-size:22px">🔑 ${T("Start engine", "Motor starten")}</button>
    <p class="mut small center" style="margin:10px 0 0">🛣️ ${T("Eyes on the road: set it up before you drive. Then use your voice or the steering wheel buttons.", "Augen auf die Straße: vor der Fahrt einstellen. Dann Stimme oder Lenkradtasten benutzen.")}</p>
  </section>
  <section class="card">
    <label class="lbl">🎧 ${T("How it works", "So läuft's")}</label>
    <div class="chips">${chip("mode", "listen", "👂 " + T("Listen & think", "Hören & denken"))}${CarSR ? chip("mode", "answer", "🗣️ " + T("Answer out loud", "Laut antworten")) : ""}</div>
    ${CarSR ? "" : `<p class="mut small">${T("Voice recognition isn't available in this browser, so car mode uses listen & think plus the buttons.", "Spracherkennung gibt es in diesem Browser nicht, deshalb nutzt der Automodus Hören & denken plus Tasten.")}</p>`}
    <label class="lbl">⏱️ ${T("Thinking time", "Bedenkzeit")}</label>
    <div class="chips">${[3, 5, 8, 12].map((s) => chip("pause", s, s + " s")).join("")}</div>
    <div class="sw" style="margin-top:8px"><div><b>🎙️ ${T("Voice commands", "Sprachbefehle")}</b><div class="mut small">${T("next · repeat · again · I knew it · pause · play · slower · faster · stop", "weiter · nochmal · falsch · gewusst · pause · weiter machen · langsamer · schneller · beenden")}</div></div>${CarSR ? tog("caCmd", o.cmds) : `<span class="mut small">—</span>`}</div>
    <div class="sw"><b>🔁 ${T("Say each answer twice", "Antwort zweimal sagen")}</b>${tog("caTwice", o.twice)}</div>
    <div class="sw"><b>🔤 ${T("Read the choices of quiz cards", "Antwortmöglichkeiten vorlesen")}</b>${tog("caChoices", o.choices)}</div>
    <div class="sw"><div><b>🌐 ${T("Fetch 25 new cards when a round ends", "Nach jeder Runde 25 neue Karten holen")}</b></div>${tog("caMore", o.autoMore)}</div>
    <div class="sw"><div><b>🎻 ${T("Baroque music 60 BPM", "Barockmusik 60 BPM")}</b><div class="mut small">${T("Slow largo under the voice, the classic superlearning tempo", "Langsames Largo unter der Stimme, das klassische Superlearning-Tempo")}</div></div>${tog("caMusic", o.music)}</div>
    <label class="lbl">🌊 ${T("Background", "Hintergrund")}</label>
    <div class="chips">${[["none", "🔇"], ["brown", "🟤"], ["ocean", "🌊"], ["rain", "🌧️"], ["forest", "🌲"]].map(([kk, e]) => chip("bg", kk, `${e} ${LT(SCAPES[kk])}`)).join("")}</div>
    <label class="lbl">🗣️ ${T("Voice speed", "Sprechtempo")} <b id="caRateV">${S.rate}</b></label><input type="range" id="caRate" min="0.6" max="1.4" step="0.05" value="${S.rate}">
    <div class="row" style="margin-top:6px"><button class="btn sm" id="caTest">🔊 ${T("Test voice", "Stimme testen")}</button></div>
  </section>
  <section class="card"><h3>🕹️ ${T("Steering wheel & headphones", "Lenkrad & Kopfhörer")}</h3>
    <div class="mut small">⏭ ${T("next track = next card", "nächster Titel = nächste Karte")} · ⏮ ${T("previous = repeat", "vorheriger = wiederholen")} · ⏯ ${T("play/pause", "Play/Pause")} · ⏩ ${T("seek forward = knew it", "vorspulen = gewusst")} · ⏪ ${T("seek back = again", "zurückspulen = nochmal")}</div>
    <div class="mut small" style="margin-top:6px">🏆 ${S.stats.car} ${T("cards learned on the road so far", "Karten bisher unterwegs gelernt")}</div></section>`;
  $("#caPick").onclick = () => openSubjectPicker(() => go("car"));
  $$("[data-ck]", el).forEach((b) => b.onclick = () => { const key = b.dataset.ck, v = b.dataset.cv; o[key] = isNaN(+v) ? v : +v; save(); go("car"); });
  const t = (id, key) => { const b = $(id, el); if (b) b.onclick = () => { o[key] = !o[key]; save(); go("car"); }; };
  t("#caCmd", "cmds"); t("#caTwice", "twice"); t("#caChoices", "choices"); t("#caMore", "autoMore"); t("#caMusic", "music");
  $("#caRate").oninput = (e) => { S.rate = Voice.rate = +e.target.value; $("#caRateV").textContent = e.target.value; save(); };
  $("#caTest").onclick = async () => { Snd.unlock(); const v = view(d), c = v.cards[0]; await Voice.say(c.f, v.fl, { force: true }); await Voice.say(c.b, v.bl, { force: true }); };
  $("#caGo").onclick = () => Car.start();
  cleanup = () => { if (Car.on) Car.stop(); };
};
