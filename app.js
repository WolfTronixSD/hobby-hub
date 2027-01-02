(() => {
  const root = document.documentElement;
  const $ = (sel) => document.querySelector(sel);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const params = new URLSearchParams(location.hash.slice(1));
  let hobbyId = params.get("h") || store.get("hobby") || HOBBIES[0].id;
  let tab = params.get("t") || store.get("tab") || "podcasts";
  let subId = params.get("s") || store.get("sub") || "";
  let news = null;

  // Theme
  const savedTheme = store.get("theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  const syncThemeBtn = () => {
    const dark = (root.dataset.theme || "dark") === "dark";
    $("#themeBtn").textContent = dark ? "🌙" : "☀️";
  };
  $("#themeBtn").addEventListener("click", () => {
    const cur = root.dataset.theme || "dark";
    root.dataset.theme = cur === "dark" ? "light" : "dark";
    store.set("theme", root.dataset.theme);
    syncThemeBtn();
  });
  syncThemeBtn();

  // My apps: each opens in its own named tab so several run side by side; ✏️ Edit lets you remove or bring back buttons
  const HUB_BASE = new URL(".", location.href).href.replace(/[?#].*$/, "");
  const fromHomeApp = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  const appNav = $("#appNav");
  const appsEditBtn = $("#appsEdit");
  const appsHidden = $("#appsHidden");
  const appsToast = $("#appsToast");
  let hiddenApps = [];
  try { hiddenApps = JSON.parse(store.get("hiddenApps") || "[]"); } catch {}
  if (!Array.isArray(hiddenApps)) hiddenApps = [];
  let editingApps = false;
  let toastTimer = 0;
  const saveHidden = () => store.set("hiddenApps", JSON.stringify(hiddenApps));
  // Wolf Ironman: open with the saved sync code, so every way of opening it shows the synced workouts
  const ironCode = () => (store.get("ironSync") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const appUrl = (a) => (a.id === "ironman" && /^[A-Z2-9]{16}$/.test(ironCode()) ? `${a.url}#sync=${ironCode()}&auto=1` : a.url);
  const appIcon = (a) => a.img
    ? `<img src="${esc(a.img)}" alt="" width="44" height="44" data-emoji="${esc(a.emoji)}">`
    : `<span class="app-ic">${a.emoji}</span>`;
  const renderApps = () => {
    const shown = APPS.filter((a) => !hiddenApps.includes(a.id));
    appNav.classList.toggle("editing", editingApps);
    appNav.innerHTML = shown.map((a) => `
      <div class="app-wrap">
        <a class="app-btn" href="${esc(appUrl(a))}" target="hub-${a.id}" data-id="${a.id}" style="--c:${a.color}">
          ${appIcon(a)}
          <span><b>${esc(a.name)}</b><small>${esc(a.sub)}</small></span><span class="go">↗</span>
        </a>
        <button class="app-x" data-id="${a.id}" aria-label="Remove ${esc(a.name)}">✕</button>
      </div>`).join("") || `<p class="apps-empty">All buttons removed. Tap ✏️ Edit to bring them back.</p>`;
    appNav.querySelectorAll("img[data-emoji]").forEach((img) => img.addEventListener("error", () => {
      img.replaceWith(Object.assign(document.createElement("span"), { className: "app-ic", textContent: img.dataset.emoji }));
    }, { once: true }));
    const gone = APPS.filter((a) => hiddenApps.includes(a.id));
    appsHidden.hidden = !editingApps || !gone.length;
    appsHidden.innerHTML = `<small>Removed, tap to bring back:</small>` + gone.map((a) =>
      `<button class="app-restore" data-id="${a.id}" style="--c:${a.color}">${a.emoji} ${esc(a.name)} ↩</button>`).join("");
    appsEditBtn.textContent = editingApps ? "✅ Done" : "✏️ Edit";
    appsEditBtn.setAttribute("aria-pressed", String(editingApps));
    fitAppNames();
  };
  // Long one-word names (Superlearning, CookingMaster) shrink to fit their button instead of spilling over the edge
  function fitAppNames() {
    appNav.querySelectorAll(".app-btn b").forEach((b) => {
      b.style.fontSize = "";
      if (!b.clientWidth) return;
      let fs = parseFloat(getComputedStyle(b).fontSize);
      const min = fs * 0.62;
      while (fs > min && b.scrollWidth > b.clientWidth + 0.5) {
        fs -= 0.5; b.style.fontSize = fs + "px";
      }
    });
  }
  let fitTimer = 0;
  addEventListener("resize", () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitAppNames, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAppNames);
  const appsToastMsg = (html) => {
    appsToast.innerHTML = html;
    appsToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { appsToast.hidden = true; }, 6000);
  };
  appsEditBtn.addEventListener("click", () => { editingApps = !editingApps; renderApps(); });
  appNav.addEventListener("click", (e) => {
    const x = e.target.closest(".app-x");
    if (x) {
      const app = APPS.find((a) => a.id === x.dataset.id);
      if (!app || hiddenApps.includes(app.id)) return;
      hiddenApps.push(app.id);
      saveHidden();
      renderApps();
      appsToastMsg(`🗑️ ${esc(app.name)} removed <button class="apps-undo" data-id="${app.id}">Undo</button>`);
      return;
    }
    // While editing, taps on a button don't open the app
    const link = e.target.closest(".app-btn");
    if (!link) return;
    if (editingApps) { e.preventDefault(); return; }
    // Apps with a native iPhone/Android app (Claude): open the app, where you stay logged in.
    // If it isn't installed the page stays visible, so offer the website instead.
    const native = APPS.find((a) => a.id === link.dataset.id)?.appLink;
    if (native && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
      e.preventDefault();
      location.href = native;
      setTimeout(() => {
        if (document.visibilityState !== "visible") return;
        const web = fromHomeApp ? "x-safari-" + link.href : link.href;
        appsToastMsg(`App didn't open. <a class="apps-undo apps-open" href="${esc(web)}" target="${esc(link.target)}">Open the website</a>`);
      }, 1500);
      return;
    }
    // Hub installed on the iPhone home screen: links would open in a browser sheet inside the hub,
    // which iOS closes (and silences WRadio) when the hub closes. Hand them to real Safari instead,
    // where each app keeps running in its own tab.
    // Note: WRadio, GoldRabbit, Morse and NAV live on the same github.io site as the hub, so test the hub's own
    // folder, not the origin; anything outside /hobby-hub/ goes to Safari.
    if (fromHomeApp && /^https:\/\//.test(link.href) && !link.href.startsWith(HUB_BASE)) {
      e.preventDefault();
      const app = APPS.find((a) => a.id === link.dataset.id);
      location.href = "x-safari-" + link.href;
      setTimeout(() => {
        if (document.visibilityState !== "visible") return;
        appsToastMsg(`Safari didn't open. <a class="apps-undo apps-open" href="${esc(link.href)}" target="${esc(link.target)}">Open ${esc(app?.name || "app")} here</a>`);
      }, 1500);
    }
  });
  // Long press on a button also starts edit mode, like the iPhone home screen
  let pressTimer = 0;
  appNav.addEventListener("pointerdown", (e) => {
    if (editingApps || !e.target.closest(".app-btn")) return;
    pressTimer = setTimeout(() => {
      pressTimer = 0;
      editingApps = true;
      renderApps();
      try { navigator.vibrate?.(15); } catch {}
    }, 650);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((t) => appNav.addEventListener(t, () => clearTimeout(pressTimer)));
  appNav.addEventListener("contextmenu", (e) => { if (e.target.closest(".app-btn")) e.preventDefault(); });
  const restoreApp = (id) => {
    hiddenApps = hiddenApps.filter((x) => x !== id);
    saveHidden();
    renderApps();
  };
  appsHidden.addEventListener("click", (e) => {
    const b = e.target.closest(".app-restore");
    if (b) restoreApp(b.dataset.id);
  });
  appsToast.addEventListener("click", (e) => {
    const b = e.target.closest(".apps-undo");
    if (!b) return;
    if (!b.classList.contains("apps-open")) restoreApp(b.dataset.id);
    appsToast.hidden = true;
  });
  renderApps();

  // Hobby buttons
  const hobbyNav = $("#hobbyNav");
  hobbyNav.innerHTML = HOBBIES.map((h) => `
    <button class="hobby" data-id="${h.id}" style="--c:${h.accent}" title="${esc(h.tagline)}">
      <span class="emoji">${h.icon}</span><b>${esc(h.name)}</b>
    </button>`).join("");
  const nh = HOBBIES.length;
  hobbyNav.style.setProperty("--hcols", [8, 9, 7, 6].reduce((best, c) => ((c - nh % c) % c < (best - nh % best) % best ? c : best)));
  hobbyNav.addEventListener("click", (e) => {
    const b = e.target.closest(".hobby");
    if (b) {
      const changed = hobbyId !== b.dataset.id;
      hobbyId = b.dataset.id;
      const picked = HOBBIES.find((x) => x.id === hobbyId);
      if (changed && picked && picked.defaultTab) tab = picked.defaultTab;
      else if (tab === "history") tab = "podcasts";
      render();
      const target = $("#subNav").hidden ? $("#tabNav") : $("#subNav");
      if (target.getBoundingClientRect().top > innerHeight * 0.6) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  $("#subNav").addEventListener("click", (e) => {
    const b = e.target.closest(".sub");
    if (b) { subId = b.dataset.id; if (tab === "history") tab = "podcasts"; render(); }
  });
  $("#tabNav").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-tab]");
    if (b) { tab = b.dataset.tab; render(); }
  });

  const podcastCard = (p, i) => {
    const q = encodeURIComponent(p.name);
    // A direct Apple show page lists the newest episodes first; a search lists old ones.
    // p.apple holds the show page; older entries put it in p.url instead.
    const isApple = (u) => /^https:\/\/podcasts\.apple\.com\/[a-z]{2}\/podcast\//.test(u || "");
    const urlIsApple = isApple(p.url);
    const applePage = isApple(p.apple) ? p.apple : urlIsApple ? p.url : "";
    const apple = applePage || `https://podcasts.apple.com/us/search?term=${q}`;
    return `
    <div class="card podcast">
      <div class="rank">${i + 1}</div>
      <div class="body">
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="listen">
          <a href="${esc(apple)}" target="_blank" rel="noopener">🎵 Apple</a>
          <a href="https://open.spotify.com/search/${q}/podcasts" target="_blank" rel="noopener">🟢 Spotify</a>
          ${urlIsApple || !p.url ? "" : `<a href="${esc(p.url)}" target="_blank" rel="noopener">🌐 Website</a>`}
        </div>
      </div>
    </div>`;
  };

  const ytCard = (y, i) => `
    <a class="card yt" href="${esc(y.url)}" target="_blank" rel="noopener">
      <div class="rank">${i + 1}</div>
      <div class="body"><h3>${esc(y.name)}</h3><p>${esc(y.desc)}</p></div>
      <span class="go">›</span>
    </a>`;

  const timeAgo = (iso) => {
    const d = new Date(iso);
    if (isNaN(d)) return "";
    const mins = Math.round((Date.now() - d) / 60000);
    if (mins < 60) return `${Math.max(mins, 1)}m ago`;
    const hrs = Math.round(mins / 60);
    if (hrs < 48) return `${hrs}h ago`;
    return `${Math.round(hrs / 24)}d ago`;
  };

  const newsView = (h) => {
    const stale = !!(news && news.updated && Date.now() - new Date(news.updated) > 12 * 3600 * 1000);
    const items = news && news.topics && news.topics[h.id] ? news.topics[h.id] : [];
    const list = items.length
      ? `<div class="grid">${items.slice(0, 20).map((n, i) => `
          <a class="card news-item" href="${esc(n.link)}" target="_blank" rel="noopener" data-topic="${esc(h.id)}" data-i="${i}">
            <div class="body">
              <div class="src">${esc(n.source)}${n.date ? " · " + timeAgo(n.date) : ""}</div>
              <h3>${esc(n.title)}</h3>
            </div>
            <span class="go">${quietOn() ? "📖" : "›"}</span>
          </a>`).join("")}</div>`
      : `<p class="empty">${news === null ? "Loading headlines…" : "Headlines will appear here after the first automatic update. Use the sources below meanwhile."}</p>`;
    return `
      <div class="section-title"><h2>Latest headlines</h2><span>${news && news.updated ? "Updated " + timeAgo(news.updated) : ""}</span></div>
      <button class="quiet-toggle" id="quietToggle" aria-pressed="${quietOn()}">${quietOn()
        ? "🛡️ Quiet reader ON: text only, no ads, popups or sound"
        : "🌐 Quiet reader OFF: headlines open the full website"}</button>
      ${stale ? `<p class="notice">⚠️ These headlines are more than 12 hours old${navigator.onLine ? "" : " (you are offline)"}. Tap a source below for the latest.</p>` : ""}
      ${list}
      <div class="section-title"><h2>News sources</h2></div>
      <div class="sources">${h.newsSources.map((s) => `<a class="source" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`).join("")}</div>`;
  };

  // Quiet reader: shows a headline's article as plain text inside the app, so the news site's
  // ads, popups and autoplay videos never load. Text comes from the free Jina Reader (r.jina.ai).
  const quietOn = () => store.get("quiet") !== "off";
  const READER = "https://r.jina.ai/";
  const mdToHtml = (md) => {
    const keep = [];
    const lines = md
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")              // images
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")           // links -> their text
      .replace(/\*\*|__/g, "")
      .split("\n");
    let para = [];
    const flush = () => {
      const t = para.join(" ").replace(/\s+/g, " ").trim();
      para = [];
      if (!t) return;
      const head = t.match(/^#{1,6}\s+(.*)/);
      if (head) keep.push(`<h3>${esc(head[1])}</h3>`);
      else if (t.length >= 60 || /[.!?…"”]$/.test(t)) keep.push(`<p>${esc(t.replace(/^[*+-]\s+/, ""))}</p>`);
    };
    lines.forEach((l) => {
      if (/^\s*([=\-*_]\s*){3,}$/.test(l)) {         // rules and setext underlines
        if (/^=+$/.test(l.trim()) && para.length) para[0] = "## " + para[0];
        return flush();
      }
      if (!l.trim() || /^\s*([*+-]|\d+\.)\s/.test(l) || /^#/.test(l)) flush();
      if (l.trim()) para.push(l.trim());
      if (/^#/.test(l)) flush();
    });
    flush();
    return keep.join("");
  };
  const readerBackdrop = $("#readerBackdrop");
  let readerReq = 0;
  const closeReader = () => { readerBackdrop.hidden = true; readerReq++; document.body.classList.remove("no-scroll"); };
  const openReader = (n) => {
    const id = ++readerReq;
    $("#readerSrc").textContent = n.source + (n.date ? " · " + timeAgo(n.date) : "");
    $("#readerTitle").textContent = n.title;
    $("#readerSite").href = n.link;
    const body = $("#readerBody");
    const teaser = n.summary ? `<p class="reader-teaser">${esc(n.summary)}</p>` : "";
    body.innerHTML = teaser + `<p class="empty">Loading the article text…</p>`;
    readerBackdrop.hidden = false;
    readerBackdrop.scrollTop = 0;
    document.body.classList.add("no-scroll");
    const ctl = "AbortController" in window ? new AbortController() : null;
    const timer = setTimeout(() => ctl && ctl.abort(), 25000);
    fetch(READER + n.link, ctl ? { signal: ctl.signal } : {})
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(r.status))))
      .then((txt) => {
        if (id !== readerReq) return;
        const md = txt.includes("Markdown Content:") ? txt.split("Markdown Content:").slice(1).join("Markdown Content:") : txt;
        const html = mdToHtml(md);
        if (html.replace(/<[^>]+>/g, "").length < 280) throw new Error("too short");
        body.innerHTML = html;
      })
      .catch(() => {
        if (id !== readerReq) return;
        body.innerHTML = teaser + `<p class="notice">The text version of this story isn't available (some sites block it or need a subscription). Tap <b>Open site</b> to read it on the website.</p>`;
      })
      .finally(() => clearTimeout(timer));
  };
  $("#content").addEventListener("click", (e) => {
    if (e.target.closest("#quietToggle")) {
      store.set("quiet", quietOn() ? "off" : "on");
      return render();
    }
    const a = e.target.closest("a.news-item");
    if (!a || !quietOn()) return;
    const n = news && news.topics && (news.topics[a.dataset.topic] || [])[+a.dataset.i];
    if (!n) return;
    e.preventDefault();
    openReader(n);
  });
  $("#readerClose").addEventListener("click", closeReader);
  $("#readerClose2").addEventListener("click", closeReader);
  $("#readerSite").addEventListener("click", () => setTimeout(closeReader, 300));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !readerBackdrop.hidden) closeReader(); });

  // Weather: Open-Meteo (free, no key) plus an approximate location from the IP address
  const WX = {
    0: ["☀️", "Clear"], 1: ["🌤️", "Mostly clear"], 2: ["⛅", "Partly cloudy"], 3: ["☁️", "Cloudy"],
    45: ["🌫️", "Fog"], 48: ["🌫️", "Fog"], 51: ["🌦️", "Drizzle"], 53: ["🌦️", "Drizzle"], 55: ["🌦️", "Drizzle"],
    56: ["🌧️", "Freezing drizzle"], 57: ["🌧️", "Freezing drizzle"], 61: ["🌧️", "Light rain"], 63: ["🌧️", "Rain"],
    65: ["🌧️", "Heavy rain"], 66: ["🌧️", "Freezing rain"], 67: ["🌧️", "Freezing rain"], 71: ["🌨️", "Light snow"],
    73: ["🌨️", "Snow"], 75: ["❄️", "Heavy snow"], 77: ["🌨️", "Snow"], 80: ["🌦️", "Showers"], 81: ["🌧️", "Showers"],
    82: ["⛈️", "Heavy showers"], 85: ["🌨️", "Snow showers"], 86: ["🌨️", "Snow showers"], 95: ["⛈️", "Thunderstorm"],
    96: ["⛈️", "Thunderstorm, hail"], 99: ["⛈️", "Thunderstorm, hail"]
  };
  const wxIcon = (code, isDay = 1) => {
    const w = WX[code] || ["🌡️", ""];
    return code <= 1 && !isDay ? ["🌙", code === 0 ? "Clear night" : w[1]] : w;
  };
  const deg = (v) => (v == null ? "–" : Math.round(v) + "°");
  const degC = (f) => (f == null ? "–" : Math.round((f - 32) * 5 / 9) + "°");
  const degFC = (f) => `${deg(f)}F / ${degC(f)}C`;
  const cacheGet = (k, maxAge) => {
    try { const v = JSON.parse(store.get(k)); if (v && (maxAge == null || Date.now() - v.t < maxAge)) return v.d; } catch {}
    return null;
  };
  const cacheSet = (k, d) => store.set(k, JSON.stringify({ t: Date.now(), d }));
  const getJSON = (url, ms = 6000) => {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), ms);
    return fetch(url, { signal: ctl.signal })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .finally(() => clearTimeout(timer));
  };

  async function ipLocation() {
    const hit = cacheGet("ipLoc", 6 * 3600e3);
    if (hit) return hit;
    const tries = [
      ["https://get.geojs.io/v1/ip/geo.json", (j) => ({ name: j.city || j.region, lat: +j.latitude, lon: +j.longitude })],
      ["https://ipapi.co/json/", (j) => ({ name: j.city || j.region, lat: +j.latitude, lon: +j.longitude })]
    ];
    for (const [url, pick] of tries) {
      try {
        const loc = pick(await getJSON(url));
        if (isFinite(loc.lat) && isFinite(loc.lon) && (loc.lat || loc.lon)) {
          loc.name = loc.name || "Your area";
          cacheSet("ipLoc", loc);
          return loc;
        }
      } catch {}
    }
    return cacheGet("ipLoc");
  }

  async function getWeather(lat, lon) {
    const key = `wx3:${lat.toFixed(2)},${lon.toFixed(2)}`;
    const hit = cacheGet(key, 20 * 60e3);
    if (hit) return hit;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      "&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,visibility,is_day" +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset" +
      "&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto&forecast_days=5";
    try {
      const d = await getJSON(url);
      if (!d.current || !d.daily) throw new Error("bad data");
      cacheSet(key, d);
      return d;
    } catch (e) {
      const old = cacheGet(key);
      if (old) return { ...old, stale: true };
      throw e;
    }
  }

  // Visibility comes in meters (or feet); show statute miles like an aviation report, "10+ mi" when it's wide open
  const visMi = (d) => {
    const v = d.current && d.current.visibility;
    if (v == null) return null;
    const unit = (d.current_units && d.current_units.visibility) || "m";
    const mi = unit === "ft" ? v / 5280 : v / 1609.34;
    return mi >= 10 ? "10+ mi" : mi >= 3 ? Math.round(mi) + " mi" : (Math.round(mi * 10) / 10) + " mi";
  };

  // Water temperature: Open-Meteo Marine (sea surface). Inland spots have no sea data, so also try a few points
  // to the west and use the first one that has water, but only within ~30 miles of the coast. Inland (Tempe) shows nothing.
  async function getWater(lat, lon) {
    const key = `sst2:${lat.toFixed(2)},${lon.toFixed(2)}`;
    const hit = cacheGet(key, 60 * 60e3);
    if (hit) return hit;
    const offs = [0, 0.1, 0.2, 0.3, 0.45];
    const url = "https://marine-api.open-meteo.com/v1/marine?latitude=" + offs.map(() => lat.toFixed(3)).join(",") +
      "&longitude=" + offs.map((o) => (lon - o).toFixed(3)).join(",") +
      "&current=sea_surface_temperature,wave_height&temperature_unit=fahrenheit&length_unit=imperial&timezone=auto";
    try {
      let j = await getJSON(url);
      if (!Array.isArray(j)) j = [j];
      const hitPt = j.find((x) => x && x.current && x.current.sea_surface_temperature != null);
      const w = { f: hitPt ? hitPt.current.sea_surface_temperature : null, wave: hitPt ? hitPt.current.wave_height : null };
      cacheSet(key, w);
      return w;
    } catch {
      return cacheGet(key) || { f: null, wave: null };
    }
  }

  // Underwater visibility has no live numbers anywhere; the Scripps Pier cam shows it (pilings at known distances).
  // Wave height is a rough clue: small surf usually means clearer water.
  const PIER_CAM = "https://coollab.ucsd.edu/pierviz/";
  const waveTxt = (ft) => (ft == null ? "" : (ft < 1 ? "<1" : Math.round(ft)) + " ft");
  const clarityHint = (ft) => (ft == null ? "" : ft < 2 ? "calm, often clearer" : ft < 4 ? "moderate" : "rough, often murky");

  // Sunrise/sunset come as local clock times ("2026-10-13T06:52"); show them as 6:52 AM without time zone shifts.
  const clock = (iso) => {
    const m = /T(\d\d):(\d\d)/.exec(iso || "");
    if (!m) return "–";
    const h = +m[1];
    return `${h % 12 || 12}:${m[2]} ${h < 12 ? "AM" : "PM"}`;
  };
  // Moon phase from the mean synodic month, counted from the new moon of 6 Jan 2000 18:14 UTC
  const moon = (when = Date.now()) => {
    const len = 29.530588853;
    const age = ((((when - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % len) + len) % len;
    const lit = Math.round((1 - Math.cos((2 * Math.PI * age) / len)) / 2 * 100);
    // new, first quarter, full and last quarter get about a day either side; the in-between phases fill the rest
    const q = (age / len) * 4, near = Math.abs(q - Math.round(q)) * len / 4 < 1;
    const [icon, name] = near
      ? [["🌑", "New moon"], ["🌓", "First quarter"], ["🌕", "Full moon"], ["🌗", "Last quarter"], ["🌑", "New moon"]][Math.round(q)]
      : [["🌒", "Waxing crescent"], ["🌔", "Waxing gibbous"], ["🌖", "Waning gibbous"], ["🌘", "Waning crescent"]][Math.floor(q)];
    return { icon, name, lit };
  };
  const sunMoonLine = (dy) => {
    const mo = moon();
    const sun = dy.sunrise ? `🌅 ${clock(dy.sunrise[0])} · 🌇 ${clock(dy.sunset[0])} · ` : "";
    return `${sun}${mo.icon} ${mo.name}`;
  };

  const forecastUrl = (w) => `https://forecast.weather.gov/MapClick.php?lat=${w.lat}&lon=${w.lon}`;

  // Location for the home weather: GPS if the user turned it on with 📍, otherwise a guess from the IP address
  const gpsLoc = () => cacheGet("gpsLoc");
  async function placeName(lat, lon) {
    try {
      const j = await getJSON(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
      return j.city || j.locality || j.principalSubdivision || "My location";
    } catch { return "My location"; }
  }
  function useGps() {
    const btn = $("#wxLoc");
    if (gpsLoc()) {
      // Already on: tapping again switches back to the IP-based guess
      store.set("gpsLoc", "");
      btn.classList.remove("on");
      homeWeather();
      return;
    }
    if (!navigator.geolocation) return;
    btn.textContent = "⏳";
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = +pos.coords.latitude.toFixed(3), lon = +pos.coords.longitude.toFixed(3);
      cacheSet("gpsLoc", { name: await placeName(lat, lon), lat, lon, gps: true });
      btn.textContent = "📍";
      homeWeather();
    }, () => {
      btn.textContent = "📍";
      alert("Location is off for this site. On iPhone: Settings > Privacy & Security > Location Services > Safari Websites > While Using.");
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 30 * 60e3 });
  }
  $("#wxLoc").addEventListener("click", useGps);

  // Local time and UTC, updated every second
  function tickClocks() {
    const now = new Date();
    const two = (n) => String(n).padStart(2, "0");
    const h = now.getHours();
    $("#clkLocal").textContent = `${h % 12 || 12}:${two(now.getMinutes())}:${two(now.getSeconds())} ${h < 12 ? "AM" : "PM"}`;
    const zone = (now.toLocaleTimeString("en-US", { timeZoneName: "short" }).split(" ").pop()) || "";
    $("#clkLocalSub").textContent = now.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }) + " · " + zone;
    $("#clkUtc").textContent = `${two(now.getUTCHours())}:${two(now.getUTCMinutes())}:${two(now.getUTCSeconds())}Z`;
    $("#clkUtcSub").textContent = now.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }) + " · Zulu";
  }
  tickClocks();
  setInterval(tickClocks, 1000);

  async function homeWeather() {
    const row = $("#wxRow"), bar = $("#wxBar"), btn = $("#wxLoc");
    let loc = gpsLoc();
    if (loc && navigator.geolocation) {
      // Refresh the GPS fix quietly when the app opens (no prompt once allowed)
      navigator.geolocation.getCurrentPosition((pos) => {
        const lat = +pos.coords.latitude.toFixed(3), lon = +pos.coords.longitude.toFixed(3);
        if (Math.abs(lat - loc.lat) + Math.abs(lon - loc.lon) > 0.05) {
          placeName(lat, lon).then((name) => { cacheSet("gpsLoc", { name, lat, lon, gps: true }); homeWeather(); });
        }
      }, () => {}, { timeout: 10000, maximumAge: 30 * 60e3 });
    }
    loc = loc || (await ipLocation()) || { name: "San Diego", lat: 32.7157, lon: -117.1611 };
    btn.classList.toggle("on", !!loc.gps);
    btn.title = loc.gps ? "Using your GPS location. Tap to switch back to automatic." : "Location is a guess from your internet connection. Tap to use GPS.";
    try {
      const [d, sea] = await Promise.all([getWeather(loc.lat, loc.lon), getWater(loc.lat, loc.lon)]);
      const water = sea.f;
      const c = d.current, dy = d.daily;
      const [ic, txt] = wxIcon(c.weather_code, c.is_day);
      const vis = visMi(d);
      const extra = [water != null ? `🌊 Water ${deg(water)}F/${degC(water)}C` : "", sea.wave != null ? `Waves ${waveTxt(sea.wave)}` : "", vis ? `👁️ Air vis ${vis}` : ""].filter(Boolean).join(" · ");
      $("#wxDive").hidden = water == null;
      bar.href = forecastUrl(loc);
      bar.innerHTML = `<span class="wx-ic">${ic}</span><b class="wx-t">${deg(c.temperature_2m)}F <small class="wx-c">${degC(c.temperature_2m)}C</small></b>
        <span class="wx-txt"><b>${loc.gps ? "📍 " : "≈ "}${esc(loc.name)}</b> · ${esc(txt)}<small>H ${deg(dy.temperature_2m_max[0])}/${degC(dy.temperature_2m_max[0])} L ${deg(dy.temperature_2m_min[0])}/${degC(dy.temperature_2m_min[0])} · 💨 ${Math.round(c.wind_speed_10m)} mph${d.stale ? " · saved" : ""}</small>${extra ? `<small>${extra}</small>` : ""}<small>${sunMoonLine(dy)}</small></span>
        <span class="go">›</span>`;
      bar.setAttribute("aria-label", `Weather in ${loc.name}: ${Math.round(c.temperature_2m)} degrees, ${txt}. Open forecast`);
      row.hidden = false;
    } catch {}
  }

  async function fillWxPanel(w) {
    const panel = () => { const el = $("#wxPanel"); return el && el.dataset.loc === w.name ? el : null; };
    try {
      const [d, sea] = await Promise.all([getWeather(w.lat, w.lon), getWater(w.lat, w.lon)]);
      const water = sea.f;
      const el = panel();
      if (!el) return;
      const c = d.current, dy = d.daily;
      const [ic, txt] = wxIcon(c.weather_code, c.is_day);
      const uv = dy.uv_index_max && dy.uv_index_max[0] != null ? ` · UV ${Math.round(dy.uv_index_max[0])}` : "";
      const days = dy.time.map((t, i) => {
        const rain = dy.precipitation_probability_max ? dy.precipitation_probability_max[i] : 0;
        const name = i === 0 ? "Today" : new Date(t + "T12:00").toLocaleDateString(undefined, { weekday: "short" });
        return `<div class="wx-day"><span>${name}</span><span class="wx-dic">${wxIcon(dy.weather_code[i])[0]}</span>
          <b>${deg(dy.temperature_2m_max[i])}<span class="wx-c">/${degC(dy.temperature_2m_max[i])}</span></b><small>${deg(dy.temperature_2m_min[i])}/${degC(dy.temperature_2m_min[i])}</small>${rain ? `<small>💧${rain}%</small>` : ""}</div>`;
      }).join("");
      el.innerHTML = `<a class="wx-now" href="${forecastUrl(w)}" target="_blank" rel="noopener">
          <span class="wx-big">${ic}</span>
          <div><div class="wx-temp">${deg(c.temperature_2m)}F <small class="wx-c">${degC(c.temperature_2m)}C</small> <span>${esc(w.name)} · ${esc(txt)}</span></div>
          <small>Feels ${degFC(c.apparent_temperature)} · 💧 ${c.relative_humidity_2m}% · 💨 ${Math.round(c.wind_speed_10m)} mph${uv}${d.stale ? " · saved copy" : ""}</small></div>
        </a>${(() => {
          const mo = moon();
          const sun = dy.sunrise ? `<div class="wx-chip"><span>🌅</span><b>${clock(dy.sunrise[0])}</b><small>Sunrise</small></div>
            <div class="wx-chip"><span>🌇</span><b>${clock(dy.sunset[0])}</b><small>Sunset</small></div>` : "";
          const vis = visMi(d);
          const wat = water != null ? `<div class="wx-chip"><span>🌊</span><b>${deg(water)}F <small class="wx-c">${degC(water)}C</small></b><small>Water</small></div>` : "";
          const vz = vis ? `<div class="wx-chip"><span>👁️</span><b>${vis}</b><small>Air visibility</small></div>` : "";
          const dive = water != null ? `<a class="wx-chip wx-chip-link" href="${PIER_CAM}" target="hub-pierviz" rel="noopener"><span>🤿</span><b>Live cam ›</b><small>Water vis${sea.wave != null ? ` · waves ${waveTxt(sea.wave)}, ${clarityHint(sea.wave)}` : ""}</small></a>` : "";
          return `<div class="wx-sky">${sun}${wat}${dive}${vz}<div class="wx-chip"><span>${mo.icon}</span><b>${mo.name}</b><small>${mo.lit}% lit</small></div></div>`;
        })()}<div class="wx-days">${days}</div>`;
    } catch {
      const el = panel();
      if (el) el.innerHTML = `<p class="empty">Live weather isn't available right now. Use the forecast links below.</p>`;
    }
  }

  // Upcoming events: past ones drop off automatically
  const lastSaturday = (y, m) => { const d = new Date(y, m + 1, 0); d.setDate(d.getDate() - ((d.getDay() + 1) % 7)); return d; };
  const eventRange = (ev, today) => {
    if (ev.recur === "last-saturday") {
      let d = lastSaturday(today.getFullYear(), today.getMonth());
      if (d < today) d = lastSaturday(today.getFullYear(), today.getMonth() + 1);
      return [d, d];
    }
    return [new Date(ev.date + "T00:00"), new Date((ev.end || ev.date) + "T00:00")];
  };
  function eventsView(h) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const day = 864e5;
    const fmt = (d) => d.toLocaleDateString(undefined, { month: "short", day: "numeric", ...(d.getFullYear() !== today.getFullYear() ? { year: "numeric" } : {}) });
    const items = h.events
      .map((ev) => ({ ev, r: eventRange(ev, today) }))
      .filter((x) => x.r[1] >= today)
      .sort((a, b) => a.r[0] - b.r[0]);
    if (!items.length) return "";
    const when = ([start, end]) => {
      const days = Math.round((start - today) / day);
      if (days <= 0) return "Happening now";
      if (days === 1) return "Tomorrow";
      if (days < 14) return `In ${days} days`;
      if (days < 60) return `In ${Math.round(days / 7)} weeks`;
      return `In ${Math.round(days / 30)} months`;
    };
    return `<div class="section-title"><h2>📅 Coming up</h2><span>${items.length} events</span></div>
      <div class="events">${items.map(({ ev, r }) => `
        <a class="card event" href="${esc(ev.url)}" target="_blank" rel="noopener">
          <div class="ev-date"><b>${r[0].toLocaleDateString(undefined, { month: "short" })}</b><span>${r[0].getDate()}</span></div>
          <div class="body">
            <div class="src">${when(r)} · ${fmt(r[0])}${+r[1] !== +r[0] ? " to " + fmt(r[1]) : ""}${ev.recur ? " (monthly)" : ""}</div>
            <h3>${esc(ev.name)}</h3>
            <p>📍 ${esc(ev.place)}<br>${esc(ev.desc)}</p>
          </div>
          <span class="go">›</span>
        </a>`).join("")}</div>
      <div class="section-title"><h2>${h.icon} Calendars and links</h2></div>`;
  }

  // ---------- Trail Picker (San Diego and Tempe MTB / Hiking pages) ----------
  // Ranks the trails in trails.js by season and the Open-Meteo forecast (incl. rain of the last 3 days for mud).
  const trailArea = (id) => Object.values(typeof TRAIL_AREAS === "undefined" ? {} : TRAIL_AREAS).find((a) => a.pages[id]);
  let trailPick = { type: null, day: 0 };

  async function trailForecast(area) {
    const key = `trailwx:${area.name}`;
    const hit = cacheGet(key, 30 * 60e3);
    if (hit) return hit;
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + area.trails.map((t) => t.lat).join(",") +
      "&longitude=" + area.trails.map((t) => t.lon).join(",") +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max,uv_index_max,sunrise" +
      "&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=auto&past_days=3&forecast_days=5";
    try {
      let j = await getJSON(url, 10000);
      if (!Array.isArray(j)) j = [j];
      const d = j.map((x) => x.daily);
      cacheSet(key, d);
      return d;
    } catch {
      const old = cacheGet(key);
      if (old) return old;
      throw new Error("no forecast");
    }
  }

  // Score 0–100 for one trail on one day. dy = Open-Meteo daily block; k = index of the day (3 past days come first)
  function scoreTrail(t, dy, k, month) {
    const R = [];
    let s = 100;
    if (t.best.includes(month)) R.push(["good", "In its best season"]);
    else if (t.ok.includes(month)) { s -= 15; R.push(["ok", "Shoulder season"]); }
    else { s -= 45; R.push(["bad", "Out of season"]); }
    const hi = dy.temperature_2m_max[k], lo = dy.temperature_2m_min[k], rainP = dy.precipitation_probability_max[k] || 0;
    const rainToday = dy.precipitation_sum[k] || 0, wind = dy.wind_speed_10m_max[k] || 0, code = dy.weather_code[k];
    const wet = dy.precipitation_sum.slice(Math.max(0, k - 3), k).reduce((a, b) => a + (b || 0), 0);
    if (hi != null) {
      const shadeCut = [1, 0.75, 0.5][t.shade];
      if (hi > 80) { s -= (hi - 80) * 2 * shadeCut; R.push([hi > 92 ? "bad" : "ok", `Hot: ${Math.round(hi)}°F, go at sunrise`]); }
      if (hi > 100) s -= 30;
      if (hi < 45) { s -= (45 - hi) * 2; R.push(["ok", `Cold: high ${Math.round(hi)}°F`]); }
      if (hi >= 55 && hi <= 80) R.push(["good", `Nice ${Math.round(hi)}°F`]);
    }
    if (t.zone === "mountain" && lo != null && lo < 33 && (rainP > 30 || [71, 73, 75, 77, 85, 86].includes(code))) { s -= 35; R.push(["bad", "Snow or ice possible"]); }
    if (code >= 95) { s -= 50; R.push(["bad", "Thunderstorms"]); }
    else if (rainP >= 60 || rainToday >= 0.1) { s -= 35; R.push(["bad", `Rain likely (${rainP}%)`]); }
    else if (rainP >= 30) { s -= 12; R.push(["ok", `Some rain risk (${rainP}%)`]); }
    if (t.mud && wet >= 0.25) { s -= 45; R.push(["bad", `${wet.toFixed(2)} in rain in the last 3 days: muddy or closed`]); }
    else if (t.mud && wet >= 0.05) { s -= 15; R.push(["ok", "A little recent rain, may be soft"]); }
    else if (wet < 0.05 && rainToday < 0.05) R.push(["good", "Dry trail"]);
    if (wind > 25 && t.zone !== "inland") { s -= 15; R.push(["ok", `Windy: ${Math.round(wind)} mph`]); }
    return { s: Math.max(0, Math.min(100, Math.round(s))), R, hi, lo, rainP, wind };
  }

  function trailPanelHtml(area, type) {
    const days = ["Today", "Tomorrow", "+2", "+3", "+4"].map((n, i) => {
      const label = i < 2 ? n : new Date(Date.now() + i * 864e5).toLocaleDateString(undefined, { weekday: "short" });
      return `<button data-tday="${i}" aria-pressed="${i === trailPick.day}">${label}</button>`;
    }).join("");
    const types = [["mtb", "🚵 MTB"], ["hike", "🥾 Hike"], ["any", "Both"]].map(([v, l]) => `<button data-ttype="${v}" aria-pressed="${v === type}">${l}</button>`).join("");
    return `<div class="trail-panel" id="trailPanel">
      <div class="trail-head"><h2>🎯 Trail Picker · ${esc(area.name)}</h2><small>Season + live forecast</small></div>
      <div class="trail-seg">${types}</div>
      <div class="trail-seg">${days}</div>
      <button class="trail-go" id="trailGo">🔎 Suggest tours</button>
      <div id="trailList"></div>
      <p class="trail-note">${esc(area.note)}</p>
    </div>`;
  }

  async function fillTrails(area, type) {
    const el = $("#trailList");
    if (!el) return;
    el.innerHTML = `<p class="empty">Checking the weather at ${area.trails.length} trails…</p>`;
    try {
      const wx = await trailForecast(area);
      const k = 3 + trailPick.day;
      const when = new Date(Date.now() + trailPick.day * 864e5);
      const month = when.getMonth() + 1;
      const list = area.trails
        .map((t, i) => ({ t, i }))
        .filter(({ t }) => type === "any" || t.type === type || t.type === "both")
        .map(({ t, i }) => ({ t, r: wx[i] && wx[i].temperature_2m_max ? scoreTrail(t, wx[i], k, month) : null, sun: wx[i] && wx[i].sunrise ? wx[i].sunrise[k] : null }))
        .filter((x) => x.r)
        .sort((a, b) => b.r.s - a.r.s);
      if (!$("#trailList")) return;
      const top = list.slice(0, 5);
      const verdict = (s) => (s >= 72 ? ["go", "Go!"] : s >= 45 ? ["maybe", "OK"] : ["nope", "Skip"]);
      el.innerHTML = top.map(({ t, r, sun }, n) => {
        const [cls, word] = verdict(r.s);
        const start = r.hi > 85 && sun ? `⏰ Start by ${clock(sun)}` : r.hi < 55 ? "⏰ Start late morning when it's warmer" : "";
        const q = encodeURIComponent(`${t.name} ${t.area}`);
        const info = t.type === "hike" ? `https://www.google.com/search?q=${encodeURIComponent(t.name + " " + t.area + " hike AllTrails")}`
          : `https://www.google.com/search?q=${encodeURIComponent(t.name + " " + t.area + " Trailforks")}`;
        return `<article class="trail ${cls}">
          <div class="trail-top"><span class="trail-rank">${n + 1}</span>
            <div class="trail-name"><b>${esc(t.name)}</b><small>${esc(t.area)} · ${t.type === "both" ? "🚵🥾" : t.type === "mtb" ? "🚵" : "🥾"} · ${esc(t.level)} · ${t.mi} mi · ${t.ft.toLocaleString()} ft</small></div>
            <div class="trail-score"><b>${word}</b><small>${r.s}</small></div></div>
          <p class="trail-tip">${esc(t.tip)}</p>
          <ul class="trail-why">${r.R.map(([c, x]) => `<li class="${c}">${esc(x)}</li>`).join("")}</ul>
          <div class="trail-meta">🌡️ ${deg(r.hi)}/${deg(r.lo)}F · 💧 ${r.rainP}% · 💨 ${Math.round(r.wind)} mph${start ? " · " + start : ""}</div>
          <div class="trail-links"><a href="https://maps.apple.com/?daddr=${t.lat},${t.lon}&q=${q}" target="_blank" rel="noopener">🗺️ Directions</a><a href="${info}" target="_blank" rel="noopener">ℹ️ Trail info</a></div>
        </article>`;
      }).join("") || `<p class="empty">No trails match.</p>`;
    } catch {
      el.innerHTML = `<p class="empty">The forecast isn't reachable right now. Try again with a signal.</p>`;
    }
  }

  function mountTrails(h) {
    const area = trailArea(h.id);
    if (!area) return;
    const type = trailPick.type || area.pages[h.id];
    const panel = $("#trailPanel");
    if (!panel) return;
    panel.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.ttype) trailPick.type = b.dataset.ttype;
      if (b.dataset.tday) trailPick.day = +b.dataset.tday;
      if (b.dataset.ttype || b.dataset.tday) {
        panel.querySelectorAll("[data-ttype]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.ttype === (trailPick.type || type)));
        panel.querySelectorAll("[data-tday]").forEach((x) => x.setAttribute("aria-pressed", +x.dataset.tday === trailPick.day));
      }
      fillTrails(area, trailPick.type || type);
    });
  }


  function render() {
    const parent = HOBBIES.find((x) => x.id === hobbyId) || HOBBIES[0];
    hobbyId = parent.id;
    let h = parent;
    const subNav = $("#subNav");
    if (parent.subs) {
      h = parent.subs.find((x) => x.id === subId) || parent.subs[0];
      subId = h.id;
      store.set("sub", subId);
      subNav.hidden = false;
      const n = parent.subs.length;
      subNav.style.setProperty("--cols", [4, 5, 3, 2].find((c) => n % c === 0) || 4);
      subNav.innerHTML = parent.subs.map((x) => `
        <button class="sub" data-id="${x.id}" aria-pressed="${x.id === subId}">
          <span class="emoji">${x.icon}</span><b>${esc(x.name)}</b>
        </button>`).join("");
    } else {
      subNav.hidden = true;
      subNav.innerHTML = "";
    }
    if (!["podcasts", "youtube", "news", "history"].includes(tab)) tab = "podcasts";
    store.set("hobby", hobbyId);
    store.set("tab", tab);
    history.replaceState(null, "", `#h=${hobbyId}&t=${tab}` + (parent.subs ? `&s=${subId}` : ""));

    root.style.setProperty("--accent", h.accent || parent.accent);
    document.querySelectorAll(".hobby").forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === hobbyId));
    document.querySelectorAll("#tabNav button").forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === tab));
    const pod = document.querySelector('#tabNav button[data-tab="podcasts"]');
    const guides = !!(h.labels && h.labels.podcasts);
    pod.innerHTML = guides ? `<span>${h.labels.icon || "📘"}</span>${esc(h.labels.podcasts)}` : "<span>🎧</span>Podcasts";

    let html;
    if (tab === "podcasts") {
      html = h.labels && h.labels.podcasts
        ? `<div class="section-title"><h2>${h.icon} Top ${h.podcasts.length} ${esc(h.name)} ${esc(h.labels.heading || h.labels.podcasts.toLowerCase())}</h2></div>
              <div class="grid">${h.podcasts.map(ytCard).join("").replace(/card yt/g, "card guide")}</div>`
        : `<div class="section-title"><h2>${h.icon} Top ${h.podcasts.length} ${esc(h.name)} podcasts</h2></div>
              <div class="grid">${h.podcasts.map(podcastCard).join("")}</div>`;
    } else if (tab === "youtube") {
      html = `<div class="section-title"><h2>${h.icon} Top ${h.youtube.length} ${esc(h.name)} YouTube picks</h2></div>
              <div class="grid">${h.youtube.map(ytCard).join("")}</div>`;
    } else if (tab === "history") {
      html = historyView();
    } else {
      html = newsView(h);
    }
    if (h.events && tab === "podcasts") {
      html = eventsView(h) + html.replace(/^\s*<div class="section-title">.*?<\/div>/s, "");
    }
    if (h.weather && tab === "podcasts") {
      html = `<div class="wx-panel" id="wxPanel" data-loc="${esc(h.weather.name)}"><p class="empty">Loading live weather…</p></div>` + html;
    }
    const tArea = tab === "podcasts" && trailArea(h.id);
    if (tArea) {
      if (trailPick.page !== h.id) trailPick = { type: null, day: 0, page: h.id };
      html = trailPanelHtml(tArea, trailPick.type || tArea.pages[h.id]) + html;
    }
    $("#content").innerHTML = html;
    if (h.weather && tab === "podcasts") fillWxPanel(h.weather);
    if (tArea) mountTrails(h);
  }

  // Release date, plus the time (24-hour, this device's time zone) for releases that recorded one.
  function releaseWhen(r) {
    if (!r.at) return r.date;
    const d = new Date(r.at);
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) + " · " + d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  }

  function historyView() {
    return `<div class="section-title"><h2>🕘 What's new</h2><span>You're on v${esc(APP_VERSION)}</span></div>
      <div class="history">${CHANGELOG.map((r, i) => `
        <article class="release${i === 0 ? " current" : ""}">
          <div class="release-head">
            <span class="vtag">v${esc(r.version)}</span>
            <h3>${esc(r.title)}</h3>
            <time>${esc(releaseWhen(r))}</time>
          </div>
          <ul>${r.changes.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        </article>`).join("")}</div>`;
  }

  const showHistory = () => { tab = "history"; render(); $("#content").scrollIntoView({ behavior: "smooth" }); };
  $("#versionBtn").textContent = "v" + APP_VERSION;
  $("#versionBtn").addEventListener("click", showHistory);
  $("#historyLink").addEventListener("click", showHistory);

  // Share
  const SITE = "https://wolftronixsd.github.io/hobby-hub/";
  const shareBackdrop = $("#shareBackdrop");
  const shareLink = () => ($("#shareHere").checked ? SITE + location.hash : SITE);
  const shareText = () => "Check out Wolfie's Hobby Hub: podcasts, YouTube and news for my hobbies. " + shareLink();
  function updateShare() {
    const url = shareLink(), text = shareText();
    $("#shareUrl").value = url;
    $("#shareSms").href = "sms:?&body=" + encodeURIComponent(text);
    $("#shareWa").href = "https://wa.me/?text=" + encodeURIComponent(text);
    $("#shareMail").href = "mailto:?subject=" + encodeURIComponent("Wolfie's Hobby Hub") + "&body=" + encodeURIComponent(text);
  }
  $("#shareNative").hidden = !navigator.share;
  $("#shareBtn").addEventListener("click", () => { updateShare(); shareBackdrop.hidden = false; });
  $("#shareHere").addEventListener("change", updateShare);
  $("#shareClose").addEventListener("click", () => { shareBackdrop.hidden = true; });
  shareBackdrop.addEventListener("click", (e) => { if (e.target === shareBackdrop) shareBackdrop.hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { shareBackdrop.hidden = true; settingsBackdrop.hidden = true; } });

  // ⚙️ Settings
  const settingsBackdrop = $("#settingsBackdrop");
  const fromHomeScreenApp = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  const fillSettings = () => {
    const on = store.get("voice") === "1";
    $("#setVoice").checked = on;
    $("#setVoiceNote").textContent = (window.SpeechRecognition || window.webkitSpeechRecognition)
      ? "Tap 🎤 and say a section, like \"ham radio\" or \"San Diego weather\"."
      : "This browser can't do voice control.";
    $("#setTabsNote").innerHTML = fromHomeScreenApp
      ? "✅ The hub is a full-screen web app, so app buttons open in real Safari. WRadio keeps playing when you close the hub. " +
        "If an app ever opens in a small panel with a ✕ inside the hub instead, tap the compass button in its corner to move it to Safari."
      : "✅ Each app opens in its own Safari tab and keeps running when you switch back here. " +
        "Note: iPhone plays sound from one page at a time, so a Morse tone will pause WRadio.";
  };
  const ironNote = () => {
    const c = ironCode();
    $("#setIronNote").textContent = !c ? "" : /^[A-Z2-9]{16}$/.test(c) ? "✅ Saved. Tap 💪 Wolf Ironman to open your synced workouts." : "That doesn't look like a sync code (16 letters and numbers).";
  };
  $("#settingsBtn").addEventListener("click", () => { fillSettings(); const c = ironCode(); $("#setIronSync").value = c ? c.match(/.{1,4}/g).join("-") : ""; ironNote(); settingsBackdrop.hidden = false; });
  $("#setIronSync").addEventListener("input", (e) => { store.set("ironSync", e.target.value.trim()); ironNote(); renderApps(); });
  $("#settingsClose").addEventListener("click", () => { settingsBackdrop.hidden = true; });
  settingsBackdrop.addEventListener("click", (e) => { if (e.target === settingsBackdrop) settingsBackdrop.hidden = true; });
  $("#setVoice").addEventListener("change", (e) => {
    store.set("voice", e.target.checked ? "1" : "0");
    $("#micBtn").hidden = !e.target.checked;
  });
  document.addEventListener("click", (e) => { if (e.target.id === "tabsHintBtn") { fillSettings(); settingsBackdrop.hidden = false; } });
  $("#shareNative").addEventListener("click", () => {
    navigator.share({ title: "Wolfie's Hobby Hub", text: "Podcasts, YouTube and news for my hobbies", url: shareLink() }).catch(() => {});
  });
  $("#shareCopy").addEventListener("click", () => {
    const btn = $("#shareCopy");
    const done = () => { btn.innerHTML = "<span>✅</span>Copied"; setTimeout(() => { btn.innerHTML = "<span>🔗</span>Copy link"; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(shareLink()).then(done, () => { $("#shareUrl").select(); });
    else $("#shareUrl").select();
  });

  // On phones, open.spotify.com search links open the Spotify app on its home screen and drop the
  // search. Use the app's own search link instead, and fall back to the web page if the app is missing.
  const mobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="https://open.spotify.com/search/"]');
    if (!a || !mobile) return;
    const query = decodeURIComponent(a.pathname.split("/")[2] || "");
    if (!query) return;
    e.preventDefault();
    const web = a.href;
    let left = false;
    const onHide = () => { left = true; };
    document.addEventListener("visibilitychange", onHide, { once: true });
    location.href = "spotify:search:" + encodeURIComponent(query);
    setTimeout(() => {
      document.removeEventListener("visibilitychange", onHide);
      if (!left && !document.hidden) location.href = web;
    }, 1800);
  });

  // Voice control: tap the mic and say a section, e.g. "ham radio", "San Diego weather" or "comedy YouTube".
  const ALIASES = {
    ham: ["ham", "amateur radio"], esp32: ["esp 32", "esp32", "esp"], garden: ["garden", "gardening"],
    computers: ["computer"], ai: ["artificial intelligence", "a i"], drones: ["drone", "drones"],
    food: ["cooking", "recipes"], printing: ["3d", "3 d", "three d", "printing"], bambu: ["bambu", "bamboo"],
    travel: ["travel", "trips", "trip"], sandiego: ["san diego"], tempe: ["tempe", "arizona"],
    flying: ["flying", "aviation", "airport", "pilot"], fitness: ["fitness", "gym"],
    comedy: ["comedy", "funny", "jokes"], meditation: ["meditation", "meditate", "relax"],
    money: ["money", "save money", "saving", "savings", "wallet"], worldnews: ["world news", "nachrichten"],
    sports: ["sport", "sports"], rf: ["rf", "r f", "rf design", "radio frequency", "microwave", "antenna design"],
    retire: ["retirement", "retire", "pension"], "ret-early": ["early retirement", "retire early"], "ret-fire": ["fire", "financial independence"],
    "ret-ss": ["social security", "medicare"], "ret-invest": ["401k", "ira", "roth", "retirement investing"], "ret-where": ["where to retire", "retire abroad"],
    "ham-events": ["hamfest", "hamfests", "convention", "conventions"], "fit-music": ["workout music", "music"],
    "fit-24h": ["24 hour", "twenty four hour"], "fit-run": ["running", "run"], "fit-lift": ["lifting", "weights"],
    "com-live": ["live comedy", "comedy shows"], "med-bowls": ["singing bowls", "bowls"], "med-binaural": ["binaural"], "med-hay": ["louise hay", "louis hay", "hay house", "affirmations"],
    "fly-atis": ["atis"], "fly-events": ["air show", "airshow", "air shows", "airshows", "flying events"], "sd-snorkel": ["snorkel", "snorkeling"],
    "sd-beer": ["beer", "brewery"], "tp-beer": ["beer", "brewery"], "sd-hh": ["happy hour", "deals", "lunch specials"], "tp-hh": ["happy hour", "deals", "lunch specials"], "sd-mtb": ["mtb", "mountain bike"], "tp-mtb": ["mtb", "mountain bike"],
    "save-tax": ["tax", "taxes", "tax savings", "tax saving", "irs", "tax refund"], "save-sites": ["nerdwallet", "nerd wallet", "wallet nerd", "wallethub", "wallet hub", "money sites", "bankrate"], "wn-de": ["germany", "german"], "sp-de": ["bundesliga", "germany", "german"]
  };
  const TABS = { podcasts: ["podcast", "podcasts", "guides", "playlists"], youtube: ["youtube", "video", "videos"], news: ["news", "headlines"] };
  const norm = (t) => " " + String(t).toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9äöüß]+/g, " ").trim() + " ";
  const has = (text, phrase) => text.includes(norm(phrase));
  const best = (text, items) => {
    let top = null;
    for (const it of items) for (const ph of it.phrases) {
      if (has(text, ph) && (!top || ph.length > top.len)) top = { it, len: ph.length };
    }
    return top && top.it;
  };
  const phrasesOf = (x) => [x.name, ...(ALIASES[x.id] || [])];

  function voiceCommand(said) {
    const text = norm(said);
    if (has(text, "dark mode") || has(text, "light mode")) {
      root.dataset.theme = has(text, "dark mode") ? "dark" : "light";
      store.set("theme", root.dataset.theme); syncThemeBtn();
      return "Switched to " + root.dataset.theme + " mode";
    }
    const tabWord = Object.keys(TABS).find((k) => TABS[k].some((w) => has(text, w)));
    const hob = best(text, HOBBIES.map((h) => ({ h, phrases: phrasesOf(h) })));
    let parent = hob && hob.h;
    let sub = null;
    const subsOf = (h) => (h.subs || []).map((x) => ({ h, x, phrases: phrasesOf(x) }));
    if (parent) {
      sub = best(text, subsOf(parent));
    } else {
      // No section named: try the open section's categories, then every category.
      const cur = HOBBIES.find((x) => x.id === hobbyId);
      sub = best(text, subsOf(cur)) || best(text, HOBBIES.flatMap(subsOf));
      if (sub) parent = sub.h;
    }
    // "news" alone means the News tab, not a category called News
    if (sub && !hob && tabWord === "news" && norm(sub.x.name) === " news ") sub = null, parent = null;
    if (!parent && !tabWord) return null;
    if (parent) {
      if (parent.id !== hobbyId && parent.defaultTab) tab = parent.defaultTab;
      else if (parent.id !== hobbyId || tab === "history") tab = "podcasts";
      hobbyId = parent.id;
      if (sub) subId = sub.x.id;
      else if (parent.subs && !parent.subs.some((x) => x.id === subId)) subId = parent.subs[0].id;
    }
    if (tabWord) tab = tabWord;
    render();
    $("#content").scrollIntoView({ behavior: "smooth", block: "start" });
    const p = HOBBIES.find((x) => x.id === hobbyId);
    const sx = p.subs && p.subs.find((x) => x.id === subId);
    const tabName = tabWord || tab !== "podcasts" ? { podcasts: (sx || p).labels ? (sx || p).labels.podcasts : "podcasts", youtube: "YouTube", news: "news" }[tab] : "";
    const parts = [p.name, sx && sx.name, tabName].filter(Boolean);
    return parts.filter((x, i) => !parts.slice(0, i).some((y) => y.toLowerCase() === x.toLowerCase())).join(", ");
  }

  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const micBtn = $("#micBtn");
  const voicePanel = $("#voicePanel");
  let rec = null, hideTimer = 0;
  const showVoice = (html, ms) => {
    clearTimeout(hideTimer);
    voicePanel.innerHTML = html;
    voicePanel.hidden = false;
    if (ms) hideTimer = setTimeout(() => { voicePanel.hidden = true; }, ms);
  };
  const say = (t) => {
    try { if ("speechSynthesis" in window) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; speechSynthesis.speak(u); } } catch {}
  };
  const HINT = `<small>Try “Ham Radio”, “San Diego weather”, “Comedy YouTube”, “World News Germany” or “dark mode”.</small>`;
  // The mic button is off unless turned on in ⚙️ Settings
  const voiceOn = () => store.get("voice") === "1";
  micBtn.hidden = !voiceOn();
  micBtn.addEventListener("click", () => {
    if (rec) { rec.abort(); return; }
    if (!Rec) {
      showVoice(`<b>Voice control isn't available in this browser.</b><small>It works in Safari on iPhone and in Chrome. Firefox doesn't support it yet.</small>`, 7000);
      return;
    }
    rec = new Rec();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    let heard = false;
    micBtn.classList.add("on");
    showVoice(`<b>Listening…</b>${HINT}`);
    rec.onresult = (e) => {
      const r = e.results[e.results.length - 1];
      if (!r.isFinal) { showVoice(`<b>“${esc(r[0].transcript)}”</b>${HINT}`); return; }
      heard = true;
      let done = null, said = r[0].transcript;
      for (let i = 0; i < r.length && !done; i++) { done = voiceCommand(r[i].transcript); if (done) said = r[i].transcript; }
      if (done) { showVoice(`<b>✅ ${esc(done)}</b><small>Heard “${esc(said)}”</small>`, 3500); say(done); }
      else { showVoice(`<b>Sorry, I didn't catch a section in “${esc(said)}”.</b>${HINT}`, 6000); say("Sorry, try again"); }
    };
    rec.onerror = (e) => {
      heard = true;
      const msg = {
        "not-allowed": "Microphone access is blocked. Allow the microphone for this site in Settings, or open the page in Safari.",
        "service-not-allowed": "Speech recognition is off. On iPhone, turn on Siri or Dictation in Settings, or open the page in Safari instead of the home-screen app.",
        "no-speech": "I didn't hear anything. Tap the mic and try again.",
        "network": "Voice control needs an internet connection."
      }[e.error];
      if (e.error === "aborted") voicePanel.hidden = true;
      else showVoice(`<b>${esc(msg || "Voice control stopped (" + e.error + ").")}</b>`, 7000);
    };
    rec.onend = () => {
      micBtn.classList.remove("on");
      rec = null;
      if (!heard) showVoice(`<b>I didn't hear anything. Tap the mic and try again.</b>`, 4000);
    };
    try { rec.start(); } catch { micBtn.classList.remove("on"); rec = null; }
  });
  voicePanel.addEventListener("click", () => { voicePanel.hidden = true; });

  render();
  homeWeather();

  // Headlines: load now, then re-check every 15 minutes while the page is open
  // and whenever the app comes back to the foreground.
  let newsLoadedAt = 0;
  function loadNews() {
    newsLoadedAt = Date.now();
    // the robot keeps the headlines on the branch "news"; the file next to the site is only a backup
    const get = (u) => fetch(u, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    return get("https://raw.githubusercontent.com/WolfTronixSD/hobby-hub/news/news.json")
      .then((d) => d || get("news.json"))
      .then((data) => {
        if (!data && news) return; // keep what we have when offline
        const changed = !news || !data || data.updated !== news.updated;
        news = data || {};
        if (news.updated) $("#updated").textContent = "Headlines updated " + new Date(news.updated).toLocaleString();
        if (changed && tab === "news") render();
      });
  }
  loadNews();
  setInterval(() => { if (!document.hidden) loadNews(); }, 15 * 60e3);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - newsLoadedAt > 5 * 60e3) loadNews();
  });

  // Offline support: cache the app so it opens with a weak signal in the car
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
  const syncOnline = () => { $("#offline").hidden = navigator.onLine; };
  addEventListener("online", syncOnline);
  addEventListener("offline", syncOnline);
  syncOnline();
})();
