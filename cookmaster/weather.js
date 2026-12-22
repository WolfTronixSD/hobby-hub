// Wetter & Uhrzeit: San Diego, Tempe, Kartung, Halberstung (Open-Meteo, ohne Schlüssel; 30 Min. Cache).
(function () {
  const PLACES = [
    { k: "sd", n: "San Diego", e: "🌴", tz: "America/Los_Angeles", lat: 32.7157, lon: -117.1611 },
    { k: "az", n: "Tempe", e: "🌵", tz: "America/Phoenix", lat: 33.4255, lon: -111.94 },
    { k: "ka", n: "Kartung", e: "🏡", tz: "Europe/Berlin", lat: 48.774, lon: 8.137 },
    { k: "hb", n: "Halberstung", e: "🐸", tz: "Europe/Berlin", lat: 48.794, lon: 8.113 }
  ];
  const WMO = (c, day) => c === 0 ? [day ? "☀️" : "🌙", "klar"] : c <= 2 ? [day ? "🌤️" : "☁️", "leicht bewölkt"] : c === 3 ? ["☁️", "bewölkt"] : c <= 48 ? ["🌫️", "Nebel"] : c <= 57 ? ["🌦️", "Nieselregen"] : c <= 67 ? ["🌧️", "Regen"] : c <= 77 ? ["🌨️", "Schnee"] : c <= 82 ? ["🌧️", "Schauer"] : c <= 86 ? ["🌨️", "Schneeschauer"] : ["⛈️", "Gewitter"];
  const KEY = "cm.wx2"; // cache holds one entry per place
  let data = null;
  try { const c = JSON.parse(localStorage.getItem(KEY) || "null"); if (c && Date.now() - c.ts < 30 * 60 * 1000) data = c.d; } catch (e) {}
  const timeIn = (tz, opts) => new Intl.DateTimeFormat("de-DE", Object.assign({ timeZone: tz, hour: "2-digit", minute: "2-digit" }, opts || {})).format(new Date());
  const hourIn = (tz) => +new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", hourCycle: "h23" }).format(new Date());
  const offH = (tz) => { const p = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" }).formatToParts(new Date()).find((x) => x.type === "timeZoneName").value; const m = p.match(/GMT([+-]\d+)?(?::(\d+))?/); return m && m[1] ? +m[1] : 0; };
  const diffH = (tz) => offH(tz) - offH("America/Los_Angeles");
  // Arizona has no daylight saving time: 1 h ahead of San Diego in winter, same time in summer.
  const azNote = () => { const d = diffH("America/Phoenix"); return `<span> ${d ? `Tempe ist <b>${d} Stunde</b> voraus.` : "Tempe hat gerade <b>dieselbe Uhrzeit</b>."}</span>`; };
  const meal = (h) => h < 6 ? "alle schlafen 😴" : h < 9 ? "Frühstück ☕🥨" : h < 11 ? "zweites Frühstück 🥨" : h < 14 ? "Mittagessen 🍽️" : h < 17 ? "Kaffee & Kuchen 🍰" : h < 20 ? "Abendessen / Vesper 🥖" : h < 23 ? "ein Viertele 🍷" : "Mitternachtssnack 🌙";
  const F = (c) => Math.round(c * 9 / 5 + 32);
  const temp = (c) => Math.round(c) + "°C <small class=\"wxf\">" + F(c) + "°F</small>";
  const tmm = (c) => Math.round(c) + "°C/" + F(c) + "°F";
  window.WX = {
    html() {
      return `<section class="box wx" id="wxbox"><h2 style="margin-bottom:6px">🌍 Wetter & Uhrzeit</h2><div class="wxgrid">${PLACES.map((p, i) => {
        const w = data && data[i], cur = w && w.current, dl = w && w.daily, h = hourIn(p.tz); const [ic, txt] = cur ? WMO(cur.weather_code, cur.is_day) : ["⏳", "lädt …"];
        return `<div class="wxc wx-${p.k}"><div class="wxn">${p.e} ${p.n}</div><div class="wxt" data-tz="${p.tz}">${timeIn(p.tz)}</div><div class="wxd">${timeIn(p.tz, { hour: undefined, minute: undefined, weekday: "short", day: "numeric", month: "short" })}</div><div class="wxi">${ic}</div><div class="wxtemp">${cur ? temp(cur.temperature_2m) : "–"}</div><div class="wxs">${txt}${dl ? `<br>↑ ${tmm(dl.temperature_2m_max[0])} ↓ ${tmm(dl.temperature_2m_min[0])}` : ""}</div><div class="wxm">Jetzt: ${meal(h)}</div></div>`;
      }).join("")}</div><p class="mute" style="margin:8px 0 0">🕘 Kartung & Halberstung sind San Diego <b>${diffH("Europe/Berlin")} Stunden</b> voraus.${azNote()} <span>Wetter:</span> <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a>.</p></section>`;
    },
    bind() {
      const tick = () => { if (!document.getElementById("wxbox")) return clearInterval(WX._t); document.querySelectorAll(".wxt[data-tz]").forEach((el) => (el.textContent = timeIn(el.dataset.tz))); };
      clearInterval(WX._t); WX._t = setInterval(tick, 15000);
      if (data) return;
      const url = "https://api.open-meteo.com/v1/forecast?latitude=" + PLACES.map((p) => p.lat).join(",") + "&longitude=" + PLACES.map((p) => p.lon).join(",") + "&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1";
      fetch(url).then((r) => r.json()).then((d) => { data = Array.isArray(d) ? d : [d]; try { localStorage.setItem(KEY, JSON.stringify({ ts: Date.now(), d: data })); } catch (e) {} const b = document.getElementById("wxbox"); if (b) b.outerHTML = WX.html(); }).catch(() => { const b = document.querySelector("#wxbox .wxgrid"); if (b) b.insertAdjacentHTML("afterend", `<p class="mute">Wetter gerade nicht erreichbar – Uhrzeiten stimmen trotzdem. 🐾</p>`); });
    }
  };
})();
