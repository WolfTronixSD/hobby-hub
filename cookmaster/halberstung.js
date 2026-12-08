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
window.FROG = (cls = "", small) => `<img class="frog-hop ${cls}" src="frog-halberstung${small ? "-192.png" : ".webp"}" alt="Halberstung Frosch" draggable="false">`;
