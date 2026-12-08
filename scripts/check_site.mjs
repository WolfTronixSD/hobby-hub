// Sanity checks for Wolfie's Hobby Hub. Run: node scripts/check_site.mjs
// Fails (exit 1) on broken data so a bad edit never reaches the live site.
import { existsSync, readFileSync } from "node:fs";

const read = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const errors = [];
const fail = (msg) => errors.push(msg);

const load = (file, names) => new Function(read(file) + `\nreturn { ${names} };`)();
const { APP_VERSION, CHANGELOG } = load("version.js", "APP_VERSION, CHANGELOG");
const { HOBBIES } = load("data.js", "HOBBIES");

// Version is consistent everywhere
if (CHANGELOG[0].version !== APP_VERSION) fail(`CHANGELOG top is ${CHANGELOG[0].version}, APP_VERSION is ${APP_VERSION}`);
const html = read("index.html");
const busts = [...html.matchAll(/\?v=([\d.]+)/g)].map((m) => m[1]);
if (busts.length < 4 || busts.some((v) => v !== APP_VERSION)) fail(`index.html ?v= params ${busts.join(",")} should all be ${APP_VERSION}`);
if (!read("CHANGELOG.md").includes(APP_VERSION)) fail(`CHANGELOG.md has no entry for ${APP_VERSION}`);
if (!read("sw.js").includes(`hobby-hub-${APP_VERSION}`)) fail(`sw.js CACHE name should be hobby-hub-${APP_VERSION}`);

// Hobby data is complete
const ids = new Set();
const leaves = [];
const checkUrl = (where, url) => { if (!/^https:\/\/\S+$/.test(url || "")) fail(`${where}: bad URL ${url}`); };
const checkLeaf = (h, path) => {
  for (const k of ["id", "name", "icon"]) if (!h[k]) fail(`${path}: missing ${k}`);
  for (const k of ["podcasts", "youtube", "newsSources"]) {
    if (!Array.isArray(h[k]) || !h[k].length) { fail(`${path}: ${k} is empty`); continue; }
    h[k].forEach((x, i) => { if (!x.name) fail(`${path}.${k}[${i}]: missing name`); checkUrl(`${path}.${k}[${i}]`, x.url); });
  }
  (h.events || []).forEach((ev, i) => {
    if (!ev.name || !ev.place) fail(`${path}.events[${i}]: missing name or place`);
    if (!ev.recur && !/^\d{4}-\d{2}-\d{2}$/.test(ev.date || "")) fail(`${path}.events[${i}]: bad date ${ev.date}`);
    checkUrl(`${path}.events[${i}]`, ev.url);
  });
  leaves.push(h.id);
};
for (const h of HOBBIES) {
  for (const x of [h, ...(h.subs || [])]) {
    if (ids.has(x.id)) fail(`duplicate id ${x.id}`);
    ids.add(x.id);
  }
  if (!h.accent) fail(`${h.id}: missing accent`);
  if (h.subs) h.subs.forEach((s) => checkLeaf(s, `${h.id}/${s.id}`));
  else checkLeaf(h, h.id);
}

// Offline: every file the service worker saves at install must exist, or the install fails and the hub never works offline
const swSrc = read("sw.js");
const swFiles = [...(swSrc.match(/const PRECACHE = \[([^\]]*)\]/) || ["", ""])[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const swVersioned = [...((swSrc.match(/\.\.\.\[([^\]]*)\]\.map/) || ["", ""])[1].matchAll(/"([^"]+)"/g))].map((m) => m[1]);
if (!swFiles.length) fail("sw.js: PRECACHE list not found");
for (const f of [...swFiles, ...swVersioned]) if (f !== "./" && !existsSync(new URL("../" + f, import.meta.url))) fail(`sw.js PRECACHE: ${f} is not in the repo`);
for (const f of swVersioned) if (!html.includes(`${f}?v=`)) fail(`sw.js precaches ${f}, but index.html doesn't load it`);
for (const m of html.matchAll(/<script src="([^"?]+)\?v=/g)) if (!swVersioned.includes(m[1])) fail(`index.html loads ${m[1]}, but sw.js doesn't precache it`);

// My apps: unique ids, colors, and links that are https or a folder in this repo
const { APPS } = load("apps.js", "APPS");
const appIds = new Set();
APPS.forEach((a, i) => {
  const where = `apps.js[${i}] ${a.id || "?"}`;
  for (const k of ["id", "name", "sub", "color", "emoji", "url"]) if (!a[k]) fail(`${where}: missing ${k}`);
  if (appIds.has(a.id)) fail(`${where}: duplicate id`);
  appIds.add(a.id);
  if (!/^#[0-9a-f]{3,8}$/i.test(a.color || "")) fail(`${where}: bad color ${a.color}`);
  for (const k of ["url", "img"]) {
    const u = a[k];
    if (!u || /^https:\/\/\S+$/.test(u)) continue;
    if (/^[a-z]+:/i.test(u) || u.startsWith("/")) fail(`${where}: ${k} must be https or a relative path, got ${u}`);
    else if (!existsSync(new URL("../" + u.replace(/[?#].*$/, "") + (u.endsWith("/") ? "index.html" : ""), import.meta.url))) fail(`${where}: ${k} ${u} is not in the repo`);
  }
});

// Every page has a news feed configured
const feeds = read("scripts/fetch_news.py");
for (const id of leaves) if (!feeds.includes(`"${id}":`)) fail(`scripts/fetch_news.py has no feeds for "${id}"`);

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n  ` + errors.join("\n  "));
  process.exit(1);
}
console.log(`✓ v${APP_VERSION}: ${HOBBIES.length} hobbies, ${leaves.length} pages, ${APPS.length} apps, all checks passed`);
