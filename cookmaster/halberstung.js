// Halberstung – das „Fröschedorf“ bei Sinzheim (Baden-Baden). Facts from sinzheim.de (Ortsteile → Halberstung).
window.REGIONS.hb = { name: "Halberstung", en: "Halberstung", flag: "🐸", col: "#4caf50", col2: "#c5e1a5", emoji: "🐸", motto: "Quak & Guten Appetit!" };
window.PAIR.hb = ["Ein badischer Riesling oder Spätburgunder aus der Gegend um Baden-Baden", "Ein kühles Pils zum Maifest"];
window.SD_PAIR.hb = "Lokal: ein Riesling aus dem Temecula Valley";
window.R.push(
{id:"froeschle-spaetzle",r:"hb",n:"Halberstunger Fröschle-Spätzle",en:"Green herb spaetzle, frog-village style",a:"noodle",t:40,l:1,s:4,st:4.8,c:"#6abf4b",
d:"Grasgrüne Spätzle mit Bärlauch oder Spinat und Kräutern, geschmälzt in Butter mit Bergkäse – zu Ehren des Fröschedorfs Halberstung. Quak!",
i:[[400,"g","Mehl","flour"],[4,"Stk","Eier","eggs"],[100,"g","Bärlauch oder Babyspinat","wild garlic or baby spinach"],[1,"Bund","Petersilie","parsley"],[100,"ml","Wasser","water"],[1,"TL","Salz","salt"],[60,"g","Butter","butter"],[100,"g","Bergkäse, gerieben","Gruyère, grated"],[1,"Stk","Zwiebel","onion"]],
p:["Bärlauch (oder Spinat) und Petersilie mit dem Wasser und den Eiern im Mixer fein pürieren – das wird knallgrün.","Mit Mehl und Salz zu einem zähen Spätzleteig schlagen, bis er Blasen wirft. 10 Min. ruhen lassen.","Teig portionsweise in siedendes Salzwasser schaben oder pressen. Wenn die Fröschle oben schwimmen, abschöpfen.","Zwiebelwürfel in Butter goldbraun schmälzen, Spätzle darin schwenken.","Käse darüberstreuen, kurz schmelzen lassen und mit Salat servieren. Tipp für Kinder: Augen aus zwei Käsekügelchen und einer Olive aufsetzen."],
us:"Bärlauch heißt in den USA „ramps“ (Frühling, Whole Foods/Specialty Produce) oder „wild garlic“. Ersatz: Babyspinat + 1 Knoblauchzehe.",
fun:"Halberstung heißt liebevoll „Fröschedorf“, weil der Sandbach am Dorfrand früher ein Froschparadies war. Wolfi und der Frosch sind jetzt beste Freunde."}
);
window.HB = {
  url: "https://www.sinzheim.de/rathaus-politik/ortsteile/halberstung",
  facts: [
    ["🐸", "Das Fröschedorf", "Halberstung wird liebevoll „Fröschedorf“ genannt: Der Sandbach am östlichen Dorfrand, der Richtung Rhein fließt, war früher ein richtiges Froschparadies."],
    ["📍", "Wo liegt's?", "Ortsteil der Gemeinde Sinzheim (Landkreis Rastatt), rund zwei Kilometer westlich vom Sinzheimer Ortskern nahe der A5. Bis Baden-Baden sind es nur ein paar Kilometer."],
    ["👨‍👩‍👧", "Wie groß?", "Ein kleines, gemütliches Dorf mit gut 700 Einwohnern (Gemeinde Sinzheim, Stand Ende 2025)."],
    ["⛪", "Sehenswert", "Das alte Schulhaus und die Andachtsstätte „Maria unter den Eichen“."],
    ["🏠", "Bürgerbegegnungsstätte", "1990/91 von den Bürgern selbst gebaut, für bis zu 150 Leute – das kulturelle Herz des Dorfes."],
    ["🎶", "Vereine", "Gesangverein „Eintracht“ (gegründet 1910), die Halberstunger Musikanten, die Bürgervereinigung, der Fastnachtsverein, Hobbykicker und die Feuerwehr."],
    ["🎉", "Feste", "Theaterabende, Fastnacht und das Maifest – Gelegenheiten für Flammkuchen, Zwiebelkuchen und ein Viertele."]
  ],
  menu: ["froeschle-spaetzle", "schaeufele", "flammkuchen", "zwiebelkuchen", "spargel-kratzete", "braegele", "bibbeleskaes", "schwarzwaelder", "zwetschgenwaehe", "saure-kutteln", "weinsuppe", "wein-haehnchen"]
};
window.FROG = (cls = "") => `<svg class="${cls}" viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" aria-label="Fröschle"><ellipse cx="60" cy="72" rx="46" ry="32" fill="#4caf50"/><ellipse cx="60" cy="82" rx="30" ry="18" fill="#c5e1a5"/><circle cx="36" cy="40" r="17" fill="#4caf50"/><circle cx="84" cy="40" r="17" fill="#4caf50"/><circle cx="36" cy="40" r="11" fill="#fff"/><circle cx="84" cy="40" r="11" fill="#fff"/><circle cx="38" cy="42" r="5.5" fill="#1f2937"/><circle cx="82" cy="42" r="5.5" fill="#1f2937"/><circle cx="40" cy="40" r="1.8" fill="#fff"/><circle cx="84" cy="40" r="1.8" fill="#fff"/><path d="M34 66 Q60 86 86 66" stroke="#1b5e20" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="30" cy="62" r="5" fill="#f48fb1" opacity=".7"/><circle cx="90" cy="62" r="5" fill="#f48fb1" opacity=".7"/><g><rect x="44" y="12" width="32" height="10" rx="3" fill="#fff" stroke="#e5e7eb" stroke-width="2"/><circle cx="49" cy="9" r="7" fill="#fff"/><circle cx="60" cy="5" r="8" fill="#fff"/><circle cx="71" cy="9" r="7" fill="#fff"/></g><path d="M20 96 q-8 6 -14 4 M26 100 q-4 8 -10 8 M100 96 q8 6 14 4 M94 100 q4 8 10 8" stroke="#388e3c" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`;
