// 🎄 Weihnachtsküche: Adventskalender (24 Türle), Countdown bis Heiligabend, Schnee, Weihnachtsmenü, Plätzchen-Backliste.
// Registers #/xmas and a December banner on the home page. Text is German + English (L(de, en)).
(window.CM_ADDONS = window.CM_ADDONS || []).push(function (CM) {
  "use strict";
  const { $, $$, esc, ls, ss, toast, modal, confetti, card, WULF, byId, SND, routes } = CM;
  const en = () => !!(window.LANG && LANG.on());
  const L = (de, e) => (en() ? e : de);
  const rname = (r) => (en() && r.en ? r.en : r.n);

  // ---------- dates ----------
  const now = () => new Date();
  const isDec = () => now().getMonth() === 11;
  const advYear = () => { const d = now(); return d.getMonth() === 11 ? d.getFullYear() : d.getFullYear() - 1; };
  function doorOpenable(n) { const d = now(); return d.getMonth() !== 11 || d.getDate() >= n; }
  function nextTarget() {
    const d = now(), y = d.getFullYear(), eve = new Date(y, 11, 24, 18, 0, 0), ny = new Date(y + 1, 0, 1, 0, 0, 0);
    if (d < eve) return { t: eve, de: "bis Heiligabend (24. Dez., 18 Uhr)", en: "until Christmas Eve (Dec 24, 6 pm)" };
    if (d.getMonth() === 11 && d.getDate() <= 26) return { t: ny, xmas: true, de: "bis Silvester – Guten Rutsch!", en: "until New Year's – happy holidays!" };
    return { t: ny, de: "bis Neujahr", en: "until New Year's" };
  }

  // ---------- snow ----------
  const reduced = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const snowWanted = () => { const v = ls("snow", null); return v == null ? isDec() && !reduced() : v; };
  let snow = null;
  function snowStart() {
    if (snow) return;
    const c = document.createElement("canvas"); c.id = "snow"; c.setAttribute("aria-hidden", "true"); document.body.appendChild(c);
    const x = c.getContext("2d"); let W = 0, H = 0;
    const size = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
    size(); addEventListener("resize", size);
    const F = Array.from({ length: Math.min(90, Math.round(innerWidth / 9)) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1.2 + Math.random() * 3.2, s: 0.4 + Math.random() * 1.1, w: Math.random() * 6.28 }));
    snow = { c, size, raf: 0 };
    (function tick() {
      if (!snow) return;
      if (!document.hidden) {
        x.clearRect(0, 0, W, H); x.fillStyle = "rgba(255,255,255,.9)"; x.shadowColor = "rgba(120,160,220,.6)"; x.shadowBlur = 3;
        F.forEach((f) => { f.y += f.s; f.w += 0.02; f.x += Math.sin(f.w) * 0.5; if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; } x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill(); });
      }
      snow.raf = requestAnimationFrame(tick);
    })();
  }
  function snowStop() { if (!snow) return; cancelAnimationFrame(snow.raf); removeEventListener("resize", snow.size); snow.c.remove(); snow = null; }
  function setSnow(on) { ss("snow", on); on ? snowStart() : snowStop(); $$("[data-snow]").forEach((b) => (b.textContent = snowLabel())); }
  const snowLabel = () => (snow ? L("❄️ Schnee aus", "❄️ Snow off") : L("❄️ Schnee an", "❄️ Let it snow"));
  if (snowWanted()) snowStart();
  document.addEventListener("click", (e) => { if (e.target.closest("[data-snow]")) { setSnow(!snow); SND.pop(); } });

  // ---------- Adventskalender ----------
  // [emoji, Titel, Text, English title, English text, Rezept-ID oder Link]
  const DOORS = [
    ["🕯️", "Es geht los!", "Wuff! Ab heute gibt's jeden Tag ein Türle. Chef Wulf hat schon heimlich in alle reingeschnuppert …", "Here we go!", "Woof! From today on there's a door every day. Chef Wulf has already secretly sniffed into all of them …"],
    ["🍪", "Butterbredle", "Heut wird ausgestochen! Butterbredle sind die badischen Weihnachtsplätzchen schlechthin – perfekt mit Kindern.", "Butter cookies", "Time to cut out cookies! Butterbredle are THE Baden Christmas cookie – perfect with kids.", "ds-butterbredle"],
    ["🌙", "Vanillekipferl", "Zarte Kipferl in Vanillezucker. Die zerbrochenen muss der Bäcker leider selber essen.", "Vanilla crescents", "Tender crescents in vanilla sugar. The broken ones, sadly, the baker has to eat.", "ds-vanillekipferl"],
    ["🌿", "Barbarazweige", "Am 4. Dezember schneidet man Kirsch- oder Forsythienzweige und stellt sie ins Wasser. Blühen sie an Weihnachten, bringt das Glück fürs neue Jahr.", "Barbara branches", "On December 4th you cut cherry or forsythia branches and put them in water. If they bloom by Christmas, it brings luck for the new year."],
    ["⭐", "Zimtsterne", "Mandeln, Zimt und weiße Glasur – und ganz nebenbei glutenfrei.", "Cinnamon stars", "Almonds, cinnamon and white icing – and gluten-free, too.", "ds-zimtsterne"],
    ["🎅", "Nikolaus kommt", "Heut Abend Stiefel putzen und vor die Tür stellen! Chef Wulf stellt seinen Napf raus – man weiß ja nie.", "St. Nicholas is coming", "Tonight, polish your boots and put them outside the door! Chef Wulf puts out his bowl – you never know."],
    ["🍎", "Bratäpfel", "Wenn's draußen kalt ist (oder in San Diego unter 15 °C): Bratapfel mit Vanillesoße.", "Baked apples", "When it's cold outside (or below 15 °C in San Diego): baked apples with vanilla sauce.", "ds-bratapfel"],
    ["😂", "Wulfs Witz", "Was sagt der Lebkuchen zum Stollen? „Du bist heut aber ganz schön gepudert!“", "Wulf's joke", "What does the gingerbread say to the stollen? “You're very powdered today!”"],
    ["🍞", "Stollen-Zeit", "Höchste Zeit für den Christstollen – er braucht noch gut zwei Wochen zum Durchziehen!", "Stollen time", "High time for the Christmas stollen – it needs a good two weeks to mellow!", "bk-christstollen"],
    ["🎡", "Christkindelsmarkt", "Der Christkindelsmarkt in Baden-Baden vor dem Kurhaus gehört zu den schönsten im Land – Lichter, Bredle und Glühwein.", "Christmas market", "The Christmas market in front of the Kurhaus in Baden-Baden is one of the prettiest in the country – lights, cookies and mulled wine."],
    ["❄️", "Küchen-Tipp", "Plätzchen frisch halten: mürbe Bredle in eine Blechdose, weiche Lebkuchen mit einem Apfelschnitz in eine andere – nie mischen, sonst wird alles weich!", "Kitchen tip", "Keep cookies fresh: crisp butter cookies in one tin, soft gingerbread with an apple slice in another – never mix them, or everything goes soft!"],
    ["🥨", "Springerle", "Schwäbische Anis-Bildplätzchen. Manche Holzmodel sind über 100 Jahre alt!", "Springerle", "Swabian anise picture cookies. Some wooden molds are over 100 years old!", "springerle"],
    ["🕯️", "Luciatag", "Am 13. Dezember ist Luciatag – in Schweden gibt's Safranbrötchen. Chef Wulf findet: Brötchen sind immer ein Grund zum Feiern.", "St. Lucia's Day", "December 13th is St. Lucia's Day – in Sweden they eat saffron buns. Chef Wulf thinks buns are always worth celebrating."],
    ["🍪", "Spritzgebäck", "Kringel aus dem Spritzbeutel, halb in Schokolade. Oma hat's mit dem Fleischwolf gemacht!", "Piped cookies", "Rings from the piping bag, half dipped in chocolate. Grandma used the meat grinder!", "ds-spritzgebaeck"],
    ["😂", "Wulfs Witz", "Warum hat der Schneemann eine Karotte im Gesicht? Weil Chef Wulf die Wurst schon gefressen hat. 🥕", "Wulf's joke", "Why does the snowman have a carrot for a nose? Because Chef Wulf already ate the sausage. 🥕"],
    ["🫚", "Elisenlebkuchen", "Saftige Nürnberger Lebkuchen auf Oblaten – fast ohne Mehl.", "Gingerbread", "Moist Nuremberg gingerbread on wafers – almost no flour.", "lebkuchen"],
    ["🌴", "Weihnachten in San Diego", "Lichter im Balboa Park, die Boots-Lichterparade im Hafen und 20 °C. Tipp: Bredle-Dose nicht in die Sonne stellen!", "Christmas in San Diego", "Lights in Balboa Park, the boat parade of lights in the bay and 20 °C. Tip: keep the cookie tin out of the sun!"],
    ["🍷", "Badische Weinsuppe", "Wärmt von innen – ein alter badischer Klassiker für kalte Abende.", "Baden wine soup", "Warms you from the inside – an old Baden classic for cold evenings.", "weinsuppe"],
    ["☕", "Kinderpunsch", "Duftet wie der Weihnachtsmarkt. Für die Großen gibt's die Glühwein-Variante.", "Kids' punch", "Smells like the Christmas market. Grown-ups get the mulled-wine version.", "ds-kinderpunsch"],
    ["🎁", "Geschenk-Idee", "Bredle in ein Glas schichten, Schleife drum, Etikett: „Mit Liebe aus Chef Wulfs Küche“. Fertig ist das schönste Geschenk!", "Gift idea", "Layer cookies in a jar, tie a ribbon around it, add a label: “With love from Chef Wulf's kitchen”. The best gift ever!"],
    ["🌌", "Kürzester Tag", "Heute ist Wintersonnenwende – der kürzeste Tag des Jahres. Ab morgen wird's wieder heller. Zeit für Kerzen und Kakao!", "Shortest day", "Today is the winter solstice – the shortest day of the year. From tomorrow it gets lighter again. Time for candles and cocoa!"],
    ["👵", "Helgas Weihnachtsessen", "Bei Helga gibt's an Weihnachten Zwiebelschnitzel für 8 – lässt sich schon am Vortag herrichten.", "Helga's Christmas dinner", "At Helga's there are onion schnitzels for 8 at Christmas – you can prepare them the day before.", "h-zwiebelschnitzel"],
    ["🛒", "Letzter Einkauf", "Morgen ist Heiligabend! Schnell noch die Einkaufsliste machen – und die Würstle nicht vergessen.", "Last shopping trip", "Tomorrow is Christmas Eve! Quickly make your shopping list – and don't forget the sausages.", "#/plan"],
    ["🎄", "Frohe Weihnachten!", "Heut gibt's Würstle mit Kartoffelsalat – und Chef Wulf kriegt ein extra großes Leckerli. Frohe Weihnachten, Wuff! 🎁", "Merry Christmas!", "Today it's sausages with potato salad – and Chef Wulf gets an extra big treat. Merry Christmas, woof! 🎁", "heiligabend-wuerstle"]
  ];
  // Türle in gemischter Reihenfolge wie ein echter Adventskalender (fest, nicht zufällig pro Besuch).
  const ORDER = [7, 19, 3, 12, 22, 1, 15, 9, 24, 5, 17, 11, 2, 20, 14, 8, 23, 4, 18, 10, 13, 6, 21, 16];
  const DOOR_COL = ["#b91c1c", "#15803d", "#a16207", "#1d4ed8", "#be185d", "#0f766e"];
  const advState = () => { const s = ls("advent", null); return s && s.y === advYear() ? s : { y: advYear(), o: [] }; };
  const isOpen = (n) => advState().o.includes(n);
  function doorHtml(n) {
    const D = DOORS[n - 1], open = isOpen(n), can = doorOpenable(n), today = isDec() && now().getDate() === n;
    return `<button class="door${open ? " open" : ""}${today ? " today" : ""}${can ? "" : " locked"}" data-door="${n}" style="--dc:${DOOR_COL[n % DOOR_COL.length]}" aria-label="${L("Türchen", "Door")} ${n}">${open ? `<span class="de">${D[0]}</span><small>${esc(L(D[1], D[3]))}</small>` : `<b>${n}</b>${can ? "" : "<small>🔒</small>"}`}</button>`;
  }
  function openDoor(n) {
    if (!doorOpenable(n)) { const left = n - now().getDate(); SND.bark(1); return toast(L(`🔒 Geduld! Noch ${left} ${left === 1 ? "Tag" : "Tage"} bis Türle ${n}. Wuff!`, `🔒 Patience! ${left} more ${left === 1 ? "day" : "days"} until door ${n}. Woof!`), 2800); }
    const D = DOORS[n - 1], link = D[5], r = link && byId[link], s = advState();
    if (!s.o.includes(n)) { s.o.push(n); ss("advent", s); }
    const el = document.querySelector(`[data-door="${n}"]`); if (el) el.outerHTML = doorHtml(n);
    updAdvCount();
    if (n === 24) { confetti(); SND.bell("tannenbaum"); } else SND.bell("schlitten");
    modal(`<div class="door-pop"><div class="mute">${L("Türle", "Door")} ${n}</div><div style="font-size:3.2rem;line-height:1.2">${D[0]}</div><h2>${esc(L(D[1], D[3]))}</h2><p>${esc(L(D[2], D[4]))}</p>${r ? `<div style="max-width:300px;margin:8px auto">${card(r)}</div>` : ""}${link && link.startsWith("#/") ? `<a class="btn" href="${link}">🗓️ ${L("Zum Wochenplan", "Open the meal plan")}</a>` : ""}</div>`);
    SND.say(L(D[1] + ". " + D[2], D[3] + ". " + D[4]));
  }
  function updAdvCount() { const c = $("#advcnt"); if (c) c.textContent = L(`${advState().o.length} von 24 geöffnet`, `${advState().o.length} of 24 opened`); }

  // ---------- Menü & Backliste ----------
  const MENU = [
    ["🎄", "Heiligabend", "Christmas Eve", ["heiligabend-wuerstle", "h-zwiebelschnitzel"]],
    ["🍽️", "Festessen an den Feiertagen", "Holiday feast", ["rehruecken", "h-sauerbraten", "schweinebraten", "ds-bratapfel"]],
    ["🍪", "Plätzchenteller", "Cookie plate", ["ds-butterbredle", "ds-vanillekipferl", "ds-zimtsterne", "ds-spritzgebaeck", "lebkuchen", "springerle", "bk-christstollen"]],
    ["☕", "Warm & gemütlich", "Warm & cozy", ["ds-kinderpunsch", "weinsuppe"]]
  ];
  const BAKE = MENU[2][3];
  const bakeState = () => { const s = ls("xbake", null); return s && s.y === advYear() ? s : { y: advYear(), d: [] }; };
  function bakeHtml() {
    const s = bakeState(), L2 = BAKE.filter((id) => byId[id]), done = L2.filter((id) => s.d.includes(id)).length;
    return `<div class="bar"><i style="width:${Math.round((done / L2.length) * 100)}%"></i></div><p class="mute" style="margin:.4em 0">${L(`${done} von ${L2.length} Sorten gebacken`, `${done} of ${L2.length} kinds baked`)}${done === L2.length ? " 🏆" : ""}</p>
      <ul class="list xbake">${L2.map((id) => `<li><label><input type="checkbox" data-bake="${id}"${s.d.includes(id) ? " checked" : ""}> ${esc(rname(byId[id]))}</label> <a href="#/r/${id}" class="mute">${L("Rezept", "recipe")} →</a></li>`).join("")}</ul>`;
  }

  function countdownText() {
    const T = nextTarget(), ms = Math.max(0, T.t - now()), d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    const two = (v) => String(v).padStart(2, "0");
    return `${T.xmas ? `<div class="xmas-big">🎄 ${L("Frohe Weihnachten!", "Merry Christmas!")}</div>` : ""}<div class="cd"><span><b>${d}</b>${L(d === 1 ? "Tag" : "Tage", d === 1 ? "day" : "days")}</span><span><b>${two(h)}</b>${L("Std", "hrs")}</span><span><b>${two(m)}</b>Min</span><span><b>${two(s)}</b>${L("Sek", "sec")}</span></div><div class="mute">${L(T.de, T.en)}</div>`;
  }

  routes.xmas = () => `<div class="hero xmas-hero"><div class="content"><h1>🎄 ${L("Weihnachtsküche", "Christmas kitchen")}</h1><p>${L("Adventskalender, Plätzchen, Festessen und Schnee – Chef Wulf hat die Mütze schon auf!", "Advent calendar, cookies, holiday dinner and snow – Chef Wulf already has his Santa hat on!")}</p><button class="btn sm alt" data-snow>${snowLabel()}</button> <button class="btn sm alt" id="xbell">🔔 ${L("O Tannenbaum", "O Christmas Tree")}</button></div><div class="wulf-big xwulf">${WULF()}<span class="santa">🎅</span></div></div>
    <section class="box" style="text-align:center"><h2>⏳ Countdown</h2><div id="xcd">${countdownText()}</div></section>
    <section class="box"><div class="sec-title"><h2>🚪 ${L("Adventskalender", "Advent calendar")}</h2><span class="mute" id="advcnt"></span></div><div class="advent">${ORDER.map(doorHtml).join("")}</div><p class="mute">${isDec() ? L("Jeden Tag geht ein neues Türle auf. Tipp drauf!", "A new door opens every day. Tap it!") : L("Außerhalb vom Dezember sind alle Türle offen – zum Reinschnuppern.", "Outside December, all doors are open – take a peek.")}</p></section>
    ${MENU.map(([e, de, ee, ids]) => `<div class="sec-title"><h2>${e} ${L(de, ee)}</h2></div><div class="grid">${ids.filter((id) => byId[id]).map((id) => card(byId[id])).join("")}</div>`).join("")}
    <section class="box"><h2>✅ ${L("Plätzchen-Backliste", "Cookie baking checklist")}</h2><div id="xbake">${bakeHtml()}</div></section>
    ${CM.verLine()}`;
  routes.after_xmas = () => {
    updAdvCount();
    const tick = setInterval(() => { const el = $("#xcd"); if (!el) return clearInterval(tick); el.innerHTML = countdownText(); }, 1000);
    $(".advent").addEventListener("click", (e) => { const b = e.target.closest("[data-door]"); if (b) openDoor(+b.dataset.door); });
    $("#xbell").onclick = () => SND.bell("tannenbaum");
    $("#xbake").addEventListener("change", (e) => { const c = e.target.closest("[data-bake]"); if (!c) return; const s = bakeState(); s.d = s.d.filter((x) => x !== c.dataset.bake); if (c.checked) s.d.push(c.dataset.bake); ss("xbake", s); const all = BAKE.filter((id) => byId[id]).every((id) => s.d.includes(id)); $("#xbake").innerHTML = bakeHtml(); if (c.checked) { SND.bark(1); if (all) { confetti(); toast(L("🏆 Alle Plätzchen gebacken! Chef Wulf ist stolz.", "🏆 All cookies baked! Chef Wulf is proud."), 3500); } } });
  };

  // ---------- December banner on the home page ----------
  const home = routes[""];
  routes[""] = (...a) => {
    const h = home(...a); if (!isDec()) return h;
    const d = now().getDate(), T = nextTarget(), left = 24 - d;
    const msg = T.xmas ? L("🎄 Frohe Weihnachten von Chef Wulf!", "🎄 Merry Christmas from Chef Wulf!") : d === 24 ? L("🎄 Heute ist Heiligabend! Türle 24 wartet auf dich", "🎄 It's Christmas Eve! Door 24 is waiting for you") : d < 24 ? L(`🎄 Noch ${left} ${left === 1 ? "Tag" : "Tage"} bis Heiligabend · Heute: Türle ${d}${isOpen(d) ? " ✓" : ""}`, `🎄 ${left} ${left === 1 ? "day" : "days"} until Christmas Eve · Today: door ${d}${isOpen(d) ? " ✓" : ""}`) : L("🎆 Guten Rutsch ins neue Jahr!", "🎆 Happy New Year!");
    const banner = `<a class="xmas-banner" href="#/xmas"><span>${msg}</span><b>${L("Zur Weihnachtsküche", "Christmas kitchen")} →</b></a>`;
    return h.replace('<div class="regions">', banner + '<div class="regions">');
  };
});
