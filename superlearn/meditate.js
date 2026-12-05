// Superlearning Alpha deep meditation: realistic in-browser meditation sounds (singing bowls, gong, chimes,
// wood block, heartbeat, frame drum, drones, a breath-paced tone) and voice-guided sessions built on
// published breathing and rest research. Everything is synthesised live, nothing is downloaded.
S.med = Object.assign({ pulse: "bowl", bpm: "sync", drone: "none", breathTone: true, vol: 70, voice: true, match: true, beats: false, bell: 0, pat: "resonance", mins: {} }, S.med || {});
S.stats.medMin = S.stats.medMin || 0;
Object.assign(BADGES, { zen: ["🪷", "First guided meditation", "Erste geführte Meditation"], monk: ["🧘‍♂️", "60 minutes of meditation", "60 Minuten Meditation"] });

const MED_PULSES = {
  none: { emoji: "🔇", en: "None", de: "Keiner", bpm: "sync" },
  bowl: { emoji: "🥣", en: "Singing bowl", de: "Klangschale", bpm: "sync" },
  gong: { emoji: "🪘", en: "Temple gong", de: "Tempelgong", bpm: "sync" },
  chime: { emoji: "🎐", en: "Wind chimes", de: "Windspiel", bpm: "sync" },
  tingsha: { emoji: "🔔", en: "Tingsha bells", de: "Tingsha-Zimbeln", bpm: 6 },
  wood: { emoji: "🪵", en: "Wood block", de: "Holzblock", bpm: 60 },
  heart: { emoji: "💓", en: "Resting heartbeat", de: "Ruhiger Herzschlag", bpm: 60 },
  drum: { emoji: "🥁", en: "Frame drum", de: "Rahmentrommel", bpm: 60 },
  drop: { emoji: "💧", en: "Water drops", de: "Wassertropfen", bpm: 30 },
  clock: { emoji: "🕰️", en: "Old clock", de: "Alte Uhr", bpm: 60 }
};
const MED_DRONES = {
  none: { emoji: "🔇", en: "None", de: "Keiner" },
  tanpura: { emoji: "🪕", en: "Tanpura", de: "Tanpura" },
  om: { emoji: "🕉️", en: "Om choir", de: "Om-Chor" },
  crystal: { emoji: "🔮", en: "Crystal bowls", de: "Kristallschalen" },
  shruti: { emoji: "🪗", en: "Shruti box", de: "Shruti-Box" },
  earth: { emoji: "🌍", en: "Deep earth", de: "Tiefe Erde" }
};
const MED_PATTERNS = {
  resonance: { en: "Resonance 5.5 · 5.5", de: "Resonanz 5,5 · 5,5", seq: [["in", 5.5], ["out", 5.5]] },
  sigh: { en: "Cyclic sighing", de: "Zyklisches Seufzen", seq: [["in", 2.5], ["in2", 1.2], ["out", 6.3]] },
  long: { en: "Long exhale 4 · 8", de: "Langes Ausatmen 4 · 8", seq: [["in", 4], ["out", 8]] },
  box: { en: "Box 4-4-4-4", de: "Box 4-4-4-4", seq: [["in", 4], ["hold", 4], ["out", 4], ["hold", 4]] },
  none: { en: "Natural breath", de: "Natürlicher Atem", seq: [] }
};
const PH_WORD = { in: ["Breathe in", "Einatmen"], in2: ["Top up", "Nachatmen"], hold: ["Hold", "Halten"], out: ["Breathe out", "Ausatmen"] };

/* ---------- sound engine ---------- */
const MedSnd = {
  input: null, dry: null, bus: null, pulseT: null, droneN: null, bt: null, cfg: null,
  init() {
    const ctx = Snd.unlock();
    if (this.bus) return ctx;
    this.bus = ctx.createGain(); this.bus.connect(Snd.master);
    this.input = ctx.createGain(); this.dry = ctx.createGain();
    const rev = ctx.createConvolver(); rev.buffer = this.ir(ctx, 6); const wet = ctx.createGain(); wet.gain.value = 0.6;
    this.input.connect(this.bus); this.input.connect(rev).connect(wet).connect(this.bus);
    this.dry.connect(this.bus); const dw = ctx.createGain(); dw.gain.value = 0.18; this.dry.connect(dw).connect(rev);
    this.setVol();
    return ctx;
  },
  setVol() { if (this.bus) Snd.ramp(this.bus.gain, (S.med.vol / 100) * 0.9 * (Snd.o.duck && Snd.ducked ? 0.6 : 1), 0.3); },
  // a dark stone-hall impulse response: decaying stereo noise that loses its highs as it fades
  ir(ctx, secs) {
    const sr = ctx.sampleRate, len = Math.floor(sr * secs), b = ctx.createBuffer(2, len, sr), pre = Math.floor(sr * 0.025);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c); let y = 0;
      for (let i = pre; i < len; i++) { const t = (i - pre) / sr, k = Math.max(0.04, 1 - 0.96 * t / secs); y += k * ((Math.random() * 2 - 1) - y); d[i] = y * Math.exp(-6.9 * t / secs) * 0.5; }
    }
    return b;
  },
  out(pan = 0, dry) { const ctx = Snd.ctx, dst = dry ? this.dry : this.input; if (!ctx.createStereoPanner) return dst; const p = ctx.createStereoPanner(); p.pan.value = pan; p.connect(dst); return p; },
  // one decaying sine partial; atk can be long for the slow bloom of a gong
  part(out, f, t, vol, dec, atk = 0.004, f2) {
    const ctx = Snd.ctx, o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + Math.min(dec, 0.25));
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + atk); g.gain.exponentialRampToValueAtTime(0.0001, t + atk + dec);
    o.connect(g).connect(out); o.start(t); o.stop(t + atk + dec + 0.05);
  },
  // Tibetan bowl: measured inharmonic modes, each split into two close frequencies that beat (the "wah-wah")
  bowl(t, f = 196, vol = 0.22, pan = R(-0.3, 0.3)) {
    const out = this.out(pan);
    [[1, 1, 24], [2.77, 0.5, 13], [5.15, 0.3, 7], [8.1, 0.16, 4], [11.6, 0.08, 2.4]].forEach(([r, a, d], i) => {
      const beat = (0.6 + i * 0.9) * R(0.7, 1.3);
      this.part(out, f * r, t, vol * a * 0.55, d); this.part(out, f * r + beat, t, vol * a * 0.45, d * 0.9);
    });
    Snd.burst(out, { t, f: "lowpass", fr: 1400, dur: 0.07, vol: vol * 0.35, atk: 0.002 });
  },
  gong(t, vol = 0.22) {
    const out = this.out(R(-0.15, 0.15)), f = 68;
    [1, 1.47, 2.09, 2.56, 3.11, 3.76, 4.32, 5.07, 6.2, 7.43, 8.9, 10.3, 12.1].forEach((r, i) => this.part(out, f * r * R(0.995, 1.005), t, vol * 0.5 / (1 + i * 0.45), 16 - i * 0.9, 0.01 + i * 0.12));
    Snd.burst(out, { t, f: "lowpass", fr: 180, dur: 0.4, vol: vol * 0.9, atk: 0.005 });
  },
  // koshi-style chimes: free bar modes 1, 2.76, 5.40, 8.93 on a pentatonic scale, one to three tubes per gust
  chime(t, vol = 0.07) {
    const notes = [523.3, 587.3, 659.3, 784, 880, 1046.5], n = 1 + Math.floor(Math.random() * 3);
    for (let k = 0; k < n; k++) { const f = notes[Math.floor(Math.random() * notes.length)], tt = t + k * R(0.15, 0.6), out = this.out(R(-0.7, 0.7));
      [[1, 1, 5], [2.76, 0.35, 2.4], [5.4, 0.15, 1.2], [8.93, 0.06, 0.6]].forEach(([r, a, d]) => this.part(out, f * r, tt, vol * a, d, 0.002)); }
  },
  tingsha(t, vol = 0.06) { [[-0.4, 2350], [0.4, 2378]].forEach(([p, f]) => { const out = this.out(p); [[1, 1, 5], [1.59, 0.4, 3], [2.41, 0.2, 1.6]].forEach(([r, a, d]) => this.part(out, f * r, t, vol * a, d, 0.002)); }); },
  wood(t, n, vol = 0.32) { const out = this.out(0, true), f = n % 2 ? 410 : 430; this.part(out, f, t, vol, 0.16, 0.002, f * 0.9); this.part(out, f * 2.7, t, vol * 0.2, 0.05, 0.002); Snd.burst(out, { t, f: "bandpass", fr: 2400, q: 2, dur: 0.025, vol: vol * 0.4, atk: 0.001 }); },
  heart(t, vol = 0.55) { const out = this.out(0, true); this.part(out, 72, t, vol, 0.17, 0.008, 42); Snd.burst(out, { t, fr: 110, dur: 0.12, vol: vol * 0.3 }); this.part(out, 82, t + 0.29, vol * 0.6, 0.14, 0.008, 50); },
  drum(t, n, vol = 0.45) { const out = this.out(0, true), acc = n % 4 === 0 ? 1 : 0.75; this.part(out, 96, t, vol * acc, 0.7, 0.003, 60); Snd.burst(out, { t, f: "bandpass", fr: 170, q: 1, dur: 0.3, vol: vol * 0.25 * acc }); Snd.burst(out, { t, f: "highpass", fr: 1800, dur: 0.04, vol: vol * 0.04 }); },
  drop(t, vol = 0.14) { const out = this.out(R(-0.6, 0.6)), f = R(650, 1200); this.part(out, f, t, vol, 0.12, 0.002, f * 2.1); },
  clock(t, n, vol = 0.16) { const out = this.out(n % 2 ? 0.25 : -0.25, true); Snd.burst(out, { t, f: "bandpass", fr: n % 2 ? 2300 : 3100, q: 7, dur: 0.03, vol, atk: 0.001 }); this.part(out, n % 2 ? 820 : 960, t, vol * 0.2, 0.04, 0.001); },
  hit(kind, t, n = 0) {
    this.init(); t = t || Snd.now() + 0.03;
    if (kind === "bowl") this.bowl(t, [196, 174.6, 220][n % 3 === 2 ? 1 : 0]);
    else if (kind === "gong") this.gong(t); else if (kind === "chime") this.chime(t); else if (kind === "tingsha") this.tingsha(t);
    else if (kind === "wood") this.wood(t, n); else if (kind === "heart") this.heart(t); else if (kind === "drum") this.drum(t, n);
    else if (kind === "drop") this.drop(t); else if (kind === "clock") this.clock(t, n);
  },
  // steady pulse; "sync" means: struck by the breath pacer at the start of each breath (or every 10 s without one)
  startPulse(cfg) {
    this.stopPulse(); this.init(); const kind = cfg.pulse; if (kind === "none") return;
    const per = cfg.bpm === "sync" ? (cfg.paced ? 0 : 10) : 60 / cfg.bpm; if (!per) return;
    const p = { next: Snd.now() + 0.3, n: 0 };
    p.timer = setInterval(() => { while (p.next < Snd.now() + 0.4) { this.hit(kind, p.next, p.n++); p.next += per; } }, 120);
    this.pulseT = p;
  },
  stopPulse() { if (this.pulseT) clearInterval(this.pulseT.timer); this.pulseT = null; },
  startDrone(kind) {
    this.stopDrone(); const ctx = this.init(); if (!kind || kind === "none") return;
    const n = { nodes: [], kind }, keep = (x) => (n.nodes.push(x), x);
    const fade = keep(ctx.createGain()); fade.gain.setValueAtTime(0.0001, Snd.now()); fade.gain.exponentialRampToValueAtTime(1, Snd.now() + 4); fade.connect(this.input); n.fade = fade;
    const osc = (f, type = "sine", vol = 0.03, dst = fade) => { const o = keep(ctx.createOscillator()), g = keep(ctx.createGain()); o.type = type; o.frequency.value = f; g.gain.value = vol; o.connect(g).connect(dst); o.start(); return { o, g }; };
    const lfo = (hz, depth, param) => { const o = keep(ctx.createOscillator()), g = keep(ctx.createGain()); o.frequency.value = hz; g.gain.value = depth; o.connect(g).connect(param); o.start(); };
    if (kind === "tanpura") { // four plucked strings Pa Sa Sa Sa with the jawari bridge shimmer (a sweeping resonant filter)
      const f = 130.8, seq = [f * 0.75, f, f, f / 2]; let next = Snd.now() + 0.2, i = 0;
      const pluck = (fr, t) => { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), bp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
        o.type = o2.type = "sawtooth"; o.frequency.value = fr; o2.frequency.value = fr + 0.35; bp.type = "bandpass"; bp.Q.value = 9; bp.frequency.setValueAtTime(fr * 3, t); bp.frequency.exponentialRampToValueAtTime(fr * 14, t + 1.8); bp.frequency.exponentialRampToValueAtTime(fr * 4, t + 4.2);
        lp.type = "lowpass"; lp.frequency.value = fr * 4; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 5);
        [o, o2].forEach((x) => { x.connect(bp); x.connect(lp); x.start(t); x.stop(t + 5.1); }); const bg = ctx.createGain(); bg.gain.value = 1.6; bp.connect(bg).connect(g); lp.connect(g); g.connect(fade); };
      n.timer = setInterval(() => { while (next < Snd.now() + 0.5) { pluck(seq[i % 4], next); next += i % 4 === 3 ? 1.6 : 1.15; i++; } }, 150);
    } else if (kind === "om") { // a soft choir on "oo-mm": detuned saws through moving vowel formants
      const src = keep(ctx.createGain()); [110, 110.6, 109.4, 165].forEach((f, i) => { const v = osc(f, "sawtooth", i === 3 ? 0.012 : 0.02, src); lfo(R(4.5, 5.5), f * 0.004, v.o.frequency); });
      osc(55, "sine", 0.05);
      [[420, 6, 1], [820, 8, 0.45], [2600, 10, 0.08]].forEach(([fr, q, a]) => { const bp = keep(ctx.createBiquadFilter()), g = keep(ctx.createGain()); bp.type = "bandpass"; bp.frequency.value = fr; bp.Q.value = q; g.gain.value = a * 2.4; src.connect(bp).connect(g).connect(fade); lfo(0.05, fr * 0.18, bp.frequency); });
      const sw = keep(ctx.createGain()); sw.gain.value = 0.85; fade.disconnect(); fade.connect(sw).connect(this.input); lfo(0.08, 0.15, sw.gain);
    } else if (kind === "crystal") { // pure quartz bowls: C, G, C with slow beating and swells
      [[261.6, 0.035], [392, 0.022], [523.3, 0.012]].forEach(([f, v], i) => { const g = keep(ctx.createGain()); g.gain.value = 0.7; g.connect(fade); osc(f, "sine", v, g); osc(f + 0.4 + i * 0.3, "sine", v * 0.8, g); lfo(0.06 + i * 0.03, 0.3, g.gain); });
    } else if (kind === "shruti") { // reed box: Sa and Pa with breathing bellows
      const lp = keep(ctx.createBiquadFilter()); lp.type = "lowpass"; lp.frequency.value = 900; lp.Q.value = 1.2; const g = keep(ctx.createGain()); g.gain.value = 0.75; lp.connect(g).connect(fade);
      [[130.8, "sawtooth", 0.02], [131.1, "square", 0.008], [196, "sawtooth", 0.014], [261.6, "sawtooth", 0.006]].forEach(([f, ty, v]) => osc(f, ty, v, lp)); lfo(0.11, 0.22, g.gain); lfo(0.11, 250, lp.frequency);
    } else if (kind === "earth") {
      osc(55, "sine", 0.06); osc(82.4, "sine", 0.03); osc(55.3, "triangle", 0.02); Snd.bed(fade, keep, { n: "brown", fr: 140, v: 0.12, lr: 0.04, ld: 0.06, fl: 60 });
    }
    this.droneN = n;
  },
  stopDrone() {
    const n = this.droneN; this.droneN = null; if (!n) return; clearInterval(n.timer);
    const t = Snd.now(); n.fade.gain.cancelScheduledValues(t); n.fade.gain.setValueAtTime(Math.max(0.0001, n.fade.gain.value), t); n.fade.gain.exponentialRampToValueAtTime(0.0001, t + 2.5);
    setTimeout(() => n.nodes.forEach((x) => { try { x.stop && x.stop(); x.disconnect(); } catch {} }), 2800);
  },
  // breath tone: a warm fifth that rises and swells while you inhale and sinks while you exhale, plus a soft "air" noise
  breathOn() {
    if (this.bt) return; const ctx = this.init(), b = { nodes: [] }, keep = (x) => (b.nodes.push(x), x);
    b.g = keep(ctx.createGain()); b.g.gain.value = 0.0001; b.lp = keep(ctx.createBiquadFilter()); b.lp.type = "lowpass"; b.lp.frequency.value = 500; b.lp.connect(b.g).connect(this.input);
    b.oscs = [[1, "sine", 0.5], [1.5, "sine", 0.3], [2, "triangle", 0.12], [1.003, "sine", 0.3]].map(([m, ty, v]) => { const o = keep(ctx.createOscillator()), g = keep(ctx.createGain()); o.type = ty; o.frequency.value = 147 * m; o.m = m; g.gain.value = v * 0.12; o.connect(g).connect(b.lp); o.start(); return o; });
    const ns = keep(ctx.createBufferSource()); ns.buffer = Snd.noise("pink"); ns.loop = true; const bp = keep(ctx.createBiquadFilter()); bp.type = "bandpass"; bp.frequency.value = 900; bp.Q.value = 0.6; const ng = keep(ctx.createGain()); ng.gain.value = 0.25;
    ns.connect(bp).connect(ng).connect(b.g); ns.start(); b.bp = bp; this.bt = b;
  },
  breath(ph, secs) {
    const b = this.bt; if (!b) return; const t = Snd.now(), lin = (p, v) => { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + secs); };
    const up = ph === "in" || ph === "in2", top = ph === "in2" ? 1.12 : 1;
    if (ph === "hold") return;
    lin(b.g.gain, up ? 0.5 * top : 0.0001); lin(b.lp.frequency, up ? 1400 * top : 380); lin(b.bp.frequency, up ? 1500 : 700);
    b.oscs.forEach((o) => lin(o.frequency, (up ? 196 * top : 147) * o.m));
  },
  breathOff() { const b = this.bt; this.bt = null; if (!b) return; const t = Snd.now(); b.g.gain.cancelScheduledValues(t); b.g.gain.setValueAtTime(b.g.gain.value, t); b.g.gain.linearRampToValueAtTime(0.0001, t + 1.5); setTimeout(() => b.nodes.forEach((x) => { try { x.stop && x.stop(); x.disconnect(); } catch {} }), 1800); },
  active() { return !!(this.pulseT || this.droneN || this.bt || Med.bath); },
  stopAll() { this.stopPulse(); this.stopDrone(); this.breathOff(); }
};
window.MedSnd = MedSnd;
const _applyVol = Snd.applyVolumes.bind(Snd);
Snd.applyVolumes = function (i) { _applyVol(i); MedSnd.setVol(); };

/* ---------- guided sessions ---------- */
const SCAN_PARTS = [["the soles of your feet and your toes", "deine Fußsohlen und deine Zehen"], ["your ankles and calves", "deine Knöchel und Waden"], ["your knees and thighs", "deine Knie und Oberschenkel"], ["your hips and pelvis", "dein Becken und deine Hüften"], ["your belly, rising and falling with each breath", "deinen Bauch, wie er sich mit jedem Atemzug hebt und senkt"], ["your lower back", "deinen unteren Rücken"], ["your upper back and shoulder blades", "deinen oberen Rücken und die Schulterblätter"], ["your chest and your heartbeat", "deinen Brustkorb und deinen Herzschlag"], ["your shoulders. Let them sink a little", "deine Schultern. Lass sie ein wenig sinken"], ["your arms, all the way to your fingertips", "deine Arme, bis in die Fingerspitzen"], ["your neck and throat", "deinen Nacken und deinen Hals"], ["your jaw. Let your teeth part slightly", "deinen Kiefer. Lass die Zähne sich leicht lösen"], ["your face, your cheeks and your eyes", "dein Gesicht, deine Wangen und deine Augen"], ["your forehead and the top of your head", "deine Stirn und deinen Scheitel"]];
const SCAN_LEAD = [["Bring your attention to", "Richte deine Aufmerksamkeit auf"], ["Now move on to", "Wandere weiter zu"], ["Gently notice", "Spüre sanft"]];
const NIDRA_PARTS = [["right hand", "rechte Hand"], ["right arm", "rechter Arm"], ["right shoulder", "rechte Schulter"], ["right side of the body", "rechte Körperseite"], ["right leg", "rechtes Bein"], ["right foot", "rechter Fuß"], ["left hand", "linke Hand"], ["left arm", "linker Arm"], ["left shoulder", "linke Schulter"], ["left side of the body", "linke Körperseite"], ["left leg", "linkes Bein"], ["left foot", "linker Fuß"], ["the whole back of the body", "die ganze Rückseite des Körpers"], ["the whole front of the body", "die ganze Vorderseite des Körpers"], ["the whole body, all at once", "der ganze Körper, alles zugleich"]];
const m_say = (en, de) => ({ t: "say", en, de }), m_wait = (s) => ({ t: "wait", s }), m_quiet = (s, bell) => ({ t: "quiet", s, bell }), m_breathe = (p, n, cue = 0) => ({ t: "breathe", p, n: Math.max(1, Math.round(n)), cue }), m_strike = (k = "bowl") => ({ t: "hit", k });
const cyc = (p) => MED_PATTERNS[p].seq.reduce((s, x) => s + x[1], 0);
const SESSIONS = {
  resonance: { emoji: "🌊", en: "Resonance breathing", de: "Resonanzatmung", mins: [5, 10, 15], tag: ["About 6 breaths a minute, the pace that most strengthens heart rate variability", "Etwa 6 Atemzüge pro Minute, das Tempo, das die Herzratenvariabilität am stärksten anregt"],
    sound: { pulse: "bowl", bpm: "sync", drone: "none", scape: "ocean", breathTone: true },
    steps: (m) => [m_strike(), m_say("Welcome. Sit comfortably, let your shoulders soften, and close your eyes if you like.", "Willkommen. Setz dich bequem hin, lass die Schultern weich werden und schließ die Augen, wenn du magst."), m_wait(3),
      m_say("We will breathe at about six breaths per minute. In for five and a half seconds, out for five and a half. Breathe gently through your nose. Never force it.", "Wir atmen etwa sechs Mal pro Minute. Fünfeinhalb Sekunden ein, fünfeinhalb Sekunden aus. Atme sanft durch die Nase, ganz ohne Anstrengung."),
      m_breathe("resonance", (m * 60 - 75) / 22, 3), m_say("Lovely. Let the breath become smooth and quiet, like slow waves on a beach.", "Schön. Lass den Atem weich und leise werden, wie langsame Wellen am Strand."), m_breathe("resonance", (m * 60 - 75) / 22),
      m_say("Now let the rhythm go and breathe naturally. Notice how your body feels.", "Lass den Rhythmus jetzt los und atme ganz natürlich. Spüre, wie sich dein Körper anfühlt."), m_wait(8), m_strike(), m_say("When you are ready, open your eyes.", "Wenn du so weit bist, öffne die Augen.")] },
  sigh: { emoji: "😮‍💨", en: "Cyclic sighing", de: "Zyklisches Seufzen", mins: [3, 5, 8], tag: ["Double inhale, long exhale. In a 2023 Stanford study, 5 minutes a day lifted mood the most", "Doppelt einatmen, lang ausatmen. In einer Stanford-Studie 2023 hoben 5 Minuten täglich die Stimmung am meisten"],
    sound: { pulse: "none", bpm: "sync", drone: "none", scape: "rain", breathTone: true },
    steps: (m) => [m_strike("tingsha"), m_say("This is cyclic sighing. Breathe in through your nose, then take a second short sip of air to fill your lungs completely. Then let it all go in a long, slow sigh through your mouth.", "Das ist zyklisches Seufzen. Atme durch die Nase ein, dann nimm einen zweiten kurzen Atemzug, bis die Lunge ganz voll ist. Dann lass alles in einem langen, langsamen Seufzer durch den Mund hinaus."),
      m_breathe("sigh", (m * 60 - 50) / 10, 4), m_say("Good. Now breathe normally for a moment and enjoy the calm.", "Gut. Atme jetzt einen Moment ganz normal und genieße die Ruhe."), m_wait(10), m_strike("tingsha")] },
  focus: { emoji: "🎯", en: "Focus before learning", de: "Fokus vor dem Lernen", mins: [4, 6, 10], tag: ["Short breath-counting practice: mindfulness training improved working memory and test scores", "Kurzes Atemzählen: Achtsamkeitstraining verbesserte Arbeitsgedächtnis und Testergebnisse"],
    sound: { pulse: "drop", bpm: 30, drone: "none", scape: "forest", breathTone: false },
    steps: (m) => [m_strike("chime"), m_say("Let's get your mind ready to learn. Sit upright but relaxed. Take three slow breaths with a long exhale.", "Lass uns deinen Kopf aufs Lernen einstimmen. Sitz aufrecht, aber entspannt. Nimm drei langsame Atemzüge mit langem Ausatmen."),
      m_breathe("long", 3, 3), m_say("Now simply count your breaths. Count one on the out breath, then two, up to ten, and start again. If you lose count, smile, and begin again at one.", "Zähle jetzt einfach deine Atemzüge. Eins beim Ausatmen, dann zwei, bis zehn, und dann von vorn. Wenn du dich verzählst, lächle und beginne wieder bei eins."),
      m_quiet((m * 60 - 110) / 2), m_say("If your mind has wandered, that's fine. Notice it, and come back to one.", "Wenn deine Gedanken gewandert sind, ist das in Ordnung. Bemerke es und komm zurück zur Eins."), m_quiet((m * 60 - 110) / 2),
      m_say("Now think of one thing you want to remember today. Picture it clearly.", "Denk jetzt an eine Sache, die du dir heute merken möchtest. Stell sie dir ganz klar vor."), m_wait(10),
      m_say("Take a deep breath. Feel awake and curious. Open your eyes. Let's learn.", "Atme einmal tief ein. Fühl dich wach und neugierig. Öffne die Augen. Los geht's mit dem Lernen."), m_strike("chime")], then: "learn" },
  rest: { emoji: "💤", en: "Wakeful rest after learning", de: "Wache Ruhe nach dem Lernen", mins: [8, 10, 15], tag: ["Eyes closed, no new input: in studies, quiet rest right after learning helped people keep more of it", "Augen zu, kein neuer Input: In Studien half ruhiges Ausruhen direkt nach dem Lernen, mehr zu behalten"],
    sound: { pulse: "none", bpm: "sync", drone: "none", scape: "rain", breathTone: false },
    steps: (m) => [m_strike(), m_say("Great work. Now let your brain save what you just learned. Close your eyes and simply rest. No phone, no music with words, nothing new. Let thoughts come and go. I'll ring a bowl when the time is up.", "Super gemacht. Jetzt darf dein Gehirn speichern, was du gerade gelernt hast. Schließ die Augen und ruh dich einfach aus. Kein Handy, keine Musik mit Text, nichts Neues. Lass Gedanken kommen und gehen. Eine Klangschale sagt dir, wann die Zeit um ist."),
      m_quiet(m * 60 - 35), m_strike(), m_say("Welcome back. What you learned is a little more yours now.", "Willkommen zurück. Was du gelernt hast, gehört jetzt ein bisschen mehr dir.")] },
  scan: { emoji: "🫧", en: "Body scan", de: "Bodyscan", mins: [8, 12, 20], tag: ["The classic from Mindfulness-Based Stress Reduction: attention travels slowly through the body", "Der Klassiker aus der Achtsamkeitsbasierten Stressreduktion: Die Aufmerksamkeit wandert langsam durch den Körper"],
    sound: { pulse: "none", bpm: "sync", drone: "tanpura", scape: "ocean", breathTone: false },
    steps: (m) => { const per = Math.max(6, (m * 60 - 80) / SCAN_PARTS.length - 7);
      return [m_strike(), m_say("Lie down or sit comfortably and close your eyes. Feel the weight of your body resting on the ground. There is nothing to achieve. Just notice.", "Leg dich hin oder setz dich bequem und schließ die Augen. Spüre das Gewicht deines Körpers auf dem Boden. Es gibt nichts zu erreichen. Nimm einfach wahr."), m_wait(6),
        ...SCAN_PARTS.flatMap(([en, de], i) => [m_say(`${SCAN_LEAD[i % 3][0]} ${en}.${i % 3 === 2 ? " Breathe into this area, and let it soften as you breathe out." : ""}`, `${SCAN_LEAD[i % 3][1]} ${de}.${i % 3 === 2 ? " Atme in diesen Bereich und lass ihn beim Ausatmen weich werden." : ""}`), m_quiet(per)]),
        m_say("Now feel your whole body at once, breathing, resting, complete.", "Spüre jetzt deinen ganzen Körper auf einmal, atmend, ruhend, ganz."), m_wait(15), m_strike(), m_say("Slowly move your fingers and toes, stretch, and open your eyes when you are ready.", "Bewege langsam Finger und Zehen, streck dich und öffne die Augen, wenn du so weit bist.")]; } },
  nidra: { emoji: "🌙", en: "Deep rest (yoga nidra)", de: "Tiefenruhe (Yoga Nidra)", mins: [12, 20, 30], tag: ["Non-sleep deep rest: lying down, guided through body and breath. A 2022 study found less stress and better sleep", "Tiefe Ruhe ohne Schlaf: liegend, durch Körper und Atem geführt. Eine Studie 2022 fand weniger Stress und besseren Schlaf"],
    sound: { pulse: "none", bpm: "sync", drone: "om", scape: "space", breathTone: false, wave: "theta" },
    steps: (m) => { const k = m / 20;
      return [m_strike("gong"), m_say("Lie on your back, arms by your sides, palms up. Let your eyes close. In this practice you stay awake, while your body sinks into deep rest.", "Leg dich auf den Rücken, die Arme neben dem Körper, Handflächen nach oben. Schließ die Augen. In dieser Übung bleibst du wach, während dein Körper in tiefe Ruhe sinkt."), m_wait(8),
        m_say("Choose a short, positive sentence for yourself. For example: I learn with ease. Say it silently three times.", "Wähle einen kurzen, positiven Satz für dich. Zum Beispiel: Ich lerne mit Leichtigkeit. Sag ihn innerlich dreimal."), m_wait(15 * k + 5),
        m_say("Now let your attention jump to each part of the body I name. No need to move.", "Lass deine Aufmerksamkeit jetzt zu jedem Körperteil springen, den ich nenne. Du musst dich nicht bewegen."),
        ...NIDRA_PARTS.flatMap(([en, de]) => [m_say(en, de), m_wait(3 + 3 * k)]),
        m_say("Now count your breaths backwards, from twenty-seven down to one. Breathing in, twenty-seven. Breathing out, twenty-seven. Breathing in, twenty-six. If you lose count, start again at twenty-seven.", "Zähle jetzt deine Atemzüge rückwärts, von siebenundzwanzig bis eins. Einatmen, siebenundzwanzig. Ausatmen, siebenundzwanzig. Einatmen, sechsundzwanzig. Wenn du dich verzählst, beginne wieder bei siebenundzwanzig."), m_quiet(150 * k),
        m_say("Feel your body becoming heavy, very heavy, sinking into the ground.", "Spüre, wie dein Körper schwer wird, ganz schwer, und in den Boden sinkt."), m_wait(25 * k + 5),
        m_say("And now light, as light as a feather, floating.", "Und jetzt leicht, so leicht wie eine Feder, schwebend."), m_wait(25 * k + 5),
        m_say("Imagine a calm lake at night. The water is still. Stars are reflected on its surface. You are resting on the shore, safe and warm.", "Stell dir einen ruhigen See in der Nacht vor. Das Wasser ist still. Sterne spiegeln sich auf der Oberfläche. Du ruhst am Ufer, sicher und warm."), m_quiet(120 * k),
        m_say("Remember your sentence, and repeat it silently three times.", "Erinnere dich an deinen Satz und wiederhole ihn innerlich dreimal."), m_wait(15),
        m_say("Slowly become aware of the room around you, the sounds, the ground beneath you. Take a deep breath, move gently, and when you are ready, open your eyes.", "Werde dir langsam des Raumes um dich bewusst, der Geräusche, des Bodens unter dir. Atme tief ein, bewege dich sanft, und wenn du so weit bist, öffne die Augen."), m_strike("gong")]; } },
  kind: { emoji: "💗", en: "Loving kindness", de: "Liebende Güte", mins: [6, 10], tag: ["Warm wishes for yourself and others. Research links it to more everyday positive emotions", "Warme Wünsche für dich und andere. Forschung verbindet es mit mehr positiven Gefühlen im Alltag"],
    sound: { pulse: "none", bpm: "sync", drone: "crystal", scape: "forest", breathTone: false },
    steps: (m) => { const p = (m * 60 - 80) / 4, ph = ["May you be safe. May you be happy. May you be healthy. May you live with ease.", "Mögest du sicher sein. Mögest du glücklich sein. Mögest du gesund sein. Mögest du leicht leben."];
      return [m_strike("chime"), m_say("Sit comfortably and place a hand on your heart if you like. Breathe softly.", "Setz dich bequem hin und leg eine Hand aufs Herz, wenn du magst. Atme sanft."), m_wait(5),
        m_say("Begin with yourself. Silently repeat: May I be safe. May I be happy. May I be healthy. May I live with ease.", "Beginne mit dir selbst. Wiederhole innerlich: Möge ich sicher sein. Möge ich glücklich sein. Möge ich gesund sein. Möge ich leicht leben."), m_quiet(p),
        m_say("Now picture someone you love. Send them the same wishes. " + ph[0], "Stell dir jetzt einen Menschen vor, den du liebst. Schick ihm dieselben Wünsche. " + ph[1]), m_quiet(p),
        m_say("Now someone you hardly know, a neighbour, a person you saw today. " + ph[0], "Jetzt jemanden, den du kaum kennst, einen Nachbarn, jemanden, den du heute gesehen hast. " + ph[1]), m_quiet(p),
        m_say("And finally, all living beings, everywhere. May all beings be safe, happy, healthy and at ease.", "Und zum Schluss alle Lebewesen, überall. Mögen alle Wesen sicher, glücklich, gesund und unbeschwert sein."), m_quiet(p), m_strike("chime")]; } },
  silent: { emoji: "🔔", en: "Silent timer with bells", de: "Stille mit Glocken", mins: [5, 10, 20, 30], tag: ["Your own practice, framed by a gong. Optional interval bells and breathing orb", "Deine eigene Praxis, eingerahmt von einem Gong. Mit Intervallglocken und Atemkugel nach Wunsch"],
    sound: {}, free: true,
    steps: (m) => [m_strike("gong"), m_quiet(m * 60 - 18, true), m_strike("bowl"), m_wait(4), m_strike("bowl"), m_wait(4), m_strike("bowl")] }
};

const Med = {
  gen: 0, paused: false, bath: false, lock: null,
  cfg() { return Object.assign({}, S.med); },
  async run(key, mins) {
    const ses = SESSIONS[key], steps = ses.steps(mins), g = ++this.gen, STOP = {};
    let pat = ses.free ? S.med.pat : null; if (pat === "none") pat = null;
    const cfg = Object.assign(this.cfg(), S.med.match ? ses.sound : {}, { paced: !!pat || steps.some((x) => x.t === "breathe") });
    const hadScape = Snd.o.scapeOn, oldScape = Snd.o.scape, hadBeats = Snd.o.beatsOn; let changedScape = false;
    this.stopBath(); this.paused = false; MedSnd.init(); Snd.unlock();
    if (S.med.match && cfg.scape) { changedScape = true; if (cfg.scape === "none") Snd.stopScape(); else if (!Snd.o.scapeOn || Snd.o.scape !== cfg.scape) Snd.startScape(cfg.scape); }
    if (cfg.drone !== "none") MedSnd.startDrone(cfg.drone);
    if (cfg.breathTone) MedSnd.breathOn();
    const syncP = cfg.pulse !== "none" && cfg.bpm === "sync";
    if (!syncP || !cfg.paced) MedSnd.startPulse(Object.assign({}, cfg, { paced: false }));
    if (S.med.beats && cfg.wave) { Snd.o.beatHz = 10; Snd.startBeats(); Snd.setBeat(WAVES[cfg.wave].hz, 180); }
    updateTop();
    try { if (navigator.wakeLock) this.lock = await navigator.wakeLock.request("screen"); } catch {}
    const ov = this.overlay(ses, mins), t0 = Date.now(); let pausedMs = 0, pAt = 0;
    const alive = () => g === this.gen, lang = T("en-US", "de-DE");
    const hold = async () => { while (this.paused) { if (!alive()) throw STOP; await new Promise((r) => setTimeout(r, 200)); } if (!alive()) throw STOP; };
    const sleep = async (s) => { let left = s * 1000; while (left > 0) { await hold(); await new Promise((r) => setTimeout(r, Math.min(200, left))); left -= 200; } await hold(); };
    const show = (txt) => { const e = $("#mSay", ov); if (e) e.textContent = txt; };
    const orb = (ph, secs) => { const o = $("#mOrb", ov); if (!o) return; o.style.transitionDuration = secs + "s"; if (ph !== "hold") o.style.transform = `scale(${{ in: 1, in2: 1.1, out: 0.55 }[ph]})`; $("#mPh", ov).textContent = PH_WORD[ph] ? T(...PH_WORD[ph]) : ""; };
    const speak = async (en, de) => { await hold(); const txt = T(en, de); show(txt); if (S.med.voice) await Voice.say(txt, lang, { force: true, rate: Voice.rate * 0.86 }); else await sleep(1.5 + txt.split(" ").length * 0.38); await hold(); };
    let bn = 0;
    const pace = async (p, n, cue) => { const seq = MED_PATTERNS[p].seq;
      for (let c = 0; c < n; c++) { for (const [ph, secs] of seq) { await hold(); orb(ph, secs); MedSnd.breath(ph, secs); buzz(ph === "hold" ? 4 : 12);
        if (ph === "in" && syncP) MedSnd.hit(cfg.pulse, 0, bn++);
        if (c < cue && S.med.voice) Voice.say(T(...PH_WORD[ph]), lang, { force: true, rate: Voice.rate * 0.8 });
        const cn = $("#mCount", ov); if (cn) cn.textContent = `${T("Breath", "Atemzug")} ${c + 1} / ${n}`; await sleep(secs); } }
      const cn = $("#mCount", ov); if (cn) cn.textContent = ""; $("#mPh", ov).textContent = ""; };
    // the visible clock (pause aware) and an optional free breathing orb during silent stretches
    const clockT = setInterval(() => { if (!alive()) return clearInterval(clockT); if (this.paused) { if (!pAt) pAt = Date.now(); return; } if (pAt) { pausedMs += Date.now() - pAt; pAt = 0; }
      const el = (Date.now() - t0 - pausedMs) / 1000, c = $("#mClock", ov), pr = $("#mProg", ov); if (c) c.textContent = `${Math.floor(el / 60)}:${String(Math.floor(el % 60)).padStart(2, "0")} / ${mins}:00`; if (pr) pr.style.width = Math.min(99, el / (mins * 60) * 100) + "%"; }, 500);
    const silent = async (s, bell) => { show("…"); let el = 0; const every = S.med.bell * 60;
      if (pat) { const cs = cyc(pat), n = Math.max(1, Math.floor(s / cs)); await pace(pat, n, 0); const rest = s - n * cs; if (rest > 0) await sleep(rest); return; }
      while (el < s) { const st = Math.min(1, s - el); await sleep(st); el += st; if (bell && every && el % every < 1 && el >= every && s - el > 20) MedSnd.hit("bowl"); } };
    let done = false;
    try {
      for (const st of steps) {
        if (st.t === "say") await speak(st.en, st.de);
        else if (st.t === "wait") await sleep(st.s);
        else if (st.t === "quiet") await silent(Math.max(5, st.s), st.bell);
        else if (st.t === "breathe") { show(T(...(st.p === "sigh" ? ["In, top up, long sigh out", "Ein, nachatmen, lang ausseufzen"] : ["Follow the orb", "Folge der Kugel"]))); await pace(st.p, st.n, st.cue); }
        else if (st.t === "hit") { await hold(); MedSnd.hit(st.k); }
      }
      done = true;
    } catch (e) { if (e !== STOP) console.error(e); }
    clearInterval(clockT);
    if (alive()) this.gen++;
    MedSnd.stopAll(); if (!hadBeats && Snd.o.beatsOn) Snd.stopBeats();
    if (changedScape) { if (hadScape) { if (!Snd.o.scapeOn || Snd.o.scape !== oldScape) Snd.startScape(oldScape); } else Snd.stopScape(); Snd.o.scape = oldScape; }
    if (this.lock) { this.lock.release().catch(() => {}); this.lock = null; }
    updateTop(); save();
    const mins2 = Math.round((Date.now() - t0 - pausedMs) / 60000);
    if (done) {
      S.stats.medMin += Math.max(1, mins2); addXp(mins * 3); badge("zen"); if (S.stats.medMin >= 60) badge("monk"); save();
      this.finish(ov, ses);
    } else { if (mins2) { S.stats.medMin += mins2; save(); } ov.remove(); }
  },
  stop() { this.gen++; this.paused = false; Voice.stop(); },
  overlay(ses, mins) {
    $("#medOv")?.remove();
    const ov = document.createElement("div"); ov.className = "medov" + (S.med.dim ? " dim" : ""); ov.id = "medOv";
    ov.innerHTML = `<div class="ctop"><span class="cdeck">${ses.emoji} ${LT(ses)}</span><span class="codo" id="mClock">0:00 / ${mins}:00</span><button class="cx" id="mX" aria-label="${T("Stop", "Stopp")}">✕</button></div>
      <div class="cprog"><i id="mProg" style="width:0"></i></div>
      <div class="mmain"><div class="morbbox"><div class="morb" id="mOrb"><span id="mPh"></span></div></div><div class="msay" id="mSay"></div><div class="mcount" id="mCount"></div></div>
      <div class="mbtns"><button id="mPause">⏸<small>${T("Pause", "Pause")}</small></button><button id="mSnd">🎛️<small>${T("Sounds", "Klänge")}</small></button><button id="mDim">🌑<small>${T("Dim", "Dunkel")}</small></button></div>`;
    document.body.appendChild(ov);
    $("#mX", ov).onclick = () => this.stop();
    $("#mPause", ov).onclick = (e) => { this.paused = !this.paused; if (this.paused) Voice.stop(); e.currentTarget.innerHTML = this.paused ? `▶<small>${T("Resume", "Weiter")}</small>` : `⏸<small>${T("Pause", "Pause")}</small>`; };
    $("#mSnd", ov).onclick = () => openMedSounds(true);
    $("#mDim", ov).onclick = () => { S.med.dim = !S.med.dim; ov.classList.toggle("dim", S.med.dim); save(); };
    return ov;
  },
  finish(ov, ses) {
    const m = $(".mmain", ov); if (!m) return;
    m.innerHTML = `<div style="font-size:64px">✨</div><div class="msay">${T("Session complete. Take this calm with you.", "Sitzung beendet. Nimm diese Ruhe mit.")}</div>
      <div class="row" style="justify-content:center;margin-top:10px">${ses.then === "learn" ? `<button class="btn pri big" id="mLearn">🧠 ${T("Start flashcards", "Lernkarten starten")}</button>` : ""}<button class="btn big" id="mClose">✓ ${T("Done", "Fertig")}</button></div>`;
    $(".mbtns", ov).remove(); $("#mX", ov).onclick = () => ov.remove(); $("#mClose", ov).onclick = () => ov.remove();
    if ($("#mLearn", ov)) $("#mLearn", ov).onclick = () => { ov.remove(); go("study", { deck: S.deck, mode: "learn" }); };
    Confetti.burst(40); toast(T("🪷 Meditation done", "🪷 Meditation fertig"), 2500);
  },
  startBath() { const c = this.cfg(); MedSnd.init(); MedSnd.startPulse(Object.assign({}, c, { paced: false })); MedSnd.startDrone(c.drone); if (!Snd.o.scapeOn && Snd.o.scape !== "none") Snd.startScape(Snd.o.scape); this.bath = true; updateTop(); },
  stopBath() { if (!this.bath) return; this.bath = false; MedSnd.stopPulse(); MedSnd.stopDrone(); updateTop(); }
};
window.Med = Med;

/* ---------- sound lab (used on the page, in a sheet during a session, and in the mixer) ---------- */
function medSoundsHtml() {
  const m = S.med, bpms = ["sync", 6, 20, 30, 40, 50, 60, 72];
  return `<label class="lbl">🥣 ${T("Pulse / metronome · tap to hear", "Puls / Metronom · antippen zum Anhören")}</label>
    <div class="chips">${Object.entries(MED_PULSES).map(([k, p]) => `<button class="chip ${m.pulse === k ? "on" : ""}" data-mp="${k}">${p.emoji} ${LT(p)}</button>`).join("")}</div>
    <label class="lbl">⏱️ ${T("Tempo", "Tempo")}</label>
    <div class="chips">${bpms.map((b) => `<button class="chip ${String(m.bpm) === String(b) ? "on" : ""}" data-mbpm="${b}">${b === "sync" ? "🌬️ " + T("With the breath", "Mit dem Atem") : b + " BPM"}</button>`).join("")}</div>
    <label class="lbl">🎶 ${T("Drone", "Klangteppich")}</label>
    <div class="chips">${Object.entries(MED_DRONES).map(([k, d]) => `<button class="chip ${m.drone === k ? "on" : ""}" data-md="${k}">${d.emoji} ${LT(d)}</button>`).join("")}</div>
    <label class="lbl">🌿 ${T("Nature", "Natur")}</label>
    <div class="chips">${Object.entries(SCAPES).map(([k, s]) => `<button class="chip ${(Snd.o.scapeOn ? Snd.o.scape : "none") === k ? "on" : ""}" data-mn="${k}">${s.emoji} ${LT(s)}</button>`).join("")}</div>
    <div class="sw"><div><b>🌬️ ${T("Breath tone", "Atemton")}</b><div class="mut small">${T("A warm tone rises as you breathe in and sinks as you breathe out, so you can pace with eyes closed", "Ein warmer Ton steigt beim Einatmen und sinkt beim Ausatmen, so atmest du auch mit geschlossenen Augen im Takt")}</div></div>${tog("mBt", m.breathTone)}</div>
    <label class="lbl">🔊 ${T("Meditation volume", "Meditationslautstärke")}</label><input type="range" min="0" max="100" value="${m.vol}" id="mVol">`;
}
function bindMedSounds(root, redraw) {
  const live = () => Med.bath || !!$("#medOv .mbtns");
  $$("[data-mp]", root).forEach((b) => b.onclick = () => { const k = b.dataset.mp; S.med.pulse = k; S.med.bpm = MED_PULSES[k].bpm; save(); if (k !== "none") MedSnd.hit(k); if (Med.bath) MedSnd.startPulse(Object.assign(Med.cfg(), { paced: false })); redraw(); });
  $$("[data-mbpm]", root).forEach((b) => b.onclick = () => { S.med.bpm = b.dataset.mbpm === "sync" ? "sync" : +b.dataset.mbpm; save(); if (Med.bath) MedSnd.startPulse(Object.assign(Med.cfg(), { paced: false })); redraw(); });
  $$("[data-md]", root).forEach((b) => b.onclick = () => { S.med.drone = b.dataset.md; save(); if (live() || b.dataset.md !== "none") { MedSnd.startDrone(b.dataset.md); if (!live()) setTimeout(() => { if (!live()) MedSnd.stopDrone(); }, 6000); } redraw(); });
  $$("[data-mn]", root).forEach((b) => b.onclick = () => { const k = b.dataset.mn; if (k === "none") Snd.stopScape(); else Snd.startScape(k); Snd.o.scape = k === "none" ? Snd.o.scape : k; updateTop(); save(); redraw(); });
  $("#mBt", root).onclick = () => { S.med.breathTone = !S.med.breathTone; save(); if ($("#medOv .mbtns")) S.med.breathTone ? MedSnd.breathOn() : MedSnd.breathOff(); redraw(); };
  $("#mVol", root).oninput = (e) => { S.med.vol = +e.target.value; MedSnd.setVol(); save(); };
}
function openMedSounds() {
  const draw = () => sheet(`<h2>🎛️ ${T("Meditation sounds", "Meditationsklänge")}</h2>${medSoundsHtml()}<button class="btn pri wide" style="margin-top:12px" onclick="closeSheet()">✓ ${T("Done", "Fertig")}</button>`, (s) => bindMedSounds(s, draw));
  draw();
}
function openMedScience() {
  const refs = [
    ["🌊", T("Slow breathing around 6 per minute (resonance) increases heart rate variability and is linked to calmer states.", "Langsames Atmen um 6 pro Minute (Resonanz) erhöht die Herzratenvariabilität und geht mit mehr Ruhe einher."), "Lehrer & Gevirtz 2014, Front. Psychol.; Zaccaro et al. 2018, Front. Hum. Neurosci."],
    ["😮‍💨", T("Five minutes of daily cyclic sighing improved mood and lowered breathing rate more than mindfulness meditation over one month.", "Fünf Minuten zyklisches Seufzen täglich verbesserten über einen Monat die Stimmung und senkten die Atemfrequenz stärker als Achtsamkeitsmeditation."), "Balban et al. 2023, Cell Reports Medicine"],
    ["🎯", T("Two weeks of mindfulness training improved working memory and reading-comprehension test scores while reducing mind wandering.", "Zwei Wochen Achtsamkeitstraining verbesserten Arbeitsgedächtnis und Leseverständnis-Tests und verringerten Gedankenabschweifen."), "Mrazek et al. 2013, Psychological Science"],
    ["💤", T("A few minutes of quiet, eyes-closed rest right after learning helped people remember more a week later.", "Ein paar Minuten ruhiges Ausruhen mit geschlossenen Augen direkt nach dem Lernen halfen, eine Woche später mehr zu behalten."), "Dewar et al. 2012, Psychological Science"],
    ["🫧", T("The body scan is a core practice of Mindfulness-Based Stress Reduction (MBSR).", "Der Bodyscan ist eine Kernübung der Achtsamkeitsbasierten Stressreduktion (MBSR)."), "Kabat-Zinn 1990, Full Catastrophe Living"],
    ["🌙", T("A short yoga nidra practice reduced stress and improved sleep quality in a large online sample.", "Eine kurze Yoga-Nidra-Übung senkte Stress und verbesserte die Schlafqualität in einer großen Online-Stichprobe."), "Moszeik et al. 2022, Current Psychology"],
    ["💗", T("Loving-kindness practice increased daily positive emotions over several weeks.", "Übungen in liebender Güte steigerten über Wochen die täglichen positiven Gefühle."), "Fredrickson et al. 2008, J. Pers. Soc. Psychol."],
    ["🥣", T("Participants reported less tension and better mood after a singing bowl sound meditation.", "Teilnehmende berichteten nach einer Klangschalen-Meditation weniger Anspannung und bessere Stimmung."), "Goldsby et al. 2017, J. Evid.-Based Complement. Altern. Med."]
  ];
  sheet(`<h2>🔬 ${T("Why this works", "Warum das wirkt")}</h2>
    ${refs.map(([e, txt, src]) => `<div class="sw" style="align-items:flex-start"><div><b>${e}</b> ${txt}<div class="mut small">${src}</div></div></div>`).join("")}
    <p class="mut small" style="margin-top:12px">⚠️ ${T("For relaxation and wellbeing, not a medical treatment. Breathe gently and stop if you feel dizzy. Never use while driving or in the car mode.", "Zur Entspannung und für dein Wohlbefinden, keine medizinische Behandlung. Atme sanft und hör auf, wenn dir schwindlig wird. Nie beim Autofahren oder im Automodus benutzen.")}</p>
    <button class="btn pri wide" onclick="closeSheet()">OK</button>`);
}
function openSessionSheet(key) {
  const ses = SESSIONS[key]; let mins = S.med.mins[key] || ses.mins[Math.min(1, ses.mins.length - 1)];
  const draw = () => sheet(`<h2>${ses.emoji} ${LT(ses)}</h2><p class="mut">${T(...ses.tag)}</p>
    <label class="lbl">⏱️ ${T("Length", "Dauer")}</label><div class="chips">${ses.mins.map((m) => `<button class="chip ${m === mins ? "on" : ""}" data-sm="${m}">${m} min</button>`).join("")}</div>
    ${ses.free ? `<label class="lbl">🔔 ${T("Interval bell", "Intervallglocke")}</label><div class="chips">${[0, 2, 5, 10].map((b) => `<button class="chip ${S.med.bell === b ? "on" : ""}" data-sb="${b}">${b ? T(`every ${b} min`, `alle ${b} Min.`) : T("Off", "Aus")}</button>`).join("")}</div>
      <label class="lbl">🌬️ ${T("Breathing orb", "Atemkugel")}</label><div class="chips">${Object.entries(MED_PATTERNS).map(([k, p]) => `<button class="chip ${S.med.pat === k ? "on" : ""}" data-sp="${k}">${LT(p)}</button>`).join("")}</div>` : ""}
    <div class="sw"><div><b>🗣️ ${T("Voice guidance", "Sprachführung")}</b><div class="mut small">${T("Uses your voice from the voice studio, a little slower", "Nutzt deine Stimme aus dem Stimmen-Studio, etwas langsamer")}</div></div>${tog("ssVoice", S.med.voice)}</div>
    <div class="sw"><div><b>🎼 ${T("Matching sounds", "Passende Klänge")}</b><div class="mut small">${T("Picks the sounds that fit this session. Off: uses your own sound lab mix", "Wählt die passenden Klänge zur Sitzung. Aus: dein eigener Mix aus dem Klanglabor")}</div></div>${tog("ssMatch", S.med.match)}</div>
    ${ses.sound.wave ? `<div class="sw"><div><b>🎧 ${T("Theta binaural beat", "Theta-Binauralbeat")}</b><div class="mut small">${T("Headphones only", "Nur mit Kopfhörern")}</div></div>${tog("ssBeats", S.med.beats)}</div>` : ""}
    <button class="btn pri wide big" id="ssGo" style="margin-top:14px">▶ ${T("Begin", "Beginnen")}</button>`, (s) => {
    $$("[data-sm]", s).forEach((b) => b.onclick = () => { mins = +b.dataset.sm; S.med.mins[key] = mins; save(); draw(); });
    $$("[data-sb]", s).forEach((b) => b.onclick = () => { S.med.bell = +b.dataset.sb; save(); if (S.med.bell) MedSnd.hit("bowl"); draw(); });
    $$("[data-sp]", s).forEach((b) => b.onclick = () => { S.med.pat = b.dataset.sp; save(); draw(); });
    $("#ssVoice", s).onclick = () => { S.med.voice = !S.med.voice; save(); draw(); };
    $("#ssMatch", s).onclick = () => { S.med.match = !S.med.match; save(); draw(); };
    if ($("#ssBeats", s)) $("#ssBeats", s).onclick = () => { S.med.beats = !S.med.beats; save(); draw(); };
    $("#ssGo", s).onclick = () => { closeSheet(); Snd.unlock(); Med.run(key, mins); };
  });
  draw();
}

/* ---------- the page ---------- */
Views.meditate = (el) => {
  $$("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.v === "relax"));
  const draw = () => {
    el.innerHTML = `<section class="card medhero"><h1>🪷 ${T("Deep meditation", "Tiefe Meditation")}</h1>
      <p class="mut">${T("Voice-guided sessions based on breathing and rest research, with singing bowls, drones and nature sounds made live on your device.", "Geführte Sitzungen auf Basis von Atem- und Ruheforschung, mit Klangschalen, Klangteppichen und Naturklängen, live auf deinem Gerät erzeugt.")}</p>
      <div class="row"><button class="btn sm" id="mSci">🔬 ${T("Why this works", "Warum das wirkt")}</button><button class="btn sm" id="mRelax">🧘 ${T("Alpha relax", "Alpha-Entspannung")}</button></div></section>
      <h3 class="sec">🗣️ ${T("Guided sessions", "Geführte Sitzungen")}</h3>
      <div class="grid two">${Object.entries(SESSIONS).map(([k, s]) => `<button class="tile medtile" data-ses="${k}"><span class="em">${s.emoji}</span><b>${LT(s)}</b><small>${s.mins.join(" / ")} min · ${T(...s.tag)}</small></button>`).join("")}</div>
      <section class="card" style="margin-top:14px"><h3>🎛️ ${T("Sound lab", "Klanglabor")}</h3><p class="mut small">${T("Mix your own meditation soundscape. It also plays during the silent timer and when “Matching sounds” is off.", "Misch dir deinen eigenen Meditationsklang. Er läuft auch beim stillen Timer und wenn „Passende Klänge“ aus ist.")}</p>
        ${medSoundsHtml()}
        <button class="btn ${Med.bath ? "" : "pri"} wide" id="mBath" style="margin-top:12px">${Med.bath ? "⏹ " + T("Stop sound bath", "Klangbad stoppen") : "▶ " + T("Play as a sound bath", "Als Klangbad abspielen")}</button></section>
      <p class="mut small center">⚠️ ${T("Relaxation, not medical treatment. Never while driving.", "Entspannung, keine medizinische Behandlung. Nie beim Autofahren.")}</p>`;
    $("#mSci", el).onclick = openMedScience; $("#mRelax", el).onclick = () => go("relax");
    $$("[data-ses]", el).forEach((b) => b.onclick = () => openSessionSheet(b.dataset.ses));
    bindMedSounds(el, draw);
    $("#mBath", el).onclick = () => { Snd.unlock(); Med.bath ? Med.stopBath() : Med.startBath(); draw(); };
  };
  draw();
};

// entry points: relax page, home grid and the mixer
const _relaxView = Views.relax;
Views.relax = (el, arg) => { _relaxView(el, arg); const c = el.querySelector("section.card"); if (c) c.insertAdjacentHTML("beforebegin", `<button class="card medlink" id="toMed"><span>🪷</span><div><b>${T("Deep meditation & guided sessions", "Tiefe Meditation & geführte Sitzungen")}</b><small>${T("Singing bowls, resonance breathing, body scan, rest after learning", "Klangschalen, Resonanzatmung, Bodyscan, Ruhe nach dem Lernen")}</small></div><i>›</i></button>`); const b = $("#toMed", el); if (b) b.onclick = () => go("meditate"); };
const _homeView2 = Views.home;
Views.home = (el, arg) => { _homeView2(el, arg); const grid = el.querySelector(".grid"); if (!grid) return; grid.insertAdjacentHTML("afterbegin", `<button class="tile" id="hMed"><span class="em">🪷</span><b>${T("Meditate", "Meditieren")}</b><small>${T("Guided, with singing bowls", "Geführt, mit Klangschalen")}</small></button>`); $("#hMed", grid).onclick = () => go("meditate"); };
const _mixer2 = openMixer;
openMixer = function () { _mixer2(); const s = $("#sheet"); if (!s || !MedSnd.active()) return; const h = s.querySelector("h2"); if (h) { h.insertAdjacentHTML("afterend", `<button class="btn wide" id="mxMed" style="margin:4px 0 10px">⏹ 🪷 ${T("Stop meditation sounds", "Meditationsklänge stoppen")}</button>`); $("#mxMed").onclick = () => { Med.stopBath(); if (!$("#medOv .mbtns")) MedSnd.stopAll(); closeSheet(); }; } };
