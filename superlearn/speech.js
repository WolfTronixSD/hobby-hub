// Text to speech with a selectable voice per language, plus silly voice presets.
const Voice = {
  voices: [], pick: {}, rate: 0.95, pitch: 1, fun: "normal", on: true,
  FUN: {
    normal: { emoji: "🙂", en: "Normal", de: "Normal", rate: 1, pitch: 1 },
    chipmunk: { emoji: "🐿️", en: "Chipmunk", de: "Streifenhörnchen", rate: 1.25, pitch: 2 },
    giant: { emoji: "🧌", en: "Sleepy giant", de: "Müder Riese", rate: 0.75, pitch: 0.1 },
    robot: { emoji: "🤖", en: "Robot", de: "Roboter", rate: 0.9, pitch: 0.5 },
    hyper: { emoji: "☕", en: "Five espressos", de: "Fünf Espressi", rate: 1.7, pitch: 1.3 },
    whisper: { emoji: "🌙", en: "Slow & calm", de: "Langsam & ruhig", rate: 0.7, pitch: 0.9 }
  },
  init(onChange) {
    if (!window.speechSynthesis) return;
    const load = () => { this.voices = speechSynthesis.getVoices().slice().sort((a, b) => a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name)); onChange && onChange(); };
    load(); speechSynthesis.onvoiceschanged = load;
    setTimeout(load, 700); setTimeout(load, 2500);
  },
  base(lang) { return (lang || "en").slice(0, 2).toLowerCase(); },
  forLang(lang) { const b = this.base(lang); return this.voices.filter((v) => this.base(v.lang) === b); },
  score(v) { const n = v.name.toLowerCase(); return (/premium|enhanced|natural|neural|siri/.test(n) ? 3 : 0) + (/google/.test(n) ? 2 : 0) + (v.localService ? 1 : 0) - (/compact|eloquence|novelty|bells|bubbles|cellos|organ|zarvox|trinoids|whisper|bad news|good news|jester|superstar|wobble|boing|bahh|albert|fred|junior|ralph|kathy|grandma|grandpa|rocko|shelley|sandy|flo|eddy|reed/.test(n) ? 4 : 0);
  },
  voiceFor(lang) {
    const b = this.base(lang), want = this.pick[b];
    const list = this.forLang(lang); if (!list.length) return null;
    const chosen = list.find((v) => v.voiceURI === want); if (chosen) return chosen;
    const exact = list.filter((v) => v.lang.replace("_", "-") === lang), pool = exact.length ? exact : list;
    return pool.slice().sort((x, y) => this.score(y) - this.score(x))[0];
  },
  stop() { try { speechSynthesis.cancel(); } catch {} this.busy = false; },
  // returns a promise that resolves when done (with a timeout, iOS sometimes never fires onend)
  say(text, lang = "en-US", opts = {}) {
    return new Promise((done) => {
      if (!this.on && !opts.force || !window.speechSynthesis || !text) return done();
      const clean = String(text).replace(/[|_*#<>]/g, " ").replace(/\s+/g, " ").trim(); if (!clean) return done();
      const u = new SpeechSynthesisUtterance(clean), v = this.voiceFor(lang), f = this.FUN[opts.fun || this.fun] || this.FUN.normal;
      if (v) u.voice = v; u.lang = v ? v.lang : lang;
      u.rate = Math.max(0.3, Math.min(2.5, (opts.rate || this.rate) * f.rate)); u.pitch = Math.max(0, Math.min(2, (opts.pitch || this.pitch) * f.pitch));
      let finished = false; const end = () => { if (finished) return; finished = true; clearTimeout(to); if (window.Snd) Snd.duck(false); done(); };
      const to = setTimeout(end, 2500 + clean.length * 120 / u.rate);
      u.onend = end; u.onerror = end;
      if (window.Snd) Snd.duck(true);
      if (!opts.queue) speechSynthesis.cancel();
      speechSynthesis.speak(u);
    });
  }
};
