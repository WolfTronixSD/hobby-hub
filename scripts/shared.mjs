// Gemeinsamer Code von Skat (skat/index.html) und Doppelkopf (doko/index.html).
// Jeder Block steht in beiden Dateien zwischen /* @shared:NAME begin … */ und /* @shared:NAME end */
// und als Quelle in shared/NAME.js bzw. .css. Beide Spiele bleiben eigenständige Einzeldateien.
//
//   node scripts/shared.mjs            prüfen: sind beide Spiele gleich der Quelle?
//   node scripts/shared.mjs sync       Quelle in beide Spiele schreiben (nach Änderung in shared/)
//   node scripts/shared.mjs from skat  in Skat geänderte Blöcke übernehmen (Quelle + Doppelkopf); ebenso "from doko"
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (f) => readFileSync(new URL(f, root), "utf8");
const write = (f, s) => writeFileSync(new URL(f, root), s);
const GAMES = { skat: "skat/index.html", doko: "doko/index.html" };
const files = readdirSync(new URL("shared/", root)).filter((f) => /\.(js|css)$/.test(f)).sort();

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const re = (name) => new RegExp(`(/\\* @shared:${esc(name)} begin[^\\n]*\\*/\\n)([\\s\\S]*?)(/\\* @shared:${esc(name)} end \\*/)`);
const get = (html, name) => { const m = html.match(re(name)); return m ? m[2] : null; };
const put = (html, name, body) => html.replace(re(name), (_, a, __, c) => a + body + c);

export function checkShared() {
  const errors = [];
  for (const f of files) {
    const name = f.replace(/\.(js|css)$/, ""), src = read("shared/" + f);
    for (const [g, path] of Object.entries(GAMES)) {
      const body = get(read(path), name);
      if (body === null) errors.push(`${path}: Block @shared:${name} fehlt`);
      else if (body !== src) errors.push(`${path}: Block @shared:${name} weicht von shared/${f} ab – nur in einem Spiel geändert? (node scripts/shared.mjs from ${g})`);
    }
  }
  return errors;
}

const mode = process.argv[2];
if (import.meta.url === `file://${process.argv[1]}`) {
  if (mode === "sync" || mode === "from") {
    const from = process.argv[3];
    if (mode === "from" && !GAMES[from]) { console.error("from skat | from doko"); process.exit(2); }
    const html = Object.fromEntries(Object.entries(GAMES).map(([g, p]) => [g, read(p)]));
    let n = 0;
    for (const f of files) {
      const name = f.replace(/\.(js|css)$/, "");
      let src = read("shared/" + f);
      if (mode === "from") { const b = get(html[from], name); if (b !== null && b !== src) { src = b; write("shared/" + f, src); n++; } }
      for (const g of Object.keys(GAMES)) if (get(html[g], name) !== null) html[g] = put(html[g], name, src);
    }
    for (const [g, p] of Object.entries(GAMES)) write(p, html[g]);
    console.log(mode === "from" ? `${n} Block/Blöcke aus ${from} übernommen, beide Spiele abgeglichen` : "beide Spiele mit shared/ abgeglichen");
  }
  const errs = checkShared();
  if (errs.length) { console.log("✗ " + errs.join("\n✗ ")); process.exit(1); }
  console.log(`✓ ${files.length} gemeinsame Blöcke in Skat und Doppelkopf gleich`);
}
