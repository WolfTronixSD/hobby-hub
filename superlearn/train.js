// Superlearning Alpha v1.11.0: memory gym.
// 1) Daily 5-minute memory workout (numbers, words, names, order) with its own streak.
// 2) Names & faces trainer: meet made-up people, or save the real people you meet.
// 3) Memory palace: build a route through your own home, put things along it, walk it back.
(function () {
  const rnd = (n) => Math.random() * n | 0;
  const pick = (a) => a[rnd(a.length)];
  const mix = (a) => Loaders.shuffle(a.slice());
  const norm = (s) => String(s || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/[^a-z0-9 ]/g, "");
  const Lg = () => (S.lang === "de" ? "de" : "en");

  S.train = Object.assign({ w: { days: {}, streak: 0, best: 0, last: "", lvl: 5, count: 0 }, people: [], route: [], palBest: 0, namesBest: 0, ownList: "" }, S.train || {});
  S.train.w = Object.assign({ days: {}, streak: 0, best: 0, last: "", lvl: 5, count: 0 }, S.train.w);
  const W = () => S.train.w;

  Object.assign(BADGES, {
    workout1: ["💪", "First workout", "Erstes Training"], workout7: ["🏋️", "7 workouts in a row", "7 Trainings in Folge"],
    names5: ["🤝", "Name ace", "Namens-Ass"], palace10: ["🏰", "Palace walker", "Palast-Wanderer"]
  });

  /* ---------- data ---------- */
  // emoji, English, German
  const ITEMS = [
    ["🍌", "banana", "Banane"], ["🎸", "guitar", "Gitarre"], ["🐘", "elephant", "Elefant"], ["🚲", "bike", "Fahrrad"], ["🍕", "pizza", "Pizza"], ["☂️", "umbrella", "Regenschirm"],
    ["🦆", "duck", "Ente"], ["🎈", "balloon", "Luftballon"], ["🔑", "key", "Schlüssel"], ["🥕", "carrot", "Karotte"], ["🧲", "magnet", "Magnet"], ["🐙", "octopus", "Krake"],
    ["🎩", "top hat", "Zylinder"], ["🚀", "rocket", "Rakete"], ["🧀", "cheese", "Käse"], ["🦒", "giraffe", "Giraffe"], ["📚", "books", "Bücher"], ["🍩", "donut", "Donut"],
    ["🪁", "kite", "Drachen"], ["🐸", "frog", "Frosch"], ["⏰", "alarm clock", "Wecker"], ["🧸", "teddy bear", "Teddybär"], ["🍉", "watermelon", "Wassermelone"], ["🎺", "trumpet", "Trompete"],
    ["🦔", "hedgehog", "Igel"], ["🔦", "flashlight", "Taschenlampe"], ["🥨", "pretzel", "Brezel"], ["🐢", "turtle", "Schildkröte"], ["🎁", "present", "Geschenk"], ["🧦", "sock", "Socke"],
    ["🍓", "strawberry", "Erdbeere"], ["🚂", "train", "Zug"], ["🦜", "parrot", "Papagei"], ["🕯️", "candle", "Kerze"], ["🥚", "egg", "Ei"], ["🐝", "bee", "Biene"],
    ["🎲", "dice", "Würfel"], ["🌵", "cactus", "Kaktus"], ["🧁", "cupcake", "Muffin"], ["🛶", "canoe", "Kanu"], ["🦀", "crab", "Krabbe"], ["🍔", "burger", "Burger"],
    ["🎯", "dart board", "Dartscheibe"], ["🐧", "penguin", "Pinguin"], ["🪥", "toothbrush", "Zahnbürste"], ["🍋", "lemon", "Zitrone"], ["🐌", "snail", "Schnecke"], ["🧯", "fire extinguisher", "Feuerlöscher"]
  ];
  const itemName = (it) => (it.w != null ? it.w : Lg() === "de" ? it[2] : it[1]);
  const itemEmo = (it) => (it.w != null ? it.e : it[0]);
  const ACTIONS = { en: ["It's dancing!", "It's on fire!", "It smells awful!", "It sings very loudly!", "It's covered in glitter!", "It's as big as a car!", "It's spinning around!", "It's dripping with honey!"], de: ["Es tanzt!", "Es brennt lichterloh!", "Es stinkt fürchterlich!", "Es singt ganz laut!", "Es glitzert überall!", "Es ist so groß wie ein Auto!", "Es dreht sich im Kreis!", "Es tropft vor Honig!"] };
  // places at home: emoji, English, German
  const PLACES = [
    ["🚪", "Front door", "Haustür"], ["👞", "Doormat", "Fußmatte"], ["🧥", "Coat hook", "Garderobe"], ["🪞", "Mirror", "Spiegel"], ["🪜", "Stairs", "Treppe"], ["🚽", "Toilet", "Toilette"],
    ["🚿", "Shower", "Dusche"], ["🛁", "Bathtub", "Badewanne"], ["🚰", "Kitchen sink", "Spüle"], ["🧊", "Fridge", "Kühlschrank"], ["🍳", "Stove", "Herd"], ["🍽️", "Dining table", "Esstisch"],
    ["🛋️", "Sofa", "Sofa"], ["📺", "TV", "Fernseher"], ["🪟", "Window", "Fenster"], ["🪴", "Plant", "Pflanze"], ["📚", "Bookshelf", "Bücherregal"], ["💻", "Desk", "Schreibtisch"],
    ["🛏️", "Bed", "Bett"], ["👕", "Wardrobe", "Kleiderschrank"], ["🧺", "Washing machine", "Waschmaschine"], ["📬", "Mailbox", "Briefkasten"], ["🚗", "Car", "Auto"], ["🌳", "Garden", "Garten"]
  ];
  // names with a picture hook: name, gender (m/f, so the face matches), emoji, English hook, German hook
  const HOOKS = [
    ["Anna", "f", "🍍", "holds a pineapple (ananas)", "hält eine Ananas"], ["Ben", "m", "🕰️", "Big Ben rings on Ben's head", "Big Ben läutet auf Bens Kopf"], ["Clara", "f", "💎", "clear as crystal", "klar wie ein Kristall"],
    ["David", "m", "🪨", "swings a slingshot (David and Goliath)", "schwingt die Steinschleuder (David und Goliath)"], ["Eva", "f", "🍎", "bites into an apple", "beißt in einen Apfel"], ["Felix", "m", "🐱", "Felix the cat", "Felix, der Kater"],
    ["Frank", "m", "🌭", "eats a giant frankfurter", "isst ein riesiges Frankfurter Würstchen"], ["Greta", "f", "🌍", "carries the planet", "trägt die Erdkugel"], ["Hans", "m", "🧤", "has a giant hand (Hans ≈ hand)", "hat eine Riesenhand (Hans ≈ Hand)"],
    ["Heidi", "f", "🏔️", "yodels in the Alps", "jodelt auf der Alm"], ["Ida", "f", "💡", "has a bright idea", "hat eine leuchtende Idee"], ["Jack", "m", "🧥", "wears a huge jacket", "trägt eine riesige Jacke"],
    ["Jonas", "m", "🐋", "gets swallowed by a whale", "wird vom Wal verschluckt"], ["Kai", "m", "⚓", "stands on the quay", "steht am Kai"], ["Karl", "m", "👑", "wears Charlemagne's crown", "trägt die Krone von Karl dem Großen"],
    ["Laura", "f", "🌿", "wears a laurel wreath", "trägt einen Lorbeerkranz"], ["Leo", "m", "🦁", "roars like a lion", "brüllt wie ein Löwe"], ["Lily", "f", "🌸", "has a lily behind the ear", "hat eine Lilie hinterm Ohr"],
    ["Marco", "m", "🧭", "explores like Marco Polo", "reist wie Marco Polo"], ["Max", "m", "📈", "turns everything to the max", "dreht alles auf Maximum"], ["Mia", "f", "🐈", "says meow", "macht Miau"],
    ["Nina", "f", "⛵", "sails Columbus' ship Niña", "segelt Kolumbus' Schiff Niña"], ["Noah", "m", "🚢", "builds an ark", "baut eine Arche"], ["Oskar", "m", "🏆", "wins an Oscar", "gewinnt einen Oscar"],
    ["Peter", "m", "🪨", "is solid as a rock (petros)", "ist fest wie ein Fels (Petrus)"], ["Robin", "m", "🐦", "has a robin on the shoulder", "hat ein Rotkehlchen auf der Schulter"], ["Rosa", "f", "🌹", "throws roses everywhere", "wirft überall Rosen"],
    ["Sam", "m", "🌱", "plants seeds", "sät Samen"], ["Sandra", "f", "🏖️", "is covered in sand", "ist voller Sand"], ["Sophie", "f", "🛋️", "lounges on a sofa", "fläzt auf dem Sofa"],
    ["Tim", "m", "⏱️", "always checks the timer", "schaut immer auf den Timer"], ["Bianca", "f", "🤍", "is dressed all in white (bianco)", "ist ganz in Weiß (bianco)"], ["Olga", "f", "🫒", "drips with olive oil (Öl)", "tropft vor Olivenöl"],
    ["Bernd", "m", "🔥", "is burning hot", "brennt lichterloh"], ["Holger", "m", "🪵", "carries a pile of wood (Holz)", "schleppt einen Stapel Holz"], ["Daisy", "f", "🌼", "wears a daisy chain", "trägt einen Gänseblümchenkranz"],
    ["Bill", "m", "🧾", "pays a giant bill", "zahlt eine Riesenrechnung"], ["Gabi", "f", "🍴", "eats with a giant fork (Gabel)", "isst mit einer Riesengabel"], ["Lukas", "m", "🚂", "drives a steam train (Lukas the engine driver)", "fährt eine Lok (Lukas der Lokomotivführer)"],
    ["Paula", "f", "⚽", "kicks a ball", "kickt einen Ball"]
  ];
  const hookOf = (name) => HOOKS.find((h) => norm(h[0]) === norm(String(name).split(" ")[0]));
  const HOBBY = [["🎸", "plays guitar", "spielt Gitarre"], ["⚽", "plays football", "spielt Fußball"], ["🚴", "loves cycling", "fährt gern Rad"], ["🐕", "has a dog", "hat einen Hund"], ["📷", "takes photos", "fotografiert"], ["🌱", "loves gardening", "gärtnert gern"],
    ["🎣", "goes fishing", "angelt"], ["♟️", "plays chess", "spielt Schach"], ["🥾", "hikes", "wandert"], ["🍰", "bakes cakes", "backt Kuchen"], ["📻", "is a radio ham", "ist Funkamateur"], ["🎨", "paints", "malt"]];
  const TONES = ["\u{1F3FB}", "\u{1F3FC}", "\u{1F3FD}", "\u{1F3FE}", "\u{1F3FF}"];
  // a different emoji face every time: man or woman (matching the name) + skin tone + hair
  const FACE_M = ["👨", "👨", "👨", "👴", "🧔"], FACE_F = ["👩", "👩", "👩", "👵"];
  const HAIR_M = ["", "", "\u200d🦰", "\u200d🦱", "\u200d🦳", "\u200d🦲"], HAIR_F = ["", "", "\u200d🦰", "\u200d🦱", "\u200d🦳"];
  function faceFor(g, used) {
    for (let i = 0; i < 50; i++) {
      const b = pick(g === "f" ? FACE_F : FACE_M), f = b + pick(TONES) + (b === "👨" ? pick(HAIR_M) : b === "👩" ? pick(HAIR_F) : "");
      if (!used.has(f)) { used.add(f); return f; }
    }
    return pick(g === "f" ? FACE_F : FACE_M);
  }
  function strangers(n) {
    const used = new Set();
    return mix(HOOKS).slice(0, n).map((h) => ({ face: faceFor(h[1], used), n: h[0], g: h[1], hook: h, hob: pick(HOBBY) }));
  }
  // four answer choices, all the same gender as the face: people from this round first, then other names
  function choices(p, ppl) {
    const same = mix(ppl.filter((x) => x !== p && x.g === p.g)).map((x) => x.n);
    const more = mix(HOOKS.filter((h) => h[1] === p.g && h[0] !== p.n && !same.includes(h[0]))).map((h) => h[0]);
    return mix([p.n, ...same.concat(more).slice(0, 3)]);
  }
  const hookLine = (p) => (p.hook ? `${p.hook[2]} <b>${esc(p.n)}</b> ${esc(Lg() === "de" ? p.hook[4] : p.hook[3])}` : "");

  /* ---------- timers shared by every screen here, cleared when you leave ---------- */
  let timers = [];
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const stopAll = () => { timers.forEach(clearTimeout); timers = []; };
  const hold = () => { cleanup = stopAll; };

  /* ---------- small UI pieces ---------- */
  const top = (title, step, total, extra = "") => `<div class="mqtop"><b>${title}</b><span class="mut">${step}/${total}${extra}</span></div><div class="bar"><i style="width:${((step - 1) / total) * 100}%"></i></div>`;
  const doneScreen = (el, emoji, big, msg, again, back) => {
    el.innerHTML = `<section class="card center"><div class="mev">${emoji}</div><h1>${big}</h1><p class="mut">${msg}</p>
      <div class="row" style="justify-content:center"><button class="btn pri big" id="tAgain">🔁 ${T("Again", "Nochmal")}</button><button class="btn big" id="tBack">${T("Back", "Zurück")}</button></div></section>`;
    $("#tAgain").onclick = again; $("#tBack").onclick = back;
  };
  const cheer = (pct) => { if (pct === 100) { Confetti.burst(220); Snd.sfx("win"); } else if (pct >= 60) { Confetti.burst(80); Snd.sfx("match"); } };

  /* =====================================================================
     1) DAILY WORKOUT
     ===================================================================== */
  const yday = () => localDay(Date.now() - 864e5);
  const curStreak = () => (W().last === today() || W().last === yday() ? W().streak : 0);
  const weekDots = () => Array.from({ length: 7 }, (_, i) => {
    const d = localDay(Date.now() - (6 - i) * 864e5), sc = W().days[d], wd = new Date(d + "T12:00:00").toLocaleDateString(S.lang === "de" ? "de-DE" : undefined, { weekday: "narrow" });
    return `<span class="wdot ${sc != null ? "on" : ""} ${i === 6 ? "now" : ""}"><b>${sc != null ? "✓" : ""}</b><small>${wd}</small></span>`;
  }).join("");
  const ROUNDS = [["🔢", "Numbers", "Zahlen"], ["📝", "Words", "Wörter"], ["🙂", "Names", "Namen"], ["🔗", "Order", "Reihenfolge"]];

  Views.workout = (el) => {
    const w = W(), doneToday = w.days[today()] != null;
    el.innerHTML = `<section class="card center wkhero">
      <div class="mev">💪</div><h1>${T("Daily memory workout", "Tägliches Gedächtnistraining")}</h1>
      <p class="mut">${T("Five minutes, four quick games. Do it every day and watch your streak grow.", "Fünf Minuten, vier kurze Spiele. Jeden Tag machen und die Serie wachsen sehen.")}</p>
      <div class="stats"><div class="stat"><b>🔥 ${curStreak()}</b><small>${T("day streak", "Tage in Folge")}</small></div><div class="stat"><b>🏆 ${w.best}</b><small>${T("best streak", "beste Serie")}</small></div><div class="stat"><b>${doneToday ? w.days[today()] + "%" : "–"}</b><small>${T("today", "heute")}</small></div></div>
      <div class="wweek">${weekDots()}</div>
      <div class="wrounds">${ROUNDS.map(([e, en, de]) => `<span>${e} ${T(en, de)}</span>`).join("")}</div>
      <button class="btn pri big wide" id="wkGo">${doneToday ? "🔁 " + T("Train again", "Nochmal trainieren") : "▶ " + T("Start today's workout", "Heutiges Training starten")}</button>
      ${doneToday ? `<p class="mut small">✅ ${T("Done for today. Extra rounds are a bonus, the streak is already safe.", "Für heute erledigt. Extra-Runden sind Bonus, die Serie ist schon sicher.")}</p>` : ""}
    </section>
    <section class="card"><h3>💡 ${T("Why it works", "Warum es wirkt")}</h3><p class="mut small">${T("Short daily practice beats one long session. Turning things into pictures and stories is the trick memory champions use, and it gets easier every day.", "Kurz und täglich schlägt einmal lang. Dinge in Bilder und Geschichten verwandeln ist der Trick der Gedächtnismeister, und es wird jeden Tag leichter.")}</p>
      <div class="row"><button class="btn sm" id="wkNames">🙂 ${T("Names & faces", "Namen & Gesichter")}</button><button class="btn sm" id="wkPal">🏰 ${T("Memory palace", "Gedächtnispalast")}</button>${Views.memo ? `<button class="btn sm" id="wkMemo">🔢 ${T("Numbers & dates", "Zahlen & Daten")}</button>` : ""}</div></section>`;
    $("#wkGo").onclick = () => runWorkout(el);
    $("#wkNames").onclick = () => go("names"); $("#wkPal").onclick = () => go("palace");
    if ($("#wkMemo")) $("#wkMemo").onclick = () => go("memo");
  };

  function runWorkout(el) {
    Snd.unlock(); hold();
    const score = [0, 0, 0, 0], max = [3, 8, 4, 6];
    const head = (r, sub) => `<div class="wkhead">${ROUNDS.map(([e], i) => `<span class="${i < r ? "done" : i === r ? "on" : ""}">${i < r ? "✓" : e}</span>`).join("")}</div><h2>${ROUNDS[r][0]} ${T(ROUNDS[r][1], ROUNDS[r][2])}</h2>${sub ? `<p class="mut">${sub}</p>` : ""}`;
    const between = (r, next) => {
      el.innerHTML = `<section class="card center">${head(r + 1 > 3 ? 3 : r + 1)}<div class="mev">${score[r] === max[r] ? "🌟" : score[r] >= max[r] / 2 ? "👍" : "💪"}</div>
        <h1>${score[r]}/${max[r]}</h1><p class="mut">${score[r] === max[r] ? quip("right") : T("Nice, keep going!", "Gut, weiter so!")}</p>
        <button class="btn pri big wide" id="wkNext">${T("Next game ›", "Nächstes Spiel ›")}</button></section>`;
      $("#wkNext").onclick = next; $("#wkNext").focus();
    };

    // round 1: numbers, three of them, one digit longer after each right answer
    const numbers = () => {
      let k = 0;
      const show = () => {
        const len = W().lvl, num = Array.from({ length: len }, (_, i) => (i ? rnd(10) : 1 + rnd(9))).join(""), ms = 1200 + len * 600;
        el.innerHTML = `<section class="card center">${head(0, T("Look, remember, type it.", "Anschauen, merken, eintippen."))}<div class="mqtop"><span class="mut">${k + 1}/3</span><span class="mut">${len} ${T("digits", "Ziffern")}</span></div>
          <div class="mspan">${num.replace(/(\d{2})(?=\d)/g, "$1 ")}</div><div class="timerbar"><i id="wkBar" style="width:0"></i></div></section>`;
        const bar = $("#wkBar"); bar.style.transition = `width ${ms}ms linear`; requestAnimationFrame(() => requestAnimationFrame(() => (bar.style.width = "100%")));
        later(() => ask(num), ms);
      };
      const ask = (num) => {
        el.innerHTML = `<section class="card center">${head(0)}<p class="mut">${T("What was the number?", "Wie war die Zahl?")}</p>
          <input type="text" id="wkIn" class="mqin" inputmode="numeric" pattern="[0-9]*" autocomplete="off"><button class="btn pri wide big" id="wkOk">✓ ${T("Check", "Prüfen")}</button><div id="wkFb"></div></section>`;
        const inp = $("#wkIn"); later(() => inp.focus(), 50);
        const done = () => {
          if (inp.disabled) return; const ok = inp.value.replace(/\D/g, "") === num; inp.disabled = true; $("#wkOk").remove();
          if (ok) { score[0]++; Snd.sfx("good"); buzz(); } else { Snd.sfx("bad"); buzz(40); }
          W().lvl = Math.max(4, Math.min(16, W().lvl + (ok ? 1 : -1))); save();
          $("#wkFb").innerHTML = `<div class="mfb ${ok ? "good" : "bad"}"><b>${ok ? "✅ " + quip("right") : "❌ " + num}</b>${typeof pegLine === "function" ? `<div class="mpegs" id="wkPegs">${pegLine(num)}</div>${typeof pegLangChips === "function" ? pegLangChips() : ""}<small class="mut">${T("Tip: picture words make long numbers easy.", "Tipp: mit Merkwörtern werden lange Zahlen leicht.")}</small>` : ""}</div><button class="btn pri wide big" id="wkN">${T("Next ›", "Weiter ›")}</button>`;
          if (typeof bindPegLang === "function") bindPegLang($("#wkFb"), () => { $("#wkPegs").innerHTML = pegLine(num); });
          $("#wkN").onclick = () => { k++; if (k < 3) show(); else between(0, words); }; $("#wkN").focus();
        };
        $("#wkOk").onclick = done; inp.onkeydown = (e) => { if (e.key === "Enter") done(); };
      };
      show();
    };

    // round 2: words, see 8 for 25 s, then find them among 16
    const words = () => {
      const all = mix(ITEMS).slice(0, 16), shown = all.slice(0, 8), secs = 25;
      el.innerHTML = `<section class="card center">${head(1, T("Remember these 8 things. Tip: link them into a crazy story.", "Merk dir diese 8 Dinge. Tipp: verknüpfe sie zu einer verrückten Geschichte."))}
        <div class="witems">${shown.map((it) => `<span class="witem"><i>${itemEmo(it)}</i>${esc(itemName(it))}</span>`).join("")}</div>
        <div class="timerbar"><i id="wkBar" style="width:0"></i></div><button class="btn pri wide big" id="wkReady">🙈 ${T("Ready", "Fertig")}</button></section>`;
      const bar = $("#wkBar"); bar.style.transition = `width ${secs}s linear`; requestAnimationFrame(() => requestAnimationFrame(() => (bar.style.width = "100%")));
      const t = later(() => pickPhase(), secs * 1000);
      $("#wkReady").onclick = () => { clearTimeout(t); pickPhase(); };
      const pickPhase = () => {
        const grid = mix(all), sel = new Set();
        el.innerHTML = `<section class="card center">${head(1, T("Tap the 8 things you saw.", "Tippe die 8 Dinge an, die du gesehen hast."))}
          <div class="witems pick">${grid.map((it, i) => `<button class="witem" data-i="${i}"><i>${itemEmo(it)}</i>${esc(itemName(it))}</button>`).join("")}</div>
          <button class="btn pri wide big" id="wkDone">✓ ${T("Check", "Prüfen")} (<span id="wkCnt">0</span>/8)</button></section>`;
        $$("[data-i]", el).forEach((b) => b.onclick = () => { const i = +b.dataset.i; if (sel.has(i)) sel.delete(i); else if (sel.size < 8) sel.add(i); else return toast(T("You already picked 8", "Du hast schon 8 gewählt")); b.classList.toggle("on", sel.has(i)); $("#wkCnt").textContent = sel.size; buzz(6); });
        $("#wkDone").onclick = () => {
          let hit = 0;
          $$("[data-i]", el).forEach((b) => { const it = grid[+b.dataset.i], was = shown.includes(it), chose = sel.has(+b.dataset.i); b.disabled = true; if (was && chose) { hit++; b.classList.add("ok"); } else if (chose) b.classList.add("no"); else if (was) b.classList.add("miss"); });
          score[1] = hit; Snd.sfx(hit >= 6 ? "good" : "bad");
          $("#wkDone").outerHTML = `<p><b>${hit}/8</b> · <span class="mut">${T("green = found, dashed = missed", "grün = gefunden, gestrichelt = verpasst")}</span></p><button class="btn pri wide big" id="wkN">${T("Next ›", "Weiter ›")}</button>`;
          $("#wkN").onclick = () => between(1, names); $("#wkN").focus();
        };
      };
    };

    // round 3: names, meet 4 people, then name them
    const names = () => {
      const ppl = strangers(4); let k = 0;
      const meet = () => {
        const p = ppl[k];
        el.innerHTML = `<section class="card center">${head(2, T("Meet four people. Say each name out loud.", "Lerne vier Leute kennen. Sag jeden Namen laut."))}<div class="mqtop"><span class="mut">${k + 1}/4</span></div>
          <div class="nface">${p.face}</div><h1>${esc(p.n)}</h1><p class="mut">${p.hob[0]} ${esc(Lg() === "de" ? p.hob[2] : p.hob[1])}</p><p class="small">${hookLine(p)}</p>
          <button class="btn pri wide big" id="wkN">${k < 3 ? T("Next person ›", "Nächste Person ›") : T("Test me", "Frag mich")}</button></section>`;
        $("#wkN").onclick = () => { k++; if (k < 4) meet(); else { k = 0; order = mix(ppl); quiz(); } }; $("#wkN").focus();
      };
      let order = [];
      const quiz = () => {
        const p = order[k];
        el.innerHTML = `<section class="card center">${head(2, T("Who is this?", "Wer ist das?"))}<div class="mqtop"><span class="mut">${k + 1}/4</span></div><div class="nface">${p.face}</div>
          <div class="mopts">${choices(p, ppl).map((x) => `<button class="btn big" data-opt="${esc(x)}">${esc(x)}</button>`).join("")}</div><div id="wkFb"></div></section>`;
        $$("[data-opt]", el).forEach((b) => b.onclick = () => {
          const ok = b.dataset.opt === p.n; $$("[data-opt]", el).forEach((x) => { x.disabled = true; if (x.dataset.opt === p.n) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
          if (ok) { score[2]++; Snd.sfx("good"); buzz(); } else { Snd.sfx("bad"); buzz(40); }
          $("#wkFb").innerHTML = `<div class="mfb ${ok ? "good" : "bad"}"><b>${ok ? quip("right") : quip("wrong")}</b><small>${hookLine(p)}</small></div><button class="btn pri wide big" id="wkN">${T("Next ›", "Weiter ›")}</button>`;
          $("#wkN").onclick = () => { k++; if (k < 4) quiz(); else between(2, sequence); }; $("#wkN").focus();
        });
      };
      meet();
    };

    // round 4: order, six things flash up one after another, tap them back in order
    const sequence = () => {
      const seq = mix(ITEMS).slice(0, 6); let k = 0;
      const flash = () => {
        el.innerHTML = `<section class="card center">${head(3, T("Watch the order. Picture them walking through your front door one after another.", "Merk dir die Reihenfolge. Stell dir vor, wie sie nacheinander durch deine Haustür kommen."))}
          <div class="seqdots">${seq.map((_, i) => `<i class="${i < k ? "done" : i === k ? "on" : ""}"></i>`).join("")}</div><div class="nface pop">${itemEmo(seq[k])}</div><h2>${esc(itemName(seq[k]))}</h2></section>`;
        k++; later(() => (k < seq.length ? flash() : tap()), 1700);
      };
      const tap = () => {
        const grid = mix(seq), got = [];
        el.innerHTML = `<section class="card center">${head(3, T("Tap them in the same order.", "Tippe sie in der gleichen Reihenfolge an."))}
          <div class="seqout" id="wkOut">${seq.map(() => `<span>?</span>`).join("")}</div>
          <div class="witems pick">${grid.map((it, i) => `<button class="witem" data-i="${i}"><i>${itemEmo(it)}</i>${esc(itemName(it))}</button>`).join("")}</div><div id="wkFb"></div></section>`;
        $$("[data-i]", el).forEach((b) => b.onclick = () => {
          const it = grid[+b.dataset.i], pos = got.length; got.push(it); b.disabled = true; buzz(6);
          const slot = $("#wkOut").children[pos]; slot.textContent = itemEmo(it); slot.className = it === seq[pos] ? "ok" : "no";
          if (got.length < seq.length) return;
          score[3] = got.filter((x, i) => x === seq[i]).length; Snd.sfx(score[3] >= 4 ? "good" : "bad");
          $("#wkFb").innerHTML = `<div class="mfb ${score[3] >= 4 ? "good" : "bad"}"><b>${score[3]}/6</b><span>${T("Right order:", "Richtige Reihenfolge:")} ${seq.map(itemEmo).join(" → ")}</span></div><button class="btn pri wide big" id="wkN">${T("See my result 🎉", "Mein Ergebnis 🎉")}</button>`;
          $("#wkN").onclick = finish; $("#wkN").focus();
        });
      };
      flash();
    };

    const finish = () => {
      const w = W(), d = today(), pct = Math.round((score.reduce((a, b) => a + b, 0) / max.reduce((a, b) => a + b, 0)) * 100), first = w.days[d] == null;
      if (first) { w.streak = w.last === yday() ? w.streak + 1 : 1; w.last = d; w.best = Math.max(w.best, w.streak); }
      w.days[d] = Math.max(w.days[d] || 0, pct); w.count++;
      const keep = Object.keys(w.days).sort().slice(-60); w.days = Object.fromEntries(keep.map((k) => [k, w.days[k]]));
      save(); addXp(10 + Math.round(pct / 10)); badge("workout1"); if (w.streak >= 7) badge("workout7");
      Confetti.burst(first ? 220 : 100); Snd.sfx("win");
      el.innerHTML = `<section class="card center"><div class="mev">${first ? "🔥" : "💪"}</div><h1>${pct}%</h1>
        <p class="mut">${first ? T(`Workout done! Streak: ${w.streak} ${w.streak === 1 ? "day" : "days"}.`, `Training geschafft! Serie: ${w.streak} ${w.streak === 1 ? "Tag" : "Tage"}.`) : T("Bonus round done!", "Bonus-Runde geschafft!")}</p>
        <div class="wkres">${ROUNDS.map(([e, en, de], i) => `<div><span>${e} ${T(en, de)}</span><b>${score[i]}/${max[i]}</b></div>`).join("")}</div>
        <div class="wweek">${weekDots()}</div>
        <p class="small mut">${T("See you tomorrow! Your number level is now", "Bis morgen! Dein Zahlen-Level ist jetzt")} ${w.lvl} ${T("digits", "Ziffern")}.</p>
        <div class="row" style="justify-content:center"><button class="btn pri big" id="wkHome">🏠 ${T("Done", "Fertig")}</button><button class="btn big" id="wkBack">💪 ${T("Workout page", "Trainingsseite")}</button></div></section>`;
      $("#wkHome").onclick = () => go("home"); $("#wkBack").onclick = () => go("workout");
    };
    numbers();
  }

  /* =====================================================================
     2) NAMES & FACES
     ===================================================================== */
  Views.names = (el) => {
    const L = S.train.people;
    el.innerHTML = `<section class="card"><h1>🙂 ${T("Names & faces", "Namen & Gesichter")}</h1>
      <p class="mut">${T("Forget names right after hello? Three steps fix it:", "Namen gleich nach dem Hallo vergessen? Drei Schritte helfen:")}</p>
      <div class="nsteps"><div><b>1</b>${T("Say it back: “Nice to meet you, Rosa.”", "Wiederholen: „Freut mich, Rosa.“")}</div><div><b>2</b>${T("Turn the name into a picture: Rosa → 🌹", "Name in ein Bild verwandeln: Rosa → 🌹")}</div><div><b>3</b>${T("Stick the picture on the face: roses in her hair.", "Bild ans Gesicht kleben: Rosen in ihren Haaren.")}</div></div>
      <div class="row" style="margin-top:12px"><button class="btn pri big" id="nMeet">🎲 ${T("Meet 5 new people", "5 neue Leute kennenlernen")}</button>${L.length ? `<button class="btn pri big" id="nMine">🤝 ${T("Practice my people", "Meine Leute üben")} (${L.length})</button>` : ""}</div>
      ${S.train.namesBest ? `<p class="mut small">🏆 ${T("Best", "Rekord")}: ${S.train.namesBest}/5</p>` : ""}</section>
    <section class="card"><h3>🪄 ${T("Find a picture for any name", "Ein Bild für jeden Namen finden")}</h3>
      <input type="text" id="nHook" placeholder="${T("Type a name, e.g. Max", "Namen eingeben, z. B. Max")}" maxlength="30" autocomplete="off"><div id="nHookOut" class="small" style="margin-top:8px"></div></section>
    <section class="card"><h3>➕ ${T("Someone you just met", "Jemand, den du gerade kennengelernt hast")}</h3>
      <input type="text" id="nN" placeholder="${T("Name", "Name")}" maxlength="40" autocomplete="off">
      <input type="text" id="nW" placeholder="${T("Where did you meet? e.g. bike club", "Wo kennengelernt? z. B. Radverein")}" maxlength="60" autocomplete="off" style="margin-top:8px">
      <input type="text" id="nF" placeholder="${T("Something to remember, e.g. red glasses, has a dog", "Merkmal, z. B. rote Brille, hat einen Hund")}" maxlength="80" autocomplete="off" style="margin-top:8px">
      <label class="btn sm" style="margin-top:8px">📷 ${T("Add photo (optional)", "Foto dazu (optional)")}<input type="file" id="nPic" accept="image/*" hidden></label> <span id="nPicOk" class="small"></span>
      <div id="nPrev" class="small" style="margin:8px 0"></div>
      <button class="btn pri wide" id="nAdd">➕ ${T("Save", "Speichern")}</button>
      <p class="mut small">${T("Stored only on this phone.", "Wird nur auf diesem Handy gespeichert.")}</p></section>
    ${L.length ? `<section class="card"><h3>🤝 ${T("Your people", "Deine Leute")} (${L.length})</h3>${L.slice().reverse().map((p) => `<div class="mrow">${avatar(p, "sm")}<div><b>${esc(p.n)}</b><small>${esc([p.w, p.f].filter(Boolean).join(" · "))}</small></div><button class="btn sm" data-del="${p.id}" aria-label="${T("Remove", "Entfernen")}">🗑️</button></div>`).join("")}</section>` : ""}`;
    $("#nMeet").onclick = () => meetGame(el);
    if ($("#nMine")) $("#nMine").onclick = () => mineGame(el);
    const hk = $("#nHook"); hk.oninput = () => { const v = hk.value.trim(); $("#nHookOut").innerHTML = v ? hookTip(v) : ""; };
    let pic = "";
    $("#nPic").onchange = (e) => { const f = e.target.files[0]; if (!f) return; shrink(f).then((d) => { pic = d; $("#nPicOk").innerHTML = `<img class="nav sm" src="${d}" alt="">`; }).catch(() => toast(T("Couldn't read that photo", "Foto konnte nicht gelesen werden"))); };
    $("#nN").oninput = () => { const v = $("#nN").value.trim(); $("#nPrev").innerHTML = v ? hookTip(v) : ""; };
    $("#nAdd").onclick = () => {
      const n = $("#nN").value.trim(); if (!n) return toast(T("Name please", "Bitte einen Namen"));
      L.push({ id: Date.now().toString(36), n, w: $("#nW").value.trim(), f: $("#nF").value.trim(), pic, d: today() }); save();
      Snd.sfx("match"); toast("🤝 " + T("Saved", "Gespeichert")); go("names");
    };
    $$("[data-del]", el).forEach((b) => b.onclick = () => { const p = L.find((x) => x.id === b.dataset.del); if (!p || !confirm(T(`Remove ${p.n}?`, `${p.n} entfernen?`))) return; S.train.people = L.filter((x) => x !== p); save(); go("names"); });
  };
  const avatar = (p, cls = "") => (p.pic ? `<img class="nav ${cls}" src="${p.pic}" alt="">` : `<span class="nav ${cls} ini">${esc((p.n || "?").trim().charAt(0).toUpperCase())}</span>`);
  function hookTip(v) {
    const h = hookOf(v);
    if (h) return `${h[2]} <b>${esc(v)}</b> ${esc(Lg() === "de" ? h[4] : h[3])}`;
    return T(`💭 What does <b>${esc(v)}</b> sound like? Find a thing, an animal or a famous person with a similar sound, and picture it on their head.`, `💭 Wonach klingt <b>${esc(v)}</b>? Such ein Ding, ein Tier oder eine berühmte Person mit ähnlichem Klang und stell es dir auf dem Kopf vor.`);
  }
  // photos are made small (120 px) so many people fit in the phone's storage
  function shrink(file) {
    return new Promise((ok, bad) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => { const s = 120, c = document.createElement("canvas"), r = Math.max(s / img.width, s / img.height); c.width = c.height = s; c.getContext("2d").drawImage(img, (s - img.width * r) / 2, (s - img.height * r) / 2, img.width * r, img.height * r); URL.revokeObjectURL(url); ok(c.toDataURL("image/jpeg", 0.7)); };
      img.onerror = () => { URL.revokeObjectURL(url); bad(); };
      img.src = url;
    });
  }

  function meetGame(el) {
    Snd.unlock(); hold();
    const ppl = strangers(5); let k = 0, right = 0, order = [];
    const meet = () => {
      const p = ppl[k];
      el.innerHTML = `<section class="card center memoq">${top("🙂 " + T("Meet", "Kennenlernen"), k + 1, 5)}
        <div class="nface">${p.face}</div><h1>${esc(p.n)}</h1><p class="mut">${p.hob[0]} ${esc(Lg() === "de" ? p.hob[2] : p.hob[1])}</p>
        <div class="mfb good"><span>${hookLine(p)}</span><small class="mut">${T("See the picture on this face for three seconds.", "Sieh das Bild drei Sekunden lang auf diesem Gesicht.")}</small></div>
        <div class="row" style="justify-content:center"><button class="btn" id="nSay">🔊 ${T("Hear the name", "Namen hören")}</button><button class="btn pri big" id="nNext">${k < 4 ? T("Next person ›", "Nächste Person ›") : T("Test me", "Frag mich")}</button></div></section>`;
      $("#nSay").onclick = () => Voice.say(T(`Hi, I'm ${p.n}`, `Hallo, ich bin ${p.n}`), S.lang === "de" ? "de-DE" : "en-US", { force: true });
      $("#nNext").onclick = () => { k++; if (k < 5) meet(); else { k = 0; order = mix(ppl); quiz(); } }; $("#nNext").focus();
    };
    const quiz = () => {
      const p = order[k], typed = k >= 3; // the last two: type the name
      el.innerHTML = `<section class="card center memoq">${top("🙂 " + T("Who is this?", "Wer ist das?"), k + 1, 5, ` · ✅ ${right}`)}
        <div class="nface">${p.face}</div><p class="mut">${p.hob[0]} ${esc(Lg() === "de" ? p.hob[2] : p.hob[1])}</p>
        ${typed ? `<input type="text" id="nIn" class="mqin" autocomplete="off" autocapitalize="words" placeholder="${T("Name", "Name")}"><button class="btn pri wide big" id="nOk">✓ ${T("Check", "Prüfen")}</button>`
          : `<div class="mopts">${choices(p, ppl).map((x) => `<button class="btn big" data-opt="${esc(x)}">${esc(x)}</button>`).join("")}</div>`}<div id="nFb"></div></section>`;
      const check = (val, btn) => {
        if ($("#nFb").dataset.done) return; $("#nFb").dataset.done = 1;
        const ok = norm(val) === norm(p.n);
        $$(".memoq button[data-opt], .memoq input", el).forEach((x) => { x.disabled = true; if (x.dataset.opt === p.n) x.classList.add("ok"); else if (x === btn && !ok) x.classList.add("no"); });
        if ($("#nOk")) $("#nOk").remove();
        if (ok) { right++; Snd.sfx("good"); buzz(); addXp(2); } else { Snd.sfx("bad"); buzz(40); }
        $("#nFb").innerHTML = `<div class="mfb ${ok ? "good" : "bad"}"><b>${ok ? quip("right") : "❌ " + esc(p.n)}</b><small>${hookLine(p)}</small></div><button class="btn pri wide big" id="nNext">${k < 4 ? T("Next ›", "Weiter ›") : T("Finish 🎉", "Fertig 🎉")}</button>`;
        $("#nNext").onclick = () => { k++; if (k < 5) quiz(); else end(); }; $("#nNext").focus();
      };
      if (typed) { const inp = $("#nIn"); later(() => inp.focus(), 50); $("#nOk").onclick = () => check(inp.value); inp.onkeydown = (e) => { if (e.key === "Enter") check(inp.value); }; }
      else $$("[data-opt]", el).forEach((b) => b.onclick = () => check(b.dataset.opt, b));
    };
    const end = () => {
      const pct = right * 20; if (right > S.train.namesBest) S.train.namesBest = right; save(); addXp(5); cheer(pct); if (right === 5) badge("names5");
      doneScreen(el, right === 5 ? "🏆" : right >= 3 ? "🎉" : "💪", `${right}/5`, right === 5 ? T("Perfect! You'd be great at parties.", "Perfekt! Du wärst der Star jeder Party.") : T("Every round makes it easier. Try again!", "Jede Runde macht es leichter. Nochmal!"), () => meetGame(el), () => go("names"));
    };
    meet();
  }

  function mineGame(el) {
    Snd.unlock(); hold();
    const all = S.train.people, ppl = mix(all).slice(0, 10), n = ppl.length; let k = 0, right = 0;
    const ask = () => {
      const p = ppl[k], mc = all.length >= 4 && k % 2 === 0, opts = mc ? mix([p, ...mix(all.filter((x) => x !== p)).slice(0, 3)]) : [];
      el.innerHTML = `<section class="card center memoq">${top("🤝 " + T("Who is this?", "Wer ist das?"), k + 1, n, ` · ✅ ${right}`)}
        ${avatar(p, "big")}<p>${p.w ? `📍 ${esc(p.w)}` : ""}${p.f ? `<br>✨ ${esc(p.f)}` : ""}</p>
        ${mc ? `<div class="mopts">${opts.map((x) => `<button class="btn big" data-opt="${esc(x.id)}">${esc(x.n)}</button>`).join("")}</div>`
          : `<input type="text" id="nIn" class="mqin" autocomplete="off" autocapitalize="words" placeholder="${T("Name", "Name")}"><button class="btn pri wide big" id="nOk">✓ ${T("Check", "Prüfen")}</button><button class="btn wide" id="nIdk" style="margin-top:8px">🤷 ${T("No idea, show me", "Keine Ahnung, zeig's mir")}</button>`}
        <div id="nFb"></div></section>`;
      const check = (ok, btn) => {
        if ($("#nFb").dataset.done) return; $("#nFb").dataset.done = 1;
        $$(".memoq button[data-opt], .memoq input", el).forEach((x) => { x.disabled = true; if (x.dataset.opt === p.id) x.classList.add("ok"); else if (x === btn && !ok) x.classList.add("no"); });
        ["#nOk", "#nIdk"].forEach((s) => $(s) && $(s).remove());
        if (ok) { right++; Snd.sfx("good"); buzz(); addXp(2); } else { Snd.sfx("bad"); buzz(40); }
        $("#nFb").innerHTML = `<div class="mfb ${ok ? "good" : "bad"}"><b>${ok ? quip("right") : "❌ " + esc(p.n)}</b><small>${hookTip(p.n)}</small></div><button class="btn pri wide big" id="nNext">${k + 1 < n ? T("Next ›", "Weiter ›") : T("Finish 🎉", "Fertig 🎉")}</button>`;
        $("#nNext").onclick = () => { k++; if (k < n) ask(); else end(); }; $("#nNext").focus();
      };
      if (mc) $$("[data-opt]", el).forEach((b) => b.onclick = () => check(b.dataset.opt === p.id, b));
      else {
        const inp = $("#nIn"), first = (s) => norm(s).split(" ")[0]; later(() => inp.focus(), 50);
        const go2 = () => { const v = norm(inp.value); if (!v) return; check(v === norm(p.n) || v === first(p.n)); };
        $("#nOk").onclick = go2; inp.onkeydown = (e) => { if (e.key === "Enter") go2(); }; $("#nIdk").onclick = () => check(false);
      }
    };
    const end = () => { const pct = Math.round((right / n) * 100); save(); addXp(5); cheer(pct); doneScreen(el, pct === 100 ? "🏆" : pct >= 60 ? "🎉" : "💪", `${right}/${n}`, pct === 100 ? T("You know them all!", "Du kennst alle!") : T("Practice again tomorrow and they'll stick.", "Morgen nochmal üben, dann sitzen sie."), () => mineGame(el), () => go("names")); };
    ask();
  }

  /* =====================================================================
     3) MEMORY PALACE
     ===================================================================== */
  Views.palace = (el) => {
    const R = S.train.route, have = new Set(R.map((p) => p.n));
    el.innerHTML = `<section class="card"><h1>🏰 ${T("Memory palace", "Gedächtnispalast")}</h1>
      <p class="mut">${T("The oldest memory trick there is: walk through your home in your mind and leave one thing at each spot. To remember, just walk the same way again.", "Der älteste Gedächtnistrick überhaupt: geh in Gedanken durch deine Wohnung und leg an jeden Ort ein Ding. Zum Erinnern gehst du einfach den gleichen Weg nochmal.")}</p>
      ${R.length >= 3 ? `<div class="row"><button class="btn pri big" id="pWalk">🚶 ${T("Practice walk", "Übungsrunde")}</button><button class="btn big" id="pOwn">📝 ${T("Remember my own list", "Eigene Liste merken")}</button></div>
        ${S.train.palBest ? `<p class="mut small">🏆 ${T("Best", "Rekord")}: ${S.train.palBest} ${T("in a row", "am Stück")}</p>` : ""}`
        : `<p><b>${T("Step 1: build your route.", "Schritt 1: bau deinen Weg.")}</b> ${T("Tap the places below in the order you walk through your home. At least 3, best 10.", "Tippe die Orte unten in der Reihenfolge an, in der du durch deine Wohnung gehst. Mindestens 3, am besten 10.")}</p>`}</section>
    <section class="card"><h3>🗺️ ${T("My route", "Mein Weg")} (${R.length})</h3>
      ${R.length ? `<ol class="proute">${R.map((p, i) => `<li><span class="em">${p.e}</span><b>${esc(p.n)}</b><button class="btn sm" data-up="${i}" ${i ? "" : "disabled"} aria-label="${T("Move up", "Nach oben")}">↑</button><button class="btn sm" data-rm="${i}" aria-label="${T("Remove", "Entfernen")}">✕</button></li>`).join("")}</ol>` : `<p class="mut small">${T("Empty so far.", "Noch leer.")}</p>`}
      <label class="lbl">${T("Tap to add the next place", "Antippen, um den nächsten Ort anzuhängen")}</label>
      <div class="chips">${PLACES.filter((p) => !have.has(Lg() === "de" ? p[2] : p[1])).map((p) => `<button class="chip" data-add="${esc(p[0])}|${esc(Lg() === "de" ? p[2] : p[1])}">${p[0]} ${esc(Lg() === "de" ? p[2] : p[1])}</button>`).join("")}</div>
      <div class="row" style="margin-top:10px"><input type="text" id="pNew" placeholder="${T("Or your own spot, e.g. Grandma's clock", "Oder ein eigener Ort, z. B. Omas Uhr")}" maxlength="40" autocomplete="off" style="flex:1"><button class="btn" id="pAddOwn">➕</button></div>
      ${R.length ? `<div class="row" style="margin-top:10px"><button class="btn sm" id="pLearn">👀 ${T("Walk my route once", "Meinen Weg einmal abgehen")}</button><button class="btn sm" id="pClear">🗑️ ${T("Start over", "Neu anfangen")}</button></div>` : ""}</section>
    <section class="card"><h3>💡 ${T("Tips", "Tipps")}</h3><ul class="small">
      <li>${T("Use places you really know and always walk the same direction.", "Nimm Orte, die du wirklich kennst, und geh immer in die gleiche Richtung.")}</li>
      <li>${T("Make each picture huge, silly and moving: a banana dancing on the doormat.", "Mach jedes Bild riesig, albern und bewegt: eine Banane tanzt auf der Fußmatte.")}</li>
      <li>${T("Great for shopping lists, speeches, to-dos and long numbers (two digits per spot with picture words).", "Super für Einkaufslisten, Reden, To-dos und lange Zahlen (zwei Ziffern pro Ort mit Merkwörtern).")}</li></ul></section>`;
    $$("[data-add]", el).forEach((b) => b.onclick = () => { if (R.length >= 30) return toast(T("30 places is plenty", "30 Orte sind genug")); const [e, n] = b.dataset.add.split("|"); R.push({ e, n }); save(); buzz(6); go("palace"); });
    const addOwn = () => { const n = $("#pNew").value.trim(); if (!n) return; if (R.length >= 30) return toast(T("30 places is plenty", "30 Orte sind genug")); R.push({ e: "📍", n: n.slice(0, 40) }); save(); go("palace"); };
    $("#pAddOwn").onclick = addOwn; $("#pNew").onkeydown = (e) => { if (e.key === "Enter") addOwn(); };
    $$("[data-up]", el).forEach((b) => b.onclick = () => { const i = +b.dataset.up; [R[i - 1], R[i]] = [R[i], R[i - 1]]; save(); go("palace"); });
    $$("[data-rm]", el).forEach((b) => b.onclick = () => { R.splice(+b.dataset.rm, 1); save(); go("palace"); });
    if ($("#pClear")) $("#pClear").onclick = () => { if (confirm(T("Delete your whole route?", "Den ganzen Weg löschen?"))) { S.train.route = []; save(); go("palace"); } };
    if ($("#pLearn")) $("#pLearn").onclick = () => walkRoute(el);
    if ($("#pWalk")) $("#pWalk").onclick = () => howMany(el);
    if ($("#pOwn")) $("#pOwn").onclick = () => ownList(el);
  };

  // just walk the empty route once, place by place, so it is in your head
  function walkRoute(el) {
    const R = S.train.route; let k = 0; hold();
    const step = () => {
      const p = R[k];
      el.innerHTML = `<section class="card center memoq">${top("🗺️ " + T("My route", "Mein Weg"), k + 1, R.length)}<div class="nface">${p.e}</div><h1>${esc(p.n)}</h1>
        <p class="mut">${T("Close your eyes and see this spot. What colour is it? What's next to it?", "Augen zu und den Ort sehen. Welche Farbe hat er? Was ist daneben?")}</p>
        <div class="row" style="justify-content:center">${k ? `<button class="btn big" id="pPrev">‹</button>` : ""}<button class="btn pri big" id="pNext">${k + 1 < R.length ? T("Next spot ›", "Nächster Ort ›") : T("Done ✓", "Fertig ✓")}</button></div></section>`;
      if ($("#pPrev")) $("#pPrev").onclick = () => { k--; step(); };
      $("#pNext").onclick = () => { k++; if (k < R.length) step(); else go("palace"); }; $("#pNext").focus();
    };
    step();
  }

  function howMany(el) {
    const n = S.train.route.length, opts = [5, 10, 15, 20].filter((x) => x < n).concat(n);
    sheet(`<h2>🚶 ${T("Practice walk", "Übungsrunde")}</h2><p class="mut">${T("I'll put one thing at each spot. Picture it there, then walk back and name them all.", "Ich lege an jeden Ort ein Ding. Stell es dir dort vor, dann geh zurück und nenn alle.")}</p>
      <div class="chips">${[...new Set(opts)].map((x) => `<button class="chip" data-n="${x}">${x} ${T("spots", "Orte")}</button>`).join("")}</div>`, (s) => {
      $$("[data-n]", s).forEach((b) => b.onclick = () => { closeSheet(); palaceGame(el, mix(ITEMS).slice(0, Math.min(+b.dataset.n, ITEMS.length)), false); });
    });
  }

  function ownList(el) {
    sheet(`<h2>📝 ${T("Remember my own list", "Eigene Liste merken")}</h2><p class="mut">${T("Shopping list, to-dos, a speech: one thing per line. Each one goes to the next spot on your route.", "Einkaufsliste, To-dos, eine Rede: ein Ding pro Zeile. Jedes kommt an den nächsten Ort auf deinem Weg.")}</p>
      <textarea id="olTx" rows="8" placeholder="${T("milk\nbread\ncall the dentist", "Milch\nBrot\nZahnarzt anrufen")}">${esc(S.train.ownList)}</textarea>
      <p class="mut small">${T("Your route has", "Dein Weg hat")} ${S.train.route.length} ${T("spots", "Orte")}.</p>
      <button class="btn pri wide big" id="olGo">🚶 ${T("Place them", "Ablegen")}</button>`, (s) => {
      $("#olGo", s).onclick = () => {
        const tx = $("#olTx", s).value, lines = tx.split("\n").map((x) => x.trim()).filter(Boolean).slice(0, S.train.route.length);
        if (!lines.length) return toast(T("Write at least one thing", "Schreib mindestens ein Ding"));
        S.train.ownList = tx.slice(0, 2000); save(); closeSheet();
        palaceGame(el, lines.map((w) => ({ e: "📝", w })), true);
      };
    });
  }

  // place the things along the route, then walk it back
  function palaceGame(el, things, own) {
    Snd.unlock(); hold();
    const R = S.train.route, n = things.length; let k = 0, right = 0, run = 0, bestRun = 0;
    const place = () => {
      const p = R[k], it = things[k];
      el.innerHTML = `<section class="card center memoq">${top("🏰 " + T("Place it", "Ablegen"), k + 1, n)}
        <div class="pscene"><div><span class="nface">${p.e}</span><b>${esc(p.n)}</b></div><i>+</i><div><span class="nface pop">${itemEmo(it)}</span><b>${esc(itemName(it))}</b></div></div>
        <div class="mfb good"><span>🎬 ${T(`See <b>${esc(itemName(it))}</b> at your <b>${esc(p.n)}</b>.`, `Sieh <b>${esc(itemName(it))}</b> bei: <b>${esc(p.n)}</b>.`)} ${pick(ACTIONS[Lg()])}</span></div>
        <div class="row" style="justify-content:center">${k ? `<button class="btn big" id="pPrev">‹</button>` : ""}<button class="btn pri big" id="pNext">${k + 1 < n ? T("Next spot ›", "Nächster Ort ›") : T("Now walk back 🚶", "Jetzt zurückgehen 🚶")}</button></div></section>`;
      if ($("#pPrev")) $("#pPrev").onclick = () => { k--; place(); };
      $("#pNext").onclick = () => { k++; if (k < n) place(); else { k = 0; recall(); } }; $("#pNext").focus();
    };
    const recall = () => {
      const p = R[k], it = things[k];
      const fb = (ok) => {
        if (ok) { right++; run++; bestRun = Math.max(bestRun, run); Snd.sfx("good"); buzz(); } else { run = 0; Snd.sfx("bad"); buzz(40); }
        const nb = $("#pNx"); nb.hidden = false; nb.focus();
      };
      if (own) { // your own list: think of it, then reveal and say if you had it
        el.innerHTML = `<section class="card center memoq">${top("🚶 " + T("Walk back", "Zurückgehen"), k + 1, n, ` · ✅ ${right}`)}<div class="nface">${p.e}</div><h1>${esc(p.n)}</h1>
          <p class="mut">${T("What did you leave here?", "Was hast du hier abgelegt?")}</p>
          <div id="pAns"><button class="btn pri wide big" id="pShow">👀 ${T("Show me", "Zeigen")}</button></div><button class="btn pri wide big" id="pNx" hidden>${k + 1 < n ? T("Next spot ›", "Nächster Ort ›") : T("Finish 🎉", "Fertig 🎉")}</button></section>`;
        $("#pShow").onclick = () => {
          $("#pAns").innerHTML = `<div class="mbig" style="font-size:34px">${esc(itemName(it))}</div><div class="mopts"><button class="btn big" id="pY">✅ ${T("I had it", "Gewusst")}</button><button class="btn big" id="pN">❌ ${T("Missed it", "Nicht gewusst")}</button></div>`;
          $("#pY").onclick = () => { $$("#pAns button").forEach((b) => (b.disabled = true)); $("#pY").classList.add("ok"); fb(true); };
          $("#pN").onclick = () => { $$("#pAns button").forEach((b) => (b.disabled = true)); $("#pN").classList.add("no"); fb(false); };
        };
      } else { // practice walk: pick the right thing from the ones you placed
        const opts = mix(things);
        el.innerHTML = `<section class="card center memoq">${top("🚶 " + T("Walk back", "Zurückgehen"), k + 1, n, ` · ✅ ${right}`)}<div class="nface">${p.e}</div><h1>${esc(p.n)}</h1>
          <p class="mut">${T("What is at this spot?", "Was ist an diesem Ort?")}</p>
          <div class="witems pick">${opts.map((x, i) => `<button class="witem" data-i="${i}"><i>${itemEmo(x)}</i>${esc(itemName(x))}</button>`).join("")}</div>
          <button class="btn pri wide big" id="pNx" hidden>${k + 1 < n ? T("Next spot ›", "Nächster Ort ›") : T("Finish 🎉", "Fertig 🎉")}</button></section>`;
        $$("[data-i]", el).forEach((b) => b.onclick = () => {
          const ok = opts[+b.dataset.i] === it;
          $$("[data-i]", el).forEach((x) => { x.disabled = true; if (opts[+x.dataset.i] === it) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
          fb(ok);
        });
      }
      $("#pNx").onclick = () => { k++; if (k < n) recall(); else end(); };
    };
    const end = () => {
      const pct = Math.round((right / n) * 100);
      if (!own && bestRun > S.train.palBest) S.train.palBest = bestRun;
      if (!own && n >= 10 && right === n) badge("palace10");
      save(); addXp(5 + right); cheer(pct);
      doneScreen(el, pct === 100 ? "🏰" : pct >= 60 ? "🎉" : "💪", `${right}/${n}`,
        pct === 100 ? T("Perfect walk! That's how memory champions do it.", "Perfekter Rundgang! So machen es Gedächtnismeister.") : T("Walk it once more and make the weak pictures crazier.", "Geh ihn nochmal und mach die schwachen Bilder verrückter."),
        () => (own ? ownList(el) : palaceGame(el, mix(ITEMS).slice(0, n), false)), () => go("palace"));
    };
    place();
  }

  /* ---------- entry points: home card, home tiles, links ---------- */
  const _homeT = Views.home;
  Views.home = (el, arg) => {
    _homeT(el, arg);
    const w = W(), done = w.days[today()] != null, st = curStreak();
    const card = document.createElement("button"); card.className = "card wkcard" + (done ? " done" : ""); card.id = "hWk";
    card.innerHTML = `<span class="em">${done ? "✅" : "💪"}</span><div><b>${T("5-minute memory workout", "5-Minuten-Gedächtnistraining")}</b><small>${done ? T("Done today. See you tomorrow!", "Heute geschafft. Bis morgen!") : st ? T(`Keep your ${st}-day streak alive`, `Halte deine ${st}-Tage-Serie am Leben`) : T("Numbers, words, names, order", "Zahlen, Wörter, Namen, Reihenfolge")}</small></div><span class="wkfire">🔥 ${st}</span>`;
    el.prepend(card); // first thing on the home screen, so the daily habit is one tap away
    card.onclick = () => go("workout");
    const g = el.querySelector(".grid");
    if (g) {
      const memo = g.querySelector("#hMemo"), html = `<button class="tile nametile" id="hNames"><span class="em">🙂</span><b>${T("Names & faces", "Namen & Gesichter")}</b><small>${T("Remember people you meet", "Leute merken, die du triffst")}</small></button>
        <button class="tile paltile" id="hPal"><span class="em">🏰</span><b>${T("Memory palace", "Gedächtnispalast")}</b><small>${T("Walk your home, remember anything", "Durch die Wohnung gehen, alles merken")}</small></button>`;
      if (memo) memo.insertAdjacentHTML("afterend", html); else g.insertAdjacentHTML("afterbegin", html);
      $("#hNames", g).onclick = () => go("names"); $("#hPal", g).onclick = () => go("palace");
    }
  };
  const _memoT = Views.memo;
  if (_memoT) Views.memo = (el, arg) => {
    _memoT(el, arg);
    const g = el.querySelector(".grid"); if (!g) return;
    g.insertAdjacentHTML("beforeend", `<button class="tile" id="mPal"><span class="em">🏰</span><b>${T("Memory palace", "Gedächtnispalast")}</b><small>${T("Long numbers along your route", "Lange Zahlen entlang deines Wegs")}</small></button>`);
    $("#mPal", g).onclick = () => go("palace");
  };
})();
