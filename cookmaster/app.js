// Wolfs CookingMaster – app logic. Static, no build step.
(function () {
"use strict";
const R = window.R, RG = window.REGIONS, SND = window.SND, FR = window.FR;
const byId = Object.fromEntries(R.map((r) => [r.id, r]));
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ls = (k, d) => { try { const v = localStorage.getItem("cm." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const ss = (k, v) => { try { localStorage.setItem("cm." + k, JSON.stringify(v)); } catch (e) { toast("Speicher voll – mach ein Backup und lösche alte Fotos."); } };
const app = $("#app");

// ---------- state ----------
let units = ls("units", "imperial"); // San Diego default
let favs = new Set(ls("favs", []));
let log = ls("log", []); // {k, rid, date, stars, note, photo:bool}
let myStars = ls("stars", {});
let plan = ls("plan", {}); // {Mo: rid}
let shopGot = new Set(ls("shopGot", []));
let extraShop = ls("extraShop", []);
let shopPick = ls("shopPick", []); // Einkaufsliste aus gewählten Rezepten: [{id, s}]
let shopCity = ls("shopCity", "sd"); // Einkaufshilfe: sd | tempe | sinz
let servings = {};
const saveAll = () => { ss("favs", [...favs]); ss("log", log); ss("stars", myStars); ss("plan", plan); ss("shopGot", [...shopGot]); ss("extraShop", extraShop); ss("shopPick", shopPick); FR.publishMe(); };

// ---------- helpers ----------
function toast(msg, ms = 2400) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), ms); }
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const today = () => new Date().toISOString().slice(0, 10);
const fmtDate = (d) => { try { return new Date(d + (d.length === 10 ? "T12:00" : "")).toLocaleDateString("de-DE", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return d; } };
const timeStr = (m) => (m >= 60 ? Math.floor(m / 60) + " Std" + (m % 60 ? " " + (m % 60) + " Min" : "") : m + " Min");
const lvlStr = (l) => ["", "🟢 leicht", "🟡 mittel", "🔴 Profi"][l] || "";
function download(name, text, type = "text/plain") { const b = new Blob([text], { type: type + ";charset=utf-8" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
function confetti() {
  const c = document.createElement("canvas"); c.id = "confetti"; document.body.appendChild(c);
  const x = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight;
  const P = Array.from({ length: 140 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.5, vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 4, r: Math.random() * 6.28, s: 6 + Math.random() * 8, col: ["#ff7a1a", "#ff3d7f", "#ffd23f", "#3a86ff", "#16a34a", "#8b5cf6"][Math.floor(Math.random() * 6)], e: Math.random() < 0.15 ? ["🦴", "🐾", "🥨", "🌮"][Math.floor(Math.random() * 4)] : null }));
  let f = 0; (function tick() { x.clearRect(0, 0, c.width, c.height); P.forEach((p) => { p.x += p.vx; p.y += p.vy; p.r += 0.1; x.save(); x.translate(p.x, p.y); x.rotate(p.r); if (p.e) { x.font = "22px serif"; x.fillText(p.e, 0, 0); } else { x.fillStyle = p.col; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); } x.restore(); }); if (++f < 160) requestAnimationFrame(tick); else c.remove(); })();
}

// ---------- units ----------
const UNIT_EN = { g: "g", kg: "kg", ml: "ml", l: "l", TL: "tsp", EL: "Tbsp", Stk: "", Prise: "pinch", Bund: "bunch", Zehe: "clove", Blatt: "sheet", Zweig: "sprig", Scheibe: "slice", Pck: "pkg", Rolle: "roll", Flasche: "bottle", "Messlöffel": "scoop", Portion: "portion", Dose: "can", Tasse: "cup", Becher: "tub", Beutel: "packet", Glas: "jar" };
const FR8 = [[0, ""], [0.125, "⅛"], [0.25, "¼"], [0.333, "⅓"], [0.5, "½"], [0.667, "⅔"], [0.75, "¾"], [1, ""]];
function frac(v) { const w = Math.floor(v), r = v - w; let best = FR8[0]; FR8.forEach((f) => { if (Math.abs(f[0] - r) < Math.abs(best[0] - r)) best = f; }); const W = best[0] === 1 ? w + 1 : w; return ((W ? W : "") + (best[1] && best[0] !== 1 ? (W ? " " : "") + best[1] : "")) || (v > 0 ? "⅛" : "0"); }
function nice(v) { if (v >= 100) return String(Math.round(v / 5) * 5); if (v >= 10) return String(Math.round(v)); return String(Math.round(v * 10) / 10).replace(".", ","); }
function qty(q, u, sc = 1) {
  if (!q) return "n. B.";
  const v = q * sc;
  if (units === "metric") {
    if (u === "g" && v >= 1000) return nice(v / 1000) + " kg";
    if (u === "kg" && v < 1) return nice(v * 1000) + " g";
    if (u === "ml" && v >= 1000) return nice(v / 1000) + " l";
    if (u === "l" && v < 1) return nice(v * 1000) + " ml";
    if (["Stk", "Zehe", "Bund", "Scheibe", "Zweig", "Blatt", "Pck", "Dose", "Rolle", "Flasche", "Portion", "Messlöffel", "Tasse", "Becher", "Beutel", "Glas"].includes(u)) return frac(v) + (u === "Stk" ? "" : " " + u);
    return (["TL", "EL", "Prise"].includes(u) ? frac(v) : nice(v)) + " " + u;
  }
  if (u === "g" || u === "kg") { const g = u === "kg" ? v * 1000 : v, oz = g / 28.35; if (oz >= 16) return nice(Math.round((oz / 16) * 4) / 4) + " lb"; if (oz < 0.4) return frac(g / 4.2) + " tsp"; return frac(Math.round(oz * 2) / 2) + " oz"; }
  if (u === "ml" || u === "l") { const ml = u === "l" ? v * 1000 : v; if (ml <= 7.5) return frac(ml / 4.93) + " tsp"; if (ml <= 45) return frac(ml / 14.8) + " Tbsp"; const cups = ml / 236.6; return frac(Math.round(cups * 4) / 4) + (cups > 1.15 ? " cups" : " cup"); }
  const e = UNIT_EN[u] != null ? UNIT_EN[u] : u; return frac(v) + (e ? " " + e + (v > 1.01 && e && !["tsp", "Tbsp"].includes(e) ? (e.endsWith("h") ? "es" : "s") : "") : "");
}
function convText(s) {
  if (units === "metric") return esc(s);
  let t = esc(s);
  t = t.replace(/(\d+)\s?×\s?(\d+)\s?cm/g, (m, a, b) => `${Math.round(a / 2.54)} × ${Math.round(b / 2.54)} in`);
  t = t.replace(/(\d+)(?:–(\d+))?\s?°C/g, (m, a, b) => { const f = (c) => Math.round((c * 9) / 5 + 32); const F = (c) => (c >= 100 ? Math.round(f(c) / 5) * 5 : f(c)); return F(+a) + (b ? "–" + F(+b) : "") + " °F"; });
  t = t.replace(/(\d+(?:,\d+)?)\s?cm\b/g, (m, a) => frac(Math.round((parseFloat(a.replace(",", ".")) / 2.54) * 4) / 4) + " in");
  t = t.replace(/(\d+(?:,\d+)?)\s?(ml|l|g|kg)\b(?![a-zäöü])/g, (m, a, u) => qty(parseFloat(a.replace(",", ".")), u));
  return t;
}
function addTimers(html) {
  return html.replace(/(\d+)(?:–(\d+))?\s?(Min\.|Minuten|Std\.|Stunden|Sek\.|min\b|minutes?\b|hours?\b|hrs?\b|h\b|sec\b|seconds?\b)/g, (m, a, b, u) => {
    const n = +(b || a), sec = /^(Std|Stu|h)/.test(u) ? n * 3600 : /^(Sek|sec)/.test(u) ? n : n * 60;
    return `${m} <button class="tbtn" data-timer="${sec}" title="Timer starten">⏱️</button>`;
  });
}

// ---------- illustrations ----------
const ART_COL = { roast: ["#9c4a1a", "#c9733a"], soup: ["#e9a23b", "#f6d365"], noodle: ["#f7d154", "#ffe9a0"], dumpling: ["#e8c48a", "#f7e1b5"], sausage: ["#f1e6d8", "#d98c6a"], cake: ["#5b2a1f", "#f8f1f1"], sheet: ["#f4d29c", "#fff3d6"], bread: ["#a8551d", "#d9853b"], salad: ["#55a630", "#aacc00"], fish: ["#c0c7d1", "#f2b880"], pancake: ["#f2b544", "#ffd98a"], potato: ["#e7b04a", "#f8d57e"], stew: ["#7a3315", "#b5562b"], veg: ["#f2ead3", "#9bc53d"], taco: ["#f1c27d", "#d62828"], rice: ["#f4b400", "#e76f51"], bake: ["#f4a259", "#5b8e7d"], drink: ["#ff6fb5", "#ffd6e8"], cookie: ["#c08552", "#e4b07a"] };
function art(r, opts = {}) {
  if (r.photoL || r.thumb) return `<img src="${esc(r.photoL || r.thumb)}" alt="${esc(r.n)}" style="width:100%;height:100%;object-fit:cover;display:block;aspect-ratio:4/3">`;
  const rnd = rng(hash(r.id)), reg = RG[r.r] || RG.b, [c1, c2] = ART_COL[r.a] || ART_COL.roast, col = r.c || c1;
  const bg = opts.bg || reg.col2 === "#ffffff" ? "#cfe3ff" : reg.col2;
  const hue = ["#fff3e0", "#e8f5e9", "#e3f2fd", "#fce4ec", "#f3e5f5", "#fffde7"][hash(r.id) % 6];
  let g = "";
  const dots = (n, cx, cy, rx, ry, cols, rr = 3) => { let s = ""; for (let i = 0; i < n; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()); s += `<circle cx="${(cx + Math.cos(a) * rx * d).toFixed(1)}" cy="${(cy + Math.sin(a) * ry * d).toFixed(1)}" r="${(rr * (0.6 + rnd() * 0.8)).toFixed(1)}" fill="${cols[i % cols.length]}"/>`; } return s; };
  const herbs = (cx, cy, rx, ry, n = 9) => dots(n, cx, cy, rx, ry, ["#2d6a4f", "#40916c", "#52b788"], 2.2);
  const plate = `<ellipse cx="160" cy="150" rx="118" ry="52" fill="#fff" stroke="#e7dccd" stroke-width="4"/><ellipse cx="160" cy="146" rx="92" ry="38" fill="#fbf6ef"/>`;
  const bowl = (fill) => `<path d="M62 118 Q160 230 258 118Z" fill="#fff" stroke="#e7dccd" stroke-width="4"/><ellipse cx="160" cy="118" rx="98" ry="26" fill="${fill}" stroke="#e7dccd" stroke-width="4"/>`;
  const steam = `<g class="steam" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"><path d="M130 70 q-10 -14 0 -28 q10 -14 0 -28"/><path d="M160 64 q-10 -14 0 -28 q10 -14 0 -28"/><path d="M190 70 q-10 -14 0 -28 q10 -14 0 -28"/></g>`;
  switch (r.a) {
    case "roast": g = plate + `<g class="wob"><path d="M95 140 Q100 98 160 96 Q222 98 226 140 Q222 168 160 170 Q98 168 95 140Z" fill="${col}"/><path d="M110 120 L210 150 M120 108 L222 136 M104 134 L190 162 M140 100 L110 160 M175 98 L140 168 M210 108 L175 170" stroke="${c2}" stroke-width="3" opacity=".7"/></g>` + herbs(160, 146, 80, 30) + steam; break;
    case "soup": g = bowl(col) + dots(12, 160, 118, 75, 16, ["#fff8", c2, "#40916c"], 5) + herbs(160, 118, 80, 16, 12) + steam; break;
    case "stew": g = bowl(col) + dots(14, 160, 118, 75, 16, [c2, "#6f1d1b", "#e09f3e"], 7) + herbs(160, 116, 70, 14) + steam; break;
    case "noodle": { g = plate; for (let i = 0; i < 16; i++) { const x = 90 + rnd() * 130, y = 118 + rnd() * 44; g += `<path d="M${x} ${y} q8 -8 16 0 t16 0 t16 0" stroke="${i % 3 ? col : c2}" stroke-width="7" fill="none" stroke-linecap="round"/>`; } g += dots(10, 160, 130, 70, 20, ["#a0522d", "#c97b3d"], 4) + herbs(160, 135, 70, 22, 12) + steam; break; }
    case "dumpling": { g = plate; [[125, 140], [195, 140], [160, 120]].forEach(([x, y], i) => { g += `<g class="wob"><ellipse cx="${x}" cy="${y}" rx="34" ry="28" fill="${col}"/><ellipse cx="${x - 10}" cy="${y - 10}" rx="10" ry="6" fill="#fff" opacity=".6"/></g>`; }); g += `<path d="M90 165 Q160 185 230 165" stroke="#c46a2b" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>` + herbs(160, 130, 60, 26, 10) + steam; break; }
    case "sausage": g = plate + [0, 1, 2].map((i) => `<rect x="${92 + i * 6}" y="${108 + i * 22}" width="140" height="22" rx="11" fill="${i === 1 ? c2 : col}" stroke="#d8c3a5" stroke-width="2" transform="rotate(${-6 + i * 4} 160 140)"/>`).join("") + `<ellipse cx="225" cy="160" rx="20" ry="10" fill="#e0a800"/>` + herbs(150, 150, 60, 20, 6); break;
    case "cake": g = `<ellipse cx="160" cy="185" rx="110" ry="20" fill="#fff" stroke="#e7dccd" stroke-width="4"/><g class="wob"><path d="M70 170 L250 170 L250 100 L70 100Z" fill="${col}"/><rect x="70" y="122" width="180" height="10" fill="${c2}"/><rect x="70" y="146" width="180" height="10" fill="${c2}"/><path d="M66 100 Q90 76 115 100 Q140 76 160 100 Q180 76 205 100 Q230 76 254 100Z" fill="${c2}"/>` + [95, 135, 175, 215].map((x) => `<circle cx="${x}" cy="84" r="9" fill="#c1121f"/><path d="M${x} 75 q4 -12 10 -14" stroke="#2d6a4f" stroke-width="2" fill="none"/>`).join("") + `</g>` + dots(16, 160, 160, 85, 8, ["#3b1f14"], 2); break;
    case "sheet": g = `<g class="wob"><path d="M60 170 L260 170 L235 100 L85 100Z" fill="${c2}" stroke="#d9a75a" stroke-width="5"/><path d="M78 160 L242 160 L222 108 L98 108Z" fill="${col}"/></g>` + dots(28, 160, 134, 70, 22, ["#7f2d14", "#fff", "#c97b3d", "#5b8e7d"], 4) + steam; break;
    case "bread": g = `<g class="wob"><path d="M160 150 C110 160 70 120 100 90 C130 60 175 100 160 150 C145 100 190 60 220 90 C250 120 210 160 160 150 M120 150 Q160 110 200 150" stroke="${col}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M160 150 C110 160 70 120 100 90 C130 60 175 100 160 150 C145 100 190 60 220 90 C250 120 210 160 160 150" stroke="${c2}" stroke-width="4" fill="none" opacity=".5"/></g>` + dots(22, 160, 115, 70, 45, ["#fff"], 2); break;
    case "salad": g = bowl("#f1f8e9") + dots(26, 160, 112, 80, 20, [col, c2, "#2d6a4f"], 10) + dots(9, 160, 112, 70, 16, ["#e63946", "#fff", "#f4a261"], 5); break;
    case "fish": g = plate + `<g class="wob"><path d="M95 140 Q150 95 205 140 Q150 185 95 140Z" fill="${col}"/><path d="M200 140 L240 112 L236 168Z" fill="${col}"/><circle cx="115" cy="134" r="5" fill="#222"/><path d="M130 130 q20 10 0 20 M150 126 q22 14 0 28 M170 128 q20 12 0 24" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/></g><circle cx="230" cy="168" r="12" fill="#ffe066" stroke="#f4c430" stroke-width="3"/>` + herbs(160, 150, 70, 20) + steam; break;
    case "pancake": g = plate + [0, 1, 2].map((i) => `<ellipse cx="160" cy="${148 - i * 12}" rx="${78 - i * 4}" ry="24" fill="${i % 2 ? c2 : col}" stroke="#c98a2b" stroke-width="2"/>`).join("") + `<path d="M120 112 Q160 100 200 112 Q190 130 160 124 Q130 130 120 112Z" fill="#fff" opacity=".85"/>` + herbs(160, 116, 40, 8, 6) + steam; break;
    case "potato": { g = plate; for (let i = 0; i < 14; i++) g += `<ellipse cx="${100 + rnd() * 120}" cy="${120 + rnd() * 40}" rx="16" ry="11" fill="${i % 2 ? col : c2}" stroke="#b5762b" stroke-width="2"/>`; g += dots(12, 160, 140, 70, 22, ["#7f2d14"], 3) + herbs(160, 140, 70, 22, 12) + steam; break; }
    case "veg": g = plate + [0, 1, 2, 3, 4].map((i) => `<rect x="85" y="${112 + i * 10}" width="150" height="9" rx="4.5" fill="${col}" stroke="#d8cfb0" transform="rotate(${-8 + i * 3} 160 140)"/><circle cx="${232 - i}" cy="${116 + i * 10}" r="6" fill="${c2}"/>`).join("") + `<path d="M110 165 Q160 150 210 165" stroke="#f4c430" stroke-width="8" fill="none" opacity=".8" stroke-linecap="round"/>` + herbs(160, 145, 60, 20, 8); break;
    case "taco": g = plate + [0, 1].map((i) => `<g class="wob" transform="translate(${i * 70 - 35} 0)"><path d="M110 150 Q160 70 210 150Z" fill="${col}" stroke="#d6a35c" stroke-width="3"/>` + dots(10, 160, 125, 32, 12, ["#d62828", "#2d6a4f", "#fff", "#7f4f24"], 5) + `</g>`).join("") + `<circle cx="240" cy="168" r="10" fill="#9ef01a"/>`; break;
    case "rice": g = `<ellipse cx="160" cy="145" rx="128" ry="58" fill="#333"/><ellipse cx="160" cy="140" rx="116" ry="50" fill="${col}"/>` + dots(40, 160, 140, 100, 42, ["#fff6", "#e76f51", "#2d6a4f", "#f4a261", "#9c4a1a"], 5) + `<path d="M30 140 L40 140 M280 140 L290 140" stroke="#333" stroke-width="10" stroke-linecap="round"/>` + steam; break;
    case "bake": g = `<rect x="70" y="100" width="180" height="80" rx="16" fill="#fff" stroke="#e7dccd" stroke-width="5"/><rect x="82" y="110" width="156" height="60" rx="10" fill="${col}"/>` + dots(18, 160, 140, 70, 24, [c2, "#fff", "#d62828"], 6) + herbs(160, 140, 70, 24) + steam; break;
    case "drink": g = `<g class="wob"><path d="M115 60 L205 60 L190 190 L130 190Z" fill="#ffffffaa" stroke="#e7dccd" stroke-width="4"/><path d="M120 85 L200 85 L189 186 L131 186Z" fill="${col}"/><rect x="170" y="25" width="10" height="90" rx="5" fill="#ff3d7f" transform="rotate(14 175 70)"/><circle cx="205" cy="70" r="16" fill="${c2}" stroke="#fff" stroke-width="3"/></g>` + dots(10, 160, 140, 25, 40, ["#ffffff99"], 4); break;
    case "cookie": g = plate + (r.r === "dog" ? [0, 1, 2].map((i) => `<g class="wob" transform="translate(${-60 + i * 60} ${i % 2 ? -10 : 6}) rotate(${-20 + i * 20} 160 140)"><rect x="135" y="132" width="50" height="16" rx="6" fill="${col}"/><circle cx="135" cy="132" r="9" fill="${col}"/><circle cx="135" cy="148" r="9" fill="${col}"/><circle cx="185" cy="132" r="9" fill="${col}"/><circle cx="185" cy="148" r="9" fill="${col}"/></g>`).join("") : [[120, 140], [200, 140], [160, 118]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="30" fill="${col}" stroke="${c2}" stroke-width="4"/>` + dots(5, x, y, 18, 18, ["#fff", "#5b2a1f"], 3)).join("")); break;
    default: g = plate + steam;
  }
  const deco = dots(10, 160, 120, 150, 110, ["#ffffff55", "#ffffff33"], 7);
  return `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(r.n)}"><rect width="320" height="240" fill="${hue}"/><circle cx="${40 + (hash(r.id) % 240)}" cy="40" r="80" fill="${bg}" opacity=".35"/>${deco}${g}<text x="300" y="228" font-size="22" text-anchor="end">${reg.emoji}</text></svg>`;
}
const WULF = (cls = "") => `<svg class="${cls}" viewBox="0 0 120 124" xmlns="http://www.w3.org/2000/svg" aria-label="Chef Wulf"><path class="earL" d="M30 44 L20 6 L52 30Z" fill="#6b7280"/><path d="M31 38 L25 15 L45 31Z" fill="#f9a8d4"/><path class="earR" d="M90 44 L100 6 L68 30Z" fill="#6b7280"/><path d="M89 38 L95 15 L75 31Z" fill="#f9a8d4"/><ellipse cx="60" cy="66" rx="38" ry="35" fill="#9ca3af"/><path d="M28 60 Q60 40 92 60 L92 70 Q60 52 28 70Z" fill="#6b7280" opacity=".5"/><ellipse cx="60" cy="82" rx="23" ry="18" fill="#f3f4f6"/><circle cx="45" cy="60" r="6" fill="#1f2937"/><circle cx="75" cy="60" r="6" fill="#1f2937"/><circle cx="47" cy="58" r="2" fill="#fff"/><circle cx="77" cy="58" r="2" fill="#fff"/><path d="M38 50 L52 53 M82 50 L68 53" stroke="#4b5563" stroke-width="3" stroke-linecap="round"/><ellipse cx="60" cy="73" rx="8" ry="5.5" fill="#111827"/><path d="M60 78 Q60 86 52 87 M60 78 Q60 86 68 87" stroke="#111827" stroke-width="2.5" fill="none" stroke-linecap="round"/><path class="tongue" d="M54 86 Q60 101 66 86Z" fill="#f472b6"/><g><rect x="36" y="22" width="48" height="14" rx="4" fill="#fff" stroke="#e5e7eb" stroke-width="2"/><circle cx="42" cy="17" r="11" fill="#fff"/><circle cx="60" cy="11" r="13" fill="#fff"/><circle cx="78" cy="17" r="11" fill="#fff"/><path d="M50 30 L50 24 M60 30 L60 22 M70 30 L70 24" stroke="#e5e7eb" stroke-width="2"/></g><path d="M30 96 Q60 112 90 96 L60 122Z" fill="#e63946"/><circle cx="60" cy="106" r="4" fill="#ffd23f"/></svg>`;

function stars(v, big, rid) {
  let s = `<span class="stars${big ? " big" : ""}"${rid ? ` data-rate="${rid}"` : ""}>`;
  for (let i = 1; i <= 5; i++) { const f = Math.max(0, Math.min(1, v - i + 1)), id = "g" + Math.random().toString(36).slice(2, 8); s += `<svg viewBox="0 0 24 24" data-v="${i}"><defs><linearGradient id="${id}"><stop offset="${f * 100}%" stop-color="#ffb703"/><stop offset="${f * 100}%" stop-color="#e7dccd"/></linearGradient></defs><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="url(#${id})" stroke="#c98a2b" stroke-width=".8"/></svg>`; }
  return s + "</span>";
}
const cookedSet = () => new Set(log.map((l) => l.rid));
function friendStars(rid) { const v = Object.values(FR.members).filter((m) => m.uid !== FR.uid && m.stars && m.stars[rid]).map((m) => m.stars[rid]); return v.length ? { avg: v.reduce((a, b) => a + b, 0) / v.length, n: v.length } : null; }
function card(r) {
  const done = cookedSet().has(r.id);
  return `<a class="card" href="#/r/${r.id}"><span class="pic">${art(r)}</span><span class="tag">${ico(RG[r.r] ? r.r : "helga")} ${(RG[r.r] || RG.helga).name}</span>${done ? `<span class="tag done">✓ gekocht</span>` : favs.has(r.id) ? `<span class="fav">❤️</span>` : ""}<span class="body"><h3>${esc(r.n)}</h3><span class="en">${esc(r.en)}</span><span>${r.st ? `${stars(r.st)} <b style="font-size:.85rem">${r.st.toFixed(1)}</b>` : `<b class="mute">${r.by === "Helga" ? ico("helga") : "👤"} von ${esc(r.by || "Freund")}</b>`}${myStars[r.id] ? ` <span class="mute">· du: ${"★".repeat(myStars[r.id])}</span>` : ""}</span><span class="meta"><span>⏱️ ${timeStr(r.t)}</span><span>${lvlStr(r.l)}</span></span></span></a>`;
}

// ---------- router ----------
const routes = {};
function go(h) { location.hash = h; }
function render() {
  LS.i = -1; clearTimeout(LS.t); SND.shutUp(); $$(".modal").forEach((m) => m.remove()); if (window._cookClose) window._cookClose();
  const h = location.hash.slice(1) || "/";
  const [, a, b] = h.split("/");
  $$("nav.tabs a").forEach((x) => x.classList.toggle("act", ("#/" + (a || "")).startsWith(x.getAttribute("href")) && (x.getAttribute("href") !== "#/" || !a)));
  const fn = routes[a || ""] || routes[""];
  app.innerHTML = fn(b ? decodeURIComponent(b) : "") || "";
  window.scrollTo(0, 0);
  if (routes["after_" + (a || "")]) routes["after_" + (a || "")](b);
}
addEventListener("hashchange", render);

// ---------- home ----------
let filt = { q: "", r: "", t: "" };
routes[""] = () => {
  const day = R[hash(today()) % R.length];
  return `<div class="hero"><div class="content"><h1>Wolfs CookingMaster</h1><p>Badisch, Schwäbisch, Bayrisch und mehr – mit Chef Wulf 🐺. Rezepte mit Cups & Gramm, US-Ersatz aus San Diego, Vorlesen, Musik und Wuff!</p>
  <form class="search" onsubmit="return false"><span>🔎</span><input id="q" placeholder="Spätzle, Haxe, Tacos, Smoothie…" value="${esc(filt.q)}" autocomplete="off"><button class="btn sm pink" id="wuffbtn" type="button">Wuff!</button></form><a class="btn sm alt" href="#/tour" style="margin-top:10px;display:inline-block">🎬 Neu hier? Chef Wulfs Vorführung uff Badisch</a></div>
  <div class="bubble">Grüß Gott & Howdy! Was kochen wir heute? 🦴</div>${WULF("wulf-big")}<a href="#/halberstung" title="Halberstung – das Fröschedorf" id="herofrog" style="position:absolute;right:14px;top:10px;width:62px;z-index:3;animation:bob 2.4s .5s ease-in-out infinite">${window.FROG("", 1)}</a></div>
  ${welcomeBox()}
  ${window.WX ? WX.html() : ""}
  <div class="regions">${Object.entries(RG).map(([k, g]) => `<a class="region pat-${k}" href="#/region/${k}"><b>${g.name}</b><small>${R.filter((r) => r.r === k).length || "bald!"} ${R.filter((r) => r.r === k).length ? "Rezepte" : ""}</small><span class="em">${k === "hb" ? `<img src="frog-halberstung-192.png" alt="" style="width:64px;display:block">` : k === "helga" ? `<img src="helga.jpg" alt="Helga" class="helga-tile">` : g.emoji}</span></a>`).join("")}</div>
  <section class="box" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><a href="#/r/${day.id}" style="width:160px;flex:none;border-radius:16px;overflow:hidden;display:block">${art(day)}</a><div style="flex:1;min-width:200px"><div class="mute">🌟 Rezept des Tages</div><h2>${esc(day.n)}</h2><p style="margin:.2em 0">${esc(day.d)}</p><a class="btn" href="#/r/${day.id}">Los geht's 👨‍🍳</a></div></section>
  <div class="menu-grid" style="margin:16px 0">${[["#/plan", "🛒", "Wochenplan & Einkaufshilfe"], ["#/shop/tempe", "🌵", "Einkaufen in Tempe"], ["#/roulette", "🎡", "Rezept-Roulette"], ["#/fridge", "🧊", "Kühlschrank-Check"], ["#/save", "💰", "Spartipps"], ["#/season", "🍓", "Saisonkalender"], ["#/music", "🎶", "Koch-Musik"], ["#/more", "✨", "Alles Weitere …"]].map(([h, e, t]) => `<a href="${h}"><span>${e}</span>${t}</a>`).join("")}</div>
  <div class="sec-title"><h2>Alle Rezepte</h2><span class="mute" id="cnt"></span></div>
  <div class="chips" id="rf">${[["", "Alle"], ...Object.entries(RG).map(([k, g]) => [k, ico(k) + " " + g.name])].map(([k, n]) => `<button class="chip${filt.r === k ? " on" : ""}" data-r="${k}">${n}</button>`).join("")}</div>
  <div class="chips" id="tf">${[["", "Jede Zeit"], ["30", "⚡ ≤ 30 Min"], ["60", "≤ 1 Std"], ["easy", "🟢 leicht"], ["fav", "❤️ Favoriten"], ["new", "🆕 noch nie gekocht"], ["veg", "🥕 ohne Fleisch"]].map(([k, n]) => `<button class="chip${filt.t === k ? " on" : ""}" data-t="${k}">${n}</button>`).join("")}</div>
  <div class="grid" id="grid"></div>`;
};
const MEAT = /fleisch|speck|schinken|wurst|hähnchen|hack|brät|leber|nieren|kutteln|ochs|rind|schwein|haxe|schäufele|reh|wild|hirsch|kalb|maul|würst|fisch|forelle|felchen|garnelen|makrel|muschel|kaninchen|jamón|serrano|lachs|schnecken|mark/i;
const isVeg = (r) => !r.i.some((x) => MEAT.test(x[2]));
// every word must match; "badische" also finds "badisch", "linsen" finds "linse"
function qMatch(q, hay) { return q.split(/\s+/).every((w) => hay.includes(w) || (w.length > 4 && hay.includes(w.replace(/(en|e|n|s)$/, "")))); }
function filtered() {
  const q = filt.q.toLowerCase().trim(), done = cookedSet();
  return R.filter((r) => (!filt.r || r.r === filt.r) && (!q || qMatch(q, (r.n + " " + r.en + " " + r.d + " " + ((RG[r.r] || {}).name || "") + " " + (r.by || "") + " " + r.i.map((x) => x[2] + " " + x[3]).join(" ")).toLowerCase())) &&
    (!filt.t || (filt.t === "30" ? r.t <= 30 : filt.t === "60" ? r.t <= 60 : filt.t === "easy" ? r.l === 1 : filt.t === "fav" ? favs.has(r.id) : filt.t === "new" ? !done.has(r.id) : filt.t === "veg" ? isVeg(r) : true)));
}
function drawGrid() { const list = filtered(); $("#grid").innerHTML = list.length ? list.map(card).join("") : `<div class="empty">${WULF()}<p>Wuff? Nichts gefunden. Probier was anderes – oder leg's selber an!</p><a class="btn pink" href="#/new" onclick="sessionStorage.setItem('cm.newName', document.getElementById('q').value)">➕ „${esc(filt.q)}“ als eigenes Rezept anlegen</a></div>`; $("#cnt").textContent = list.length + " Rezepte"; }
const _home = routes[""]; routes[""] = (...a) => _home(...a) + verLine();
routes.after_ = () => {
  const wc = $("#wclose"); if (wc) wc.onclick = () => { try { sessionStorage.removeItem("cm.welcome"); } catch (e) {} $("#welcomebox").remove(); };
  const ws = $("#wsave"); if (ws) ws.onclick = () => { const n = $("#wname").value.trim(); if (!n) return toast("Bitte deinen Namen eingeben 🐾"); localStorage.setItem("cm.name", n.slice(0, 24)); try { FR.publishMe(); FR.sendChat("👋 ist jetzt in der Küche!"); } catch (e) {} SND.bark(2); confetti(); toast("Hallo " + n + "! 🎉"); try { sessionStorage.removeItem("cm.welcome"); } catch (e) {} render(); };
  if (window.WX) WX.bind();
  drawGrid();
  $("#q").addEventListener("input", (e) => { filt.q = e.target.value; drawGrid(); });
  $("#rf").addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (!b) return; filt.r = b.dataset.r; $$("#rf .chip").forEach((c) => c.classList.toggle("on", c === b)); drawGrid(); SND.pop(); });
  $("#tf").addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (!b) return; filt.t = filt.t === b.dataset.t ? "" : b.dataset.t; $$("#tf .chip").forEach((c) => c.classList.toggle("on", c.dataset.t === filt.t)); drawGrid(); SND.pop(); });
  $("#wuffbtn").onclick = () => { wulfTalk(); };
  $(".hero .wulf-big").onclick = () => wulfTalk();
};

// ---------- region ----------
// ---------- Familien-Fotoalbum (privat: Gerät + eigene Küche) ----------
let album = ls("album", []);
const ALB_OCC = ["🍽️ Essen", "🎄 Weihnachten", "🎂 Geburtstag", "🐣 Ostern", "🌞 Sommer", "🐸 Halberstung", "🌴 San Diego", "👵 Bei Helga", "🐶 Hund", "💡 Sonstiges"];
async function imgToData(file, max) {
  let src;
  if (/^video\//.test(file.type)) {
    src = await new Promise((res, rej) => { const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.preload = "auto"; v.src = URL.createObjectURL(file); v.onloadeddata = () => { v.currentTime = Math.min(1, (v.duration || 2) / 2); }; v.onseeked = () => res(v); v.onerror = rej; });
  } else src = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
  const w = src.videoWidth || src.width, h = src.videoHeight || src.height, s = Math.min(1, max / Math.max(w, h)), c = document.createElement("canvas");
  c.width = Math.round(w * s); c.height = Math.round(h * s); c.getContext("2d").drawImage(src, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.68);
}
function albumAll() { const m = {}; FR.list("alb").forEach(([k, v]) => { if (v && v.id) m[v.id] = Object.assign({}, v, { friend: v.byUid !== FR.uid }); }); album.forEach((a) => (m[a.id] = Object.assign({}, m[a.id] || {}, a, { mine: true, friend: false }))); return Object.values(m).sort((a, b) => b.ts - a.ts); }
const albPub = {};
async function publishAlbum() { if (!FR.room()) return; const ids = new Set(album.filter((a) => a.share).map((a) => a.id)); for (const a of album) { if (!a.share || albPub[a.id]) continue; const img = await SND.get("alb_" + a.id); if (img && FR.pub("alb/" + a.id, Object.assign({}, a, { img }), true)) albPub[a.id] = 1; } Object.keys(albPub).forEach((id) => { if (!ids.has(id)) { FR.pub("alb/" + id, null, true); delete albPub[id]; } }); }
let albFilter = "";
routes.album = () => { const L = albumAll().filter((a) => !albFilter || a.occ === albFilter);
  return `<div class="hero" style="background:linear-gradient(135deg,#fde68a,#fbcfe8,#bfdbfe)"><div class="content"><h1>📸 Familien-Fotoalbum</h1><p>Eure Bilder vom Kochen, Feiern und Zusammensein. Bilder werden klein gerechnet; aus Videos nimmt Chef Wulf ein Standbild.</p><div class="row"><label class="btn pink" style="cursor:pointer">➕ Bilder hochladen<input type="file" id="albup" accept="image/*,video/*" multiple hidden></label></div></div>${WULF("wulf-big")}</div>
  <section class="box" style="border:3px dashed #93c5fd"><b>🔒 Wer sieht die Bilder?</b> Sie bleiben auf deinem Gerät. ${FR.room() ? `Mit „teilen“ sieht sie deine Küche <b>${esc(FR.room())}</b> – nur wer den Küchencode hat. Sie kommen <u>nicht</u> auf die öffentliche Website.` : `Willst du sie mit der Familie teilen? Erst in eine <a href="#/friends">Freunde-Küche</a> gehen – dann sieht sie nur, wer euren Küchencode hat. Nicht auf der öffentlichen Website.`}</section>
  <div class="row" style="margin:0 0 6px;gap:6px"><button class="chip${!albFilter ? " on" : ""}" data-af="">Alle (${albumAll().length})</button>${ALB_OCC.filter((o) => albumAll().some((a) => a.occ === o)).map((o) => `<button class="chip${albFilter === o ? " on" : ""}" data-af="${esc(o)}">${o}</button>`).join("")}</div>
  ${L.length ? `<div class="album">${L.map((a) => `<figure class="ap" data-ap="${esc(a.id)}"><img ${a.img ? `src="${a.img}"` : `data-alb="${esc(a.id)}"`} alt="${esc(a.cap || "Foto")}" loading="lazy"><figcaption>${esc(a.cap || "")}<small>${esc(a.occ || "")} · ${a.mine ? "du" : esc(a.by || "?")}${a.mine && a.share && FR.room() ? " · 👥" : ""}</small></figcaption></figure>`).join("")}</div>` : `<div class="empty">${WULF()}<p>Noch keine Bilder. Lade eure schönsten Koch- und Familienmomente hoch! 📷</p></div>`}`;
};
routes.after_album = () => {
  $$("img[data-alb]").forEach(async (im) => { const d = await SND.get("alb_" + im.dataset.alb); if (d) im.src = d; });
  $$("[data-af]").forEach((b) => (b.onclick = () => { albFilter = b.dataset.af; render(); }));
  $("#albup").onchange = (e) => { const files = [...e.target.files].slice(0, 30); if (!files.length) return;
    modal(`<h2>📸 ${files.length} ${files.length === 1 ? "Bild" : "Bilder"} hochladen</h2><label class="f">Beschriftung (für alle)</label><input class="t" id="acap" placeholder="z. B. Helgas Lasagne, Weihnachten 2025"><label class="f">Anlass</label><select class="t" id="aocc">${ALB_OCC.map((o) => `<option>${o}</option>`).join("")}</select><label style="display:flex;gap:8px;align-items:center;margin-top:12px;font-weight:800"><input type="checkbox" id="ash" ${FR.room() ? "checked" : "disabled"}> Mit meiner Küche teilen ${FR.room() ? "(" + esc(FR.room()) + ")" : "(erst Küche beitreten)"}</label><p class="mute" id="aprog"></p><div class="row" style="margin-top:12px"><button class="btn green" id="ago">💾 Hochladen</button></div>`, (m) => ($("#ago", m).onclick = async () => {
      const cap = $("#acap", m).value.trim().slice(0, 80), occ = $("#aocc", m).value, share = $("#ash", m).checked; $("#ago", m).disabled = true; let ok = 0;
      for (const [n, f] of files.entries()) { $("#aprog", m).textContent = `Verkleinere ${n + 1} von ${files.length} …`; try { const img = await imgToData(f, 480), id = "a" + Date.now().toString(36) + n; await SND.put("alb_" + id, img); album.push({ id, cap, occ, share, ts: Date.now() + n, by: FR.myName(), byUid: FR.uid, vid: /^video\//.test(f.type) }); ok++; } catch (err) { console.log("album", err); } }
      ss("album", album); publishAlbum(); if (FR.room() && share && ok) FR.sendChat("📸 hat " + ok + " Bild" + (ok > 1 ? "er" : "") + " ins Fotoalbum gelegt" + (cap ? ": " + cap : ""));
      m.remove(); SND.bark(1); toast(`📸 ${ok} Bild${ok === 1 ? "" : "er"} gespeichert!`); render();
    }));
  };
  $$("[data-ap]").forEach((f) => (f.onclick = () => { const a = albumAll().find((x) => x.id === f.dataset.ap); if (!a) return; const src = f.querySelector("img").src;
    modal(`<img src="${src}" alt="" style="width:100%;border-radius:14px"><h3 style="margin:8px 0 0">${esc(a.cap || "")}</h3><p class="mute">${esc(a.occ || "")} · ${a.mine ? "von dir" : "von " + esc(a.by || "?")} · ${new Date(a.ts).toLocaleDateString("de-DE")}${a.vid ? " · 🎬 Standbild aus Video" : ""}</p>${a.mine ? `<div class="row">${FR.room() ? `<button class="btn alt" id="ashare">${a.share ? "🔒 Nicht mehr teilen" : "👥 Mit Küche teilen"}</button>` : ""}<button class="btn alt" id="adel">🗑️ Löschen</button></div>` : ""}`, (m) => {
      const d = $("#adel", m); if (d) d.onclick = async () => { if (!confirm("Bild löschen?")) return; album = album.filter((x) => x.id !== a.id); ss("album", album); await SND.del("alb_" + a.id); publishAlbum(); m.remove(); render(); };
      const s = $("#ashare", m); if (s) s.onclick = () => { const x = album.find((y) => y.id === a.id); x.share = !x.share; ss("album", album); publishAlbum(); m.remove(); render(); };
    }); }));
};
FR.on(() => { if ((location.hash || "").startsWith("#/album") && !$(".modal")) render(); });

// ---------- Version, Verlauf & Feedback ----------
let myFb = ls("fb", []), fbVotes = new Set(ls("fbVotes", []));
function fbAll() { const m = {}; FR.list("fb").forEach(([k, v]) => { if (v && v.id) m[v.id] = Object.assign({}, v, { votes: 0 }); }); myFb.forEach((f) => (m[f.id] = Object.assign({}, m[f.id] || {}, f, { mine: true, votes: 0 }))); Object.values(FR.members).forEach((mem) => (mem.fbv || []).forEach((id) => { if (m[id]) m[id].votes++; })); if (!FR.room()) fbVotes.forEach((id) => { if (m[id]) m[id].votes++; }); return Object.values(m).sort((a, b) => b.votes - a.votes || b.ts - a.ts); }
const fbPub = {};
function fbPublish() { if (!FR.room()) return; myFb.forEach((f) => { const j = JSON.stringify(f); if (fbPub[f.id] !== j && FR.pub("fb/" + f.id, f, true)) fbPub[f.id] = j; }); }
routes.about = () => { const L = fbAll();
  return `<div class="hero" style="background:linear-gradient(135deg,#c7d2fe,#fbcfe8)"><div class="content"><h1>ℹ️ CookingMaster v${window.CM_VERSION}</h1><p>Was ist neu, was kommt als Nächstes – und deine Ideen für Chef Wulf.</p><div class="row"><button class="btn pink" data-jump="fbbox">💬 Feedback geben</button></div></div>${WULF("wulf-big")}</div>
  <section class="box" id="fbbox"><h2>💬 Verbesserungsvorschläge & Feedback</h2><p class="mute">Idee, Rezeptwunsch, Fehler gefunden oder einfach Lob? Schreib's rein! ${FR.room() ? `Deine Küche <b>${esc(FR.room())}</b> sieht es und kann mit 👍 abstimmen.` : `Tipp: In einer <a href="#/friends">Freunde-Küche</a> sieht die ganze Familie die Vorschläge und kann abstimmen.`}</p>
  <div class="row" style="gap:6px">${window.FB_KINDS.map(([k, n], i) => `<label class="chip"><input type="radio" name="fbk" value="${k}" ${i === 0 ? "checked" : ""} style="margin-right:4px">${n}</label>`).join("")}</div>
  <textarea class="t" id="fbt" rows="4" maxlength="600" placeholder="z. B. Bitte noch Omas Zwetschgenkuchen dazu! / Der Timer ist zu leise …" style="margin-top:8px"></textarea>
  <div class="row" style="margin-top:10px"><button class="btn green" id="fbsend">📨 Absenden</button><button class="btn alt" id="fbshare">📤 Per WhatsApp / SMS schicken</button></div></section>
  ${L.length ? `<section class="box"><h2>📋 Vorschläge ${FR.room() ? "eurer Küche" : "(auf diesem Gerät)"}</h2><ul class="list">${L.map((f) => `<li><span class="pill">${esc((window.FB_KINDS.find(([k]) => k === f.kind) || [, "💡"])[1])}</span> ${f.done ? `<span class="pill" style="background:#bbf7d0">✅ erledigt</span>` : ""}<div style="margin:4px 0">${esc(f.t)}</div><div class="row" style="gap:6px;align-items:center"><button class="btn sm ${fbVotes.has(f.id) ? "pink" : "alt"}" data-fbv="${esc(f.id)}">👍 ${f.votes}</button><span class="mute" style="font-size:.8rem">${f.mine ? "von dir" : "von " + esc(f.by || "?")} · ${new Date(f.ts).toLocaleDateString("de-DE")}</span>${f.mine ? `<button class="btn sm alt" data-fbdone="${esc(f.id)}">${f.done ? "↩️" : "✅"}</button><button class="btn sm alt" data-fbdel="${esc(f.id)}">🗑️</button>` : ""}</div></li>`).join("")}</ul></section>` : ""}
  <section class="box"><h2>📜 Versionsverlauf</h2><ul class="list">${window.CM_HISTORY.map(([v, d, t], i) => { const en = window.LANG && LANG.on(); return `<li><b>v${v}</b> <span class="mute">${new Date(d + "T12:00:00").toLocaleDateString(en ? "en-US" : "de-DE")}</span>${i === 0 ? ` <span class="pill">neu</span>` : ""}<div>${esc((en && window.CM_HISTORY_EN && CM_HISTORY_EN[v]) || t)}</div></li>`; }).join("")}</ul><p class="mute">Teil von Wolfies Hobby Hub 🐺</p></section>`;
};
routes.after_about = () => {
  const kind = () => (document.querySelector('input[name="fbk"]:checked') || {}).value || "idee";
  $("#fbsend").onclick = () => { const t = $("#fbt").value.trim(); if (t.length < 3) return toast("Schreib ruhig ein paar Worte 🐾"); const f = { id: "fb_" + FR.uid + "_" + Date.now().toString(36), kind: kind(), t: t.slice(0, 600), by: FR.myName(), byUid: FR.uid, ts: Date.now() }; myFb.push(f); ss("fb", myFb); fbVotes.add(f.id); ss("fbVotes", [...fbVotes]); saveAll(); fbPublish(); if (FR.room()) FR.sendChat("💬 Neuer Vorschlag: " + t.slice(0, 80)); SND.bark(1); confetti(); toast("Danke! Chef Wulf hat's notiert 🐺📝"); render(); };
  $("#fbshare").onclick = async () => { const t = $("#fbt").value.trim(); const text = "CookingMaster Feedback (" + kind() + "): " + (t || "…") + " – v" + window.CM_VERSION; if (navigator.share) { try { await navigator.share({ text }); } catch (e) {} } else { location.href = "sms:?&body=" + encodeURIComponent(text); } };
  $$("[data-fbv]").forEach((b) => (b.onclick = () => { const id = b.dataset.fbv; fbVotes.has(id) ? fbVotes.delete(id) : fbVotes.add(id); ss("fbVotes", [...fbVotes]); saveAll(); SND.pop(); render(); }));
  $$("[data-fbdone]").forEach((b) => (b.onclick = () => { const f = myFb.find((x) => x.id === b.dataset.fbdone); f.done = !f.done; ss("fb", myFb); fbPublish(); render(); }));
  $$("[data-fbdel]").forEach((b) => (b.onclick = () => { if (!confirm("Vorschlag löschen?")) return; const id = b.dataset.fbdel; myFb = myFb.filter((x) => x.id !== id); ss("fb", myFb); if (FR.room()) FR.pub("fb/" + id, null, true); render(); }));
};

const verLine = () => `<p class="mute" style="text-align:center;margin:18px 0 6px"><a href="#/about">🐺 CookingMaster v${window.CM_VERSION} · Was ist neu? · 💬 Feedback</a></p>`;
// ---------- Demo-Diashow ----------
const TS = { i: 0, auto: false, t: null };
function tourStop() { clearTimeout(TS.t); TS.auto = false; SND.shutUp(); }
routes.tour = () => { const T = window.TOUR, [img, title, txt, e] = T[TS.i];
  return `<div class="hero" style="background:linear-gradient(135deg,#ffd23f,#e63946);color:#fff"><div class="content"><h1 style="text-shadow:0 3px 0 rgba(0,0,0,.3)">🎬 Chef Wulfs Vorführung</h1><p style="text-shadow:0 2px 0 rgba(0,0,0,.35)">Alles Wichtige in 2 Minute – uff Badisch, mit Stimm un Musik. Lehn di zurück!</p><div class="row"><button class="btn alt" id="tauto">${TS.auto ? "⏸ Pause" : "▶️ Film ab!"}</button><button class="btn alt" data-jump="tvid">📺 Demo-Video</button></div></div>${WULF("wulf-big")}</div>
  <section class="box tour"><div class="tbar">${T.map((_, k) => `<i class="${k < TS.i ? "done" : k === TS.i ? "cur" : ""}"></i>`).join("")}</div>
  <div class="tslide"><div class="tphone"><img src="img/tour/${img}.jpg" alt="${esc(title)}"></div><div class="ttext"><div class="temo">${e}</div><h2>${esc(title)}</h2><p>${esc(txt)}</p><div class="tspeak">${WULF()}<span>„${esc(txt.split(/[.!]/)[0])}!“</span></div></div></div>
  <div class="row" style="justify-content:space-between;margin-top:10px"><button class="btn alt" id="tprev" ${TS.i ? "" : "disabled"}>⬅️ Zrück</button><span class="pill">${TS.i + 1} / ${T.length}</span><button class="btn pink" id="tnext">${TS.i + 1 < T.length ? "Weiter ➡️" : "Nochmol 🔄"}</button></div></section>
  <section class="box" id="tvid"><h2>📺 Demo-Video</h2><video src="img/tour/demo.mp4" controls playsinline preload="metadata" poster="img/tour/home.jpg" style="width:100%;max-width:420px;display:block;margin:0 auto;border-radius:18px;background:#000"></video><p class="mute" style="text-align:center">🔊 Beim Abspielen spielt Chef Wulf Polka un sagt jede Folie an. Lauter mache net vergesse!</p></section>`;
};
routes.after_tour = () => {
  const v = $("#tvid video");
  if (v) {
    let last = -1; const SEG = 4.1;
    v.onplay = () => { last = -1; if (SND.muted) SND.setMute(false); if (!SND.playing()) { try { SND.startMusic("polka"); } catch (e) {} } updMusicBtn && updMusicBtn(); };
    v.onpause = v.onended = () => { try { SND.shutUp(); SND.stopMusic(); } catch (e) {} updMusicBtn && updMusicBtn(); };
    v.ontimeupdate = () => {
      if (v.paused) return; const k = Math.min(window.TOUR.length - 1, Math.floor((v.currentTime + 0.3) / SEG));
      if (k === last) return; last = k; const [, title, txt] = window.TOUR[k];
      const first = (txt.match(/^[^.!?]+[.!?]/) || [txt])[0];
      try { SND.shutUp(); SND.say(title.replace(/[.!?…]+$/, "") + ". " + first, "de"); } catch (e) {}
    };
  }
  const go2 = (d) => { TS.i = (TS.i + d + window.TOUR.length) % window.TOUR.length; SND.pop(); const a = TS.auto; clearTimeout(TS.t); render(); TS.auto = a; if (a) tourPlay(); };
  $("#tnext").onclick = () => go2(1); $("#tprev").onclick = () => go2(-1);
  $("#tauto").onclick = () => { if (TS.auto) { tourStop(); render(); } else { TS.auto = true; if (window.SND && SND.startMusic && !SND.playing()) { try { SND.startMusic("polka"); } catch (e) {} } render(); TS.auto = true; tourPlay(); } };
  let x0 = null; const sl = $(".tslide"); if (sl) { sl.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true }); sl.addEventListener("touchend", (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go2(dx < 0 ? 1 : -1); x0 = null; }); }
  if (TS.auto) tourPlay();
};
function tourPlay() { clearTimeout(TS.t); const [, title, txt] = window.TOUR[TS.i]; let next = false; const adv = () => { if (next || !TS.auto || !(location.hash || "").startsWith("#/tour")) return; next = true; TS.i = (TS.i + 1) % window.TOUR.length; if (TS.i === 0) { tourStop(); SND.bark(2); confetti(); } render(); };
  try { SND.say(title + ". " + txt, "de", () => (TS.t = setTimeout(adv, 900))); } catch (e) {}
  TS.t = setTimeout(adv, Math.max(6000, txt.length * 75)); }

// ---------- Koch-Musik ----------
// ---------- Erbse-Bohne-Linse-Lied ----------
const LIED = [
  ["Refrain", "Erbse, Bohne, Linse – lossen's Ärschle grinse! 🍑", 1],
  ["1", "Die Helga kocht im große Topf, die Linse mit em Würstle,", 0],
  ["1", "der Wolfgang schöpft sich dreimol nach – un sagt: Ich hab kei Dürschtle!", 0],
  ["Refrain", "Erbse, Bohne, Linse – lossen's Ärschle grinse! 🍑", 1],
  ["2", "Am Sunndag gibt's die Erbsesupp, am Mondag gibt's die Bohne,", 0],
  ["2", "am Dienschdag isch des Fenschter uff – des muss sich echt lohne!", 0],
  ["Refrain", "Erbse, Bohne, Linse – lossen's Ärschle grinse! 🍑", 1],
  ["3", "Im Fröschedorf in Halberstung, do quakt's am Abend laut,", 0],
  ["3", "des sin net bloß die Frösch im Bach – des isch des Linsekraut! 🐸", 0],
  ["Refrain", "Erbse, Bohne, Linse – lossen's Ärschle grinse! 🍑", 1],
  ["4", "Un drüwe in San Diego, do gibt's die Black Beans heiß,", 0],
  ["4", "der Chef Wulf bellt: Wuff Wuff, oh je – jetzt riecht's im ganze Kreis! 🐶", 0],
  ["Refrain", "Erbse, Bohne, Linse – lossen's Ärschle grinse! Tuuut! 🎺", 1],
];
const LIED_VIDS = [["GAqq5xg5Fjk", "Erbsen, Bohn'n und Linsen … (Musik: Jürgen Fastje)"], ["mhANG_lxssg", "Erbse-Bohne-Linse-Lied – Video 2"]];
const LS = { i: -1, t: null };
function liedStop() { clearTimeout(LS.t); LS.i = -1; try { SND.shutUp(); } catch (e) {} $$(".lline").forEach((x) => x.classList.remove("on")); }
function liedSing() {
  if (!window.SND) return;
  if (SND.muted) SND.setMute(false);
  if (!SND.playing()) { try { SND.startMusic("polka"); } catch (e) {} }
  LS.i = 0;
  const step = () => {
    $$(".lline").forEach((x, k) => x.classList.toggle("on", k === LS.i));
    if (LS.i < 0 || LS.i >= LIED.length || !$(".lline")) { LS.i = -1; try { SND.bark(3); } catch (e) {} return; }
    const txt = LIED[LS.i][1].replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, "");
    try { SND.say(txt, "de", () => { if (LS.i < 0) return; LS.i++; LS.t = setTimeout(step, 250); }); } catch (e) { LS.i++; LS.t = setTimeout(step, 2500); }
  };
  step();
}
const liedBox = () => `<section class="box lied" id="lied"><h2>🫘 Des Erbse-Bohne-Linse-Lied</h2>
  <p class="mute">Der alte Kinderreim „Erbsen, Bohnen, Linsen …“ (Verfasser unbekannt) – un dazu Chef Wulfs eigene Strophe uff Badisch. Mitsinge, Kochlöffel als Mikro, un bei „Tuuut!“ alle zusamme! 🎺</p>
  <div class="ltext">${LIED.map(([v, t, ref]) => `<div class="lline${ref ? " ref" : ""}">${ref ? "🎵 " : ""}${esc(t)}</div>`).join("")}</div>
  <div class="lvids">${LIED_VIDS.map(([id, t]) => `<a class="lvid" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${id}"><img loading="lazy" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt=""><span>▶️ ${esc(t)}</span></a>`).join("")}</div>
  <div class="row" style="margin-top:10px"><button class="btn pink" id="liedgo">🎤 Chef Wulf singt vor</button><button class="btn alt" id="liedstop">⏹ Stopp</button><a class="btn blue" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent("Erbsen Bohnen Linsen Lied")}">▶️ Auf YouTube suchen</a></div>
  <p class="mute" style="margin-top:8px">💡 Wissenschaftlich: Hülsenfrüchte enthalten Ballaststoffe, die im Darm Gas machen. Tipp gegen's Grinse: einweichen, Wasser wegschütten, Kümmel oder Bohnenkraut dazu.</p></section>`;
const bindLied = () => { const g = $("#liedgo"); if (!g) return; g.onclick = () => { liedStop(); liedSing(); }; $("#liedstop").onclick = () => liedStop(); };

routes.music = () => `<div class="hero" style="background:linear-gradient(135deg,#ff3cac,#784ba0,#2b86c5);color:#fff"><div class="content"><h1 style="text-shadow:0 3px 0 rgba(0,0,0,.3)">🎶 Koch-Musik</h1><p style="text-shadow:0 2px 0 rgba(0,0,0,.35)">SWR1, SWR3, Radio Regenbogen, Rock Antenne, 80s Hi-NRG – oder Chef Wulfs eigene Melodien. Kochlöffel als Mikro erlaubt! 🎤</p></div>${WULF("wulf-big")}</div>
  ${RADIO.html()}
  ${liedBox()}
  <section class="box"><h2>🔔 Glocken & Klingeln</h2><p class="mute">Antippen zum Anhören. Der Stern ⭐ ist deine Timer-Klingel – die läutet, wenn die Spätzle fertig sind.</p><div class="row bells">${Object.entries(SND.BELLS).map(([k, b]) => `<button class="chip${SND.bellName === k ? " on" : ""}" data-mbell="${k}">${SND.bellName === k ? "⭐ " : ""}${b.name}</button>`).join("")}</div></section>
  <section class="box"><h2>🐺 Chef Wulfs eigene Melodien</h2><p class="mute">Selbst komponiert, läuft direkt im Browser – ganz ohne Internet-Stream.</p><div class="row">${Object.entries(SND.STYLES).map(([k, st]) => `<button class="chip${SND.playing() && SND.style === k ? " on" : ""}" data-mus="${k}">${st.name}</button>`).join("")}<button class="chip" data-mus="off">⏹ Aus</button></div></section>
  <section class="box"><h2>💃 Koch-Disco-Tipps</h2><ul class="list"><li><b>Spätzle schaben</b> im Takt von 80s Hi-NRG – 128 BPM = perfekte Spätzle-Länge.</li><li><b>Teig kneten</b> mit Rock Antenne – 10 Minuten = ca. 3 Rocksongs.</li><li><b>Soße rühren</b> zu SWR1 – und bei jedem Refrain mitsingen.</li><li><b>Sonntagsbraten</b> mit Radio Regenbogen – Heimatgefühl in San Diego.</li></ul></section>`;
routes.after_music = () => {
  RADIO.bind(render);
  $$("[data-mbell]").forEach((b) => (b.onclick = () => { const k = b.dataset.mbell; if (SND.muted) SND.setMute(false); SND.setBell(k); SND.bell(k); $$("[data-mbell]").forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.textContent = (on ? "⭐ " : "") + SND.BELLS[x.dataset.mbell].name; }); }));
  bindLied(); if (location.hash.includes("lied")) setTimeout(() => $("#lied") && $("#lied").scrollIntoView({ behavior: "smooth" }), 200);
  $$("[data-mus]").forEach((b) => (b.onclick = () => { if (b.dataset.mus === "off") SND.stopMusic(); else { if (SND.muted) SND.setMute(false); SND.startMusic(b.dataset.mus); } updMusicBtn(); render(); }));
};

// ---------- Großes Familien-Quiz ----------
const BQ = { cat: "all", qs: [], i: 0, ok: 0, ans: null };
function bqStart(cat) { BQ.cat = cat || BQ.cat; const pool = window.BIGQUIZ.filter((q) => BQ.cat === "all" || q[4] === BQ.cat); BQ.qs = pool.slice().sort(() => Math.random() - 0.5).slice(0, 10).map((q) => { const o = q[1].map((t, k) => [t, k === q[2]]).sort(() => Math.random() - 0.5); return { q: q[0], o, x: q[3] }; }); BQ.i = 0; BQ.ok = 0; BQ.ans = null; }
routes.bigquiz = () => {
  if (!BQ.qs.length) bqStart();
  const head = `<div class="hero" style="background:linear-gradient(135deg,#fde68a,#c4b5fd)"><div class="content"><h1>🧠 Großes Familien-Quiz</h1><p>10 Fragen über Halberstung, Helgas Küche, Baden, Schwaben, Bayern und San Diego. Rekord: <b>${ls("bqBest", 0)}/10</b></p></div>${WULF("wulf-big")}</div>
  <div class="row" style="margin:0 0 6px;gap:6px">${Object.entries(window.QUIZ_CATS).map(([k, n]) => `<button class="chip${k === BQ.cat ? " on" : ""}" data-bqc="${k}">${n}</button>`).join("")}</div>`;
  if (BQ.i >= BQ.qs.length) { const n = BQ.qs.length, sc = BQ.ok, msg = sc === n ? "Perfekt! Helga wäre stolz! 👵💕" : sc >= n * 0.7 ? "Super! Fast ein Küchenprofi! 👨‍🍳" : sc >= n * 0.4 ? "Nicht schlecht – noch ein Viertele und nochmal! 🍷" : "Wuff… Chef Wulf empfiehlt die Kochschule. 🐶";
    return head + `<section class="box" style="text-align:center"><div style="font-size:4rem">${sc === n ? "🏆" : sc >= n * 0.7 ? "🥇" : sc >= n * 0.4 ? "🥈" : "🐾"}</div><h2>${sc} von ${n} richtig!</h2><p style="font-weight:800">${msg}</p><div class="row" style="justify-content:center"><button class="btn pink" id="bqagain">🔄 Nochmal</button>${FR.room() ? `<button class="btn alt" id="bqshare">📣 In der Küche angeben</button>` : ""}<a class="btn alt" href="#/learn">🎓 Kochschule</a></div></section>`; }
  const q = BQ.qs[BQ.i];
  return head + `<section class="box"><div class="row" style="justify-content:space-between"><span class="pill">Frage ${BQ.i + 1} / ${BQ.qs.length}</span><span class="pill">✅ ${BQ.ok}</span></div><div style="height:8px;background:#f0e2d0;border-radius:9px;margin:10px 0"><div style="height:100%;width:${(BQ.i / BQ.qs.length) * 100}%;background:#ff7a1a;border-radius:9px"></div></div>
  <h2 style="margin:12px 0">${esc(q.q)}</h2><div style="display:grid;gap:8px">${q.o.map(([t, ok], k) => `<button class="btn ${BQ.ans == null ? "alt" : ok ? "green" : BQ.ans === k ? "pink" : "alt"}" data-bqa="${k}" style="text-align:left;justify-content:flex-start"${BQ.ans != null ? " disabled" : ""}>${BQ.ans != null && ok ? "✅ " : BQ.ans === k ? "❌ " : ""}${esc(t)}</button>`).join("")}</div>
  ${BQ.ans != null ? `<p style="margin-top:12px;font-weight:700">💡 ${esc(q.x)}</p><div class="row"><button class="btn pink" id="bqnext">${BQ.i + 1 < BQ.qs.length ? "Weiter ➡️" : "Ergebnis 🏆"}</button></div>` : ""}</section>`;
};
routes.after_bigquiz = () => {
  $$("[data-bqc]").forEach((b) => (b.onclick = () => { bqStart(b.dataset.bqc); SND.pop(); render(); }));
  $$("[data-bqa]").forEach((b) => (b.onclick = () => { if (BQ.ans != null) return; const k = +b.dataset.bqa, ok = BQ.qs[BQ.i].o[k][1]; BQ.ans = k; if (ok) { BQ.ok++; SND.bark(1); } else SND.pop(); render(); }));
  const nx = $("#bqnext"); if (nx) nx.onclick = () => { BQ.i++; BQ.ans = null; if (BQ.i >= BQ.qs.length) { if (BQ.ok > ls("bqBest", 0)) ss("bqBest", BQ.ok); if (BQ.ok >= 7) confetti(); } render(); window.scrollTo(0, 0); };
  const ag = $("#bqagain"); if (ag) ag.onclick = () => { bqStart(); render(); };
  const sh = $("#bqshare"); if (sh) sh.onclick = () => { FR.sendChat("🧠 hat im Familien-Quiz " + BQ.ok + "/" + BQ.qs.length + " geschafft! Wer schlägt das?"); toast("📣 Geteilt!"); sh.disabled = true; };
};
// ---------- Links ----------
routes.links = () => `<div class="hero" style="background:linear-gradient(135deg,#bfdbfe,#fbcfe8)"><div class="content"><h1>🔗 Links & Videos</h1><p>YouTube-Anleitungen, Rezept-Seiten und Heimat-Links – von Chef Wulf gesammelt.</p></div>${WULF("wulf-big")}</div>
  ${window.LINKS.map((g) => `<section class="box"><h2>${g.icon} ${esc(g.t)}</h2><ul class="list">${g.items.map(([n, u, d]) => `<li><a href="${u}" target="_blank" rel="noopener"><b>${esc(n)} ↗</b></a><div>${esc(d)}</div></li>`).join("")}</ul></section>`).join("")}
  <p class="mute">Tipp: In jedem Rezept gibt's jetzt den Knopf „▶️ YouTube“ – der sucht direkt passende Videos.</p>`;

routes.halberstung = () => { const H = window.HB, FROG = window.FROG;
  return `<div class="hero pat-hb"><div class="content"><h1 style="text-shadow:0 3px 0 rgba(255,255,255,.5)">🐸 Halberstung – das Fröschedorf</h1><p>Ortsteil von Sinzheim bei Baden-Baden. Badische Küche, Musik, Maifest und ganz viele Frösche. Quak!</p><div class="row"><a class="btn green" target="_blank" rel="noopener" href="${H.url}">🌐 Halberstung auf sinzheim.de</a><button class="btn alt" id="quak">🐸 Quak!</button><button class="btn alt" id="hbbell">🔔 Kapellenglocke</button></div></div><div class="wulf-big" id="bigfrog" style="cursor:pointer">${FROG()}</div></div>
  <div class="cols">${H.facts.map(([e, t, d]) => `<div class="tile"><div class="e">${e}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
  <section class="box"><h2>🍽️ Was man in Halberstung isst</h2><p class="mute">Badische Klassiker aus der Gegend Baden-Baden, Rastatt und Ortenau – plus die Fröschle-Spätzle, extra fürs Fröschedorf erfunden.</p><div class="grid">${H.menu.map((i) => byId[i]).filter(Boolean).map(card).join("")}</div></section>
  <section class="box"><h2>🛒 Einkaufen in Sinzheim</h2><p>Wochenmarkt am Freitag, Hofladen, Weingut, Märkte im Jahr – plus Tipps, was du nach San Diego mitnehmen darfst. Und die Familie kann eigene Orte eintragen!</p><a class="btn green" href="#/shop/sinzheim">🐸 Zum Sinzheim-Einkaufsführer</a></section>
  <section class="box"><h2>🌴 Von San Diego nach Halberstung</h2><ul><li>Flug SAN → Frankfurt, dann mit dem Zug nach Baden-Baden (ca. 1 Std. 20) – oder Flughafen Karlsruhe/Baden-Baden (FKB) direkt um die Ecke.</li><li>Zeitunterschied: Halberstung ist San Diego 9 Stunden voraus.</li><li>Heimweh-Tipp in SD: Badisches gibt's bei Tip Top Meats in Carlsbad – und ab sofort hier im Kochbuch.</li></ul><p class="mute">Infos zu Halberstung: Gemeinde Sinzheim (<a target="_blank" rel="noopener" href="${H.url}">sinzheim.de</a>). Das Frosch-Logo mit der Goldkette ist Wolfgangs Halberstung-Frosch.</p></section>`; };
routes.after_halberstung = () => { const q = () => { SND.quak(); const f = $("#bigfrog img"); f.classList.remove("jump"); void f.offsetWidth; f.classList.add("jump"); setTimeout(() => f.classList.remove("jump"), 750); }; $("#quak").onclick = q; $("#bigfrog").onclick = q; $("#hbbell").onclick = () => { if (SND.muted) SND.setMute(false); SND.bell("halberstung"); }; };
routes.region = (k) => {
  if (k === "hb") return routes.halberstung();
  const g = RG[k]; if (!g) return routes[""]();
  const fr = friendRecs().filter((r) => r.r === k && !R.some((x) => x.id === r.id)).map((r) => byId[r.id]);
  const mineList = R.filter((r) => r.r === k);
  if (k === "helga") { const hg = mineList.filter((r) => r.g && !r.mine), own = mineList.filter((r) => !r.g || r.mine).concat(fr); return `<div class="hero pat-helga"><div class="content"><h1>${ico("helga", 1)} Helgas Leckereien</h1><p>${esc(window.HELGA.intro)}</p><div class="row"><a class="btn pink" href="#/new/helga">➕ Helga-Rezept eintragen</a><button class="btn alt" data-jump="helgalex">📖 Helgas Lexikon</button></div></div><div class="helga-frame" title="Helga"><img src="helga.jpg" alt="Helga"><span>Helga 💕</span></div></div>
  <div class="row" style="margin:0 0 6px;gap:6px">${window.HELGA_GROUPS.filter(([g]) => hg.some((r) => r.g === g)).map(([g, n]) => `<button class="chip" data-jump="hg-${g}">${n}</button>`).join("")}</div>
  ${window.HELGA_GROUPS.map(([g, n]) => { const L = hg.filter((r) => r.g === g); return L.length ? `<section class="box" id="hg-${g}"><h2>${n} <span class="pill">${L.length}</span></h2><div class="grid">${L.map(card).join("")}</div></section>` : ""; }).join("")}
  ${own.length ? `<section class="box"><h2>💕 Von der Familie dazugeschrieben</h2><div class="grid">${own.map(card).join("")}</div></section>` : ""}
  <section class="box" id="helgalex"><h2>📖 Helgas Lexikon – für San Diego übersetzt</h2><ul class="list">${window.HELGA_LEXIKON.map(([w, d]) => `<li><b>${esc(w)}</b><div>${esc(d)}</div></li>`).join("")}</ul></section>`; }
  const hist = (window.HISTORY || []).find((h) => h.r === k);
  return `<div class="hero pat-${k}" style="color:#fff"><div class="content"><h1 style="text-shadow:0 3px 0 rgba(0,0,0,.3)">${g.emoji} ${g.name}</h1><p style="text-shadow:0 2px 0 rgba(0,0,0,.35)">„${esc(g.motto)}“ · ${R.filter((r) => r.r === k).length} Rezepte</p>${hist ? `<a class="btn alt sm" href="#/history">📜 Geschichte</a>` : ""}</div>${WULF("wulf-big")}</div>
  <div class="grid">${R.filter((r) => r.r === k).sort((a, b) => (b.st || 6) - (a.st || 6)).map(card).join("")}</div>${(window.CROSS || {})[k] ? `<section class="box"><h2>${k === "ds" ? "🍰 Noch mehr Süßes aus den anderen Küchen" : "🥨 Noch mehr Gebackenes aus den anderen Küchen"}</h2><div class="grid">${window.CROSS[k].map((i) => byId[i]).filter(Boolean).map(card).join("")}</div></section>` : ""}
  ${fr.length ? `<div class="sec-title"><h2>👥 Von Freunden</h2></div><div class="grid">${fr.map(card).join("")}</div>` : ""}
  <p style="text-align:center;margin-top:18px"><a class="btn alt" href="#/new/${k}">➕ Eigenes ${esc(g.name)}-Rezept eintragen</a></p>`;
};

// ---------- recipe ----------
routes.r = (id) => {
  const r = byId[id]; if (!r) return `<div class="empty">Rezept nicht gefunden.</div>`;
  const sv = servings[id] || r.s, sc = sv / r.s, g = RG[r.r] || RG.helga, fs = friendStars(id);
  const mine = log.filter((l) => l.rid === id);
  const cmts = [];
  Object.values(FR.members).forEach((m) => (m.cmt || []).filter((c) => c.rid === id).forEach((c) => cmts.push({ ...c, name: m.name, av: m.av })));
  (m => m)(0);
  const pair = (window.PAIR[r.r] || []), sdp = window.SD_PAIR[r.r];
  return `<div class="rhero"><div class="pic">${art(r)}</div><div class="info">
  <div class="row"><a class="pill" href="#/region/${r.r}">${ico(RG[r.r] ? r.r : "helga")} ${g.name}</a><span class="pill">⏱️ ${timeStr(r.t)}</span><span class="pill">${lvlStr(r.l)}</span><span class="pill">🍽️ ${r.s} Portionen</span></div>
  <h1>${esc(r.n)}</h1>${r.en ? `<div class="mute" style="font-size:1rem">🇺🇸 ${esc(r.en)}</div>` : ""}<p style="font-weight:700">${esc(r.d)}</p>${r.gal ? r.gal.map(([src, cap]) => `<figure style="margin:8px 0"><img src="${esc(src)}" alt="${esc(cap)}" style="width:100%;border-radius:16px;display:block"><figcaption class="mute" style="font-size:.85rem">📸 ${esc(cap)}</figcaption></figure>`).join("") : ""}
  <div class="row" style="gap:14px">${r.st ? `<div>${stars(r.st)} <b>${r.st.toFixed(1)}</b> <span class="mute">CookMaster</span></div>` : `<div class="pill">${r.by === "Helga" ? ico("helga") + " Original aus Helgas Kochbuch" : "👤 Rezept von " + esc(r.by || "Freund")}</div>`}${fs ? `<div>${stars(fs.avg)} <b>${fs.avg.toFixed(1)}</b> <span class="mute">${fs.n} Freund${fs.n > 1 ? "e" : ""}</span></div>` : ""}</div>
  <div style="margin-top:8px"><span class="mute">Deine Bewertung:</span> ${stars(myStars[id] || 0, true, id)}</div>
  <div class="row noprint" style="margin-top:12px"><button class="btn pink" id="cookbtn">👨‍🍳 Kochmodus</button><button class="btn blue" id="readbtn">🔊 Vorlesen</button><button class="btn green" id="donebtn">✅ Hab's gekocht!</button><button class="btn alt" id="favbtn">${favs.has(id) ? "❤️" : "🤍"} Favorit</button><button class="btn alt" id="sharebtn">📤 Teilen</button><button class="btn alt" id="dlbtn">⬇️ Download</button><button class="btn alt" id="planbtn">🗓️ In Wochenplan</button><a class="btn alt" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(r.n + " Rezept")}">▶️ YouTube</a>${FR.room() ? `<button class="btn alt" id="propbtn">🗳️ Vorschlagen</button><button class="btn alt" id="duelbtn">📸 Koch-Duell</button>` : ""}${r.mine ? `<a class="btn alt" href="#/edit/${r.id}">✏️ Bearbeiten</a><button class="btn alt" id="delbtn">🗑️</button>` : ""}${r.friend ? `<button class="btn purple" id="savefr">💾 In mein Kochbuch</button>` : ""}</div>
  </div></div>
  <div class="two"><section class="box"><div class="sec-title" style="margin-top:0"><h2>🧺 Zutaten</h2><div class="serv noprint"><button data-sv="-1">−</button><b>${sv} Port.</b><button data-sv="1">+</button></div></div>
  <div class="row noprint" style="margin-bottom:6px"><button class="chip${units === "metric" ? " on" : ""}" data-u="metric">g / ml / °C</button><button class="chip${units === "imperial" ? " on" : ""}" data-u="imperial">cups / oz / °F</button></div>
  <ul class="ing">${r.i.map((x, i) => `<li data-i="${i}"><span class="ck">✓</span><span class="q">${qty(x[0], x[1], sc)}</span><span class="n">${esc(x[2])}<span class="en">${esc(x[3])}</span></span></li>`).join("")}</ul>
  <button class="btn alt sm noprint" id="toshop" style="margin-top:10px">🛒 Auf die Einkaufsliste</button>
  ${r.us ? `<div class="ustip"><b>🇺🇸 San-Diego-Tipp:</b> ${esc(r.us)}</div>` : ""}
  ${r.us ? "" : ""}${pair.length ? `<div class="ustip" style="background:linear-gradient(135deg,#fff1e6,#fde2e4)"><b>🍻 Dazu passt:</b> ${pair.map(esc).join(" · ")}${sdp ? `<br><span class="mute">${esc(sdp)}</span>` : ""}${["helga", "hb", "b"].includes(r.r) ? ` <a href="#/shop/sinzheim">🍷 Winzer in Sinzheim →</a>` : ""}</div>` : ""}
  </section>
  <section class="box"><h2>📝 Schritt für Schritt</h2><ol class="steps">${r.p.map((s, i) => `<li data-s="${i}"><div>${addTimers(convText(s))}</div><div class="acts noprint"><button class="tbtn" data-say="${i}">🔊 vorlesen</button><button class="tbtn" data-done="${i}">✓ erledigt</button></div></li>`).join("")}</ol>
  ${r.fun ? `<div class="say">${WULF()}<div class="b">${esc(r.fun)}</div></div>` : ""}${/linse|bohne|erbse|lentil|bean|pea\b/i.test(r.n + " " + r.i.map((x) => x[2] + " " + x[3]).join(" ")) ? `<a class="btn alt noprint" style="margin-top:10px" href="#/music/lied">🫘🎵 Dazu: des Erbse-Bohne-Linse-Lied</a>` : ""}</section></div>
  <section class="box"><div class="sec-title" style="margin-top:0"><h2>📖 Mein Logbuch & Freunde</h2></div>
  ${mine.length ? mine.map((l) => `<div class="feed"><div class="it">${l.photo ? `<img class="thumb" data-photo="${l.k}" alt="">` : `<div class="av">🍳</div>`}<div><b>${fmtDate(l.date)}</b> ${"★".repeat(l.stars || 0)}<div>${esc(l.note || "")}</div></div></div></div>`).join("") : `<p class="mute">Noch nicht gekocht. Drück „✅ Hab's gekocht!“ wenn du fertig bist – mit Foto, Sternen und Notizen.</p>`}
  ${cmts.length ? `<h3>💬 Kommentare aus deiner Küche</h3><div class="feed">${cmts.sort((a, b) => b.ts - a.ts).map((c) => `<div class="it"><div class="av">${esc(c.av)}</div><div><b>${esc(c.name)}</b> <span class="mute">${fmtDate(new Date(c.ts).toISOString())}</span><div>${esc(c.txt)}</div></div></div>`).join("")}</div>` : ""}
  ${FR.room() ? `<div class="row"><input class="t" id="cmt" placeholder="Kommentar für deine Freunde…" style="flex:1"><button class="btn sm" id="cmtbtn">Senden</button><button class="btn sm purple" id="livebtn">🔴 Live zusammen kochen</button></div>` : `<p class="mute"><a href="#/friends">👥 Lade Freunde ein</a>, dann könnt ihr hier kommentieren und live zusammen kochen.</p>`}
  </section>`;
};
routes.after_r = (id) => {
  const r = byId[id]; if (!r) return;
  $$("[data-photo]").forEach(async (img) => { const b = await SND.get("photo_" + img.dataset.photo); if (b) img.src = URL.createObjectURL(b); });
  $$("[data-sv]").forEach((b) => (b.onclick = () => { servings[id] = Math.max(1, (servings[id] || r.s) + +b.dataset.sv); render(); }));
  $$("[data-u]").forEach((b) => (b.onclick = () => setUnits(b.dataset.u)));
  $$(".ing li").forEach((li) => (li.onclick = () => { li.classList.toggle("got"); SND.pop(); }));
  $$("[data-say]").forEach((b) => (b.onclick = () => SND.say(stepSpeech(r.p[+b.dataset.say]))));
  $$("[data-done]").forEach((b) => (b.onclick = () => { b.closest("li").classList.toggle("done"); SND.pop(); }));
  bindRate();
  $("#cookbtn").onclick = () => cookMode(r);
  $("#readbtn").onclick = () => readAll(r);
  $("#donebtn").onclick = () => logDialog(r);
  $("#favbtn").onclick = () => { favs.has(id) ? favs.delete(id) : (favs.add(id), SND.bark(1)); saveAll(); render(); };
  $("#sharebtn").onclick = () => shareRecipe(r);
  $("#dlbtn").onclick = () => dlDialog(r);
  $("#planbtn").onclick = () => planDialog(r);
  const pb = $("#propbtn"); if (pb) pb.onclick = () => proposeDialog(r);
  const db = $("#duelbtn"); if (db) db.onclick = () => startDuel(r.id);
  const dl = $("#delbtn"); if (dl) dl.onclick = () => deleteMine(r.id);
  const sf = $("#savefr"); if (sf) sf.onclick = () => saveFriendRec(r);
  $("#toshop").onclick = () => { pickRecipe(id, servings[id] || r.s); toast("🛒 " + r.i.length + " Zutaten auf der Einkaufsliste"); };
  const cb = $("#cmtbtn"); if (cb) cb.onclick = () => { const v = $("#cmt").value.trim(); if (!v) return; const c = ls("cmt", []); c.push({ rid: id, txt: v.slice(0, 280), ts: Date.now() }); ss("cmt", c.slice(-40)); FR.publishMe(); FR.sendChat("💬 " + r.n + ": " + v.slice(0, 280)); toast("Gesendet 🐾"); setTimeout(render, 400); };
  const lb = $("#livebtn"); if (lb) lb.onclick = () => { FR.setLive({ rid: id, step: 0, host: FR.myName(), uid: FR.uid, ts: Date.now() }); FR.sendChat("🔴 startet live: " + r.n + " – komm in den Kochmodus!"); cookMode(r, true); };
};
function bindRate() {
  $$("[data-rate]").forEach((el) => el.querySelectorAll("svg").forEach((s) => (s.onclick = () => { const id = el.dataset.rate, v = +s.dataset.v; myStars[id] = myStars[id] === v ? 0 : v; saveAll(); SND.ding(); if (v === 5) SND.bark(2); toast(v === 5 ? "5 Sterne! Wuff Wuff! 🐶" : "Danke für " + v + " ★"); render(); })));
}
window.cmUnits = () => units;
const ico = (k, big) => k === "helga" ? `<img class="helga-ico${big ? " big" : ""}" src="helga-mini.jpg" alt="Helga">` : (RG[k] ? RG[k].emoji : "🍽️");
function setUnits(u) { units = u; ss("units", u); $("#unitbtn").textContent = u === "metric" ? "g/°C" : "cups/°F"; render(); }
const stepSpeech = (s) => window.LANG && LANG.on() ? s.replace(/°C/g, " degrees Celsius").replace(/(\d+) cm/g, "$1 centimeters").replace(/(\d+) min\b/g, "$1 minutes").replace(/(\d+) h\b/g, "$1 hours").replace(/approx\./g, "about").replace(/e\.g\./g, "for example") : s.replace(/°C/g, " Grad").replace(/(\d+) cm/g, "$1 Zentimeter").replace(/Min\./g, "Minuten").replace(/Std\./g, "Stunden").replace(/ca\./g, "circa").replace(/z\. B\./g, "zum Beispiel");
function readAll(r) {
  const sc = (servings[r.id] || r.s) / r.s;
  if (window.LANG && LANG.on()) { const P = [(r.en || r.n) + ". " + r.d, "You need: " + r.i.map((x) => qty(x[0], x[1], sc) + " " + (x[3] || x[2])).join(", ") + ".", ...r.p.map((s, i) => "Step " + (i + 1) + ". " + stepSpeech(s))]; let k = 0; const nx = () => { if (k < P.length) SND.say(P[k++], "en", nx); }; nx(); toast("🔊 Reading aloud… (tap Wulf to stop)"); return; }
  const parts = [r.n + ". " + r.d, "Du brauchst: " + r.i.map((x) => qty(x[0], x[1], sc).replace("Tbsp", "Esslöffel").replace("tsp", "Teelöffel").replace(" EL", " Esslöffel").replace(" TL", " Teelöffel") + " " + x[2]).join(", ") + ".", ...r.p.map((s, i) => "Schritt " + (i + 1) + ". " + stepSpeech(s)), "Guten Appetit! Wuff wuff!"];
  let i = 0; const next = () => { if (i < parts.length) SND.say(parts[i++], "de", next); };
  next(); toast("🔊 Ich lese vor… (Tippe auf Wulf zum Stoppen)");
}

// ---------- cook mode ----------
// Zeiten im Schritt als große Timer-Knöpfe ("20 Min." → 20-Minuten-Timer).
function stepTimers(s) {
  const out = [], seen = new Set();
  String(s).replace(/(\d+)(?:–(\d+))?\s?(Min\.|Minuten|Std\.|Stunden|Sek\.|min\b|minutes?\b|hours?\b|hrs?\b|h\b|sec\b|seconds?\b)/g, (m, a, b, u) => { const n = +(b || a), sec = /^(Std|Stu|h)/.test(u) ? n * 3600 : /^(Sek|sec)/.test(u) ? n : n * 60; if (!seen.has(sec)) { seen.add(sec); out.push({ sec, label: m }); } return m; });
  return out;
}
const QUICK_T = [1, 3, 5, 10, 15, 20, 30, 45, 60];
function cookMode(r, live) {
  const host = live && (!FR.live || FR.live.uid === FR.uid || FR.live.rid !== r.id);
  let i = (live && FR.live && FR.live.rid === r.id && FR.live.step) || 0, wake = null, recog = null, done = false, ready = false, quick = false, fs = Math.min(1.8, Math.max(0.8, +ls("cookFs", 1) || 1));
  const got = new Set();
  const el = document.createElement("div"); el.className = "cook"; el.style.setProperty("--cfs", fs);
  const EN = () => !!(window.LANG && LANG.on());
  const crew = () => FR.list("p").map(([, p]) => p).filter((p) => p.rid === r.id && Date.now() - p.ts < 3 * 3600e3);
  const pubMe = () => { if (live) FR.pub("p/" + FR.uid, { uid: FR.uid, name: FR.myName(), av: FR.myAv(), rid: r.id, step: i, ready, ts: Date.now() }, true); };
  const crewHTML = () => live ? `<div class="crew">${crew().map((p) => `<span class="cm${p.ready ? " rd" : ""}" title="${esc(p.name)}">${esc(p.av)} <small>${esc(p.name.slice(0, 10))} · ${p.step + 1}${p.ready ? " ✓" : ""}</small></span>`).join("") || `<span class="mute" style="color:#ccc">Warte auf Mitköche… Lade sie im Chat ein!</span>`}</div>
    <div class="reacts">${["😋", "🔥", "👏", "😂", "🐶", "🐸", "🍺", "❤️"].map((e) => `<button data-re="${e}">${e}</button>`).join("")}</div>` : "";
  const draw = () => {
    el.innerHTML = `<div class="prog"><i style="width:${((i + 1) / r.p.length) * 100}%"></i></div><div class="top"><div><div class="num">Schritt ${i + 1} von ${r.p.length}${live ? (host ? " · 🔴 LIVE (du leitest)" : " · 🔴 LIVE mit " + esc(FR.live ? FR.live.host : "")) : ""}</div><b class="fun-font" style="font-size:1.2rem">${esc(r.n)}</b></div><div class="row"><button class="btn sm alt" data-a="fs-" title="Kleinere Schrift">A−</button><button class="btn sm alt" data-a="fs+" title="Größere Schrift">A+</button><button class="btn sm alt" data-a="qt" title="Eigener Timer">⏱️</button><button class="btn sm alt" data-a="ing" title="Zutaten">🧺</button><button class="btn sm alt" data-a="mic">${recog ? "🎙️ an" : "🎙️"}</button><button class="btn sm pink" data-a="x">✕</button></div></div>
    <div id="crewbox">${crewHTML()}</div><div id="cooktm" class="cooktm"></div>
    ${quick ? `<div class="qtimers"><span>⏱️ Eigener Timer:</span>${QUICK_T.map((m) => `<button class="chip" data-timer="${m * 60}">${m} Min.</button>`).join("")}</div>` : ""}
    <div class="stage"><div><p>${addTimers(convText(r.p[i]))}</p>${stepTimers(r.p[i]).length ? `<div class="ctimers">${stepTimers(r.p[i]).map((t) => `<button class="btn green" data-timer="${t.sec}">⏱️ ${esc(t.label)} – Timer starten</button>`).join("")}</div>` : ""}</div></div>
    <div class="awake">${navigator.wakeLock ? (wake ? "💡 Bildschirm bleibt an" : "") : "💡 Tipp: Stell die automatische Sperre aus, dann bleibt der Bildschirm an"}</div>
    <div class="nav"><button class="btn alt" data-a="prev">⬅️ Zurück</button><button class="btn blue" data-a="say">🔊 Nochmal</button>${live ? `<button class="btn ${ready ? "green" : "alt"}" data-a="ready">${ready ? "✓ Fertig!" : "✋ Bin fertig"}</button>` : ""}${i < r.p.length - 1 ? `<button class="btn pink" data-a="next">Weiter ➡️</button>` : `<button class="btn green" data-a="fin">🎉 Fertig!</button>`}</div>`;
    SND.say((EN() ? "Step " : "Schritt ") + (i + 1) + ". " + stepSpeech(r.p[i]));
    if (live && host) FR.setLive({ rid: r.id, step: i, host: FR.myName(), uid: FR.uid, ts: Date.now() });
    pubMe(); drawTimers();
  };
  const go2 = (d) => { const n = Math.max(0, Math.min(r.p.length - 1, i + d)); if (n !== i) { i = n; ready = false; SND.pop(); draw(); } };
  const close = () => { if (done) return; done = true; window._cookClose = null; SND.shutUp(); el.remove(); if (wake) wake.release().catch(() => {}); document.removeEventListener("visibilitychange", onVis); document.removeEventListener("keydown", onKey); document.body.classList.remove("cooking"); if (recog) { recog.onend = null; recog.stop(); } if (live) { FR.pub("p/" + FR.uid, null, true); if (host) FR.setLive(null); } };
  window._cookClose = close;
  el.addEventListener("click", (e) => {
    const t = e.target.closest("[data-timer]"); if (t) { startTimer(+t.dataset.timer, r.n); if (quick && t.closest(".qtimers")) { quick = false; draw(); } if (live) FR.pub("timer", { sec: +t.dataset.timer, label: r.n, by: FR.myName(), uid: FR.uid, ts: Date.now() }); return; }
    const re = e.target.closest("[data-re]"); if (re) { sendReact(re.dataset.re); return; }
    const a = e.target.closest("[data-a]"); if (!a) return;
    const k = a.dataset.a;
    if (k === "next") go2(1); else if (k === "prev") go2(-1); else if (k === "say") SND.say(stepSpeech(r.p[i])); else if (k === "x") close();
    else if (k === "ready") { ready = !ready; pubMe(); if (ready) { SND.ding(); FR.pub("react", { e: "✅", name: FR.myName(), uid: FR.uid, ts: Date.now(), txt: "fertig mit Schritt " + (i + 1) }); } draw(); }
    else if (k === "fin") { close(); confetti(); SND.bark(2); logDialog(r); }
    else if (k === "ing") { const sc = (servings[r.id] || r.s) / r.s; modal(`<h2>🧺 Zutaten</h2><p class="mute">Antippen, was schon bereitsteht.</p><ul class="ing">${r.i.map((x, n) => `<li data-ci="${n}" class="${got.has(n) ? "got" : ""}"><span class="ck">✓</span><span class="q">${qty(x[0], x[1], sc)}</span><span class="n">${esc(x[2])}<span class="en">${esc(x[3])}</span></span></li>`).join("")}</ul>`, (m) => m.querySelectorAll("[data-ci]").forEach((li) => (li.onclick = () => { const n = +li.dataset.ci; got.has(n) ? got.delete(n) : got.add(n); li.classList.toggle("got"); SND.pop(); }))); }
    else if (k === "fs+" || k === "fs-") { fs = Math.round(Math.min(1.8, Math.max(0.8, fs + (k === "fs+" ? 0.2 : -0.2))) * 10) / 10; ss("cookFs", fs); el.style.setProperty("--cfs", fs); SND.pop(); }
    else if (k === "qt") { quick = !quick; SND.pop(); draw(); }
    else if (k === "mic") toggleMic();
  });
  function toggleMic() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return toast("Sprachsteuerung geht in diesem Browser nicht (Chrome/Safari probieren)");
    if (recog) { recog.onend = null; recog.stop(); recog = null; draw(); return; }
    recog = new SR(); recog.lang = EN() ? "en-US" : "de-DE"; recog.continuous = true; recog.interimResults = false;
    recog.onresult = (e) => { const t = e.results[e.results.length - 1][0].transcript.toLowerCase(); if (/weiter|next|nächst/.test(t)) go2(1); else if (/zurück|back/.test(t)) go2(-1); else if (/nochmal|wiederhol|repeat/.test(t)) SND.say(stepSpeech(r.p[i])); else if (/wuff|bell/.test(t)) { SND.bark(2); if (live) sendReact("🐶"); } else if (/quak|frosch/.test(t)) { SND.quak(); if (live) sendReact("🐸"); } else if (/stopp|ende/.test(t)) close(); };
    recog.onend = () => { if (!done && recog) try { recog.start(); } catch (e) {} };
    try { recog.start(); toast("🎙️ Sag „weiter“, „zurück“, „nochmal“, „Wuff“ oder „Quak“"); } catch (e) {}
    draw();
  }
  // Bildschirm anlassen – und nach App-Wechsel neu anfordern (der Browser gibt die Sperre beim Wegschalten frei).
  const lock = () => { if (!navigator.wakeLock || done) return; navigator.wakeLock.request("screen").then((w) => { wake = w; const a = $(".awake", el); if (a) a.textContent = "💡 Bildschirm bleibt an"; w.addEventListener("release", () => { if (wake === w) wake = null; }); }).catch(() => {}); };
  function onVis() { if (document.visibilityState === "visible" && !wake) lock(); }
  function onKey(e) { if ($(".modal")) return; if (e.key === "ArrowRight" || e.key === "PageDown") go2(1); else if (e.key === "ArrowLeft" || e.key === "PageUp") go2(-1); else if (e.key === "Escape") close(); }
  document.addEventListener("visibilitychange", onVis); document.addEventListener("keydown", onKey);
  // Wischen: nach links = weiter, nach rechts = zurück (Hände voller Teig? Ein Finger reicht).
  let tx0 = null, ty0 = 0;
  el.addEventListener("touchstart", (e) => { if (e.touches.length === 1) { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; } }, { passive: true });
  el.addEventListener("touchend", (e) => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0, dy = e.changedTouches[0].clientY - ty0; tx0 = null; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5 && !e.target.closest(".qtimers,.crew,.reacts")) go2(dx < 0 ? 1 : -1); }, { passive: true });
  document.body.classList.add("cooking"); document.body.appendChild(el); draw(); lock();
  if (live) FR.on(() => { if (done) return; const L = FR.live; if (!host && L && L.rid === r.id && L.step !== i) { i = L.step; ready = false; draw(); return; } const cb = $("#crewbox", el); if (cb) cb.innerHTML = crewHTML(); });
}
function sendReact(e) { if (!FR.pub("react", { e, name: FR.myName(), uid: FR.uid, ts: Date.now() })) floatEmoji(e); }
function floatEmoji(e, label) {
  for (let k = 0; k < 7; k++) { const s = document.createElement("div"); s.className = "floatemo"; s.textContent = e; s.style.left = 10 + Math.random() * 80 + "vw"; s.style.animationDelay = k * 0.12 + "s"; s.style.fontSize = 28 + Math.random() * 30 + "px"; document.body.appendChild(s); setTimeout(() => s.remove(), 3200); }
  if (label) toast(label, 2200);
  if (e === "🐶") SND.bark(2); else if (e === "🐸") SND.quak(); else SND.pop();
}
FR.hooks.react = (d) => { if (!d || Date.now() - d.ts > 20000) return; floatEmoji(d.e, d.uid !== FR.uid ? d.name + (d.txt ? " ist " + d.txt : " " + d.e) : ""); };
FR.hooks.timer = (d) => { if (!d || d.uid === FR.uid || Date.now() - d.ts > 20000) return; startTimer(d.sec, d.label + " (" + d.by + ")"); };

// ---------- timers ----------
const timers = [];
function startTimer(sec, label) {
  const t = { end: Date.now() + sec * 1000, label, id: Math.random() }; timers.push(t); SND.pop(); toast("⏱️ Timer " + Math.round(sec / 60) + " Min gestartet"); drawTimers();
}
function drawTimers() {
  const box = $("#timers"), ct = $("#cooktm"); box.innerHTML = timers.map((t) => { const left = Math.max(0, Math.round((t.end - Date.now()) / 1000)); return `<div class="timer${left === 0 ? " ring" : ""}">⏱️ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} <small>${esc(t.label.slice(0, 18))}</small><button data-tx="${t.id}">✕</button></div>`; }).join("");
  if (ct && ct.innerHTML !== box.innerHTML) ct.innerHTML = box.innerHTML; // im Kochmodus groß oben im Bild
}
setInterval(() => { if (!timers.length) return; timers.forEach((t) => { if (!t.rang && Date.now() >= t.end) { t.rang = true; SND.bell(); setTimeout(() => SND.bark(3), 1500); SND.say("Timer fertig! " + t.label + ". Wuff wuff!"); navigator.vibrate && navigator.vibrate([300, 100, 300]); } }); drawTimers(); }, 1000);
document.addEventListener("click", (e) => { const x = e.target.closest("[data-tx]"); if (x) { const i = timers.findIndex((t) => String(t.id) === x.dataset.tx); if (i >= 0) timers.splice(i, 1); drawTimers(); return; } const tb = e.target.closest(".steps [data-timer]"); if (tb) { const r = byId[(location.hash.split("/")[2] || "")]; startTimer(+tb.dataset.timer, r ? r.n : "Timer"); } });

// ---------- modal ----------
function modal(html, onOpen) { const m = document.createElement("div"); m.className = "modal"; m.innerHTML = `<div class="sheet">${html}<div style="text-align:right;margin-top:12px"><button class="btn alt sm" data-close>Schließen</button></div></div>`; m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) m.remove(); }); document.body.appendChild(m); onOpen && onOpen(m); return m; }

// ---------- log ----------
async function thumbOf(file, max) { const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); }); const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); return { blob: await new Promise((res) => c.toBlob(res, "image/jpeg", 0.82)), small: c.width <= 200 ? c.toDataURL("image/jpeg", 0.6) : null }; }
function logDialog(r) {
  let st = myStars[r.id] || 5;
  modal(`<h2>✅ ${esc(r.n)} gekocht!</h2><div class="say">${WULF()}<div class="b">Wuff! Wie war's? Erzähl's mir!</div></div>
  <label class="f">Datum</label><input class="t" type="date" id="ld" value="${today()}">
  <label class="f">Sterne</label><div id="lst">${stars(st, true)}</div>
  <label class="f">Notizen (was hast du geändert? wie war's?)</label><textarea class="t" id="ln" rows="3" placeholder="z. B. Mehr Speck, weniger Zwiebeln. Die Gäste wollten Nachschlag!"></textarea>
  <label class="f">📸 Foto</label><input type="file" accept="image/*" capture="environment" id="lp" class="t">
  <label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-weight:700"><input type="checkbox" id="lshare" ${FR.room() ? "checked" : "disabled"}> Mit meiner Küche (Freunde) teilen</label>
  <div style="margin-top:12px"><button class="btn green" id="lsave">Speichern 🐾</button></div>`, (m) => {
    const setSt = (v) => { st = v; $("#lst", m).innerHTML = stars(v, true); $$("#lst svg", m).forEach((s) => (s.onclick = () => setSt(+s.dataset.v))); };
    setSt(st);
    $("#lsave", m).onclick = async () => {
      const k = Date.now().toString(36), f = $("#lp", m).files[0];
      const entry = { k, rid: r.id, date: $("#ld", m).value || today(), stars: st, note: $("#ln", m).value.trim().slice(0, 500), photo: false, share: $("#lshare", m).checked };
      if (f) { try { const big = await thumbOf(f, 1200); await SND.put("photo_" + k, big.blob); entry.photo = true; const sm = await thumbOf(f, 160); entry.thumb = sm.small; } catch (e) { toast("Foto ging nicht"); } }
      const before = badgeState(); log.push(entry); myStars[r.id] = st; saveAll(); m.remove(); confetti(); SND.bark(2);
      toast("Ins Logbuch eingetragen! 🎉"); if (FR.room() && entry.share) FR.sendChat("🍳 hat " + r.n + " gekocht " + "★".repeat(st));
      const after = badgeState(); BADGES.forEach((b) => { if (!before[b.id] && after[b.id]) setTimeout(() => { toast("🏅 Neues Abzeichen: " + b.e + " " + b.t, 3500); SND.ding(); }, 1200); });
      render();
    };
  });
}
const BADGES = [
  { id: "first", e: "🍳", t: "Erstes Gericht", d: "1 Rezept gekocht", ok: (L) => L.length >= 1 },
  { id: "five", e: "🔥", t: "Am Herd", d: "5 Mal gekocht", ok: (L) => L.length >= 5 },
  { id: "twenty", e: "👨‍🍳", t: "Küchenchef", d: "20 Mal gekocht", ok: (L) => L.length >= 20 },
  { id: "b5", e: "🍷", t: "Badener", d: "5 badische Rezepte", ok: (L, U) => U.filter((r) => r.r === "b").length >= 5 },
  { id: "s5", e: "🍝", t: "Spätzle-Profi", d: "5 schwäbische Rezepte", ok: (L, U) => U.filter((r) => r.r === "s").length >= 5 },
  { id: "y5", e: "🥨", t: "Wiesn-Wolf", d: "5 bayrische Rezepte", ok: (L, U) => U.filter((r) => r.r === "y").length >= 5 },
  { id: "trio", e: "🇩🇪", t: "Südstaatler", d: "Badisch + Schwäbisch + Bayrisch", ok: (L, U) => ["b", "s", "y"].every((k) => U.some((r) => r.r === k)) },
  { id: "world", e: "🌎", t: "Weltenbummler", d: "Mexikanisch, Spanisch & Französisch", ok: (L, U) => ["mx", "es", "fr"].every((k) => U.some((r) => r.r === k)) },
  { id: "smoothie", e: "🥤", t: "Mixer-Meister", d: "3 Smoothies", ok: (L, U) => U.filter((r) => r.r === "sm").length >= 3 },
  { id: "dog", e: "🐶", t: "Bester Freund", d: "Hundeleckerli gebacken", ok: (L, U) => U.some((r) => r.r === "dog") },
  { id: "pro", e: "🏆", t: "Mutprobe", d: "Ein Profi-Rezept (🔴)", ok: (L, U) => U.some((r) => r.l === 3) },
  { id: "photo", e: "📸", t: "Food-Fotograf", d: "3 Fotos im Logbuch", ok: (L) => L.filter((l) => l.photo).length >= 3 },
  { id: "brave", e: "🫀", t: "Innereien-Held", d: "Nierle, Leber, Kutteln oder Ochsenmaul", ok: (L, U) => U.some((r) => /nierle|leber|kutteln|ochsenmaul/.test(r.id)) },
  { id: "all75", e: "👑", t: "CookMaster", d: "Alle 75 deutschen Rezepte", ok: (L, U) => U.filter((r) => "bsy".includes(r.r)).length >= 75 }
];
function badgeState() { const U = [...cookedSet()].map((id) => byId[id]).filter(Boolean); return Object.fromEntries(BADGES.map((b) => [b.id, b.ok(log, U)])); }

routes.log = () => {
  const bs = badgeState(), U = cookedSet(), byReg = (k) => R.filter((r) => r.r === k && U.has(r.id)).length;
  return `<div class="hero" style="background:linear-gradient(135deg,#a7f3d0,#34d399)"><div class="content"><h1>📖 Mein Kochbuch-Log</h1><p>${log.length} Mal gekocht · ${U.size} verschiedene Rezepte · ${Object.values(bs).filter(Boolean).length}/${BADGES.length} Abzeichen</p>
  <div class="row"><input class="t" id="myname" value="${esc(FR.myName())}" style="max-width:180px" placeholder="Dein Name"><select class="t" id="myav" style="max-width:90px">${["🐺", "🐶", "🐕", "🦊", "🐻", "🐷", "🐮", "🐔", "🐟", "🌮", "🥨", "👨‍🍳", "👩‍🍳", "🤠"].map((a) => `<option${a === FR.myAv() ? " selected" : ""}>${a}</option>`).join("")}</select></div></div>${WULF("wulf-big")}</div>
  <section class="box"><h2>🏅 Abzeichen</h2><div class="badges">${BADGES.map((b) => `<div class="badge ${bs[b.id] ? "got" : "lock"}"><span class="e">${b.e}</span>${b.t}<div class="mute" style="font-size:.7rem">${b.d}</div></div>`).join("")}</div></section>
  <section class="box"><h2>📊 Fortschritt</h2>${Object.entries(RG).map(([k, g]) => { const n = R.filter((r) => r.r === k).length, d = byReg(k); return `<div style="margin:6px 0"><b>${ico(k)} ${g.name}</b> <span class="mute">${d}/${n}</span><div style="height:12px;background:#f0e2d0;border-radius:99px;overflow:hidden"><i style="display:block;height:100%;width:${(d / n) * 100}%;background:linear-gradient(90deg,#ff7a1a,#ff3d7f)"></i></div></div>`; }).join("")}</section>
  <section class="box"><div class="sec-title" style="margin-top:0"><h2>🍽️ Was ich gekocht habe</h2><div class="row"><button class="btn sm alt" id="bk">💾 Backup</button><label class="btn sm alt">📂 Laden<input type="file" id="rs" accept=".json" hidden></label><button class="btn sm alt" id="logdl">⬇️ Als Text</button></div></div>
  <div class="feed">${log.length ? log.slice().reverse().map((l) => { const r = byId[l.rid]; if (!r) return ""; return `<div class="it">${l.photo ? `<img class="thumb" data-photo="${l.k}" alt="">` : `<a href="#/r/${r.id}" style="width:84px;flex:none;border-radius:14px;overflow:hidden">${art(r)}</a>`}<div style="flex:1"><a href="#/r/${r.id}"><b>${esc(r.n)}</b></a> <span class="mute">${fmtDate(l.date)}</span><div>${stars(l.stars || 0)}</div><div>${esc(l.note || "")}</div></div><button class="tbtn" data-del="${l.k}">🗑️</button></div>`; }).join("") : `<div class="empty">${WULF()}<p>Noch leer! Koch was und drück „✅ Hab's gekocht!“</p></div>`}</div></section>`;
};
routes.after_log = () => {
  $$("[data-photo]").forEach(async (img) => { const b = await SND.get("photo_" + img.dataset.photo); if (b) img.src = URL.createObjectURL(b); });
  $("#myname").onchange = (e) => { localStorage.setItem("cm.name", e.target.value.trim().slice(0, 24) || "Koch"); FR.publishMe(); toast("Hallo " + FR.myName() + "! 🐾"); };
  $("#myav").onchange = (e) => { localStorage.setItem("cm.av", e.target.value); FR.publishMe(); };
  $$("[data-del]").forEach((b) => (b.onclick = () => { if (!confirm("Eintrag löschen?")) return; log = log.filter((l) => l.k !== b.dataset.del); SND.del("photo_" + b.dataset.del); saveAll(); render(); }));
  $("#bk").onclick = () => download("cookmaster-backup-" + today() + ".json", JSON.stringify({ v: 1, log, favs: [...favs], stars: myStars, plan, extraShop, shopPick, cmt: ls("cmt", []), myRec, places: myPlaces, name: FR.myName(), av: FR.myAv() }, null, 1), "application/json");
  $("#rs").onchange = async (e) => { try { const d = JSON.parse(await e.target.files[0].text()); log = d.log || []; favs = new Set(d.favs || []); myStars = d.stars || {}; plan = d.plan || {}; extraShop = d.extraShop || []; shopPick = d.shopPick || []; ss("cmt", d.cmt || []); if (d.myRec) { myRec = d.myRec; ss("myRec", myRec); myRec.forEach((r) => injectRec(r, true)); } if (d.places) { myPlaces = d.places; ss("places", myPlaces); } if (d.name) localStorage.setItem("cm.name", d.name); saveAll(); toast("Backup geladen 🐾"); render(); } catch (err) { toast("Datei passt nicht"); } };
  $("#logdl").onclick = () => download("mein-kochlog.txt", log.map((l) => `${l.date}  ${byId[l.rid] ? byId[l.rid].n : l.rid}  ${"★".repeat(l.stars || 0)}  ${l.note || ""}`).join("\n"));
};

// ---------- friends ----------
FR.buildMe = () => {
  const L = log.filter((l) => l.share !== false).slice(-40);
  let photos = 0;
  return { uid: FR.uid, name: FR.myName(), av: FR.myAv(), ts: Date.now(), stars: myStars, fav: [...favs].slice(0, 60), wish: Object.values(plan).filter(Boolean),
    log: L.map((l) => ({ rid: l.rid, date: l.date, stars: l.stars, note: (l.note || "").slice(0, 200), thumb: l.thumb && photos++ < 8 ? l.thumb : undefined })).reverse(),
    cmt: ls("cmt", []).slice(-30), prop: props, votes: [...votes], dvote: dvotes, fbv: [...fbVotes] };
};
routes.friends = () => {
  const code = FR.room();
  if (!code) return `<div class="hero" style="background:linear-gradient(135deg,#c4b5fd,#f0abfc)"><div class="content"><h1>👥 Meine Küche</h1><p>Erstelle eine Küche, lade Freunde & Familie ein und seht, wer was gekocht hat – mit Fotos, Sternen, Kommentaren, Wochenplan-Wünschen und Live-Zusammenkochen.</p></div>${WULF("wulf-big")}</div>
  <section class="box"><h2>🆕 Neue Küche</h2><div class="row"><input class="t" id="fn" value="${esc(FR.myName())}" placeholder="Dein Name" style="max-width:220px"><button class="btn pink" id="mk">Küche erstellen</button></div>
  <h2 style="margin-top:20px">🔑 Code bekommen?</h2><div class="row"><input class="t" id="jc" placeholder="WULF-XXXXX" style="max-width:220px;text-transform:uppercase"><button class="btn blue" id="jn">Beitreten</button></div>
  <p class="mute">Kein Konto nötig. Alles läuft über einen öffentlichen Server – jeder mit dem Code kann mitlesen, also nur an Freunde geben.</p></section>`;
  const mem = Object.values(FR.members).sort((a, b) => (b.log || []).length - (a.log || []).length);
  const feed = []; mem.forEach((m) => (m.log || []).forEach((l) => feed.push({ ...l, m })));
  feed.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const wish = {}; mem.forEach((m) => (m.wish || []).forEach((w) => (wish[w] = (wish[w] || 0) + 1)));
  const top = {}; mem.forEach((m) => Object.entries(m.stars || {}).forEach(([k, v]) => { if (v) { top[k] = top[k] || []; top[k].push(v); } }));
  const topList = Object.entries(top).map(([k, v]) => [k, v.reduce((a, b) => a + b, 0) / v.length, v.length]).filter((x) => byId[x[0]]).sort((a, b) => b[1] - a[1] || b[2] - a[2]).slice(0, 6);
  const L = FR.live;
  return `<div class="hero" style="background:linear-gradient(135deg,#c4b5fd,#f0abfc)"><div class="content"><h1>👥 Küche ${esc(code)}</h1><p>${FR.status === "on" ? "🟢 verbunden" : FR.status === "connecting" ? "🟡 verbinde…" : FR.status === "error" ? "🔴 keine Verbindung – später nochmal" : ""} · ${mem.length} Köch${mem.length === 1 ? "" : "e"}</p>
  <div class="row"><button class="btn pink" id="inv">📨 Freunde einladen</button><button class="btn alt sm" id="qr">QR-Code</button><button class="btn alt sm" id="lv">Verlassen</button></div></div>${WULF("wulf-big")}</div>
  ${L && byId[L.rid] ? `<div class="live"><b>🔴 LIVE:</b> ${esc(L.host)} kocht <b>${esc(byId[L.rid].n)}</b> – Schritt ${L.step + 1}. <button class="btn sm pink" id="joinlive">Mitkochen</button></div>` : ""}
  <div class="menu-grid" style="margin:12px 0">${[["#/roulette", "🎡", "Rezept-Roulette"], ["#/mystery", "🧺", "Mystery-Korb"], ["#/new", "➕", "Rezept hochladen"], ["#duel", "📸", "Koch-Duell"]].map(([h, e, t]) => `<a href="${h}"${h === "#duel" ? ' id="duelgo"' : ""}><span>${e}</span>${t}</a>`).join("")}</div>
  ${(() => { const m = (FR.data.mystery || {})._; return m && m.items ? `<div class="live"><b>🧺 Mystery-Challenge von ${esc(m.by)}:</b> ${m.items.map(esc).join(" · ")} <a class="btn sm alt" href="#/mystery">Mitmachen</a></div>` : ""; })()}
  ${duelHTML()}
  <section class="box"><div class="sec-title" style="margin-top:0"><h2>🗳️ Was kochen wir als Nächstes?</h2><button class="btn sm" id="propnew">➕ Vorschlagen</button></div>${proposalList().length ? `<div class="feed">${proposalList().map((p) => { const r = byId[p.rid]; return `<div class="it"><a href="#/r/${r.id}" style="width:74px;flex:none;border-radius:12px;overflow:hidden">${art(r)}</a><div style="flex:1"><a href="#/r/${r.id}"><b>${esc(r.n)}</b></a><div class="mute">von ${p.by.map(esc).join(", ")}</div>${p.notes.map((n) => `<div>💬 ${esc(n)}</div>`).join("")}</div><button class="btn sm ${votes.has(p.rid) ? "green" : "alt"}" data-vote="${p.rid}">👍 ${p.votes}</button></div>`; }).join("")}</div>` : `<p class="mute">Noch keine Vorschläge. Schlag was vor – oder lass das 🎡 Roulette entscheiden!</p>`}</section>
  ${(() => { const fr = friendRecs(); return fr.length ? `<section class="box"><h2>📗 Rezepte aus unserer Küche</h2><div class="grid">${fr.map((r) => card(byId[r.id] || r)).join("")}</div></section>` : ""; })()}
  <section class="box"><h2>🧑‍🍳 Wer ist dabei</h2><div class="feed">${mem.map((m, i) => `<div class="it"><div class="av">${esc(m.av || "🐺")}</div><div style="flex:1"><b>${esc(m.name)}</b>${m.uid === FR.uid ? " (du)" : ""}${i === 0 && (m.log || []).length ? " 👑" : ""}${capWins()[m.uid] ? ` <span title="Goldene Kochmütze">🏆×${capWins()[m.uid]}</span>` : ""}<div class="mute">${(m.log || []).length} Mal gekocht · ${new Set((m.log || []).map((l) => l.rid)).size} Rezepte · ${(m.fav || []).length} Favoriten</div></div></div>`).join("") || "<p class='mute'>Lädt…</p>"}</div></section>
  <section class="box"><h2>💬 Küchen-Chat</h2><div class="chat" id="chat">${FR.chat.map((c) => `<div><b>${esc(c.av)} ${esc(c.name)}:</b> ${esc(c.txt)}</div>`).join("") || "<span class='mute'>Noch still. Sag Hallo! (Chat-Nachrichten sieht nur, wer gerade online ist.)</span>"}</div><div class="row"><input class="t" id="ct" placeholder="Nachricht… (Wuff erlaubt)" style="flex:1"><button class="btn sm" id="cs">Senden</button><button class="btn sm alt" id="cw">🐶 Wuff!</button></div></section>
  ${topList.length ? `<section class="box"><h2>⭐ Unsere Top-Rezepte</h2><div class="grid">${topList.map(([k]) => card(byId[k])).join("")}</div></section>` : ""}
  ${Object.keys(wish).length ? `<section class="box"><h2>🗓️ Steht auf den Wochenplänen</h2><div class="row">${Object.entries(wish).sort((a, b) => b[1] - a[1]).filter(([k]) => byId[k]).map(([k, n]) => `<a class="chip" href="#/r/${k}">${esc(byId[k].n)}${n > 1 ? " ×" + n : ""}</a>`).join("")}</div></section>` : ""}
  <section class="box"><h2>📰 Was wurde gekocht?</h2><div class="feed">${feed.slice(0, 40).map((f) => { const r = byId[f.rid]; if (!r) return ""; return `<div class="it">${f.thumb ? `<img class="thumb" src="${esc(f.thumb)}" alt="">` : `<div class="av">${esc(f.m.av || "🐺")}</div>`}<div><b>${esc(f.m.name)}</b> hat <a href="#/r/${r.id}"><b>${esc(r.n)}</b></a> gekocht <span class="mute">${fmtDate(f.date)}</span><div>${stars(f.stars || 0)}</div><div>${esc(f.note || "")}</div></div></div>`; }).join("") || "<p class='mute'>Noch nichts – wer kocht zuerst?</p>"}</div></section>`;
};
routes.after_friends = () => {
  const mk = $("#mk"); if (mk) { mk.onclick = () => { localStorage.setItem("cm.name", $("#fn").value.trim().slice(0, 24) || "Koch"); FR.join(FR.newCode()); render(); setTimeout(inviteDialog, 600); }; $("#jn").onclick = () => { const c = $("#jc").value.trim(); if (!/^WULF-[A-Z0-9]{5}$/i.test(c)) return toast("Code sieht so aus: WULF-ABCDE"); FR.join(c); render(); }; return; }
  $("#inv").onclick = inviteDialog; $("#qr").onclick = qrDialog;
  $("#lv").onclick = () => { if (confirm("Küche verlassen? Deine Einträge bleiben bei dir.")) { FR.leave(); render(); } };
  const send = () => { const v = $("#ct").value.trim(); if (!v) return; FR.sendChat(v.slice(0, 300)); $("#ct").value = ""; };
  $("#cs").onclick = send; $("#ct").onkeydown = (e) => e.key === "Enter" && send();
  $("#cw").onclick = () => { FR.sendChat("🐶 WUFF WUFF!", { bark: 1 }); SND.bark(2); };
  const jl = $("#joinlive"); if (jl) jl.onclick = () => cookMode(byId[FR.live.rid], true);
  const pn = $("#propnew"); if (pn) pn.onclick = () => pickRecipeDialog("🗳️ Was schlägst du vor?", (rid) => proposeDialog(byId[rid]));
  $$("[data-vote]").forEach((b) => (b.onclick = () => toggleVote(b.dataset.vote)));
  const dg = $("#duelgo"); if (dg) dg.onclick = (e) => { e.preventDefault(); if (duel()) { $("#duelbox").scrollIntoView({ behavior: "smooth" }); return; } pickRecipeDialog("📸 Welches Gericht im Duell?", startDuel); };
  const du = $("#duelup"); if (du) du.onchange = (e) => e.target.files[0] && duelUpload(e.target.files[0]);
  $$("[data-dv]").forEach((b) => (b.onclick = () => duelVote(b.dataset.dv)));
  const de = $("#duelend"); if (de) de.onclick = () => { if (confirm("Duell beenden und Sieger küren?")) endDuel(); };
  const ch = $("#chat"); if (ch) ch.scrollTop = 1e6;
};
FR.on(() => { if ((location.hash || "").startsWith("#/friends") && !document.activeElement.matches("input,textarea") && !$(".modal") && !$(".cook")) render(); });
FR.onChat = (d) => { if (d.bark) SND.bark(2); else SND.pop(); if (!(location.hash || "").startsWith("#/friends")) toast(d.av + " " + d.name + ": " + d.txt.slice(0, 80), 3500); };
function inviteDialog() {
  const url = FR.inviteUrl(), txt = `🐺 Komm in meine Küche bei Wolfs CookingMaster! Wir teilen, was wir kochen. Code: ${FR.room()}`;
  modal(`<h2>📨 Freunde einladen</h2><p>Schick diesen Link. Wer ihn öffnet, ist sofort in deiner Küche <b>${esc(FR.room())}</b>.</p><input class="t" value="${esc(url)}" readonly onclick="this.select()">
  <div class="row" style="margin-top:10px"><button class="btn" id="ish">📤 Teilen…</button><a class="btn green" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt + " " + url)}">WhatsApp</a><a class="btn blue" href="sms:?&body=${encodeURIComponent(txt + " " + url)}">SMS</a><button class="btn alt" id="icp">📋 Kopieren</button><button class="btn alt" id="iqr">QR</button></div>`, (m) => {
    $("#ish", m).onclick = () => navigator.share ? navigator.share({ title: "Wolfs CookingMaster", text: txt, url }).catch(() => {}) : toast("Teilen geht hier nicht – kopier den Link");
    $("#icp", m).onclick = () => navigator.clipboard.writeText(url).then(() => toast("Link kopiert 🐾"));
    $("#iqr", m).onclick = () => { m.remove(); qrDialog(); };
  });
}
function qrDialog(link, label) {
  link = link || FR.inviteUrl(); label = label || FR.room();
  const show = () => { const q = qrcode(0, "M"); q.addData(link); q.make(); modal(`<h2>📱 QR-Code zum Scannen</h2><div style="text-align:center">${q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }).replace("<svg", '<svg style="width:min(80vw,320px);height:auto"')}<p><b>${esc(label)}</b></p></div>`); };
  if (window.qrcode) return show();
  const s = document.createElement("script"); s.src = "../skat/qrcode.js"; s.onload = show; s.onerror = () => toast("QR-Code konnte nicht laden"); document.head.appendChild(s);
}
routes.join = (arg) => { const [code, from] = String(arg || "").split("~"); if (/^WULF-[A-Z0-9]{5}$/i.test(code)) { const C = code.toUpperCase(); if (FR.room() !== C) FR.join(C); try { sessionStorage.setItem("cm.welcome", JSON.stringify({ code: C, from: (from || "").slice(0, 24) })); } catch (e) {} setTimeout(() => go("/"), 30); } else setTimeout(() => go("/"), 30); return ""; };
function welcomeBox() { let w = null; try { w = JSON.parse(sessionStorage.getItem("cm.welcome") || "null"); } catch (e) {} if (!w) return "";
  const named = localStorage.getItem("cm.name");
  return `<section class="box welcome" id="welcomebox" style="border:4px solid #ff7a1a;background:linear-gradient(135deg,#fff7ed,#fde68a)"><div style="display:flex;gap:12px;align-items:center"><div style="font-size:3rem">👋</div><div><h2 style="margin:0">Willkommen${w.from && w.from !== "Koch" ? " – " + esc(w.from) + " hat dich eingeladen" : ""}!</h2><p style="margin:4px 0 0">Du bist jetzt in der Familien-Küche <b>${esc(w.code)}</b>. Hier seht ihr, was jeder kocht, teilt Rezepte, Fotos und Ideen – und könnt zusammen live kochen. 🐺</p></div></div>
  ${named ? "" : `<label class="f">Wie heißt du? (sehen die anderen)</label><div class="row"><input class="t" id="wname" placeholder="z. B. Sabine" maxlength="24" style="flex:1;max-width:260px"><button class="btn pink" id="wsave">Los geht's!</button></div>`}
  <div class="menu-grid" style="margin-top:12px">${[["#/region/helga", "👵", "Helgas Rezepte"], ["#/friends", "👥", "Unsere Küche"], ["#/album", "📸", "Fotoalbum"], ["#/music", "🎶", "Koch-Musik"]].map(([h, e, t]) => `<a href="${h}"><span>${e}</span>${t}</a>`).join("")}</div>
  <div style="text-align:right"><button class="btn sm alt" id="wclose">Alles klar, danke! ✕</button></div></section>`; }

// ---------- share & downloads ----------
function recipeText(r) {
  const sc = (servings[r.id] || r.s) / r.s, sv = servings[r.id] || r.s, old = units;
  const t = [`${r.n}  (${r.en})`, `${RG[r.r].name} · ${timeStr(r.t)} · ${sv} Portionen · ${r.st.toFixed(1)}★`, "", r.d, "", "ZUTATEN", ...r.i.map((x) => `- ${qty(x[0], x[1], sc)} ${x[2]} (${x[3]})`), "", "ZUBEREITUNG", ...r.p.map((s, i) => `${i + 1}. ${convText(s).replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")}`), "", "San-Diego-Tipp: " + r.us, "", "Chef Wulf sagt: " + r.fun, "", "— Wolfs CookingMaster · " + location.href.split("#")[0] + "#/r/" + r.id];
  units = old; return t.join("\n");
}
function shareRecipe(r) {
  const en = window.LANG && LANG.on() && r.en, name = en ? r.en : r.n, url = location.href.split("#")[0] + "#/r/" + r.id, txt = en ? `🐺 ${r.en} (${r.n}) – from Wolfs CookingMaster` : `🐺 ${r.n} – ${r.d}`;
  if (navigator.share) navigator.share({ title: name, text: txt, url }).catch(() => {});
  else modal(`<h2>📤 ${esc(r.n)} teilen</h2><input class="t" value="${esc(url)}" readonly onclick="this.select()"><div class="row" style="margin-top:10px"><a class="btn green" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt + " " + url)}">WhatsApp</a><a class="btn blue" href="mailto:?subject=${encodeURIComponent(r.n)}&body=${encodeURIComponent(recipeText(r))}">E-Mail</a><button class="btn alt" onclick="navigator.clipboard.writeText('${url}')">📋 Link</button></div>`);
}
routes.share = () => routes.more();
routes.after_share = () => { history.replaceState(null, "", "#/more"); shareApp(true); };
// Share the app (or the page/recipe you're on) – header button 📤 and "Mehr" tile.
function shareApp(whole) {
  const h = location.hash || "", m = h.match(/^#\/r\/([^/?]+)/), r = !whole && m && byId[decodeURIComponent(m[1])];
  if (r) return shareRecipe(r);
  const base = location.href.split("#")[0], deep = !whole && h && h !== "#/" && !/^#\/(join|edit|new|more)/.test(h), url = deep ? base + h : base;
  const txt = window.LANG && LANG.on() ? `🐺 Wolfs CookingMaster: ${R.length} recipes from Baden, Swabia, Bavaria and around the world – with Chef Wulf, read-aloud, cook mode and a shopping helper. Free in the browser, on your phone too:` : `🐺 Wolfs CookingMaster: ${R.length} Rezepte aus Baden, Schwaben, Bayern und aller Welt – mit Chef Wulf, Vorlesen, Kochmodus und Einkaufshilfe. Kostenlos im Browser, auch aufs Handy:`;
  const all = txt + " " + url;
  modal(`<h2>📤 CookingMaster teilen</h2><p>Schick Chef Wulf an Familie und Freunde – einfach Link antippen, nichts installieren.</p><input class="t" value="${esc(url)}" readonly onclick="this.select()">
  ${deep ? `<label style="display:flex;gap:8px;align-items:center;margin-top:8px;font-weight:700"><input type="checkbox" id="shdeep" checked> Genau diese Seite teilen</label>` : ""}
  <div class="row" style="margin-top:10px">${navigator.share ? `<button class="btn" id="shnat">📤 Teilen…</button>` : ""}<a class="btn green" id="shwa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(all)}">WhatsApp</a><a class="btn blue" id="shsms" href="sms:?&body=${encodeURIComponent(all)}">SMS</a><a class="btn alt" id="shmail" href="mailto:?subject=${encodeURIComponent("Wolfs CookingMaster 🐺")}&body=${encodeURIComponent(all)}">✉️ E-Mail</a><button class="btn alt" id="shcp">📋 Kopieren</button><button class="btn alt" id="shqr">QR</button></div>`, (md) => {
    const cur = () => { const d = $("#shdeep", md); return d && !d.checked ? base : url; };
    const upd = () => { const u = cur(), a = txt + " " + u; $("input.t", md).value = u; $("#shwa", md).href = "https://wa.me/?text=" + encodeURIComponent(a); $("#shsms", md).href = "sms:?&body=" + encodeURIComponent(a); $("#shmail", md).href = "mailto:?subject=" + encodeURIComponent("Wolfs CookingMaster 🐺") + "&body=" + encodeURIComponent(a); };
    const d = $("#shdeep", md); if (d) d.onchange = upd;
    const n = $("#shnat", md); if (n) n.onclick = () => navigator.share({ title: "Wolfs CookingMaster", text: txt, url: cur() }).then(() => md.remove()).catch(() => {});
    $("#shcp", md).onclick = () => { const u = cur(); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => toast("Link kopiert 🐾")).catch(() => { $("input.t", md).select(); toast("Link markiert – jetzt kopieren"); }); };
    $("#shqr", md).onclick = () => { const u = cur(); md.remove(); qrDialog(u, "Wolfs CookingMaster 🐺"); };
  });
}
function printHTML(title, body) {
  const w = window.open("", "_blank"); if (!w) return toast("Pop-up blockiert – bitte erlauben");
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font-family:Georgia,serif;max-width:760px;margin:20px auto;padding:0 16px;color:#222}h1{font-family:Arial Black,sans-serif;color:#d9480f;margin-bottom:0}h2{font-family:Arial,sans-serif;border-bottom:3px solid #ffb703;padding-bottom:4px}.r{page-break-after:always;margin-bottom:30px}.pic{width:220px;float:right;margin:0 0 10px 14px}.pic svg{width:100%;height:auto;border-radius:12px}li{margin:4px 0}.tip{background:#f1f5ff;padding:8px 12px;border-radius:8px}small{color:#666}@media print{.np{display:none}}</style></head><body><div class="np" style="text-align:right"><button onclick="print()" style="font-size:18px;padding:8px 16px">🖨️ Drucken / als PDF speichern</button></div>${body}</body></html>`);
  w.document.close(); setTimeout(() => { try { w.focus(); w.print(); } catch (e) {} }, 600);
}
function recipeHTML(r, sc = 1) {
  return `<div class="r"><div class="pic">${art(r)}</div><h1>${esc(r.n)}</h1><small>${esc(r.en)} · ${RG[r.r].name} · ${timeStr(r.t)} · ${Math.round(r.s * sc)} Portionen · ${r.st.toFixed(1)}★</small><p><i>${esc(r.d)}</i></p><h2>Zutaten</h2><ul>${r.i.map((x) => `<li><b>${qty(x[0], x[1], sc)}</b> ${esc(x[2])} <small>(${esc(x[3])})</small></li>`).join("")}</ul><h2>Zubereitung</h2><ol>${r.p.map((s) => `<li>${convText(s)}</li>`).join("")}</ol><p class="tip">🇺🇸 <b>San-Diego-Tipp:</b> ${esc(r.us)}</p><p>🐺 <i>${esc(r.fun)}</i></p></div>`;
}
function icsFor(r, date) { const d = date.replace(/-/g, ""); return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wolfs CookingMaster//DE", "BEGIN:VEVENT", "UID:" + r.id + "-" + d + "@cookmaster", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z", "DTSTART;VALUE=DATE:" + d, "SUMMARY:🐺 Kochen: " + r.n, "DESCRIPTION:" + recipeText(r).replace(/\n/g, "\\n").slice(0, 1800), "END:VEVENT", "END:VCALENDAR"].join("\r\n"); }
function dlDialog(r) {
  modal(`<h2>⬇️ ${esc(r.n)} herunterladen</h2><p class="mute">In ${units === "metric" ? "Gramm/ml/°C" : "cups/oz/°F"} und ${servings[r.id] || r.s} Portionen (oben umstellbar).</p><div class="menu-grid">
  <a href="#" data-d="pdf"><span>🖨️</span>Drucken / PDF</a><a href="#" data-d="txt"><span>📄</span>Textdatei</a><a href="#" data-d="ics"><span>📅</span>Kalender-Termin</a><a href="#" data-d="copy"><span>📋</span>Kopieren</a></div>`, (m) => {
    m.addEventListener("click", (e) => { const a = e.target.closest("[data-d]"); if (!a) return; e.preventDefault(); const k = a.dataset.d;
      if (k === "pdf") printHTML(r.n, recipeHTML(r, (servings[r.id] || r.s) / r.s));
      if (k === "txt") download(r.id + ".txt", recipeText(r));
      if (k === "ics") { const d = prompt("Wann kochst du? (JJJJ-MM-TT)", today()); if (d) download(r.id + ".ics", icsFor(r, d), "text/calendar"); }
      if (k === "copy") navigator.clipboard.writeText(recipeText(r)).then(() => toast("Rezept kopiert 🐾")); });
  });
}
routes.downloads = () => `<div class="hero" style="background:linear-gradient(135deg,#bae6fd,#a5b4fc)"><div class="content"><h1>📚 Downloads</h1><p>Das ganze Kochbuch oder einzelne Regionen zum Drucken, als PDF oder Datei – in ${units === "metric" ? "Gramm/°C" : "cups/°F"}.</p></div>${WULF("wulf-big")}</div>
  <div class="menu-grid">${[["all", "📕", "Ganzes Kochbuch (" + R.length + ")"], ...Object.entries(RG).map(([k, g]) => [k, ico(k), g.name])].map(([k, e, t]) => `<a href="#" data-book="${k}"><span>${e}</span>${t}</a>`).join("")}<a href="#" data-book="fav"><span>❤️</span>Meine Favoriten</a><a href="#" data-book="html"><span>💾</span>Kochbuch als Datei (offline)</a><a href="#/plan"><span>🛒</span>Einkaufsliste</a></div>`;
routes.after_downloads = () => $$("[data-book]").forEach((a) => (a.onclick = (e) => {
  e.preventDefault(); const k = a.dataset.book;
  const list = k === "all" || k === "html" ? R : k === "fav" ? R.filter((r) => favs.has(r.id)) : R.filter((r) => r.r === k);
  if (!list.length) return toast("Noch keine Favoriten ❤️");
  const body = `<h1 style="font-size:42px;text-align:center">🐺 Wolfs CookingMaster</h1><p style="text-align:center">${list.length} Rezepte · ${today()}</p><div class="r"><h2>Inhalt</h2><ol>${list.map((r) => `<li>${esc(r.n)} <small>(${RG[r.r].name})</small></li>`).join("")}</ol></div>` + list.map((r) => recipeHTML(r)).join("");
  if (k === "html") download("Wolfs-CookingMaster-Kochbuch.html", `<!doctype html><html><head><meta charset="utf-8"><title>Wolfs CookingMaster</title><style>body{font-family:Georgia,serif;max-width:760px;margin:20px auto;padding:0 16px}h1{color:#d9480f}.pic{width:200px;float:right}.pic svg{width:100%}.r{clear:both;page-break-after:always}</style></head><body>${body}</body></html>`, "text/html");
  else printHTML("Wolfs CookingMaster", body);
}));

// ---------- planner & shopping ----------
const DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
function planDialog(r) { modal(`<h2>🗓️ ${esc(r.n)} einplanen</h2><div class="menu-grid">${DAYS.map((d) => `<a href="#" data-day="${d}"><span>${plan[d] ? "📌" : "➕"}</span>${d}${plan[d] && byId[plan[d]] ? `<div class="mute" style="font-size:.7rem">${esc(byId[plan[d]].n)}</div>` : ""}</a>`).join("")}</div>`, (m) => m.addEventListener("click", (e) => { const a = e.target.closest("[data-day]"); if (!a) return; e.preventDefault(); plan[a.dataset.day] = r.id; saveAll(); m.remove(); toast("📌 " + a.dataset.day + ": " + r.n); SND.pop(); })); }
function shopItems() {
  const map = new Map();
  const add = (n, q, u, en, from) => { const key = n.toLowerCase() + "|" + u; const o = map.get(key) || { n, q: 0, u, en, from: new Set() }; o.q += q; o.from.add(from); map.set(key, o); };
  DAYS.forEach((d) => { const r = byId[plan[d]]; if (r) r.i.forEach((x) => add(x[2], x[0], x[1], x[3], r.n)); });
  shopPick.forEach((p) => { const r = byId[p.id]; if (r) r.i.forEach((x) => add(x[2], (+x[0] || 0) * (p.s / r.s), x[1], x[3], r.n)); });
  extraShop.forEach((x) => add(x.n, x.q, x.u, x.en, x.from || ""));
  // Im Laden gibt's keine ¾ Zwiebel: Stückzahlen aufrunden.
  const COUNT = ["Stk", "Zehe", "Bund", "Dose", "Pck", "Flasche", "Rolle", "Becher", "Beutel", "Glas"];
  return [...map.values()].map((o) => (COUNT.includes(o.u) && o.q > 0 ? { ...o, q: Math.ceil(o.q - 0.05) } : o));
}
// Rezept auf die Einkaufsliste (oder Portionen ändern, wenn's schon drauf ist).
function pickRecipe(id, s) { const r = byId[id]; if (!r) return; const p = shopPick.find((x) => x.id === id); if (p) p.s = s; else shopPick.push({ id, s }); saveAll(); }
const pickRows = () => shopPick.filter((p) => byId[p.id]).map((p) => { const r = byId[p.id]; return `<div class="day pk"><span>${ico(r.r)}</span><a href="#/r/${r.id}" style="flex:1"><b>${esc(r.n)}</b></a><div class="serv"><button data-ps="${r.id}" data-d="-1">−</button><b>${p.s} Port.</b><button data-ps="${r.id}" data-d="1">+</button></div><button class="tbtn" data-prm="${r.id}" title="Entfernen">✕</button></div>`; }).join("");
function pickResults(q) {
  q = q.trim().toLowerCase(); if (!q) return "";
  const hit = R.filter((r) => r.r !== "dog").filter((r) => (r.n + " " + (r.en || "")).toLowerCase().includes(q)).slice(0, 10);
  return hit.length ? hit.map((r) => `<button class="chip${shopPick.some((p) => p.id === r.id) ? " on" : ""}" data-padd="${r.id}">${ico(r.r)} ${esc(r.n)}</button>`).join("") : `<span class="mute">Nix gefunden 🐾</span>`;
}
// Einkaufshilfe: Liste nach Gängen sortiert, mit Tipp, wo man's in der gewählten Stadt kriegt.
const shopKey = (x) => x.n.toLowerCase() + "|" + x.u;
function shopGroups(items) {
  const g = {}; items.forEach((x) => { const k = window.aisleOf(x); (g[k] = g[k] || []).push(x); });
  return window.AISLE_ORDER.filter((k) => g[k]).map((k) => ({ a: window.aisleInfo(k), items: g[k].sort((p, q) => p.n.localeCompare(q.n, "de")) }));
}
// Text außerhalb der Seite (Teilen, Datei, Druck) in der gewählten Sprache.
const say3 = (s) => window.LANG && LANG.on() ? LANG.tx(s) : window.DIALECT && DIALECT.on() ? DIALECT.tx(s) : s;
const shopName = (x) => window.LANG && LANG.on() && x.en ? x.en : say3(x.n);
const shopText = () => shopGroups(shopItems()).map(({ a, items }) => `${a.e} ${say3(a.t)}\n` + items.map((x) => `☐ ${say3(qty(x.q, x.u))} ${shopName(x)}`).join("\n")).join("\n\n");
routes.plan = () => {
  const items = shopItems(), C = window.SHOP_CITIES, city = C[shopCity] || C.sd, open = items.filter((x) => !shopGot.has(shopKey(x))).length;
  return `<div class="hero" style="background:linear-gradient(135deg,#fde68a,#fca5a5)"><div class="content"><h1>🗓️ Wochenplan & Einkaufshilfe</h1><p>Plane die Woche, ich baue die Einkaufsliste – sortiert nach Gängen im Laden, mit Tipp, wo du's kriegst. 🍺</p></div>${WULF("wulf-big")}</div>
  <section class="box plan"><div class="sec-title" style="margin-top:0"><h2>Diese Woche</h2><button class="btn sm alt" id="rnd">🎲 Wulf plant für mich</button></div>${DAYS.map((d) => { const r = byId[plan[d]]; return `<div class="day"><b>${d}</b>${r ? `<a href="#/r/${r.id}" style="flex:1"><b>${esc(r.n)}</b> <span class="mute">${ico(r.r)} ${timeStr(r.t)}</span></a><button class="tbtn" data-rm="${d}">✕</button>` : `<select class="t" data-pick="${d}" style="flex:1"><option value="">– Rezept wählen –</option>${Object.entries(RG).map(([k, g]) => `<optgroup label="${g.name}">${R.filter((x) => x.r === k).map((x) => `<option value="${x.id}">${esc(x.n)}</option>`).join("")}</optgroup>`).join("")}</select>`}</div>`; }).join("")}</section>
  <section class="box"><h2 style="margin-top:0">🧺 Rezepte für die Einkaufsliste</h2><p class="mute">Such dir Rezepte aus und stell die Portionen ein – ich zähle alle Zutaten zusammen.</p>
  <input class="t" id="pks" placeholder="Rezept suchen, z. B. Spätzle" autocomplete="off" style="width:100%"><div class="row" id="pkres" style="margin-top:6px"></div>
  <div id="pkrows" style="margin-top:6px">${pickRows()}</div></section>
  <section class="box"><div class="sec-title" style="margin-top:0"><h2>🛒 Einkaufsliste ${items.length ? `<span class="pill" id="shopen">${open} von ${items.length} offen</span>` : ""}</h2><div class="row"><button class="btn sm alt" id="shdl" title="Herunterladen">⬇️</button><button class="btn sm alt" id="shpr" title="Drucken">🖨️</button><button class="btn sm alt" id="shsh" title="Teilen">📤</button><button class="btn sm alt" id="shclr">🧹 Leeren</button></div></div>
  <div class="row" style="margin:0 0 8px;gap:6px"><b style="align-self:center">📍 Ich kaufe ein in:</b>${Object.entries(C).map(([k, c]) => `<button class="chip${k === shopCity ? " on" : ""}" data-city="${k}">${c.n}</button>`).join("")}</div>
  ${items.length ? shopGroups(items).map(({ a, items: L }) => `<div class="aisle"><h3>${a.e} ${esc(a.t)} <span class="mute">(${L.length})</span></h3>${a.k !== "home" && city.where[a.k] ? `<div class="where">📍 ${esc(city.where[a.k])}</div>` : ""}<ul class="list shop">${L.map((x) => { const k = shopKey(x); return `<li class="${shopGot.has(k) ? "got" : ""}" data-sk="${esc(k)}"><span class="ck">${shopGot.has(k) ? "✓" : ""}</span><b class="q">${qty(x.q, x.u)}</b><span style="flex:1">${esc(x.n)} <span class="mute">${esc(x.en)}</span>${[...x.from].filter(Boolean).length ? `<small class="from">${[...x.from].filter(Boolean).map((f) => `<span>${esc(f)}</span>`).join(" · ")}</small>` : ""}</span></li>`; }).join("")}</ul></div>`).join("") : `<p class="mute">Leer. Plane Rezepte oder tippe im Rezept auf „🛒 Auf die Einkaufsliste“.</p>`}
  <div class="row" style="margin-top:8px"><input class="t" id="addi" placeholder="Eigenes hinzufügen, z. B. Kaffee" style="flex:1"><button class="btn sm" id="addb">+</button></div>
  <p class="mute">💡 Mehr Läden, Märkte und Tipps: <a href="${city.guide}">Einkaufsführer ${city.n}</a></p></section>`;
};
const rerender = () => { const y = window.scrollY; render(); window.scrollTo(0, y); };
routes.after_plan = () => {
  const pks = $("#pks"), pkres = $("#pkres");
  pks.oninput = () => { pkres.innerHTML = pickResults(pks.value); };
  pkres.onclick = (e) => { const b = e.target.closest("[data-padd]"); if (!b) return; const id = b.dataset.padd, r = byId[id], had = shopPick.findIndex((p) => p.id === id); if (had >= 0) shopPick.splice(had, 1); else pickRecipe(id, r.s); saveAll(); SND.pop(); const q = pks.value; rerender(); const n = $("#pks"); if (n) { n.value = q; $("#pkres").innerHTML = pickResults(q); } };
  $$("[data-ps]").forEach((b) => (b.onclick = () => { const p = shopPick.find((x) => x.id === b.dataset.ps); if (p) { p.s = Math.max(1, p.s + +b.dataset.d); saveAll(); rerender(); } }));
  $$("[data-prm]").forEach((b) => (b.onclick = () => { shopPick = shopPick.filter((x) => x.id !== b.dataset.prm); saveAll(); rerender(); }));
  $$("[data-pick]").forEach((s) => (s.onchange = () => { if (s.value) { plan[s.dataset.pick] = s.value; saveAll(); render(); } }));
  $$("[data-rm]").forEach((b) => (b.onclick = () => { delete plan[b.dataset.rm]; saveAll(); render(); }));
  $$("[data-sk]").forEach((li) => (li.onclick = () => { const k = li.dataset.sk; shopGot.has(k) ? shopGot.delete(k) : shopGot.add(k); saveAll(); li.classList.toggle("got"); li.querySelector(".ck").textContent = shopGot.has(k) ? "✓" : ""; SND.pop(); const L = shopItems(), pill = $("#shopen"); if (pill) pill.textContent = L.filter((x) => !shopGot.has(shopKey(x))).length + " von " + L.length + " offen"; }));
  $$("[data-city]").forEach((b) => (b.onclick = () => { shopCity = b.dataset.city; ss("shopCity", shopCity); SND.pop(); render(); }));
  $("#rnd").onclick = () => { const pool = R.filter((r) => !"sm dog".includes(r.r)); DAYS.forEach((d) => { if (!plan[d]) plan[d] = pool[Math.floor(Math.random() * pool.length)].id; }); saveAll(); SND.bark(1); render(); };
  const txt = () => say3("🛒 Einkaufsliste") + " – Wolfs CookingMaster\n\n" + shopText();
  $("#shdl").onclick = () => download("einkaufsliste.txt", txt());
  $("#shpr").onclick = () => { const W = (window.SHOP_CITIES[shopCity] || window.SHOP_CITIES.sd).where; printHTML(say3("Einkaufsliste"), `<h1>${esc(say3("🛒 Einkaufsliste"))}</h1>${shopGroups(shopItems()).map(({ a, items }) => `<h2>${a.e} ${esc(say3(a.t))}</h2>${a.k !== "home" && W[a.k] ? `<p><i>📍 ${esc(W[a.k])}</i></p>` : ""}<ul style="font-size:20px;list-style:none">${items.map((x) => `<li>☐ <b>${say3(qty(x.q, x.u))}</b> ${esc(shopName(x))}</li>`).join("")}</ul>`).join("")}`); };
  $("#shsh").onclick = () => navigator.share ? navigator.share({ title: say3("Einkaufsliste"), text: txt() }).catch(() => {}) : navigator.clipboard.writeText(txt()).then(() => toast("Kopiert 🐾"));
  $("#shclr").onclick = () => { if (confirm("Plan und Liste leeren?")) { plan = {}; extraShop = []; shopPick = []; shopGot = new Set(); saveAll(); render(); } };
  $("#addb").onclick = () => { const v = $("#addi").value.trim(); if (v) { extraShop.push({ n: v, q: 1, u: "Stk", en: "", from: "" }); saveAll(); render(); } };
};

// ---------- fridge check ----------
const FRIDGE = ["Kartoffeln", "Eier", "Mehl", "Milch", "Butter", "Sahne", "Speck", "Zwiebel", "Knoblauch", "Käse", "Quark", "Schmand", "Sauerkraut", "Kohl", "Hähnchen", "Hack", "Rind", "Schwein", "Wurst", "Fisch", "Garnelen", "Äpfel", "Kirschen", "Zwetschgen", "Tomaten", "Paprika", "Zucchini", "Spinat", "Pilze", "Champignons", "Linsen", "Reis", "Tortillas", "Avocado", "Limette", "Zitrone", "Brötchen", "Brot", "Bier", "Wein", "Banane", "Beeren", "Joghurt", "Hefe", "Zucker", "Schokolade"];
let fridge = new Set(ls("fridge", []));
const BASIC = /salz|pfeffer|wasser|öl|zucker|muskat|lorbeer|prise|essig|senf|paprika|kümmel|majoran|zimt|petersilie|schnittlauch/i;
routes.fridge = () => `<div class="hero" style="background:linear-gradient(135deg,#bfdbfe,#99f6e4)"><div class="content"><h1>🧊 Kühlschrank-Check</h1><p>Tipp an, was du da hast – Chef Wulf schnüffelt die passenden Rezepte raus. Salz, Öl & Gewürze setze ich voraus.</p></div>${WULF("wulf-big")}</div>
  <section class="box"><div class="row">${FRIDGE.map((f) => `<button class="chip${fridge.has(f) ? " on" : ""}" data-f="${f}">${f}</button>`).join("")}</div><div class="row" style="margin-top:8px"><button class="btn sm alt" id="fclr">Alles abwählen</button></div></section><div class="grid" id="fres"></div>`;
routes.after_fridge = () => {
  const draw = () => {
    const have = [...fridge].map((x) => x.toLowerCase());
    const scored = R.map((r) => { const need = r.i.filter((x) => !BASIC.test(x[2])); const got = need.filter((x) => have.some((h) => x[2].toLowerCase().includes(h.replace(/n$/, "")) || x[2].toLowerCase().includes(h))); return { r, s: need.length ? got.length / need.length : 0, miss: need.length - got.length }; }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.miss - b.miss).slice(0, 18);
    $("#fres").innerHTML = have.length ? scored.map((x) => card(x.r).replace('<span class="meta">', `<span class="meta"><span style="color:#16a34a">✓ ${Math.round(x.s * 100)}% da · fehlt ${x.miss}</span>`)).join("") || `<div class="empty">${WULF()}<p>Hmm, damit wird's schwer. Noch was im Kühlschrank?</p></div>` : `<div class="empty">${WULF()}<p>Tipp oben an, was du hast!</p></div>`;
  };
  $$("[data-f]").forEach((b) => (b.onclick = () => { const f = b.dataset.f; fridge.has(f) ? fridge.delete(f) : fridge.add(f); ss("fridge", [...fridge]); b.classList.toggle("on"); SND.pop(); draw(); }));
  $("#fclr").onclick = () => { fridge = new Set(); ss("fridge", []); render(); };
  draw();
};

// ---------- party ----------
const PARTIES = { okto: { n: "🍺 Oktoberfest", ids: ["obazda", "laugenbrezel", "weisswurst", "schweinshaxe", "wiesnhendl", "apfelstrudel"] }, taco: { n: "🌮 Taco Night", ids: ["guacamole", "tacos-pastor", "carne-asada", "fish-tacos", "churros", "horchata"] }, tapas: { n: "🥘 Tapas-Abend", ids: ["pan-tomate", "gambas", "patatas-bravas", "croquetas", "albondigas", "crema-catalana"] }, schwaben: { n: "🍝 Schwabenfest", ids: ["flaedlesuppe", "maultaschen", "kaesespaetzle", "kartoffelsalat-schwaebisch", "ofenschlupfer"] }, baden: { n: "🍷 Badischer Weinabend", ids: ["flammkuchen", "zwiebelkuchen", "wurstsalat", "schaeufele", "schwarzwaelder"] }, bistro: { n: "🥖 Pariser Bistro", ids: ["soupe-oignon", "quiche", "coq-au-vin", "creme-brulee"] } };
let party = ls("party", { key: "okto", guests: 8 });
routes.party = () => {
  const P = PARTIES[party.key], list = P.ids.map((i) => byId[i]).filter(Boolean);
  const tot = list.reduce((a, r) => a + r.t, 0);
  return `<div class="hero" style="background:linear-gradient(135deg,#fbcfe8,#fde68a)"><div class="content"><h1>🎉 Party-Planer</h1><p>Wähle ein Thema und die Gästezahl – ich rechne alle Mengen um und baue die Einkaufsliste.</p></div>${WULF("wulf-big")}</div>
  <section class="box"><div class="row">${Object.entries(PARTIES).map(([k, p]) => `<button class="chip${k === party.key ? " on" : ""}" data-pk="${k}">${p.n}</button>`).join("")}</div>
  <div class="row" style="margin-top:12px"><b>👥 Gäste:</b><div class="serv"><button data-g="-1">−</button><b>${party.guests}</b><button data-g="1">+</button></div><span class="mute">≈ ${timeStr(tot)} Kochzeit gesamt – plane 1 Tag vorher Teige & Salate!</span></div></section>
  <div class="grid">${list.map(card).join("")}</div>
  <section class="box"><div class="sec-title" style="margin-top:0"><h2>🛒 Party-Einkauf für ${party.guests}</h2><div class="row"><button class="btn sm" id="p2shop">Auf meine Liste</button><button class="btn sm alt" id="ppr">🖨️ Drucken</button></div></div>
  <ul class="list">${partyItems().map((x) => `<li><b style="color:var(--pri)">${qty(x.q, x.u)}</b> ${esc(x.n)} <span class="mute">${esc(x.en)}</span></li>`).join("")}</ul>
  <h3>⏰ Ablauf</h3><ol><li>2 Tage vorher: Einkaufen (Fleisch beim Metzger vorbestellen).</li><li>1 Tag vorher: Teige, Salate, Desserts, Marinaden.</li><li>Party-Tag: Braten & Hauptgerichte in den Ofen, Musik an (🎵 oben), Wulf bellt bei jedem Timer.</li></ol></section>`;
};
function partyItems() { const P = PARTIES[party.key], map = new Map(); P.ids.map((i) => byId[i]).filter(Boolean).forEach((r) => { const sc = party.guests / r.s / Math.max(1, P.ids.length / 2.5); r.i.forEach((x) => { const k = x[2].toLowerCase() + "|" + x[1]; const o = map.get(k) || { n: x[2], q: 0, u: x[1], en: x[3] }; o.q += x[0] * sc; map.set(k, o); }); }); return [...map.values()]; }
routes.after_party = () => {
  $$("[data-pk]").forEach((b) => (b.onclick = () => { party.key = b.dataset.pk; ss("party", party); SND.pop(); render(); }));
  $$("[data-g]").forEach((b) => (b.onclick = () => { party.guests = Math.max(2, party.guests + +b.dataset.g); ss("party", party); render(); }));
  $("#p2shop").onclick = () => { partyItems().forEach((x) => extraShop.push({ ...x, from: PARTIES[party.key].n })); saveAll(); toast("🛒 Auf der Einkaufsliste!"); };
  $("#ppr").onclick = () => printHTML("Party-Einkauf", `<h1>${PARTIES[party.key].n} für ${party.guests}</h1><ul>${partyItems().map((x) => `<li>☐ <b>${qty(x.q, x.u)}</b> ${esc(x.n)}</li>`).join("")}</ul>` + PARTIES[party.key].ids.map((i) => byId[i]).filter(Boolean).map((r) => recipeHTML(r, party.guests / r.s / Math.max(1, PARTIES[party.key].ids.length / 2.5))).join(""));
};

// ---------- learn ----------
routes.learn = () => `<div class="hero" style="background:linear-gradient(135deg,#ddd6fe,#a5f3fc)"><div class="content"><h1>🎓 Wulfs Kochschule</h1><p>Techniken, Spickzettel und Quiz. Jede Lektion endet mit einer Frage – richtig = Wuff!</p><div class="row"><a class="btn pink" href="#/quiz">🎮 Regionen-Quiz spielen</a><a class="btn purple" href="#/bigquiz">🧠 Familien-Quiz</a><a class="btn alt" href="#/help">❓ Hilfe</a></div></div>${WULF("wulf-big")}</div>
  <div class="cols">${window.LESSONS.map((l) => `<div class="tile qz" data-lid="${l.id}"><div class="e">${l.icon}</div><h3>${esc(l.t)}</h3><span class="pill">${l.lvl}</span><ol>${l.body.map((b) => `<li>${convText(b)}</li>`).join("")}</ol><div class="row"><button class="tbtn" data-lsay="${l.id}">🔊 vorlesen</button></div><p><b>🧠 ${esc(l.quiz.q)}</b></p>${l.quiz.a.map((a, i) => `<button class="ans" data-q="${l.id}" data-a="${i}">${esc(a)}</button>`).join("")}</div>`).join("")}</div>
  <section class="box"><h2>📖 Küchen-Wörterbuch Deutsch → US</h2><ul class="list">${window.GLOSSARY.map(([d, e]) => `<li><b>${esc(d)}</b> → ${esc(e)}</li>`).join("")}</ul></section>`;
routes.after_learn = () => {
  $$("[data-q]").forEach((b) => (b.onclick = () => { const l = window.LESSONS.find((x) => x.id === b.dataset.q), ok = +b.dataset.a === l.quiz.ok; b.classList.add(ok ? "right" : "wrong"); if (ok) { SND.bark(2); toast("Richtig! Wuff Wuff! 🦴"); const q = ls("quizOK", []); if (!q.includes(l.id)) { q.push(l.id); ss("quizOK", q); } } else { SND.pop(); toast("Fast! Lies nochmal nach 🐾"); } }));
  $$("[data-lsay]").forEach((b) => (b.onclick = () => { const l = window.LESSONS.find((x) => x.id === b.dataset.lsay); SND.say(l.t + ". " + l.body.map(stepSpeech).join(" ")); }));
};
let qz = { n: 0, ok: 0, cur: null };
routes.quiz = () => {
  const pool = R.filter((r) => "bsymxesfr".includes(r.r) && r.r.length);
  qz.cur = pool[Math.floor(Math.random() * pool.length)];
  const opts = ["b", "s", "y", "mx", "es", "fr"];
  return `<div class="hero" style="background:linear-gradient(135deg,#fef08a,#fda4af)"><div class="content"><h1>🎮 Woher kommt's?</h1><p>Punkte: <b>${qz.ok}</b> / ${qz.n} ${qz.n ? "· " + Math.round((qz.ok / qz.n) * 100) + "%" : ""} · Rekord: ${ls("quizBest", 0)}</p></div>${WULF("wulf-big")}</div>
  <section class="box" style="text-align:center"><div style="max-width:360px;margin:0 auto;border-radius:20px;overflow:hidden">${art({ ...qz.cur, r: "sm" })}</div><h2>${esc(qz.cur.n)}</h2><p class="mute">${esc(qz.cur.en)}</p><div class="row" style="justify-content:center">${opts.map((k) => `<button class="btn ${k === "y" ? "blue" : k === "s" ? "" : k === "b" ? "pink" : "alt"}" data-g="${k}">${RG[k].emoji} ${RG[k].name}</button>`).join("")}</div></section>`;
};
routes.after_quiz = () => $$("[data-g]").forEach((b) => (b.onclick = () => {
  qz.n++; const ok = b.dataset.g === qz.cur.r; if (ok) { qz.ok++; SND.bark(2); toast("Richtig! " + RG[qz.cur.r].motto); if (qz.ok > ls("quizBest", 0)) ss("quizBest", qz.ok); } else { SND.pop(); toast("Nope – " + RG[qz.cur.r].name + "! " + qz.cur.fun, 3500); }
  setTimeout(render, ok ? 700 : 1800);
}));

// ---------- info pages ----------
routes.history = () => `<div class="hero" style="background:linear-gradient(135deg,#fed7aa,#fecaca)"><div class="content"><h1>📜 Geschichte & Geschichten</h1><p>Warum gibt's Maultaschen? Wer hat den California Burrito erfunden? Chef Wulf erzählt.</p></div>${WULF("wulf-big")}</div>
  ${window.HISTORY.map((h) => `<section class="box"><div class="row"><span class="region pat-${h.r}" style="min-height:0;padding:6px 12px"><b style="font-size:1rem">${RG[h.r].emoji} ${RG[h.r].name}</b></span><button class="tbtn" data-hs="${h.r}">🔊 vorlesen</button></div><h2>${esc(h.t)}</h2><ul>${h.body.map((b) => `<li>${esc(b)}</li>`).join("")}</ul><a class="btn sm alt" href="#/region/${h.r}">Rezepte ansehen →</a></section>`).join("")}`;
routes.after_history = () => $$("[data-hs]").forEach((b) => (b.onclick = () => { const h = window.HISTORY.find((x) => x.r === b.dataset.hs); SND.say(h.t + ". " + h.body.join(" ")); }));
routes.health = () => `<div class="hero" style="background:linear-gradient(135deg,#bbf7d0,#fef9c3)"><div class="content"><h1>🌱 Bio & Gesund</h1><p>Deftig genießen und trotzdem fit bleiben – plus Bio-Labels in den USA verstehen.</p><div class="row"><a class="btn green" href="#/region/sm">🥤 Smoothies</a><a class="btn alt" href="#/shop">🏷️ Label-Check</a></div></div>${WULF("wulf-big")}</div>
  <div class="cols">${window.HEALTH.map((h) => `<div class="tile"><div class="e">${h.icon}</div><h3>${esc(h.t)}</h3><p>${esc(h.body)}</p></div>`).join("")}</div>
  <section class="box"><h2>🥕 Leichte Rezepte aus dem Kochbuch</h2><div class="grid">${R.filter((r) => isVeg(r) && !["cake", "cookie"].includes(r.a) && r.r !== "dog").slice(0, 12).map(card).join("")}</div></section>
  <p class="mute">Hinweis: Allgemeine Tipps, keine Ernährungsberatung. Bei Allergien und Krankheiten bitte Arzt fragen.</p>`;
const shopSwitch = (w) => `<div class="row" style="margin:0 0 6px">${[["#/shop", "🇺🇸 San Diego", !w], ["#/shop/tempe", "🌵 Tempe, AZ", w === "tempe"], ["#/shop/sinzheim", "🐸 Sinzheim", w === "sinzheim"], ["#/shop/family", "👨‍👩‍👧 Familien-Orte", w === "family"]].map(([h, n, on]) => `<a class="chip${on ? " on" : ""}" href="${h}">${n}</a>`).join("")}</div>`;
const mapLink = (q) => `<a class="mute" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(q)}">Karte öffnen ↗</a>`;
routes.shop = (w) => w === "family" ? familyPlacesPage() : shopBase(w).replace("<!--PLACES-->", placesBox(w === "sinzheim" ? "sinz" : w === "tempe" ? "tempe" : "sd"));
const shopBlocks = (L) => L.map((b) => `<section class="box"><h2>${b.icon} ${esc(b.t)}</h2><ul class="list">${b.items.map(([n, wo, d, q]) => `<li><b>${esc(n)}</b>${wo ? ` <span class="pill">📍 ${esc(wo)}</span>` : ""}<div>${esc(d)}</div>${q ? mapLink(q) : ""}</li>`).join("")}</ul></section>`).join("");
const tempePage = () => `<div class="hero pat-az"><div class="content"><h1>🌵 Einkaufen in Tempe, AZ</h1><p>Wo gibt's in der Wüste Bratwurst, gutes Brot und frische Chilis? Chef Wulfs Einkaufshilfe für Tempe und das East Valley.</p><div class="row"><a class="btn green" href="#/plan">🛒 Meine Einkaufsliste</a><a class="btn alt" href="#/region/az">🌵 Arizona-Rezepte</a></div></div>${WULF("wulf-big")}</div>${shopSwitch("tempe")}<!--PLACES-->
  ${shopBlocks(window.TEMPE_SHOP)}
  <section class="box"><h2>💡 Tipps für Tempe</h2><ul class="list">${window.TEMPE_TIPS.map(([e, t, d]) => `<li><b>${e} ${esc(t)}</b><div>${convText(d)}</div></li>`).join("")}</ul><p class="mute">Stand Dezember 2026 – Öffnungszeiten bitte vor dem Besuch prüfen (Karte öffnen).</p></section>`;
const shopBase = (w) => w === "tempe" ? tempePage() : w === "sinzheim" ? `<div class="hero pat-hb"><div class="content"><h1>🛒 Einkaufen in Sinzheim</h1><p>Markt, Hofladen, Weingut – frisch einkaufen rund um Halberstung, das Fröschedorf.</p></div><div class="wulf-big" style="width:min(34vw,140px);right:8px;bottom:6px">${window.FROG("", 1)}</div></div>${shopSwitch(w)}<!--PLACES-->
  ${shopBlocks(window.SINZ_SHOP)}
  <section class="box"><h2>💡 Tipps</h2><ul class="list">${window.SINZ_TIPS.map(([e, t, d]) => `<li><b>${e} ${esc(t)}</b><div>${esc(d)}</div></li>`).join("")}</ul><p class="mute">Stand Dezember 2026 – Zeiten bitte vor dem Besuch prüfen, z. B. auf <a href="https://www.sinzheim.de" target="_blank" rel="noopener">sinzheim.de</a>.</p></section>` : `<div class="hero" style="background:linear-gradient(135deg,#fde68a,#bae6fd)"><div class="content"><h1>🛒 San-Diego-Einkaufsführer</h1><p>Wo bekomme ich Weißwurst, Quark und gute Tortillas? Und was bedeuten die Labels?</p></div>${WULF("wulf-big")}</div>${shopSwitch(w)}<!--PLACES-->
  ${window.BUYING.map((b) => `<section class="box"><h2>${b.icon} ${esc(b.t)}</h2><ul class="list">${b.items.map(([n, w, d]) => `<li><b>${esc(n)}</b>${w ? ` <span class="pill">📍 ${esc(w)}</span>` : ""}<div>${esc(d)}</div><a class="mute" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(n + " San Diego")}">Karte öffnen ↗</a></li>`).join("")}</ul></section>`).join("")}
  <section class="box"><h2>🏷️ Label-Check: was steht drauf, was steckt drin?</h2>${window.LABELS.map(([n, d, k]) => `<div class="lab"><i class="${k}">${k === "good" ? "👍 gut" : k === "ok" ? "🤔 okay" : "👎 Trick"}</i><div><b>${esc(n)}</b><div>${esc(d)}</div></div></div>`).join("")}</section>
  <section class="box"><h2>🥩 Fleisch-Übersetzer Deutsch → US-Theke</h2><ul class="list"><li><b>Schweinshaxe</b> → pork shank / hock (Northgate: chamorro)</li><li><b>Schweineschulter mit Schwarte</b> → skin-on pork shoulder / picnic</li><li><b>Rinderbrust</b> → brisket (flat)</li><li><b>Tafelspitz</b> → top round cap / picanha (oft als tri-tip ersetzbar)</li><li><b>Rumpsteak</b> → New York strip</li><li><b>Rindergulasch</b> → chuck roast, gewürfelt</li><li><b>Kalbsbrät</b> → veal sausage meat (beim Metzger fragen)</li><li><b>Speck</b> → slab bacon / German speck</li></ul></section>`;
routes.save = () => `<div class="hero" style="background:linear-gradient(135deg,#bbf7d0,#a7f3d0)"><div class="content"><h1>💰 Spartipps</h1><p>Schwäbisch sparen in San Diego: lecker essen für wenig Dollar.</p><div class="row"><a class="btn green" href="#/plan">🗓️ Wochenplan</a><a class="btn alt" href="#/herbs">🌿 Kräuter selbst ziehen</a><a class="btn alt" href="#/preserve">🫙 Haltbar machen</a></div></div>${WULF("wulf-big")}</div>
  <div class="cols">${window.SAVE.map((h) => `<div class="tile"><div class="e">${h.icon}</div><h3>${esc(h.t)}</h3><p>${esc(h.body)}</p></div>`).join("")}</div>
  <section class="box"><h2>🪙 Günstige Klassiker (unter ca. 3 $ pro Portion)</h2><div class="grid">${["krautspaetzle", "linsen-spaetzle", "griesssuppe", "braegele", "kirschenmichel", "ofenschlupfer", "knoedelgroestl", "krautwickerl", "tortilla-espanola", "pozole", "reiberdatschi", "flaedlesuppe"].map((i) => byId[i]).filter(Boolean).map(card).join("")}</div></section>`;
routes.preserve = () => `<div class="hero" style="background:linear-gradient(135deg,#fde68a,#d9f99d)"><div class="content"><h1>🫙 Haltbar machen</h1><p>Einkochen, Fermentieren, Einfrieren, Dörren – wie Oma, aber sicher. Weniger wegwerfen, mehr Vorrat.</p><div class="row"><a class="btn alt sm" href="#/save">💰 Spartipps</a><a class="btn alt sm" href="#/season">🍓 Was ist gerade frisch?</a></div></div>${WULF("wulf-big")}</div>
  <div class="cols">${window.PRESERVE.map((h, n) => `<div class="tile"><div class="e">${h.icon}</div><h3>${esc(h.t)}</h3><ul>${h.items.map((b) => `<li>${convText(b)}</li>`).join("")}</ul><button class="tbtn" data-ps="${n}">🔊 vorlesen</button></div>`).join("")}</div>
  <section class="box"><h2>🧊 Rezepte, die sich toll einfrieren lassen</h2><div class="grid">${["maultaschen", "schupfnudeln", "semmelknoedel", "wildgulasch", "biergulasch", "pozole", "lebkuchen", "krautkrapfen"].map((i) => byId[i]).filter(Boolean).map(card).join("")}</div></section>
  <p class="mute">Sicherheitshinweis: Beim Einkochen immer geprüfte Rezepte und Zeiten verwenden (nchfp.uga.edu). Säurearme Lebensmittel nur im Druck-Einkocher.</p>`;
routes.after_preserve = () => $$("[data-ps]").forEach((b) => (b.onclick = () => { const h = window.PRESERVE[+b.dataset.ps]; SND.say(h.t + ". " + h.items.map(stepSpeech).join(" ")); }));
routes.herbs = () => `<div class="hero" style="background:linear-gradient(135deg,#d9f99d,#86efac)"><div class="content"><h1>🌿 Wulfs Kräutergarten</h1><p>Frische Kräuter vom Balkon – in San Diego wächst fast alles das ganze Jahr.</p></div>${WULF("wulf-big")}</div>
  <section class="box"><h2>🪴 So geht's los</h2><ul>${window.HERB_BASICS.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></section>
  <div class="cols">${window.HERBS.map((h) => `<div class="tile"><div class="e">${h.icon}</div><h3>${esc(h.t)}</h3><div class="row"><span class="pill">☀️ ${esc(h.sun)}</span><span class="pill">💧 ${esc(h.water)}</span></div><p>${esc(h.tip)}</p></div>`).join("")}</div>`;
let seasonM = 0;
routes.season = (w) => { const sz = w === "sinzheim", now = new Date().getMonth() + 1, m = seasonM || now, names = ["", "Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"]; const S = (sz ? window.SEASON_SINZ : window.SEASON)[m]; const kw = S.map((s) => s.split(" ")[0].replace(/[()&,]/g, "").toLowerCase().slice(0, 5)).filter((k) => k.length > 2); const match = R.filter((r) => r.i.some((x) => kw.some((k) => (x[2] + x[3]).toLowerCase().includes(k)))).slice(0, 12); const note = sz && window.SEASON_SINZ_NOTE[m];
  return `<div class="hero ${sz ? "pat-hb" : ""}" style="${sz ? "" : "background:linear-gradient(135deg,#fecdd3,#fde68a)"}"><div class="content"><h1>${sz ? "🍓 Saison in Sinzheim" : "🍓 Saison in San Diego"}</h1><p>${sz ? `Was ist im ${names[m]} frisch rund um Sinzheim, Bühl und die Rheinebene?` : `Was ist im ${names[m]} frisch auf den Farmers Markets?`}</p></div>${sz ? `<div class="wulf-big" style="width:min(34vw,140px);right:8px;bottom:6px">${window.FROG("", 1)}</div>` : WULF("wulf-big")}</div>
  <div class="row" style="margin:0 0 6px">${[["#/season", "🇺🇸 San Diego", !sz], ["#/season/sinzheim", "🐸 Sinzheim", sz]].map(([h, n, on]) => `<a class="chip${on ? " on" : ""}" href="${h}">${n}</a>`).join("")}</div>
  <div class="row" style="margin:0 0 6px;gap:6px">${names.slice(1).map((n, i) => `<button class="chip${i + 1 === m ? " on" : ""}" data-sm="${i + 1}">${n.slice(0, 3)}${i + 1 === now ? " •" : ""}</button>`).join("")}</div>
  <section class="box"><h2>${names[m]}${m === now ? " <span class=\"pill\">jetzt</span>" : ""}</h2><div class="row">${S.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>${note ? `<p style="margin-top:10px;font-weight:700">💡 ${esc(note)}</p>` : ""}${sz ? `<p class="mute">Frisch kaufen: Freitags auf dem Wochenmarkt am Rathaus oder im Hofladen – siehe <a href="#/shop/sinzheim">Einkaufen in Sinzheim</a>.</p>` : ""}</section>
  ${match.length ? `<section class="box"><h2>Passende Rezepte</h2><div class="grid">${match.map(card).join("")}</div></section>` : ""}
  <section class="box"><h2>📅 Das ganze Jahr</h2><ul class="list">${Object.entries(sz ? window.SEASON_SINZ : window.SEASON).map(([k, v]) => `<li><b>${names[k]}:</b> ${v.map(esc).join(", ")}</li>`).join("")}</ul></section>`; };
routes.after_season = () => $$("[data-sm]").forEach((b) => (b.onclick = () => { seasonM = +b.dataset.sm; SND.pop(); render(); }));
routes.news = () => `<div class="hero" style="background:linear-gradient(135deg,#e9d5ff,#bfdbfe)"><div class="content"><h1>📰 Food-News</h1><p>Frisch aus dem Hobby Hub: deutsche Küche & Food-Welt, stündlich aktualisiert.</p></div>${WULF("wulf-big")}</div><section class="box news" id="nw"><p class="mute">Lade News… 🐾</p></section>`;
routes.after_news = async () => {
  try { const NEWS = "https://raw.githubusercontent.com/WolfTronixSD/hobby-hub/news/news.json"; const d = await fetch(NEWS, { cache: "no-cache" }).then((r) => { if (!r.ok) throw 0; return r.json(); }).catch(async () => (await fetch("../news.json", { cache: "no-cache" })).json()); const items = [...(d.topics["cookmaster"] || []).map((x) => ({ ...x, de: 1 })), ...(d.topics.food || [])].slice(0, 40);
    $("#nw").innerHTML = items.length ? items.map((x) => `<a href="${esc(x.link)}" target="_blank" rel="noopener"><b>${x.de ? "🇩🇪 " : ""}${esc(x.title)}</b><br><small>${esc(x.source || "")} · ${x.date ? fmtDate(x.date.slice(0, 10)) : ""}</small>${x.summary ? `<div class="mute">${esc(x.summary)}</div>` : ""}</a>`).join("") : "<p class='mute'>Gerade keine News.</p>";
  } catch (e) { $("#nw").innerHTML = "<p class='mute'>News nicht erreichbar (offline?).</p>"; }
};
routes.help = () => `<div class="hero" style="background:linear-gradient(135deg,#fde68a,#e9d5ff)"><div class="content"><h1>❓ Hilfe</h1><p>Chef Wulf erklärt alles. Und wenn nicht: bellen hilft.</p></div>${WULF("wulf-big")}</div><section class="box"><ul class="list">${window.HELP.map(([q, a]) => `<li><b>${esc(q)}</b><div>${esc(a)}</div></li>`).join("")}</ul></section>`;
const MORE = [
  ["🍳 Kochen", [["#/xmas", "🎄", "Weihnachtsküche"], ["#/swipe", "💘", "Rezept-Swipe"], ["#/calc", "⚖️", "Küchen-Rechner"], ["#/new", "➕", "Eigenes Rezept"], ["#/roulette", "🎡", "Rezept-Roulette"], ["#/mystery", "🧺", "Mystery-Korb"], ["#/fridge", "🧊", "Kühlschrank-Check"], ["#/party", "🎉", "Party-Planer"], ["#/region/helga", "👵", "Helgas Leckereien"], ["#/region/az", "🌵", "Arizona"], ["#/region/sm", "🥤", "Smoothies"], ["#/region/dog", "🦴", "Hundeleckerli"]]],
  ["🛒 Einkaufen & Sparen", [["#/plan", "🗓️", "Wochenplan & Einkaufshilfe"], ["#/shop", "🇺🇸", "Einkaufen San Diego"], ["#/shop/tempe", "🌵", "Einkaufen Tempe"], ["#/shop/sinzheim", "🐸", "Einkaufen Sinzheim"], ["#/shop/family", "👨‍👩‍👧", "Familien-Orte"], ["#/save", "💰", "Spartipps"], ["#/season", "🍓", "Saisonkalender"], ["#/herbs", "🌿", "Kräutergarten"], ["#/preserve", "🫙", "Haltbar machen"], ["#/health", "🌱", "Bio & Gesund"]]],
  ["🐸 Familie & Heimat", [["#/halberstung", "🐸", "Halberstung"], ["#/album", "📸", "Fotoalbum"], ["#/bigquiz", "🧠", "Familien-Quiz"], ["#/links", "🔗", "Links & Videos"], ["#/tour", "🎬", "Vorführung"]]],
  ["🎶 Spaß & Wissen", [["#/learn", "🎓", "Kochschule"], ["#/music", "🎶", "Koch-Musik"], ["#/quiz", "🎮", "Regionen-Quiz"], ["#/history", "📜", "Geschichte"], ["#/news", "📰", "Food-News"], ["#/downloads", "📚", "Downloads & PDF"]]],
  ["❓ Hilfe", [["#/help", "❓", "Hilfe"], ["#/share", "📤", "App teilen"], ["#/about", "💬", "Feedback & Neues"], ["../", "🏠", "Zurück zum Hobby Hub"]]]
];
routes.more = () => `<div class="hero" style="background:linear-gradient(135deg,#fecaca,#fde68a)"><div class="content"><h1>✨ Mehr</h1><p>Alles, was Chef Wulf sonst noch kann – nach Themen sortiert.</p></div>${WULF("wulf-big")}</div>
  ${MORE.map(([t, L]) => `<h2 class="more-h">${t}</h2><div class="menu-grid">${L.map(([h, e, n]) => `<a href="${h}"><span>${e}</span>${n}</a>`).join("")}</div>`).join("")}${verLine()}`;

// ---------- own & friends' recipes ----------
let myRec = ls("myRec", []);
const CATS = ["helga", "b", "s", "y", "hb", "bk", "ds", "mx", "az", "es", "fr", "sm", "dog"];
const ARTS = [["roast", "🍖 Braten"], ["soup", "🍲 Suppe"], ["stew", "🥘 Eintopf/Soße"], ["noodle", "🍝 Spätzle/Nudeln"], ["dumpling", "🥟 Knödel/Maultaschen"], ["sausage", "🌭 Wurst"], ["cake", "🍰 Torte/Kuchen"], ["sheet", "🥧 Blechkuchen/Flammkuchen"], ["bread", "🥨 Brot/Brezel"], ["salad", "🥗 Salat"], ["fish", "🐟 Fisch"], ["pancake", "🥞 Pfannkuchen"], ["potato", "🥔 Kartoffeln"], ["veg", "🥦 Gemüse"], ["taco", "🌮 Taco"], ["rice", "🍚 Reis"], ["bake", "🧀 Auflauf"], ["drink", "🥤 Getränk"], ["cookie", "🍪 Plätzchen"]];
function injectRec(r, list) { byId[r.id] = r; if (list) { const k = R.findIndex((x) => x.id === r.id); if (k >= 0) R[k] = r; else R.push(r); } }
function dropRec(id) { delete byId[id]; const k = R.findIndex((x) => x.id === id); if (k >= 0) R.splice(k, 1); }
myRec.forEach((r) => injectRec(r, true));
const friendRecs = () => FR.list("rec").map(([, r]) => r).filter((r) => r && r.byUid !== FR.uid && r.n && Array.isArray(r.i) && Array.isArray(r.p));
FR.on(() => friendRecs().forEach((r) => { if (!byId[r.id] || !byId[r.id].mine) byId[r.id] = Object.assign({ st: 0, s: 4, t: 30, l: 1, a: "roast", en: "", d: "", us: "", fun: "" }, r, { friend: true }); }));

// ---------- family places (own shopping spots, shared in the kitchen) ----------
let myPlaces = ls("places", []);
const AREAS = { sd: "🇺🇸 San Diego", tempe: "🌵 Tempe / Phoenix", sinz: "🐸 Sinzheim / Baden-Baden", other: "🌍 Anderswo" };
const PLACE_TAGS = ["🥩 Metzger", "🥖 Bäcker", "🧺 Markt / Hofladen", "🛒 Supermarkt", "🍷 Wein / Bier", "🧀 Feinkost", "🌮 Restaurant", "🌿 Garten / Kräuter", "💡 Sonstiges"];
function allPlaces() { const m = {}; FR.list("place").forEach(([k, v]) => { if (v && v.id) m[v.id] = v; }); myPlaces.forEach((p) => (m[p.id] = Object.assign({}, p, { mine: true }))); return Object.values(m).sort((a, b) => b.ts - a.ts); }
const placeQ = (p) => p.n + " " + (p.wo || "") + (p.area === "sd" ? " San Diego" : p.area === "tempe" ? " Tempe AZ" : p.area === "sinz" ? " Sinzheim" : "");
const placeLi = (p) => `<li><b>${esc(p.n)}</b> <span class="pill">${esc(p.tag || "📍")}</span>${p.wo ? ` <span class="pill">📍 ${esc(p.wo)}</span>` : ""}${p.d ? `<div>${esc(p.d)}</div>` : ""}<div class="mute" style="font-size:.85rem">👤 ${esc(p.by || "?")}${p.mine ? " (du)" : ""}</div><div class="row" style="gap:6px;margin-top:4px">${mapLink(placeQ(p))}${p.mine ? `<button class="btn sm alt" data-pe="${p.id}">✏️</button><button class="btn sm alt" data-pd="${p.id}">🗑️</button>` : ""}</div></li>`;
function placesBox(area) { const L = allPlaces().filter((p) => p.area === area); return `<section class="box" style="border:3px dashed #f9a8d4"><h2>👨‍👩‍👧 Tipps von Familie & Freunden</h2>${L.length ? `<ul class="list">${L.map(placeLi).join("")}</ul>` : `<p class="mute">Noch keine eigenen Orte. Kennt ihr einen tollen Metzger, Bäcker oder Hofladen? Tragt ihn ein!</p>`}<div class="row"><button class="btn pink" data-padd="${area}">➕ Eigenen Ort eintragen</button></div>${FR.room() ? `<p class="mute">Wird mit deiner Küche <b>${esc(FR.room())}</b> geteilt.</p>` : `<p class="mute">Tipp: In einer <a href="#/friends">Freunde-Küche</a> sieht die ganze Familie eure Orte.</p>`}</section>`; }
function familyPlacesPage() { const L = allPlaces(); return `<div class="hero" style="background:linear-gradient(135deg,#fbcfe8,#fde68a)"><div class="content"><h1>👨‍👩‍👧 Familien-Orte</h1><p>Eure Lieblings-Läden, Märkte und Geheimtipps – von der ganzen Familie eingetragen.</p></div>${WULF("wulf-big")}</div>${shopSwitch("family")}
  ${Object.entries(AREAS).map(([k, n]) => { const A = L.filter((p) => p.area === k); return `<section class="box"><h2>${n} <span class="pill">${A.length}</span></h2>${A.length ? `<ul class="list">${A.map(placeLi).join("")}</ul>` : `<p class="mute">Noch nichts hier.</p>`}<button class="btn sm pink" data-padd="${k}">➕ Ort eintragen</button></section>`; }).join("")}`; }
function placeDialog(area, old) {
  const e = old || { area, n: "", wo: "", d: "", tag: PLACE_TAGS[0] };
  modal(`<h2>${old ? "✏️ Ort bearbeiten" : "➕ Eigener Ort"}</h2><label class="f">Name *</label><input class="t" id="plN" value="${esc(e.n)}" placeholder="z. B. Bäckerei Müller"><label class="f">Wo?</label><select class="t" id="plA">${Object.entries(AREAS).map(([k, n]) => `<option value="${k}"${k === e.area ? " selected" : ""}>${n}</option>`).join("")}</select><label class="f">Adresse / Ortsteil</label><input class="t" id="plW" value="${esc(e.wo)}" placeholder="z. B. Halberstung, Hauptstraße / Encinitas"><label class="f">Art</label><select class="t" id="plT">${PLACE_TAGS.map((t) => `<option${t === e.tag ? " selected" : ""}>${t}</option>`).join("")}</select><label class="f">Was gibt's da? Geheimtipp?</label><textarea class="t" id="plD" rows="3" placeholder="z. B. Beste Brezeln, samstags früh hin!">${esc(e.d)}</textarea><div class="row" style="margin-top:12px"><button class="btn green" id="plS">💾 Speichern</button></div>`, (m) => ($("#plS", m).onclick = () => {
    const n = $("#plN", m).value.trim(); if (!n) return toast("Bitte einen Namen eingeben");
    const p = { id: old ? old.id : "pl_" + FR.uid + "_" + Date.now().toString(36), area: $("#plA", m).value, n: n.slice(0, 60), wo: $("#plW", m).value.trim().slice(0, 80), tag: $("#plT", m).value, d: $("#plD", m).value.trim().slice(0, 300), by: FR.myName(), byUid: FR.uid, ts: Date.now() };
    myPlaces = myPlaces.filter((x) => x.id !== p.id); myPlaces.push(p); ss("places", myPlaces); publishPlaces();
    if (FR.room() && !old) FR.sendChat("📍 hat einen Ort eingetragen: " + p.n);
    m.remove(); SND.bark(1); toast("📍 Gespeichert!"); render();
  }));
}
const placePub = {};
function publishPlaces() { if (!FR.room()) return; const ids = new Set(myPlaces.map((p) => p.id)); myPlaces.forEach((p) => { const j = JSON.stringify(p); if (placePub[p.id] !== j && FR.pub("place/" + p.id, p, true)) placePub[p.id] = j; }); Object.keys(placePub).forEach((id) => { if (!ids.has(id)) { FR.pub("place/" + id, null, true); delete placePub[id]; } }); }
routes.after_shop = () => {
  $$("[data-padd]").forEach((b) => (b.onclick = () => placeDialog(b.dataset.padd)));
  $$("[data-pe]").forEach((b) => (b.onclick = () => placeDialog(null, myPlaces.find((p) => p.id === b.dataset.pe))));
  $$("[data-pd]").forEach((b) => (b.onclick = () => { if (!confirm("Ort löschen?")) return; myPlaces = myPlaces.filter((p) => p.id !== b.dataset.pd); ss("places", myPlaces); publishPlaces(); render(); }));
};
FR.on(() => { if ((location.hash || "").startsWith("#/shop") && !$(".modal") && !document.activeElement.matches("input,textarea")) render(); });
const pubCache = {};
function publishRecs(force) {
  if (!FR.room()) return;
  myRec.forEach((r) => { const slim = Object.assign({}, r, { photoL: undefined, mine: undefined }); const j = r.share ? JSON.stringify(slim) : ""; if (force || pubCache[r.id] !== j) { if (FR.pub("rec/" + r.id, r.share ? slim : null, true)) pubCache[r.id] = j; } });
}
FR.afterPublish = () => { publishRecs(false); publishPlaces(); publishAlbum(); fbPublish(); };
function parseQty(s) { if (!s) return 0; s = s.replace(",", ".").replace("½", ".5").replace("¼", ".25").replace("¾", ".75").replace("⅓", ".333"); if (s.includes("/")) { const [a, b] = s.split("/"); return (+a || 0) / (+b || 1); } const v = parseFloat(s); return isNaN(v) ? 0 : v; }
function parseIng(line) {
  const m = line.trim().match(/^([\d.,/½¼¾⅓ ]*\d[\d.,/½¼¾⅓]*|[½¼¾⅓])?\s*(kg|g|ml|l|TL|EL|Stk\.?|Stück|Prise|Bund|Zehe[n]?|Tasse[n]?|cups?|tbsp|tsp|oz|lbs?|Dose[n]?|Pck\.?|Päckchen|Scheibe[n]?|Zweig[e]?|Blatt|Becher)?\.?\s+(.+)$/i);
  if (!m) return [0, "", line.trim(), ""];
  let q = parseQty((m[1] || "").trim()), u = (m[2] || "").replace(/\.$/, ""), n = m[3].trim(); const U = u.toLowerCase();
  if (/^tasse|^cup/.test(U)) { q *= 240; u = "ml"; } else if (U === "tbsp") u = "EL"; else if (U === "tsp") u = "TL"; else if (U === "oz") { q *= 28.35; u = "g"; } else if (/^lb/.test(U)) { q *= 454; u = "g"; }
  else if (/^stk|^stück/.test(U)) u = "Stk"; else if (/^zehe/.test(U)) u = "Zehe"; else if (/^dose/.test(U)) u = "Dose"; else if (/^pck|^päck/.test(U)) u = "Pck"; else if (/^scheibe/.test(U)) u = "Scheibe"; else if (/^zweig/.test(U)) u = "Zweig"; else if (U === "becher") { q *= 200; u = "g"; } else if (U === "kg") u = "kg"; else if (U === "g") u = "g"; else if (U === "ml") u = "ml"; else if (U === "l") u = "l"; else if (U === "tl") u = "TL"; else if (U === "el") u = "EL";
  if (q && !u) u = "Stk";
  return [Math.round(q * 100) / 100, u, n, ""];
}
const ingLine = (x) => (x[0] ? (String(x[0]).replace(".", ",") + " " + (x[1] && x[1] !== "Stk" ? x[1] + " " : "")) : "") + x[2];
routes.new = (cat) => recForm(null, cat);
routes.edit = (id) => recForm(byId[id]);
function recForm(r, cat) {
  const pre = r ? "" : (sessionStorage.getItem("cm.newName") || ""); if (!r) sessionStorage.removeItem("cm.newName");
  const e = r || { r: CATS.includes(cat) ? cat : "helga", n: pre, en: "", d: "", s: 4, t: 45, l: 1, a: "cake", i: [], p: [], fun: "", share: true };
  return `<div class="hero pat-${e.r === "helga" ? "helga" : "sm"}"><div class="content"><h1>${r ? "✏️ Rezept bearbeiten" : "➕ Eigenes Rezept"}</h1><p>${e.r === "helga" ? "Für Helgas Leckereien – tipp ihr Rezept ab oder fotografier die Seite." : "Dein Familienrezept, dein Geheimtipp – teile es mit deiner Küche!"}</p></div>${WULF("wulf-big")}</div>
  <section class="box"><label class="f">Name *</label><input class="t" id="fN" value="${esc(e.n)}" placeholder="z. B. Helgas Apfelkuchen">
  <div class="cols" style="gap:10px"><div><label class="f">Kategorie</label><select class="t" id="fR">${CATS.map((k) => `<option value="${k}"${k === e.r ? " selected" : ""}>${RG[k].emoji} ${RG[k].name}</option>`).join("")}</select></div>
  <div><label class="f">Bild-Stil (falls kein Foto)</label><select class="t" id="fA">${ARTS.map(([k, n]) => `<option value="${k}"${k === e.a ? " selected" : ""}>${n}</option>`).join("")}</select></div></div>
  <label class="f">Englischer Name (optional)</label><input class="t" id="fE" value="${esc(e.en)}" placeholder="e.g. Helga's apple cake">
  <label class="f">Kurzbeschreibung</label><textarea class="t" id="fD" rows="2" placeholder="Warum ist es so lecker? Wann gab's das?">${esc(e.d)}</textarea>
  <div class="row"><div style="flex:1;min-width:110px"><label class="f">Portionen</label><input class="t" id="fS" type="number" min="1" value="${e.s}"></div><div style="flex:1;min-width:110px"><label class="f">Zeit (Min.)</label><input class="t" id="fT" type="number" min="1" value="${e.t}"></div><div style="flex:1;min-width:110px"><label class="f">Schwierigkeit</label><select class="t" id="fL">${[1, 2, 3].map((l) => `<option value="${l}"${l === e.l ? " selected" : ""}>${lvlStr(l)}</option>`).join("")}</select></div></div>
  <label class="f">🧺 Zutaten – eine pro Zeile (z. B. „500 g Mehl“, „2 Eier“, „1 cup Zucker“)</label><textarea class="t" id="fI" rows="7" placeholder="500 g Mehl&#10;3 Eier&#10;1 Prise Salz&#10;2 EL Butter">${esc(e.i.map(ingLine).join("\n"))}</textarea>
  <label class="f">📝 Schritte – eine pro Zeile</label><textarea class="t" id="fP" rows="7" placeholder="Ofen auf 180 °C vorheizen.&#10;Butter und Zucker schaumig rühren.&#10;…">${esc(e.p.join("\n"))}</textarea>
  <label class="f">💡 Geheimtipp / Geschichte</label><input class="t" id="fF" value="${esc(e.fun)}" placeholder="z. B. Helga nimmt immer einen Schuss Rum!">
  <label class="f">📸 Foto vom Gericht</label><input class="t" type="file" accept="image/*" id="fPh">${e.photoL || e.thumb ? `<img src="${e.photoL || e.thumb}" style="width:140px;border-radius:14px;margin-top:6px" alt="">` : ""}
  <label style="display:flex;gap:8px;align-items:center;margin-top:12px;font-weight:800"><input type="checkbox" id="fSh" ${e.share !== false ? "checked" : ""}> Mit meiner Küche teilen ${FR.room() ? "(" + esc(FR.room()) + ")" : "(sobald du in einer Küche bist)"}</label>
  <div class="row" style="margin-top:14px"><button class="btn green" id="fSave">💾 Speichern</button><a class="btn alt" href="${r ? "#/r/" + r.id : "#/"}">Abbrechen</a></div></section>`;
}
routes.after_new = () => bindForm(null);
routes.after_edit = (id) => bindForm(byId[id]);
function bindForm(old) {
  $("#fSave").onclick = async () => {
    const n = $("#fN").value.trim(); if (!n) return toast("Bitte einen Namen eingeben");
    const ing = $("#fI").value.split("\n").map((l) => l.trim()).filter(Boolean).map(parseIng), steps = $("#fP").value.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!ing.length || !steps.length) return toast("Mindestens eine Zutat und einen Schritt, bitte 🐾");
    const r = Object.assign({}, old || {}, { id: old ? old.id : "u_" + FR.uid + "_" + Date.now().toString(36), r: $("#fR").value, n: n.slice(0, 80), en: $("#fE").value.trim().slice(0, 80), d: $("#fD").value.trim().slice(0, 400), s: Math.max(1, +$("#fS").value || 4), t: Math.max(1, +$("#fT").value || 30), l: +$("#fL").value, a: $("#fA").value, i: ing.slice(0, 40), p: steps.slice(0, 30).map((s) => s.slice(0, 500)), fun: $("#fF").value.trim().slice(0, 300), us: (old && old.us) || "", st: 0, by: (old && old.by) || FR.myName(), byUid: (old && old.byUid) || FR.uid, mine: true, share: $("#fSh").checked, ts: Date.now() });
    const f = $("#fPh").files[0];
    if (f) { try { const big = await thumbOf(f, 480); r.photoL = await blobToData(big.blob); r.thumb = (await thumbOf(f, 200)).small || null; } catch (e) { toast("Foto ging nicht"); } }
    myRec = myRec.filter((x) => x.id !== r.id); myRec.push(r); ss("myRec", myRec); injectRec(r, true); publishRecs(true);
    if (FR.room() && r.share && !old) FR.sendChat("📗 hat ein neues Rezept geteilt: " + r.n);
    confetti(); SND.bark(2); toast("Gespeichert! 🎉"); go("/r/" + r.id);
  };
}
const blobToData = (b) => new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); });
function deleteMine(id) { if (!confirm("Rezept wirklich löschen?")) return; myRec = myRec.filter((x) => x.id !== id); ss("myRec", myRec); if (FR.room()) FR.pub("rec/" + id, null, true); dropRec(id); toast("Gelöscht"); go("/"); }
function saveFriendRec(r) { const c = Object.assign({}, r, { id: "c_" + r.id, mine: true, share: false, friend: undefined }); myRec = myRec.filter((x) => x.id !== c.id); myRec.push(c); ss("myRec", myRec); injectRec(c, true); toast("💾 In deinem Kochbuch gespeichert"); SND.bark(1); go("/r/" + c.id); }

// ---------- proposals & votes ----------
let props = ls("props", []), votes = new Set(ls("votes", []));
function propose(rid, note) { props = props.filter((p) => p.rid !== rid); props.push({ rid, note: (note || "").slice(0, 120), ts: Date.now() }); props = props.slice(-10); votes.add(rid); ss("props", props); ss("votes", [...votes]); saveAll(); if (byId[rid]) FR.sendChat("🗳️ schlägt vor: " + byId[rid].n + (note ? " – " + note : "")); toast("🗳️ Vorgeschlagen!"); }
function toggleVote(rid) { votes.has(rid) ? votes.delete(rid) : votes.add(rid); ss("votes", [...votes]); saveAll(); SND.pop(); }
function proposalList() { const m = {}; Object.values(FR.members).forEach((mem) => { (mem.prop || []).forEach((p) => { if (!byId[p.rid]) return; m[p.rid] = m[p.rid] || { rid: p.rid, by: [], notes: [], votes: 0, ts: p.ts }; m[p.rid].by.push(mem.name); if (p.note) m[p.rid].notes.push(mem.name + ": " + p.note); }); }); Object.values(FR.members).forEach((mem) => (mem.votes || []).forEach((v) => { if (m[v]) m[v].votes++; })); return Object.values(m).sort((a, b) => b.votes - a.votes || b.ts - a.ts); }
function proposeDialog(r) { modal(`<h2>🗳️ ${esc(r.n)} vorschlagen</h2><p>Deine Küche sieht den Vorschlag und kann abstimmen.</p><label class="f">Wann / Notiz (optional)</label><input class="t" id="pn" placeholder="z. B. Samstag 18 Uhr bei mir 🏠"><div class="row" style="margin-top:12px"><button class="btn pink" id="pgo">Vorschlagen</button></div>`, (m) => ($("#pgo", m).onclick = () => { propose(r.id, $("#pn", m).value.trim()); m.remove(); })); }

// ---------- Koch-Duell ----------
let dvotes = ls("dvotes", {});
const duel = () => (FR.data.duel || {})._;
const duelEntries = () => { const d = duel(); return d ? FR.list("duelE").map(([, e]) => e).filter((e) => e && e.did === d.id) : []; };
const duelVotes = (uid) => { const d = duel(); return d ? Object.values(FR.members).filter((m) => m.dvote && m.dvote[d.id] === uid).length : 0; };
const capWins = () => { const w = {}; FR.list("duelW").forEach(([, x]) => { if (x) w[x.uid] = (w[x.uid] || 0) + 1; }); return w; };
function startDuel(rid) { if (!FR.room()) return go("/friends"); const d = { id: Date.now().toString(36), rid, by: FR.myName(), uid: FR.uid, ts: Date.now() }; FR.pub("duel", d, true); FR.data.duel = { _: d }; FR.sendChat("📸 startet ein Koch-Duell: " + byId[rid].n + "! Kochen, Foto hochladen, abstimmen!"); SND.bark(2); toast("📸 Koch-Duell gestartet!"); go("/friends"); }
async function duelUpload(file) { const d = duel(); if (!d) return; const t = await thumbOf(file, 240); const img = t.blob ? await blobToData(t.blob) : null; if (!img || img.length > 120000) return toast("Foto zu groß – nimm ein anderes"); FR.pub("duelE/" + FR.uid, { did: d.id, uid: FR.uid, name: FR.myName(), av: FR.myAv(), img, ts: Date.now() }, true); FR.sendChat("📸 hat ein Duell-Foto hochgeladen!"); toast("Foto ist im Duell! 🏁"); }
function duelVote(uid) { const d = duel(); if (!d) return; if (uid === FR.uid) return toast("Für dich selbst stimmen gilt nicht 😉"); dvotes[d.id] = uid; ss("dvotes", dvotes); saveAll(); SND.ding(); toast("Stimme abgegeben 🗳️"); }
function endDuel() { const d = duel(); if (!d) return; const es = duelEntries().map((e) => ({ e, v: duelVotes(e.uid) })).sort((a, b) => b.v - a.v); if (es.length) { const w = es[0]; FR.pub("duelW/" + d.id, { uid: w.e.uid, name: w.e.name, av: w.e.av, rid: d.rid, votes: w.v, ts: Date.now() }, true); FR.sendChat("🏆 " + w.e.name + " gewinnt das Duell „" + (byId[d.rid] ? byId[d.rid].n : "") + "“ mit " + w.v + " Stimmen und bekommt die Goldene Kochmütze!"); } FR.list("duelE").forEach(([k]) => FR.pub("duelE/" + k, null, true)); FR.pub("duel", null, true); FR.data.duel = {}; confetti(); SND.bark(3); }
function pickRecipeDialog(title, cb) { modal(`<h2>${title}</h2><input class="t" id="prq" placeholder="🔎 Suchen…"><ul class="list" id="prl" style="max-height:50vh;overflow:auto"></ul><button class="btn sm alt" id="prr">🎲 Zufall</button>`, (m) => { const draw = () => { const q = $("#prq", m).value.toLowerCase(); $("#prl", m).innerHTML = Object.values(byId).filter((r) => r.n.toLowerCase().includes(q)).slice(0, 60).map((r) => `<li><a href="#" data-pr="${r.id}">${RG[r.r] ? RG[r.r].emoji : "🍽️"} ${esc(r.n)}</a></li>`).join(""); }; $("#prq", m).oninput = draw; draw(); m.addEventListener("click", (e) => { const a = e.target.closest("[data-pr]"); if (a) { e.preventDefault(); m.remove(); cb(a.dataset.pr); } }); $("#prr", m).onclick = () => { const all = R.filter((r) => !"sm dog".includes(r.r)); m.remove(); cb(all[Math.floor(Math.random() * all.length)].id); }; }); }

function duelHTML() {
  const d = duel(); if (!d || !byId[d.rid]) return "";
  const es = duelEntries().map((e) => ({ e, v: duelVotes(e.uid) })).sort((a, b) => b.v - a.v), my = dvotes[d.id];
  return `<section class="box" id="duelbox" style="background:linear-gradient(135deg,#fff7ed,#fdf2f8)"><h2>📸 Koch-Duell: ${esc(byId[d.rid].n)}</h2><p class="mute">Gestartet von ${esc(d.by)}. Alle kochen, laden ein Foto hoch und stimmen für den schönsten Teller. Der Sieger bekommt die 🏆 Goldene Kochmütze!</p>
  <div class="row"><a class="btn sm alt" href="#/r/${d.rid}">📖 Rezept</a><label class="btn sm pink">📸 Mein Foto hochladen<input type="file" accept="image/*" id="duelup" hidden></label>${d.uid === FR.uid ? `<button class="btn sm green" id="duelend">🏁 Duell beenden</button>` : ""}</div>
  <div class="duel">${es.map(({ e, v }, k) => `<div class="de${k === 0 && v ? " lead" : ""}"><img src="${esc(e.img)}" alt=""><div><b>${esc(e.av)} ${esc(e.name)}</b>${k === 0 && v ? " 👑" : ""}</div><button class="btn sm ${my === e.uid ? "green" : "alt"}" data-dv="${esc(e.uid)}">👍 ${v}</button></div>`).join("") || `<p class="mute">Noch keine Fotos – wer ist zuerst fertig?</p>`}</div></section>`;
}
// ---------- Rezept-Roulette ----------
let rouFilter = "all", rouSet = [], rouSpin = 0;
function rouPool() { const done = cookedSet(); return R.filter((r) => rouFilter === "all" ? !"sm dog".includes(r.r) : rouFilter === "de" ? "b s y hb".split(" ").includes(r.r) : rouFilter === "world" ? ["mx", "az", "es", "fr"].includes(r.r) : rouFilter === "fav" ? favs.has(r.id) : rouFilter === "new" ? !done.has(r.id) && !"sm dog".includes(r.r) : rouFilter === "quick" ? r.t <= 45 && !"sm dog".includes(r.r) : rouFilter === "prop" ? proposalList().some((p) => p.rid === r.id) : rouFilter === "helga" ? r.r === "helga" : true); }
function rouShuffle() { const p = rouPool().slice(); for (let k = p.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [p[k], p[j]] = [p[j], p[k]]; } rouSet = p.slice(0, 8); }
routes.roulette = () => {
  if (!rouSet.length || rouSet.some((r) => !byId[r.id])) rouShuffle();
  const n = rouSet.length, cols = ["#ff7a1a", "#ff3d7f", "#8b5cf6", "#3a86ff", "#16a34a", "#ffb703", "#e63946", "#06a77d"];
  const seg = n ? rouSet.map((r, k) => { const a0 = (k / n) * 2 * Math.PI - Math.PI / 2, a1 = ((k + 1) / n) * 2 * Math.PI - Math.PI / 2, am = (a0 + a1) / 2; const p = (a) => `${150 + 140 * Math.cos(a)} ${150 + 140 * Math.sin(a)}`; return `<path d="M150 150 L${p(a0)} A140 140 0 ${n === 1 ? 1 : 0} 1 ${p(a1)}Z" fill="${cols[k % 8]}" stroke="#fff" stroke-width="3"/><text x="${150 + 92 * Math.cos(am)}" y="${150 + 92 * Math.sin(am)}" text-anchor="middle" dominant-baseline="middle" font-size="13" font-weight="900" fill="#fff" transform="rotate(${(am * 180) / Math.PI + 0} ${150 + 92 * Math.cos(am)} ${150 + 92 * Math.sin(am)})">${esc((RG[r.r] ? RG[r.r].emoji : "") + " " + r.n.split(" ")[0].slice(0, 12))}</text>`; }).join("") : "";
  return `<div class="hero" style="background:linear-gradient(135deg,#fbcfe8,#c4b5fd)"><div class="content"><h1>🎡 Rezept-Roulette</h1><p>Keine Ahnung, was es geben soll? Dreh das Rad – Chef Wulf entscheidet!</p></div>${WULF("wulf-big")}</div>
  <div class="chips">${[["all", "Alles"], ["de", "🇩🇪 Deutsch"], ["world", "🌎 Welt"], ["quick", "⚡ ≤ 45 Min"], ["new", "🆕 Noch nie gekocht"], ["fav", "❤️ Favoriten"], ["prop", "🗳️ Vorschläge"], ["helga", "👵 Helga"]].map(([k, t]) => `<button class="chip${k === rouFilter ? " on" : ""}" data-rf="${k}">${t}</button>`).join("")}</div>
  <section class="box" style="text-align:center">${n ? `<div class="wheelwrap"><div class="pointer">▼</div><svg id="wheel" viewBox="0 0 300 300" style="transform:rotate(${rouSpin}deg)">${seg}<circle cx="150" cy="150" r="26" fill="#fff" stroke="#2b2118" stroke-width="4"/><text x="150" y="152" text-anchor="middle" dominant-baseline="middle" font-size="26">🐺</text></svg></div>
  <div class="row" style="justify-content:center;margin-top:12px"><button class="btn pink" id="spin" style="font-size:1.2rem">🎡 Drehen!</button><button class="btn alt" id="reshuf">🔀 Neue Auswahl</button></div><div id="rres"></div>` : `<p class="mute">Keine Rezepte in dieser Auswahl.</p>`}</section>`;
};
routes.after_roulette = () => {
  $$("[data-rf]").forEach((b) => (b.onclick = () => { rouFilter = b.dataset.rf; rouSet = []; render(); }));
  const sp = $("#spin"); if (!sp) return;
  $("#reshuf").onclick = () => { rouShuffle(); render(); };
  sp.onclick = () => {
    const n = rouSet.length, k = Math.floor(Math.random() * n), segDeg = 360 / n;
    const target = 360 - (k * segDeg + segDeg / 2); rouSpin = rouSpin - (rouSpin % 360) + 360 * 6 + target;
    const w = $("#wheel"); w.style.transition = "transform 4.2s cubic-bezier(.17,.67,.2,1)"; w.style.transform = `rotate(${rouSpin}deg)`; sp.disabled = true;
    let tk = 0; const tick = setInterval(() => { SND.pop(); if (++tk > 18) clearInterval(tick); }, 200);
    setTimeout(() => { const r = rouSet[k]; SND.bark(2); confetti(); sp.disabled = false;
      $("#rres").innerHTML = `<h2 style="margin-top:16px">🎉 ${esc(r.n)}!</h2><div style="max-width:300px;margin:0 auto">${card(r)}</div><div class="row" style="justify-content:center;margin-top:10px">${FR.room() ? `<button class="btn" data-ra="prop">🗳️ Vorschlagen</button><button class="btn purple" data-ra="live">🔴 Live kochen</button><button class="btn pink" data-ra="duel">📸 Koch-Duell</button>` : ""}<button class="btn alt" data-ra="plan">🗓️ Einplanen</button></div>`;
      $$("[data-ra]").forEach((b) => (b.onclick = () => { const a = b.dataset.ra; if (a === "prop") proposeDialog(r); if (a === "live") { FR.setLive({ rid: r.id, step: 0, host: FR.myName(), uid: FR.uid, ts: Date.now() }); FR.sendChat("🔴 startet live: " + r.n + " – komm in den Kochmodus!"); cookMode(r, true); } if (a === "duel") startDuel(r.id); if (a === "plan") planDialog(r); }));
      if (FR.room()) FR.sendChat("🎡 Das Rezept-Roulette sagt: " + r.n + "!");
      SND.say("Das Rad hat entschieden: " + r.n + "! Wuff!");
    }, 4300);
  };
};

// ---------- Mystery-Korb ----------
const MYST = ["Kartoffeln", "Speck", "Äpfel", "Sauerkraut", "Käse", "Avocado", "Chili", "Zimt", "Bier", "Senf", "Quark", "Linsen", "Spinat", "Kirschen", "Eier", "Tortillas", "Lauch", "Honig", "Zitrone", "Pilze", "Kohl", "Brezeln", "Mais", "Kürbis", "Reis", "Zwiebeln", "Joghurt", "Nüsse", "Schokolade", "Tomaten", "Paprika", "Garnelen", "Hähnchen", "Hackfleisch", "Rote Bete", "Kokos", "Datteln", "Ingwer", "Dill", "Wurst", "Zwetschgen", "Mango", "Rosmarin", "Feta", "Erdnussbutter"];
let myst = ls("myst", null);
routes.mystery = () => {
  const cur = (FR.data.mystery || {})._;
  const items = myst ? myst.items : null;
  const sugg = items ? R.map((r) => ({ r, n: items.filter((it) => r.i.some((x) => (x[2] + " " + x[3]).toLowerCase().includes(it.toLowerCase().slice(0, 5)))).length })).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 9) : [];
  return `<div class="hero" style="background:linear-gradient(135deg,#fde68a,#fdba74)"><div class="content"><h1>🧺 Mystery-Korb</h1><p>Wie im TV: Wulf packt 3 Überraschungs-Zutaten in den Korb. Wer zaubert das kreativste Gericht daraus?</p></div>${WULF("wulf-big")}</div>
  ${cur && cur.items ? `<div class="live"><b>🧺 Aktuelle Küchen-Challenge von ${esc(cur.by)}:</b> ${cur.items.map(esc).join(" · ")}</div>` : ""}
  <section class="box" style="text-align:center"><div class="basket">${items ? items.map((it, k) => `<div class="mi" style="animation-delay:${k * 0.25}s">${esc(it)}</div>`).join("") : `<div class="mute">Noch leer – pack den Korb!</div>`}</div>
  <div class="row" style="justify-content:center;margin-top:12px"><button class="btn pink" id="mpack">🧺 Korb packen!</button>${items && FR.room() ? `<button class="btn purple" id="msend">📣 Als Küchen-Challenge senden</button>` : ""}${items ? `<button class="btn alt" id="mnew">➕ Mein Gericht als Rezept eintragen</button>` : ""}</div>
  <p class="mute">Regeln: Alle 3 Zutaten müssen rein. Salz, Öl, Mehl, Gewürze sind immer erlaubt. Foto ins Logbuch oder ins Koch-Duell!</p></section>
  ${sugg.length ? `<section class="box"><h2>💡 Inspiration aus dem Kochbuch</h2><div class="grid">${sugg.map((x) => card(x.r)).join("")}</div></section>` : ""}`;
};
routes.after_mystery = () => {
  $("#mpack").onclick = () => { const p = MYST.slice(); const it = []; while (it.length < 3) it.push(p.splice(Math.floor(Math.random() * p.length), 1)[0]); myst = { items: it, ts: Date.now() }; ss("myst", myst); SND.bark(1); render(); };
  const ms = $("#msend"); if (ms) ms.onclick = () => { FR.pub("mystery", { items: myst.items, by: FR.myName(), ts: Date.now() }, true); FR.sendChat("🧺 Mystery-Challenge: " + myst.items.join(", ") + " – wer kocht was Kreatives?"); toast("📣 An deine Küche gesendet!"); };
  const mn = $("#mnew"); if (mn) mn.onclick = () => { go("/new/b"); setTimeout(() => { const f = $("#fN"); if (f) { f.value = "Mystery: " + myst.items.join(", "); $("#fI").value = myst.items.map((x) => "1 Stk " + x).join("\n"); } }, 80); };
};

// ---------- Chef Wulf mascot ----------
const JOKES = ["Wuff! Ich bin Chef Wulf – halb Wolf, halb Koch, ganz hungrig.", "Was macht ein Hund in der Küche? Er wartet, bis was runterfällt. 🦴", "Spätzle sind wie Hunde: Am besten frisch und ein bisschen wild.", "Weißwurst nach 12 Uhr? Da bell ich aber!", "Mein Lieblingsgericht? Alles, was du gerade isst.", "Tipp: Hunde dürfen keine Zwiebeln, Avocado oder Schokolade. Leckerli-Rezepte findest du unter 🦴!", "In San Diego wachsen Zitronen am Baum. In Schwaben wachsen Spätzle am Brett.", "Kässpätzle ohne Käsefäden sind wie ein Hund ohne Schwanz.", "Ich hab gehört, du kochst heute? Ich räum dann auf. Mit der Zunge.", "Obazda, Obazda, das ist kein Witz – der ist einfach lecker!", "¡Guau guau! So bellen Hunde in Mexiko.", "Ouaf ouaf! So bellen Hunde in Frankreich. Sehr elegant."];
function wulfTalk(text) {
  const w = $("#wulf"), b = $("#wulfbub");
  if (SND.speaking()) { SND.shutUp(); b.classList.remove("show"); return; }
  SND.bark(2); w.classList.remove("bark"); void w.offsetWidth; w.classList.add("bark");
  const t = text || JOKES[Math.floor(Math.random() * JOKES.length)];
  b.innerHTML = esc(t) + `<div class="row" style="margin-top:8px"><button class="tbtn" id="wsnd">🔊 Sound</button><button class="tbtn" id="wrec">🎙️ Mein Hund</button></div>`; b.classList.add("show");
  setTimeout(() => SND.say(t.replace(/Wuff!?/g, "Wuff!")), 700);
  clearTimeout(wulfTalk.t); wulfTalk.t = setTimeout(() => b.classList.remove("show"), 9000);
  $("#wsnd").onclick = (e) => { e.stopPropagation(); soundDialog(); };
  $("#wrec").onclick = (e) => { e.stopPropagation(); barkDialog(); };
}
function barkDialog() {
  modal(`<h2>🎙️ Lass deinen Hund bellen!</h2><div class="say">${WULF()}<div class="b">Nimm deinen Hund auf (bis 4 Sekunden) – dann belle ich mit seiner Stimme bei Timern, Sternen und Erfolgen!</div></div>
  <div class="row"><button class="btn pink" id="br">🔴 Aufnehmen</button><button class="btn alt" id="bs">⏹ Stopp</button><label class="btn alt">📁 Audiodatei<input type="file" accept="audio/*" id="bf" hidden></label></div>
  <p id="bst" class="mute">${SND.hasOwnBark() ? "✅ Eigenes Bellen gespeichert." : "Noch Standard-Bellen (synthetisch)."}</p>
  <div class="row"><button class="btn blue" id="bt">▶ Testen</button><button class="btn alt" id="bd">🗑️ Zurück zum Standard</button></div><p class="mute">Bleibt nur auf diesem Gerät. Tipp: Halte ein Leckerli hoch – dann bellt er bestimmt. 🦴</p>`, (m) => {
    $("#br", m).onclick = async () => { try { $("#bst", m).textContent = "🔴 Nehme auf… jetzt bellen lassen!"; await SND.recStart(); $("#bst", m).textContent = "✅ Gespeichert! Teste es."; SND.bark(); } catch (e) { $("#bst", m).textContent = "Mikrofon nicht erlaubt – nimm eine Audiodatei."; } };
    $("#bs", m).onclick = () => SND.recStop();
    $("#bf", m).onchange = async (e) => { const f = e.target.files[0]; if (!f) return; if (f.size > 3e6) return toast("Datei zu groß (max. 3 MB)"); await SND.saveBarkFile(f); $("#bst", m).textContent = "✅ Gespeichert!"; SND.bark(); };
    $("#bt", m).onclick = () => SND.bark(2);
    $("#bd", m).onclick = async () => { await SND.clearBark(); $("#bst", m).textContent = "Standard-Bellen aktiv."; SND.bark(2); };
  });
}
function soundDialog() {
  const vs = SND.voices("de");
  modal(`<h2>🔊 Sound & Musik</h2>
  <label style="display:flex;gap:8px;align-items:center;font-weight:800"><input type="checkbox" id="smute" ${SND.muted ? "" : "checked"}> Sound an</label>
  <label class="f">🎵 Hintergrundmusik (selbst komponiert, läuft im Browser)</label><div class="row">${Object.entries(SND.STYLES).map(([k, s]) => `<button class="chip${SND.playing() && SND.style === k ? " on" : ""}" data-ms="${k}">${s.name}</button>`).join("")}<button class="chip" data-ms="off">⏹ Aus</button></div>
  <label class="f">🗣️ Vorlese-Stimme</label><select class="t" id="svoice">${vs.length ? vs.map((v) => `<option${v.name === SND.voiceName ? " selected" : ""}>${esc(v.name)}</option>`).join("") : "<option>Standard</option>"}</select>
  <label class="f">Tempo: <span id="srv">${SND.rate}</span>×</label><input type="range" min="0.6" max="1.4" step="0.1" value="${SND.rate}" id="srate" style="width:100%">
  <label class="f">🔔 Timer-Klingel</label><div class="row bells">${Object.entries(SND.BELLS).map(([k, b]) => `<button class="chip${SND.bellName === k ? " on" : ""}" data-bell="${k}">${b.name}</button>`).join("")}</div>
  <div class="row" style="margin-top:10px"><button class="btn blue" id="stest">▶ Probe</button><button class="btn pink" id="sbark">🐶 Wuff testen</button><button class="btn alt" id="srec">🎙️ Eigenen Hund aufnehmen</button></div>`, (m) => {
    $("#smute", m).onchange = (e) => { SND.setMute(!e.target.checked); updMusicBtn(); };
    $$("[data-ms]", m).forEach((b) => (b.onclick = () => { if (b.dataset.ms === "off") SND.stopMusic(); else SND.startMusic(b.dataset.ms); $$("[data-ms]", m).forEach((x) => x.classList.toggle("on", x === b && b.dataset.ms !== "off")); updMusicBtn(); }));
    $("#svoice", m).onchange = (e) => { SND.voiceName = e.target.value; localStorage.setItem("cm.voice", e.target.value); };
    $("#srate", m).oninput = (e) => { SND.rate = +e.target.value; $("#srv", m).textContent = SND.rate; localStorage.setItem("cm.rate", SND.rate); };
    $$("[data-bell]", m).forEach((b) => (b.onclick = () => { SND.setBell(b.dataset.bell); if (SND.muted) { SND.setMute(false); const sm = $("#smute", m); if (sm) sm.checked = true; } SND.bell(b.dataset.bell); $$("[data-bell]", m).forEach((x) => x.classList.toggle("on", x === b)); toast("🔔 Timer klingelt jetzt mit: " + SND.BELLS[b.dataset.bell].name); }));
    $("#stest", m).onclick = () => SND.say("Grüß Gott! Ich bin Chef Wulf. Heute machen wir Kässpätzle!");
    $("#sbark", m).onclick = () => SND.bark(2);
    $("#srec", m).onclick = () => { m.remove(); barkDialog(); };
  });
}
function updMusicBtn() { const b = $("#musicbtn"); b.classList.toggle("on", SND.playing()); b.textContent = SND.playing() ? "🎵 an" : "🎵"; }

// ---------- boot ----------
document.body.insertAdjacentHTML("beforeend", `<div id="wulf" title="Chef Wulf – antippen!">${WULF()}</div><div id="wulfbub"></div><div id="timers"></div>`);
$("#wulf").onclick = () => wulfTalk();
$("#appsharebtn").onclick = () => { SND.pop(); shareApp(); };
$("#unitbtn").textContent = units === "metric" ? "g/°C" : "cups/°F";
$("#unitbtn").onclick = () => { setUnits(units === "metric" ? "imperial" : "metric"); toast(units === "metric" ? "Metrisch: Gramm, ml, °C" : "US: cups, oz, °F 🇺🇸"); };
const updDialBtn = () => { const b = $("#dialbtn"); if (!b) return; const en = window.LANG && LANG.on(); b.textContent = en ? "🇺🇸" : DIALECT.on() ? "🟨🟥" : "🇩🇪"; b.title = en ? "English – tap for Hochdeutsch" : DIALECT.on() ? "Badisch – tippen für English" : "Hochdeutsch – tippen für Badisch"; };
updDialBtn();
// 🇩🇪 Hochdeutsch → 🟨🟥 Badisch → 🇺🇸 English → 🇩🇪
$("#dialbtn").onclick = () => {
  if (window.LANG && LANG.on()) { LANG.set(false); location.reload(); return; }
  if (DIALECT.on()) { DIALECT.set(false); LANG.set(true); try { sessionStorage.setItem("cm.langHello", "1"); } catch (e) {} location.reload(); return; }
  DIALECT.set(true); updDialBtn(); SND.bark(1); toast("Jetz schwätze mir Badisch! 🟨🟥", 3000); SND.say("Grüß Gott mitnand! Jetz schwätze mir Badisch. Lossen's eich schmecke!");
};
try { if (window.LANG && LANG.on() && sessionStorage.getItem("cm.langHello")) { sessionStorage.removeItem("cm.langHello"); setTimeout(() => { SND.bark(1); toast("🇺🇸 English! Recipes, cooking steps and guides are now in English. Woof!", 5000); }, 400); } } catch (e) {}
$("#musicbtn").onclick = () => { if (window.RADIO && RADIO.playing()) { RADIO.stop(); updMusicBtn(); return; } if (SND.playing()) SND.stopMusic(); else { if (SND.muted) SND.setMute(false); SND.startMusic(); } updMusicBtn(); };
$("#sndbtn").onclick = soundDialog;
SND.loadOwnBark();
FR.autoJoin();
document.addEventListener("click", (e) => { const j = e.target.closest("[data-jump]"); if (j) { const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); } });
// Add-on pages (xmas.js, tools.js) push a setup function to window.CM_ADDONS; they run here, before the first render.
const cmApi = { qty, convText, art, R, RG, byId, setUnits, routes, $, $$, esc, ls, ss, toast, modal, confetti, card, WULF, ico, frac, render, go, planDialog, startTimer, cookedSet, SND, FR, verLine,
  isFav: (id) => favs.has(id), setFav: (id, on) => { on ? favs.add(id) : favs.delete(id); saveAll(); } };
(window.CM_ADDONS || []).forEach((f) => { try { f(cmApi); } catch (e) { console.error(e); } });
render();
setTimeout(() => { if (!ls("welcomed", false)) { ss("welcomed", true); wulfTalk("Wuff Wuff! Ich bin Chef Wulf 🐺 Tipp mich an für Witze, Sound & um deinen eigenen Hund aufzunehmen!"); } }, 1200);
window.CM = cmApi;
})();
