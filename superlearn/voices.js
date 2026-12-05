// Superlearning Alpha voice studio: the most natural voices first, previews, and warm speaking styles.
const VOICE_FEMALE = /\b(ava|zoe|samantha|allison|susan|victoria|karen|moira|tessa|fiona|serena|kate|nicky|joelle|aria|jenny|michelle|emma|ana|libby|sonia|natasha|clara|sara|anna|petra|helena|katja|amala|elke|gisela|hedda|ingrid|julia|leni|louisa|maja|seraphina|tanja|vicki|marlene|monica|paulina|lucia|elvira|alvaro|amelie|audrey|aurelie|celine|denise|eloise|marie|alice|elsa|isabella|giulia|federica|francesca|luciana|joana|fernanda|francisca|ellen|fenna|klara|sofie|zuzana|female|frau|woman)\b/i;
const VOICE_MALE = /\b(evan|nathan|tom|alex|daniel|arthur|oliver|aaron|fred|gordon|lee|rishi|guy|davis|eric|tony|ryan|thomas|christopher|andrew|brian|roger|steffan|markus|yannick|martin|conrad|killian|florian|kasper|ralf|bernd|christoph|klaus|stefan|jorge|diego|alvaro|pablo|henri|thomas|remy|luca|diego|giuseppe|rinaldi|male|mann|man)\b/i;
Voice.score = function (v) {
  const n = v.name.toLowerCase();
  let s = 0;
  if (/premium/.test(n)) s += 9;
  if (/natural|neural|wavenet|studio|journey/.test(n)) s += 8;
  if (/enhanced|erweitert|verbessert/.test(n)) s += 6;
  if (/siri/.test(n)) s += 5;
  if (/google/.test(n)) s += 4;
  if (/\b(ava|zoe|evan|nathan|anna|petra|markus|yannick|aria|jenny|guy|katja|conrad|amala|seraphina|florian|libby|sonia|ryan)\b/.test(n)) s += 2;
  if (v.localService) s += 1;
  if (/compact|eloquence|espeak/.test(n)) s -= 3;
  if (/novelty|bells|bubbles|cellos|organ|zarvox|trinoids|whisper|bad news|good news|jester|superstar|wobble|boing|bahh|albert|junior|ralph|kathy|grandma|grandpa|rocko|shelley|sandy|flo|eddy|reed|hysterical|deranged|pipe|princess/.test(n)) s -= 12;
  return s;
};
const voiceGender = (v) => (VOICE_FEMALE.test(v.name) ? "♀" : VOICE_MALE.test(v.name) ? "♂" : "");
const voiceStars = (v) => { const s = Voice.score(v); return s >= 8 ? "★★★" : s >= 4 ? "★★" : s >= 0 ? "★" : "·"; };

// speaking styles shape every voice: rate and pitch multipliers on top of your speed setting
const VOICE_STYLES = {
  natural: { emoji: "🙂", en: "Natural", de: "Natürlich", rate: 1, pitch: 1 },
  warm: { emoji: "😌", en: "Warm & smooth", de: "Warm & sanft", rate: 0.92, pitch: 0.94 },
  velvet: { emoji: "🌙", en: "Late-night radio", de: "Nachtradio", rate: 0.84, pitch: 0.82 },
  story: { emoji: "📖", en: "Storyteller", de: "Erzähler", rate: 0.88, pitch: 0.98 },
  bright: { emoji: "☀️", en: "Bright & friendly", de: "Hell & freundlich", rate: 1.05, pitch: 1.12 }
};
S.voiceStyle = S.voiceStyle || "warm";
const _voiceSay = Voice.say.bind(Voice);
Voice.say = function (text, lang, opts = {}) {
  const st = VOICE_STYLES[opts.style || S.voiceStyle] || VOICE_STYLES.natural;
  return _voiceSay(text, lang, Object.assign({}, opts, { rate: (opts.rate || this.rate) * st.rate, pitch: (opts.pitch || this.pitch) * st.pitch }));
};
const VOICE_SAMPLE = {
  en: "Hi, I'm your learning companion. Just relax, breathe, and let the words flow in.",
  de: "Hallo, ich bin deine Lernbegleitung. Lehn dich zurück, atme ruhig und lass die Wörter einfach fließen.",
  es: "Hola, soy tu compañera de aprendizaje. Relájate y escucha.", fr: "Bonjour, je suis là pour t'aider à apprendre. Détends-toi et écoute.",
  it: "Ciao, sono qui per aiutarti a imparare. Rilassati e ascolta.", pt: "Olá, estou aqui para te ajudar a aprender. Relaxa e escuta.",
  nl: "Hallo, ik help je met leren. Ontspan en luister.", ja: "こんにちは。一緒に楽しく勉強しましょう。"
};
const LANG_NAMES = { de: "Deutsch", en: "English", es: "Español", fr: "Français", it: "Italiano", pt: "Português", nl: "Nederlands", sv: "Svenska", pl: "Polski", tr: "Türkçe", ja: "日本語" };
function voiceTip() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod|Macintosh/.test(ua) && "ontouchend" in document || /iPhone|iPad/.test(ua)) return T("📱 iPhone: Settings → Accessibility → Spoken Content → Voices. Under English download “Ava (Premium)” or “Zoe (Premium)”, under German “Anna (Enhanced)”. They are free, sound very real, and show up here with ★★★.", "📱 iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen. Unter Deutsch „Anna (Erweitert)“ laden, unter Englisch „Ava (Premium)“ oder „Zoe (Premium)“. Kostenlos, sehr echt, und hier dann mit ★★★.");
  if (/Edg\//.test(ua)) return T("💻 Edge has free Microsoft “Natural” online voices (Aria, Jenny, Guy, Katja, Conrad). They are already at the top with ★★★.", "💻 Edge hat kostenlose Microsoft-„Natural“-Onlinestimmen (Katja, Conrad, Amala, Aria, Jenny). Sie stehen schon oben mit ★★★.");
  if (/Windows/.test(ua)) return T("💻 Tip: open this page in Microsoft Edge for free, very natural Microsoft “Natural” voices.", "💻 Tipp: Öffne die Seite in Microsoft Edge für kostenlose, sehr natürliche Microsoft-„Natural“-Stimmen.");
  if (/Android/.test(ua)) return T("📱 Android: Settings → Text-to-speech → Google → install voice data and pick a high quality voice.", "📱 Android: Einstellungen → Sprachausgabe → Google → Sprachdaten installieren und eine Stimme in hoher Qualität wählen.");
  return T("💡 Chrome offers Google voices, Edge offers Microsoft Natural voices. Both are free.", "💡 Chrome bietet Google-Stimmen, Edge bietet Microsoft-Natural-Stimmen. Beide kostenlos.");
}
function openVoiceStudio(langStart) {
  const deck = deckById(S.deck), langs = [...new Set([S.lang, ...(deck ? [Voice.base(deck.fl), Voice.base(deck.bl)] : []), "en", "de"])].filter((b) => Voice.voices.some((v) => Voice.base(v.lang) === b) || b === S.lang);
  let cur = langStart || langs[0], gender = "";
  const draw = () => {
    const list = Voice.voices.filter((v) => Voice.base(v.lang) === cur && (!gender || voiceGender(v) === gender)).sort((a, b) => Voice.score(b) - Voice.score(a) || a.name.localeCompare(b.name));
    const chosen = Voice.voiceFor(cur === "en" ? "en-US" : cur + "-" + cur.toUpperCase());
    sheet(`<h2>🎙️ ${T("Voice studio", "Stimmen-Studio")}</h2>
      <p class="mut small">${T("The most natural voices are on top (★★★). Tap ▶ to hear one, tap the name to use it.", "Die natürlichsten Stimmen stehen oben (★★★). ▶ zum Anhören, Namen antippen zum Auswählen.")}</p>
      <div class="chips">${langs.map((b) => `<button class="chip ${b === cur ? "on" : ""}" data-vlang="${b}">${LANG_NAMES[b] || b}</button>`).join("")}</div>
      <div class="chips" style="margin-top:8px">${[["", "👥 " + T("All", "Alle")], ["♀", "♀ " + T("Female", "Weiblich")], ["♂", "♂ " + T("Male", "Männlich")]].map(([g, n]) => `<button class="chip ${gender === g ? "on" : ""}" data-vg="${g}">${n}</button>`).join("")}</div>
      <label class="lbl">✨ ${T("Speaking style", "Sprechstil")}</label>
      <div class="chips">${Object.entries(VOICE_STYLES).map(([k, st]) => `<button class="chip ${S.voiceStyle === k ? "on" : ""}" data-vst="${k}">${st.emoji} ${LT(st)}</button>`).join("")}</div>
      <div class="card list" style="margin-top:12px;max-height:44vh">${list.length ? list.map((v) => `<div class="vrow ${chosen && chosen.voiceURI === v.voiceURI ? "on" : ""}"><button class="vname" data-vpick="${esc(v.voiceURI)}"><b>${chosen && chosen.voiceURI === v.voiceURI ? "✓ " : ""}${esc(v.name.replace(/^Microsoft |^Google /, ""))}</b><small>${voiceStars(v)} ${voiceGender(v)} · ${v.lang}${v.localService ? "" : " · ☁️ online"}${/^Microsoft/.test(v.name) ? " · Microsoft" : /^Google/.test(v.name) ? " · Google" : ""}</small></button><button class="btn sm" data-vplay="${esc(v.voiceURI)}">▶</button></div>`).join("")
        : `<div class="mut center" style="padding:14px">${T("No voices for this language on this device.", "Keine Stimmen für diese Sprache auf diesem Gerät.")}</div>`}</div>
      <p class="mut small">${voiceTip()}</p>
      <button class="btn pri wide" id="vsDone">✓ ${T("Done", "Fertig")}</button>`, (s) => {
      $$("[data-vlang]", s).forEach((b) => b.onclick = () => { cur = b.dataset.vlang; draw(); });
      $$("[data-vg]", s).forEach((b) => b.onclick = () => { gender = b.dataset.vg; draw(); });
      $$("[data-vst]", s).forEach((b) => b.onclick = () => { S.voiceStyle = b.dataset.vst; save(); Voice.say(VOICE_SAMPLE[cur] || VOICE_SAMPLE.en, cur === "en" ? "en-US" : cur + "-" + cur.toUpperCase(), { force: true }); draw(); });
      const preview = (uri) => { const old = Voice.pick[cur]; Voice.pick[cur] = uri; const v = Voice.voices.find((x) => x.voiceURI === uri); Voice.say(VOICE_SAMPLE[cur] || VOICE_SAMPLE.en, v ? v.lang : cur, { force: true }); Voice.pick[cur] = old; };
      $$("[data-vplay]", s).forEach((b) => b.onclick = () => { Snd.unlock(); preview(b.dataset.vplay); });
      $$("[data-vpick]", s).forEach((b) => b.onclick = () => { S.voices[cur] = Voice.pick[cur] = b.dataset.vpick; save(); Snd.sfx("good"); preview(b.dataset.vpick); draw(); });
      $("#vsDone", s).onclick = closeSheet;
    });
  };
  if (!Voice.voices.length) Voice.init(() => {});
  draw();
}
// voice studio buttons in settings and car mode
const _settingsOpen = openSettings;
openSettings = function () { _settingsOpen(); const h = [...$$("#sheet h3")].find((x) => /Voices|Stimmen/.test(x.textContent)); if (h) { h.insertAdjacentHTML("afterend", `<button class="btn pri wide" id="stStudio" style="margin:6px 0 10px">🎙️ ${T("Voice studio: find a natural voice", "Stimmen-Studio: natürliche Stimme finden")}</button>`); $("#stStudio").onclick = () => openVoiceStudio(); } };
const _carView = Views.car;
Views.car = (el) => { _carView(el); const t = $("#caTest", el); if (t) { t.insertAdjacentHTML("afterend", `<button class="btn sm" id="caStudio">🎙️ ${T("Voice studio", "Stimmen-Studio")}</button>`); $("#caStudio", el).onclick = () => openVoiceStudio(); } };
