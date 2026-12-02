// Load card decks from open sources (all free, no key, CORS friendly) and from your own text/CSV.
const Loaders = {
  async json(url) { const r = await fetch(url); if (!r.ok) throw new Error(r.status + " " + url); return r.json(); },
  async text(url) { const r = await fetch(url); if (!r.ok) throw new Error(r.status + " " + url); return r.text(); },
  decode(s) { try { return decodeURIComponent(s); } catch { return s; } },
  shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; },

  TRIVIA_CATS: [[9, "🌍", "General knowledge", "Allgemeinwissen"], [17, "🔬", "Science & nature", "Wissenschaft & Natur"], [18, "💻", "Computers", "Computer"], [22, "🗺️", "Geography", "Geografie"], [23, "🏛️", "History", "Geschichte"], [27, "🐾", "Animals", "Tiere"], [12, "🎵", "Music", "Musik"], [11, "🎬", "Film", "Film"], [21, "⚽", "Sports", "Sport"], [19, "➗", "Math", "Mathe"], [30, "🔧", "Gadgets", "Gadgets"], [28, "🚗", "Vehicles", "Fahrzeuge"], [10, "📚", "Books", "Bücher"], [20, "🐉", "Mythology", "Mythologie"], [25, "🎨", "Art", "Kunst"], [24, "🏛️", "Politics", "Politik"], [14, "📺", "Television", "Fernsehen"], [15, "🎮", "Video games", "Videospiele"], [16, "♟️", "Board games", "Brettspiele"], [13, "🎭", "Musicals & theatre", "Musicals & Theater"], [26, "⭐", "Celebrities", "Promis"], [29, "💥", "Comics", "Comics"], [31, "🍥", "Anime & manga", "Anime & Manga"], [32, "📺", "Cartoons", "Zeichentrick"]],
  // Open Trivia Database (opentdb.com, CC BY-SA 4.0)
  async trivia({ cat = 9, amount = 20, difficulty = "" }) {
    const d = await this.json(`https://opentdb.com/api.php?amount=${amount}&category=${cat}&type=multiple&encode=url3986${difficulty ? "&difficulty=" + difficulty : ""}`);
    if (!d.results || !d.results.length) throw new Error("no questions");
    const c = this.TRIVIA_CATS.find((x) => x[0] == cat) || [0, "❓", "Trivia", "Quiz"];
    return { name: `Trivia · ${c[2]}`, emoji: c[1], fl: "en-US", bl: "en-US", src: "Open Trivia DB (CC BY-SA)",
      cards: d.results.map((q) => ({ f: this.decode(q.question), b: this.decode(q.correct_answer), c: q.incorrect_answers.map((x) => this.decode(x)) })) };
  },

  // REST Countries (restcountries.com, open data): capitals or flags
  async countries({ region = "europe", mode = "capital", lang = "en" }) {
    const d = await this.json(`https://restcountries.com/v3.1/${region === "all" ? "all" : "region/" + region}?fields=name,capital,flag,translations`);
    const nm = (c) => lang === "de" ? (c.translations && c.translations.deu && c.translations.deu.common) || c.name.common : c.name.common;
    const L = lang === "de" ? "de-DE" : "en-US";
    const cards = d.filter((c) => c.capital && c.capital.length).map((c) => mode === "flag" ? { f: c.flag, b: nm(c), e: "" } : { f: nm(c), b: c.capital[0], e: c.flag });
    const rn = { europe: ["Europe", "Europa"], asia: ["Asia", "Asien"], africa: ["Africa", "Afrika"], americas: ["Americas", "Amerika"], oceania: ["Oceania", "Ozeanien"], all: ["World", "Welt"] }[region] || [region, region];
    return { name: `${mode === "flag" ? (lang === "de" ? "Flaggen" : "Flags") : (lang === "de" ? "Hauptstädte" : "Capitals")} · ${rn[lang === "de" ? 1 : 0]}`, emoji: mode === "flag" ? "🏳️" : "🏙️", fl: mode === "flag" ? L : L, bl: L, src: "REST Countries", cards: this.shuffle(cards) };
  },

  // Word frequency lists (github.com/hermitdave/FrequencyWords, MIT) + MyMemory translation API
  LANGS: { de: ["Deutsch", "de-DE"], en: ["English", "en-US"], es: ["Español", "es-ES"], fr: ["Français", "fr-FR"], it: ["Italiano", "it-IT"], pt: ["Português", "pt-PT"], nl: ["Nederlands", "nl-NL"], sv: ["Svenska", "sv-SE"], pl: ["Polski", "pl-PL"], tr: ["Türkçe", "tr-TR"] },
  async vocab({ from = "es", to = "de", start = 100, amount = 25 }, progress) {
    const txt = await this.text(`https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/${from}/${from}_50k.txt`);
    const words = txt.split("\n").map((l) => l.split(" ")[0]).filter((w) => w && w.length > 2 && !/\d/.test(w)).slice(start, start + amount);
    const cards = []; let i = 0;
    const worker = async () => {
      while (i < words.length) {
        const w = words[i++];
        try {
          const d = await this.json(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(w)}&langpair=${from}|${to}`);
          const t = d.responseData && d.responseData.translatedText;
          if (t && t.toLowerCase() !== w.toLowerCase() && !/MYMEMORY|QUERY LENGTH/i.test(t)) cards.push({ f: w, b: t });
        } catch {}
        progress && progress(cards.length, words.length);
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    if (!cards.length) throw new Error("translation service busy");
    return { name: `${this.LANGS[from][0]} → ${this.LANGS[to][0]} · Top ${start + 1}–${start + amount}`, emoji: "🔤", fl: this.LANGS[from][1], bl: this.LANGS[to][1], src: "FrequencyWords + MyMemory", cards };
  },

  // Wikipedia: random article summaries, or "on this day" events
  async wiki({ lang = "en", amount = 12 }, progress) {
    const cards = [];
    for (let k = 0; k < amount * 2 && cards.length < amount; k++) {
      try {
        const d = await this.json(`https://${lang}.wikipedia.org/api/rest_v1/page/random/summary`);
        const first = (d.extract || "").split(/(?<=[.!?])\s/)[0];
        if (first && first.length > 30 && first.length < 320 && d.type === "standard") cards.push({ f: d.title, b: first.replace(new RegExp(d.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "…") });
      } catch {}
      progress && progress(cards.length, amount);
    }
    if (!cards.length) throw new Error("Wikipedia not reachable");
    return { name: `Wikipedia ${lang === "de" ? "Zufallswissen" : "Random knowledge"}`, emoji: "📚", fl: lang === "de" ? "de-DE" : "en-US", bl: lang === "de" ? "de-DE" : "en-US", src: "Wikipedia (CC BY-SA)", cards };
  },
  async onThisDay({ lang = "en" }) {
    const n = new Date(), mm = String(n.getMonth() + 1).padStart(2, "0"), dd = String(n.getDate()).padStart(2, "0");
    const d = await this.json(`https://api.wikimedia.org/feed/v1/wikipedia/${lang}/onthisday/events/${mm}/${dd}`);
    const cards = this.shuffle((d.events || []).filter((e) => e.text && e.year)).slice(0, 25).map((e) => ({ f: e.text, b: String(e.year), e: "📅" }));
    if (!cards.length) throw new Error("nothing found");
    return { name: `${lang === "de" ? "Heute vor … Jahren" : "On this day"} · ${dd}.${mm}.`, emoji: "📅", fl: lang === "de" ? "de-DE" : "en-US", bl: lang === "de" ? "de-DE" : "en-US", src: "Wikipedia On This Day", cards };
  },

  // Your own text: one card per line, front and back split by tab, ; , | = or " - "
  parse(text) {
    const lines = String(text).replace(/\r/g, "").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
    if (!lines.length) return [];
    if (lines[0].startsWith("[") || lines[0].startsWith("{")) {
      try { const j = JSON.parse(text); const arr = Array.isArray(j) ? j : j.cards || []; return arr.map((c) => ({ f: String(c.f || c.front || c.q || c.question || c[0] || ""), b: String(c.b || c.back || c.a || c.answer || c[1] || ""), e: c.e || "" })).filter((c) => c.f && c.b); } catch {}
    }
    const seps = ["\t", "|", ";", " = ", " - ", " – ", ","];
    const sep = seps.find((s) => lines.filter((l) => l.includes(s)).length >= Math.max(1, lines.length * 0.6)) || "\t";
    return lines.map((l) => { const i = l.indexOf(sep); if (i < 0) return null; const unq = (x) => x.trim().replace(/^"(.*)"$/, "$1"); return { f: unq(l.slice(0, i)), b: unq(l.slice(i + sep.length).split(sep)[0]), e: unq(l.slice(i + sep.length).split(sep)[1] || "") }; })
      .filter((c) => c && c.f && c.b);
  },
  async url(u) { const t = await this.text(u); const cards = this.parse(t); if (!cards.length) throw new Error("no cards found"); return { name: decodeURIComponent(u.split("/").pop().split("?")[0]) || "Web deck", emoji: "🌐", fl: "en-US", bl: "en-US", src: u, cards }; }
};
