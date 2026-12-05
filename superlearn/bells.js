// Superlearning Alpha v1.5: daily challenge, focus timer (pomodoro), learning heatmap, keyboard shortcuts,
// plus audit fixes (accessible switches, reduced motion, tidy stale data).

/* ---------- migrations and housekeeping ---------- */
// v1.4 stored days in UTC; keep the streak when a stored day is "ahead" of the local calendar day
if (S.lastDay && S.lastDay > today()) S.lastDay = today();
if (S.todayDay && S.todayDay > today()) S.todayDay = today();
// a streak that was broken shows 0 instead of the old number
if (S.lastDay && S.lastDay !== today() && S.lastDay !== localDay(Date.now() - 864e5)) S.streak = 0;
// drop mistake lists of decks that no longer exist
(() => { const ids = new Set(allDecks().map((d) => d.id)); Object.keys(S.fails || {}).forEach((k) => { if (!ids.has(k.replace(/~r$/, ""))) delete S.fails[k]; }); })();
S.days = S.days || {}; S.stats.pomos = S.stats.pomos || 0; S.daily = S.daily || { day: "", streak: 0, last: "" };
save();
Object.assign(BADGES, { challenger: ["🏅", "First daily challenge", "Erste Tages-Challenge"], daily7: ["👑", "7 daily challenges in a row", "7 Tages-Challenges in Folge"], tomato: ["🍅", "4 focus sessions", "4 Fokus-Sessions"] });

// XP per local day for the heatmap
const _addXp = addXp;
addXp = function (n) { _addXp(n); const d = today(); S.days[d] = (S.days[d] || 0) + n; const keys = Object.keys(S.days); if (keys.length > 130) keys.sort().slice(0, keys.length - 130).forEach((k) => delete S.days[k]); save(); };

// fewer confetti particles for people who prefer reduced motion
const REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
if (REDUCE) { const _burst = Confetti.burst.bind(Confetti); Confetti.burst = (n = 140, ...r) => _burst(Math.min(12, Math.round(n / 10)), ...r); }

// screen readers: every switch gets the name of its row, and keeps aria-checked in sync
const labelSwitches = (root) => $$(".tog", root).forEach((t) => {
  if (!t.getAttribute("aria-label")) { const row = t.closest(".sw"), b = row && row.querySelector("b"); if (b) t.setAttribute("aria-label", b.textContent.replace(/\s+/g, " ").trim()); }
  t.setAttribute("aria-checked", t.classList.contains("on"));
});
new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) labelSwitches(n); }).observe(document.body, { childList: true, subtree: true });
labelSwitches(document);

/* ---------- daily challenge: 10 cards, mistakes first, double XP ---------- */
const plural = (n, en1, enN, de1, deN) => `${n} ${T(n === 1 ? en1 : enN, n === 1 ? de1 : deN)}`;
function dailyCards(d) {
  const v = view(d), fails = Fails.list(d), due = sessionCards(d).map((c) => c.f), out = [...new Set([...Loaders.shuffle(fails), ...due])];
  for (const c of Loaders.shuffle(v.cards.slice())) { if (out.length >= 10) break; if (!out.includes(c.f)) out.push(c.f); }
  return out.slice(0, 10);
}
function startDaily() {
  const d = deckById(S.deck) || allDecks()[0]; if (!d) return;
  Snd.unlock(); Snd.sfx("level");
  go("study", { deck: d.id, mode: d.cards.length >= 4 ? "quiz" : "learn", only: dailyCards(d), daily: true });
}
const _histAdd = Hist.add.bind(Hist);
Hist.add = function (o) {
  _histAdd(o);
  if (!o.daily || S.daily.day === today() || !o.total) return;
  const y = localDay(Date.now() - 864e5); S.daily.streak = S.daily.last === y ? S.daily.streak + 1 : 1; S.daily.last = S.daily.day = today();
  const bonus = Math.max(10, o.right * 4); addXp(bonus); badge("challenger"); if (S.daily.streak >= 7) badge("daily7"); save();
  setTimeout(() => { toast(T(`🏅 Daily challenge done! +${bonus} bonus XP · 🔥 ${S.daily.streak}`, `🏅 Tages-Challenge geschafft! +${bonus} Bonus-XP · 🔥 ${S.daily.streak}`), 3500); Confetti.burst(160); }, 1200);
};

/* ---------- focus timer: 25 minutes learning, 5 minutes break ---------- */
const Focus = {
  get s() { return S.focus || null; },
  start(work = 25, brk = 5, music = true) {
    S.focus = { phase: "work", work, brk, end: Date.now() + work * 60000, music }; save();
    Snd.unlock(); if (music && !Snd.o.musicOn) { Snd.startMusic(); updateTop(); }
    Snd.sfx("bell"); toast(T(`🍅 Focus for ${work} minutes. You've got this!`, `🍅 ${work} Minuten Fokus. Du schaffst das!`), 2500); this.tick();
  },
  stop() { S.focus = null; save(); this.tick(); },
  ring() { if (window.MedSnd && Snd.ctx) MedSnd.hit("bowl"); else Snd.sfx("bell"); buzz(80); },
  next() {
    const f = this.s; if (!f) return;
    if (f.phase === "work") {
      S.stats.pomos++; if (S.stats.pomos >= 4) badge("tomato"); addXp(15);
      f.phase = "break"; f.end = Date.now() + f.brk * 60000; if (f.music && Snd.o.musicOn) { Snd.stopMusic(); updateTop(); }
      this.ring(); Voice.say(T("Great focus! Time for a short break. Stand up, stretch, look into the distance.", "Super konzentriert! Zeit für eine kurze Pause. Steh auf, streck dich, schau in die Ferne."), T("en-US", "de-DE"), { force: true });
      sheet(`<div class="center"><div style="font-size:60px">☕</div><h2>${T("Break time", "Pausenzeit")}</h2><p class="mut">${T(`${f.brk} minutes. Your brain sorts what you just learned.`, `${f.brk} Minuten. Dein Gehirn sortiert, was du gerade gelernt hast.`)}</p>
        <div class="row" style="justify-content:center"><button class="btn pri" id="fbSigh">😮‍💨 ${T("3 min breathing break", "3 Min. Atempause")}</button><button class="btn" id="fbRest">💤 ${T("Eyes-closed rest", "Augen zu ausruhen")}</button><button class="btn" onclick="closeSheet()">OK</button></div></div>`, (sh) => {
        $("#fbSigh", sh).onclick = () => { closeSheet(); Med.run("sigh", 3); };
        $("#fbRest", sh).onclick = () => { closeSheet(); Med.run("rest", Math.max(8, f.brk)); };
      });
    } else {
      f.phase = "work"; f.end = Date.now() + f.work * 60000; if (f.music && !Snd.o.musicOn) { Snd.startMusic(); updateTop(); }
      this.ring(); toast(T("🍅 Break over. Next focus round!", "🍅 Pause vorbei. Nächste Fokusrunde!"), 3000);
      Voice.say(T("Break over. Let's focus again.", "Pause vorbei. Weiter geht's."), T("en-US", "de-DE"), { force: true });
    }
    save();
  },
  tick() {
    const f = this.s, pill = $("#focusPill");
    if (!f) { if (pill) pill.hidden = true; return; }
    const left = f.end - Date.now();
    if (left <= 0) { if (left < -f.brk * 60000 - f.work * 60000) return this.stop(); return this.next(); } // app was closed for very long: just stop
    if (pill) { pill.hidden = false; const m = Math.floor(left / 60000), sec = Math.floor(left / 1000) % 60; pill.textContent = `${f.phase === "work" ? "🍅" : "☕"} ${m}:${String(sec).padStart(2, "0")}`; pill.classList.toggle("brk", f.phase === "break"); }
  },
  sheet() {
    const f = this.s;
    if (f) return sheet(`<h2>${f.phase === "work" ? "🍅 " + T("Focusing", "Fokus läuft") : "☕ " + T("Break", "Pause")}</h2><p class="mut">${T(`Round of ${f.work} min learning and ${f.brk} min break.`, `Runde aus ${f.work} Min. Lernen und ${f.brk} Min. Pause.`)} · 🍅 ${S.stats.pomos} ${T("done in total", "insgesamt")}</p>
      <div class="row"><button class="btn pri" id="fsSkip">⏭ ${f.phase === "work" ? T("Start break now", "Jetzt Pause") : T("Back to work", "Weiter lernen")}</button><button class="btn" id="fsStop">⏹ ${T("Stop timer", "Timer stoppen")}</button></div>`, (sh) => {
      $("#fsSkip", sh).onclick = () => { closeSheet(); f.end = Date.now(); this.tick(); };
      $("#fsStop", sh).onclick = () => { closeSheet(); if (f.music && Snd.o.musicOn) { Snd.stopMusic(); updateTop(); } this.stop(); toast("⏹ " + T("Focus timer stopped", "Fokus-Timer gestoppt")); };
    });
    let w = 25, b = 5, mus = true;
    const draw = () => sheet(`<h2>🍅 ${T("Focus timer", "Fokus-Timer")}</h2><p class="mut">${T("Learn in focused blocks with short breaks (the pomodoro method). A singing bowl rings when it's time to switch.", "Lerne in konzentrierten Blöcken mit kurzen Pausen (Pomodoro-Methode). Eine Klangschale klingt, wenn gewechselt wird.")}</p>
      <label class="lbl">📚 ${T("Learning", "Lernen")}</label><div class="chips">${[15, 20, 25, 30, 45].map((m) => `<button class="chip ${w === m ? "on" : ""}" data-fw="${m}">${m} min</button>`).join("")}</div>
      <label class="lbl">☕ ${T("Break", "Pause")}</label><div class="chips">${[3, 5, 10].map((m) => `<button class="chip ${b === m ? "on" : ""}" data-fb="${m}">${m} min</button>`).join("")}</div>
      <div class="sw"><div><b>🎻 ${T("Baroque music while learning", "Barockmusik beim Lernen")}</b></div>${tog("fMus", mus)}</div>
      <button class="btn pri wide big" id="fGo" style="margin-top:12px">▶ ${T("Start focus", "Fokus starten")}</button>`, (sh) => {
      $$("[data-fw]", sh).forEach((x) => x.onclick = () => { w = +x.dataset.fw; draw(); });
      $$("[data-fb]", sh).forEach((x) => x.onclick = () => { b = +x.dataset.fb; draw(); });
      $("#fMus", sh).onclick = () => { mus = !mus; draw(); };
      $("#fGo", sh).onclick = () => { closeSheet(); this.start(w, b, mus); };
    });
    draw();
  }
};
window.Focus = Focus;
$("#mixPill").insertAdjacentHTML("beforebegin", `<button class="pulse focuspill" id="focusPill" hidden aria-label="${T("Focus timer", "Fokus-Timer")}"></button>`);
$("#focusPill").onclick = () => Focus.sheet();
setInterval(() => Focus.tick(), 1000); Focus.tick();

/* ---------- learning heatmap (last 16 weeks) ---------- */
function heatmapHtml() {
  const days = 16 * 7, now = new Date(), start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - days + 1), off = (start.getDay() + 6) % 7, cells = [];
  for (let i = 0; i < off; i++) cells.push(`<i class="hm0" style="visibility:hidden"></i>`);
  let active = 0, total = 0;
  for (let i = 0; i < days; i++) { const dt = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), k = localDay(dt.getTime()), xp = S.days[k] || 0; if (xp) active++; total += xp;
    const lv = !xp ? 0 : xp < 15 ? 1 : xp < 40 ? 2 : xp < 90 ? 3 : 4; cells.push(`<i class="hm${lv}${k === today() ? " now" : ""}" title="${dt.toLocaleDateString(S.lang)} · ${xp} XP"></i>`); }
  return `<div class="hm">${cells.join("")}</div><div class="mut small" style="margin-top:8px">📅 ${plural(active, "active day", "active days", "aktiver Tag", "aktive Tage")} · ⭐ ${total} XP · 🔥 ${S.streak} · 🏅 ${T("daily challenges in a row", "Tages-Challenges in Folge")}: ${S.daily.streak || 0} · 🍅 ${S.stats.pomos}</div>
    <div class="hmkey mut small">${T("less", "weniger")} <i class="hm0"></i><i class="hm1"></i><i class="hm2"></i><i class="hm3"></i><i class="hm4"></i> ${T("more", "mehr")}</div>`;
}
function openHeatmap() { sheet(`<h2>📅 ${T("Your learning calendar", "Dein Lernkalender")}</h2>${heatmapHtml()}<button class="btn pri wide" style="margin-top:12px" onclick="closeSheet()">OK</button>`); }

/* ---------- keyboard shortcuts (PC) ---------- */
function openShortcuts() {
  const rows = [["‹ Esc", T("Back / close", "Zurück / schließen")], ["Space / Enter", T("Flip card, then “Good”", "Karte umdrehen, dann „Gut“")], ["1 2 3 4", T("Again · Hard · Good · Easy", "Nochmal · Schwer · Gut · Leicht")], ["Backspace", T("Previous card (undo)", "Vorherige Karte (rückgängig)")], ["← →", T("Blitz: wrong / right", "Blitz: falsch / richtig")], ["1 – 4", T("Quiz: pick an answer", "Quiz: Antwort wählen")], ["F", T("Focus timer", "Fokus-Timer")], ["D", T("Daily challenge", "Tages-Challenge")], ["M", T("Sound mixer", "Klangmixer")], ["?", T("This help", "Diese Hilfe")]];
  sheet(`<h2>⌨️ ${T("Keyboard shortcuts", "Tastenkürzel")}</h2><div class="list">${rows.map(([k, v]) => `<div class="li"><span class="f"><kbd>${k}</kbd></span><span class="b">${v}</span></div>`).join("")}</div><button class="btn pri wide" style="margin-top:12px" onclick="closeSheet()">OK</button>`);
}
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === "?") { e.preventDefault(); openShortcuts(); return; }
  if (!$("#sheetWrap").hidden || $("#carOv") || $("#medOv") || current === "study") return;
  if (e.key === "f" || e.key === "F") Focus.sheet(); else if (e.key === "d" || e.key === "D") startDaily(); else if (e.key === "m" || e.key === "M") openMixer();
});

/* ---------- home: daily challenge, focus timer and calendar ---------- */
const _homeView4 = Views.home;
Views.home = (el, arg) => {
  _homeView4(el, arg);
  const d = deckById(S.deck) || allDecks()[0], done = S.daily.day === today(), nf = d ? Fails.list(d).length : 0;
  const box = document.createElement("section"); box.className = "card dailycard" + (done ? " done" : "");
  box.innerHTML = `<div class="dailyrow"><span class="dailyem">${done ? "🏅" : "⚡"}</span><div style="flex:1;min-width:0"><b>${done ? T("Daily challenge done!", "Tages-Challenge geschafft!") : T("Daily challenge", "Tages-Challenge")}</b>
      <div class="mut small">${done ? T(`🔥 ${S.daily.streak} in a row · come back tomorrow`, `🔥 ${S.daily.streak} in Folge · morgen wieder`) : T(`10 cards from ${d ? d.name : ""}${nf ? ", your mistakes first" : ""} · bonus XP`, `10 Karten aus ${d ? d.name : ""}${nf ? ", deine Fehler zuerst" : ""} · Bonus-XP`)}</div></div>
      <button class="btn ${done ? "" : "pri"} sm" id="hDaily">${done ? "🔄 " + T("Again", "Nochmal") : "▶ " + T("Go", "Los")}</button></div>
    <div class="row" style="margin-top:10px"><button class="btn sm" id="hFocus">🍅 ${Focus.s ? T("Focus timer running", "Fokus-Timer läuft") : T("Focus timer", "Fokus-Timer")}</button><button class="btn sm" id="hCal">📅 ${T("Calendar", "Kalender")}</button><button class="btn sm deskonly" id="hKeys">⌨️ ${T("Shortcuts", "Tastenkürzel")}</button></div>`;
  const anchor = el.querySelector(".nowl") || el.querySelector(".stats"); (anchor || el.firstElementChild).after(box);
  $("#hDaily", box).onclick = startDaily; $("#hFocus", box).onclick = () => Focus.sheet(); $("#hCal", box).onclick = openHeatmap; $("#hKeys", box).onclick = openShortcuts;
  const st = [...$$(".stat", el)].find((x) => /🔥/.test(x.textContent)); if (st) { st.classList.add("click"); st.setAttribute("role", "button"); st.tabIndex = 0; st.onclick = openHeatmap; st.onkeydown = (e) => { if (e.key === "Enter") openHeatmap(); }; }
};
// the badges sheet also shows the calendar
document.addEventListener("click", (e) => { if (e.target.closest("#tBadges")) setTimeout(() => { const s = $("#sheet"), g = s && s.querySelector(".grid"); if (g && !$("#sheet .hm")) g.insertAdjacentHTML("beforebegin", `<div class="card">${heatmapHtml()}</div>`); }, 0); });
// daily challenge header in the study screen
const _studyView = Views.study;
Views.study = (el, a) => { _studyView(el, a); if (a && a.daily) { const fix = () => { const p = el.querySelector(".row.sp .pill"); if (p && !p.dataset.daily) { p.dataset.daily = 1; p.textContent = "⚡ " + T("Daily challenge", "Tages-Challenge"); } }; fix(); const mo = new MutationObserver(fix); mo.observe(el, { childList: true, subtree: true }); const old = cleanup; cleanup = () => { mo.disconnect(); old && old(); }; } };
