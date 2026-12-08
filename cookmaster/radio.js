// Koch-Musik: Internetradio (Sender aus Wolfgangs WRadio) + eigene Sender. Spielt weiter, während man durch die Rezepte geht.
(function () {
  const STATIONS = [
    { id: "swr1", n: "SWR1 Baden-Württemberg", e: "📻", d: "Die größten Hits aller Zeiten", url: "https://liveradio.swr.de/sw282p3/swr1bw/play.mp3", c1: "#0b5394", c2: "#6fa8dc" },
    { id: "swr3", n: "SWR3", e: "🎧", d: "Pop, Comedy und gute Laune", url: "https://liveradio.swr.de/sw282p3/swr3/play.mp3", c1: "#f6b26b", c2: "#e69138" },
    { id: "regenbogen", n: "Radio Regenbogen Mittelbaden", e: "🌈", d: "Aus der Heimat: Karlsruhe, Baden-Baden, Sinzheim", url: "https://stream.regenbogen.de/karlsruhe/mp3-128/", c1: "#ff3cac", c2: "#2b86c5" },
    { id: "regenbogen-musik", n: "Regenbogen – Nur die Musik", e: "🌈", d: "Hits ohne Gequassel", url: "https://stream.regenbogen.de/musik/mp3-128/", c1: "#ff6fb5", c2: "#7bdff2" },
    { id: "rockantenne", n: "Rock Antenne", e: "🤘", d: "Rock aus Bayern", url: "https://stream.rockantenne.de/rockantenne/stream/mp3", c1: "#1d1d1d", c2: "#c1121f" },
    { id: "hinrg", n: "80s Hi-NRG", e: "🪩", d: "80er Italo Disco & Hi-NRG – Kochen im Disco-Takt", url: "https://italo.live-streams.nl/fantasy", c1: "#ff0844", c2: "#ffb199" },
    { id: "swr4ka", n: "SWR4 Baden Radio", e: "🌲", d: "Schlager & Oldies aus Karlsruhe", url: "https://liveradio.swr.de/sw282p3/swr4ka/play.mp3", c1: "#38761d", c2: "#93c47d" }
  ];
  const KEY = "cm.myStations";
  const mine = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } };
  const saveMine = (a) => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} };
  const audio = new Audio(); audio.preload = "none";
  let cur = null, state = "stop";
  const all = () => STATIONS.concat(mine().map((s) => Object.assign({ e: "⭐", c1: "#8338ec", c2: "#ffbe0b", own: true }, s)));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function bar() {
    let b = document.getElementById("radiobar");
    if (!cur) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement("div"); b.id = "radiobar"; document.body.appendChild(b); b.addEventListener("click", (e) => { if (e.target.closest("[data-rstop]")) RADIO.stop(); else if (e.target.closest("[data-rgo]")) location.hash = "#/music"; }); }
    b.innerHTML = `<span class="eq${state === "play" ? " on" : ""}"><i></i><i></i><i></i></span><b data-rgo>${esc(cur.e)} ${esc(cur.n)}</b><small>${state === "load" ? "verbinde …" : state === "err" ? "geht gerade nicht 😢" : "läuft"}</small><button data-rstop title="Stopp">⏹</button>`;
  }
  audio.addEventListener("playing", () => { state = "play"; bar(); refresh(); });
  audio.addEventListener("waiting", () => { state = "load"; bar(); });
  audio.addEventListener("error", () => { if (cur) { state = "err"; bar(); refresh(); } });
  function refresh() { document.querySelectorAll("[data-rplay]").forEach((el) => { const on = cur && el.dataset.rplay === cur.id; el.classList.toggle("on", !!on); el.querySelector(".st").textContent = on ? (state === "play" ? "⏸ läuft" : state === "err" ? "⚠️ Fehler" : "⏳ …") : "▶️"; }); }
  if (window.SND && SND.startMusic) { const o = SND.startMusic; SND.startMusic = function () { if (cur) RADIO.stop(); return o.apply(this, arguments); }; }
  window.RADIO = {
    all,
    play(id) {
      const s = all().find((x) => x.id === id); if (!s) return;
      if (cur && cur.id === id && state !== "err") return RADIO.stop();
      if (window.SND && SND.stopMusic) SND.stopMusic();
      cur = s; state = "load"; audio.src = s.url; audio.play().catch(() => { state = "err"; bar(); refresh(); });
      try { if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: s.n, artist: "Wolfs CookingMaster – Koch-Musik" }); } catch (e) {}
      bar(); refresh();
    },
    stop() { audio.pause(); audio.removeAttribute("src"); audio.load(); cur = null; state = "stop"; bar(); refresh(); },
    playing: () => cur,
    add(n, url) { const a = mine(); const id = "own_" + Date.now().toString(36); a.push({ id, n: n.slice(0, 40), url: url.slice(0, 400), d: "Eigener Sender" }); saveMine(a); return id; },
    remove(id) { saveMine(mine().filter((s) => s.id !== id)); if (cur && cur.id === id) RADIO.stop(); },
    volume(v) { audio.volume = v; },
    html() {
      return `<section class="box"><h2>📻 Radio beim Kochen</h2><p class="mute">Tippen zum Abspielen – das Radio läuft weiter, während du durch die Rezepte gehst. Unten erscheint die Radio-Leiste mit ⏹.</p>
      <div class="stations">${all().map((s) => `<div class="station${cur && cur.id === s.id ? " on" : ""}" data-rplay="${esc(s.id)}" style="background:linear-gradient(135deg,${esc(s.c1)},${esc(s.c2)})"><span class="se">${esc(s.e)}</span><b>${esc(s.n)}</b><small>${esc(s.d || "")}</small><span class="st">${cur && cur.id === s.id ? "⏸ läuft" : "▶️"}</span>${s.own ? `<button class="sdel" data-rdel="${esc(s.id)}" title="Löschen">✕</button>` : ""}</div>`).join("")}</div>
      <div class="row" style="margin-top:10px;align-items:center"><span>🔉</span><input type="range" id="rvol" min="0" max="1" step="0.05" value="${audio.volume}" style="flex:1"><span>🔊</span></div></section>
      <section class="box"><h2>⭐ Eigenen Sender hinzufügen</h2><p class="mute">Name und Stream-Adresse (beginnt mit https://, z. B. aus deiner WRadio-App oder von radio-browser.info). Wird nur auf diesem Gerät gespeichert.</p>
      <input class="t" id="rsn" placeholder="Name, z. B. Radio Galaxy" maxlength="40"><input class="t" id="rsu" placeholder="https://…/stream.mp3" style="margin-top:8px"><div class="row" style="margin-top:10px"><button class="btn pink" id="rsadd">➕ Sender speichern</button><a class="btn alt" href="https://wolftronixsd.github.io/Wradio/" target="_blank" rel="noopener">📻 WRadio öffnen ↗</a></div></section>`;
    },
    bind(onChange) {
      document.querySelectorAll("[data-rplay]").forEach((el) => (el.onclick = (e) => { if (e.target.closest("[data-rdel]")) return; RADIO.play(el.dataset.rplay); }));
      document.querySelectorAll("[data-rdel]").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); if (confirm("Sender löschen?")) { RADIO.remove(b.dataset.rdel); onChange(); } }));
      const v = document.getElementById("rvol"); if (v) v.oninput = () => RADIO.volume(+v.value);
      const add = document.getElementById("rsadd"); if (add) add.onclick = () => {
        const n = document.getElementById("rsn").value.trim(), u = document.getElementById("rsu").value.trim();
        if (!n) return window.toast && toast("Bitte einen Namen eingeben");
        if (!/^https:\/\/\S+$/i.test(u)) return window.toast && toast(/^http:/i.test(u) ? "Nur https:// geht im Browser – http-Sender spielt die Seite leider nicht" : "Bitte eine Stream-Adresse mit https:// eingeben");
        const id = RADIO.add(n, u); onChange(); RADIO.play(id);
      };
    }
  };
})();
