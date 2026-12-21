// ⚖️ Küchen-Rechner (#/calc): Cups ↔ Gramm je Zutat, °C ↔ °F, Backform umrechnen, deutsche Zutaten → US-Ersatz.
// 💘 Rezept-Swipe (#/swipe): Rezepte wischen – rechts = merken (Favorit), links = weiter.
(window.CM_ADDONS = window.CM_ADDONS || []).push(function (CM) {
  "use strict";
  const { $, $$, esc, toast, card, art, WULF, frac, byId, R, RG, SND, routes, go, planDialog, cookedSet } = CM;
  const en = () => !!(window.LANG && LANG.on());
  const L = (de, e) => (en() ? e : de);
  const num = (v, d = 1) => { const s = (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toString(); return en() ? s : s.replace(".", ","); };
  const parse = (s) => parseFloat(String(s).replace(",", ".")) || 0;

  // ================= Küchen-Rechner =================
  const CUP_ML = 236.6;
  // [Deutsch, English, Gramm pro US-Cup, flüssig?]
  const ING = [
    ["Mehl (Type 405/550)", "All-purpose flour", 125], ["Vollkornmehl", "Whole wheat flour", 120], ["Zucker", "Sugar", 200], ["Brauner Zucker", "Brown sugar (packed)", 213],
    ["Puderzucker", "Powdered sugar", 120], ["Butter", "Butter", 227], ["Milch", "Milk", 245, 1], ["Wasser", "Water", 237, 1], ["Sahne", "Heavy cream", 238, 1],
    ["Öl", "Oil", 218, 1], ["Honig", "Honey", 340], ["Reis (roh)", "Rice (uncooked)", 185], ["Haferflocken", "Rolled oats", 90], ["Gemahlene Mandeln", "Almond flour", 96],
    ["Kakao", "Cocoa powder", 85], ["Speisestärke", "Cornstarch", 128], ["Rosinen", "Raisins", 145], ["Quark / Joghurt", "Quark / yogurt", 245], ["Geriebener Käse", "Shredded cheese", 100], ["Gehackte Nüsse", "Chopped nuts", 120]
  ];
  // Einheit → in Cups umrechnen (g/oz/lb brauchen die Dichte)
  const UNITS = [["g", "g"], ["cup", "cup"], ["Tbsp", L("EL (Tbsp)", "Tbsp")], ["tsp", L("TL (tsp)", "tsp")], ["oz", "oz"], ["lb", "lb"], ["ml", "ml"], ["stick", L("Stick Butter", "stick of butter")]];
  function toCups(v, u, gpc) { return { g: v / gpc, oz: (v * 28.35) / gpc, lb: (v * 453.6) / gpc, cup: v, Tbsp: v / 16, tsp: v / 48, ml: v / CUP_ML, stick: v / 2 }[u]; }
  let calc = { v: "1", u: "cup", i: 0 };
  function calcOut() {
    const [, , gpc, liq] = ING[calc.i], cups = toCups(parse(calc.v), calc.u, gpc), g = cups * gpc;
    if (!cups) return `<p class="mute">${L("Gib eine Menge ein.", "Enter an amount.")}</p>`;
    const rows = [["⚖️", g >= 1000 ? num(g / 1000, 2) + " kg" : num(g, g < 10 ? 1 : 0) + " g"], ["🥛", frac(Math.round(cups * 8) / 8 || cups) + " cup" + (cups > 1.1 ? "s" : "")], ["🥄", num(cups * 16, 1) + " Tbsp"], ["🥄", num(cups * 48, 0) + " tsp"], ["🇺🇸", num(g / 28.35, 1) + " oz"]];
    if (liq || calc.u === "ml") rows.push(["💧", num(cups * CUP_ML, 0) + " ml"]);
    if (ING[calc.i][0] === "Butter") rows.push(["🧈", num(cups * 2, 2) + " " + L("Sticks", "sticks")]);
    return `<div class="calc-out">${rows.map(([e, t]) => `<div><span>${e}</span><b>${esc(t)}</b></div>`).join("")}</div>`;
  }

  // Temperaturen
  const c2f = (c) => (c * 9) / 5 + 32, f2c = (f) => ((f - 32) * 5) / 9;
  const GAS = { 140: 1, 150: 2, 160: 3, 180: 4, 190: 5, 200: 6, 220: 7, 230: 8, 240: 9 };
  const OVEN = [140, 150, 160, 170, 180, 190, 200, 220, 230, 250];

  // Backformen (Maße in cm)
  const PANS = [
    ["r", 26, 0, L("Springform 26 cm", "26 cm springform")], ["r", 23, 0, L("9-inch rund (23 cm)", "9-inch round")], ["r", 20, 0, L("8-inch rund (20 cm)", "8-inch round")], ["r", 18, 0, L("Kleine Form 18 cm", "Small 18 cm (7 in)")],
    ["q", 20, 20, "8×8 in (20×20 cm)"], ["q", 23, 33, "9×13 in (23×33 cm)"], ["q", 30, 40, L("Backblech 30×40 cm", "Sheet pan 30×40 cm")], ["q", 25, 38, L("US-Half-Sheet (25×38 cm)", "Half-sheet 10×15 in")]
  ];
  let pan = { a: ["r", 26, 0], b: ["r", 23, 0] };
  const area = (p) => (p[0] === "r" ? Math.PI * Math.pow(p[1] / 2, 2) : p[1] * p[2]);
  function panSide(k) {
    const p = pan[k];
    return `<div class="pan"><h3>${k === "a" ? L("📖 Im Rezept", "📖 Recipe says") : L("🍰 Meine Form", "🍰 My pan")}</h3><div class="chips" style="flex-wrap:wrap">${PANS.map((x, i) => `<button class="chip${x[0] === p[0] && x[1] === p[1] && x[2] === p[2] ? " on" : ""}" data-pan="${k}:${i}">${esc(x[3])}</button>`).join("")}</div>
      <div class="row" style="gap:6px;align-items:center;margin-top:6px"><select class="t" data-pshape="${k}" style="width:auto"><option value="r"${p[0] === "r" ? " selected" : ""}>⭕ ${L("rund", "round")}</option><option value="q"${p[0] === "q" ? " selected" : ""}>▭ ${L("eckig", "rectangle")}</option></select>
      <input class="t" type="number" inputmode="decimal" min="5" max="80" data-pd="${k}:1" value="${p[1]}" style="width:80px"> ${p[0] === "q" ? `× <input class="t" type="number" inputmode="decimal" min="5" max="80" data-pd="${k}:2" value="${p[2]}" style="width:80px">` : ""} cm</div></div>`;
  }
  function panOut() {
    const f = area(pan.b) / area(pan.a); if (!isFinite(f) || f <= 0) return "";
    const hint = f > 1.15 ? L("Teig wird flacher – Backzeit eher kürzer, früher mit Stäbchen testen.", "The batter will be thinner – bake a bit shorter and test early.") : f < 0.87 ? L("Teig wird höher – Backzeit etwas länger, evtl. 10 °C weniger.", "The batter will be deeper – bake a bit longer, maybe 10 °C lower.") : L("Passt fast genau – einfach das Rezept nehmen.", "Almost a perfect match – just use the recipe.");
    return `<div class="pan-res"><div style="font-size:2.2rem;font-weight:900">× ${num(f, 2)}</div><p>${L("Alle Zutaten mal", "Multiply every ingredient by")} <b>${num(f, 2)}</b> (${L("z. B. 200 g → ", "e.g. 200 g → ")}${num(200 * f, 0)} g; 3 ${L("Eier", "eggs")} → ${num(3 * f, 1)}).</p><p class="mute">${hint}</p></div>`;
  }

  // Deutsch → USA
  const SUBS = [
    ["Hefe: 1 Würfel frisch (42 g)", "Yeast: 1 cube fresh (42 g)", "≈ 2 Päckchen Trockenhefe = 2 US-Packets (je 7 g / 2¼ tsp)", "≈ 2 packets active dry or instant yeast (7 g / 2¼ tsp each)"],
    ["Backpulver: 1 Päckchen", "Backpulver: 1 packet", "≈ 15 g = 1 Tbsp + ½ tsp baking powder", "≈ 15 g = 1 Tbsp + ½ tsp baking powder"],
    ["Vanillezucker: 1 Päckchen", "Vanilla sugar: 1 packet", "1 tsp vanilla extract + 2 tsp Zucker", "1 tsp vanilla extract + 2 tsp sugar"],
    ["Mehl Type 405", "Flour type 405", "All-purpose flour (für feine Kuchen: pastry flour)", "All-purpose flour (for delicate cakes: pastry flour)"],
    ["Mehl Type 550 / 1050", "Flour type 550 / 1050", "Bread flour; für 1050 ein Viertel whole wheat dazu", "Bread flour; for 1050 swap a quarter for whole wheat"],
    ["Quark", "Quark", "Manchmal echt (Elli Quark, Whole Foods), sonst Greek yogurt oder Skyr", "Sometimes real quark (Elli, Whole Foods), otherwise Greek yogurt or skyr"],
    ["Schmand / Saure Sahne", "Schmand / sour cream", "Sour cream (Daisy); Schmand = sour cream + etwas heavy cream", "Sour cream (Daisy); for Schmand add a splash of heavy cream"],
    ["Sahne", "Sahne (cream)", "Heavy whipping cream (36 %)", "Heavy whipping cream (36%)"],
    ["Butterschmalz", "Clarified butter", "Ghee (Trader Joe's, Costco)", "Ghee (Trader Joe's, Costco)"],
    ["Gelatine: 6 Blatt", "Gelatin: 6 sheets", "≈ 1½ Tütchen Knox (je 7 g ≈ 4 Blatt)", "≈ 1½ envelopes Knox (7 g each ≈ 4 sheets)"],
    ["Speisestärke", "Speisestärke", "Cornstarch", "Cornstarch"],
    ["Natron / Hirschhornsalz", "Natron / Hirschhornsalz", "Baking soda / baker's ammonia (King Arthur online)", "Baking soda / baker's ammonia (King Arthur online)"],
    ["Mittelscharfer Senf", "Medium-hot mustard", "Löwensenf bei Tip Top Meats, sonst Dijon + etwas yellow mustard", "Löwensenf at Tip Top Meats, otherwise Dijon + a bit of yellow mustard"],
    ["Paniermehl", "Paniermehl", "Plain breadcrumbs (nicht Panko, nicht Italian seasoned)", "Plain breadcrumbs (not panko, not Italian seasoned)"]
  ];

  routes.calc = () => `<div class="hero" style="background:linear-gradient(135deg,#bae6fd,#c7d2fe)"><div class="content"><h1>⚖️ ${L("Küchen-Rechner", "Kitchen calculator")}</h1><p>${L("Cups oder Gramm? °C oder °F? Andere Backform? Chef Wulf rechnet – du kochst.", "Cups or grams? °C or °F? Different pan? Chef Wulf does the math – you cook.")}</p><div class="chips"><button class="chip" data-jump="c-cups">🥛 Cups ↔ g</button><button class="chip" data-jump="c-temp">🌡️ °C ↔ °F</button><button class="chip" data-jump="c-pan">🍰 ${L("Backform", "Pans")}</button><button class="chip" data-jump="c-sub">🇺🇸 ${L("US-Ersatz", "US swaps")}</button></div></div>${WULF("wulf-big")}</div>
    <section class="box" id="c-cups"><h2>🥛 Cups ↔ ${L("Gramm", "grams")}</h2><p class="mute">${L("Mehl wiegt pro Cup ganz anders als Zucker – darum zuerst die Zutat wählen.", "A cup of flour weighs very differently from a cup of sugar – so pick the ingredient first.")}</p>
      <div class="row" style="gap:8px;flex-wrap:wrap"><input class="t" id="cv" type="text" inputmode="decimal" value="${esc(calc.v)}" style="width:90px"><select class="t" id="cu" style="width:auto">${UNITS.map(([k, n]) => `<option value="${k}"${k === calc.u ? " selected" : ""}>${esc(n)}</option>`).join("")}</select><select class="t" id="ci" style="flex:1;min-width:180px">${ING.map((x, i) => `<option value="${i}"${i === calc.i ? " selected" : ""}>${esc(L(x[0], x[1]))}</option>`).join("")}</select></div>
      <div id="cout">${calcOut()}</div></section>
    <section class="box" id="c-temp"><h2>🌡️ ${L("Temperatur", "Temperature")}</h2><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><input class="t" id="tc" type="number" inputmode="decimal" value="180" style="width:100px"> °C <b>=</b> <input class="t" id="tf" type="number" inputmode="decimal" value="356" style="width:100px"> °F</div><p class="mute" id="tnote"></p>
      <table class="otab"><tr><th>°C</th><th>${L("Umluft", "Fan")}</th><th>°F</th><th>Gas</th></tr>${OVEN.map((c) => `<tr><td>${c}</td><td>${c - 20}</td><td>${Math.round(c2f(c) / 5) * 5}</td><td>${GAS[c] || "–"}</td></tr>`).join("")}</table></section>
    <section class="box" id="c-pan"><h2>🍰 ${L("Backform umrechnen", "Pan size converter")}</h2><p class="mute">${L("Rezept für 26er Springform, du hast nur eine 9-inch-Form? Kein Problem.", "Recipe for a 26 cm springform, but you only have a 9-inch pan? No problem.")}</p><div id="pans" class="cols">${panSide("a")}${panSide("b")}</div><div id="panres">${panOut()}</div></section>
    <section class="box" id="c-sub"><h2>🇺🇸 ${L("Deutsche Zutat → USA", "German ingredient → US")}</h2><ul class="list">${SUBS.map((s) => `<li><b>${esc(L(s[0], s[1]))}</b><div>👉 ${esc(L(s[2], s[3]))}</div></li>`).join("")}</ul><p class="mute">${L("Mehr Läden & Marken: ", "More stores & brands: ")}<a href="#/shop">${L("Einkaufen in San Diego", "Shopping in San Diego")}</a></p></section>
    ${CM.verLine()}`;
  routes.after_calc = () => {
    const upd = () => { calc = { v: $("#cv").value, u: $("#cu").value, i: +$("#ci").value }; $("#cout").innerHTML = calcOut(); };
    ["#cv", "#cu", "#ci"].forEach((s) => $(s).addEventListener("input", upd));
    const note = () => { const c = parse($("#tc").value); $("#tnote").textContent = L(`Bei Umluft: ca. ${Math.round(c - 20)} °C`, `Fan oven: about ${Math.round(c - 20)} °C`); };
    $("#tc").addEventListener("input", () => { $("#tf").value = Math.round(c2f(parse($("#tc").value))); note(); });
    $("#tf").addEventListener("input", () => { $("#tc").value = Math.round(f2c(parse($("#tf").value))); note(); });
    note();
    const box = $("#c-pan"), redraw = () => { $("#pans").innerHTML = panSide("a") + panSide("b"); $("#panres").innerHTML = panOut(); };
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-pan]"); if (!b) return; const [k, i] = b.dataset.pan.split(":"), p = PANS[+i]; pan[k] = [p[0], p[1], p[2]]; SND.pop(); redraw(); });
    box.addEventListener("change", (e) => { const s = e.target.closest("[data-pshape]"); if (!s) return; const k = s.dataset.pshape, p = pan[k]; pan[k] = s.value === "q" ? ["q", p[1], p[2] || p[1]] : ["r", p[1], 0]; redraw(); });
    box.addEventListener("input", (e) => { const d = e.target.closest("[data-pd]"); if (!d) return; const [k, j] = d.dataset.pd.split(":"); pan[k][+j] = parse(d.value); $$(".chip", box).forEach((c) => c.classList.remove("on")); $("#panres").innerHTML = panOut(); });
  };

  // ================= Rezept-Swipe =================
  const DE = ["b", "s", "y", "hb", "helga", "bk", "ds"], WORLD = ["mx", "es", "fr", "az"];
  const SWF = [["all", "Alles", "Everything"], ["de", "🇩🇪 Deutsch", "🇩🇪 German"], ["world", "🌎 Welt", "🌎 World"], ["quick", "⚡ ≤ 30 Min", "⚡ ≤ 30 min"], ["new", "🆕 Noch nie gekocht", "🆕 Never cooked"]];
  let sw = { f: "all", pool: [], i: 0, liked: [] };
  function swShuffle() {
    const done = cookedSet();
    const L2 = R.filter((r) => !CM.isFav(r.id) && r.r !== "dog" && (sw.f === "all" || (sw.f === "de" && DE.includes(r.r)) || (sw.f === "world" && WORLD.includes(r.r)) || (sw.f === "quick" && r.t <= 30) || (sw.f === "new" && !done.has(r.id))));
    for (let i = L2.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [L2[i], L2[j]] = [L2[j], L2[i]]; }
    sw.pool = L2.map((r) => r.id); sw.i = 0;
  }
  const rn = (r) => (en() && r.en ? r.en : r.n);
  function swCard(r, back) {
    const g = RG[r.r] || RG.helga;
    return `<div class="swcard${back ? " back" : ""}"${back ? "" : ' id="swcard"'}><div class="swpic">${art(r)}</div><span class="stamp like">${L("LECKER!", "YUM!")}</span><span class="stamp nope">${L("NÄ", "NOPE")}</span><div class="swbody"><div class="mute">${g.emoji} ${esc(g.name)}</div><h2>${esc(rn(r))}</h2>${!en() && r.en ? `<div class="mute">${esc(r.en)}</div>` : ""}<p>${esc(r.d || "")}</p><div class="meta"><span class="pill">⏱️ ${r.t >= 60 ? Math.floor(r.t / 60) + " " + L("Std", "h") + (r.t % 60 ? " " + (r.t % 60) + " Min" : "") : r.t + " Min"}</span> <span class="pill">${["", L("🟢 leicht", "🟢 easy"), L("🟡 mittel", "🟡 medium"), L("🔴 Profi", "🔴 pro")][r.l] || ""}</span>${r.st ? ` <span class="pill">⭐ ${num(r.st, 1)}</span>` : ""}</div></div></div>`;
  }
  routes.swipe = () => {
    if (!sw.pool.length || sw.pool.some((id) => !byId[id])) swShuffle();
    const r = byId[sw.pool[sw.i]], nx = byId[sw.pool[sw.i + 1]];
    return `<div class="hero" style="background:linear-gradient(135deg,#fecdd3,#fbcfe8 50%,#ddd6fe)"><div class="content"><h1>💘 ${L("Rezept-Swipe", "Recipe swipe")}</h1><p>${L("Wisch nach rechts, was dir schmeckt – es landet bei deinen ❤️ Favoriten. Links = weiter. Antippen = Rezept öffnen.", "Swipe right on what looks tasty – it goes to your ❤️ favorites. Left = skip. Tap = open the recipe.")}</p></div>${WULF("wulf-big")}</div>
      <div class="chips">${SWF.map(([k, de, e]) => `<button class="chip${k === sw.f ? " on" : ""}" data-swf="${k}">${L(de, e)}</button>`).join("")}</div>
      ${r ? `<div class="swstack">${nx ? swCard(nx, true) : ""}${swCard(r)}</div>
      <div class="swbtns"><button class="swb nope" id="swno" aria-label="${L("Weiter", "Skip")}">✖</button><button class="swb plan" id="swplan" aria-label="${L("Einplanen", "Plan it")}">🗓️</button><button class="swb like" id="swyes" aria-label="${L("Merken", "Save")}">❤</button></div>
      <p class="mute" style="text-align:center">${sw.i + 1} / ${sw.pool.length} · ${L("Tastatur: ← →", "Keyboard: ← →")}</p>` : `<section class="box empty" style="text-align:center">${WULF()}<p>${L("Wuff! Du hast alles durchgewischt.", "Woof! You've swiped through everything.")}</p><button class="btn pink" id="swagain">🔀 ${L("Nochmal mischen", "Shuffle again")}</button></section>`}
      ${sw.liked.length ? `<section class="box"><h2>❤️ ${L("Gerade gemerkt", "Just saved")} <span class="pill">${sw.liked.length}</span></h2><div class="grid">${sw.liked.slice().reverse().map((id) => byId[id] && card(byId[id])).filter(Boolean).join("")}</div></section>` : ""}
      ${CM.verLine()}`;
  };
  function swDecide(like) {
    const el = $("#swcard"); if (!el || el.dataset.gone) return; el.dataset.gone = "1";
    const r = byId[sw.pool[sw.i]];
    el.style.transition = "transform .32s ease-in, opacity .32s"; el.style.transform = `translateX(${like ? 140 : -140}%) rotate(${like ? 24 : -24}deg)`; el.style.opacity = "0";
    el.classList.add(like ? "show-like" : "show-nope");
    if (like) { CM.setFav(r.id, true); sw.liked.push(r.id); SND.bark(1); heart(); } else SND.pop();
    setTimeout(() => { sw.i++; CM.render(); }, 300);
  }
  function heart() { const h = document.createElement("div"); h.className = "swheart"; h.textContent = "❤️"; document.body.appendChild(h); setTimeout(() => h.remove(), 900); }
  routes.after_swipe = () => {
    $$("[data-swf]").forEach((b) => (b.onclick = () => { sw.f = b.dataset.swf; swShuffle(); CM.render(); }));
    const again = $("#swagain"); if (again) again.onclick = () => { swShuffle(); CM.render(); };
    const el = $("#swcard"); if (!el) return;
    $("#swno").onclick = () => swDecide(false); $("#swyes").onclick = () => swDecide(true);
    $("#swplan").onclick = () => planDialog(byId[sw.pool[sw.i]]);
    let sx = 0, sy = 0, dx = 0, drag = false;
    el.addEventListener("pointerdown", (e) => { drag = true; sx = e.clientX; sy = e.clientY; dx = 0; el.setPointerCapture(e.pointerId); el.style.transition = "none"; });
    el.addEventListener("pointermove", (e) => { if (!drag) return; dx = e.clientX - sx; el.style.transform = `translateX(${dx}px) rotate(${dx / 14}deg)`; el.classList.toggle("show-like", dx > 40); el.classList.toggle("show-nope", dx < -40); });
    const end = (e) => {
      if (!drag) return; drag = false;
      if (Math.abs(dx) > 100) return swDecide(dx > 0);
      el.style.transition = "transform .25s"; el.style.transform = ""; el.classList.remove("show-like", "show-nope");
      if (e.type === "pointerup" && Math.abs(dx) < 6 && Math.abs(e.clientY - sy) < 6) go("#/r/" + sw.pool[sw.i]);
    };
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  };
  document.addEventListener("keydown", (e) => {
    if (!location.hash.startsWith("#/swipe") || document.querySelector(".modal") || /INPUT|SELECT|TEXTAREA/.test((document.activeElement || {}).nodeName)) return;
    if (e.key === "ArrowRight") swDecide(true); else if (e.key === "ArrowLeft") swDecide(false);
  });
});
