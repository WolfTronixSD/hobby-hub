// Superlearning Alpha v1.10.0 (+ v1.12.0 German tricks): Numbers & dates. Remember birthdays, phone numbers and historical dates
// with the Major System: every digit is a sound, every number from 00 to 99 is a picture word (peg).
// Turn the numbers into funny pictures, link them to the person or event, done.

/* ---------- data: the Major System code, peg words, history and famous birthdays ---------- */
// digit, English sounds, German sounds, memory hook EN, memory hook DE
const MAJOR = [
  [0, "s, z, soft c", "s, z, ß", "z is the first sound of zero", "Z wie Zero (englisch für Null)"],
  [1, "t, d, th", "t, d", "t has one down stroke", "t hat einen Strich nach unten"],
  [2, "n", "n", "n has two legs", "n hat zwei Beinchen"],
  [3, "m", "m", "m has three legs", "m hat drei Beinchen"],
  [4, "r", "r", "four ends with r", "vier endet mit r"],
  [5, "l", "l", "five fingers, thumb out, make an L", "fünf Finger, Daumen abgespreizt: ein L"],
  [6, "sh, ch, j, soft g", "sch, ch, j, sh", "a 6 turned around looks like a J", "eine gedrehte 6 sieht aus wie ein J"],
  [7, "k, hard c, hard g, q", "k, ck, g, q", "a K is made of two 7s", "ein K besteht aus zwei 7en"],
  [8, "f, v, ph", "f, v, w, ph", "a written f has two loops like an 8", "ein Schreibschrift-f hat zwei Schleifen wie eine 8"],
  [9, "p, b", "p, b", "9 in a mirror is a P", "9 im Spiegel ist ein P"]
];
const PEG = {
  en: ("sauce seed sun sumo sir sail sushi sock sofa soap toes teddy tuna dome tire towel dish duck dove tuba " +
    "nose net nun gnome Nero nail nacho neck knife knob mouse mat moon mummy mower mule match mug movie mop " +
    "rose rat rain ram rower roll roach rock roof rope lace lady lion lamb lorry lily leash log lava lip " +
    "cheese sheet chain jam cherry jail judge jockey chef ship goose cat coin comb car coal cage cake cave cap " +
    "vase feet phone foam fire file fish fog fife VIP bus bat bone puma bear bell beach book beef puppy").split(" "),
  de: ("Soße Seide Sahne Sumo Zar Seil Sushi Socke Sofa Suppe Tasse Tüte Tanne Dame Tor Tal Tisch Decke Tofu Taube " +
    "Nase Note Nonne Nemo Narr Nil Nische Nike Navi Nabe Maus Matte Mine Mumie Meer Mühle Masche Mücke Möwe Mopp " +
    "Reis Rad Rhein Rum Rohr Rolle Rauch Rock Riff Rabe Lasso Latte Leine Lamm Leier Lolli Loch Lack Löwe Lippe " +
    "Schuss Schote Schiene Schaum Schere Schal Schach Scheck Schaf Schippe Käse Kette Kanu Kamm Karo Keule Koch Kakao Kaffee Kappe " +
    "Fass Watte Fahne Wum Feuer Wal Fisch Waage Waffe Wabe Bus Bett Bahn Baum Bär Ball Busch Pauke Pfau Baby").split(" ")
};
const SING = { en: "zoo tie Noah ma ray law shoe cow ivy bee".split(" "), de: "See Tee Huhn Oma Ohr Aal Schuh Kuh Fee Boa".split(" ") };
const MONTHS = { en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"] };
// year, emoji, English, German, "MM-DD" when the exact day is known
const HIST = [
  [9, "⚔️", "Battle of the Teutoburg Forest", "Varusschlacht im Teutoburger Wald"],
  [79, "🌋", "Vesuvius buries Pompeii", "Der Vesuv begräbt Pompeji"],
  [476, "🏛️", "End of the Western Roman Empire", "Ende des Weströmischen Reichs"],
  [800, "👑", "Charlemagne crowned emperor", "Karl der Große wird Kaiser", "12-25"],
  [1066, "⚔️", "Battle of Hastings", "Schlacht bei Hastings", "10-14"],
  [1215, "📜", "Magna Carta sealed", "Magna Carta besiegelt", "06-15"],
  [1271, "🐫", "Marco Polo sets off for China", "Marco Polo bricht nach China auf"],
  [1347, "🐀", "The Black Death reaches Europe", "Die Pest erreicht Europa"],
  [1386, "🎓", "Heidelberg University founded", "Universität Heidelberg gegründet", "10-18"],
  [1453, "🏰", "Fall of Constantinople", "Fall von Konstantinopel", "05-29"],
  [1455, "📖", "Gutenberg Bible printed (about)", "Gutenberg-Bibel gedruckt (ungefähr)"],
  [1492, "⛵", "Columbus reaches America", "Kolumbus erreicht Amerika", "10-12"],
  [1498, "🧭", "Vasco da Gama reaches India", "Vasco da Gama erreicht Indien", "05-20"],
  [1517, "🔨", "Luther's 95 theses", "Luthers 95 Thesen", "10-31"],
  [1519, "🌍", "Magellan starts the first trip around the world", "Magellan startet die erste Weltumsegelung"],
  [1543, "☀️", "Copernicus: the Earth circles the Sun", "Kopernikus: die Erde kreist um die Sonne"],
  [1588, "🚢", "Spanish Armada defeated", "Spanische Armada besiegt"],
  [1610, "🔭", "Galileo discovers Jupiter's moons", "Galilei entdeckt die Jupitermonde"],
  [1618, "🪟", "Thirty Years' War begins (Prague defenestration)", "Dreißigjähriger Krieg beginnt (Prager Fenstersturz)", "05-23"],
  [1648, "🕊️", "Peace of Westphalia", "Westfälischer Friede", "10-24"],
  [1666, "🔥", "Great Fire of London", "Großer Brand von London", "09-02"],
  [1683, "🛡️", "Battle of Vienna", "Schlacht am Kahlenberg vor Wien", "09-12"],
  [1687, "🍎", "Newton publishes the laws of gravity", "Newton veröffentlicht das Gravitationsgesetz"],
  [1740, "🎺", "Frederick the Great becomes king of Prussia", "Friedrich der Große wird König von Preußen", "05-31"],
  [1749, "✒️", "Goethe is born", "Goethe wird geboren", "08-28"],
  [1756, "🎹", "Mozart is born", "Mozart wird geboren", "01-27"],
  [1769, "⚙️", "James Watt patents his steam engine", "James Watt patentiert seine Dampfmaschine"],
  [1776, "🦅", "US Declaration of Independence", "Unabhängigkeitserklärung der USA", "07-04"],
  [1783, "🎈", "First manned balloon flight", "Erste bemannte Ballonfahrt", "11-21"],
  [1789, "🇫🇷", "Storming of the Bastille", "Sturm auf die Bastille", "07-14"],
  [1796, "💉", "Jenner's first smallpox vaccination", "Jenners erste Pockenimpfung", "05-14"],
  [1804, "👑", "Napoleon crowns himself emperor", "Napoleon krönt sich zum Kaiser", "12-02"],
  [1815, "⚔️", "Battle of Waterloo", "Schlacht bei Waterloo", "06-18"],
  [1817, "🚲", "Drais rides his running machine, the first bike", "Drais fährt mit seiner Laufmaschine, dem ersten Fahrrad", "06-12"],
  [1825, "🚂", "First public steam railway (Stockton–Darlington)", "Erste öffentliche Dampfeisenbahn (Stockton–Darlington)", "09-27"],
  [1835, "🚂", "First German railway, Nuremberg–Fürth", "Erste deutsche Eisenbahn, Nürnberg–Fürth", "12-07"],
  [1844, "📡", "First Morse telegraph message", "Erste Morse-Telegrafie-Nachricht", "05-24"],
  [1848, "🗳️", "March Revolution in Germany", "Märzrevolution in Deutschland"],
  [1859, "🐒", "Darwin's On the Origin of Species", "Darwins Über die Entstehung der Arten", "11-24"],
  [1861, "💥", "American Civil War begins", "Amerikanischer Bürgerkrieg beginnt", "04-12"],
  [1865, "🎩", "Lincoln is shot", "Lincoln wird erschossen", "04-14"],
  [1869, "🛳️", "Suez Canal opens", "Sueskanal eröffnet", "11-17"],
  [1871, "🦅", "German Empire founded", "Deutsches Kaiserreich gegründet", "01-18"],
  [1876, "☎️", "Bell patents the telephone", "Bell patentiert das Telefon", "03-07"],
  [1879, "💡", "Edison's light bulb", "Edisons Glühbirne"],
  [1886, "🚗", "Benz patents the motor car", "Benz patentiert das Automobil", "01-29"],
  [1891, "🪂", "Lilienthal's first glider flights", "Lilienthals erste Gleitflüge"],
  [1895, "☢️", "Röntgen discovers X-rays", "Röntgen entdeckt die X-Strahlen", "11-08"],
  [1896, "🏅", "First modern Olympics in Athens", "Erste moderne Olympische Spiele in Athen", "04-06"],
  [1901, "🏆", "First Nobel Prizes", "Erste Nobelpreise", "12-10"],
  [1903, "✈️", "Wright brothers' first powered flight", "Erster Motorflug der Brüder Wright", "12-17"],
  [1905, "⚛️", "Einstein's theory of relativity", "Einsteins Relativitätstheorie"],
  [1912, "🧊", "Titanic sinks", "Die Titanic sinkt", "04-15"],
  [1914, "💣", "World War I begins", "Der Erste Weltkrieg beginnt", "07-28"],
  [1918, "🕊️", "World War I ends", "Der Erste Weltkrieg endet", "11-11"],
  [1922, "🏺", "Tutankhamun's tomb found", "Grab des Tutanchamun entdeckt", "11-04"],
  [1928, "🧫", "Fleming discovers penicillin", "Fleming entdeckt das Penicillin"],
  [1929, "📉", "Wall Street crash, Black Thursday", "Börsenkrach, Schwarzer Donnerstag", "10-24"],
  [1933, "⚠️", "Hitler becomes chancellor", "Hitler wird Reichskanzler", "01-30"],
  [1937, "🔥", "Hindenburg airship disaster", "Unglück des Luftschiffs Hindenburg", "05-06"],
  [1939, "💣", "World War II begins", "Der Zweite Weltkrieg beginnt", "09-01"],
  [1945, "🕊️", "World War II ends in Europe", "Der Zweite Weltkrieg endet in Europa", "05-08"],
  [1948, "💶", "Deutsche Mark introduced", "Einführung der D-Mark", "06-20"],
  [1949, "📘", "West Germany's Basic Law", "Grundgesetz der Bundesrepublik", "05-23"],
  [1953, "🧬", "DNA double helix discovered", "DNA-Doppelhelix entdeckt"],
  [1954, "⚽", "Germany wins the World Cup (Miracle of Bern)", "Deutschland wird Weltmeister (Wunder von Bern)", "07-04"],
  [1957, "🛰️", "Sputnik, the first satellite", "Sputnik, der erste Satellit", "10-04"],
  [1961, "🧱", "Berlin Wall built", "Bau der Berliner Mauer", "08-13"],
  [1963, "🎩", "John F. Kennedy is shot", "John F. Kennedy wird erschossen", "11-22"],
  [1969, "🌕", "First Moon landing", "Erste Mondlandung", "07-20"],
  [1973, "📱", "First mobile phone call", "Erstes Handy-Telefonat", "04-03"],
  [1981, "💻", "IBM PC released", "IBM PC kommt heraus", "08-12"],
  [1986, "☢️", "Chernobyl disaster", "Reaktorunglück von Tschernobyl", "04-26"],
  [1989, "🎉", "Fall of the Berlin Wall", "Fall der Berliner Mauer", "11-09"],
  [1990, "🇩🇪", "German reunification", "Deutsche Wiedervereinigung", "10-03"],
  [1991, "🌐", "First website goes online", "Erste Website geht online"],
  [1994, "✊", "Mandela becomes president", "Mandela wird Präsident", "05-10"],
  [1998, "🔎", "Google founded", "Google gegründet", "09-04"],
  [2001, "🏙️", "9/11 attacks in the USA", "Anschläge vom 11. September in den USA", "09-11"],
  [2002, "💶", "Euro cash arrives", "Euro-Bargeld kommt", "01-01"],
  [2007, "📱", "First iPhone goes on sale", "Erstes iPhone im Verkauf", "06-29"],
  [2014, "⚽", "Germany wins the World Cup in Brazil", "Deutschland wird Weltmeister in Brasilien", "07-13"],
  [2020, "😷", "COVID-19 declared a pandemic", "COVID-19 wird zur Pandemie erklärt", "03-11"]
];
// name, emoji, "YYYY-MM-DD"
const FAMOUS = [
  ["Albert Einstein", "🧑‍🔬", "1879-03-14"], ["Wolfgang Amadeus Mozart", "🎹", "1756-01-27"], ["Johann Wolfgang von Goethe", "✒️", "1749-08-28"],
  ["Charles Darwin", "🐒", "1809-02-12"], ["Abraham Lincoln", "🎩", "1809-02-12"], ["Marie Curie", "☢️", "1867-11-07"], ["Leonardo da Vinci", "🎨", "1452-04-15"],
  ["Galileo Galilei", "🔭", "1564-02-15"], ["Napoleon Bonaparte", "🇫🇷", "1769-08-15"], ["Queen Elizabeth II", "👑", "1926-04-21"], ["Elvis Presley", "🎸", "1935-01-08"],
  ["Stephen Hawking", "🌌", "1942-01-08"], ["Marilyn Monroe", "💋", "1926-06-01"], ["John Lennon", "🎤", "1940-10-09"], ["Michael Jackson", "🕺", "1958-08-29"],
  ["Steve Jobs", "🍏", "1955-02-24"], ["Bill Gates", "💻", "1955-10-28"], ["Angela Merkel", "🇩🇪", "1954-07-17"], ["Konrad Adenauer", "🏛️", "1876-01-05"],
  ["Martin Luther", "🔨", "1483-11-10"], ["Friedrich Schiller", "📜", "1759-11-10"], ["Martin Luther King Jr.", "✊", "1929-01-15"], ["Mahatma Gandhi", "🕊️", "1869-10-02"],
  ["Nelson Mandela", "🌍", "1918-07-18"], ["Nikola Tesla", "⚡", "1856-07-10"], ["Thomas Edison", "💡", "1847-02-11"], ["Carl Benz", "🚗", "1844-11-25"],
  ["Otto von Bismarck", "🪖", "1815-04-01"], ["Karl Marx", "📕", "1818-05-05"], ["Wilhelm Röntgen", "☢️", "1845-03-27"], ["Sigmund Freud", "🛋️", "1856-05-06"],
  ["Pablo Picasso", "🖼️", "1881-10-25"], ["Frida Kahlo", "🌺", "1907-07-06"], ["Neil Armstrong", "🧑‍🚀", "1930-08-05"], ["Samuel Morse", "📡", "1791-04-27"],
  ["Alexander Graham Bell", "☎️", "1847-03-03"], ["Franz Beckenbauer", "⚽", "1945-09-11"], ["Barack Obama", "🇺🇸", "1961-08-04"], ["Taylor Swift", "🎤", "1989-12-13"],
  ["Charlie Chaplin", "🎩", "1889-04-16"], ["Walt Disney", "🐭", "1901-12-05"], ["Agatha Christie", "🔍", "1890-09-15"], ["Ada Lovelace", "🧮", "1815-12-10"],
  ["Alan Turing", "🖥️", "1912-06-23"], ["Konrad Zuse", "🧠", "1910-06-22"]
];

/* ---------- helpers ---------- */
S.memo = Object.assign({ peg: S.lang, span: 0, spanHear: 0, people: [], phones: [], played: 0 }, S.memo || {});
// v1.12: picture words can be German, English or both (German first, English small below)
if (!S.memo.pv) { if (S.memo.peg !== "de") S.memo.peg = "both"; S.memo.pv = 2; }
const pegL = () => (S.memo.peg === "en" ? "en" : "de");
const pegBoth = () => S.memo.peg === "both";
const pad2 = (n) => String(n).padStart(2, "0");
const pegOf = (s) => (s.length === 1 ? SING[pegL()][+s] : PEG[pegL()][+s]);
// split a number into pairs (a single digit is left at the end) and give each its picture word
function pegsFor(num) { const d = String(num).replace(/\D/g, ""), out = []; for (let i = 0; i < d.length; i += 2) out.push(d.slice(i, i + 2)); return out.map((x) => [x, pegOf(x)]); }
const pegChip = (n, w = pegOf(n)) => `<span class="mpeg"><b>${n}</b>${esc(w)}${pegBoth() ? `<small>${esc(n.length === 1 ? SING.en[+n] : PEG.en[+n])}</small>` : ""}</span>`;
const pegLine = (num) => pegsFor(num).map(([n, w]) => pegChip(n, w)).join("");
// three chips to switch the picture word language; used here and in the daily workout
const PEG_LANGS = [["de", "🇩🇪 Deutsch"], ["both", "🇩🇪+🇺🇸"], ["en", "🇺🇸 English"]];
const pegLangChips = () => `<div class="chips pegl">${PEG_LANGS.map(([k, t]) => `<button class="chip ${S.memo.peg === k ? "on" : ""}" data-pl="${k}">${t}</button>`).join("")}</div>`;
function bindPegLang(root, after) { $$("[data-pl]", root).forEach((b) => b.onclick = () => { S.memo.peg = b.dataset.pl; save(); $$("[data-pl]", root).forEach((x) => x.classList.toggle("on", x === b)); after && after(); }); }
window.pegLangChips = pegLangChips; window.bindPegLang = bindPegLang;
const fmtDM = (m, d) => (S.lang === "de" ? `${d}. ${MONTHS.de[m - 1]}` : `${MONTHS.en[m - 1]} ${d}`);
const yearTxt = (y) => (y < 1000 ? (S.lang === "de" ? `${y} n. Chr.` : `AD ${y}`) : String(y));
// a funny scene that links the person (or event) with the pictures
function scene(who, nums) {
  const w = nums.map(([, x]) => x);
  if (S.lang === "de") return `🎬 ${T("", "Stell dir vor:")} <b>${esc(who)}</b> ${w.length > 1 ? `mit <b>${esc(w.slice(0, -1).join(", "))}</b> und <b>${esc(w[w.length - 1])}</b>` : `mit <b>${esc(w[0])}</b>`}. ${["Riesengroß und bunt!", "Je verrückter, desto besser!", "Mach es laut und lustig!", "Alles bewegt sich!"][Math.random() * 4 | 0]}`;
  const a = (x) => (/^[A-Z]/.test(x) ? x : (/^[aeiou]/i.test(x) ? "an " : "a ") + x);
  const t = [`${who} juggles ${w.map(a).join(" and ")}`, `${who} rides ${a(w[0])}${w[1] ? ` that crashes into ${a(w[1])}` : ""}${w[2] ? ` and ${a(w[2])}` : ""}`, `a giant ${w[0]} lands on ${who}${w[1] ? `, who throws ${a(w[1])} at it` : ""}${w[2] ? ` and ${a(w[2])}` : ""}`];
  return `🎬 Picture this: <b>${esc(t[Math.random() * t.length | 0])}</b>. ${["Make it huge!", "The crazier the better!", "Make it loud and funny!", "Make it move!"][Math.random() * 4 | 0]}`;
}
// which number a word stands for (by its consonant sounds; a good guess, not a dictionary)
function majorOf(word, lang = pegL()) {
  let w = String(word).toLowerCase().normalize("NFC").replace(/[^a-zäöüß]/g, ""), out = "";
  if (lang === "en") w = w.replace(/^(k|g)n/, "n").replace(/^wr/, "r").replace(/^ps/, "s").replace(/mb$/, "m").replace(/dge/g, "j").replace(/tch/g, "ch").replace(/gh/g, "");
  w = w.replace(/(.)\1/g, "$1");
  const R = lang === "de"
    ? [["sch", "6"], ["chs", "70"], ["ch", "6"], ["sh", "6"], ["ck", "7"], ["ph", "8"], ["pf", "98"], ["qu", "7"], ["dt", "1"], ["tz", "0"], ["ß", "0"], ["x", "70"], ["z", "0"], ["s", "0"], ["j", "6"], ["g", "7"], ["k", "7"], ["q", "7"], ["f", "8"], ["v", "8"], ["w", "8"], ["p", "9"], ["b", "9"], ["t", "1"], ["d", "1"], ["n", "2"], ["m", "3"], ["r", "4"], ["l", "5"]]
    : [["sh", "6"], ["ch", "6"], ["ck", "7"], ["ph", "8"], ["th", "1"], ["qu", "7"], ["x", "70"], ["z", "0"], ["s", "0"], ["j", "6"], ["k", "7"], ["q", "7"], ["f", "8"], ["v", "8"], ["p", "9"], ["b", "9"], ["t", "1"], ["d", "1"], ["n", "2"], ["m", "3"], ["r", "4"], ["l", "5"]];
  for (let i = 0; i < w.length;) {
    const ch = w[i];
    if (ch === "c" && !w.startsWith("chs", i)) { const n = w[i + 1] || ""; out += n === "k" ? "" : n === "h" ? "6" : (lang === "de" ? /[eiäy]/ : /[eiy]/).test(n) ? "0" : "7"; i += n === "h" ? 2 : 1; continue; }
    if (ch === "g" && lang === "en") { out += /[eiy]/.test(w[i + 1] || "") ? "6" : "7"; i++; continue; }
    const r = R.find(([k]) => w.startsWith(k, i));
    if (r) { out += r[1]; i += r[0].length; } else i++;
  }
  return out;
}
window.majorOf = majorOf;
const pick = (a) => a[Math.random() * a.length | 0];
const shuffle = (a) => Loaders.shuffle(a.slice());

Object.assign(BADGES, {
  pegs: ["🏷️", "Peg word pro", "Merkwort-Profi"], dates: ["🏛️", "History buff", "Geschichts-Ass"],
  bday: ["🎂", "Birthday genius", "Geburtstags-Genie"], phone: ["📞", "Human phone book", "Lebendes Telefonbuch"], span10: ["🔢", "10 digits at once", "10 Ziffern auf einmal"]
});

/* ---------- flashcard decks, so cards, spaced repetition and car mode work too ---------- */
(function addDecks() {
  const l = pegL(), lang = l === "de" ? "de-DE" : "en-US";
  const both = (w, e) => (pegBoth() ? `${w} · ${e}` : w);
  const pegCards = [...SING[l].map((w, i) => ({ f: String(i), b: both(w, SING.en[i]) })), ...PEG[l].map((w, i) => ({ f: pad2(i), b: both(w, PEG.en[i]) }))];
  const histCards = HIST.map(([y, e, en, de, md]) => ({ f: `${T("When?", "Wann?")} ${S.lang === "de" ? de : en}`, b: yearTxt(y) + (md ? ` (${fmtDM(+md.slice(0, 2), +md.slice(3))})` : ""), e }));
  const bdayCards = FAMOUS.map(([n, e, d]) => ({ f: `🎂 ${n}`, b: `${fmtDM(+d.slice(5, 7), +d.slice(8))}${S.lang === "de" ? " " : ", "}${d.slice(0, 4)}`, e }));
  const sl = S.lang === "de" ? "de-DE" : "en-US";
  [{ id: "memo-pegs-" + l, name: T("Major System peg words 0–99", "Major-System Merkwörter 0–99") + (l === "de" ? " (DE)" : " (EN)"), emoji: "🏷️", fl: lang, bl: lang, cards: pegCards, subj: "math" },
   { id: "memo-hist-" + S.lang, name: T("Historical dates", "Geschichtsdaten"), emoji: "🏛️", fl: sl, bl: sl, cards: histCards, subj: "history" },
   { id: "memo-bday-" + S.lang, name: T("Famous birthdays", "Berühmte Geburtstage"), emoji: "🎂", fl: sl, bl: sl, cards: bdayCards, subj: "history" }
  ].forEach(({ subj, ...d }) => { BUILTIN_DECKS.push(d); BUILTIN_SUBJ[d.id] = subj; });
})();
const memoDeck = (k) => (k === "pegs" ? "memo-pegs-" + pegL() : `memo-${k}-${S.lang}`);

/* ---------- the hub ---------- */
Views.memo = (el) => {
  const m = S.memo, up = upcoming().slice(0, 3);
  el.innerHTML = `<section class="card memohero">
    <h1>🔢 ${T("Numbers & dates", "Zahlen & Daten")}</h1>
    <p class="mut">${T("Numbers are hard to remember, pictures are easy. Learn a little code once, then every birthday, phone number and year becomes a funny picture.", "Zahlen merkt man sich schwer, Bilder ganz leicht. Lerne einmal einen kleinen Code, dann wird jeder Geburtstag, jede Telefonnummer und jede Jahreszahl zu einem lustigen Bild.")}</p>
    <div class="msteps"><span>1️⃣ ${T("Learn the code", "Code lernen")}</span><span>2️⃣ ${T("Learn the pictures", "Bilder lernen")}</span><span>3️⃣ ${T("Play!", "Spielen!")}</span></div>
    <div class="row" style="margin-top:10px"><button class="btn pri" id="mHow">📖 ${T("How it works (2 min)", "So geht's (2 Min.)")}</button></div>
  </section>
  <div class="grid">
    <button class="tile" data-mg="code"><span class="em">🔤</span><b>${T("1 · Sound code", "1 · Laut-Code")}</b><small>${T("Each digit is a sound", "Jede Ziffer ist ein Laut")}</small></button>
    <button class="tile" data-mg="pegs"><span class="em">🏷️</span><b>${T("2 · Picture words", "2 · Merkwörter")}</b><small>${T("00–99, ten at a time", "00–99, immer zehn")}</small></button>
    <button class="tile" data-go="memobday"><span class="em">🎂</span><b>${T("Birthdays", "Geburtstage")}</b><small>${T("Your people and famous ones", "Deine Leute und Berühmte")}</small></button>
    <button class="tile" data-go="memophone"><span class="em">📞</span><b>${T("Phone numbers", "Telefonnummern")}</b><small>${T("Never look them up again", "Nie wieder nachschauen")}</small></button>
    <button class="tile" data-mg="hist"><span class="em">🏛️</span><b>${T("History dates", "Geschichtsdaten")}</b><small>${HIST.length} ${T("events", "Ereignisse")}</small></button>
    <button class="tile" data-mg="de"><span class="em">🇩🇪</span><b>${T("German memory tricks", "Deutsche Merkhilfen")}</b><small>${T("Rhymes, shapes, date verses", "Reime, Formen, Merksprüche")}</small></button>
    <button class="tile" data-go="memospan"><span class="em">⚡</span><b>${T("Number sprint", "Zahlen-Sprint")}</b><small>${T("Best", "Rekord")}: ${m.span || "–"} ${T("digits", "Ziffern")}</small></button>
  </div>
  ${up.length ? `<section class="card"><h3>🎈 ${T("Next birthdays", "Nächste Geburtstage")}</h3>${up.map(bdayRow).join("")}</section>` : ""}
  <section class="card">
    <h3>🔁 ${T("Turn any number into pictures", "Jede Zahl in Bilder verwandeln")}</h3>
    <input type="text" inputmode="numeric" id="mConv" placeholder="${T("e.g. 1492 or a phone number", "z. B. 1492 oder eine Telefonnummer")}" autocomplete="off">
    <div id="mConvOut" class="mpegs" style="margin-top:10px"></div>
    <label class="lbl">${T("…or check a word of your own", "…oder ein eigenes Wort prüfen")}</label>
    <input type="text" id="mWord" placeholder="${T("e.g. rocket", "z. B. Rakete")}" autocomplete="off"><div id="mWordOut" class="mut" style="margin-top:6px"></div>
  </section>
  <section class="card">
    <div class="sw" style="border:0"><div><b>🗣️ ${T("Picture words in", "Merkwörter auf")}</b><div class="mut small">${T("Use the language you think in", "Nimm die Sprache, in der du denkst")}</div></div>
      ${pegLangChips()}</div>
    <div class="row"><button class="btn sm" data-deck="pegs">🃏 ${T("Picture words as flashcards", "Merkwörter als Karteikarten")}</button><button class="btn sm" data-deck="hist">🃏 ${T("History cards", "Geschichtskarten")}</button><button class="btn sm" data-deck="bday">🃏 ${T("Birthday cards", "Geburtstagskarten")}</button></div>
    <p class="mut small">${T("Flashcards come back right before you forget them and also work in car mode.", "Karteikarten kommen kurz bevor du sie vergisst wieder und laufen auch im Automodus.")}</p>
  </section>`;
  $("#mHow").onclick = howItWorks;
  $$("[data-go]", el).forEach((b) => b.onclick = () => go(b.dataset.go));
  $$("[data-mg]", el).forEach((b) => b.onclick = () => (b.dataset.mg === "pegs" ? pegPicker() : b.dataset.mg === "de" ? germanTricks() : go("memoq", { game: b.dataset.mg })));
  bindPegLang(el, () => { toast(T("Reload the app once to switch the picture word flashcards too", "App einmal neu laden, damit auch die Merkwort-Karteikarten wechseln"), 3500); go("memo"); });
  $$("[data-deck]", el).forEach((b) => b.onclick = () => { const id = memoDeck(b.dataset.deck); if (deckById(id)) go("deck", id); else toast(T("Reload the app once to load these cards", "App einmal neu laden, um diese Karten zu laden")); });
  const conv = $("#mConv"); conv.oninput = () => { const v = conv.value.replace(/\D/g, "").slice(0, 24); $("#mConvOut").innerHTML = v ? pegLine(v) + (v.length > 1 ? `<p class="small mut" style="width:100%">${scene(T("you", "du"), pegsFor(v).slice(0, 3))}</p>` : "") : ""; };
  const wd = $("#mWord"); wd.oninput = () => { const n = majorOf(wd.value); $("#mWordOut").innerHTML = wd.value.trim() ? (n ? `${esc(wd.value)} = <b>${n}</b>` : T("No code sounds in this word", "Keine Code-Laute in diesem Wort")) : ""; };
};

/* ---------- "how it works": short lessons ---------- */
function howItWorks() {
  const l = pegL(), P = PEG[l];
  const ex = S.lang === "de" ? [["Geburtstag 14.3.", "14 = Tor, 03 = Sumo", "Einstein schießt einen Sumo-Ringer ins Tor."], ["1492 Kolumbus", "14 = Tor, 92 = Bahn", "Kolumbus' Schiff fährt durch ein Tor auf eine Bahn."], ["Telefon 0171 …", "01 = Seide, 71 = Kette", "Eine Seidenkette klingelt."]]
    : [["Birthday March 14", "03 = sumo, 14 = tire", "Einstein rolls a tire at a sumo wrestler."], ["1492 Columbus", "14 = tire, 92 = bone", "Columbus' ship hits a giant tire full of bones."], ["Phone 619 …", "61 = sheet, 9 = bee", "A bee flies out from under a bed sheet."]];
  sheet(`<h2>📖 ${T("How it works", "So geht's")}</h2>
    <div class="card"><h3>💡 ${T("The idea", "Die Idee")}</h3><p>${T("Your brain forgets digits but remembers funny, moving pictures. So we turn numbers into pictures and glue them to the person or event.", "Dein Gehirn vergisst Ziffern, aber merkt sich lustige, bewegte Bilder. Also machen wir aus Zahlen Bilder und kleben sie an die Person oder das Ereignis.")}</p></div>
    <div class="card"><h3>🔤 ${T("Step 1: each digit is a sound (Major System)", "Schritt 1: jede Ziffer ist ein Laut (Major-System)")}</h3>
      <div class="mcode">${MAJOR.map(([d, en, de, he, hd]) => `<div><b>${d}</b><span>${l === "de" ? de : en}</span><small>${S.lang === "de" ? hd : he}</small></div>`).join("")}</div>
      <p class="small mut">${T(l === "de" ? "Vowels and h are free fillers." : "Vowels and w, h, y are free fillers. Only the sound counts, not the spelling.", l === "de" ? "Vokale und h sind freie Füller. Es zählt der Laut, nicht die Schreibweise." : "Vokale und w, h, y sind freie Füller.")}</p></div>
    <div class="card"><h3>🏷️ ${T("Step 2: each number is a picture word", "Schritt 2: jede Zahl ist ein Merkwort")}</h3>
      <p>${T("Put vowels between the sounds and you get a word:", "Setz Vokale zwischen die Laute und du bekommst ein Wort:")} ${[14, 21, 32, 47, 86, 95].map((n) => `<b>${n}</b> = ${esc(P[n])}`).join(", ")}.</p>
      <p class="small mut">${T("Learn ten words a day with the picture word game. After ten days you know all 100 for life.", "Lerne zehn Wörter am Tag mit dem Merkwort-Spiel. Nach zehn Tagen kennst du alle 100 fürs Leben.")}</p></div>
    <div class="card"><h3>🎬 ${T("Step 3: make a crazy scene", "Schritt 3: mach eine verrückte Szene")}</h3>
      ${ex.map(([a, b, c]) => `<p><b>${a}</b><br><span class="mut small">${b}</span><br>→ ${c}</p>`).join("")}
      <p class="small mut">${T("Big, funny, moving and noisy scenes stick best. See it for three seconds, then let it go.", "Große, lustige, bewegte und laute Szenen bleiben am besten hängen. Drei Sekunden anschauen, dann loslassen.")}</p></div>
    <div class="card"><h3>📞 ${T("Tips for long numbers", "Tipps für lange Zahlen")}</h3><ul>
      <li>${T("Split phone numbers into pairs and tell a little story with the pictures, in order.", "Teile Telefonnummern in Zweier und erzähl mit den Bildern eine kleine Geschichte, der Reihe nach.")}</li>
      <li>${T("Memory palace: put each picture at a place on a walk through your home (door, hallway, kitchen…). Memory champions do this.", "Gedächtnispalast: leg jedes Bild an einen Ort auf einem Weg durch deine Wohnung (Tür, Flur, Küche…). So machen es Gedächtnismeister.")}</li>
      <li>${T("Years: when the century is clear, the last two digits are enough (1989 → 89).", "Jahreszahlen: wenn das Jahrhundert klar ist, reichen die letzten zwei Ziffern (1989 → 89).")}</li>
      <li>${T("Repeat after 1 day, 3 days and a week. The flashcards do this for you.", "Wiederhole nach 1 Tag, 3 Tagen und einer Woche. Die Karteikarten machen das für dich.")}</li></ul></div>
    <div class="row"><button class="btn pri" id="howGo">🔤 ${T("Start with the sound code", "Mit dem Laut-Code anfangen")}</button><button class="btn" id="howOk">${T("Close", "Schließen")}</button></div>`, (s) => {
    $("#howOk", s).onclick = closeSheet; $("#howGo", s).onclick = () => { closeSheet(); go("memoq", { game: "code" }); };
  });
}

/* ---------- picture word game: pick ten numbers at a time ---------- */
function pegPicker() {
  const P = PEG[pegL()];
  sheet(`<h2>🏷️ ${T("Picture words", "Merkwörter")}</h2><p class="mut">${T("Pick a group of ten. Look at the words first, then play.", "Wähle eine Zehnergruppe. Schau dir erst die Wörter an, dann spiel.")}</p>
    <div class="chips">${Array.from({ length: 10 }, (_, i) => `<button class="chip ${(S.memo.pegRange || 0) === i ? "on" : ""}" data-pr="${i}">${pad2(i * 10)}–${i * 10 + 9}</button>`).join("")}<button class="chip ${S.memo.pegRange === "all" ? "on" : ""}" data-pr="all">🎲 ${T("All 100", "Alle 100")}</button></div>
    <div class="mpegs" id="prList" style="margin:14px 0"></div>
    <button class="btn pri wide big" id="prGo">▶ ${T("Play", "Spielen")}</button>`, (s) => {
    const draw = () => { const r = S.memo.pegRange ?? 0, ids = r === "all" ? [] : Array.from({ length: 10 }, (_, i) => r * 10 + i);
      $("#prList", s).innerHTML = ids.length ? ids.map((n) => `<button class="mpeg" data-say="${esc(P[n])}"><b>${pad2(n)}</b>${esc(P[n])}</button>`).join("") : `<p class="mut">${T("A mix of all 100 words.", "Eine Mischung aus allen 100 Wörtern.")}</p>`;
      $$("[data-say]", s).forEach((b) => b.onclick = () => Voice.say(b.dataset.say, pegL() === "de" ? "de-DE" : "en-US", { force: true }));
      $$("[data-pr]", s).forEach((b) => b.classList.toggle("on", String(r) === b.dataset.pr)); };
    $$("[data-pr]", s).forEach((b) => b.onclick = () => { S.memo.pegRange = b.dataset.pr === "all" ? "all" : +b.dataset.pr; save(); draw(); });
    $("#prGo", s).onclick = () => { closeSheet(); go("memoq", { game: "pegs" }); };
    draw();
  });
}

/* ---------- question makers for each game ---------- */
const DAYS_IN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const Games = {
  code() { // digit -> sounds, sounds -> digit
    const l = pegL();
    return shuffle(MAJOR).slice(0, 10).map(([d, en, de, he, hd], i) => {
      const snd = l === "de" ? de : en, hint = `<b>${d}</b> = ${snd} · ${S.lang === "de" ? hd : he}`;
      if (i % 2) return { q: `<div class="mbig">${snd}</div><p class="mut">${T("Which digit is this sound?", "Welche Ziffer ist dieser Laut?")}</p>`, kind: "mc", a: String(d), opts: shuffle([String(d), ...shuffle(MAJOR.filter((x) => x[0] !== d)).slice(0, 3).map((x) => String(x[0]))]), hint };
      return { q: `<div class="mbig">${d}</div><p class="mut">${T("Which sound is this digit?", "Welcher Laut ist diese Ziffer?")}</p>`, kind: "mc", a: snd, opts: shuffle([snd, ...shuffle(MAJOR.filter((x) => x[0] !== d)).slice(0, 3).map((x) => (l === "de" ? x[2] : x[1]))]), hint };
    });
  },
  pegs() {
    const P = PEG[pegL()], r = S.memo.pegRange ?? 0, pool = r === "all" ? shuffle(Array.from({ length: 100 }, (_, i) => i)).slice(0, 10) : Array.from({ length: 10 }, (_, i) => r * 10 + i);
    return shuffle(pool).map((n, i) => {
      const hint = `<b>${pad2(n)}</b> = ${esc(P[n])} <span class="mut">(${pad2(n).split("").map((d) => (pegL() === "de" ? MAJOR[d][2] : MAJOR[d][1]).split(",")[0]).join(" + ")})</span>`;
      if (i % 3 === 2) return { q: `<div class="mbig">${esc(P[n])}</div><p class="mut">${T("Which number is this word?", "Welche Zahl ist dieses Wort?")}</p>`, kind: "type", a: pad2(n), alt: [String(n)], hint };
      const others = shuffle((r === "all" ? Array.from({ length: 100 }, (_, i) => i) : pool).filter((x) => x !== n)).slice(0, 3);
      return { q: `<div class="mbig">${pad2(n)}</div><p class="mut">${T("Which picture word?", "Welches Merkwort?")}</p>`, kind: "mc", a: P[n], opts: shuffle([P[n], ...others.map((x) => P[x])]), hint, say: P[n] };
    });
  },
  hist() {
    return shuffle(HIST).slice(0, 10).map(([y, e, en, de, md], i) => {
      const name = S.lang === "de" ? de : en, ys = String(y), pg = ys.length >= 3 ? pegsFor(ys.slice(-2)) : pegsFor(ys);
      const hint = `<b>${yearTxt(y)}</b>${md ? ` · ${fmtDM(+md.slice(0, 2), +md.slice(3))}` : ""}<div class="mpegs">${pegLine(ys)}</div><p class="small">${scene(name, pg)}</p>${verseFor(y)}`;
      const q = `<div class="mev">${e}</div><h2>${esc(name)}</h2><p class="mut">${T("In which year?", "In welchem Jahr?")}</p>`;
      if (i % 2) return { q, kind: "type", a: ys, hint, near: true };
      const opts = new Set([y]); while (opts.size < 4) { const d = y + pick([-1, 1]) * (1 + (Math.random() * (y > 1500 ? 30 : 120) | 0)); if (d > 0 && d <= 2026) opts.add(d); }
      return { q, kind: "mc", a: ys, opts: shuffle([...opts].map(String)), hint };
    });
  },
  bday(list) { // list of [name, emoji, month, day, year?]
    return shuffle(list).slice(0, 10).map(([n, e, mo, d, y]) => ({
      q: `<div class="mev">${e}</div><h2>${esc(n)}</h2><p class="mut">${T("When is the birthday?", "Wann ist der Geburtstag?")}</p>`, kind: "date", a: `${mo}-${d}`,
      hint: `<b>🎂 ${fmtDM(mo, d)}${y ? (S.lang === "de" ? " " : ", ") + y : ""}</b><div class="mpegs">${(S.lang === "de" ? [pad2(d), pad2(mo)] : [pad2(mo), pad2(d)]).map((x) => pegChip(x)).join("")}</div><p class="small">${scene(n, (S.lang === "de" ? [pad2(d), pad2(mo)] : [pad2(mo), pad2(d)]).map((x) => [x, pegOf(x)]))}</p>`
    }));
  },
  phone(list) { // list of [name, emoji, number]; learn first, then type it back
    return shuffle(list).slice(0, 5).map(([n, e, num]) => ({
      learn: `<div class="mev">${e}</div><h2>${esc(n)}</h2><div class="mnum">${esc(num)}</div><div class="mpegs">${pegLine(num)}</div><p class="small">${scene(n, pegsFor(num).slice(0, 3))}${pegsFor(num).length > 3 ? T(" …then continue the story with the next pictures.", " …dann erzähl die Geschichte mit den nächsten Bildern weiter.") : ""}</p>`,
      q: `<div class="mev">${e}</div><h2>${esc(n)}</h2><p class="mut">${T("Type the number", "Tippe die Nummer")}</p>`, kind: "type", a: num.replace(/\D/g, ""), tel: true,
      hint: `<div class="mnum">${esc(num)}</div><div class="mpegs">${pegLine(num)}</div>`
    }));
  }
};
/* ---------- v1.12: German memory tricks (Zahl-Reim, Zahl-Form, Merksprüche) ---------- */
// the classic 1–10 rhyme pegs: [digit, emoji, German, English]
const REIM = [[1, "🍅", "eins – Heinz (Ketchup)", "one – bun"], [2, "🥣", "zwei – Brei", "two – shoe"], [3, "🥚", "drei – Ei", "three – tree"], [4, "🍺", "vier – Bier", "four – door"], [5, "🧦", "fünf – Strümpf'", "five – hive"],
  [6, "🧙‍♀️", "sechs – Hex'", "six – sticks"], [7, "🥕", "sieben – Rüben", "seven – heaven"], [8, "🛥️", "acht – Yacht", "eight – gate"], [9, "🏚️", "neun – Scheun'", "nine – wine"], [10, "🦶", "zehn – Zeh", "ten – hen"]];
const REIM_E = { en: ["", "🍞", "👟", "🌳", "🚪", "🐝", "🥢", "😇", "🚧", "🍷", "🐔"] };
// number shapes: [digit, emoji, German, English]
const FORM = [[0, "⚽", "Ball", "ball"], [1, "🕯️", "Kerze", "candle"], [2, "🦢", "Schwan", "swan"], [3, "🔱", "Dreizack", "trident"], [4, "⛵", "Segelboot", "sailboat"],
  [5, "🪝", "Haken", "hook"], [6, "🏌️", "Golfschläger", "golf club"], [7, "🪃", "Bumerang", "boomerang"], [8, "⛄", "Schneemann", "snowman"], [9, "🎈", "Luftballon", "balloon"]];
// German date verses: [year (negative = BC), emoji, verse, event DE, event EN, classic?, English rhyme]
const VERSE = [
  [-753, "🐺", "Sieben – fünf – drei, Rom schlüpft aus dem Ei.", "Gründung Roms", "Rome is founded", 1],
  [-333, "⚔️", "Drei – drei – drei, bei Issos Keilerei.", "Alexander siegt bei Issos", "Alexander wins at Issus", 1],
  [9, "🌲", "Neun nach Christ, im Teutoburger Wald, wird's für Varus' Legionen kalt.", "Varusschlacht", "Battle of the Teutoburg Forest"],
  [800, "👑", "Achthundert, Weihnachtsfest in Rom: Karl wird Kaiser unterm Dom.", "Karl der Große wird Kaiser", "Charlemagne crowned emperor"],
  [1492, "⛵", "Vierzehnhundertzweiundneunzig, Kolumbus segelt übers Meer – Amerika war nicht das Ziel, nach Indien wollte er.", "Kolumbus erreicht Amerika", "Columbus reaches America", 0, "In fourteen hundred ninety-two, Columbus sailed the ocean blue."],
  [1517, "🔨", "Fünfzehnhundertsiebzehn – klopf, klopf, klopf: Luthers Thesen an der Tür, die Kirche fasst sich an den Kopf.", "Luthers 95 Thesen", "Luther's 95 theses"],
  [1618, "🪟", "Sechzehnhundertachtzehn, Prager Fenstersturz – dreißig Jahre Krieg, und die waren gar nicht kurz.", "Dreißigjähriger Krieg beginnt", "Thirty Years' War begins"],
  [1648, "🕊️", "Sechzehnhundertachtundvierzig, Westfalen gibt Ruh': Der lange Krieg ist endlich zu.", "Westfälischer Friede", "Peace of Westphalia"],
  [1789, "🇫🇷", "Siebzehnhundertneunundachtzig, Paris steht auf: Die Bastille fällt, die Revolution nimmt ihren Lauf.", "Sturm auf die Bastille", "Storming of the Bastille"],
  [1871, "🦅", "Achtzehnhunderteinundsiebzig, Spiegelsaal, Versailles: Das Deutsche Reich wird ausgerufen, Kaiser Wilhelm ist dabei.", "Deutsches Kaiserreich gegründet", "German Empire founded"],
  [1914, "💣", "Neunzehnhundertvierzehn, Sommerzeit: Der Erste Weltkrieg macht sich breit.", "Der Erste Weltkrieg beginnt", "World War I begins"],
  [1945, "🕊️", "Neunzehnhundertfünfundvierzig, achter Mai: Der Krieg in Europa ist vorbei.", "Kriegsende in Europa", "World War II ends in Europe"],
  [1961, "🧱", "Neunzehnhunderteinundsechzig, Stein auf Stein: Die Mauer sperrt Berlin ein.", "Bau der Berliner Mauer", "Berlin Wall built"],
  [1969, "🌕", "Neunzehnhundertneunundsechzig, der Traum wird wahr: Armstrong hüpft durch Mondstaub, wunderbar!", "Erste Mondlandung", "First Moon landing"],
  [1989, "🎉", "Neunzehnhundertneunundachtzig, neunter November: Die Mauer fällt, Berlin feiert bis Dezember.", "Fall der Berliner Mauer", "Fall of the Berlin Wall"],
  [1990, "🇩🇪", "Neunzehnhundertneunzig, Oktober Nummer drei: Ost und West sind wieder eins, Deutschland feiert frei.", "Deutsche Wiedervereinigung", "German reunification"]
];
const verseYear = (y) => (y < 0 ? `${-y} ${T("BC", "v. Chr.")}` : yearTxt(y));
const verseFor = (y) => { const v = VERSE.find((x) => x[0] === y); return v ? `<p class="small mverse">📜 <i>${esc(v[2])}</i>${v[6] && S.lang !== "de" ? `<br><i>${esc(v[6])}</i>` : ""}</p>` : ""; };
function germanTricks() {
  const en = pegL() === "en";
  sheet(`<h2>🇩🇪 ${T("German memory tricks", "Deutsche Merkhilfen")}</h2>
    <p class="mut">${T("Proven tricks from German memory training. Start with the rhymes, they take five minutes.", "Bewährte Tricks aus dem Gedächtnistraining. Fang mit den Reimen an, die sitzen in fünf Minuten.")}</p>
    <div class="card"><h3>🎵 ${T("Number rhymes (Zahl-Reim-System)", "Zahl-Reim-System")}</h3>
      <p class="small mut">${T("Each number rhymes with a picture. Perfect for short lists: put item 1 on the Heinz bottle, item 2 in the porridge…", "Jede Zahl reimt sich auf ein Bild. Ideal für kurze Listen: Punkt 1 an die Ketchupflasche, Punkt 2 in den Brei…")}</p>
      <div class="mpegs">${REIM.map(([d, e, de, eng]) => `<span class="mpeg"><b>${d}</b>${e} ${esc(de)}${S.lang !== "de" || en ? `<small>${REIM_E.en[d]} ${esc(eng)}</small>` : ""}</span>`).join("")}</div></div>
    <div class="card"><h3>✏️ ${T("Number shapes (Zahl-Form-System)", "Zahl-Form-System")}</h3>
      <p class="small mut">${T("Each digit looks like a thing. Great for PINs and short codes.", "Jede Ziffer sieht aus wie ein Ding. Super für PINs und kurze Codes.")}</p>
      <div class="mpegs">${FORM.map(([d, e, de, eng]) => `<span class="mpeg"><b>${d}</b>${e} ${esc(de)}${S.lang !== "de" ? `<small>${esc(eng)}</small>` : ""}</span>`).join("")}</div></div>
    <div class="card"><h3>📜 ${T("Date verses (Merksprüche)", "Merksprüche für Jahreszahlen")}</h3>
      <p class="small mut">${T("Rhymes stick because rhythm and sound help the memory. The first two are classics every German pupil knows.", "Reime bleiben hängen, weil Rhythmus und Klang dem Gedächtnis helfen. Die ersten zwei sind Klassiker aus der Schule.")}</p>
      ${VERSE.map(([y, e, v, de, eng, c]) => `<p><b>${e} ${verseYear(y)}</b> · <span class="mut small">${esc(S.lang === "de" ? de : eng)}${c ? " · ⭐ " + T("classic", "Klassiker") : ""}</span><br><i>${esc(v)}</i></p>`).join("")}</div>
    <div class="card"><h3>💡 ${T("German everyday tips", "Tipps für den Alltag")}</h3><ul>
      <li>${T("Area code as a picture: 089 Munich = 0 See (lake) + 89 Wabe (honeycomb): a honeycomb floats on a lake.", "Vorwahl als Bild: 089 München = 0 See + 89 Wabe: eine Bienenwabe schwimmt im See.")}</li>
      <li>${T("Birthday as DD.MM: 24.12. = 24 Narr (jester) + 12 Tanne (fir): a jester decorates the Christmas tree.", "Geburtstag als TT.MM: 24.12. = 24 Narr + 12 Tanne: ein Narr schmückt den Weihnachtsbaum.")}</li>
      <li>${T("Four-digit PIN = two picture words: 1985 = 19 Taube (dove) + 85 Wal (whale): a dove rides a whale.", "Vierstellige PIN = zwei Merkwörter: 1985 = 19 Taube + 85 Wal: eine Taube reitet auf einem Wal.")}</li>
      <li>${T("Mobile numbers: the prefix (0171, 0160…) is the same for many people, so only learn the rest in pairs.", "Handynummern: die Vorwahl (0171, 0160…) haben viele, lerne nur den Rest in Zweiern.")}</li>
      <li>${T("Say it out loud and make your own verse: what you make up yourself sticks twice as well.", "Sprich es laut und dichte selbst: was du dir selbst ausdenkst, bleibt doppelt so gut hängen.")}</li></ul></div>
    <div class="row"><button class="btn pri" id="gtReim">🎵 ${T("Play rhymes & shapes", "Reime & Formen spielen")}</button><button class="btn pri" id="gtVerse">📜 ${T("Play date verses", "Merksprüche spielen")}</button><button class="btn" id="gtOk">${T("Close", "Schließen")}</button></div>`, (s) => {
    $("#gtOk", s).onclick = closeSheet;
    $("#gtReim", s).onclick = () => { closeSheet(); go("memoq", { game: "reim" }); };
    $("#gtVerse", s).onclick = () => { closeSheet(); go("memoq", { game: "spruch" }); };
  });
}
window.germanTricks = germanTricks;
Games.reim = () => {
  const en = pegL() === "en", word = (r) => (en ? r[3] : r[2]).split(" – ")[1], emo = (r) => (en ? REIM_E.en[r[0]] : r[1]), shp = (f) => (S.lang === "de" ? f[2] : f[3]);
  const rq = shuffle(REIM).slice(0, 5).map((r) => ({ q: `<div class="mbig">${r[0]}</div><p class="mut">${T("Which picture rhymes with this number?", "Welches Bild reimt sich auf diese Zahl?")}</p>`, kind: "mc", a: word(r), opts: shuffle([word(r), ...shuffle(REIM.filter((x) => x !== r)).slice(0, 3).map(word)]), hint: `${emo(r)} <b>${esc(en ? r[3] : r[2])}</b>`, say: en ? r[3] : r[2] }));
  const fq = shuffle(FORM).slice(0, 5).map((f) => ({ q: `<div class="mbig">${f[1]}</div><p class="mut">${T("Which digit has this shape?", "Welche Ziffer hat diese Form?")}</p>`, kind: "mc", a: String(f[0]), opts: shuffle([String(f[0]), ...shuffle(FORM.filter((x) => x !== f)).slice(0, 3).map((x) => String(x[0]))]), hint: `<b>${f[0]}</b> = ${f[1]} ${esc(shp(f))}` }));
  return shuffle([...rq, ...fq]);
};
Games.spruch = () => shuffle(VERSE).slice(0, 8).map(([y, e, v, de, eng], i) => {
  const ys = String(Math.abs(y)), name = S.lang === "de" ? de : eng;
  const q = `<div class="mev">${e}</div><h2>${esc(name)}</h2><p class="mut">${T("In which year?", "In welchem Jahr?")}${y < 0 ? " (" + T("BC", "v. Chr.") + ")" : ""}</p>`;
  const hint = `<b>${verseYear(y)}</b><p class="small mverse">📜 <i>${esc(v)}</i></p>`;
  if (i % 2) return { q, kind: "type", a: ys, hint, near: true };
  const opts = new Set([Math.abs(y)]); while (opts.size < 4) { const d = Math.abs(y) + pick([-1, 1]) * (1 + (Math.random() * 40 | 0)); if (d > 0 && d <= 2026) opts.add(d); }
  return { q, kind: "mc", a: ys, opts: shuffle([...opts].map(String)), hint };
});
const famousList = () => FAMOUS.map(([n, e, d]) => [n, e, +d.slice(5, 7), +d.slice(8), d.slice(0, 4)]);
const FACES = ["🧑‍🦰", "👩‍🦳", "👨‍🦲", "🧔", "👱‍♀️", "👩‍🎤", "🧑‍🍳", "👨‍🚀", "👩‍🔬", "🧙‍♂️", "🤠", "👩‍✈️", "🧑‍🎨", "👮‍♀️", "🕵️‍♂️", "🧑‍🌾"];
const NAMES = ["Anna", "Ben", "Clara", "David", "Emma", "Felix", "Greta", "Hans", "Ida", "Jonas", "Karla", "Leo", "Mia", "Noah", "Olga", "Paul", "Rosa", "Sam", "Tina", "Uwe"];
function randomPhone() {
  const r = (n) => Array.from({ length: n }, () => Math.random() * 10 | 0).join("");
  if (S.lang === "de") return `${pick(["0151", "0152", "0160", "0162", "0170", "0171", "0172", "0175", "0176", "0179"])} ${r(3)} ${r(4)}`;
  return `(${2 + (Math.random() * 8 | 0)}${r(2)}) ${2 + (Math.random() * 8 | 0)}${r(2)}-${r(4)}`;
}

/* ---------- one game screen for all of them ---------- */
const GAME_TITLE = { code: ["🔤", "Sound code", "Laut-Code"], pegs: ["🏷️", "Picture words", "Merkwörter"], hist: ["🏛️", "History dates", "Geschichtsdaten"], famous: ["🌟", "Famous birthdays", "Berühmte Geburtstage"], mybday: ["🎂", "My birthdays", "Meine Geburtstage"], phone: ["📞", "Phone numbers", "Telefonnummern"], myphone: ["📞", "My numbers", "Meine Nummern"], reim: ["🎵", "Rhymes & shapes", "Reime & Formen"], spruch: ["📜", "Date verses", "Merksprüche"] };
Views.memoq = (el, a = {}) => {
  const g = a.game || "code", tt = GAME_TITLE[g];
  const items = g === "famous" ? Games.bday(famousList()) : g === "mybday" ? Games.bday(S.memo.people.map((p) => [p.n, "🎂", p.m, p.d, p.y])) : g === "phone" ? Games.phone(Array.from({ length: 3 }, () => [pick(NAMES), pick(FACES), randomPhone()])) : g === "myphone" ? Games.phone(S.memo.phones.map((p) => [p.n, "📞", p.num])) : Games[g]();
  if (!items.length) return go("memo");
  let i = 0, right = 0, learning = !!items[0].learn; Snd.unlock();
  const back = g === "reim" || g === "spruch" ? "memo" : g === "famous" || g === "mybday" ? "memobday" : g === "phone" || g === "myphone" ? "memophone" : "memo";
  const draw = () => {
    const it = items[i];
    el.innerHTML = `<section class="card memoq"><div class="mqtop"><b>${tt[0]} ${T(tt[1], tt[2])}</b><span class="mut">${i + 1}/${items.length} · ✅ ${right}</span></div>
      <div class="bar"><i style="width:${(i / items.length) * 100}%"></i></div>
      <div class="mqbody">${learning ? `<p class="mut small">👀 ${T("Look, make the scene, then hide it", "Anschauen, Szene ausdenken, dann verdecken")}</p>${it.learn}<button class="btn pri big wide" id="mqGot">🙈 ${T("Got it, test me", "Hab's, frag mich")}</button>` : it.q + answerUI(it)}</div>
      <div id="mqFb"></div></section>
      <button class="btn wide" id="mqQuit">✕ ${T("Stop", "Beenden")}</button>`;
    $("#mqQuit").onclick = () => go(back);
    if (learning) { $("#mqGot").onclick = () => { learning = false; draw(); }; return; }
    bindAnswer(el, it, check);
  };
  const check = (val) => {
    const it = items[i], ok = isRight(it, val), fb = $("#mqFb"); if (fb.dataset.done) return; fb.dataset.done = 1;
    $$(".mqbody button, .mqbody input, .mqbody select", el).forEach((x) => (x.disabled = true));
    $$("[data-opt]", el).forEach((b) => { if (b.dataset.opt === it.a) b.classList.add("ok"); else if (b.dataset.opt === val && !ok) b.classList.add("no"); });
    if (ok) { right++; Snd.sfx("good"); buzz(); addXp(3); } else { Snd.sfx("bad"); buzz(40); }
    const off = it.near && !ok && /^\d+$/.test(val) ? Math.abs(+val - +it.a) : null;
    fb.innerHTML = `<div class="mfb ${ok ? "good" : "bad"}"><b>${ok ? quip("right") : quip("wrong")}</b>${off ? ` <span class="mut">(${T("off by", "daneben um")} ${off})</span>` : ""}<div>${it.hint}</div></div><button class="btn pri wide big" id="mqNext">${i + 1 < items.length ? T("Next ›", "Weiter ›") : T("Finish 🎉", "Fertig 🎉")}</button>`;
    if (it.say) Voice.say(it.say, pegL() === "de" ? "de-DE" : "en-US");
    $("#mqNext").onclick = next; $("#mqNext").focus();
  };
  const next = () => { i++; if (i >= items.length) return finish(); learning = !!items[i].learn; draw(); };
  const finish = () => {
    const pct = Math.round((right / items.length) * 100); S.memo.played++; save();
    if (pct === 100) { Confetti.burst(220); Snd.sfx("win"); if (g === "pegs") badge("pegs"); if (g === "hist") badge("dates"); if (g === "famous" || g === "mybday") badge("bday"); if (g === "phone" || g === "myphone") badge("phone"); } else if (pct >= 60) { Confetti.burst(80); Snd.sfx("match"); }
    addXp(5);
    el.innerHTML = `<section class="card center"><div class="mev">${pct === 100 ? "🏆" : pct >= 60 ? "🎉" : "💪"}</div><h1>${right}/${items.length}</h1>
      <p class="mut">${pct === 100 ? T("Perfect! Your brain is a camera.", "Perfekt! Dein Gehirn ist eine Kamera.") : pct >= 60 ? T("Great job! Once more and it sticks.", "Super! Noch einmal und es sitzt.") : T("Every round makes the pictures stronger. Try again!", "Jede Runde macht die Bilder stärker. Nochmal!")}</p>
      <div class="row" style="justify-content:center"><button class="btn pri big" id="mqAgain">🔁 ${T("Play again", "Nochmal")}</button><button class="btn big" id="mqBack">${T("Back", "Zurück")}</button></div></section>`;
    $("#mqAgain").onclick = () => go("memoq", a); $("#mqBack").onclick = () => go(back);
  };
  draw();
};
function answerUI(it) {
  if (it.kind === "mc") return `<div class="mopts">${it.opts.map((o) => `<button class="btn big" data-opt="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  if (it.kind === "date") {
    const mOpts = MONTHS[S.lang === "de" ? "de" : "en"].map((m, k) => `<option value="${k + 1}">${m}</option>`).join(""), dOpts = Array.from({ length: 31 }, (_, k) => `<option value="${k + 1}">${k + 1}</option>`).join("");
    const dSel = `<select id="mqD"><option value="">${T("Day", "Tag")}</option>${dOpts}</select>`, mSel = `<select id="mqM"><option value="">${T("Month", "Monat")}</option>${mOpts}</select>`;
    return `<div class="mdate">${S.lang === "de" ? dSel + mSel : mSel + dSel}</div><button class="btn pri wide big" id="mqOk">✓ ${T("Check", "Prüfen")}</button><button class="btn wide" id="mqIdk" style="margin-top:8px">🤷 ${T("No idea, show me", "Keine Ahnung, zeig's mir")}</button>`;
  }
  return `<input type="text" id="mqIn" class="mqin" inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="${it.tel ? "📞" : "?"}"><button class="btn pri wide big" id="mqOk">✓ ${T("Check", "Prüfen")}</button><button class="btn wide" id="mqIdk" style="margin-top:8px">🤷 ${T("No idea, show me", "Keine Ahnung, zeig's mir")}</button>`;
}
function bindAnswer(el, it, check) {
  if (it.kind === "mc") return $$("[data-opt]", el).forEach((b) => b.onclick = () => check(b.dataset.opt));
  const idk = $("#mqIdk", el); if (idk) idk.onclick = () => check("");
  if (it.kind === "date") { $("#mqOk", el).onclick = () => { const d = $("#mqD", el).value, m = $("#mqM", el).value; if (!d || !m) return toast(T("Pick day and month", "Tag und Monat wählen")); check(`${m}-${d}`); }; return; }
  const inp = $("#mqIn", el); setTimeout(() => inp.focus(), 50);
  const go2 = () => { const v = inp.value.replace(/\D/g, ""); if (!v) return toast(T("Type a number first", "Erst eine Zahl eintippen")); check(v); };
  $("#mqOk", el).onclick = go2; inp.onkeydown = (e) => { if (e.key === "Enter") go2(); };
}
const isRight = (it, v) => v === it.a || (it.alt || []).includes(v);

/* ---------- birthdays: your own people + famous ones ---------- */
function daysUntil(m, d) { const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()); let n = new Date(now.getFullYear(), m - 1, d); if (n < t0) n = new Date(now.getFullYear() + 1, m - 1, d); return Math.round((n - t0) / 864e5); }
const upcoming = () => S.memo.people.map((p) => ({ ...p, left: daysUntil(p.m, p.d) })).sort((a, b) => a.left - b.left);
const ageNext = (p) => { const n = new Date(); n.setDate(n.getDate() + p.left); return n.getFullYear() - p.y; };
const bdayRow = (p) => `<div class="mrow"><span class="em">🎂</span><div><b>${esc(p.n)}</b><small>${fmtDM(p.m, p.d)}${p.y ? ` · ${T("turns", "wird")} ${ageNext(p)}` : ""} · <span class="mpegs inl">${(S.lang === "de" ? [pad2(p.d), pad2(p.m)] : [pad2(p.m), pad2(p.d)]).map((x) => pegChip(x)).join("")}</span></small></div><span class="pill">${p.left === 0 ? T("today! 🎉", "heute! 🎉") : p.left === 1 ? T("tomorrow", "morgen") : `${p.left} ${T("days", "Tage")}`}</span>${p.id ? `<button class="btn sm" data-del="${p.id}" aria-label="${T("Delete", "Löschen")}">🗑️</button>` : ""}</div>`;
Views.memobday = (el) => {
  const list = upcoming();
  el.innerHTML = `<section class="card"><h1>🎂 ${T("Birthdays", "Geburtstage")}</h1>
    <p class="mut">${T("Day and month become two picture words. Picture the person playing with both. That's it!", "Tag und Monat werden zu zwei Merkwörtern. Stell dir die Person vor, wie sie mit beiden spielt. Fertig!")}</p>
    <div class="row"><button class="btn pri" id="bFam">🌟 ${T("Famous birthdays game", "Spiel: berühmte Geburtstage")}</button>${list.length ? `<button class="btn pri" id="bMine">🎂 ${T("Practice my people", "Meine Leute üben")}</button>` : ""}</div></section>
  <section class="card"><h3>➕ ${T("Add someone", "Jemanden hinzufügen")}</h3>
    <input type="text" id="bN" placeholder="${T("Name", "Name")}" maxlength="40" autocomplete="off">
    <div class="mdate" style="margin-top:8px"><select id="bD"><option value="">${T("Day", "Tag")}</option>${Array.from({ length: 31 }, (_, k) => `<option>${k + 1}</option>`).join("")}</select>
      <select id="bM"><option value="">${T("Month", "Monat")}</option>${MONTHS[S.lang === "de" ? "de" : "en"].map((m, k) => `<option value="${k + 1}">${m}</option>`).join("")}</select>
      <input type="number" id="bY" placeholder="${T("Year (optional)", "Jahr (optional)")}" min="1900" max="2030"></div>
    <div id="bPrev" class="small" style="margin:8px 0"></div>
    <button class="btn pri wide" id="bAdd">➕ ${T("Add", "Hinzufügen")}</button>
    <p class="mut small">${T("Stored only on this phone.", "Wird nur auf diesem Handy gespeichert.")}</p></section>
  ${list.length ? `<section class="card"><h3>🎈 ${T("Your people", "Deine Leute")} (${list.length})</h3>${list.map(bdayRow).join("")}</section>` : ""}`;
  $("#bFam").onclick = () => go("memoq", { game: "famous" });
  if ($("#bMine")) $("#bMine").onclick = () => go("memoq", { game: "mybday" });
  const prev = () => { const n = $("#bN").value.trim() || T("Your friend", "Dein Freund"), d = +$("#bD").value, m = +$("#bM").value; if (!d || !m) return ($("#bPrev").innerHTML = ""); const ps = (S.lang === "de" ? [pad2(d), pad2(m)] : [pad2(m), pad2(d)]).map((x) => [x, pegOf(x)]); $("#bPrev").innerHTML = `<div class="mpegs">${ps.map(([x, w]) => pegChip(x, w)).join("")}</div>${scene(n, ps)}`; };
  ["#bN", "#bD", "#bM"].forEach((s) => ($(s).oninput = prev));
  $("#bAdd").onclick = () => {
    const n = $("#bN").value.trim(), d = +$("#bD").value, m = +$("#bM").value, y = +$("#bY").value || 0;
    if (!n || !d || !m) return toast(T("Name, day and month please", "Bitte Name, Tag und Monat"));
    if (d > DAYS_IN[m - 1]) return toast(T("That day doesn't exist in this month", "Diesen Tag gibt es in dem Monat nicht"));
    S.memo.people.push({ id: Date.now().toString(36), n, d, m, y: y > 1900 && y <= new Date().getFullYear() ? y : 0 }); save(); Snd.sfx("match"); toast("🎂 " + T("Saved", "Gespeichert")); go("memobday");
  };
  $$("[data-del]", el).forEach((b) => b.onclick = () => { const p = S.memo.people.find((x) => x.id === b.dataset.del); if (!p || !confirm(T(`Remove ${p.n}?`, `${p.n} entfernen?`))) return; S.memo.people = S.memo.people.filter((x) => x !== p); save(); go("memobday"); });
};

/* ---------- phone numbers ---------- */
Views.memophone = (el) => {
  const L = S.memo.phones;
  el.innerHTML = `<section class="card"><h1>📞 ${T("Phone numbers", "Telefonnummern")}</h1>
    <p class="mut">${T("Split the number into pairs, turn each pair into its picture word and tell a short story in order. Look, picture it, then type it from memory.", "Teile die Nummer in Zweier, mach aus jedem Paar sein Merkwort und erzähl der Reihe nach eine kurze Geschichte. Anschauen, vorstellen, dann aus dem Kopf eintippen.")}</p>
    <div class="row"><button class="btn pri" id="pRnd">🎲 ${T("Practice with made-up numbers", "Mit erfundenen Nummern üben")}</button>${L.length ? `<button class="btn pri" id="pMine">📞 ${T("Practice my numbers", "Meine Nummern üben")}</button>` : ""}</div></section>
  <section class="card"><h3>➕ ${T("Add a number you want to know by heart", "Nummer hinzufügen, die du auswendig können willst")}</h3>
    <input type="text" id="pN" placeholder="${T("Name, e.g. Mom", "Name, z. B. Mama")}" maxlength="40" autocomplete="off">
    <input type="tel" id="pNum" placeholder="${T("Number", "Nummer")}" style="margin-top:8px" autocomplete="off">
    <div id="pPrev" class="mpegs" style="margin:8px 0"></div>
    <button class="btn pri wide" id="pAdd">➕ ${T("Add", "Hinzufügen")}</button>
    <p class="mut small">${T("Stored only on this phone.", "Wird nur auf diesem Handy gespeichert.")}</p></section>
  ${L.length ? `<section class="card"><h3>📇 ${T("Your numbers", "Deine Nummern")}</h3>${L.map((p) => `<div class="mrow"><span class="em">📞</span><div><b>${esc(p.n)}</b><small>${esc(p.num)}</small><div class="mpegs inl">${pegLine(p.num)}</div></div><button class="btn sm" data-del="${p.id}">🗑️</button></div>`).join("")}</section>` : ""}`;
  $("#pRnd").onclick = () => go("memoq", { game: "phone" });
  if ($("#pMine")) $("#pMine").onclick = () => go("memoq", { game: "myphone" });
  $("#pNum").oninput = () => { $("#pPrev").innerHTML = pegLine($("#pNum").value.slice(0, 30)); };
  $("#pAdd").onclick = () => {
    const n = $("#pN").value.trim(), num = $("#pNum").value.trim(); if (!n || num.replace(/\D/g, "").length < 3) return toast(T("Name and number please", "Bitte Name und Nummer"));
    L.push({ id: Date.now().toString(36), n, num: num.slice(0, 30) }); save(); Snd.sfx("match"); go("memophone");
  };
  $$("[data-del]", el).forEach((b) => b.onclick = () => { const p = L.find((x) => x.id === b.dataset.del); if (!p || !confirm(T(`Remove ${p.n}?`, `${p.n} entfernen?`))) return; S.memo.phones = L.filter((x) => x !== p); save(); go("memophone"); });
};

/* ---------- number sprint: how many digits can you hold? ---------- */
Views.memospan = (el) => {
  let len = Math.max(4, Math.min(8, (S.memo.span || 5) - 1)), round = 0, num = "", timer, hear = !!S.memo.hearSpan, best = 0; const ROUNDS = 8; Snd.unlock();
  cleanup = () => { clearTimeout(timer); Voice.stop(); };
  const intro = () => {
    el.innerHTML = `<section class="card center"><h1>⚡ ${T("Number sprint", "Zahlen-Sprint")}</h1>
      <p class="mut">${T("A number flashes up. Turn it into pictures quickly, then type it. Right: one digit more. Wrong: one less.", "Eine Zahl blitzt auf. Schnell in Bilder verwandeln, dann eintippen. Richtig: eine Ziffer mehr. Falsch: eine weniger.")}</p>
      <div class="stats"><div class="stat"><b>👀 ${S.memo.span || "–"}</b><small>${T("best (see)", "Rekord (sehen)")}</small></div><div class="stat"><b>👂 ${S.memo.spanHear || "–"}</b><small>${T("best (hear)", "Rekord (hören)")}</small></div></div>
      <div class="chips" style="justify-content:center;margin:12px 0"><button class="chip ${hear ? "" : "on"}" data-h="0">👀 ${T("See it", "Sehen")}</button><button class="chip ${hear ? "on" : ""}" data-h="1">👂 ${T("Hear it", "Hören")}</button></div>
      <button class="btn pri big wide" id="spGo">▶ ${T("Start", "Start")}</button></section>`;
    $$("[data-h]", el).forEach((b) => b.onclick = () => { hear = S.memo.hearSpan = b.dataset.h === "1"; save(); intro(); });
    $("#spGo").onclick = show;
  };
  const show = () => {
    num = Array.from({ length: len }, (_, k) => (k === 0 ? 1 + (Math.random() * 9 | 0) : Math.random() * 10 | 0)).join("");
    el.innerHTML = `<section class="card center"><div class="mqtop"><b>⚡ ${len} ${T("digits", "Ziffern")}</b><span class="mut">${round + 1}/${ROUNDS}</span></div><div class="mspan" id="spNum">${hear ? "👂" : num.replace(/(\d{2})(?=\d)/g, "$1 ")}</div><div class="timerbar"><i id="spBar" style="width:0"></i></div></section>`;
    const ms = hear ? 0 : 900 + len * 700;
    if (hear) { Voice.say(num.split("").join(", "), S.lang === "de" ? "de-DE" : "en-US", { force: true, rate: 0.85 }).then(() => { timer = setTimeout(ask, 400); }); }
    else { const bar = $("#spBar"); bar.style.transition = `width ${ms}ms linear`; requestAnimationFrame(() => (bar.style.width = "100%")); timer = setTimeout(ask, ms); }
  };
  const ask = () => {
    el.innerHTML = `<section class="card center"><div class="mqtop"><b>⚡ ${len} ${T("digits", "Ziffern")}</b><span class="mut">${round + 1}/${ROUNDS}</span></div><p class="mut">${T("What was the number?", "Wie war die Zahl?")}</p>
      <input type="text" id="spIn" class="mqin" inputmode="numeric" pattern="[0-9]*" autocomplete="off"><button class="btn pri wide big" id="spOk">✓ ${T("Check", "Prüfen")}</button><div id="spFb"></div></section>`;
    const inp = $("#spIn"); setTimeout(() => inp.focus(), 50);
    const done = () => {
      const v = inp.value.replace(/\D/g, ""), ok = v === num; inp.disabled = true; $("#spOk").remove();
      if (ok) { best = Math.max(best, len); Snd.sfx("good"); addXp(2 + Math.floor(len / 3)); } else Snd.sfx("bad");
      $("#spFb").innerHTML = `<div class="mfb ${ok ? "good" : "bad"}"><b>${ok ? "✅ " + quip("right") : "❌ " + num}</b><div class="mpegs">${pegLine(num)}</div></div><button class="btn pri wide big" id="spNext">${round + 1 < ROUNDS ? T("Next ›", "Weiter ›") : T("Finish 🎉", "Fertig 🎉")}</button>`;
      len = Math.max(3, Math.min(24, len + (ok ? 1 : -1))); round++;
      $("#spNext").onclick = () => (round < ROUNDS ? show() : end()); $("#spNext").focus();
    };
    $("#spOk").onclick = done; inp.onkeydown = (e) => { if (e.key === "Enter") done(); };
  };
  const end = () => {
    const k = hear ? "spanHear" : "span", rec = best > (S.memo[k] || 0); if (rec) S.memo[k] = best; if (best >= 10) badge("span10"); save();
    if (rec) { Confetti.burst(200); Snd.sfx("win"); }
    el.innerHTML = `<section class="card center"><div class="mev">${rec ? "🏆" : "⚡"}</div><h1>${best || 0} ${T("digits", "Ziffern")}</h1>
      <p class="mut">${rec ? T("New record!", "Neuer Rekord!") : T("Most people hold about 7 digits. With picture words you can do 20 and more.", "Die meisten Menschen schaffen etwa 7 Ziffern. Mit Merkwörtern schaffst du 20 und mehr.")}</p>
      <div class="row" style="justify-content:center"><button class="btn pri big" id="spAgain">🔁 ${T("Again", "Nochmal")}</button><button class="btn big" id="spBack">${T("Back", "Zurück")}</button></div></section>`;
    $("#spAgain").onclick = () => go("memospan"); $("#spBack").onclick = () => go("memo");
  };
  intro();
};

/* ---------- entry points: home tile and a link on the cards page ---------- */
const _homeMemo = Views.home;
Views.home = (el, arg) => { _homeMemo(el, arg); const g = el.querySelector(".grid"); if (!g) return; g.insertAdjacentHTML("afterbegin", `<button class="tile memotile" id="hMemo"><span class="em">🔢</span><b>${T("Numbers & dates", "Zahlen & Daten")}</b><small>${T("Birthdays, phone numbers, history", "Geburtstage, Telefonnummern, Geschichte")}</small></button>`); $("#hMemo", g).onclick = () => go("memo"); };
const _cardsMemo = Views.cards;
Views.cards = (el, arg) => { _cardsMemo(el, arg); el.insertAdjacentHTML("afterbegin", `<button class="card medlink" id="cMemo"><span>🔢</span><div><b>${T("Numbers & dates", "Zahlen & Daten")}</b><small>${T("Remember birthdays, phone numbers and history dates with picture words", "Geburtstage, Telefonnummern und Jahreszahlen mit Merkwörtern merken")}</small></div><i>›</i></button>`); $("#cMemo", el).onclick = () => go("memo"); };
