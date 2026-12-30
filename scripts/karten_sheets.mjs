// Makes the printable Spielzettel PDFs for 66, 20 ab and Mau-Mau from karten/guide.js.
// Page 1: Spielbeschreibung + Strategie, page 2: Schreibblock. US Letter and A4.
// Run: node scripts/karten_sheets.mjs   (needs Playwright + Chromium)
import { createRequire } from "module";
import { mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const G = require(join(root, "karten/guide.js"));
const { chromium } = require("playwright");
const out = join(root, "karten/sheets");
mkdirSync(out, { recursive: true });
const ver = process.argv[2] || "";

const css = `
@page{margin:0}*{box-sizing:border-box;margin:0}
body{font:8.7pt/1.28 "DejaVu Sans","Helvetica Neue",Arial,sans-serif;color:#1b1b1b}
.pg{width:var(--w);height:var(--h);padding:10mm 11mm 8mm;display:flex;flex-direction:column;page-break-after:always;overflow:hidden}
header{display:flex;align-items:center;gap:10px;border-bottom:2.5px solid #0b6b8a;padding-bottom:5px;margin-bottom:7px}
header .em{font-size:26pt;line-height:1}header h1{font:700 21pt/1.05 Georgia,serif;color:#0b4f66}
header p{color:#555;font-size:9pt}header .su{margin-left:auto;font-size:21pt;letter-spacing:2px}.rd{color:#c0262d}
.about{background:#eaf5f8;border-left:4px solid #0b6b8a;padding:5px 9px;margin-bottom:7px;font-size:10pt}
.cols{columns:2;column-gap:6mm;flex:1 1 0;min-height:0;column-fill:auto}
h2{font:700 12pt/1.2 Georgia,serif;color:#0b4f66;margin:6px 0 3px;break-after:avoid}h2:first-child{margin-top:0}
.blk{break-inside:avoid;margin-bottom:4px}
ol,ul{padding-left:15px}li{margin:1px 0}
dl{margin:0}dt{font-weight:700;color:#0b4f66}dd{margin:0 0 2px}
.st dt{color:#9a5b00}.st dt::before{content:"★ ";color:#e0a100}
table{border-collapse:collapse;width:100%}td{padding:2px 5px;border-bottom:1px solid #d6dde0;vertical-align:top}td:last-child{font-weight:700}.vals td:last-child{text-align:right}.sc td:first-child{width:48%}
.vals td:last-child{width:28%}.note{color:#555;font-size:8.4pt;margin-top:2px}
footer{margin-top:5px;border-top:1px solid #ccc;padding-top:3px;color:#777;font-size:7.6pt;display:flex;justify-content:space-between}
.pad{width:100%;flex:1;table-layout:fixed}.pad th{background:#0b6b8a;color:#fff;padding:5px;font-size:9.5pt;border:1px solid #0b6b8a}
.pad td{border:1px solid #9fb3ba;height:var(--rh);text-align:center;font-weight:400}.pad tr:nth-child(even) td{background:#f3f8fa}.pad td:first-child{color:#888;font-size:8pt}
.pad .nm td{height:9mm;background:#fff8e1}.pad .nm td:first-child{font-weight:700;color:#9a5b00}
.bum{display:flex;gap:12mm;margin:6px 0 2px;font-size:10pt}.bum span{flex:1;border-bottom:1px solid #999;padding-bottom:9mm}`;

const esc = s => String(s);
function page1(K) {
  const rows = (a, cls = "") => `<table class="${cls}">${a.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join("")}</table>`;
  const dl = (a, cls = "") => `<dl class="${cls}">${a.map(([k, v]) => `<div class="blk"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  return `<section class="pg"><header><span class="em">${K.emoji}</span><div><h1>${K.name}</h1><p>${K.players} · ${K.deck} · Spielbeschreibung &amp; Strategie</p></div><span class="su">♠<span class="rd">♥</span>♣<span class="rd">♦</span></span></header>
<div class="about">${K.about}</div>
<div class="cols">
<h2>Vorbereitung</h2><div class="blk"><ol>${K.setup.map(x => `<li>${x}</li>`).join("")}</ol></div>
<h2>Kartenwerte</h2><div class="blk">${rows(K.values, "vals")}<p class="note">${K.valuesNote}</p></div>
<h2>So wird gespielt</h2>${dl(K.rules)}
<h2>Abrechnung</h2><div class="blk">${rows(K.score, "sc")}</div>
<h2>Strategie</h2>${dl(K.strat, "st")}
</div>
<footer><span>Wolfie's Hobby Hub · Karten am Strand</span><span>Rückseite: Schreibblock${ver ? " · v" + ver : ""}</span></footer></section>`;
}
function page2(K, rh) {
  const P = K.pad, n = P.cols.length;
  const blank = `<tr>${P.cols.map(() => "<td></td>").join("")}</tr>`;
  const first = P.start ? `<tr><td>Start</td>${P.cols.slice(1).map((c, i) => `<td>${i === 0 && P.cols[1] === "Trumpf" ? "–" : P.start}</td>`).join("")}</tr>` : "";
  const body = Array.from({ length: P.rows - (P.start ? 1 : 0) }, (_, i) => `<tr><td>${i + 1}</td>${P.cols.slice(1).map(() => "<td></td>").join("")}</tr>`).join("");
  const names = `<tr class="nm"><td>Name</td>${P.cols.slice(1).map(c => `<td>${c === "Trumpf" || c === "Notiz" ? "" : ""}</td>`).join("")}</tr>`;
  const col = P.cols.map((c, i) => `<col style="width:${i === 0 ? 11 : c === "Notiz" ? 34 : c === "Trumpf" ? 11 : (100 - 11 - (P.cols.includes("Trumpf") ? 11 : 0) - (P.cols.includes("Notiz") ? 34 : 0)) / (n - 1 - (P.cols.includes("Trumpf") ? 1 : 0) - (P.cols.includes("Notiz") ? 1 : 0))}%">`).join("");
  const bum = P.bummerl ? `<div class="bum"><b>Bummerl:</b><span>Spieler 1</span><span>Spieler 2</span></div>` : "";
  return `<section class="pg" style="--rh:${rh}"><header><span class="em">✏️</span><div><h1>Schreibblock: ${K.short}</h1><p>${P.note}</p></div><span class="su">♠<span class="rd">♥</span>♣<span class="rd">♦</span></span></header>
<table class="pad"><colgroup>${col}</colgroup><thead><tr>${P.cols.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${names}${first}${body}</tbody></table>${bum}
<footer><span>Wolfie's Hobby Hub · Karten am Strand</span><span>Tipp: Diese Seite mehrmals ausdrucken</span></footer></section>`;
}

const sizes = [["", "8.5in", "11in", "Letter"], ["-A4", "210mm", "297mm", "A4"]];
const browser = await chromium.launch();
const page = await browser.newPage();
for (const id of Object.keys(G)) {
  const K = G[id];
  for (const [suf, w, h, fmt] of sizes) {
    const rh = K.pad.bummerl ? "7.6mm" : "8.4mm";
    const html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>${K.name} – Spielzettel</title><style>:root{--w:${w};--h:${h}}${css}</style></head><body>${page1(K)}${page2(K, rh)}</body></html>`;
    await page.setContent(html, { waitUntil: "load" });
    const over = await page.evaluate(() => [...document.querySelectorAll(".pg")].map(p => { const c = p.querySelector(".cols"); if (!c) return p.scrollHeight - p.clientHeight; const r = c.getBoundingClientRect(); return Math.max(0, ...[...c.querySelectorAll("*")].map(e => e.getBoundingClientRect().right - r.right)); }));
    if (over.some(x => x > 1)) console.warn(`${id}${suf}: page overflows by`, over);
    const f = join(out, `${K.file}-Spielzettel${suf}.pdf`);
    await page.pdf({ path: f, format: fmt, printBackground: true, preferCSSPageSize: false });
    if (process.env.PNG) await page.screenshot({ path: f.replace(/\.pdf$/, ".png"), fullPage: true });
    console.log("wrote", f);
  }
}
await browser.close();
