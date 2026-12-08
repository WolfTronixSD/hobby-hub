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
// Wo einkaufen in Sinzheim (Stand Dez. 2026 – Öffnungszeiten vor dem Besuch prüfen).
window.SINZ_SHOP = [
  { icon: "🧺", t: "Markt & Hofladen", items: [
    ["Sinzheimer Wochenmarkt", "Marktplatz am Rathaus", "Jeden Freitag ca. 7:30–13:00 Uhr: Fleisch & Wurst, Obst & Gemüse aus der Region, Schnaps vom Brenner – und eine Bratwurst auf die Hand.", "Marktplatz Sinzheim"],
    ["Sinzheimer Hofladen – Familie Zoller", "Sinzheim", "Frisches Obst und Gemüse und regionale Produkte direkt vom Hof. Öffnungszeiten vorher checken.", "Sinzheimer Hofladen Zoller"]
  ]},
  { icon: "🏡", t: "Leiberstung", items: [
    ["Unser Dorfladen Leiberstung eG", "Leiberstung, Leiboldstraße", "Der Dorfladen, den die Leiberstunger selbst als Genossenschaft betreiben (seit 2009): Lebensmittel für jeden Tag und Regionales aus der Gegend – und immer Zeit für ein Schwätzle. Öffnungszeiten vorher checken.", "Unser Dorfladen Leiberstung Leiboldstraße Sinzheim"],
    ["Wendelinusfest", "Leiberstung", "Am 2. Sonntag im Oktober feiert Leiberstung – mit Essen, Wein und Musik.", ""]
  ]},
  { icon: "🛒", t: "Supermarkt", items: [
    ["EDEKA Scheck-in Center", "Industriestraße 22", "Seit 2024: großer Markt mit Fokus auf Regionales und Bio – z. B. Gemüse aus Durlach, Eier vom Schnurrenhof (Seebach), Wurst von der Schwarzwälder Metzgerei Winterhalter, Marke „Unsere Heimat“.", "Scheck-in Center Sinzheim Industriestraße 22"]
  ]},
  { icon: "🍷", t: "Winzer in Sinzheim", items: [
    ["Weingut Kopp", "Ebenung, Ebenunger Straße", "Familie Kopp lebt seit 1928 in Ebenung und bewirtschaftet rund 30 ha Bio-Reben. Bekannt für Spätburgunder, Weißburgunder und Riesling (Lage Feigenwäldchen). Neues Weingut mit Blick übers Rheintal, Probierstube und Restaurant „ebanat“.", "Weingut Kopp Ebenung Sinzheim"],
    ["Weingut Liebich", "Ebenung, Im Breitenacker 1", "Kleines Bio-Weingut (seit 2015 zertifiziert) am Fuß des Fremersbergs, ca. 1 ha: pilzwiderstandsfähige Sorten wie Souvignier Gris und Cabernet Cortis, dazu Weiß- und Spätburgunder. Verkauf samstags 11–14 Uhr oder nach Absprache. Mit Ferienwohnung!", "Weingut Liebich Im Breitenacker 1 Sinzheim"],
    ["Weingut Angelika Vogel", "Sinzheim", "Ein weiteres Weingut im Ort – am besten vorher anrufen.", "Weingut Angelika Vogel Sinzheim"]
  ]},
  { icon: "🍇", t: "Winzer gleich nebenan", items: [
    ["Weingut Schloss Neuweier", "Baden-Baden-Neuweier", "Traditionsweingut im Rebland, bekannt für Riesling aus der Bocksbeutel-Lage Mauerberg.", "Weingut Schloss Neuweier"],
    ["Baden-Badener Weinhaus am Mauerberg", "Baden-Baden-Neuweier", "Die Winzergenossenschaft im Rebland – Weine von vielen Winzern der Gegend.", "Baden-Badener Weinhaus am Mauerberg"],
    ["Weingut Jakob Duijn", "Bühl-Kappelwindeck", "Spätburgunder-Spezialist gleich hinter der Gemeindegrenze.", "Weingut Jakob Duijn Bühl"]
  ]},
  { icon: "🎪", t: "Märkte im Jahr", items: [
    ["Frühjahrsmarkt", "Sinzheim", "Am 2. Sonntag nach Ostern.", ""],
    ["Kirchweihmarkt", "Sinzheim", "3. Sonntag im Oktober – Zeit für Zwiebelkuchen und neuen Wein.", ""],
    ["Weihnachtsmarkt", "Sinzheim", "Am 2. Adventswochenende: Glühwein, Bredle, Flammkuchen.", ""]
  ]}
];
window.SINZ_TIPS = [
  ["🌱", "Saison", "April–Juni Spargel und Erdbeeren aus der Rheinebene, Sommer Kirschen und Zwetschgen, Herbst Nüsse, Kastanien, Federweißer und Zwiebelkuchen."],
  ["🧳", "Mitbringsel nach San Diego", "Gut einzupacken: Wein, Kirschwasser & Obstbrände, Senf, Gewürze, Bredle, harter Käse (angeben!). Alkohol im Koffer: in den USA zollfrei meist nur 1 Liter pro Person, darüber wird Zoll fällig."],
  ["🚫", "Achtung US-Zoll", "Wurst, Schinken, Speck und alles mit Fleisch darf NICHT in die USA – auch nicht vakuumiert. Frisches Obst, Gemüse und Samen auch nicht. Lieber in Sinzheim genießen und in San Diego bei Tip Top Meats nachkaufen 🐺."],
  ["🐸", "Halberstung-Tipp", "Wenn du in Halberstung bist: frisch vom Markt in Sinzheim holen und daheim Fröschle-Spätzle kochen!"]
];
// Saisonkalender Sinzheim / Bühl / Rheinebene (Mittelbaden).
window.SEASON_SINZ = {
  1: ["Feldsalat (Ackersalat)", "Grünkohl", "Rosenkohl", "Wirsing", "Schwarzwurzeln", "Lageräpfel"],
  2: ["Feldsalat", "Lauch", "Rotkohl", "Sauerkraut", "Pastinaken", "Lageräpfel"],
  3: ["Bärlauch", "Spinat", "Feldsalat", "Lauch", "Radieschen", "Pastinaken"],
  4: ["Spargel", "Bärlauch", "Rhabarber", "Spinat", "Radieschen", "Frühlingszwiebeln"],
  5: ["Spargel", "Erdbeeren", "Rhabarber", "Kohlrabi", "Kopfsalat", "Kräuter"],
  6: ["Spargel", "Erdbeeren", "Kirschen", "Kohlrabi", "Erbsen", "Johannisbeeren"],
  7: ["Kirschen", "Himbeeren", "Heidelbeeren", "Bohnen", "Zucchini", "Gurken"],
  8: ["Zwetschgen (Bühler Frühzwetschge)", "Mirabellen", "Tomaten", "Mais", "Bohnen", "Brombeeren"],
  9: ["Zwetschgen", "Trauben & Federweißer", "Äpfel", "Birnen", "Zwiebeln", "Kürbis"],
  10: ["Esskastanien (Keschde)", "Walnüsse", "Äpfel", "Kürbis", "Pilze", "Neuer Wein"],
  11: ["Kraut & Sauerkraut", "Rosenkohl", "Feldsalat", "Quitten", "Topinambur", "Lageräpfel"],
  12: ["Feldsalat", "Grünkohl", "Rosenkohl", "Rotkohl", "Nüsse", "Lageräpfel"]
};
window.SEASON_SINZ_NOTE = {
  1: "Feldsalat mit Speck und Kartoffeldressing – der badische Winterklassiker.",
  3: "Bärlauch wächst wild in den Wäldern am Fremersberg – nur sammeln, was du sicher kennst (Verwechslung mit Maiglöckchen!).",
  4: "Spargelzeit! Der Spargel aus der Rheinebene kommt frisch vom Feld auf den Wochenmarkt.",
  5: "Maifest in Halberstung – und die ersten Erdbeeren vom Feld.",
  6: "Spargel gibt's traditionell nur bis Johanni (24. Juni). Kirschen aus Bühl und der Ortenau.",
  7: "Heidelbeeren aus dem Schwarzwald – perfekt für Heidelbeerpfannkuchen.",
  8: "Die Bühler Frühzwetschge aus dem Nachbarort ist berühmt – Zeit für Zwetschgenkuchen!",
  9: "Federweißer und Zwiebelkuchen – die schönste Zeit im Rebland.",
  10: "Kirchweihmarkt am 3. Oktobersonntag. Keschde (Esskastanien) sammeln und rösten.",
  11: "Frisches Sauerkraut vom Fass – zu Schäufele und Bratwurst.",
  12: "Weihnachtsmarkt am 2. Advent – Bredle backen mit Nüssen aus der Gegend."
};
