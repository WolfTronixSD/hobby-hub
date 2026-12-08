// Inhalte für Kochschule, Geschichte, Gesundheit, Einkaufsführer, Spartipps, Kräutergarten, Hilfe.
window.REGIONS = {
  b: { name: "Badisch", en: "Baden", flag: "🟨🟥", col: "#ffd23f", col2: "#e63946", emoji: "🍷", motto: "Gott erhalt's!" },
  s: { name: "Schwäbisch", en: "Swabia", flag: "⬛🟨", col: "#1d1d1d", col2: "#ffbe0b", emoji: "🍝", motto: "Schaffe, schaffe, Spätzle mache!" },
  y: { name: "Bayrisch", en: "Bavaria", flag: "🟦⬜", col: "#3a86ff", col2: "#ffffff", emoji: "🥨", motto: "O'zapft is!" },
  mx: { name: "Mexikanisch", en: "Mexican", flag: "🟩⬜🟥", col: "#06a77d", col2: "#d62828", emoji: "🌮", motto: "¡Buen provecho!" },
  es: { name: "Spanisch", en: "Spanish", flag: "🟥🟨", col: "#c1121f", col2: "#ffb703", emoji: "🥘", motto: "¡Que aproveche!" },
  fr: { name: "Französisch", en: "French", flag: "🟦⬜🟥", col: "#1d3557", col2: "#e63946", emoji: "🥖", motto: "Bon appétit!" },
  sm: { name: "Smoothies", en: "Smoothies", flag: "🥤", col: "#ff6fb5", col2: "#7bdff2", emoji: "🥤", motto: "Mix it, Wulf!" },
  dog: { name: "Für den Hund", en: "Dog treats", flag: "🐾", col: "#8d5524", col2: "#ffd6a5", emoji: "🦴", motto: "Wuff Wuff!" }
};

window.PAIR = {
  b: ["Badischer Grauburgunder oder Spätburgunder", "Rothaus Tannenzäpfle (Pils)"],
  s: ["Trollinger mit Lemberger", "Stuttgarter Hofbräu oder ein Dinkelacker"],
  y: ["Helles oder Dunkles (Augustiner, Ayinger)", "Weißbier (Weihenstephaner)"],
  mx: ["Agua fresca oder Horchata", "Mexikanisches Lager (Pacifico, Modelo) oder eine Margarita"],
  es: ["Rioja oder Albariño", "Sangria oder Tinto de Verano"],
  fr: ["Pinot Noir / Burgunder", "Cidre aus der Bretagne"],
  sm: ["Pur genießen", "Mit Eiswürfeln"],
  dog: ["Frisches Wasser", "Ein Spaziergang"]
};
window.SD_PAIR = {
  b: "Lokal: ein Pinot Gris aus dem Temecula Valley",
  s: "Lokal: ein Kellerbier von Fall Brewing (North Park)",
  y: "Lokal: ein Helles von Mike Hess oder Ballast Point",
  mx: "Lokal: Baja-Wein aus dem Valle de Guadalupe",
  es: "Lokal: Tempranillo aus Ramona",
  fr: "Lokal: Pinot Noir aus Santa Barbara County",
  sm: "", dog: ""
};

window.LESSONS = [
  { id: "spaetzle", icon: "🍝", t: "Spätzle schaben wie Oma", lvl: "Basis", body: [
    "Der Teig muss „Blasen werfen“: so lange mit dem Kochlöffel schlagen, bis er zäh und glänzend vom Löffel reißt.",
    "Brett und Messer (oder Teigschaber) ins heiße Wasser tauchen, Teig dünn auf das vordere Brettende streichen.",
    "Mit schnellen Bewegungen feine Streifen ins siedende Salzwasser schaben – immer wieder Messer nass machen.",
    "Sobald sie schwimmen, abschöpfen. Kein Brett? Spätzlepresse, Spätzlehobel oder notfalls ein grobes Sieb mit großen Löchern."],
    quiz: { q: "Woran erkennst du, dass Spätzle fertig sind?", a: ["Sie schwimmen oben", "Sie werden braun", "Nach 20 Minuten"], ok: 0 } },
  { id: "knoedel", icon: "🥟", t: "Knödel formen, die nicht zerfallen", lvl: "Basis", body: [
    "Teig 15 Minuten ruhen lassen, damit das Brot die Flüssigkeit aufnimmt.",
    "Hände nass machen und die Knödel fest und rund drehen – keine Risse an der Oberfläche.",
    "Wasser darf nur sieden, nie sprudelnd kochen. Sprudel = Knödelsuppe.",
    "Erst einen Probeknödel garen: Zerfällt er, etwas Semmelbrösel oder Mehl einkneten."],
    quiz: { q: "Wie heiß sollte das Wasser für Knödel sein?", a: ["Sprudelnd kochend", "Leise siedend", "Lauwarm"], ok: 1 } },
  { id: "kruste", icon: "🐷", t: "Die perfekte Krustenschwarte", lvl: "Fortgeschritten", body: [
    "Schwarte rautenförmig einschneiden, aber nicht ins Fleisch.",
    "Schwarte gut salzen – Salz zieht Wasser, trockene Haut poppt.",
    "Zum Schluss mit Oberhitze/Grill bei 220–240 °C knuspern lassen und dabei bleiben.",
    "Trick: Schwarte vorher 20 Minuten mit der Haut nach unten in Wasser im Ofen garen, dann lässt sie sich leicht schneiden."],
    quiz: { q: "Was macht die Schwarte knusprig?", a: ["Viel Soße darüber", "Trockene Haut, Salz und hohe Hitze", "Niedrige Temperatur"], ok: 1 } },
  { id: "lauge", icon: "🥨", t: "Brezeln laugen – sicher mit Natron", lvl: "Fortgeschritten", body: [
    "Echte Brezellauge ist Natronlauge (lye): sehr ätzend – nur mit Handschuhen, Schutzbrille und Edelstahl/Glas.",
    "Sichere Alternative: Backpulver-Natron (baking soda) 60 Minuten bei 120 °C auf einem Blech backen. Dadurch wird es stärker alkalisch.",
    "60 g dieses „baked baking soda“ in 1 l kochendes Wasser – Brezeln 30 Sekunden eintauchen.",
    "Die Brezeln vorher unbedeckt kühlen, dann bekommen sie eine Haut und reißen schön auf."],
    quiz: { q: "Warum backt man Natron vor dem Laugen?", a: ["Für mehr Geschmack", "Es wird stärker alkalisch", "Damit es nicht klumpt"], ok: 1 } },
  { id: "maultasche", icon: "📦", t: "Maultaschen falten", lvl: "Fortgeschritten", body: [
    "Teig dünn ausrollen (Nudelmaschine Stufe 5–6), Bahnen ca. 12 cm breit.",
    "Füllung in der Mitte dünn verstreichen, Teigränder mit Wasser bestreichen.",
    "Erst eine Seite, dann die andere darüberklappen.",
    "Mit dem Kochlöffelstiel fest eindrücken und an den Druckstellen schneiden – fertig sind die klassischen Rechtecke."],
    quiz: { q: "Was sind „Herrgottsbscheißerle“?", a: ["Brezeln", "Maultaschen", "Spätzle"], ok: 1 } },
  { id: "hefe", icon: "🍞", t: "Hefeteig ohne Drama", lvl: "Basis", body: [
    "Flüssigkeit nur lauwarm (max. 37 °C) – Hefe stirbt bei Hitze.",
    "Salz nie direkt auf die Hefe, erst ins Mehl.",
    "Lange kneten (8–10 Min.), bis der Teig glatt ist und sich vom Rand löst.",
    "San-Diego-Tipp: In der trockenen Santa-Ana-Luft etwas mehr Wasser nehmen; an kühlen Tagen im Ofen mit Licht an gehen lassen."],
    quiz: { q: "Wie warm darf Milch für Hefeteig sein?", a: ["Lauwarm, max. ca. 37 °C", "Kochend", "Eiskalt"], ok: 0 } },
  { id: "mehlschwitze", icon: "🥄", t: "Mehlschwitze & Soßen binden", lvl: "Basis", body: [
    "Gleiche Teile Butter und Mehl unter Rühren anschwitzen: hell für Béchamel, dunkel für Wild- und Kuttelsoßen.",
    "Kalte Flüssigkeit in heiße Mehlschwitze (oder umgekehrt) – dann klumpt nichts.",
    "Mindestens 10 Minuten köcheln, damit der Mehlgeschmack verschwindet.",
    "Klumpen? Kurz mit dem Stabmixer durch – niemand merkt's."],
    quiz: { q: "Was verhindert Klumpen?", a: ["Heiß zu heiß", "Kalt zu heiß", "Mehl direkt in kochende Milch"], ok: 1 } },
  { id: "messer", icon: "🔪", t: "Messer & Zwiebeln: die Krallen-Technik", lvl: "Basis", body: [
    "Fingerkuppen einrollen wie eine Pfote (Krallenhand), Knöchel führen das Messer.",
    "Zwiebel halbieren, Wurzel dranlassen, längs und quer einschneiden, dann würfeln.",
    "Scharfes Messer = weniger Tränen und weniger Unfälle.",
    "Kalte Zwiebeln aus dem Kühlschrank reizen die Augen weniger."],
    quiz: { q: "Wie hält man die Hand beim Schneiden?", a: ["Flach mit gestreckten Fingern", "Als Kralle (Pfote)", "Hinter dem Rücken"], ok: 1 } },
  { id: "salsa", icon: "🌶️", t: "Chilis rösten & Salsas", lvl: "Basis", body: [
    "Getrocknete Chilis (Guajillo, Ancho) 20–30 Sekunden pro Seite in einer trockenen Pfanne rösten, bis sie duften – nicht verbrennen, sonst bitter.",
    "15 Minuten in heißem Wasser einweichen, dann mixen.",
    "Schärfe sitzt in Kernen und Adern: entfernen für mild.",
    "Brennt's? Milch oder Horchata trinken, nicht Wasser."],
    quiz: { q: "Was hilft gegen Chili-Schärfe?", a: ["Wasser", "Milch oder Horchata", "Mehr Chili"], ok: 1 } },
  { id: "units", icon: "📏", t: "Metrisch ↔ Imperial Spickzettel", lvl: "Basis", body: [
    "1 cup = 240 ml · 1 tablespoon (Tbsp) = 15 ml = 1 EL · 1 teaspoon (tsp) = 5 ml = 1 TL",
    "1 oz = 28 g · 1 lb = 454 g · 1 stick butter = 113 g",
    "180 °C = 350 °F · 200 °C = 400 °F · 220 °C = 425 °F",
    "Mehl: 1 cup ≈ 125 g · Zucker: 1 cup ≈ 200 g · Für Backen lohnt sich eine Küchenwaage (ca. 12 $ bei Target)."],
    quiz: { q: "Wie viele Gramm hat 1 lb?", a: ["100 g", "454 g", "1000 g"], ok: 1 } }
];

window.GLOSSARY = [
  ["Quark", "quark (Greek yogurt + ricotta as backup)"], ["Schmand", "between sour cream and crème fraîche"], ["Speck", "smoked cured pork belly (thick bacon)"],
  ["Brät", "fine sausage meat"], ["Butterschmalz", "clarified butter / ghee"], ["Semmel / Brötchen", "bread roll"], ["Knödelbrot", "dried bread cubes"],
  ["Sahne", "heavy cream"], ["Saure Sahne", "sour cream"], ["Mehl Type 405", "all-purpose flour (cake flour for fine pastry)"], ["Mehl Type 550", "bread flour"],
  ["Hefe", "yeast (7 g dry = 21 g fresh)"], ["Backpulver", "baking powder"], ["Natron", "baking soda"], ["Hirschhornsalz", "baker's ammonia"],
  ["Kümmel", "caraway (NOT cumin!)"], ["Kreuzkümmel", "cumin"], ["Majoran", "marjoram"], ["Wacholder", "juniper"], ["Meerrettich / Kren", "horseradish"],
  ["Suppengrün", "soup greens: carrot, celery root, leek, parsley"], ["Gewürzgurke", "dill pickle (German style is sweeter)"], ["Zwetschge", "Italian prune plum"],
  ["Sauerkirschen", "sour/Morello cherries"], ["Johannisbeeren", "currants"], ["Weißwurst", "veal & pork white sausage"], ["Lyoner", "German bologna"]
];

window.HISTORY = [
  { r: "b", t: "Baden: Wein, Sonne & französische Nachbarn", body: [
    "Baden liegt zwischen Schwarzwald und Rhein – die sonnigste Region Deutschlands. Weinbau seit den Römern, Spargel in Schwetzingen seit dem 17. Jahrhundert.",
    "Die Nähe zum Elsass prägt die Küche: Flammkuchen, Schnecken und eine Liebe zu Sahnesoßen und Wein in jedem Topf.",
    "Badener sagen über sich: „Wir können alles – außer Hochdeutsch“ ist ein Württemberger Spruch, die Badener halten dagegen mit Genuss.",
    "Schwarzwälder Kirschtorte: 1915 vom Konditor Josef Keller erfunden (in Bad Godesberg), aber das Kirschwasser macht sie schwarzwälderisch."] },
  { r: "s", t: "Schwaben: Sparsam, erfinderisch, Spätzle", body: [
    "Württemberg war lange arm und karg: Die Schwäbische Alb lieferte Dinkel, Linsen und Kartoffeln. Daraus entstanden geniale Alltagsgerichte.",
    "Spätzle sind seit dem 18. Jahrhundert belegt. Seit 2012 ist „Schwäbische Spätzle“ eine geschützte EU-Bezeichnung.",
    "Maultaschen sollen im Kloster Maulbronn erfunden worden sein: Fleisch versteckt im Teig während der Fastenzeit.",
    "Sparsamkeit ist schwäbische Tugend: Resteessen wie Ofenschlupfer, Bettelmann und geschmälzte Maultaschen sind Klassiker."] },
  { r: "y", t: "Bayern: Bier, Brotzeit & Biergärten", body: [
    "Das Reinheitsgebot von 1516 (Wasser, Malz, Hopfen) machte bayrisches Bier weltberühmt.",
    "Biergärten entstanden, weil Brauer Kastanien über ihre Keller pflanzten, um das Bier zu kühlen – und dann gleich dort ausschenkten.",
    "Die Weißwurst wurde 1857 in München erfunden, als einem Metzger die Schafsdärme ausgingen.",
    "Das erste Oktoberfest 1810 war eine Hochzeitsfeier von Kronprinz Ludwig. Heute: 6 Millionen Besucher, 7 Millionen Maß."] },
  { r: "mx", t: "Mexiko & San Diego: Nachbarn am Herd", body: [
    "Mais, Chili, Bohnen und Kakao wurden in Mexiko vor Tausenden Jahren domestiziert.",
    "Die Baja-Küche (Ensenada, Tijuana) prägt San Diego: Fish Tacos, Carne Asada, Caesar Salad (1924 in Tijuana erfunden!).",
    "Der California Burrito mit Pommes stammt aus San Diego. Der „Adobada“-Taco ist der Bruder von Tacos al Pastor.",
    "Deutsche Einwanderer brachten im 19. Jahrhundert Bier und Akkordeon nach Nordmexiko – daraus entstanden Modelo, Pacifico und die Norteño-Musik!"] },
  { r: "es", t: "Spanien: Tapas & Safran", body: [
    "Die Mauren brachten Reis, Safran und Mandeln nach Spanien – ohne sie gäbe es keine Paella.",
    "Tapas („Deckel“) entstanden angeblich, weil man Brot auf das Weinglas legte, um Fliegen fernzuhalten.",
    "Paella stammt aus Valencias Reisfeldern: Bauern kochten mittags mit Kaninchen, Schnecken und Bohnen über Orangenholz."] },
  { r: "fr", t: "Frankreich: die Mutter der Kochschulen", body: [
    "Auguste Escoffier ordnete um 1900 die Küche in Brigaden und Grundsoßen – noch heute die Basis jeder Profiküche.",
    "Julia Child brachte die französische Küche 1961 ins amerikanische Wohnzimmer – sie lebte später in Santa Barbara.",
    "Elsass und Lothringen wechselten mehrmals zwischen Deutschland und Frankreich: Flammkuchen, Quiche und Sauerkraut (Choucroute) verbinden beide Küchen."] }
];

window.HEALTH = [
  { icon: "🥬", t: "Die Wulf-Teller-Regel", body: "Halber Teller Gemüse/Salat, ein Viertel Eiweiß (Fleisch, Fisch, Linsen), ein Viertel Kartoffeln/Spätzle. Deftig darf sein – nur nicht jeden Tag." },
  { icon: "🌾", t: "Gesündere Spätzle & Knödel", body: "Halb Dinkelvollkornmehl, halb Weißmehl. Statt Butter-Zwiebeln: Zwiebeln im Ofen rösten. Kässpätzle mit Brokkoli strecken." },
  { icon: "🫘", t: "Linsen sind Superfood", body: "Linsen mit Spätzle hat viel Ballaststoffe und pflanzliches Eiweiß. Alb-Linsen oder französische grüne Linsen halten ihre Form." },
  { icon: "🥒", t: "Fermentiert = Darmglück", body: "Rohes Sauerkraut (Kühlregal: Bubbies, Wildbrine) steckt voller Probiotika. Nicht kochen, sondern zum Schluss unterheben." },
  { icon: "🧂", t: "Weniger Salz, mehr Kräuter", body: "Schnittlauch, Petersilie, Majoran und Zitronenschale geben Würze. Speck sparsam als Gewürz, nicht als Hauptzutat." },
  { icon: "🍺", t: "Bier & Wein mit Maß", body: "Eine Maß sind 1 Liter (≈ 2 Pints) – das sind ca. 430 kcal. Alkoholfreies Weißbier ist ein guter isotonischer Sportdrink." },
  { icon: "🌱", t: "Bio in den USA verstehen", body: "„USDA Organic“ = mindestens 95 % Bio-Zutaten, keine synthetischen Pestizide, keine Gentechnik. „100% Organic“ = komplett bio. „Made with organic“ = mindestens 70 %. „Natural“ heißt praktisch nichts!" },
  { icon: "🍓", t: "Wo sich Bio lohnt (Dirty Dozen)", body: "Bio kaufen bei Erdbeeren, Spinat, Grünkohl, Trauben, Pfirsichen, Äpfeln, Paprika. Konventionell okay bei Avocados, Zwiebeln, Ananas, Mais, Papaya (Clean Fifteen der EWG)." },
  { icon: "🐄", t: "Fleisch-Labels", body: "„Grass-fed“ (am besten mit AGA- oder USDA-Siegel), „Pasture-raised“ bei Eiern & Hühnern ist besser als „Free range“ oder „Cage-free“. „Certified Humane“ oder „Animal Welfare Approved“ sind echte Prüfsiegel." },
  { icon: "🐟", t: "Fisch-Labels", body: "MSC (blau) für Wildfang, ASC für Zucht, Seafood Watch (Monterey Bay Aquarium App) zeigt, was nachhaltig ist. Lokal: Tuna Harbor Dockside Market." }
];

window.BUYING = [
  { icon: "🇩🇪", t: "Deutsche Spezialitäten", items: [
    ["Tip Top Meats & European Deli", "Carlsbad", "Deutscher Metzger & Feinkost: Weißwurst, Leberkäs, Brät, Schäufele, Brot, Senf, Gurken. Mit Restaurant (Zwiebelrostbraten!)."],
    ["German Deli (online)", "Versand", "Riesige Auswahl: Spätzlemehl, Oblaten, Sahnesteif, Gewürze, Haribo."],
    ["Cost Plus World Market", "mehrere Filialen", "Händlmaier-Senf, Bahlsen, Hengstenberg-Gurken, Pearl Sugar, Lebkuchen in der Saison."],
    ["IKEA Mission Valley", "Mission Valley", "Preiselbeeren (Lingonberries), Pearl Sugar, Knäckebrot."],
    ["Total Wine / BevMo", "mehrere Filialen", "Deutsche Biere, Riesling, Kirschwasser, Obstler."]] },
  { icon: "🥩", t: "Metzger & Fisch", items: [
    ["Iowa Meat Farms", "Mission Gorge", "Premium-Metzger, Wild auf Bestellung, Marrow Bones."],
    ["Siesel's Meats", "Bay Park", "Traditioneller Metzger, Innereien und Spezialschnitte auf Bestellung."],
    ["Tuna Harbor Dockside Market", "Downtown, Sa. morgens", "Fischer verkaufen direkt vom Boot: Rockfish, Yellowtail, Seeigel, Makrele."],
    ["Catalina Offshore Products", "Morena", "Sushi-Qualität Fisch, auch ganze Fische."]] },
  { icon: "🌮", t: "Mexikanisch & Asiatisch", items: [
    ["Northgate Market", "mehrere Filialen", "Tortilleria, Carne Asada, Chamorro (Haxe!), Kutteln, Chilis, Crema, günstiges Gemüse."],
    ["Vallarta Supermarkets", "mehrere Filialen", "Frische Tortillas, Fleischtheke, Pan Dulce."],
    ["Zion Market / H Mart / 99 Ranch", "Kearny Mesa", "Pork Hocks, Kurkuma, Meerrettich, günstige Kräuter."]] },
  { icon: "🥕", t: "Farmers Markets", items: [
    ["Little Italy Mercato", "Samstag", "Größter Markt der Stadt, super Brot, Blumen, Käse."],
    ["Hillcrest Farmers Market", "Sonntag", "Viel Gemüse und internationale Stände."],
    ["Vista Farmers Market", "Samstag", "Avocados & Obst direkt aus North County."],
    ["Ocean Beach Farmers Market", "Mittwoch Nachmittag", "Mit Street Food und Musik."]] },
  { icon: "🛒", t: "Supermärkte: wofür welcher?", items: [
    ["Trader Joe's", "", "Käse (Gruyère, Camembert), TK-Kirschen, Nüsse, Wein – bestes Preis-Leistungs-Verhältnis."],
    ["Sprouts", "", "Bio-Gemüse, Bulk-Bins (Linsen, Hafer, Gewürze lose = billig), Quark."],
    ["Costco", "", "Fleisch in großen Mengen, Butter, Vanille, Olivenöl, Bio-TK-Obst für Smoothies."],
    ["Whole Foods", "", "Spezielle Käse, Crème fraîche, Bio-Fleisch, Wildfisch."],
    ["Food 4 Less / Grocery Outlet", "", "Günstige Grundnahrungsmittel; Grocery Outlet hat oft Bio-Schnäppchen."]] }
];

window.LABELS = [
  ["USDA Organic", "≥ 95 % Bio-Zutaten, keine synthetischen Pestizide, kein GMO.", "good"],
  ["Non-GMO Project Verified", "Unabhängig geprüft gentechnikfrei – sagt nichts über Pestizide.", "ok"],
  ["Natural / All Natural", "Fast bedeutungslos, nicht geprüft (bei Fleisch nur: minimal verarbeitet).", "bad"],
  ["Grass-fed (AGA)", "Rinder fressen nur Gras – mit Siegel glaubwürdig.", "good"],
  ["Pasture-raised", "Hühner haben echten Auslauf (≈ 10 m² pro Huhn bei Certified Humane).", "good"],
  ["Free range", "Zugang nach draußen – kann eine kleine Tür sein.", "ok"],
  ["Cage-free", "Nicht im Käfig, aber oft in Hallen.", "ok"],
  ["No hormones added (Schwein/Huhn)", "Bei Schwein und Huhn sind Hormone in den USA eh verboten – Werbetrick.", "bad"],
  ["Certified Humane / Animal Welfare Approved", "Strenge Tierwohl-Kontrollen.", "good"],
  ["MSC / ASC", "Nachhaltiger Wildfang / verantwortungsvolle Aquakultur.", "good"],
  ["Sell by / Best by", "Sell by ist für den Laden. Best by ist Qualität, kein Ablaufdatum – riechen & schauen!", "ok"],
  ["Use by", "Bei Fleisch/Fisch ernst nehmen.", "ok"]
];

window.SAVE = [
  { icon: "🗓️", t: "Wochenplan = weniger Wegwerfen", body: "Mit dem Wochenplaner kaufst du nur, was du brauchst. Reste einplanen: Knödel → Knödelgröstl, Maultaschen → geschmälzt mit Ei, Brot → Ofenschlupfer." },
  { icon: "🏷️", t: "Angebotstage in San Diego", body: "Sprouts: Mittwoch überschneiden sich zwei Angebotswochen. Ralphs/Vons: digitale Coupons in der App. Northgate & Vallarta: günstiges Fleisch und Gemüse." },
  { icon: "⚖️", t: "Bulk-Bins & Costco", body: "Linsen, Hafer, Mehl, Gewürze lose bei Sprouts/WinCo kaufen – oft 50 % billiger als im Glas. Fleisch bei Costco kaufen, portionieren und einfrieren." },
  { icon: "🥩", t: "Günstige Fleischstücke", body: "Schäufele, Haxe, Beinscheibe, Rinderbrust und Hähnchenschenkel sind billig und werden beim langen Schmoren am leckersten." },
  { icon: "🌿", t: "Kräuter selbst ziehen", body: "Ein Bund Petersilie kostet 2 $. Eine Pflanze kostet 4 $ und liefert ein Jahr lang – siehe Kräutergarten." },
  { icon: "🧊", t: "Einfrieren wie ein Profi", body: "Spätzle, Maultaschen, Knödel, Brühe und Gulasch lassen sich perfekt einfrieren. Brühe in Eiswürfelformen = Soßen-Turbo." },
  { icon: "🍞", t: "Brotreste = Gold", body: "Altbackenes Brot wird zu Knödelbrot, Semmelbröseln, Croutons, Kirschenmichel oder Bettelmann." },
  { icon: "🍋", t: "Nachbarn & Obstbäume", body: "In San Diego wachsen Zitronen, Orangen, Avocados und Feigen in vielen Gärten. Tauschen über Nextdoor oder bei „Produce Swaps“." }
];

window.HERBS = [
  { icon: "🌿", t: "Schnittlauch", sun: "Sonne/Halbschatten", water: "regelmäßig", tip: "Kommt jedes Jahr wieder. Blüten sind essbar. Für Kartoffelsalat, Flädlesuppe, Bibbeleskäs." },
  { icon: "🌱", t: "Petersilie", sun: "Halbschatten", water: "feucht halten", tip: "Im Herbst aussäen – in San Diego wächst sie den ganzen Winter. Glatte für Kochen, krause zum Garnieren." },
  { icon: "🪴", t: "Majoran & Oregano", sun: "volle Sonne", water: "wenig", tip: "Mediterran, liebt das SD-Klima. Majoran ist das Wurst- und Kartoffelkraut der Deutschen." },
  { icon: "🌿", t: "Thymian & Rosmarin", sun: "volle Sonne", water: "sehr wenig", tip: "Fast unzerstörbar und trockenheitstolerant – perfekt für San Diego (wasserknapp!)." },
  { icon: "🍃", t: "Liebstöckel (Maggikraut)", sun: "Halbschatten", water: "regelmäßig", tip: "Schmeckt wie Maggi! Für Brühen und Suppen. Samen online (Botanical Interests, Baker Creek)." },
  { icon: "🌼", t: "Dill", sun: "Sonne", water: "regelmäßig", tip: "Im Winter/Frühling aussäen, im SD-Sommer schießt er schnell. Für Fisch und Gurken." },
  { icon: "🥬", t: "Koriander (Cilantro)", sun: "Halbschatten", water: "regelmäßig", tip: "Liebt die kühle Jahreszeit (Okt–April). Alle 3 Wochen neu säen für Dauernachschub – für Tacos und Salsa." },
  { icon: "🌶️", t: "Chilis & Jalapeños", sun: "volle Sonne", water: "mäßig", tip: "In San Diego oft mehrjährig! Im März pflanzen. Ein Busch reicht für ein Jahr Salsa." },
  { icon: "🌿", t: "Basilikum", sun: "volle Sonne", water: "regelmäßig, morgens", tip: "Mag Wärme, nicht unter 10 °C. Blüten abzwicken, dann wächst es buschiger." },
  { icon: "🍋", t: "Zitronenbaum (Meyer)", sun: "volle Sonne", water: "tief, selten", tip: "Im Topf auf dem Balkon möglich. Zitronen fast das ganze Jahr – nie wieder Zitronen kaufen!" }
];
window.HERB_BASICS = [
  "Töpfe mit Abzugsloch + Kräutererde (z. B. bei Walter Andersen Nursery, Point Loma/Poway, oder Home Depot).",
  "San Diego hat Zone 10: Viele Kräuter wachsen ganzjährig. Hauptpflanzzeit ist Herbst (Okt–Nov) und Frühling (Feb–April).",
  "Gießen am Morgen. Mediterrane Kräuter (Rosmarin, Thymian, Oregano) eher trocken halten.",
  "Regelmäßig ernten = buschigere Pflanzen. Immer oberhalb eines Blattpaars abschneiden.",
  "Kostenlose Hilfe: UC Master Gardeners San Diego (Hotline & Workshops) und die San Diego Botanic Garden in Encinitas.",
  "Hund im Garten? Keine Schneckenkörner – stattdessen Bierfallen. Und Vorsicht: Zwiebeln, Schnittlauch und Knoblauch sind giftig für Hunde."
];

window.SEASON = {
  1: ["Zitrusfrüchte", "Avocados", "Grünkohl", "Feldsalat/Mâche", "Brokkoli", "Erdbeeren (früh)"],
  2: ["Avocados", "Erdbeeren", "Orangen", "Spinat", "Artischocken", "Lauch"],
  3: ["Erdbeeren", "Spargel", "Erbsen", "Artischocken", "Avocados", "Kumquats"],
  4: ["Spargel", "Erdbeeren", "Avocados", "Frühlingszwiebeln", "Rhabarber", "Kräuter"],
  5: ["Kirschen (Central Valley)", "Erdbeeren", "Zucchini", "Avocados", "Bohnen", "Aprikosen"],
  6: ["Tomaten", "Zucchini", "Mais", "Pfirsiche", "Blaubeeren", "Gurken"],
  7: ["Tomaten", "Paprika", "Auberginen", "Melonen", "Pflaumen", "Feigen"],
  8: ["Zwetschgen (Italian prune plums)", "Tomaten", "Mais", "Feigen", "Chilis", "Trauben"],
  9: ["Äpfel (Julian)", "Zwetschgen", "Trauben", "Granatäpfel", "Kürbis", "Paprika"],
  10: ["Äpfel (Julian)", "Kürbis", "Birnen", "Granatäpfel", "Kaki", "Pilze"],
  11: ["Äpfel", "Kaki", "Kohl", "Rote Bete", "Zitrusfrüchte", "Feldsalat"],
  12: ["Zitrusfrüchte", "Kohl & Sauerkraut", "Rosenkohl", "Kaki", "Avocados", "Grünkohl"]
};

window.HELP = [
  ["Wie stelle ich auf Cups/Ounces um?", "Oben rechts auf „g/ml ↔ cups/oz“ tippen. Temperaturen und cm in den Schritten werden mit umgestellt."],
  ["Wie funktioniert der Kochmodus?", "Im Rezept „👨‍🍳 Kochmodus“: große Schrift, Bildschirm bleibt an, Schritte werden vorgelesen. Sag „weiter“, „zurück“ oder „nochmal“ (Chrome/Safari mit Mikrofon). Timer startest du mit ⏱️ direkt im Schritt."],
  ["Wie nehme ich meinen Hund auf?", "Unten rechts auf Chef Wulf tippen → „🎙️ Bellen aufnehmen“. Bis zu 4 Sekunden, wird nur auf diesem Gerät gespeichert. Danach bellt Wulf mit der Stimme deines Hundes."],
  ["Wie lade ich Freunde ein?", "Tab „👥 Freunde“ → Küche erstellen → Einladungslink teilen (WhatsApp, SMS, QR-Code). Freunde sehen, was ihr gekocht habt, eure Sterne, Kommentare, und ihr könnt zusammen live kochen."],
  ["Wer kann meine Küche sehen?", "Jeder, der den Küchencode kennt. Die Daten laufen über einen öffentlichen Server (MQTT) ohne Konto. Teile nichts Privates und gib den Code nur Freunden."],
  ["Wo werden meine Sachen gespeichert?", "Auf deinem Gerät (Browser-Speicher). Mit „💾 Backup“ im Logbuch kannst du alles als Datei sichern und auf einem anderen Gerät wieder laden."],
  ["Wie lade ich Rezepte herunter?", "Im Rezept: 🖨️ Drucken/PDF, 📄 Textdatei oder 📅 Kalender. Im Menü „📚 Downloads“ gibt es das ganze Kochbuch als druckbare Datei und deine Einkaufsliste."],
  ["Woher kommen die Sterne?", "Die gelben Sterne sind die CookMaster-Bewertung (Beliebtheit & Klassiker-Status, von uns geschätzt). Deine eigenen Sterne und die deiner Freunde siehst du darunter."],
  ["Die Stimme klingt komisch?", "Die Vorlesestimme kommt von deinem Gerät. Im Menü „🔊 Sound“ kannst du eine andere deutsche Stimme wählen. Auf dem iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Deutsch."],
  ["Ist das gesund?", "Deftige Klassiker sind Genuss. Im Bereich „🌱 Bio & Gesund“ findest du Tipps, wie du sie leichter machst."]
];
