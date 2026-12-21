// Backen (bk) & Süße Leckerli (ds). Ingredient: [Menge, Einheit, Deutsch, English].
window.REGIONS.bk = { name: "Backen", en: "German bread & baking", flag: "🍞", col: "#a0522d", col2: "#f5deb3", emoji: "🍞", motto: "Ohne Brot ka Leb'n!" };
window.REGIONS.ds = { name: "Süße Leckerli", en: "Desserts & sweets", flag: "🍰", col: "#ff5d8f", col2: "#ffe5ec", emoji: "🍰", motto: "Nachtisch geht immer!" };
window.PAIR.bk = ["Gute Butter und grobes Salz", "Ein Vesperbrett mit Wurst und Käse"];
window.PAIR.ds = ["Eine Tasse Kaffee", "Ein Glas Eiswein oder Kirschwasser"];
window.SD_PAIR.bk = "In San Diego: King Arthur Mehl gibt's bei Sprouts & Vons, Roggenmehl (rye flour) von Bob's Red Mill.";
window.SD_PAIR.ds = "Quark: Vermont Creamery. Schlagsahne: heavy whipping cream.";
// Passende Rezepte aus anderen Sektionen
window.CROSS = {
  bk: ["laugenbrezel", "hefezopf", "seelen", "h-salzkuchen", "dampfnudeln", "flammkuchen", "zwiebelkuchen", "dinnete"],
  ds: ["schwarzwaelder", "kirschenmichel", "zwetschgenwaehe", "zwetschgendatschi", "kaiserschmarrn", "dampfnudeln", "apfelstrudel", "bayrisch-creme", "prinzregententorte", "lebkuchen", "ofenschlupfer", "apfelkuechle", "springerle", "traeubleskuchen", "h-griessbrei", "h-milchreis", "crema-catalana", "creme-brulee", "churros", "tarte-tatin", "crepes", "tarta-santiago"]
};
window.R = (window.R || []).concat([
// ---------------- BACKEN ----------------
{id:"fam-vollkornbrot",r:"bk",by:"Familie",n:"Unser Vollkornbrot (6 Laibe)",en:"Our family no-knead whole wheat bread",a:"bread",t:150,l:1,s:6,st:0,
d:"Das Grundrezept für das klassische deutsche Vollkornbrot – aus der Familie, gemacht für San Diego: einmal Teig für 6 Laibe, hält 2 Wochen im Kühlschrank. Jeden Tag frisches Brot aus dem Gusseisentopf!",
i:[[1192,"g","King Arthur All-Purpose Weizenmehl (2 lb 10 oz)","King Arthur all-purpose flour (2 lb 10 oz)"],[624,"g","White Whole Wheat Mehl (1 lb 6 oz)","white whole wheat flour (1 lb 6 oz)"],[1420,"ml","lauwarmes Wasser (ca. 6 cups)","lukewarm water (about 6 cups)"],[3,"EL","Trockenhefe (granulated yeast)","granulated yeast"],[3,"EL","Meersalz","sea salt"],[1,"Portion","Sonnenblumen- und Kürbiskerne, je eine Handvoll (optional)","sunflower and pumpkin seeds, a handful each (optional)"],[3,"EL","geschroteter Leinsamen (optional)","ground flaxseed (optional)"],[0,"","Kreuzkümmel, Fenchel, Koriander (optional)","cumin, fennel, coriander (optional)"],[0,"","Weizenkleie zum Bestreuen (optional)","wheat bran for topping (optional)"]],
p:["Das warme Wasser in einen Plastikbehälter (ca. 10 Liter / 2,5 gallon) gießen.","Alle trockenen Zutaten dazugeben und rühren, bis alles feucht ist. Deckel nur lose auflegen!!!","Den Teig ca. 2 Std. bei Zimmertemperatur gehen lassen, dann in den Kühlschrank stellen. Der Teig muss mindestens eine Nacht im Kühlschrank bleiben.","Zum Backen ein grapefruitgroßes Stück Teig herausnehmen, leicht bemehlen und 40 Min. stehen lassen. Nach Wunsch mit Weizenkleie bestreuen.","Den Backofen mit dem Gusseisentopf darin ca. 30 Min. auf 230–250 °C vorheizen.","Brot in den heißen Topf geben und 40 Min. mit Deckel backen.","Deckel abnehmen und weitere 5–10 Min. backen. UND VOILÀ – genießen!"],
us:"Alles im Supermarkt: King Arthur Flour (Vons, Sprouts), Red Star oder Fleischmann's granulated yeast. Gusseisentopf: Lodge Dutch oven.",fun:"6 Brote auf einmal! Chef Wulf rechnet: 2 Wochen frisches Brot = 14 Mal Kruste knacken. Knusper-Wuff! 🍞🐺"},

{id:"bk-broetchen",r:"bk",n:"Sonntagsbrötchen",en:"Crusty German Sunday rolls",a:"bread",t:120,l:2,s:8,st:4.9,
d:"Knusprige Weizenbrötchen wie vom Bäcker – mit Übernacht-Teig, damit sie Sonntag früh fix im Ofen sind.",
i:[[500,"g","Weizenmehl Type 550","bread flour"],[320,"ml","kaltes Wasser","cold water"],[5,"g","frische Hefe (oder 2 g Trockenhefe)","fresh yeast (or ½ tsp instant yeast)"],[10,"g","Salz","salt"],[1,"TL","Honig oder Malz","honey or malt"],[10,"g","Butter, weich","soft butter"]],
p:["Alle Zutaten 10 Min. zu einem glatten, elastischen Teig kneten.","Teig in eine geölte Dose geben, abdecken und über Nacht (8–12 Std.) im Kühlschrank gehen lassen.","Morgens in 8 Stücke teilen, rund schleifen und mit der Naht nach unten 45 Min. gehen lassen.","Ofen mit Blech auf 240 °C vorheizen, eine Schale Wasser auf den Boden stellen.","Brötchen mit Wasser besprühen, längs einschneiden und ca. 18–20 Min. goldbraun backen."],
us:"Type 550 ≈ bread flour (King Arthur Bread Flour).",fun:"Sonntag, 8 Uhr: Duft im ganzen Haus – und die Nachbarn klingeln. 🥖"},

{id:"bk-roggenmisch",r:"bk",n:"Roggenmischbrot",en:"German rye-wheat bread",a:"bread",t:240,l:2,s:1,st:4.8,
d:"Das klassische deutsche Graubrot: halb Roggen, halb Weizen, mit Brotgewürz. Mit Sauerteig am besten, mit Buttermilch-Trick auch ohne.",
i:[[300,"g","Roggenmehl Type 1150","rye flour (medium)"],[200,"g","Weizenmehl Type 1050","bread flour"],[150,"g","Sauerteig-Ansatz (oder 250 ml Buttermilch)","sourdough starter (or 1 cup buttermilk)"],[300,"ml","lauwarmes Wasser (bei Buttermilch: 150 ml)","lukewarm water (150 ml if using buttermilk)"],[10,"g","frische Hefe","fresh yeast"],[12,"g","Salz","salt"],[2,"TL","Brotgewürz (Kümmel, Fenchel, Koriander)","bread spice (caraway, fennel, coriander)"]],
p:["Alle Zutaten ca. 8 Min. langsam zu einem klebrigen Teig mischen – Roggenteig wird nicht glatt, das ist richtig so!","Abgedeckt 60 Min. gehen lassen.","Mit nassen Händen zu einem Laib formen und in ein bemehltes Gärkörbchen (oder eine Schüssel mit Tuch) legen. 60 Min. gehen lassen, bis sich Risse zeigen.","Ofen mit Blech oder Topf auf 250 °C vorheizen.","Laib stürzen, 10 Min. bei 250 °C mit Dampf backen, dann auf 200 °C runter und weitere 40 Min. backen.","Das Brot klingt hohl, wenn man unten draufklopft. Mindestens 2 Std. auskühlen lassen!"],
us:"Rye flour: Bob's Red Mill Dark Rye. Brotgewürz: selbst mischen aus caraway, fennel & coriander seeds.",fun:"Warmes Roggenbrot anschneiden? Helga würde schimpfen: Erst auskühlen! 🔪😤"},

{id:"bk-sauerteig",r:"bk",n:"Sauerteig selbst ansetzen",en:"Make your own rye sourdough starter",a:"bread",t:20,l:1,s:1,st:4.7,
d:"In 5 Tagen zum eigenen Sauerteig – nur Roggenmehl, Wasser und Geduld. Gib ihm einen Namen!",
i:[[250,"g","Roggenmehl Vollkorn (über 5 Tage)","whole rye flour (over 5 days)"],[250,"ml","lauwarmes Wasser (über 5 Tage)","lukewarm water (over 5 days)"]],
p:["Tag 1: 50 g Roggenmehl und 50 ml lauwarmes Wasser in einem Glas verrühren, locker abdecken, warm stellen (ca. 25 °C).","Tag 2 bis 5: Jeden Tag wieder 50 g Mehl und 50 ml Wasser dazurühren.","Ab Tag 3 blubbert es und riecht säuerlich – perfekt!","Am Tag 5 ist der Sauerteig fertig: aktiv, voller Bläschen, mild sauer.","Zum Aufbewahren 50 g im Kühlschrank lagern und vor dem Backen mit frischem Mehl und Wasser auffrischen."],
us:"Whole rye flour gibt's bei Sprouts im Bulk-Regal.",fun:"Sauerteig braucht einen Namen! Vorschläge von Chef Wulf: Bello, Blubber-Helga, Teigi Stardust. 🫙"},

{id:"bk-dinkel",r:"bk",n:"Dinkel-Vollkornbrot über Nacht",en:"Overnight spelt whole grain loaf",a:"bread",t:90,l:1,s:1,st:4.7,
d:"Abends 5 Minuten rühren, morgens backen – saftiges Dinkelbrot ganz ohne Kneten.",
i:[[500,"g","Dinkel-Vollkornmehl","whole spelt flour"],[450,"ml","kaltes Wasser","cold water"],[3,"g","Trockenhefe","instant yeast"],[12,"g","Salz","salt"],[2,"EL","Apfelessig","apple cider vinegar"],[80,"g","Haferflocken oder Kerne","oats or seeds"]],
p:["Abends alle Zutaten in einer Schüssel kräftig verrühren.","Abgedeckt 10–12 Std. bei Zimmertemperatur stehen lassen.","Morgens den Teig in eine gefettete, mit Haferflocken ausgestreute Kastenform (30 cm) füllen.","In den kalten Ofen stellen und bei 200 °C ca. 60 Min. backen.","Aus der Form nehmen und auf dem Rost auskühlen lassen."],
us:"Spelt flour: Bob's Red Mill oder Trader Joe's (saisonal).",fun:"Der Teig macht die Arbeit, du schläfst. Bester Deal ever. 😴🍞"},

{id:"bk-koernerbrot",r:"bk",n:"Körnerbrot aus der Kastenform",en:"Seeded loaf pan bread",a:"bread",t:100,l:1,s:1,st:4.8,
d:"Vollgepackt mit Sonnenblumen-, Kürbis- und Leinsamen – kernig, saftig und hält lange frisch.",
i:[[250,"g","Weizenvollkornmehl","whole wheat flour"],[250,"g","Weizenmehl Type 1050","bread flour"],[150,"g","Körnermix (Sonnenblume, Kürbis, Leinsamen, Sesam)","seed mix"],[420,"ml","lauwarmes Wasser","lukewarm water"],[1,"Pck","Trockenhefe","packet active dry yeast"],[12,"g","Salz","salt"],[1,"EL","Honig","honey"]],
p:["Körner mit 150 ml heißem Wasser übergießen und 30 Min. quellen lassen.","Mehl, Hefe, Salz, Honig, restliches Wasser und Körner zu einem weichen Teig verrühren.","In eine gefettete Kastenform füllen, mit Körnern bestreuen und 45 Min. gehen lassen.","Bei 220 °C 15 Min. backen, dann auf 190 °C reduzieren und weitere 35 Min. backen."],
us:"Seed mix: Trader Joe's Just the Clusters oder Bulk-Regal bei Sprouts.",fun:"Ein Brot wie ein Vogelfutterhaus – nur viel leckerer. 🐦"},

{id:"bk-zwiebelbrot",r:"bk",n:"Zwiebelbrot",en:"Crispy fried-onion bread",a:"bread",t:120,l:1,s:1,st:4.7,
d:"Mit Röstzwiebeln im Teig – zum Grillen, zur Brotzeit oder einfach mit Butter.",
i:[[500,"g","Weizenmehl Type 1050","bread flour"],[320,"ml","lauwarmes Wasser","lukewarm water"],[1,"Pck","Trockenhefe","packet active dry yeast"],[10,"g","Salz","salt"],[100,"g","Röstzwiebeln","crispy fried onions"],[1,"EL","Öl","oil"]],
p:["Mehl, Wasser, Hefe, Salz und Öl 8 Min. kneten.","Röstzwiebeln kurz unterkneten und 60 Min. gehen lassen.","Zu einem länglichen Laib formen, schräg einschneiden und 30 Min. gehen lassen.","Bei 230 °C mit Dampf 10 Min. backen, dann bei 200 °C weitere 25 Min."],
us:"Röstzwiebeln = French's Crispy Fried Onions.",fun:"Zwiebelbrot zum Grillen: Der Nachbar riecht's bis La Jolla. 🧅🔥"},

{id:"bk-kartoffelbrot",r:"bk",n:"Kartoffelbrot",en:"Potato bread",a:"bread",t:110,l:1,s:1,st:4.6,
d:"Gekochte Kartoffeln im Teig machen das Brot extra saftig und weich.",
i:[[250,"g","mehligkochende Kartoffeln, gekocht","floury potatoes, cooked"],[500,"g","Weizenmehl Type 550","bread flour"],[250,"ml","lauwarmes Wasser","lukewarm water"],[1,"Pck","Trockenhefe","packet active dry yeast"],[12,"g","Salz","salt"],[1,"Prise","Muskat oder Kümmel","nutmeg or caraway"]],
p:["Gekochte Kartoffeln noch warm fein zerdrücken und abkühlen lassen.","Mit Mehl, Wasser, Hefe, Salz und Gewürz 8 Min. kneten.","60 Min. gehen lassen, rund formen, bemehlen und weitere 30 Min. gehen lassen.","Bei 220 °C ca. 40 Min. backen."],
us:"Russet potatoes.",fun:"Reste-Rettung: Übrige Salzkartoffeln von Helga? Ab ins Brot! 🥔"},

{id:"bk-quarkbroetchen",r:"bk",n:"Schnelle Quarkbrötchen",en:"Quick quark rolls (no yeast)",a:"bread",t:35,l:1,s:8,st:4.6,
d:"Ohne Hefe, ohne Warten: in 35 Minuten frische Brötchen auf dem Tisch.",
i:[[250,"g","Quark (Magerstufe)","quark (or strained Greek yogurt)"],[1,"Stk","Ei","egg"],[300,"g","Mehl","flour"],[1,"Pck","Backpulver","packet baking powder"],[1,"TL","Salz","salt"],[2,"EL","Milch","milk"],[0,"","Kerne zum Bestreuen","seeds for topping"]],
p:["Quark, Ei, Salz und Milch verrühren.","Mehl mit Backpulver mischen und kurz unterkneten.","8 Brötchen formen, mit Milch bestreichen und in Kernen wälzen.","Bei 200 °C ca. 20–25 Min. goldbraun backen."],
us:"1 Pck Backpulver ≈ 1 Tbsp baking powder.",fun:"Brötchen in 35 Minuten – schneller als zum Bäcker fahren (in SD sowieso). 🚗💨"},

// ---------------- SÜSSE LECKERLI ----------------
{id:"ds-herrencreme",r:"ds",n:"Badische Herrencreme",en:"Baden vanilla cream with rum and chocolate",a:"cake",t:30,l:1,s:4,st:4.9,
d:"Der badische Dessert-Klassiker: Vanillepudding mit Sahne, Rum und Schokoraspeln – nicht nur für Herren!",
i:[[500,"ml","Milch","milk"],[1,"Pck","Vanillepuddingpulver","vanilla pudding mix"],[50,"g","Zucker","sugar"],[200,"ml","Sahne","heavy cream"],[3,"EL","brauner Rum","dark rum"],[80,"g","Zartbitterschokolade, geraspelt","dark chocolate, grated"]],
p:["Pudding nach Packung mit Milch und Zucker kochen und mit Frischhaltefolie direkt auf der Oberfläche abkühlen lassen.","Kalten Pudding glatt rühren und den Rum einrühren.","Sahne steif schlagen und mit dem Großteil der Schokoraspeln unterheben.","In Gläser füllen, mit restlicher Schokolade bestreuen und 1 Std. kühlen."],
us:"Vanilla pudding: Dr. Oetker (Tip Top) oder Jell-O Cook & Serve (nicht Instant).",fun:"Warum Herrencreme? Wegen dem Rum. Die Damen essen sie trotzdem schneller. 😏🍫"},

{id:"ds-rote-gruetze",r:"ds",n:"Rote Grütze mit Vanillesoße",en:"Red berry pudding with vanilla sauce",a:"cake",t:25,l:1,s:4,st:4.8,
d:"Beeren-Kompott, leicht gebunden, mit kalter Vanillesoße – der Sommer im Glas.",
i:[[500,"g","rote Beeren (Kirschen, Johannisbeeren, Himbeeren)","red berries (cherries, currants, raspberries)"],[250,"ml","Kirschsaft","cherry juice"],[60,"g","Zucker","sugar"],[30,"g","Speisestärke","cornstarch"],[1,"Pck","Vanillezucker","vanilla sugar"],[300,"ml","Vanillesoße","vanilla sauce (crème anglaise)"]],
p:["Kirschsaft mit Zucker und Vanillezucker aufkochen.","Speisestärke mit wenig kaltem Saft anrühren, einrühren und 1 Min. kochen.","Beeren unterheben, kurz aufkochen und abkühlen lassen.","Kalt mit Vanillesoße servieren."],
us:"Frozen mixed berries (Costco, Trader Joe's). Vanilla sauce: Bird's Custard Powder.",fun:"Rot, süß und wackelig – wie Chef Wulf nach dem Viertele. 🍒"},

{id:"ds-kaesekuchen",r:"ds",n:"Omas Käsekuchen",en:"German quark cheesecake",a:"cake",t:100,l:2,s:12,st:4.9,
d:"Hoher, fluffiger Käsekuchen mit Quark – leichter als New York Cheesecake und typisch deutsch.",
i:[[200,"g","Mehl","flour"],[80,"g","Zucker (Boden)","sugar (crust)"],[100,"g","Butter","butter"],[1,"Stk","Ei (Boden)","egg (crust)"],[1000,"g","Quark (Magerquark)","quark (or strained Greek yogurt)"],[200,"g","Zucker (Füllung)","sugar (filling)"],[4,"Stk","Eier (Füllung)","eggs (filling)"],[1,"Pck","Vanillepuddingpulver","vanilla pudding mix"],[200,"ml","Sahne","heavy cream"],[1,"Stk","Bio-Zitrone (Abrieb)","organic lemon (zest)"]],
p:["Mehl, 80 g Zucker, Butter und 1 Ei zu einem Mürbeteig verkneten, in eine gefettete 26-cm-Springform drücken und einen Rand hochziehen.","Quark, 200 g Zucker, 4 Eier, Puddingpulver, Sahne und Zitronenabrieb glatt rühren.","Füllung auf den Boden gießen.","Bei 170 °C ca. 70 Min. backen. Im ausgeschalteten Ofen bei leicht geöffneter Tür 15 Min. ruhen lassen – so reißt er nicht.","Vollständig auskühlen lassen, am besten über Nacht."],
us:"Quark: Vermont Creamery, oder 2 Teile Greek yogurt (über Nacht abgetropft) + 1 Teil ricotta.",fun:"Riss in der Mitte? Nennt man in Baden den Grand Canyon. Schmeckt trotzdem. 🏜️"},

{id:"ds-bienenstich",r:"ds",n:"Bienenstich",en:"Bee sting cake",a:"sheet",t:120,l:3,s:16,st:4.8,
d:"Hefeteig mit knuspriger Honig-Mandel-Kruste und Vanillecreme-Füllung – der König vom Kuchenbuffet.",
i:[[500,"g","Mehl","flour"],[1,"Pck","Trockenhefe","packet active dry yeast"],[250,"ml","lauwarme Milch","lukewarm milk"],[60,"g","Zucker","sugar"],[60,"g","Butter","butter"],[1,"Stk","Ei","egg"],[150,"g","Butter (Belag)","butter (topping)"],[120,"g","Zucker (Belag)","sugar (topping)"],[2,"EL","Honig","honey"],[200,"g","Mandelblättchen","sliced almonds"],[500,"ml","Milch (Creme)","milk (cream)"],[2,"Pck","Vanillepuddingpulver","vanilla pudding mix"],[400,"ml","Sahne","heavy cream"]],
p:["Mehl, Hefe, Milch, Zucker, Butter und Ei zu einem Hefeteig kneten, 45 Min. gehen lassen und auf einem Blech (ca. 30×40 cm) ausrollen.","Belag: Butter, Zucker und Honig aufkochen, Mandeln unterrühren und auf dem Teig verteilen. 20 Min. gehen lassen.","Bei 180 °C ca. 25 Min. goldbraun backen und auskühlen lassen.","Pudding mit Milch und etwas Zucker kochen, abkühlen lassen; Sahne steif schlagen und unter den kalten Pudding heben.","Kuchen in Stücke schneiden, waagerecht halbieren, mit Creme füllen und Deckel wieder auflegen."],
us:"Sliced almonds: Trader Joe's.",fun:"Keine Biene wurde verletzt. Nur Chef Wulfs Diät. 🐝"},

{id:"ds-versunkener-apfel",r:"ds",n:"Versunkener Apfelkuchen",en:"Sunken apple cake",a:"cake",t:70,l:1,s:12,st:4.8,
d:"Saftiger Rührteig mit eingeschnittenen Apfelhälften – der einfachste Kuchen für Gäste.",
i:[[4,"Stk","säuerliche Äpfel","tart apples"],[150,"g","weiche Butter","soft butter"],[150,"g","Zucker","sugar"],[1,"Pck","Vanillezucker","vanilla sugar"],[3,"Stk","Eier","eggs"],[200,"g","Mehl","flour"],[2,"TL","Backpulver","baking powder"],[3,"EL","Milch","milk"],[0,"","Puderzucker","powdered sugar"]],
p:["Äpfel schälen, halbieren, entkernen und die Rundung mehrmals längs einschneiden.","Butter, Zucker und Vanillezucker cremig rühren, Eier einzeln unterrühren.","Mehl, Backpulver und Milch unterrühren und den Teig in eine gefettete 26-cm-Springform streichen.","Apfelhälften mit der Rundung nach oben in den Teig drücken.","Bei 180 °C ca. 45 Min. backen und mit Puderzucker bestäuben."],
us:"Granny Smith oder Pink Lady.",fun:"Die Äpfel versinken – aber die Laune steigt. 🍎📈"},

{id:"ds-peters-apfelkuchen",r:"ds",by:"Peter",n:"Peters Apfelkuchen",en:"Peter's apple crumble cake",a:"cake",t:140,l:2,s:12,st:0,
d:"Peters Apfel-Streuselkuchen für die 26-cm-Springform: knuspriger Mürbeteig, viel Apfel mit Zimt und dicke Butterstreusel obendrauf. Abgetippt von Peters Rezeptzettel.",
i:[[125,"g","Butter","butter"],[100,"g","Zucker","sugar"],[1,"Pck","Vanillezucker","vanilla sugar"],[1,"Stk","Ei","egg"],[250,"g","Weizenmehl (Cake Mehl oder All Purpose Mehl)","cake flour or all-purpose flour"],[6,"g","Backpulver","baking powder"],[1,"Prise","Salz","salt"],[800,"g","Äpfel für den Belag","apples for the topping"],[1,"Prise","Zimt (kann auch mehr sein)","cinnamon (can be more)"],[1,"EL","Zitronensaft","lemon juice"],[2,"Stk","Zitronen (Saft) für den Belag","lemons (juice) for the topping"],[1,"Pck","Gelatine","gelatin"],[0,"","Zucker für den Belag (nach Geschmack)","sugar for the topping (to taste)"],[125,"g","Butter für die Streusel","butter for the crumble"],[80,"g","Zucker für die Streusel","sugar for the crumble"],[1,"Pck","Vanillinzucker für die Streusel (oder 2)","vanilla sugar for the crumble (or 2)"],[200,"g","Mehl für die Streusel (Cake Mehl, Type 405)","cake flour for the crumble (German type 405)"],[1,"Prise","Salz für die Streusel","salt for the crumble"]],
p:["Mürbeteig: Butter, Zucker, Vanillezucker, Ei, Mehl, Backpulver und Salz gut durchkneten und dann 1 Std. in den Kühlschrank.","Den Teig in eine gefettete 26-cm-Springform drücken und einen kleinen Rand hochziehen.","Belag: Äpfel schälen und kleinschneiden. Mit Zimt und Zitronensaft vermengen.","Den Saft von 2 Zitronen mit 1 Pck. Gelatine und Zucker mischen, unter die Äpfel heben und alles auf dem Teig verteilen.","Streusel: Butter, Zucker, Vanillinzucker, Mehl und Salz mit den Fingern zu Streuseln verkneten und auf die Äpfel verteilen.","Den Ofen auf normal 180 °C oder Umluft 160 °C vorwärmen. Dann 60 Minuten backen."],
us:"Type 405 ≈ cake flour oder pastry flour (All Purpose geht auch). 6 g Backpulver ≈ 1½ TL baking powder. Vanillezucker: Dr. Oetker bei Tip Top Meats (Carlsbad) oder 1 TL vanilla extract. Äpfel: Granny Smith, Honeycrisp oder Julian-Äpfel.",fun:"Chef Wulf hat nachgezählt: 800 g Äpfel, 0 g übrig. Peter, Nachschlag bitte! 🍎🐺"},

{id:"ds-bratapfel",r:"ds",n:"Bratäpfel mit Vanillesoße",en:"Baked stuffed apples",a:"cake",t:40,l:1,s:4,st:4.7,
d:"Gefüllt mit Marzipan, Nüssen und Rosinen – der Duft von Weihnachten.",
i:[[4,"Stk","Äpfel (Boskop)","baking apples"],[50,"g","Marzipan","marzipan"],[40,"g","gehackte Walnüsse","chopped walnuts"],[2,"EL","Rosinen","raisins"],[1,"TL","Zimt","cinnamon"],[2,"EL","Butter","butter"],[300,"ml","Vanillesoße","vanilla sauce"]],
p:["Äpfel waschen und das Kerngehäuse großzügig ausstechen.","Marzipan, Nüsse, Rosinen und Zimt verkneten und in die Äpfel füllen, mit Butterflocken belegen.","In einer Auflaufform bei 180 °C ca. 25–30 Min. backen.","Warm mit Vanillesoße servieren."],
us:"Boskop gibt's nicht – Honeycrisp oder Jonagold nehmen. Marzipan: Odense (Vons).",fun:"Im Dezember Bratapfel, in San Diego dabei Flip-Flops. Perfekte Kombi. 🩴🍎"},

{id:"ds-vanillekipferl",r:"ds",n:"Vanillekipferl",en:"Vanilla crescent cookies",a:"cookie",t:60,l:2,s:40,st:4.9,
d:"Mürbe Mandel-Hörnchen in Vanillezucker gewälzt – ohne die geht keine Weihnachtszeit.",
i:[[250,"g","Mehl","flour"],[100,"g","gemahlene Mandeln","ground almonds"],[80,"g","Zucker","sugar"],[200,"g","kalte Butter","cold butter"],[2,"Stk","Eigelb","egg yolks"],[1,"Pck","Vanillezucker (Teig)","vanilla sugar (dough)"],[80,"g","Puderzucker","powdered sugar"],[2,"Pck","Vanillezucker (zum Wälzen)","vanilla sugar (for coating)"]],
p:["Mehl, Mandeln, Zucker, Butter, Eigelb und Vanillezucker schnell zu einem Teig verkneten, 1 Std. kalt stellen.","Teig zu Rollen formen, in kleine Stücke schneiden und zu Hörnchen biegen.","Auf Backpapier bei 175 °C ca. 10–12 Min. hell backen.","Puderzucker mit Vanillezucker mischen und die noch warmen Kipferl vorsichtig darin wälzen."],
us:"Almond flour (blanched) von Trader Joe's statt gemahlene Mandeln.",fun:"Kipferl brechen leicht – die kaputten muss leider der Bäcker essen. Pech! 😋"},

{id:"ds-zimtsterne",r:"ds",n:"Zimtsterne",en:"Cinnamon star cookies",a:"cookie",t:60,l:2,s:30,st:4.8,
d:"Mandel-Zimt-Sterne mit weißer Eiweißglasur – glutenfrei und himmlisch.",
i:[[3,"Stk","Eiweiß","egg whites"],[250,"g","Puderzucker","powdered sugar"],[1,"Prise","Salz","salt"],[350,"g","gemahlene Mandeln","ground almonds"],[2,"TL","Zimt","cinnamon"]],
p:["Eiweiß mit Salz steif schlagen, Puderzucker nach und nach einrieseln lassen. 4 EL davon für die Glasur beiseitestellen.","Mandeln und Zimt unterheben, Teig 30 Min. kühlen.","Auf Puderzucker 1 cm dick ausrollen und Sterne ausstechen.","Mit der Glasur bestreichen und bei 140 °C ca. 12 Min. backen – die Glasur soll weiß bleiben."],
us:"Almond flour (Kirkland bei Costco).",fun:"Der Teig klebt? Willkommen im Club. Puderzucker hilft, Fluchen auch. ⭐"},

{id:"ds-donauwelle",r:"ds",n:"Donauwelle",en:"Danube wave cake (cherry, buttercream, chocolate)",a:"sheet",t:120,l:3,s:20,st:4.8,
d:"Hell-dunkler Rührteig mit Kirschen, Buttercreme und Schokoladenguss mit Wellenmuster.",
i:[[250,"g","weiche Butter","soft butter"],[250,"g","Zucker","sugar"],[5,"Stk","Eier","eggs"],[375,"g","Mehl","flour"],[1,"Pck","Backpulver","packet baking powder"],[2,"EL","Kakao","cocoa"],[2,"EL","Milch","milk"],[1,"Glas","Sauerkirschen (abgetropft)","jar sour cherries, drained"],[500,"ml","Milch (Creme)","milk (cream)"],[1,"Pck","Vanillepuddingpulver","vanilla pudding mix"],[250,"g","weiche Butter (Creme)","soft butter (cream)"],[200,"g","Zartbitterkuvertüre","dark chocolate"]],
p:["Butter und Zucker cremig rühren, Eier einzeln unterrühren, Mehl und Backpulver unterheben.","Die Hälfte auf ein gefettetes Blech streichen. Unter den Rest Kakao und Milch rühren und darauf verteilen.","Kirschen gleichmäßig eindrücken und bei 180 °C ca. 30 Min. backen, auskühlen lassen.","Pudding kochen, abkühlen lassen (Zimmertemperatur!) und löffelweise unter die schaumig geschlagene Butter rühren. Auf den Kuchen streichen und kühlen.","Kuvertüre schmelzen, darauf verstreichen und mit einer Gabel Wellen ziehen."],
us:"Morello cherries: Trader Joe's Dark Morello Cherries im Glas.",fun:"Die Wellen mit der Gabel – Surfen auf Badisch. 🏄‍♂️🍫"},

{id:"ds-eierlikoerkuchen",r:"ds",n:"Eierlikörkuchen",en:"Egg liqueur bundt cake",a:"cake",t:75,l:1,s:16,st:4.7,
d:"Super saftiger Gugelhupf mit Eierlikör – Omas Geheimwaffe für jede Kaffeetafel.",
i:[[5,"Stk","Eier","eggs"],[250,"g","Puderzucker","powdered sugar"],[2,"Pck","Vanillezucker","vanilla sugar"],[250,"ml","Öl","neutral oil"],[250,"ml","Eierlikör","egg liqueur (Advocaat)"],[125,"g","Mehl","flour"],[125,"g","Speisestärke","cornstarch"],[1,"Pck","Backpulver","packet baking powder"]],
p:["Eier mit Puderzucker und Vanillezucker 5 Min. schaumig schlagen.","Öl und Eierlikör unterrühren.","Mehl, Stärke und Backpulver mischen und unterheben.","In eine gefettete, bemehlte Gugelhupfform füllen und bei 175 °C ca. 60 Min. backen (Stäbchenprobe)."],
us:"Eierlikör: Verpoorten bei BevMo oder Total Wine.",fun:"Kinder dürfen auch – der Alkohol verbackt. Chef Wulf glaubt das trotzdem nicht. 🥚🍸"},

{id:"ds-schokopudding",r:"ds",n:"Schokopudding selbstgemacht",en:"Homemade chocolate pudding",a:"cake",t:20,l:1,s:4,st:4.7,
d:"Ganz ohne Tütchen: cremiger Schokoladenpudding mit echter Schokolade.",
i:[[500,"ml","Milch","milk"],[40,"g","Speisestärke","cornstarch"],[60,"g","Zucker","sugar"],[2,"EL","Kakao","cocoa"],[100,"g","Zartbitterschokolade","dark chocolate"],[1,"Prise","Salz","salt"]],
p:["Stärke, Zucker, Kakao und Salz mit 100 ml der Milch glatt rühren.","Restliche Milch aufkochen, Schokolade darin schmelzen.","Stärkemischung einrühren und unter Rühren 1–2 Min. kochen.","In Schälchen füllen, abkühlen lassen. Mit Sahne servieren."],
us:"Ghirardelli oder Trader Joe's Pound Plus Dark Chocolate.",fun:"Die Haut auf dem Pudding: Streitthema Nr. 1 in deutschen Familien. Team Haut oder Team Folie? 🤔"},
{id:"bk-christstollen",r:"bk",n:"Christstollen",en:"Christmas stollen",a:"bread",t:180,l:3,s:16,st:4.8,
d:"Saftiger Hefe-Stollen mit Rum-Rosinen, Mandeln und Zitronat, dick mit Butter und Puderzucker. Am besten 1–2 Wochen vor Weihnachten backen.",
i:[[500,"g","Mehl (Type 550)","bread flour"],[1,"Pck","Trockenhefe","instant yeast"],[125,"ml","lauwarme Milch","lukewarm milk"],[75,"g","Zucker","sugar"],[1,"Prise","Salz","salt"],[200,"g","weiche Butter","soft butter"],[1,"Stk","Ei","egg"],[1,"TL","Lebkuchengewürz","gingerbread spice"],[1,"Stk","Bio-Zitrone (Schale)","organic lemon (zest)"],[200,"g","Rosinen","raisins"],[50,"ml","Rum","rum"],[100,"g","Zitronat & Orangeat","candied citrus peel"],[100,"g","gehackte Mandeln","chopped almonds"],[75,"g","Butter zum Bestreichen","butter for brushing"],[100,"g","Puderzucker","powdered sugar"]],
p:["Am Vorabend die Rosinen im Rum einweichen.","Mehl, Hefe, Zucker, Salz, Milch, Ei, Gewürz und Zitronenschale verkneten, dann die weiche Butter stückchenweise einarbeiten. 10 Min. kneten, bis der Teig glatt ist.","Rosinen, Zitronat, Orangeat und Mandeln kurz unterkneten. Zugedeckt 1 Std. an einem warmen Ort gehen lassen.","Teig zu einem Oval (ca. 30 cm) ausrollen, eine Längsseite über die Mitte klappen und zur typischen Stollenform andrücken. Nochmal 30 Min. gehen lassen.","Bei 170 °C ca. 50 Min. backen. Wird er zu dunkel, mit Alufolie abdecken.","Noch heiß mit der geschmolzenen Butter bestreichen und dick mit Puderzucker bestäuben. Abkühlen lassen, in Folie wickeln und mindestens 1 Woche durchziehen lassen."],
us:"Candied citrus peel: Paradise (Vons, Ralphs, nur im Winter). Lebkuchengewürz selbst mischen: cinnamon, cloves, allspice, nutmeg, ginger & cardamom. Bread flour: King Arthur.",
fun:"Der Stollen soll an das gewickelte Christkind erinnern. Chef Wulf findet: eher an ein sehr leckeres Kopfkissen. 😴🍞"},
{id:"ds-butterbredle",r:"ds",n:"Butterbredle (Ausstecherle)",en:"Butter cut-out cookies",a:"cookie",t:75,l:1,s:40,st:4.9,
d:"Die badischen Weihnachts-Bredle schlechthin: mürbe Butterplätzchen zum Ausstechen, mit Eigelb bestrichen und bunt verziert. Perfekt zum Backen mit Kindern.",
i:[[500,"g","Mehl","all-purpose flour"],[250,"g","kalte Butter","cold butter"],[200,"g","Zucker","sugar"],[1,"Pck","Vanillezucker","vanilla sugar"],[1,"Prise","Salz","salt"],[2,"Stk","Eier","eggs"],[1,"Stk","Bio-Zitrone (Schale)","organic lemon (zest)"],[2,"Stk","Eigelb zum Bestreichen","egg yolks for brushing"],[1,"EL","Milch","milk"],[0,"","bunte Streusel","sprinkles"]],
p:["Mehl, Zucker, Vanillezucker, Salz und Zitronenschale mischen. Kalte Butter in Stückchen und die Eier dazu, schnell zu einem glatten Teig verkneten.","In Folie wickeln und mindestens 1 Std. kühl stellen (gern über Nacht).","Portionsweise 3–4 mm dünn ausrollen und Sterne, Herzen, Tannenbäume und Monde ausstechen.","Eigelb mit Milch verquirlen, die Bredle damit bestreichen und mit Streuseln verzieren.","Bei 180 °C ca. 8–10 Min. backen, bis die Ränder goldig sind. Auf dem Gitter abkühlen lassen und in einer Blechdose aufbewahren."],
us:"Vanillezucker: Dr. Oetker bei Tip Top Meats, sonst 1 TL vanilla extract. Ausstecher: Michaels oder Sur La Table.",
fun:"Die Regel beim Bredle-Backen: Jedes zehnte darf der Bäcker probieren. Chef Wulf zählt sehr großzügig. 🐺⭐"},
{id:"ds-spritzgebaeck",r:"ds",n:"Spritzgebäck",en:"Piped butter cookies",a:"cookie",t:60,l:2,s:40,st:4.7,
d:"Mürbe Kringel und Stangen aus dem Spritzbeutel (oder dem Fleischwolf, wie bei Oma), halb in Schokolade getunkt.",
i:[[250,"g","weiche Butter","soft butter"],[125,"g","Puderzucker","powdered sugar"],[1,"Pck","Vanillezucker","vanilla sugar"],[1,"Prise","Salz","salt"],[1,"Stk","Ei","egg"],[300,"g","Mehl","all-purpose flour"],[50,"g","gemahlene Mandeln","ground almonds"],[150,"g","Zartbitterkuvertüre","dark chocolate coating"]],
p:["Butter mit Puderzucker, Vanillezucker und Salz 5 Min. cremig rühren, dann das Ei unterrühren.","Mehl und Mandeln kurz unterrühren – nicht zu lange, sonst wird's zäh.","Teig in einen Spritzbeutel mit großer Sterntülle füllen und Kringel, S-Formen und Stangen aufs Blech spritzen. Ist der Teig zu fest, kurz in der Hand anwärmen.","Blech 15 Min. kalt stellen, damit die Form hält, dann bei 180 °C ca. 10 Min. hellgolden backen.","Kuvertüre schmelzen, die abgekühlten Plätzchen halb eintauchen und auf Backpapier trocknen lassen."],
us:"Große Sterntülle: Wilton 1M (Michaels). Kuvertüre: Ghirardelli dark melting wafers.",
fun:"Oma hat das mit dem Fleischwolf-Aufsatz gemacht. Chef Wulf hat's auch probiert – jetzt schmeckt die Bratwurst nach Vanille. 🤷"},
{id:"ds-kinderpunsch",r:"ds",n:"Kinderpunsch (und Glühwein für die Großen)",en:"Kids' Christmas punch (and mulled wine for grown-ups)",a:"drink",t:25,l:1,s:6,st:4.8,
d:"Duftet wie der Weihnachtsmarkt in Baden-Baden: heißer Früchte-Punsch mit Zimt und Orange. Für die Großen einfach Rotwein statt Traubensaft.",
i:[[1,"l","roter Traubensaft","red grape juice"],[500,"ml","Orangensaft","orange juice"],[250,"ml","Früchtetee (stark)","strong fruit tea"],[2,"Stk","Zimtstangen","cinnamon sticks"],[4,"Stk","Gewürznelken","whole cloves"],[2,"Stk","Sternanis","star anise"],[1,"Stk","Bio-Orange","organic orange"],[2,"EL","Honig","honey"]],
p:["Früchtetee aufbrühen und 8 Min. ziehen lassen.","Orange heiß waschen, in Scheiben schneiden und ein paar Scheiben mit den Nelken spicken.","Traubensaft, Orangensaft, Tee, Gewürze und Orangenscheiben in einen Topf geben und langsam erhitzen – nicht kochen! Zugedeckt 15 Min. ziehen lassen.","Mit Honig abschmecken, Gewürze rausfischen und heiß in Tassen servieren.","Glühwein-Variante: 1 l trockenen Rotwein (z. B. Spätburgunder aus Baden) statt Traubensaft und statt Tee 100 ml mehr Orangensaft. Höchstens auf 75 °C erhitzen, sonst verdampft der Alkohol."],
us:"Red grape juice: Welch's oder R.W. Knudsen (Sprouts). Für Glühwein: ein günstiger Pinot Noir. Trader Joe's hat im Dezember auch fertigen „Winter Wassail“.",
fun:"Kinderpunsch heißt so, weil die Erwachsenen trotzdem drei Tassen trinken. 🎄☕"}
]);
