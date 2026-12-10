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
