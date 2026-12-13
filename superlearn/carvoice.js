// Superlearning Alpha v1.6.1 (hotfix v1.6.2): car voice routing for CarPlay and Bluetooth.
// On iPhone the built-in speech voice (speechSynthesis) plays on its own audio route, which often stays on the phone
// speaker in CarPlay, while normal media audio goes to the car. So in the car we offer three outputs:
//  online  – the text is turned into an MP3 by an online voice and played through the media player (goes to CarPlay)
//  carplay – the device voice, but all other web audio is paused while it speaks so iOS can hand it the car route
//  device  – the device voice as before
const IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
// v1.6.2: the online voice was silent for some iPhones, so the device voice is the default again; online and CarPlay fix are opt-in
if (!S.car.outV2) { S.car.outV2 = 1; S.car.out = "device"; try { save(); } catch {} }
S.car.out = S.car.out || "device";
const CAR_OUT = {
  online: { emoji: "☁️", en: "Online voice (try for CarPlay)", de: "Online-Stimme (für CarPlay testen)" },
  carplay: { emoji: "🚘", en: "Device voice, CarPlay fix", de: "Gerätestimme, CarPlay-Trick" },
  device: { emoji: "📱", en: "Device voice", de: "Gerätestimme" }
};
const CarVoice = {
  fails: 0, el: null, cur: null,
  player() { if (!this.el) { this.el = new window.Audio(); this.el.setAttribute("playsinline", ""); this.el.preload = "auto"; } return this.el; },
  // split into pieces the online voice accepts (about 180 characters), at sentence or comma breaks
  chunks(text) {
    const out = []; let rest = String(text).replace(/\s+/g, " ").trim();
    while (rest.length > 180) { let cut = Math.max(rest.lastIndexOf(". ", 180), rest.lastIndexOf("? ", 180), rest.lastIndexOf("! ", 180)); if (cut < 60) cut = rest.lastIndexOf(", ", 180); if (cut < 60) cut = rest.lastIndexOf(" ", 180); if (cut < 1) cut = 180; out.push(rest.slice(0, cut + 1).trim()); rest = rest.slice(cut + 1).trim(); }
    if (rest) out.push(rest); return out;
  },
  url(text, lang) { return `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(Voice.base(lang))}&q=${encodeURIComponent(text)}`; },
  playUrl(url, rate, maxMs = 20000) {
    return new Promise((ok, no) => {
      const a = this.player(); let done = false, started = false;
      const fin = (err) => { if (done) return; done = true; clearTimeout(t0); clearTimeout(t1); a.onended = a.onerror = a.onplaying = null; err ? no(err) : ok(); };
      const t0 = setTimeout(() => { if (!started) fin(new Error("timeout")); }, 4000);
      let t1 = null; a.onplaying = () => { if (started) return; started = true; t1 = setTimeout(() => fin(new Error("stuck")), 4000 + maxMs); };
      a.onended = () => fin(); a.onerror = () => fin(new Error("load"));
      a.loop = false; a.src = url; a.volume = 1; a.playbackRate = rate; try { a.preservesPitch = true; a.webkitPreservesPitch = true; } catch {}
      this.cur = fin; a.play().catch((e) => fin(e));
    });
  },
  stop() { const a = this.el; if (a) { try { a.pause(); } catch {} } if (this.cur) { const f = this.cur; this.cur = null; f(); } },
  async online(text, lang, opts) {
    const rate = Math.max(0.6, Math.min(1.6, (opts.rate || Voice.rate || 1) / 0.95)), gen = Car.gen;
    if (Car.silent) Car.silent.pause(); // iOS plays one media element at a time
    Snd.duck(true);
    try { for (const part of this.chunks(text)) { if (gen !== Car.gen || !Car.on) break; await this.playUrl(this.url(part, lang), rate, part.length * 110 / rate); } this.fails = 0; }
    catch (e) {
      this.fails++; if (this.fails >= 2 && S.car.out === "online") { S.car.out = "device"; save(); toast(T("☁️ Online voice not reachable, using the device voice", "☁️ Online-Stimme nicht erreichbar, nutze die Gerätestimme"), 3500); }
      try { this.el && this.el.pause(); } catch {}
      Snd.duck(false); if (Car.silent && Car.on) Car.silent.play().catch(() => {});
      return Voice.say(text, lang, Object.assign({ force: true, fun: "normal" }, opts)).then(() => opts.tail ? Car.nap(opts.tail) : null);
    }
    if (opts.tail) await Car.nap(opts.tail);
    Snd.duck(false);
    if (Car.silent && Car.on) Car.silent.play().catch(() => {}); // keep the steering wheel buttons connected
  },
  async carplay(text, lang, opts) {
    const ctx = Snd.ctx, had = ctx && ctx.state === "running", quick = (pr) => Promise.race([pr, new Promise((r) => setTimeout(r, 400))]).catch(() => {});
    try { if (Car.silent) Car.silent.pause(); if (had) await quick(ctx.suspend()); } catch {}
    try { await Voice.say(text, lang, Object.assign({ force: true, fun: "normal" }, opts)); if (opts.tail) await Car.nap(opts.tail); }
    finally { try { if (had) await quick(ctx.resume()); if (Car.silent && Car.on) Car.silent.play().catch(() => {}); } catch {} }
  },
  say(text, lang, opts = {}) {
    if (!text) return Promise.resolve();
    const out = S.car.out;
    if (out === "online" && navigator.onLine !== false) return this.online(text, lang, opts);
    if (out === "carplay" || out === "online") return this.carplay(text, lang, opts);
    return Voice.say(text, lang, Object.assign({ force: true, fun: "normal" }, opts)).then(() => opts.tail ? Car.nap(opts.tail) : null);
  }
};
window.CarVoice = CarVoice;
Car.say = function (text, lang, opts = {}) { if (!this.on) return Promise.resolve(); return CarVoice.say(text, lang, opts); };
// stopping speech (a button press or voice command) also stops the online voice
const _voiceStop = Voice.stop.bind(Voice);
Voice.stop = function () { _voiceStop(); CarVoice.stop(); };
// iOS only lets a media element play by itself after it was started once by a tap: unlock it on the start tap
CarVoice.unlock = function () { try { if (window.speechSynthesis && !this.ttsOk) { this.ttsOk = 1; const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } } catch {} if (S.car.out !== "online") return; const a = this.player(); if (a.dataset.ok) return; a.dataset.ok = 1; a.src = silentWavUrl(); a.play().then(() => a.pause()).catch(() => { delete a.dataset.ok; }); };
const _carStartCV = Car.start;
Car.start = function () { CarVoice.unlock(); return _carStartCV.call(this); };
// leaving car mode releases the player
const _carStopCV = Car.stop;
Car.stop = function () { CarVoice.stop(); return _carStopCV.call(this); };

// setup screen: choose the voice output, and the test button uses it
const _carViewCV = Views.car;
Views.car = (el) => {
  _carViewCV(el);
  const test = $("#caTest", el); if (!test) return;
  test.closest(".row").insertAdjacentHTML("beforebegin", `<label class="lbl">🔊 ${T("Voice output", "Sprachausgabe")}</label>
    <div class="chips">${Object.entries(CAR_OUT).map(([k, o]) => `<button class="chip ${S.car.out === k ? "on" : ""}" data-cout="${k}">${o.emoji} ${LT(o)}</button>`).join("")}</div>
    <p class="mut small">${S.car.out === "online" ? T("Plays the voice like music, so it comes through CarPlay and Bluetooth. Needs internet; the card text is sent to Google's speech service.", "Spielt die Stimme wie Musik ab, so kommt sie über CarPlay und Bluetooth. Braucht Internet; der Kartentext geht an Googles Sprachdienst.")
      : S.car.out === "carplay" ? T("Pauses all other sounds while the device voice speaks, so iPhone can send it to the car. Works offline.", "Pausiert alle anderen Klänge, während die Gerätestimme spricht, damit das iPhone sie ans Auto schickt. Geht offline.")
      : T("The built-in voice. On iPhone it may only play on the phone speaker in CarPlay.", "Die eingebaute Stimme. Auf dem iPhone kommt sie in CarPlay evtl. nur aus dem Handy-Lautsprecher.")}</p>`);
  $$("[data-cout]", el).forEach((b) => b.onclick = () => { S.car.out = b.dataset.cout; CarVoice.fails = 0; save(); go("car"); });
  test.onclick = async () => {
    Snd.unlock(); CarVoice.unlock(); const d = deckById(S.deck) || allDecks()[0], v = view(d), c = v.cards[0];
    const was = Car.on; Car.on = true; // let the test use the same path as the drive
    try { await CarVoice.say(c.f, v.fl, {}); await CarVoice.say(c.b, v.bl, {}); } finally { Car.on = was; if (!was && Car.silent) Car.silent.pause(); }
  };
};
