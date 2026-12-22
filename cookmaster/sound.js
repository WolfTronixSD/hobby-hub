// Sound: synthesized bark, own recorded bark, background music (WebAudio, original tunes), read-aloud (speechSynthesis).
(function () {
  const S = (window.SND = {});
  let ctx = null;
  const ac = () => (ctx = ctx || new (window.AudioContext || window.webkitAudioContext)());
  S.ctx = ac;
  S.muted = localStorage.getItem("cm.mute") === "1";
  S.setMute = (m) => { S.muted = m; localStorage.setItem("cm.mute", m ? "1" : "0"); if (m) { S.stopMusic(); S.shutUp(); } };

  // ---------- tiny IndexedDB for blobs (bark recording, photos) ----------
  const idb = () => new Promise((res, rej) => { const r = indexedDB.open("cookmaster", 1); r.onupgradeneeded = () => r.result.createObjectStore("blobs"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  S.put = async (k, v) => { const db = await idb(); return new Promise((res) => { const t = db.transaction("blobs", "readwrite"); t.objectStore("blobs").put(v, k); t.oncomplete = res; }); };
  S.get = async (k) => { const db = await idb(); return new Promise((res) => { const q = db.transaction("blobs").objectStore("blobs").get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }); };
  S.del = async (k) => { const db = await idb(); return new Promise((res) => { const t = db.transaction("blobs", "readwrite"); t.objectStore("blobs").delete(k); t.oncomplete = res; }); };

  // ---------- synthesized bark ----------
  function synthBark(t0, pitch) {
    const c = ac(), g = c.createGain(), o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter();
    o.type = "sawtooth"; o2.type = "square";
    o.frequency.setValueAtTime(520 * pitch, t0); o.frequency.exponentialRampToValueAtTime(230 * pitch, t0 + 0.16);
    o2.frequency.setValueAtTime(260 * pitch, t0); o2.frequency.exponentialRampToValueAtTime(120 * pitch, t0 + 0.16);
    f.type = "bandpass"; f.frequency.setValueAtTime(1400, t0); f.frequency.exponentialRampToValueAtTime(600, t0 + 0.16); f.Q.value = 1.2;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.6, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
    // noise for breath
    const n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * 0.2, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    n.buffer = b; const ng = c.createGain(); ng.gain.value = 0.25;
    o.connect(f); o2.connect(f); n.connect(ng); ng.connect(f); f.connect(g); g.connect(c.destination);
    o.start(t0); o2.start(t0); n.start(t0); o.stop(t0 + 0.22); o2.stop(t0 + 0.22); n.stop(t0 + 0.22);
  }
  let ownBark = null; // object URL
  S.loadOwnBark = async () => { const b = await S.get("bark"); ownBark = b ? URL.createObjectURL(b) : null; return !!ownBark; };
  S.hasOwnBark = () => !!ownBark;
  S.bark = (times = 2) => {
    if (S.muted) return;
    if (ownBark) { const a = new Audio(ownBark); a.play().catch(() => {}); return; }
    const c = ac(); if (c.state === "suspended") c.resume();
    const p = 0.9 + Math.random() * 0.25;
    for (let i = 0; i < times; i++) synthBark(c.currentTime + 0.05 + i * 0.28, p);
  };
  S.quak = () => {
    if (S.muted) return; const c = ac(); if (c.state === "suspended") c.resume();
    [0, 0.32].forEach((d) => { const t = c.currentTime + 0.05 + d, o = c.createOscillator(), l = c.createOscillator(), lg = c.createGain(), f = c.createBiquadFilter(), g = c.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(180, t); o.frequency.linearRampToValueAtTime(140, t + 0.22);
      l.frequency.value = 38; lg.gain.value = 60; l.connect(lg); lg.connect(o.frequency);
      f.type = "bandpass"; f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(1100, t + 0.2); f.Q.value = 4;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      o.connect(f); f.connect(g); g.connect(c.destination); o.start(t); l.start(t); o.stop(t + 0.27); l.stop(t + 0.27); });
  };
  S.ding = () => {
    if (S.muted) return; const c = ac(), t = c.currentTime;
    [880, 1320, 1760].forEach((fr, i) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = fr; o.type = "sine"; g.gain.setValueAtTime(0.0001, t + i * 0.12); g.gain.exponentialRampToValueAtTime(0.3, t + i * 0.12 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 0.5); o.connect(g); g.connect(c.destination); o.start(t + i * 0.12); o.stop(t + i * 0.12 + 0.6); });
  };
  // ---------- Glocken & Klingeln (synthesized, original) ----------
  // strike(): one metal hit made of partials [ratio, gain, decay]
  const strike = (c, t, f, parts, vol = 0.3, dest) => {
    const out = dest || c.destination;
    parts.forEach(([r, g, d]) => { const o = c.createOscillator(), e = c.createGain(); o.type = "sine"; o.frequency.value = f * r;
      e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(vol * g, t + 0.006); e.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(e); e.connect(out); o.start(t); o.stop(t + d + 0.05); });
  };
  const noiseBurst = (c, t, len, freq, q, vol) => {
    const n = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * len)), c.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = n; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol;
    s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
  };
  const CHURCH = [[0.5, 0.6, 4.5], [1, 1, 3.5], [1.19, 0.5, 2.6], [1.5, 0.35, 2.2], [2, 0.45, 1.8], [2.51, 0.2, 1.2], [2.99, 0.15, 1], [4.07, 0.08, 0.6]];
  const GLOCK = [[1, 1, 1.2], [2.76, 0.25, 0.5], [5.4, 0.1, 0.25]];
  const BOWL = [[1, 1, 7], [2.71, 0.45, 5], [5.15, 0.2, 3], [8.4, 0.08, 2]];
  const HOTEL = [[1, 1, 2.2], [2.32, 0.5, 1.4], [4.25, 0.25, 0.8], [6.8, 0.1, 0.4]];
  // ---------- real church bells: recordings (Wikimedia Commons, CC0) with a physical-model fallback ----------
  // Recordings live in snd/ (credits in snd/CREDITS.md). If a file can't load, a modelled bell plays instead:
  // real bell partials (hum, prime, minor tierce, quint, nominal, superquint …), each a slightly detuned pair that
  // "warbles" like cast bronze, a clapper hit, swinging strikes that build up and ring out, and church-tower reverb.
  const REAL = {
    sinzheim: { src: "snd/kirchenglocke-sinzheim.mp3", vol: 1, room: 3.2,
      bells: [{ f: 294, every: 1.62, start: 0, n: 7 }, { f: 349, every: 1.41, start: 0.55, n: 8 }, { f: 392, every: 1.27, start: 1.1, n: 9 }] },
    halberstung: { src: "snd/glocke-halberstung.mp3", vol: 1, room: 1.6,
      bells: [{ f: 784, every: 0.86, start: 0, n: 10 }] },
  };
  // [ratio to strike note, gain, decay seconds] – typical tuning of a German minor-third church bell
  const BELL_PARTS = [[0.5, 0.32, 9], [1, 0.42, 6.5], [1.183, 0.55, 5], [1.506, 0.14, 2.6], [2, 1, 4.2], [2.514, 0.42, 2.6], [2.662, 0.2, 1.8], [3.011, 0.26, 2], [4.166, 0.16, 1.2], [5.433, 0.1, 0.8], [6.796, 0.06, 0.5]];
  const bufCache = {}; let curBell = null;
  const strikeBuf = (c, f, big) => { // one clapper strike, rendered once per pitch
    const key = f + ":" + c.sampleRate; if (bufCache[key]) return bufCache[key];
    const sr = c.sampleRate, len = Math.floor(sr * (big ? 9 : 5)), b = c.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      BELL_PARTS.forEach(([r, g, dec], k) => {
        const fr = f * r; if (fr > sr / 2.2) return;
        const beat = 0.35 + ((k * 7) % 5) * 0.28, ph1 = Math.random() * 6.28, ph2 = Math.random() * 6.28, w1 = 2 * Math.PI * fr / sr, w2 = 2 * Math.PI * (fr + beat) / sr;
        const dk = (big ? dec : dec * 0.6), tau = 1 / (dk * sr / 6.9), att = Math.floor(sr * 0.002);
        const mul = Math.exp(-tau), b2 = ch ? 0.8 : 0.6; let e = 1;
        for (let i = 0; i < len; i++, e *= mul) { if (e < 1e-4) break; d[i] += g * e * (i < att ? i / att : 1) * (Math.sin(ph1 + w1 * i) + b2 * Math.sin(ph2 + w2 * i)); }
      });
      const hit = Math.floor(sr * 0.03); // metallic clapper click
      for (let i = 0; i < hit; i++) d[i] += (Math.random() * 2 - 1) * 0.5 * Math.pow(1 - i / hit, 4);
      let m = 0; for (let i = 0; i < len; i++) m = Math.max(m, Math.abs(d[i])); for (let i = 0; i < len; i++) d[i] /= m || 1;
    }
    return (bufCache[key] = b);
  };
  const reverb = (c, secs) => { const key = "rv" + secs; if (bufCache[key]) return bufCache[key];
    const sr = c.sampleRate, len = Math.floor(sr * secs), b = c.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6) * (i < sr * 0.012 ? 0.2 : 1); }
    return (bufCache[key] = b); };
  const modelBell = (c, t, def, out) => {
    const dry = c.createGain(), wet = c.createGain(), cv = c.createConvolver(), lp = c.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 5200; cv.buffer = reverb(c, def.room); dry.gain.value = 1.4; wet.gain.value = 0.8;
    lp.connect(dry); lp.connect(cv); cv.connect(wet); dry.connect(out); wet.connect(out);
    def.bells.forEach((bl, j) => { const buf = strikeBuf(c, bl.f, def.bells.length > 1);
      const pan = c.createStereoPanner ? c.createStereoPanner() : null; if (pan) { pan.pan.value = def.bells.length > 1 ? (j - 1) * 0.45 : 0; pan.connect(lp); }
      for (let i = 0; i < bl.n; i++) { // swing builds up, then the bell is stopped and rings out
        const s = c.createBufferSource(), g = c.createGain(), up = Math.min(1, 0.35 + i * 0.22), lr = i % 2 ? 0.82 : 1;
        s.buffer = buf; s.playbackRate.value = 1 + (Math.random() - 0.5) * 0.002; g.gain.value = 0.26 * up * lr / Math.sqrt(def.bells.length);
        s.connect(g); g.connect(pan || lp); s.start(t + bl.start + i * bl.every + (Math.random() - 0.5) * 0.05);
      } });
  };
  const realBell = (c, t, id) => {
    const def = REAL[id], out = c.createGain(); out.connect(c.destination);
    if (curBell) { try { curBell.gain.setTargetAtTime(0, c.currentTime, 0.15); } catch (e) {} }
    curBell = out;
    const fallback = () => modelBell(c, Math.max(t, c.currentTime + 0.02), def, out);
    if (def.buf === false || !window.fetch) return fallback();
    const go = (buf) => { if (curBell !== out) return; const s = c.createBufferSource(); s.buffer = buf; out.gain.value = def.vol; s.connect(out); s.start(Math.max(t, c.currentTime + 0.02)); };
    if (def.buf) return go(def.buf);
    fetch(def.src).then((r) => { if (!r.ok) throw 0; return r.arrayBuffer(); })
      .then((a) => new Promise((res, rej) => { const p = c.decodeAudioData(a, res, rej); if (p && p.then) p.then(res, rej); }))
      .then((buf) => { def.buf = buf; go(buf); }).catch(() => { def.buf = false; fallback(); });
  };
  S.stopBell = () => { if (curBell && ctx) { try { curBell.gain.setTargetAtTime(0, ctx.currentTime, 0.1); } catch (e) {} curBell = null; } };
  S.BELLS = {
    ding: { name: "✨ Ding-Ding (Standard)", play: (c, t) => [880, 1320, 1760].forEach((f, i) => strike(c, t + i * 0.12, f, [[1, 1, 0.5]], 0.3)) },
    kirche: { name: "⛪ Kirchenglocke Sinzheim", play: (c, t) => realBell(c, t, "sinzheim") },
    halberstung: { name: "🐸 Halberstunger Kapellenglocke", play: (c, t) => realBell(c, t, "halberstung") },
    westminster: { name: "🕰️ Turmuhr-Gong", play: (c, t) => [[659, 0], [523, 0.6], [587, 1.2], [392, 1.8], [392, 2.8], [587, 3.4], [659, 4], [523, 4.6]].forEach(([f, d]) => strike(c, t + d, f, CHURCH.slice(1), 0.22)) },
    kuh: { name: "🐄 Kuhglocke vom Schwarzwald", play: (c, t) => { [0, 0.42, 0.62, 1.05, 1.25].forEach((d) => { [540, 800].forEach((f) => { const o = c.createOscillator(), bp = c.createBiquadFilter(), g = c.createGain(); o.type = "square"; o.frequency.value = f + (Math.random() - 0.5) * 6; bp.type = "bandpass"; bp.frequency.value = 2640; bp.Q.value = 1.2; g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.22, t + d + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.55); o.connect(bp); bp.connect(g); g.connect(c.destination); o.start(t + d); o.stop(t + d + 0.6); }); }); } },
    wecker: { name: "⏰ Alter Küchenwecker", play: (c, t) => { for (let i = 0; i < 36; i++) strike(c, t + i * 0.055, 2350 + (i % 2) * 90, [[1, 1, 0.09], [1.48, 0.5, 0.06]], 0.18); } },
    fahrrad: { name: "🚲 Fahrradklingel", play: (c, t) => [0, 0.35].forEach((d) => { for (let i = 0; i < 4; i++) strike(c, t + d + i * 0.045, 2093, [[1, 1, 0.9], [1.54, 0.45, 0.6], [2.9, 0.2, 0.3]], 0.16); }) },
    hotel: { name: "🛎️ Hotel-Tischglocke", play: (c, t) => [0, 0.5].forEach((d) => strike(c, t + d, 1568, HOTEL, 0.28)) },
    glockenspiel: { name: "🎶 Glockenspiel „Essen isch fertig!“", play: (c, t) => [[784, 0], [988, 0.18], [1175, 0.36], [1568, 0.54], [1175, 0.9], [1568, 1.08]].forEach(([f, d]) => strike(c, t + d, f, GLOCK, 0.3)) },
    schlitten: { name: "🛷 Schlittenglöckle (Weihnachten)", play: (c, t) => { for (let i = 0; i < 14; i++) { const d = i * 0.13 + (i % 2) * 0.03; noiseBurst(c, t + d, 0.12, 6500 + Math.random() * 1500, 8, 0.9); strike(c, t + d, 3150 + Math.random() * 300, [[1, 1, 0.15], [1.41, 0.6, 0.1]], 0.07); } } },
    tannenbaum: { name: "🎄 Glockenspiel „O Tannenbaum“", play: (c, t) => [[587, 0], [784, 0.42], [784, 0.74], [784, 0.9], [880, 1.32], [988, 1.74], [988, 2.06], [988, 2.22], [880, 2.64], [988, 3.06], [1047, 3.48], [740, 3.9], [880, 4.32], [784, 4.74]].forEach(([f, d]) => strike(c, t + d, f, GLOCK, 0.28)) },
    schale: { name: "🧘 Klangschale (ganz entspannt)", play: (c, t) => strike(c, t, 262, BOWL, 0.3) },
    frosch: { name: "🐸 Fröschedorf-Glöckle (mit Quak)", play: (c, t) => { [0, 0.2, 0.4].forEach((d, i) => strike(c, t + d, [1047, 1319, 1568][i], GLOCK, 0.28)); setTimeout(() => S.quak(), 900); } },
  };
  S.bellName = localStorage.getItem("cm.bell") || "ding";
  S.setBell = (k) => { if (S.BELLS[k]) { S.bellName = k; localStorage.setItem("cm.bell", k); } };
  S.bell = (k) => { if (S.muted) return; const c = ac(); if (c.state === "suspended") c.resume(); S.stopBell(); (S.BELLS[k || S.bellName] || S.BELLS.ding).play(c, c.currentTime + 0.03); };
  S.pop = () => { if (S.muted) return; const c = ac(), t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(400, t); o.frequency.exponentialRampToValueAtTime(900, t + 0.08); g.gain.setValueAtTime(0.2, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.12); };

  // ---------- record own bark ----------
  let rec = null, chunks = [];
  S.recStart = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunks = []; rec = new MediaRecorder(stream);
    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.start();
    return new Promise((res) => {
      rec.onstop = async () => { stream.getTracks().forEach((t) => t.stop()); const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" }); await S.put("bark", blob); await S.loadOwnBark(); res(blob); };
      setTimeout(() => rec && rec.state === "recording" && rec.stop(), 4000);
    });
  };
  S.recStop = () => rec && rec.state === "recording" && rec.stop();
  S.saveBarkFile = async (file) => { await S.put("bark", file); await S.loadOwnBark(); };
  S.clearBark = async () => { await S.del("bark"); ownBark = null; };

  // ---------- music: small step sequencer with original melodies ----------
  const N = (n) => 440 * Math.pow(2, (n - 69) / 12); // MIDI to Hz
  const STYLES = {
    polka: { name: "🍺 Biergarten-Polka", bpm: 132, swing: 0,
      // [bass, chord root, melody] per 8th note, 0 = rest. Original tune in F major.
      bass: [41, 0, 48, 0, 41, 0, 48, 0, 46, 0, 53, 0, 48, 0, 43, 0],
      chord: [[0], [65, 69, 72], [0], [65, 69, 72], [0], [65, 69, 72], [0], [65, 69, 72], [0], [70, 74, 77], [0], [70, 74, 77], [0], [67, 72, 76], [0], [67, 70, 76]],
      mel: [77, 76, 77, 81, 79, 77, 76, 74, 82, 81, 79, 77, 76, 79, 77, 0, 72, 74, 76, 77, 79, 81, 82, 81, 79, 77, 74, 76, 77, 0, 77, 0],
      lead: "accordion" },
    fiesta: { name: "🌮 Taco-Fiesta", bpm: 108, swing: 0,
      bass: [45, 0, 0, 52, 0, 45, 52, 0, 43, 0, 0, 50, 0, 43, 50, 0],
      chord: [[0], [69, 73, 76], [0], [69, 73, 76], [69, 73, 76], [0], [69, 73, 76], [0], [0], [67, 71, 74], [0], [67, 71, 74], [67, 71, 74], [0], [67, 71, 74], [0]],
      mel: [76, 0, 78, 76, 73, 0, 71, 69, 71, 0, 74, 71, 67, 0, 69, 71, 73, 76, 78, 0, 81, 78, 76, 73, 74, 71, 67, 0, 69, 0, 0, 0],
      lead: "trumpet" },
    lounge: { name: "🌊 Mission Beach Chill", bpm: 84, swing: 0.12,
      bass: [38, 0, 0, 0, 45, 0, 0, 0, 43, 0, 0, 0, 41, 0, 40, 0],
      chord: [[62, 65, 69, 72], [0], [0], [0], [0], [0], [0], [0], [67, 71, 74, 77], [0], [0], [0], [65, 69, 72, 76], [0], [0], [0]],
      mel: [74, 0, 0, 72, 69, 0, 0, 0, 71, 0, 72, 74, 0, 0, 0, 0, 77, 0, 76, 74, 72, 0, 0, 69, 72, 0, 0, 0, 0, 0, 0, 0],
      lead: "keys" }
  };
  S.STYLES = STYLES;
  let mus = null;
  S.style = localStorage.getItem("cm.music") || "polka";
  S.playing = () => !!mus;
  function note(c, dest, t, f, dur, type, vol, opts = {}) {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = f;
    if (opts.detune) { const o2 = c.createOscillator(); o2.type = type; o2.frequency.value = f; o2.detune.value = opts.detune; o2.connect(g); o2.start(t); o2.stop(t + dur + 0.05); }
    if (opts.vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.5; lg.gain.value = opts.vib; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur + 0.05); }
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + (opts.att || 0.01)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
  }
  function drum(c, dest, t, kind) {
    if (kind === "k") { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); o.connect(g); g.connect(dest); o.start(t); o.stop(t + 0.22); return; }
    const n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * 0.08, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    n.buffer = b; const f = c.createBiquadFilter(); f.type = "highpass"; f.frequency.value = kind === "h" ? 7000 : 1800; const g = c.createGain();
    g.gain.setValueAtTime(kind === "h" ? 0.08 : 0.18, t); g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === "h" ? 0.05 : 0.12));
    n.connect(f); f.connect(g); g.connect(dest); n.start(t); n.stop(t + 0.1);
  }
  S.startMusic = (style) => {
    if (S.muted) return;
    S.stopMusic(); if (style) { S.style = style; localStorage.setItem("cm.music", style); }
    const c = ac(); if (c.state === "suspended") c.resume();
    const st = STYLES[S.style] || STYLES.polka, master = c.createGain(); master.gain.value = 0.18; master.connect(c.destination);
    const step = 60 / st.bpm / 2; let i = 0, next = c.currentTime + 0.1;
    const tick = () => {
      while (next < c.currentTime + 0.25) {
        const t = next + (i % 2 ? st.swing * step : 0), b = st.bass[i % 16], ch = st.chord[i % 16], m = st.mel[i % 32];
        if (b) note(c, master, t, N(b), step * 1.6, "triangle", 0.5);
        if (ch && ch[0]) ch.forEach((n) => note(c, master, t, N(n), st.lead === "keys" ? step * 7 : step * 0.7, st.lead === "keys" ? "sine" : "square", st.lead === "keys" ? 0.06 : 0.035, { att: st.lead === "keys" ? 0.08 : 0.005 }));
        if (m) {
          if (st.lead === "accordion") note(c, master, t, N(m), step * 0.95, "sawtooth", 0.06, { detune: 9, vib: 4 });
          else if (st.lead === "trumpet") note(c, master, t, N(m), step * 0.9, "sawtooth", 0.07, { vib: 6, att: 0.03 });
          else note(c, master, t, N(m), step * 2.5, "triangle", 0.12, { att: 0.02 });
        }
        if (st.lead !== "keys") { if (i % 4 === 0) drum(c, master, t, "k"); if (i % 4 === 2) drum(c, master, t, "s"); }
        else { if (i % 8 === 0) drum(c, master, t, "k"); }
        drum(c, master, t, "h");
        next += step; i++;
      }
    };
    tick(); mus = { iv: setInterval(tick, 60), master };
  };
  S.stopMusic = () => { if (!mus) return; clearInterval(mus.iv); try { mus.master.gain.setTargetAtTime(0, ac().currentTime, 0.1); } catch (e) {} mus = null; };

  // ---------- voice ----------
  S.voiceName = localStorage.getItem("cm.voice") || "";
  S.rate = parseFloat(localStorage.getItem("cm.rate") || "1");
  S.voices = (lang = "de") => !window.speechSynthesis ? [] : speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang));
  S.say = (text, lang = "de", onend) => {
    if (S.muted || !window.speechSynthesis || !window.SpeechSynthesisUtterance) { if (onend) setTimeout(onend, Math.min(6000, 600 + String(text || "").length * 55)); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[🐶🐾🦴🍺🌮]/gu, ""));
    const vs = S.voices(lang);
    u.voice = vs.find((v) => v.name === S.voiceName) || vs.find((v) => /Anna|Helena|Katja|Google Deutsch|Petra|Markus/i.test(v.name)) || vs[0] || null;
    u.lang = lang === "de" ? "de-DE" : lang === "es" ? "es-MX" : "en-US"; u.rate = S.rate; u.pitch = 1;
    if (onend) u.onend = onend;
    speechSynthesis.speak(u);
  };
  S.shutUp = () => { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} };
  S.speaking = () => { try { return !!(window.speechSynthesis && speechSynthesis.speaking); } catch (e) { return false; } };
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => {};
  // Some phones / in-app browsers (WhatsApp, Facebook) lack audio or speech: a sound must never break a button.
  Object.keys(S).forEach((k) => { const f = S[k]; if (typeof f !== "function") return;
    S[k] = function () { try { const r = f.apply(this, arguments); if (r && typeof r.catch === "function") r.catch(() => {}); return r; } catch (e) { console.warn("SND." + k, e); } }; });
})();
