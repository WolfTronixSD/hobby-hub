// Badisch-Modus: übersetzt Texte auf der Seite (und das Vorlesen) frei nach Mittelbadisch. Augenzwinkernd, nicht wissenschaftlich!
(function () {
  const MAP = [
    ["Guten Appetit", "Lossen's eich schmecke"], ["Herzlich willkommen", "Grüß Gott mitnand"], ["Willkommen", "Grüß Gott"], ["Hallo", "Salü"], ["Tschüss", "Ade"], ["Auf Wiedersehen", "Ade"],
    ["Wie geht's", "Wie goht's"], ["ein bisschen", "e bissele"], ["ein wenig", "e bissele"], ["Was kochen wir heute", "Was koche mir hit"], ["Dankeschön", "Merci vielmol"], ["Danke", "Merci"], ["Vielen Dank", "Merci vielmol"],
    ["Mittagessen", "z'Mittag"], ["Abendessen", "z'Nacht"], ["Frühstück", "z'Morge"], ["heute", "hit"], ["Heute", "Hit"], ["morgen", "morge"], ["gestern", "geschtern"], ["jetzt", "jetz"], ["Jetzt", "Jetz"],
    ["nicht", "net"], ["Nicht", "Net"], ["nichts", "nix"], ["Nichts", "Nix"], ["etwas", "ebbes"], ["Etwas", "Ebbes"], ["auch", "au"], ["Auch", "Au"], ["sehr", "arg"], ["Sehr", "Arg"],
    ["ist", "isch"], ["Ist", "Isch"], ["sind", "sin"], ["haben", "hän"], ["hast", "hesch"], ["hat", "het"], ["habe", "hab"], ["bist", "bisch"], ["Ich", "I"], ["ich", "i"], ["wir", "mir"], ["Wir", "Mir"], ["euch", "eich"], ["mich", "mi"], ["dich", "di"],
    ["einen", "en"], ["einem", "em"], ["eine", "e"], ["Eine", "E"], ["ein", "e"], ["Ein", "E"], ["kein", "ke"], ["keine", "kei"],
    ["schnell", "gschwind"], ["Schnell", "Gschwind"], ["klein", "klei"], ["kleine", "kleine"], ["schön", "schee"], ["Schön", "Schee"], ["lecker", "guet"], ["Lecker", "Guet"], ["gut", "guet"], ["Gut", "Guet"],
    ["kochen", "koche"], ["Kochen", "Koche"], ["machen", "mache"], ["gehen", "gehe"], ["essen", "esse"], ["Essen", "Esse"], ["backen", "bache"], ["Backen", "Bache"], ["trinken", "trinke"], ["schauen", "gugge"], ["gucken", "gugge"], ["sprechen", "schwätze"], ["reden", "schwätze"],
    ["Kartoffeln", "Grumbiere"], ["Kartoffel", "Grumbier"], ["Karotten", "Gelberiebe"], ["Karotte", "Gelberiebe"], ["Brötchen", "Weckle"], ["Sahne", "Rahm"], ["Marmelade", "Gsälz"], ["Johannisbeeren", "Träuble"],
    ["Kuchen", "Kuche"], ["Mädchen", "Mädle"], ["Junge", "Bue"], ["Stück", "Stückle"], ["Hund", "Hund"], ["Pfannkuchen", "Pfannekueche"], ["Bratkartoffeln", "Brägele"], ["Hefezopf", "Zopf"],
    ["Rezepte", "Rezept"], ["Zutaten", "Zuedade"], ["Freunde", "Freind"], ["Familie", "Familie"], ["Oma", "Oma"], ["Kinder", "Kinner"], ["Leute", "Lit"],
    ["Minuten", "Minude"], ["Stunden", "Stund"], ["Stunde", "Stund"], ["warten", "warte"], ["fertig", "ferdig"], ["Fertig", "Ferdig"], ["richtig", "richdig"], ["Richtig", "Richdig"],
    ["Einkaufsliste", "Ikaufszeddel"], ["Gemüse", "Gmies"], ["Getränke", "Gedränk"], ["daheim", "dehaim"], ["starten", "starte"], ["suchen", "sueche"], ["Bildschirm", "Bildschirm"], ["schon", "scho"]
  ].sort((a, b) => b[0].length - a[0].length);
  const RE = new RegExp("(^|[^A-Za-zÄÖÜäöüß'])(" + MAP.map(([k]) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?=$|[^A-Za-zÄÖÜäöüß])", "g");
  const DICT = Object.fromEntries(MAP);
  const KEY = "cm.dialect";
  let on = localStorage.getItem(KEY) === "badisch";
  const tx = (s) => (on && s ? s.replace(RE, (m, pre, w) => pre + (DICT[w] || w)) : s);
  const SKIP = /^(SCRIPT|STYLE|INPUT|TEXTAREA|SELECT|OPTION|CODE)$/;
  function walk(node) {
    if (!on || !node) return;
    if (node.nodeType === 3) { const p = node.parentNode; if (p && !SKIP.test(p.nodeName) && !(p.closest && p.closest(".notx"))) { const t = tx(node.nodeValue); if (t !== node.nodeValue) node.nodeValue = t; } return; }
    if (node.nodeType !== 1 || SKIP.test(node.nodeName)) return;
    if (node.placeholder) node.placeholder = tx(node.placeholder);
    for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
  }
  let busy = false;
  const obs = new MutationObserver((muts) => { if (busy || !on) return; busy = true; try { muts.forEach((m) => { if (m.type === "characterData") walk(m.target); else m.addedNodes.forEach(walk); }); } finally { busy = false; } });
  function start() { obs.observe(document.body, { childList: true, subtree: true, characterData: true }); if (on) { busy = true; walk(document.body); busy = false; } }
  if (document.body) start(); else addEventListener("DOMContentLoaded", start);
  if (window.SND && SND.say) { const o = SND.say; SND.say = function (text, ...rest) { return o.call(this, tx(text), ...rest); }; }
  window.DIALECT = {
    on: () => on, tx,
    set(v) { on = !!v; localStorage.setItem(KEY, on ? "badisch" : "hochdeutsch"); if (on) { busy = true; walk(document.body); busy = false; } },
    toggle() { DIALECT.set(!on); return on; }
  };
})();
