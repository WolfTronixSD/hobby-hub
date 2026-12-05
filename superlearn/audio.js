// Superlearning Alpha sound engine: binaural / isochronic beats, noise and nature soundscapes
// (same noise recipes as Dit Dah Dojo and Skat am Strand), a 60 BPM baroque "Lozanov" pad and a media bus.
const WAVES = {
  delta: { hz: 2.5, emoji: "🌙", en: "Delta · deep sleep", de: "Delta · Tiefschlaf" },
  theta: { hz: 6, emoji: "💭", en: "Theta · dreamy", de: "Theta · träumerisch" },
  alpha: { hz: 10, emoji: "🌊", en: "Alpha · relaxed focus", de: "Alpha · entspannter Fokus" },
  beta: { hz: 15, emoji: "⚡", en: "Beta · awake", de: "Beta · wach" },
  gamma: { hz: 40, emoji: "✨", en: "Gamma · peak", de: "Gamma · Hochleistung" }
};
const SCAPES = {
  none: { emoji: "🔇", en: "Silence", de: "Stille" },
  white: { emoji: "⚪", en: "White noise", de: "Weißes Rauschen" },
  pink: { emoji: "🌸", en: "Pink noise", de: "Rosa Rauschen" },
  brown: { emoji: "🟤", en: "Brown noise", de: "Braunes Rauschen" },
  ocean: { emoji: "🌊", en: "Ocean waves", de: "Meeresrauschen" },
  beach: { emoji: "🏖️", en: "Beach & gulls", de: "Strand & Möwen" },
  rain: { emoji: "🌧️", en: "Rain & thunder", de: "Regen & Gewitter" },
  fire: { emoji: "🔥", en: "Campfire", de: "Lagerfeuer" },
  forest: { emoji: "🌲", en: "Forest birds", de: "Waldvögel" },
  space: { emoji: "🚀", en: "Space drone", de: "Weltraum" }
};
const R = (a, b) => a + Math.random() * (b - a);

const Snd = {
  ctx: null, master: null, buses: {}, nb: {}, beat: null, scape: null, music: null,
  o: { beatsOn: false, wave: "alpha", beatHz: 10, carrier: 200, mode: "binaural", beatVol: 40, scape: "ocean", scapeOn: false, scapeVol: 50, musicOn: false, musicVol: 35, musicStyle: "strings", mediaVol: 80, duck: true },

  unlock() {
    if (!this.ctx) {
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {}
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = 0.9;
      const comp = this.ctx.createDynamicsCompressor(); comp.threshold.value = -6; comp.ratio.value = 4;
      this.master.connect(comp).connect(this.ctx.destination);
      this.analyser = this.ctx.createAnalyser(); this.analyser.fftSize = 1024; this.master.connect(this.analyser);
      for (const b of ["beats", "scape", "music", "media", "fx"]) { const g = this.ctx.createGain(); g.connect(this.master); this.buses[b] = g; }
      this.applyVolumes(true);
    }
    if (this.ctx.state !== "running") this.ctx.resume();
    return this.ctx;
  },
  now() { return this.ctx.currentTime; },
  ramp(param, v, tc = 0.25) { param.cancelScheduledValues(this.now()); param.setTargetAtTime(v, this.now(), tc); },

  // ducking: lower the bed while a voice or a file is playing
  ducked: 0,
  duck(on) { this.ducked = Math.max(0, this.ducked + (on ? 1 : -1)); this.applyVolumes(); },
  applyVolumes(instant) {
    if (!this.ctx) return;
    const d = this.o.duck && this.ducked ? 0.45 : 1, o = this.o, set = (b, v) => instant ? (this.buses[b].gain.value = v) : this.ramp(this.buses[b].gain, v, 0.3);
    set("beats", (o.beatVol / 100) * 0.22 * (o.mode === "iso" ? 0.7 : 1));
    set("scape", (o.scapeVol / 100) * 1.1 * d);
    set("music", (o.musicVol / 100) * 0.5 * d);
    set("media", (o.mediaVol / 100));
    set("fx", 0.6);
  },

  /* ---------- binaural / isochronic beats ---------- */
  startBeats() {
    const ctx = this.unlock(); this.stopBeats();
    const o = this.o, n = { nodes: [] }, keep = (x) => (n.nodes.push(x), x);
    const fade = keep(ctx.createGain()); fade.gain.value = 0.0001; fade.gain.exponentialRampToValueAtTime(1, this.now() + 3); fade.connect(this.buses.beats);
    n.fade = fade;
    if (o.mode === "binaural") {
      const merge = keep(ctx.createChannelMerger(2)); merge.connect(fade);
      n.l = keep(ctx.createOscillator()); n.r = keep(ctx.createOscillator());
      n.l.frequency.value = o.carrier; n.r.frequency.value = o.carrier + o.beatHz;
      n.l.connect(merge, 0, 0); n.r.connect(merge, 0, 1); n.l.start(); n.r.start();
    } else { // isochronic: one tone pulsing on and off, works without headphones
      const osc = keep(ctx.createOscillator()); osc.frequency.value = o.carrier;
      const g = keep(ctx.createGain()); g.gain.value = 0.5;
      n.lfo = keep(ctx.createOscillator()); n.lfo.type = "square"; n.lfo.frequency.value = o.beatHz;
      const lp = keep(ctx.createBiquadFilter()); lp.type = "lowpass"; lp.frequency.value = 40; // soften the clicks
      const depth = keep(ctx.createGain()); depth.gain.value = 0.5;
      n.lfo.connect(lp).connect(depth).connect(g.gain);
      osc.connect(g).connect(fade); osc.start(); n.lfo.start();
    }
    this.beat = n; this.o.beatsOn = true;
  },
  setBeat(hz, secs = 2) {
    this.o.beatHz = hz;
    const n = this.beat; if (!n) return;
    const t = this.now();
    if (n.r) { n.r.frequency.cancelScheduledValues(t); n.r.frequency.setValueAtTime(n.r.frequency.value, t); n.r.frequency.linearRampToValueAtTime(this.o.carrier + hz, t + secs); }
    if (n.lfo) { n.lfo.frequency.cancelScheduledValues(t); n.lfo.frequency.setValueAtTime(n.lfo.frequency.value, t); n.lfo.frequency.linearRampToValueAtTime(hz, t + secs); }
  },
  setCarrier(f) {
    this.o.carrier = f; const n = this.beat; if (!n) return;
    if (n.l) { this.ramp(n.l.frequency, f, 0.2); this.ramp(n.r.frequency, f + this.o.beatHz, 0.2); }
    else if (n.nodes[1]) this.ramp(n.nodes[1].frequency, f, 0.2);
  },
  stopBeats() {
    const n = this.beat; this.beat = null; this.o.beatsOn = false; if (!n) return;
    const t = this.now(); n.fade.gain.cancelScheduledValues(t); n.fade.gain.setValueAtTime(n.fade.gain.value, t); n.fade.gain.linearRampToValueAtTime(0.0001, t + 1.2);
    setTimeout(() => n.nodes.forEach((x) => { try { x.stop && x.stop(); x.disconnect(); } catch {} }), 1400);
  },
  currentBeat() { const n = this.beat; if (!n) return this.o.beatHz; return n.r ? n.r.frequency.value - n.l.frequency.value : n.lfo.frequency.value; },

  /* ---------- noise and soundscapes ---------- */
  noise(kind) {
    if (this.nb[kind]) return this.nb[kind];
    const ctx = this.ctx, sr = ctx.sampleRate, len = sr * 8, fl = Math.floor(sr * 0.05), buf = ctx.createBuffer(2, len, sr);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c); let l = 0, b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        if (kind === "brown") { l = (l + 0.02 * w) / 1.02; d[i] = l * 3.5; }
        else if (kind === "pink") { b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852; b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898; d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926; }
        else if (kind === "crackle") d[i] = Math.random() < 0.0004 ? (Math.random() * 2 - 1) * 0.9 : 0;
        else d[i] = w * 0.5;
      }
      for (let i = 0; i < fl; i++) { const k = i / fl; d[len - fl + i] = d[len - fl + i] * (1 - k) + d[i] * k; } // seamless loop
    }
    return (this.nb[kind] = buf);
  },
  bed(out, keep, o) {
    const ctx = this.ctx, s = keep(ctx.createBufferSource()); s.buffer = this.noise(o.n || "brown"); s.loop = true;
    const f = keep(ctx.createBiquadFilter()); f.type = o.f || "lowpass"; f.frequency.value = o.fr || 600; f.Q.value = o.q || 0.7;
    const g = keep(ctx.createGain()); g.gain.value = o.v || 0.05;
    if (o.lr) { // slow swell, like waves rolling in
      const l = keep(ctx.createOscillator()); l.frequency.value = o.lr; const lg = keep(ctx.createGain()); lg.gain.value = o.ld != null ? o.ld : (o.v || 0.05) * 0.6;
      l.connect(lg).connect(g.gain); l.start(this.now() + R(0, 2));
      if (o.fl) { const lg2 = keep(ctx.createGain()); lg2.gain.value = o.fl; l.connect(lg2).connect(f.frequency); }
    }
    let dst = out; if (o.pan && ctx.createStereoPanner) { const p = keep(ctx.createStereoPanner()); p.pan.value = o.pan; p.connect(out); dst = p; }
    s.connect(f).connect(g).connect(dst); s.start(0, R(0.1, 7));
  },
  // short synthesized one-shots
  chirp(out, { type = "sine", f0, f1, f2, t, dur, vol, pan = 0, bp, q = 1, vib = 0, vibD = 0 }) {
    const ctx = this.ctx, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type;
    o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.linearRampToValueAtTime(f1, t + dur * 0.35); if (f2) o.frequency.linearRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.03, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o;
    if (vib) { const v = ctx.createOscillator(), vg = ctx.createGain(); v.frequency.value = vib; vg.gain.value = vibD; v.connect(vg).connect(o.frequency); v.start(t); v.stop(t + dur + 0.05); }
    if (bp) { const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = bp; f.Q.value = q; node.connect(f); node = f; }
    let dst = out; if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; p.connect(out); dst = p; }
    node.connect(g).connect(dst); o.start(t); o.stop(t + dur + 0.05);
  },
  burst(out, { t, f = "lowpass", fr = 300, dur = 1, vol = 0.3, atk = 0.01, pan = 0, q = 0.7 }) {
    const ctx = this.ctx, s = ctx.createBufferSource(); s.buffer = this.noise("white");
    const fl = ctx.createBiquadFilter(); fl.type = f; fl.frequency.value = fr; fl.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + atk); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let dst = out; if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; p.connect(out); dst = p; }
    s.connect(fl).connect(g).connect(dst); s.start(t, R(0, 6)); s.stop(t + dur + 0.1);
  },
  EVENTS: {
    gull(out, t) { const pan = R(-0.8, 0.8), n = 2 + (Math.random() * 3 | 0), f = R(1300, 1700); for (let i = 0; i < n; i++) Snd.chirp(out, { type: "sawtooth", f0: f * 0.8, f1: f * 1.25, f2: f * 0.7, t: t + i * R(0.28, 0.4), dur: 0.26, vol: 0.02, bp: 1800, q: 2.5, pan, vib: 30, vibD: 25 }); },
    thunder(out, t) { Snd.burst(out, { t, fr: 220, dur: R(3.5, 5.5), vol: 0.5, atk: 0.08 }); Snd.burst(out, { t: t + R(0.5, 1.2), fr: 140, dur: 3, vol: 0.35, atk: 0.3, pan: R(-0.5, 0.5) }); },
    drip(out, t) { Snd.chirp(out, { f0: R(900, 1600), f1: R(1800, 2600), t, dur: 0.05, vol: 0.012, pan: R(-0.9, 0.9) }); },
    snap(out, t) { Snd.burst(out, { t, f: "highpass", fr: R(1500, 4000), dur: R(0.01, 0.05), vol: R(0.03, 0.1), atk: 0.001, pan: R(-0.3, 0.3) }); },
    owl(out, t) { const pan = R(-0.7, 0.7); [0, 0.42, 0.62].forEach((d, i) => Snd.chirp(out, { f0: i ? 360 : 390, f2: i ? 320 : 340, t: t + d, dur: i ? 0.35 : 0.3, vol: 0.035, pan })); },
    bird(out, t) { const pan = R(-0.9, 0.9), n = 4 + (Math.random() * 6 | 0), f = R(2200, 3800); for (let i = 0; i < n; i++) Snd.chirp(out, { f0: f * R(0.9, 1.1), f1: f * R(1.2, 1.5), f2: f * R(0.7, 0.9), t: t + i * R(0.07, 0.12), dur: 0.07, vol: 0.012, pan }); },
    cuckoo(out, t) { const pan = R(-0.8, 0.8); [0, 0.45].forEach((d, i) => Snd.chirp(out, { f0: i ? 560 : 700, f2: i ? 540 : 680, t: t + d, dur: 0.32, vol: 0.03, pan })); },
    shimmer(out, t) { const f = [523, 659, 784, 988][Math.random() * 4 | 0]; Snd.chirp(out, { type: "triangle", f0: f * 2, t, dur: 3, vol: 0.01, pan: R(-0.8, 0.8) }); }
  },
  SCAPE_DEF: {
    white: { beds: [{ n: "white", f: "lowpass", fr: 9000, v: 0.06 }] },
    pink: { beds: [{ n: "pink", f: "lowpass", fr: 9000, v: 0.12 }] },
    brown: { beds: [{ n: "brown", fr: 900, v: 0.16 }] },
    ocean: { beds: [{ n: "brown", fr: 520, v: 0.1, lr: 0.08, ld: 0.07, fl: 260, pan: -0.5 }, { n: "brown", fr: 600, v: 0.09, lr: 0.11, ld: 0.065, fl: 300, pan: 0.5 }, { n: "white", f: "highpass", fr: 3500, v: 0.01, lr: 0.09, ld: 0.008 }] },
    beach: { beds: [{ n: "brown", fr: 520, v: 0.09, lr: 0.08, ld: 0.06, fl: 260, pan: -0.5 }, { n: "brown", fr: 600, v: 0.08, lr: 0.11, ld: 0.055, fl: 300, pan: 0.5 }, { n: "white", f: "highpass", fr: 3500, v: 0.009, lr: 0.09, ld: 0.007 }], rate: 7, ev: [["gull", 1]] },
    rain: { beds: [{ n: "pink", f: "bandpass", fr: 2600, q: 0.4, v: 0.14 }, { n: "white", f: "highpass", fr: 6000, v: 0.02, pan: -0.4 }, { n: "brown", fr: 200, v: 0.07 }], rate: 25, ev: [["thunder", 1]], tick: (out, t) => { if (Math.random() < 0.35) Snd.EVENTS.drip(out, t + R(0, 0.1)); } },
    fire: { beds: [{ n: "brown", fr: 420, v: 0.09, lr: 0.3, ld: 0.03 }], rate: 14, ev: [["owl", 1]], tick: (out, t) => { if (Math.random() < 0.45) Snd.EVENTS.snap(out, t + R(0, 0.1)); } },
    forest: { beds: [{ n: "pink", f: "bandpass", fr: 1200, q: 0.5, v: 0.03, lr: 0.05, ld: 0.015 }, { n: "brown", fr: 300, v: 0.04 }], rate: 3, ev: [["bird", 6], ["cuckoo", 1]] },
    space: { beds: [{ n: "brown", fr: 160, v: 0.14 }], drones: [55, 82.4, 110.1], rate: 5, ev: [["shimmer", 1]] }
  },
  startScape(k) {
    this.stopScape(); this.o.scape = k; if (k === "none") return;
    const ctx = this.unlock(), def = this.SCAPE_DEF[k]; if (!def) return;
    const n = { nodes: [], k }, keep = (x) => (n.nodes.push(x), x);
    const fade = keep(ctx.createGain()); fade.gain.value = 0.0001; fade.gain.exponentialRampToValueAtTime(1, this.now() + 2.5); fade.connect(this.buses.scape); n.fade = fade;
    def.beds.forEach((b) => this.bed(fade, keep, b));
    (def.drones || []).forEach((f) => { const os = keep(ctx.createOscillator()); os.frequency.value = f; const g = keep(ctx.createGain()); g.gain.value = 0.03; os.connect(g).connect(fade); os.start(); });
    if (def.ev || def.tick) {
      const total = (def.ev || []).reduce((s, e) => s + e[1], 0);
      n.timer = setInterval(() => {
        if (!this.scape || this.scape !== n) return;
        const t = this.now() + 0.05;
        if (def.tick) def.tick(fade, t);
        if (def.ev && Math.random() < (def.rate || 6) / 60 * 0.5) { let r = Math.random() * total; for (const [name, w] of def.ev) { if ((r -= w) <= 0) { this.EVENTS[name](fade, t); break; } } }
      }, 500);
    }
    this.scape = n; this.o.scapeOn = true;
  },
  stopScape() {
    const n = this.scape; this.scape = null; this.o.scapeOn = false; if (!n) return;
    clearInterval(n.timer);
    const t = this.now(); n.fade.gain.cancelScheduledValues(t); n.fade.gain.setValueAtTime(Math.max(0.0001, n.fade.gain.value), t); n.fade.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
    setTimeout(() => n.nodes.forEach((x) => { try { x.stop && x.stop(); x.disconnect(); } catch {} }), 1700);
  },

  /* ---------- 60 BPM baroque pad (Pachelbel-style progression, public domain) ---------- */
  CHORDS: [[146.8, 185, 220], [110, 138.6, 164.8], [123.5, 146.8, 185], [92.5, 138.6, 185], [98, 123.5, 146.8], [73.4, 110, 146.8], [98, 123.5, 146.8], [110, 138.6, 164.8]],
  startMusic() {
    const ctx = this.unlock(); this.stopMusic();
    const m = { out: ctx.createGain(), step: 0, next: this.now() + 0.1 }; m.out.gain.value = 0.0001; m.out.gain.exponentialRampToValueAtTime(1, this.now() + 3);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1800; m.out.connect(lp).connect(this.buses.music);
    // gentle feedback delay as a cheap hall
    const dl = ctx.createDelay(1); dl.delayTime.value = 0.33; const fb = ctx.createGain(); fb.gain.value = 0.35; m.out.connect(dl).connect(fb).connect(dl); fb.connect(lp);
    const note = (f, t, dur, vol, type = "triangle", pan = 0) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.4, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      let dst = m.out; if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; p.connect(m.out); dst = p; }
      o.connect(g).connect(dst); o.start(t); o.stop(t + dur + 0.05);
    };
    const tick = () => {
      while (m.next < this.now() + 0.6) {
        const bar = Math.floor(m.step / 4) % 8, beat = m.step % 4, ch = this.CHORDS[bar], t = m.next;
        if (this.o.musicStyle === "harpsi") { // harpsichord: plucked chord on 1, walking bass, two-voice arpeggio in eighths
          const pluck = (f, tt, vol, pan) => { const o = ctx.createOscillator(), g = ctx.createGain(), lpf = ctx.createBiquadFilter(); o.type = "sawtooth"; o.frequency.value = f; lpf.type = "lowpass"; lpf.frequency.setValueAtTime(4200, tt); lpf.frequency.exponentialRampToValueAtTime(500, tt + 0.6);
            g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(vol, tt + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, tt + 1.1);
            let dst = m.out; if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; p.connect(m.out); dst = p; } o.connect(lpf).connect(g).connect(dst); o.start(tt); o.stop(tt + 1.2); };
          const nxt = this.CHORDS[(bar + 1) % 8], bass = [ch[0] / 2, ch[1] / 2, ch[2] / 2, (ch[0] + nxt[0]) / 4][beat];
          pluck(bass, t, 0.05, -0.2);
          if (beat === 0) ch.forEach((f, i) => pluck(f, t + i * 0.03, 0.018, 0.2));
          const up = [ch[0] * 2, ch[1] * 2, ch[2] * 2, ch[0] * 4, ch[2] * 2, ch[1] * 2, ch[0] * 2, ch[1] * 2];
          pluck(up[(beat * 2) % 8], t, 0.022, 0.35); pluck(up[(beat * 2 + 1) % 8], t + 0.5, 0.018, 0.35);
        } else {
          if (beat === 0) { ch.forEach((f, i) => note(f, t, 4.2, 0.05, "sine", (i - 1) * 0.4)); note(ch[0] / 2, t, 4, 0.07, "sine"); }
          const arp = [ch[0] * 2, ch[1] * 2, ch[2] * 2, ch[1] * 2][beat];
          note(arp, t, 0.9, 0.035, "triangle", beat % 2 ? 0.3 : -0.3);
          if (Math.random() < 0.25) note(arp * 2, t + 0.5, 0.6, 0.015, "sine", R(-0.6, 0.6));
        }
        m.step++; m.next += 1; // 60 BPM
      }
    };
    tick(); m.timer = setInterval(tick, 200); this.music = m; this.o.musicOn = true;
  },
  stopMusic() {
    const m = this.music; this.music = null; this.o.musicOn = false; if (!m) return;
    clearInterval(m.timer); const t = this.now(); m.out.gain.cancelScheduledValues(t); m.out.gain.setValueAtTime(Math.max(0.0001, m.out.gain.value), t); m.out.gain.exponentialRampToValueAtTime(0.0001, t + 2);
    setTimeout(() => { try { m.out.disconnect(); } catch {} }, 2500);
  },

  /* ---------- game sounds ---------- */
  sfx(kind) {
    if (!this.ctx || !window.SFX_ON) return;
    const t = this.now() + 0.01, out = this.buses.fx, c = (o) => this.chirp(out, o);
    if (kind === "flip") this.burst(out, { t, f: "bandpass", fr: 2500, q: 1.5, dur: 0.08, vol: 0.12, atk: 0.003 });
    else if (kind === "good") { c({ type: "triangle", f0: 660, t, dur: 0.15, vol: 0.1 }); c({ type: "triangle", f0: 990, t: t + 0.09, dur: 0.25, vol: 0.1 }); }
    else if (kind === "bad") { c({ type: "sawtooth", f0: 220, f2: 140, t, dur: 0.35, vol: 0.05, bp: 700 }); }
    else if (kind === "match") [523, 659, 784].forEach((f, i) => c({ type: "triangle", f0: f, t: t + i * 0.07, dur: 0.3, vol: 0.08 }));
    else if (kind === "win") [523, 659, 784, 1047, 784, 1047].forEach((f, i) => c({ type: "square", f0: f, t: t + i * 0.11, dur: 0.22, vol: 0.04 }));
    else if (kind === "boing") c({ type: "sine", f0: 180, f1: 520, f2: 260, t, dur: 0.4, vol: 0.12, vib: 14, vibD: 40 });
    else if (kind === "level") [392, 523, 659, 784, 1047].forEach((f, i) => c({ type: "triangle", f0: f, t: t + i * 0.09, dur: 0.4, vol: 0.08 }));
    else if (kind === "bell") [1, 2.76, 5.4].forEach((m, i) => c({ f0: 528 * m, t, dur: 3 / (i + 1), vol: 0.08 / (i + 1) }));
    else if (kind === "tick") c({ f0: 1800, t, dur: 0.03, vol: 0.04 });
  }
};
window.Snd = Snd;
