// English texts for halberstung.js, helga.js and the Helga glossary (loaded only in English mode).
window.PAIR.hb = ["A Baden Riesling or Pinot Noir from around Baden-Baden", "A cold pilsner at the May festival"];
window.SD_PAIR.hb = "Local: a Riesling from Temecula Valley";
window.PAIR.helga = ["A coffee and a slice of cake", "Helga's favorite wine: a quarter liter from Sinzheim – Pinot Noir or Pinot Blanc from Ebenung"];
window.HELGA.intro = "Helga's family recipes – from her handwritten cookbook, with all the tricks and secret ingredients. 37 recipes from her cookbook, in her own words. One missing? Just add it!";
EN_R({
"froeschle-spaetzle": {
d: "Grass-green spaetzle with wild garlic or spinach and herbs, tossed in browned butter with mountain cheese – in honor of Halberstung, the frog village. Ribbit!",
p: ["Purée the wild garlic (or spinach) and parsley with the water and eggs in a blender until very fine – it turns bright green.",
"Beat with the flour and salt into a thick spaetzle dough until it forms bubbles. Let it rest for 10 min.",
"Scrape or press the dough in batches into simmering salted water. When the little frogs float to the top, skim them out.",
"Brown the diced onion in butter until golden and toss the spaetzle in it.",
"Sprinkle with cheese, let it melt briefly and serve with salad. Tip for kids: add eyes made from two little cheese balls and an olive."],
us: "Bärlauch is called “ramps” in the US (spring, Whole Foods/Specialty Produce) or “wild garlic”. Substitute: baby spinach + 1 garlic clove.",
fun: "Halberstung is lovingly called the “frog village” because the Sandbach creek at the edge of the village used to be a frog paradise. Wolfi and the frog are best friends now."
}
});
(window.R || []).forEach((r) => { if (r.gal) r.gal.forEach((g) => { if (/^Helgas Lasagne/.test(g[1])) g[1] = "Helga's lasagna layer by layer: meat sauce, cheese on top, baked golden brown"; }); });
window.HB.facts = [
  ["🐸", "The frog village", "Halberstung is lovingly called the “Fröschedorf” (frog village): the Sandbach creek on the east edge of the village, flowing toward the Rhine, used to be a real frog paradise."],
  ["📍", "Where is it?", "A district of the town of Sinzheim (Rastatt county), about two kilometers west of Sinzheim's center near the A5 autobahn. Baden-Baden is just a few kilometers away."],
  ["👨‍👩‍👧", "How big?", "A small, cozy village with just over 700 residents (town of Sinzheim, end of 2025)."],
  ["⛪", "Worth seeing", "The old schoolhouse and the shrine “Maria unter den Eichen” (Mary under the oaks)."],
  ["🏠", "Community hall", "Built by the villagers themselves in 1990/91, for up to 150 people – the cultural heart of the village."],
  ["🎶", "Clubs", "The choir “Eintracht” (founded 1910), the Halberstung musicians, the citizens' association, the carnival club, the hobby soccer players and the fire brigade."],
  ["🎉", "Festivals", "Theater nights, Fastnacht (carnival) and the May festival – chances for Flammkuchen, onion tart and a glass of wine."]
];
window.SINZ_SHOP = [
  { icon: "🧺", t: "Market & farm shop", items: [
    ["Sinzheim weekly market", "Market square by the town hall", "Every Friday approx. 7:30 am–1 pm: meat & sausage, fruit & vegetables from the region, schnapps from the distiller – and a bratwurst to go.", "Marktplatz Sinzheim"],
    ["Sinzheimer Hofladen – Zoller family", "Sinzheim", "Fresh fruit and vegetables and regional products straight from the farm. Check opening hours first.", "Sinzheimer Hofladen Zoller"]
  ]},
  { icon: "🏡", t: "Leiberstung", items: [
    ["Unser Dorfladen Leiberstung eG", "Leiberstung, Leiboldstraße", "The village shop the people of Leiberstung run themselves as a cooperative (since 2009): everyday groceries and regional products – and always time for a chat. Check opening hours first.", "Unser Dorfladen Leiberstung Leiboldstraße Sinzheim"],
    ["Wendelinus festival", "Leiberstung", "On the 2nd Sunday in October Leiberstung celebrates – with food, wine and music.", ""]
  ]},
  { icon: "🛒", t: "Supermarket", items: [
    ["EDEKA Scheck-in Center", "Industriestraße 22", "Since 2024: a big store focused on regional and organic food – e.g. vegetables from Durlach, eggs from Schnurrenhof (Seebach), sausage from the Black Forest butcher Winterhalter, the “Unsere Heimat” brand.", "Scheck-in Center Sinzheim Industriestraße 22"]
  ]},
  { icon: "🍷", t: "Wineries in Sinzheim", items: [
    ["Weingut Kopp", "Ebenung, Ebenunger Straße", "The Kopp family has lived in Ebenung since 1928 and farms about 30 ha of organic vines. Known for Pinot Noir, Pinot Blanc and Riesling (Feigenwäldchen site). New winery with a view over the Rhine valley, tasting room and restaurant “ebanat”.", "Weingut Kopp Ebenung Sinzheim"],
    ["Weingut Liebich", "Ebenung, Im Breitenacker 1", "Small organic winery (certified since 2015) at the foot of the Fremersberg, about 1 ha: fungus-resistant grapes like Souvignier Gris and Cabernet Cortis, plus Pinot Blanc and Pinot Noir. Sales Saturdays 11 am–2 pm or by appointment. With a vacation apartment!", "Weingut Liebich Im Breitenacker 1 Sinzheim"],
    ["Weingut Angelika Vogel", "Sinzheim", "Another winery in town – best to call ahead.", "Weingut Angelika Vogel Sinzheim"]
  ]},
  { icon: "🍇", t: "Wineries right next door", items: [
    ["Weingut Schloss Neuweier", "Baden-Baden-Neuweier", "Traditional winery in the Rebland, known for Riesling from the Mauerberg site, bottled in the round Bocksbeutel.", "Weingut Schloss Neuweier"],
    ["Baden-Badener Weinhaus am Mauerberg", "Baden-Baden-Neuweier", "The winegrowers' cooperative of the Rebland – wines from many growers in the area.", "Baden-Badener Weinhaus am Mauerberg"],
    ["Weingut Jakob Duijn", "Bühl-Kappelwindeck", "Pinot Noir specialist just past the town line.", "Weingut Jakob Duijn Bühl"]
  ]},
  { icon: "🎪", t: "Markets through the year", items: [
    ["Spring market", "Sinzheim", "On the 2nd Sunday after Easter.", ""],
    ["Kirchweih (church fair) market", "Sinzheim", "3rd Sunday in October – time for onion tart and new wine.", ""],
    ["Christmas market", "Sinzheim", "On the 2nd weekend of Advent: mulled wine, Christmas cookies, Flammkuchen.", ""]
  ]}
];
window.SINZ_TIPS = [
  ["🌱", "Season", "April–June asparagus and strawberries from the Rhine plain, summer cherries and plums, fall nuts, chestnuts, Federweißer (new wine) and onion tart."],
  ["🧳", "Souvenirs for San Diego", "Easy to pack: wine, kirsch & fruit brandies, mustard, spices, Christmas cookies, hard cheese (declare it!). Alcohol in your suitcase: usually only 1 liter per person is duty-free in the US, above that you pay duty."],
  ["🚫", "Watch out for US customs", "Sausage, ham, bacon and anything with meat may NOT come into the US – not even vacuum-packed. Fresh fruit, vegetables and seeds neither. Better enjoy them in Sinzheim and restock at Tip Top Meats in San Diego 🐺."],
  ["🐸", "Halberstung tip", "When you're in Halberstung: get fresh things at the Sinzheim market and cook frog-village spaetzle at home!"]
];
window.SEASON_SINZ = {
  1: ["Lamb's lettuce (corn salad)", "Kale", "Brussels sprouts", "Savoy cabbage", "Black salsify", "Stored apples"],
  2: ["Lamb's lettuce", "Leeks", "Red cabbage", "Sauerkraut", "Parsnips", "Stored apples"],
  3: ["Wild garlic", "Spinach", "Lamb's lettuce", "Leeks", "Radishes", "Parsnips"],
  4: ["Asparagus", "Wild garlic", "Rhubarb", "Spinach", "Radishes", "Green onions"],
  5: ["Asparagus", "Strawberries", "Rhubarb", "Kohlrabi", "Butter lettuce", "Herbs"],
  6: ["Asparagus", "Strawberries", "Cherries", "Kohlrabi", "Peas", "Currants"],
  7: ["Cherries", "Raspberries", "Blueberries", "Green beans", "Zucchini", "Cucumbers"],
  8: ["Plums (Bühler early plum)", "Mirabelle plums", "Tomatoes", "Corn", "Green beans", "Blackberries"],
  9: ["Plums", "Grapes & Federweißer", "Apples", "Pears", "Onions", "Pumpkin"],
  10: ["Chestnuts (Keschde)", "Walnuts", "Apples", "Pumpkin", "Mushrooms", "New wine"],
  11: ["Cabbage & sauerkraut", "Brussels sprouts", "Lamb's lettuce", "Quinces", "Sunchokes", "Stored apples"],
  12: ["Lamb's lettuce", "Kale", "Brussels sprouts", "Red cabbage", "Nuts", "Stored apples"]
};
window.SEASON_SINZ_NOTE = {
  1: "Lamb's lettuce with bacon and potato dressing – the Baden winter classic.",
  3: "Wild garlic grows wild in the woods on the Fremersberg – only pick what you know for sure (it looks like poisonous lily of the valley!).",
  4: "Asparagus season! Asparagus from the Rhine plain comes fresh from the field to the weekly market.",
  5: "May festival in Halberstung – and the first strawberries from the field.",
  6: "Asparagus traditionally only until St. John's Day (June 24). Cherries from Bühl and the Ortenau.",
  7: "Blueberries from the Black Forest – perfect for blueberry pancakes.",
  8: "The Bühler early plum from the next town over is famous – time for plum cake!",
  9: "Federweißer and onion tart – the most beautiful time in the Rebland.",
  10: "Kirchweih market on the 3rd Sunday in October. Gather and roast Keschde (chestnuts).",
  11: "Fresh sauerkraut from the barrel – with Schäufele and bratwurst.",
  12: "Christmas market on the 2nd Advent – bake Christmas cookies with nuts from the area."
};
window.HELGA_LEXIKON = [
  ["Wella", "Helga's favorite seasoning (a liquid seasoning like Maggi). In San Diego: Maggi Würze at Tip Top Meats or an Asian market, otherwise Better Than Bouillon + a splash of soy sauce."],
  ["Sicomatic", "Pressure cooker by Silit. In the US: a pressure cooker or Instant Pot (level 2 ≈ High Pressure)."],
  ["Jena-Schüssel", "Ovenproof glass dish (Jena glass). In the US: a Pyrex or Anchor Hocking glass baking dish."],
  ["Micro", "Microwave. 600 watts = about power level 6 (60 %) on a 1000-watt microwave."],
  ["Sprudel", "Sparkling mineral water – makes batter nice and light. In SD: Topo Chico or Mineragua."],
  ["Buttaris", "Clarified butter. In SD: ghee (Trader Joe's, Sprouts)."],
  ["Dosenmilch", "Unsweetened canned milk = evaporated milk (Carnation)."],
  ["Flotte Lotte", "Hand-crank food mill."],
  ["Rucker", "Baden sauerkraut brand (also sour turnips). In SD: Hengstenberg or Kühne sauerkraut; sour turnips at Tip Top Meats or online."],
  ["Hausmacher", "Homemade-style sausage – liverwurst & blood sausage from the butcher. In SD: Tip Top Meats."],
  ["Schmand", "Sour cream with 20–24 % fat. In SD: crème fraîche or Mexican crema."],
  ["Knobi", "Garlic – Helga never skimps on it!"],
  ["Gelberüben", "Baden dialect for carrots 🥕."],
  ["Weichgrieß", "Soft wheat semolina. In SD: Cream of Wheat or farina."]
];
