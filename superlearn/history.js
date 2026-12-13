// Superlearning Alpha v1.7.0: version badge in the top bar and a "What's new" history sheet.
const SL_VERSION = "1.9.1";
const SL_HISTORY = [
  { v: "1.9.1", d: "2026-12-13", emoji: "🚗", en: ["Car mode: a one-second pause after each answer, so the end is no longer cut off on CarPlay or Bluetooth"], de: ["Automodus: eine Sekunde Pause nach jeder Antwort, damit das Ende über CarPlay oder Bluetooth nicht mehr abgeschnitten wird"] },
  { v: "1.9.0", d: "2026-12-08", emoji: "🚀", en: ["Spaced repetition everywhere: due cards come first in quiz, type and car mode", "Progress stats: streaks, reviews per day and accuracy per subject", "Offline car mode: save 150 new cards before a drive without signal", "Quick quiz: 10 cards, due ones first", "Make your own deck by pasting a list or a CSV", "One-tap sleep and focus sounds (binaural beats plus soundscapes)"], de: ["Verteiltes Wiederholen überall: fällige Karten zuerst in Quiz, Eintippen und Automodus", "Statistik: Serien, Abfragen pro Tag und Trefferquote pro Thema", "Offline-Automodus: vor einer Fahrt ohne Netz 150 neue Karten speichern", "Schnell-Quiz: 10 Karten, fällige zuerst", "Eigenes Deck durch Einfügen einer Liste oder CSV", "Schlaf- und Fokusklänge mit einem Tipp (binaurale Beats plus Klangteppich)"] },
  { v: "1.8.1", d: "2026-12-07", emoji: "🔀", en: ["Car mode shuffles the cards every time, so the order never repeats", "Similar cards (like two powers of 2) no longer come right after each other"], de: ["Der Automodus mischt die Karten jedes Mal neu, die Reihenfolge wiederholt sich nicht", "Ähnliche Karten (z. B. zwei Zweierpotenzen) kommen nicht mehr direkt hintereinander"] },
  { v: "1.8.0", d: "2026-12-06", emoji: "📖", en: ["Silent car mode: no voice, no taps. Shows the question, waits, shows the answer, moves on", "Pick a subject with one tap and get a mix of 100+ cards", "New cards load by themselves when all are done", "Choose how long the question and the answer stay"], de: ["Leiser Automodus: ohne Stimme, ohne Tippen. Zeigt die Frage, wartet, zeigt die Antwort, weiter", "Thema mit einem Tipp wählen und 100+ Karten gemischt bekommen", "Neue Karten laden von selbst, wenn alle durch sind", "Einstellbar, wie lange Frage und Antwort stehen"] },
  { v: "1.7.0", d: "2026-12-05", emoji: "🆕", en: ["Version shown at the top of the app", "Tap it to see this history of all updates", "A dot on the badge marks a new update you have not seen yet"], de: ["Version oben in der App", "Antippen zeigt diese Liste aller Updates", "Ein Punkt am Abzeichen zeigt ein neues, noch nicht angesehenes Update"] },
  { v: "1.6.2", d: "2026-12-05", emoji: "🔊", en: ["Fix: car mode speaks again with the phone's own voice by default", "Online voice and CarPlay fix switch to the phone voice right away if they fail"], de: ["Fix: der Automodus spricht wieder standardmäßig mit der Gerätestimme", "Online-Stimme und CarPlay-Trick wechseln sofort zur Gerätestimme, wenn sie scheitern"] },
  { v: "1.6.1", d: "2026-12-05", emoji: "🚘", en: ["Voice output choice in car mode: online voice, CarPlay fix or device voice, to get the voice through CarPlay"], de: ["Wahl der Sprachausgabe im Automodus: Online-Stimme, CarPlay-Trick oder Gerätestimme, damit die Stimme über CarPlay kommt"] },
  { v: "1.6.0", d: "2026-12-05", emoji: "📻", en: ["Ham Radio Academy: Technician, General and Extra question pools", "Practice and exam mode, figures, Morse sounds and a practice call sign"], de: ["Amateurfunk-Akademie: Fragenkataloge Technician, General und Extra", "Übungs- und Prüfungsmodus, Abbildungen, Morsetöne und ein Übungsrufzeichen"] },
  { v: "1.5.0", d: "2026-12-05", emoji: "🔔", en: ["Daily challenge and Focus timer", "Activity heatmap and keyboard shortcuts", "Streaks use your local day; safer backup import"], de: ["Tagesaufgabe und Fokus-Timer", "Aktivitäts-Kalender und Tastenkürzel", "Serien zählen nach deinem lokalen Tag; sichererer Backup-Import"] },
  { v: "1.4.0", d: "2026-12-04", emoji: "↩️", en: ["Back button and phone back gesture", "Session summaries and history", "Mistake drills: learn only what you got wrong"], de: ["Zurück-Taste und Zurück-Geste", "Zusammenfassungen und Verlauf", "Fehler-Training: nur lernen, was falsch war"] },
  { v: "1.3.0", d: "2026-12-04", emoji: "🧘", en: ["Deep meditation with singing bowls, gongs, chimes and drones", "Eight voice-guided sessions and a sound bath"], de: ["Tiefe Meditation mit Klangschalen, Gongs, Zimbeln und Bordunen", "Acht geführte Sitzungen und ein Klangbad"] },
  { v: "1.2.0", d: "2026-12-04", emoji: "🚗", en: ["Hands-free car mode with voice commands and steering wheel buttons", "Subject picker, Surprise me and card of the day", "Baroque harpsichord music and a voice studio"], de: ["Freihändiger Automodus mit Sprachbefehlen und Lenkradtasten", "Themenwahl, Überrasch mich und Karte des Tages", "Barockes Cembalo und ein Stimmenstudio"] },
  { v: "1.1.0", d: "2026-12-01", emoji: "📚", en: ["Card library: 46 decks in 12 subjects", "Random generators and online quiz sources"], de: ["Kartenbibliothek: 46 Stapel in 12 Themen", "Zufallsgeneratoren und Online-Quizquellen"] },
  { v: "1.0.0", d: "2026-11-29", emoji: "🧠", en: ["First release: binaural beats, relax and breathing", "Flashcards, memory game, read-aloud and listen mode"], de: ["Erste Version: binaurale Beats, Entspannung und Atmung", "Karteikarten, Memory, Vorlesen und Hörmodus"] }
];
window.SL_VERSION = SL_VERSION;
const fmtDay = (d) => { try { return new Date(d + "T12:00:00").toLocaleDateString(S.lang === "de" ? "de-DE" : undefined, { year: "numeric", month: "short", day: "numeric" }); } catch { return d; } };
function showHistory() {
  S.seenVer = SL_VERSION; save(); verMark();
  sheet(`<h3>🆕 ${T("What's new", "Neuigkeiten")}</h3>
    <p class="mut small">Superlearning Alpha v${SL_VERSION}</p>
    <div class="hist-list">${SL_HISTORY.map((h, i) => `<div class="card hist-v${i ? "" : " now"}">
      <div class="hist-h"><b>${h.emoji} v${h.v}</b>${i ? "" : `<span class="badge">${T("current", "aktuell")}</span>`}<span class="mut small">${fmtDay(h.d)}</span></div>
      <ul>${(S.lang === "de" ? h.de : h.en).map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>
    <div class="row"><button class="btn" id="histOk">${T("Close", "Schließen")}</button></div>`, (s) => { $("#histOk", s).onclick = closeSheet; });
}
function verMark() { const b = $("#verBtn"); if (b) b.classList.toggle("new", S.seenVer !== SL_VERSION); }
(function () {
  const brand = $("#homeBtn"); if (!brand || $("#verBtn")) return;
  brand.insertAdjacentHTML("afterend", `<button class="ver" id="verBtn" aria-label="Version ${SL_VERSION}, what's new">v${SL_VERSION}</button>`);
  $("#verBtn").onclick = showHistory;
  if (!S.seenVer) S.seenVer = "1.6.2"; // existing users: point out this update once
  verMark();
})();
