// Superlearning Alpha v1.6: Ham Radio Academy. The official US amateur radio exam question pools
// (NCVEC, public domain): Technician 2026-2030, General 2023-2027, Amateur Extra 2024-2028.
// Pools are loaded on demand from ham/*.json and become normal decks (progress, mistakes, car mode all work).
const HAM_CLASSES = {
  tech: { emoji: "📻", en: "Technician", de: "Technician", color: "#46e0c8", lvl: 1 },
  general: { emoji: "🌍", en: "General", de: "General", color: "#ffc65c", lvl: 2 },
  extra: { emoji: "🏆", en: "Amateur Extra", de: "Amateur Extra", color: "#ff7aa8", lvl: 3 }
};
S.ham = Object.assign({ k: "tech", loaded: [], call: "", exams: [], timed: true }, S.ham || {});
Object.assign(BADGES, {
  hamtech: ["📻", "Passed a Technician practice exam", "Technician-Probeprüfung bestanden"],
  hamgen: ["🌍", "Passed a General practice exam", "General-Probeprüfung bestanden"],
  hamextra: ["🏆", "Passed an Extra practice exam", "Extra-Probeprüfung bestanden"],
  ham100: ["🎙️", "100 ham radio questions", "100 Amateurfunk-Fragen"]
});
Object.assign(MODE_NAME, { ham: ["📻", "Ham practice", "Amateurfunk-Training"], exam: ["📝", "Practice exam", "Probeprüfung"] });

const Ham = {
  data: {}, waiting: {},
  deckId: (k) => "ham-" + k,
  deck(k) { return deckById(this.deckId(k)); },
  load(k) {
    if (this.data[k]) return Promise.resolve(this.data[k]);
    if (this.waiting[k]) return this.waiting[k];
    return (this.waiting[k] = fetch(`ham/${k}.json?v=1.6.0`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((d) => {
      this.data[k] = d; const C = HAM_CLASSES[k];
      const deck = { id: this.deckId(k), name: `${C.en} · Ham radio ${d.pool}`, emoji: C.emoji, fl: "en-US", bl: "en-US", ham: k, src: `NCVEC ${d.pool} pool`,
        cards: d.q.map(([id, q, ans, ok, fig, ref]) => ({ f: q, b: ans[ok], c: ans.filter((_, i) => i !== ok), ord: ans, id, fig, ref, sub: id.slice(0, 2), grp: id.slice(0, 3) })) };
      const old = BUILTIN_DECKS.findIndex((x) => x.id === deck.id); if (old >= 0) BUILTIN_DECKS.splice(old, 1, deck); else BUILTIN_DECKS.push(deck);
      BUILTIN_SUBJ[deck.id] = "radio";
      if (!S.ham.loaded.includes(k)) { S.ham.loaded.push(k); save(); }
      return d;
    }).finally(() => { delete this.waiting[k]; }));
  },
  cardsOf(k, sub) { const d = this.deck(k); return d ? d.cards.filter((c) => !sub || c.sub === sub) : []; },
  known(k, cards) { const d = this.deck(k); if (!d || !cards.length) return 0; const P = progOf(d), F = Fails.box(d); return cards.filter((c) => P[c.f] && P[c.f].reps > 0 && !F[c.f]).length / cards.length; },
  readiness(k) { const D = this.data[k]; if (!D) return 0; return D.subs.reduce((s, [sub, , n]) => s + n * this.known(k, this.cardsOf(k, sub)), 0) / D.n; },
  // smart order: mistakes, then due, then new, then the rest by due date
  smart(k, cards, n) {
    const d = this.deck(k), P = progOf(d), F = Fails.box(d), now = Date.now();
    const fail = cards.filter((c) => F[c.f]), due = cards.filter((c) => !F[c.f] && P[c.f] && P[c.f].due <= now), fresh = cards.filter((c) => !P[c.f]), rest = cards.filter((c) => !F[c.f] && P[c.f] && P[c.f].due > now).sort((a, b) => P[a.f].due - P[b.f].due);
    const pick = [...Loaders.shuffle(fail), ...Loaders.shuffle(due)]; return [...pick, ...Loaders.shuffle(fresh.slice(0, Math.max(0, n - pick.length))), ...rest].slice(0, n);
  },
  // a real exam takes one question from every group (T1A, T1B, ...)
  examSet(k) { const g = new Map(); this.cardsOf(k).forEach((c) => { if (!g.has(c.grp)) g.set(c.grp, []); g.get(c.grp).push(c); }); return [...g.keys()].sort().map((key) => { const l = g.get(key); return l[Math.random() * l.length | 0]; }); },
  ruleLink(ref) { const m = /97\.(\d+)/.exec(ref || ""); return m ? `https://www.ecfr.gov/current/title-47/chapter-I/subchapter-D/part-97/section-97.${m[1]}` : ""; },
  newCall() { const L = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", P = ["K", "W", "N", "KA", "KB", "KC", "KD", "KE", "KF", "KG", "KI", "KJ", "KK", "WA", "WB"]; return P[Math.random() * P.length | 0] + "6" + Array.from({ length: 3 }, () => L[Math.random() * 26 | 0]).join(""); },
  phonetic(call) { const N = { A: "Alfa", B: "Bravo", C: "Charlie", D: "Delta", E: "Echo", F: "Foxtrot", G: "Golf", H: "Hotel", I: "India", J: "Juliett", K: "Kilo", L: "Lima", M: "Mike", N: "November", O: "Oscar", P: "Papa", Q: "Quebec", R: "Romeo", S: "Sierra", T: "Tango", U: "Uniform", V: "Victor", W: "Whiskey", X: "X-ray", Y: "Yankee", Z: "Zulu", 0: "Zero", 1: "One", 2: "Two", 3: "Three", 4: "Four", 5: "Five", 6: "Six", 7: "Seven", 8: "Eight", 9: "Niner" }; return call.split("").map((c) => N[c] || c).join(" "); }
};
window.Ham = Ham;
if (!S.ham.call) { S.ham.call = Ham.newCall(); save(); }

/* ---------- radio sounds: Morse code beeps and a burst of static ---------- */
const MORSE = { A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..", 0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----." };
function morse(text, wpm = 22, f = 650) {
  if (!window.SFX_ON) return; const ctx = Snd.unlock(), u = 1.2 / wpm; let t = Snd.now() + 0.05;
  for (const ch of text.toUpperCase()) {
    if (ch === " ") { t += u * 4; continue; }
    for (const s of MORSE[ch] || "") { const len = s === "." ? u : u * 3, o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09, t + 0.005); g.gain.setValueAtTime(0.09, t + len - 0.005); g.gain.linearRampToValueAtTime(0, t + len);
      o.connect(g).connect(Snd.buses.fx); o.start(t); o.stop(t + len + 0.02); t += len + u; }
    t += u * 2;
  }
}
const staticBurst = () => { if (window.SFX_ON && Snd.ctx) Snd.burst(Snd.buses.fx, { t: Snd.now() + 0.01, f: "bandpass", fr: 1800, q: 0.6, dur: 0.35, vol: 0.12, atk: 0.01 }); };

/* ---------- the academy page ---------- */
const hamWave = `<svg class="hamwave" viewBox="0 0 120 60" aria-hidden="true"><path d="M60 58 L60 22 M52 58 L60 22 L68 58 M55 44 L65 44" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="60" cy="18" r="4" fill="currentColor"/><path class="w1" d="M48 10 Q44 18 48 26 M72 10 Q76 18 72 26"/><path class="w2" d="M40 4 Q33 18 40 32 M80 4 Q87 18 80 32"/><path class="w3" d="M32 -2 Q22 18 32 38 M88 -2 Q98 18 88 38"/></svg>`;
Views.ham = (el, arg = {}) => {
  if (arg.k) S.ham.k = arg.k; const k = S.ham.k, C = HAM_CLASSES[k]; $$("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.v === "cards"));
  el.innerHTML = `<section class="card hamhero">${hamWave}<div style="flex:1;min-width:0"><h1>Ham Radio Academy</h1>
      <p class="mut small">${T("All official US amateur radio exam questions, with practice exams just like the real test.", "Alle offiziellen US-Amateurfunk-Prüfungsfragen, mit Probeprüfungen wie im echten Test.")}</p>
      <button class="callsign" id="hCall" title="${T("Your practice call sign: tap to hear it", "Dein Übungsrufzeichen: antippen zum Anhören")}"><small>${T("practice call sign", "Übungsrufzeichen")}</small><b>${S.ham.call}</b></button><button class="btn sm" id="hReroll" aria-label="${T("New call sign", "Neues Rufzeichen")}">🔀</button></div></section>
    <div class="hamtabs" role="tablist">${Object.entries(HAM_CLASSES).map(([kk, c]) => `<button role="tab" aria-selected="${kk === k}" class="hamtab ${kk === k ? "on" : ""}" data-hk="${kk}" style="--hc:${c.color}"><span>${c.emoji}</span><b>${c.en}</b><small id="hr-${kk}">${Ham.data[kk] ? Math.round(Ham.readiness(kk) * 100) + "%" : "…"}</small></button>`).join("")}</div>
    <div id="hamBody"><section class="card center"><div class="spin">📡</div><p class="mut">${T("Tuning in to the question pool…", "Fragenkatalog wird empfangen…")}</p></section></div>`;
  $$("[data-hk]", el).forEach((b) => b.onclick = () => { S.ham.k = b.dataset.hk; save(); staticBurst(); go("ham"); });
  $("#hCall", el).onclick = () => { Snd.unlock(); morse(S.ham.call); setTimeout(() => Voice.say(Ham.phonetic(S.ham.call), "en-US", { force: true }), 400 + S.ham.call.length * 450); };
  $("#hReroll", el).onclick = () => { S.ham.call = Ham.newCall(); save(); Snd.unlock(); morse(S.ham.call, 28); go("ham"); };
  Object.keys(HAM_CLASSES).forEach((kk) => Ham.load(kk).then(() => { const e = $("#hr-" + kk); if (e) e.textContent = Math.round(Ham.readiness(kk) * 100) + "%"; }).catch(() => {}));
  Ham.load(k).then((D) => { if (current !== "ham" || S.ham.k !== k) return; drawHam($("#hamBody"), k, D); })
    .catch(() => { const b = $("#hamBody"); if (b) b.innerHTML = `<section class="card center"><p>📵 ${T("Could not load the question pool. Check your connection and try again.", "Fragenkatalog konnte nicht geladen werden. Prüfe die Verbindung und versuch es nochmal.")}</p><button class="btn pri" onclick="go('ham')">🔄 ${T("Retry", "Nochmal")}</button></section>`; });
};
function drawHam(box, k, D) {
  const C = HAM_CLASSES[k], d = Ham.deck(k), rd = Ham.readiness(k), nf = Fails.list(d).length, R = 2 * Math.PI * 42;
  const exams = S.ham.exams.filter((x) => x.k === k).slice(-5).reverse(), seen = Object.keys(progOf(d)).length;
  const prev = { general: "tech", extra: "general" }[k];
  box.innerHTML = `<section class="card hamclass" style="--hc:${C.color}">
      <div class="hamtop"><div class="sumring hamring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" stroke="var(--card2)" stroke-width="9" fill="none"/><circle cx="50" cy="50" r="42" stroke="${C.color}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${R}" stroke-dashoffset="${R * (1 - rd)}" transform="rotate(-90 50 50)"/></svg><b>${Math.round(rd * 100)}%</b></div>
        <div style="flex:1;min-width:0"><h2 style="margin:0">${C.emoji} ${C.en}</h2><div class="mut small">${D.pool} ${T("question pool", "Fragenkatalog")} · ${T("valid", "gültig")} ${D.valid}</div>
          <div class="mut small">📝 ${D.n} ${T("questions per exam", "Fragen pro Prüfung")} · ✅ ${T("pass with", "bestanden ab")} ${D.pass} (${Math.round(D.pass / D.n * 100)}%) · 📚 ${D.q.length} ${T("in the pool", "im Katalog")}</div>
          <div class="mut small">🎯 ${T("Readiness", "Prüfungsreife")}: ${rd >= 0.85 ? T("exam ready! 🎉", "prüfungsreif! 🎉") : rd >= 0.6 ? T("getting close", "fast da") : T("keep going", "weiter so")} · ${seen}/${D.q.length} ${T("seen", "gesehen")}</div></div></div>
      ${prev ? `<div class="mut small" style="margin-top:6px">ℹ️ ${T(`You need the ${HAM_CLASSES[prev].en} license first (both can be taken at the same exam session).`, `Zuerst brauchst du die ${HAM_CLASSES[prev].en}-Lizenz (beide gehen in derselben Prüfungssitzung).`)}</div>` : ""}
      <div class="hamacts">
        <button class="tile hamexam" id="haExam"><span class="em">📝</span><b>${T("Practice exam", "Probeprüfung")}</b><small>${D.n} ${T("questions like the real test", "Fragen wie im echten Test")}</small></button>
        <button class="tile" id="haSmart"><span class="em">🧠</span><b>${T("Learn", "Lernen")}</b><small>${T("20 questions: mistakes, due, new", "20 Fragen: Fehler, fällig, neu")}</small></button>
        <button class="tile" id="haQuick"><span class="em">⚡</span><b>${T("Quick 10", "Schnelle 10")}</b><small>${T("Random mix from the whole pool", "Zufallsmix aus dem ganzen Katalog")}</small></button>
        <button class="tile ${nf ? "hot" : ""}" id="haFails"><span class="em">🎯</span><b>${T("My mistakes", "Meine Fehler")}</b><small>${nf ? nf + " " + T("to fix", "zu beheben") : T("none yet 👍", "noch keine 👍")}</small></button>
        <button class="tile" id="haCar"><span class="em">🚗</span><b>${T("In the car", "Im Auto")}</b><small>${T("Hands-free, choices read aloud", "Freihändig, Antworten vorgelesen")}</small></button>
        <button class="tile" id="haDeck"><span class="em">🃏</span><b>${T("All questions", "Alle Fragen")}</b><small>${T("Deck, blitz, concert", "Deck, Blitz, Konzert")}</small></button>
      </div></section>
    <section class="card"><h3>📡 ${T("Topics", "Themen")} <span class="mut small">${T("tap to practice one", "antippen zum Üben")}</span></h3>
      ${D.subs.map(([sub, title, n]) => { const cs = Ham.cardsOf(k, sub), kn = Ham.known(k, cs), fl = cs.filter((c) => Fails.box(d)[c.f]).length;
        return `<button class="hamsub" data-sub="${sub}"><span class="hsid">${sub}</span><span class="hsn"><b>${title}</b><small>${cs.length} ${T("questions", "Fragen")} · ${n} ${T("on the exam", "in der Prüfung")}${fl ? ` · 🎯 ${fl}` : ""}</small><i class="bar"><i style="width:${Math.round(kn * 100)}%;background:${C.color}"></i></i></span><span class="hspct">${Math.round(kn * 100)}%</span></button>`; }).join("")}</section>
    ${exams.length ? `<section class="card"><h3>📜 ${T("Your practice exams", "Deine Probeprüfungen")}</h3><div class="list">${exams.map((x) => `<div class="li"><span>${x.pass ? "✅" : "❌"}</span><span class="f">${x.score}/${x.n} · ${Math.round(x.score / x.n * 100)}%<small class="mut"> ${new Date(x.at).toLocaleDateString(S.lang, { day: "numeric", month: "short" })}</small></span><span class="b">${x.pass ? T("PASS", "BESTANDEN") : T("not yet", "noch nicht")} · ${fmtSecs(x.secs)}</span></div>`).join("")}</div></section>` : ""}
    <section class="card mut small">🎓 ${T("Real exams are run by volunteer examiners, in person or online, often for free or about $15. No Morse code needed.", "Echte Prüfungen nehmen ehrenamtliche Prüfer ab, vor Ort oder online, oft kostenlos oder für etwa 15 $. Morsen ist nicht nötig.")} <a href="https://hamstudy.org/sessions" target="_blank" rel="noopener">${T("Find an exam session", "Prüfungstermin finden")} ↗</a> · ${T("Questions: NCVEC question pool, public domain", "Fragen: NCVEC-Fragenkatalog, gemeinfrei")} (${D.release}).</section>`;
  const run = (cards, title, extra = {}) => { if (!cards.length) return toast(T("Nothing here yet", "Hier ist noch nichts")); go("hamq", Object.assign({ k, ids: cards.map((c) => c.id), title }, extra)); };
  $("#haExam", box).onclick = () => openExamSheet(k, D);
  $("#haSmart", box).onclick = () => run(Ham.smart(k, Ham.cardsOf(k), 20), "🧠 " + T("Learn", "Lernen"));
  $("#haQuick", box).onclick = () => run(Loaders.shuffle(Ham.cardsOf(k)).slice(0, 10), "⚡ " + T("Quick 10", "Schnelle 10"));
  $("#haFails", box).onclick = () => { const L = new Set(Fails.list(d)); run(Loaders.shuffle(d.cards.filter((c) => L.has(c.f))), "🎯 " + T("My mistakes", "Meine Fehler"), { fails: true }); };
  $("#haCar", box).onclick = () => { S.deck = d.id; S.car.choices = true; save(); go("car"); };
  $("#haDeck", box).onclick = () => go("deck", d.id);
  $$("[data-sub]", box).forEach((b) => b.onclick = () => { const sub = b.dataset.sub, t = D.subs.find((x) => x[0] === sub); run(Ham.smart(k, Ham.cardsOf(k, sub), 15), `${sub} · ${t[1]}`); });
}
function openExamSheet(k, D) {
  sheet(`<h2>📝 ${HAM_CLASSES[k].en} ${T("practice exam", "Probeprüfung")}</h2>
    <p class="mut">${T(`${D.n} questions, one from each group of the pool, just like the real exam. You see your result at the end. Pass mark: ${D.pass} right.`, `${D.n} Fragen, eine aus jeder Gruppe des Katalogs, genau wie in der echten Prüfung. Das Ergebnis siehst du am Ende. Bestanden ab ${D.pass} richtigen.`)}</p>
    <div class="sw"><div><b>⏱️ ${T("Show a timer", "Timer anzeigen")}</b><div class="mut small">${T("Real exams have no strict time limit; most people need 20 to 40 minutes", "Echte Prüfungen haben kein festes Zeitlimit; meist reichen 20 bis 40 Minuten")}</div></div>${tog("exT", S.ham.timed)}</div>
    <button class="btn pri wide big" id="exGo" style="margin-top:12px">📝 ${T("Start exam", "Prüfung starten")}</button>`, (s) => {
    $("#exT", s).onclick = () => { S.ham.timed = !S.ham.timed; save(); openExamSheet(k, D); };
    $("#exGo", s).onclick = () => { closeSheet(); go("hamq", { k, ids: Ham.examSet(k).map((c) => c.id), exam: true, title: "📝 " + T("Practice exam", "Probeprüfung") }); };
  });
}

/* ---------- question screen: practice (instant feedback) and exam (result at the end) ---------- */
Views.hamq = (el, a) => {
  const k = a.k, d = Ham.deck(k), D = Ham.data[k];
  if (!d) { el.innerHTML = `<section class="card center"><div class="spin">📡</div></section>`; Ham.load(k).then(() => { if (current === "hamq") go("hamq", a); }).catch(() => go("ham")); return; }
  $$("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.v === "cards"));
  const byId = new Map(d.cards.map((c) => [c.id, c])), q = a.ids.map((id) => byId.get(id)).filter(Boolean), t0 = Date.now(), L = "ABCD";
  let i = 0, right = 0, answered = 0, combo = 0, picked = null, alive = true, tmr = null; const wrong = new Map(), ans = new Map();
  cleanup = () => { alive = false; clearInterval(tmr); document.removeEventListener("keydown", key); Voice.stop(); };
  const say = (c) => { Snd.unlock(); Voice.say(`${c.f} ... ${c.ord.map((o, j) => `${L[j]}: ${o}`).join(". ")}`, "en-US", { force: true }); };
  const figure = (c) => c.fig ? `<button class="hamfig" data-zoom="${c.fig}"><img src="ham/${c.fig}" alt="${T("Figure", "Abbildung")} ${c.fig.replace(".png", "").toUpperCase()}" loading="lazy"><small>🔍 ${T("tap to zoom", "antippen zum Vergrößern")}</small></button>` : "";
  const draw = () => {
    if (!alive) return; const c = q[i]; picked = a.exam ? ans.get(c.id) ?? null : null;
    el.innerHTML = `<div class="row sp"><button class="btn sm" id="hqBack">‹ ${HAM_CLASSES[k].en}</button><span class="pill">${esc(a.title || "📻")}</span>${a.exam ? `<span class="pill" id="hqClock">${S.ham.timed ? "⏱️ 0:00" : ""}</span>` : `<span class="combo">${combo > 1 ? "🔥×" + combo : ""}</span>`}</div>
      <div class="progress" style="margin-top:10px"><div class="bar"><i style="width:${(a.exam ? ans.size : i) / q.length * 100}%;background:${HAM_CLASSES[k].color}"></i></div></div>
      <section class="card hamq"><div class="hqhead"><span class="hqid">${c.id}</span><span class="mut small">${a.exam ? `${T("Question", "Frage")} ${i + 1} / ${q.length}` : `${i + 1} / ${q.length}`}</span><button class="btn sm" id="hqSay" aria-label="${T("Read aloud", "Vorlesen")}">🔊</button></div>
        <div class="hqtext">${esc(c.f)}</div>${figure(c)}
        <div class="hqopts">${c.ord.map((o, j) => `<button class="hqopt ${picked === j ? "sel" : ""}" data-o="${j}"><span class="hql">${L[j]}</span><span>${esc(o)}</span></button>`).join("")}</div>
        <div class="hqfoot" id="hqFoot"></div></section>
      ${a.exam ? `<div class="hqnav">${q.map((x, j) => `<button class="${j === i ? "cur" : ""} ${ans.has(x.id) ? "done" : ""}" data-j="${j}" aria-label="${T("Question", "Frage")} ${j + 1}">${j + 1}</button>`).join("")}</div>
        <div class="row" style="justify-content:space-between;margin-top:12px"><button class="btn" id="hqPrev" ${i ? "" : "disabled"}>‹ ${T("Back", "Zurück")}</button><button class="btn pri" id="hqSubmit">✅ ${T("Hand in", "Abgeben")} (${ans.size}/${q.length})</button><button class="btn" id="hqNext" ${i < q.length - 1 ? "" : "disabled"}>${T("Next", "Weiter")} ›</button></div>` : ""}`;
    $("#hqBack").onclick = () => { if (a.exam && ans.size && !confirm(T("Leave the exam? Your answers are lost.", "Prüfung verlassen? Deine Antworten gehen verloren."))) return; go("ham"); };
    $("#hqSay").onclick = () => say(c);
    $$("[data-zoom]", el).forEach((b) => b.onclick = () => sheet(`<img class="hamzoom" src="ham/${b.dataset.zoom}" alt=""><button class="btn pri wide" onclick="closeSheet()">OK</button>`));
    $$("[data-o]", el).forEach((b) => b.onclick = () => pick(+b.dataset.o));
    if (a.exam) {
      $$("[data-j]", el).forEach((b) => b.onclick = () => { i = +b.dataset.j; draw(); });
      $("#hqPrev").onclick = () => { if (i) { i--; draw(); } }; $("#hqNext").onclick = () => { if (i < q.length - 1) { i++; draw(); } };
      $("#hqSubmit").onclick = () => { const open = q.length - ans.size; if (open && !confirm(T(`${open} questions are unanswered. Hand in anyway?`, `${open} Fragen sind offen. Trotzdem abgeben?`))) return; finishExam(); };
    }
  };
  const pick = (j) => {
    const c = q[i];
    if (a.exam) { ans.set(c.id, j); Snd.sfx("tick"); if (i < q.length - 1) { setTimeout(() => { i++; draw(); }, 220); } draw(); return; }
    if (picked != null) return; picked = j; answered++; const ok = c.ord[j] === c.b;
    $$("[data-o]", el).forEach((b) => { const o = +b.dataset.o; b.disabled = true; if (c.ord[o] === c.b) b.classList.add("right"); else if (o === j) b.classList.add("wrong"); });
    grade(d, c, ok ? 2 : 0); S.stats.ham = (S.stats.ham || 0) + 1; if (S.stats.ham >= 100) badge("ham100");
    if (ok) { right++; combo++; morse(combo % 5 === 0 ? "FB" : "R", 26); buzz(10); if (combo % 5 === 0) { toast(T(`📻 FB! ${combo} in a row`, `📻 FB! ${combo} in Folge`), 1400); Confetti.burst(50); } }
    else { combo = 0; wrong.set(c.id, c); staticBurst(); buzz(40); q.splice(Math.min(i + 4, q.length), 0, c); }
    const link = Ham.ruleLink(c.ref);
    $("#hqFoot").innerHTML = `<div class="hqres ${ok ? "ok" : "no"}">${ok ? "✅ " + T("Correct!", "Richtig!") : `❌ ${T("Answer", "Antwort")} ${L[c.ord.indexOf(c.b)]}: ${esc(c.b)}`}</div>
      <div class="row"><span class="mut small">${c.ref ? "📖 " + esc(c.ref) : ""}${link ? ` · <a href="${link}" target="_blank" rel="noopener">FCC Part 97 ↗</a>` : ""}</span><button class="btn pri" id="hqGo" style="margin-left:auto">${i < q.length - 1 ? T("Next", "Weiter") + " ›" : T("Results", "Ergebnis") + " ›"}</button></div>`;
    $("#hqGo").onclick = next; $("#hqGo").focus({ preventScroll: true });
    if (ok) timers = setTimeout(() => { if (alive && picked != null && q[i] === c) next(); }, 1300);
  };
  let timers = null;
  const next = () => { clearTimeout(timers); if (!alive) return; if (i < q.length - 1) { i++; draw(); } else finishPractice(); };
  const finishPractice = () => {
    const secs = Math.round((Date.now() - t0) / 1000), pct = answered ? Math.round(right / answered * 100) : 0;
    Hist.add({ deck: d.id, name: d.name, emoji: d.emoji, mode: "ham", only: a.fails ? "fails" : "", right, total: answered, wrong: wrong.size, secs });
    addXp(right * 3 + answered); Snd.sfx(pct >= 74 ? "win" : "boing"); if (pct >= 74) Confetti.burst(120);
    resultScreen(`${pct >= 90 ? T("73 and well done!", "73 und super gemacht!") : pct >= 74 ? T("Solid copy!", "Gut empfangen!") : T("Keep practicing!", "Weiter üben!")}`, Hist.statsHtml(pct, right, answered, wrong.size, secs, right * 3 + answered, ""), [...wrong.values()].map((c) => [c, null]));
  };
  const finishExam = () => {
    clearInterval(tmr); const secs = Math.round((Date.now() - t0) / 1000); let score = 0; const bySub = {}, miss = [];
    q.forEach((c) => { const j = ans.get(c.id), ok = j != null && c.ord[j] === c.b; if (ok) score++; else miss.push([c, j]); grade(d, c, ok ? 2 : 0); (bySub[c.sub] ||= [0, 0]); bySub[c.sub][1]++; if (ok) bySub[c.sub][0]++; });
    const pass = score >= D.pass; S.ham.exams.push({ k, score, n: q.length, pass, secs, at: Date.now() }); if (S.ham.exams.length > 40) S.ham.exams.shift();
    Hist.add({ deck: d.id, name: d.name, emoji: d.emoji, mode: "exam", only: "", right: score, total: q.length, wrong: q.length - score, secs });
    addXp(score * 4 + (pass ? 50 : 0)); S.stats.ham = (S.stats.ham || 0) + q.length; save();
    if (pass) { badge({ tech: "hamtech", general: "hamgen", extra: "hamextra" }[k]); Snd.sfx("win"); Confetti.burst(240); setTimeout(() => morse("CQ CQ DE " + S.ham.call + " 73", 24), 700); }
    else { Snd.sfx("boing"); }
    const subs = D.subs.map(([s, title]) => { const v = bySub[s] || [0, 0]; return `<div class="exsub"><span class="hsid">${s}</span><span class="hsn"><small>${title}</small><i class="bar"><i style="width:${v[1] ? v[0] / v[1] * 100 : 0}%;background:${v[0] === v[1] ? "var(--good)" : v[0] ? "var(--sun)" : "var(--bad)"}"></i></i></span><b>${v[0]}/${v[1]}</b></div>`; }).join("");
    const cert = pass ? `<div class="cert"><div class="certh">📜 ${T("Practice Certificate", "Übungszertifikat")}</div><div>${T("This certifies that", "Hiermit wird bestätigt, dass")}</div><div class="certc">${S.ham.call}</div><div>${T(`passed a ${HAM_CLASSES[k].en} practice exam`, `eine ${HAM_CLASSES[k].en}-Probeprüfung bestanden hat`)}</div><div class="certs">${score}/${q.length} · ${new Date().toLocaleDateString(S.lang)}</div><small class="mut">${T("Practice only. Not an FCC document.", "Nur Übung. Kein FCC-Dokument.")}</small></div>` : "";
    resultScreen(pass ? T("PASSED! 🎉", "BESTANDEN! 🎉") : T("Not yet. You've got this!", "Noch nicht. Du schaffst das!"),
      `<div class="stamp ${pass ? "ok" : "no"}">${pass ? T("PASS", "BESTANDEN") : T("FAIL", "NICHT BESTANDEN")}</div><p style="font-size:20px">✅ ${score} / ${q.length} · ${Math.round(score / q.length * 100)}% · ${T("needed", "nötig")} ${D.pass} · ⏱️ ${fmtSecs(secs)}</p>${cert}<div class="card exsubs">${subs}</div>`, miss);
  };
  const resultScreen = (title, body, miss) => {
    el.innerHTML = `<section class="card center fadein">${mascotSVG(/PASS|BESTANDEN!|73|Solid|Gut/.test(title) ? "cool" : "happy")}<h1>${title}</h1>${body}
      ${miss.length ? `<div class="card" style="text-align:left"><h3>❌ ${T("To review", "Zum Wiederholen")} (${miss.length})</h3>${miss.map(([c, j]) => `<div class="hqrev"><b>${c.id}</b> ${esc(c.f)}<div class="mut small">${j != null ? `❌ ${L[j]}: ${esc(c.ord[j])}<br>` : ""}✅ ${L[c.ord.indexOf(c.b)]}: ${esc(c.b)}</div></div>`).join("")}</div>` : ""}
      <div class="row" style="justify-content:center">${miss.length ? `<button class="btn pri" id="hrMiss">🎯 ${T("Practice these", "Diese üben")} (${miss.length})</button>` : ""}${a.exam ? `<button class="btn" id="hrAgain">📝 ${T("New exam", "Neue Prüfung")}</button>` : `<button class="btn" id="hrAgain">🔄 ${T("Again", "Nochmal")}</button>`}<button class="btn" id="hrDone">✓ ${T("Done", "Fertig")}</button></div></section>`;
    if (miss.length) $("#hrMiss").onclick = () => go("hamq", { k, ids: miss.map(([c]) => c.id), title: "🎯 " + T("Missed", "Verpasst") });
    $("#hrAgain").onclick = () => a.exam ? go("hamq", Object.assign({}, a, { ids: Ham.examSet(k).map((c) => c.id) })) : go("hamq", a);
    $("#hrDone").onclick = () => go("ham"); scrollTo({ top: 0 });
  };
  const key = (e) => {
    if (/INPUT|TEXTAREA/.test(e.target.tagName) || !$("#sheetWrap").hidden) return;
    const n = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase());
    if (n >= 0 && e.key.length === 1 && $(".hqopt")) { e.preventDefault(); pick(n); }
    else if (e.key === "Enter" && $("#hqGo")) { e.preventDefault(); next(); }
    else if (a.exam && e.key === "ArrowRight" && i < q.length - 1) { i++; draw(); } else if (a.exam && e.key === "ArrowLeft" && i) { i--; draw(); }
  };
  document.addEventListener("keydown", key);
  if (a.exam && S.ham.timed) tmr = setInterval(() => { const e = $("#hqClock"); if (e) e.textContent = "⏱️ " + fmtSecs(Math.round((Date.now() - t0) / 1000)); }, 1000);
  draw();
};

/* ---------- hooks into the rest of the app ---------- */
// ham decks: learn/type modes open the multiple choice screen instead
const _studyHam = Views.study;
Views.study = (el, a) => { const dd = a && deckById(a.deck); if (dd && dd.ham && (a.mode === "learn" || a.mode === "type")) { const ids = a.only ? dd.cards.filter((c) => a.only.includes(c.f)).map((c) => c.id) : Ham.smart(dd.ham, dd.cards, 20).map((c) => c.id); return Views.hamq(el, { k: dd.ham, ids, title: a.fails ? "🎯 " + T("My mistakes", "Meine Fehler") : "🧠 " + T("Learn", "Lernen"), fails: a.fails }); } return _studyHam(el, a); };
// car mode with a ham deck: no internet top-ups, just the next round
const _carRoundEndHam = Car.roundEnd;
Car.roundEnd = async function () { if (this.d0 && this.d0.ham) { const s = this.stats; this.round++; Snd.sfx("win"); await this.say(T(`Round done! ${s.known} of ${s.done} known. 73!`, `Runde geschafft! ${s.known} von ${s.done} gewusst. 73!`), T("en-US", "de-DE")); this.q = this.queue(); this.i = 0; return; } return _carRoundEndHam.call(this); };
// entry points
const _homeHam = Views.home;
Views.home = (el, arg) => { _homeHam(el, arg); const g = el.querySelector(".grid"); if (!g) return; g.insertAdjacentHTML("afterbegin", `<button class="tile hamtile" id="hHam"><span class="em">📻</span><b>${T("Ham radio exam", "Amateurfunk-Prüfung")}</b><small>${T("Technician, General, Extra", "Technician, General, Extra")}</small></button>`); $("#hHam", g).onclick = () => go("ham"); };
const _cardsHam = Views.cards;
Views.cards = (el, arg) => { _cardsHam(el, arg); el.insertAdjacentHTML("afterbegin", `<button class="card medlink hamlink" id="cHam"><span>📻</span><div><b>Ham Radio Academy</b><small>${T("All US exam questions: Technician, General, Extra · practice exams", "Alle US-Prüfungsfragen: Technician, General, Extra · Probeprüfungen")}</small></div><i>›</i></button>`); $("#cHam", el).onclick = () => go("ham"); };
// load the pools that are in use, then redraw screens that list decks
(() => { const need = new Set(S.ham.loaded); const m = /^ham-(\w+)$/.exec(S.deck || ""); if (m) need.add(m[1]);
  need.forEach((k) => HAM_CLASSES[k] && Ham.load(k).then(() => { if (["home", "cards", "car"].includes(current) && $("#sheetWrap").hidden) go(current); }).catch(() => {})); })();
