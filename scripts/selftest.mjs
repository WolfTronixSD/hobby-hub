// Selbsttest für Skat am Strand und Doppelkopf am Strand.
// Lässt den Computer Partien spielen und prüft dabei Regeln, Punkte, Skriptfehler und Überlappungen.
// Aufruf: node scripts/selftest.mjs [sekunden pro spiel, Standard 60]   (braucht Playwright: npm i -g playwright)
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

let chromium;
try { ({ chromium } = await import("playwright")); }
catch {
  try { const root = execSync("npm root -g").toString().trim(); chromium = createRequire(root + "/")("playwright").chromium; }
  catch { console.error("Playwright fehlt: npm i -g playwright && npx playwright install chromium"); process.exit(2); }
}

const SECS = +process.argv[2] || 60;
const url = (dir, q = "") => "file://" + fileURLToPath(new URL(`../${dir}/index.html`, import.meta.url)) + q;
const problems = [];
const bad = (game, msg) => { if (problems.filter((p) => p.startsWith(game)).length < 40) problems.push(`${game}: ${msg}`); };

const SKAT_CFG = { scores: [0, 0, 0], seen: true, cfg: { sfx: false, amb: false, voice: false, music: false, kontra: true, saxon: true, spitze: true, level: 0, pers: { 1: "z", 2: "z" } } };

// Hooks that run inside the page and log every finished game with the facts we check
const SKAT_HOOK = () => {
  window.__st = { games: 0, issues: [] };
  const iss = (m) => { if (window.__st.issues.length < 50) window.__st.issues.push(m); };
  const kp = kontraPhase;
  kontraPhase = async function () {
    const r = await kp.apply(this, arguments);
    const g = S.game, k = S.kontraBy;
    if (k >= 0 && k !== 0 && g && g.type !== "null") {
      const h = S.hands[k], nT = h.filter((c) => isTrump(c, g)).length;
      if (nT < 2) iss(`Kontra von ${NM(k)} mit nur ${nT} Trumpf (${gameName(g)})`);
    }
    return r;
  };
  const st = settle;
  settle = function () {
    const cards = S.won.reduce((a, w) => a + w.length, 0), pts = S.won.reduce((a, w) => a + cardPts(w), 0) + cardPts(S.skatFinal || []);
    const r = st.apply(this, arguments);
    window.__st.games++;
    if (S.game && S.game.type !== "null" && cards === 30 && pts !== 120) iss(`Augen zusammen ${pts} statt 120 (${gameName(S.game)})`);
    if (S.result && !Number.isFinite(S.result.score)) iss(`Spielwert ist keine Zahl (${gameName(S.game)})`);
    return r;
  };
  const sr = settleRamsch;
  settleRamsch = function () {
    const pts = S.won.reduce((a, w) => a + cardPts(w), 0) + cardPts(S.skatFinal || S.skat || []);
    const r = sr.apply(this, arguments);
    window.__st.games++;
    if (pts !== 120) iss(`Ramsch: Augen zusammen ${pts} statt 120`);
    return r;
  };
};

const DOKO_HOOK = () => {
  window.__st = { games: 0, issues: [] };
  const iss = (m) => { if (window.__st.issues.length < 50) window.__st.issues.push(m); };
  const st = settle;
  settle = function () {
    const r = st.apply(this, arguments);
    window.__st.games++;
    const res = S.result || r;
    if (res && res.E && res.E.re + res.E.ko !== 240) iss(`Augen zusammen ${res.E.re + res.E.ko} statt 240 (${gameName(S.game)})`);
    if (res && res.delta && !(typeof FIVE === "function" && FIVE())) {
      const sum = SEATS.reduce((a, i) => a + (res.delta[i] || 0), 0);
      if (sum !== 0) iss(`Punkte gehen nicht auf: Summe ${sum} (${gameName(S.game)})`);
    }
    return r;
  };
};

async function playMany(browser, game, dir, hook, cfg) {
  const p = await browser.newPage({ viewport: { width: 844, height: 390 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  if (cfg) await p.addInitScript((c) => localStorage.setItem("skat-strand-v1", JSON.stringify(c)), cfg);
  await p.goto(url(dir, "?auto&turbo"));
  await p.waitForTimeout(800);
  await p.evaluate(hook);
  await p.waitForTimeout(SECS * 1000);
  const st = await p.evaluate(() => window.__st);
  await p.close();
  for (const e of [...new Set(errs)].slice(0, 10)) bad(game, `Skriptfehler: ${e}`);
  for (const m of [...new Set(st.issues)]) bad(game, m);
  if (st.games < Math.max(5, SECS / 6)) bad(game, `nur ${st.games} Partien in ${SECS} s – hängt das Spiel?`);
  return st.games;
}

// Text labels that must never overlap each other
const LAYOUT = () => {
  const sel = ["#tmain", "#gmode", "#tsub", "#gameInfo", ".plate .nm", ".plate .ps"];
  const els = sel.flatMap((s) => [...document.querySelectorAll(s)].map((e) => [s, e]))
    .filter(([, e]) => e.offsetParent !== null && getComputedStyle(e).visibility !== "hidden" && e.textContent.trim() && e.getBoundingClientRect().width > 2);
  const out = [];
  for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) {
    const [sa, a] = els[i], [sb, b] = els[j];
    if (a.contains(b) || b.contains(a) || a.closest(".plate") && a.closest(".plate") === b.closest(".plate")) continue;
    const r = a.getBoundingClientRect(), q = b.getBoundingClientRect();
    const ox = Math.min(r.right, q.right) - Math.max(r.left, q.left), oy = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top);
    if (ox > 3 && oy > 3) out.push(`${sa} „${a.textContent.trim().slice(0, 24)}“ überlappt ${sb} „${b.textContent.trim().slice(0, 24)}“`);
  }
  return out;
};

async function layout(browser, game, dir, cfg) {
  for (const [w, h] of [[844, 390], [932, 430], [667, 375], [390, 844]]) {
    const p = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    if (cfg) await p.addInitScript((c) => localStorage.setItem("skat-strand-v1", JSON.stringify(c)), cfg);
    await p.goto(url(dir, "?auto"));
    const seen = new Set();
    for (let k = 0; k < 24; k++) {
      await p.waitForTimeout(500);
      const playing = await p.evaluate(() => typeof S !== "undefined" && S.phase === "play");
      if (!playing) continue;
      for (const m of await p.evaluate(LAYOUT)) seen.add(m);
    }
    await p.close();
    for (const m of seen) bad(game, `${w}×${h}: ${m}`);
  }
}


async function karten(browser) {
  const out = {};
  for (const g of ["schafkopf", "66", "20ab", "maumau"]) {
    const page = await browser.newPage({ viewport: { width: 844, height: 390 } });
    const errs = [];
    page.on("pageerror", (e) => errs.push(e.message));
    await page.goto(url("karten", `?g=${g}&auto&turbo`));
    await page.waitForTimeout(Math.max(8, SECS / 4) * 1000);
    const t = await page.evaluate(() => window.__T);
    out[g] = t.hands;
    if (!t.hands) bad(g, "keine Runde fertig (hängt?)");
    for (const e of new Set(t.errors)) bad(g, e.slice(0, 200));
    for (const e of new Set(errs)) bad(g, "Seitenfehler " + e.slice(0, 200));
    await page.close();
    for (const [w, h] of [[844, 390], [932, 430], [667, 375], [390, 844]]) {
      const p2 = await browser.newPage({ viewport: { width: w, height: h } });
      await p2.addInitScript(() => localStorage.setItem("karten-strand-v1", JSON.stringify({ seen_schafkopf: 1, seen_66: 1, seen_20ab: 1, seen_maumau: 1 })));
      await p2.goto(url("karten", `?g=${g}&auto`));
      await p2.waitForTimeout(2500);
      const ov = await p2.evaluate(() => {
        const r = [...document.querySelectorAll(".plate")].filter((e) => e.style.display !== "none").flatMap((e) => [e.querySelector(".av"), e.querySelector(".nm")]);
        const inf = document.getElementById("info"); if (inf.textContent) r.push(inf);
        const top = ["title", "score"].map((i) => document.getElementById(i)); r.push(...top);
        const bx = r.map((e) => e.getBoundingClientRect());
        const hit = [];
        for (let i = 0; i < bx.length; i++) for (let j = i + 1; j < bx.length; j++) { const a = bx[i], b = bx[j];
          if (a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2 && r[i].parentNode !== r[j].parentNode) hit.push((r[i].id || r[i].className) + "/" + (r[j].id || r[j].className)); }
        return hit;
      });
      if (ov.length) bad(g, `${w}×${h} überlappt: ${ov.slice(0, 3).join(", ")}`);
      await p2.close();
    }
  }
  return out;
}

const browser = await chromium.launch();
const t0 = Date.now();
const nS = await playMany(browser, "Skat", "skat", SKAT_HOOK, SKAT_CFG);
const nD = await playMany(browser, "Doppelkopf", "doko", DOKO_HOOK, null);
await layout(browser, "Skat", "skat", SKAT_CFG);
await layout(browser, "Doppelkopf", "doko", null);
const nK = await karten(browser);
await browser.close();

console.log(`Selbsttest: ${nS} Skat- und ${nD} Doppelkopf-Partien, Kartenspiele ${JSON.stringify(nK)}, 4 Bildschirmgrößen, ${Math.round((Date.now() - t0) / 1000)} s`);
if (problems.length) { console.log(`✗ ${problems.length} Probleme:\n- ` + problems.join("\n- ")); process.exit(1); }
console.log("✓ keine Probleme gefunden");
