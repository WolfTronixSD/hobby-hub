// Einkaufshilfe: Einkaufsliste nach Gängen sortiert + wo man's kriegt (San Diego, Tempe AZ, Sinzheim).
// Tempe-Läden recherchiert Dez. 2026 (German Sausage Co. Website, Phoenix New Times, AARP Local) – Zeiten bitte vor dem Besuch prüfen.

// Gänge im Laden, in der Reihenfolge, wie man meist durch den Supermarkt läuft.
// k: Schlüssel, e: Emoji, t: Name, re: Stichworte (englisch + deutsch), geprüft von oben nach unten.
window.AISLES = [
  // Erst ein paar eindeutige Fälle, die sonst im falschen Gang landen würden:
  { k: "drinks", e: "🍺", t: "Getränke", re: /sprudel|sparkling|coconut water|kokoswasser/ },
  { k: "home", e: "🏠", t: "Hast du bestimmt daheim", re: /^(kaltes |warmes |lauwarmes |heißes )?wasser\b|^(cold |warm |lukewarm |hot )?water\b|^eiswasser|crushed ice|ice cubes|eiswürfel|^(salz|salt|pfeffer|pepper)$|^(salz, pfeffer|salt, pepper)$/ },
  { k: "produce", e: "🥬", t: "Obst & Gemüse", re: /(lemon|lime|zitronen|limetten)[ -]?(juice|saft)|garlic|knoblauch|bell pepper|lettuce|green beans|grüne bohnen|wild garlic|bärlauch|apples|äpfel|güero|\bpeas\b|erbsen|kiwi|hatch|potato|kartoffel|lovage|liebstöckel/ },
  { k: "dairy", e: "🧀", t: "Milch, Käse & Eier", re: /^(warme |kalte |lauwarme |heiße )?milch\b|^(warm |cold |lukewarm |hot |whole )?milk\b|joghurt|yog(h)?urt|queso|camembert/ },
  { k: "pantry", e: "🥫", t: "Vorrat: Dosen, Reis, Nudeln, Öl", re: /gewürzgurk|pickles|breadcrumbs|paniermehl|semmelbrösel|vinegar|essig|vanilla (custard )?sauce|vanillesoße|pumpkin puree|enchilada sauce|raisins soaked/ },
  // Dann die Gänge:
  { k: "frozen", e: "❄️", t: "Tiefkühl", re: /frozen|\btk\b|tk-|tiefgekühlt|ice cream|vanilleeis/ },
  { k: "drinks", e: "🍺", t: "Getränke", re: /\bbeer\b|lager|hefeweizen|\bwine\b|\bwein\b|rotwein|weißwein|riesling|\bbier\b|malzbier|weißbier|(apple|pineapple|cherry|orange|grape|cranberry) juice|(apfel|kirsch|ananas|orangen|trauben)saft|club soda|cider\b|kirsch\b|kirschwasser|schnaps|dark rum|brauner rum|cognac|brandy|grand marnier|tequila|coffee|kaffee|\btea\b|\btee\b/ },
  { k: "bakery", e: "🥖", t: "Brot, Brötchen & Tortillas", re: /tortilla|bolillo|\bbread\b(?! flour| spice)|\bbrot\b|brötchen|\brolls?\b|semmel(?!brösel)|\bbuns?\b|pretzels?\b|brezn|baguette|\btoast|ciabatta|pita|croissant|pie crust|puff pastry|blätterteig|schwarzbrot|weißbrot/ },
  { k: "spices", e: "🧂", t: "Gewürze & Backzutaten", re: /black pepper|ground pepper|peppercorn|pfeffer|cumin|kreuzkümmel|cinnamon|zimt|oregano|paprika|nutmeg|muskat|\bcloves?\b|nelke|caraway|kümmel|bay lea|lorbeer|marjoram|majoran|juniper|wacholder|provence|turmeric|kurkuma|curry|sesame|sesam|seeds|körner|kerne|dried (chile|chili)|guajillo|ancho|pasilla|mulato|chili powder|chilipulver|achiote|vanilla|vanille|yeast|hefe(?!weizen)|baking|backpulver|natron|hirschhornsalz|flour|mehl(?!ig)|masa|sugar|zucker|honey|honig|cocoa|kakao|chocolate|schokolade|kuvertüre|marzipan|gelatin|starch|stärke|syrup|sirup|anise|anis|saffron|safran|spice|gewürz|seasoning|würzmischung|bouillon cube|suppenwürfel|fondor|maggi|wella|\bsalt\b|\bsalz\b/ },
  { k: "pantry", e: "🥫", t: "Vorrat: Dosen, Reis, Nudeln, Öl", re: /canned|\(dose\)|\bdose\b|\bcan\b|tomato paste|tomatenmark|broth|brühe|stock|fond\b|bouillon|\brice\b|\breis\b|pasta|noodle|nudel|spaghetti|spätzle|spaetzle|lasagn|lentil|linse|beans|bohnen|chickpea|kichererbse|hominy|\boil\b|\böl\b|olive|mustard|senf|ketchup|mayo|peanut butter|erdnussbutter|\bjam\b|marmelade|nuts|nüsse|almond|mandel|walnut|walnuss|pecan|hazelnut|haselnuss|raisin|rosine|oats|hafer|sauerkraut|capers|kapern|salsa|adobo|chipotle|coconut milk|kokosmilch|kokosdrink|dates|datteln|cornmeal|polenta|grieß|semolina|farina|tepary|grünkern|kleie|bran/ },
  { k: "dairy", e: "🧀", t: "Milch, Käse & Eier", re: /milk|milch|cream|sahne|rahm|crema|crème|butter|cheese|käse|\beggs?\b|\beier?\b|eigelb|eiweiß|egg yolk|egg white|quark|skyr|ricotta|mascarpone|mozzarella|parmesan|cheddar|gruyère|bergkäse|emmentaler|sour cream|schmand|margarine|schmalz|\blard\b/ },
  { k: "meat", e: "🥩", t: "Fleisch, Wurst & Fisch", re: /pork|schwein|beef|rind|chicken|hähnchen|huhn|veal|kalb|lamb(?!'s lettuce)|\blamm|turkey|pute|rabbit|kaninchen|hase|sausage|wurst|würst|brät|frank|wiener|hot dogs?|bacon|speck|\bham\b|schinken|steak|brisket|chuck|roast|braten|hackfleisch|\bhack\b|rinderhack|gemischtes hack|ground (beef|pork|meat|turkey|chicken|lamb)|venison|wild(?! garlic)|reh|hirsch|duck|ente|goose|gans|liver|leber|kidney|niere|tripe|kutteln|ochsenmaul|marrow|mark|fish|fisch|cod|kabeljau|salmon|lachs|trout|forelle|felchen|mackerel|makrele|mussel|muschel|escargot|schnecke|shrimp|garnele|tuna|thunfisch|leberkäs|regensburger|lyoner|bologna|machaca|carne|schnitzel|cutlet/ },
  { k: "produce", e: "🥬", t: "Obst & Gemüse", re: /onion|zwiebel|tomat|lime|limette|lemon|zitrone|orange|potato|kartoffel|carrot|karotte|möhre|gelberüb|cilantro|koriander|parsley|petersilie|dill|chive|schnittlauch|basil|basilikum|mint|minze|rosemary|rosmarin|thyme|thymian|sage|salbei|herb|kräuter|lovage|liebstöckel|jalapeño|jalapeno|serrano|poblano|anaheim|hatch|green chile|chiles|chilis|avocado|apple|apfel|pear|birne|cabbage|kohl|kraut|salat|squash|zucchini|kürbis|corn|mais|mushroom|pilz|champignon|leek|lauch|celery|sellerie|ginger|ingwer|spinach|spinat|chard|mangold|berr|beere|banana|banane|mango|pineapple|ananas|passion|maracuja|radish|radieschen|cucumber|gurke|cherr|kirsch|plum|zwetsch|pflaume|rhubarb|rhabarber|asparagus|spargel|kale|grünkohl|sprouts|rosenkohl|beet|rote bete|eggplant|aubergine|horseradish|meerrettich|tomatillo|cactus|nopal|prickly pear|kaktusfeige|fruit|obst|vegetable|gemüse|soup greens|suppengrün|scallion|frühlingszwiebel|shallot|schalotte|ramps|orangeat|zitronat/ }
];
window.aisleOf = (x) => {
  const en = String(x.en || "").toLowerCase().trim(), de = String(x.n || "").toLowerCase().trim();
  for (const a of window.AISLES) if (a.re.test(en) || a.re.test(de)) return a.k;
  return "other";
};
window.AISLE_OTHER = { k: "other", e: "🛍️", t: "Sonstiges" };

// Wo kriegt man was? Pro Stadt und Gang ein kurzer Tipp.
window.SHOP_CITIES = {
  sd: { n: "🇺🇸 San Diego", guide: "#/shop", where: {
    produce: "Farmers Market (Vista Sa, Little Italy Sa), Sprouts, Northgate",
    meat: "Tip Top Meats Carlsbad für Wurst & Deutsches · Northgate-Theke · Costco",
    dairy: "Trader Joe's (Skyr statt Quark), Sprouts, Costco",
    bakery: "Tip Top Meats (Brot, Brezeln) · Northgate-Tortilleria",
    spices: "Northgate/Vallarta (Chilis & Gewürze lose, günstig) · World Market",
    pantry: "Costco, Trader Joe's, World Market (Senf, Gurken)",
    drinks: "Total Wine / BevMo (deutsches Bier & Wein)",
    frozen: "Trader Joe's, Costco",
    other: "Target oder Amazon"
  }},
  tempe: { n: "🌵 Tempe, AZ", guide: "#/shop/tempe", where: {
    produce: "Singh Meadows Farmers Market (Fr+Sa) · Sprouts · Food City (Chilis, Limetten günstig)",
    meat: "German Sausage Co. (Phoenix, Indian School Rd) für Bratwurst, Weißwurst, Leberkäs · Fry's · Costco",
    dairy: "Trader Joe's, Sprouts, Fry's · Quark: Skyr oder Ricotta",
    bakery: "German Sausage Co. (Brot & Brötchen) · Food City (Bolillos, frische Tortillas)",
    spices: "Food City & Lee Lee (Chilis und Gewürze in Tüten) · World Market",
    pantry: "Costco, ALDI, Lee Lee International (Chandler)",
    drinks: "Total Wine (deutsches Bier) · Fry's",
    frozen: "Trader Joe's, ALDI",
    other: "Target, IKEA Tempe (Preiselbeeren, Knäckebrot)"
  }},
  sinz: { n: "🐸 Sinzheim", guide: "#/shop/sinzheim", where: {
    produce: "Wochenmarkt am Rathaus (Freitag) · Hofladen Zoller",
    meat: "Wochenmarkt (Freitag) · EDEKA Scheck-in (Wurst von Winterhalter)",
    dairy: "EDEKA Scheck-in · Dorfladen Leiberstung",
    bakery: "Bäcker im Ort · Dorfladen Leiberstung",
    spices: "EDEKA Scheck-in",
    pantry: "EDEKA Scheck-in · Dorfladen Leiberstung",
    drinks: "Winzer in Ebenung (Kopp, Liebich) · EDEKA",
    frozen: "EDEKA Scheck-in",
    other: "EDEKA Scheck-in"
  }}
};

// Einkaufsführer Tempe / East Valley – gleiche Form wie SINZ_SHOP: [Name, Wo, Beschreibung, Karten-Suche]
window.TEMPE_SHOP = [
  { icon: "🇩🇪", t: "Deutsches", items: [
    ["German Sausage Co.", "Phoenix, 4900 E Indian School Rd (ca. 20 Min. von Tempe)", "Deutscher Metzger & Feinkost: Bratwurst, Weißwurst, Nürnberger, Leberkäs, Landjäger, Blutwurst, dazu Brot, Brötchen, Senf, Gurken, Ritter Sport und Backmischungen. Di–Fr 8:30–17, Sa 8:30–16 Uhr, So+Mo zu.", "German Sausage Co 4900 E Indian School Rd Phoenix"],
    ["IKEA Tempe", "Tempe, an der I-10", "Preiselbeeren (Lingonberries), Knäckebrot, Hagelzucker, Senf und Gurken – für Schwedisches, das auch Deutschen schmeckt.", "IKEA Tempe AZ"],
    ["Cost Plus World Market", "mehrere Filialen im East Valley", "Bahlsen, Haribo, Händlmaier-Senf, Hengstenberg-Gurken, im Advent Lebkuchen und Stollen.", "World Market Tempe AZ"]
  ]},
  { icon: "🧺", t: "Farmers Markets", items: [
    ["Singh Meadows Farmers Market", "Tempe, 1490 E Weber Dr (am Rio Salado)", "Kleiner Markt auf einer alten Golfwiese, ganzjährig Freitag und Samstag vormittags, mit Café. Gemüse, Eier, Brot, Honig aus der Gegend.", "Singh Meadows 1490 E Weber Dr Tempe"],
    ["Gilbert Farmers Market", "Gilbert, Downtown beim Wasserturm", "Samstagvormittag, einer der größten Märkte im East Valley: Obst, Gemüse, Fleisch, Backwaren.", "Gilbert Farmers Market"],
    ["Mesa Farmers Markets", "Mesa", "Mehrere Märkte in Mesa, z. B. in Eastmark – Termine auf mesaaz.gov.", "Mesa farmers market AZ"]
  ]},
  { icon: "🌮", t: "Mexikanisch & International", items: [
    ["Food City", "mehrere Filialen in Tempe & Mesa", "Mexikanischer Supermarkt: frische Tortillas, Bolillos, Chilis, Tomatillos, Fleischtheke mit Carne Asada, günstiges Obst und Gemüse.", "Food City Tempe AZ"],
    ["Lee Lee International Supermarket", "Chandler, Dobson Rd", "Riesiger internationaler Markt: Asien, Lateinamerika, Osteuropa, auch deutsche Ecke. Gewürze und Reis sehr günstig.", "Lee Lee International Supermarket Chandler"],
    ["H Mart", "Mesa", "Koreanischer Großmarkt – super für Kohl (Sauerkraut selbst machen!), Rettich, dünn geschnittenes Fleisch.", "H Mart Mesa AZ"]
  ]},
  { icon: "🛒", t: "Supermärkte", items: [
    ["Sprouts Farmers Market", "mehrere in Tempe", "Sprouts kommt aus Phoenix! Gutes Obst & Gemüse, Bio, Nüsse und Mehl zum Abfüllen. Im August/September Hatch-Chilis frisch geröstet.", "Sprouts Tempe AZ"],
    ["Trader Joe's", "Tempe", "Skyr, Brezeln, gute Butter, Tiefkühl-Gemüse, günstige Nüsse und Wein.", "Trader Joe's Tempe AZ"],
    ["Fry's Food", "überall", "Der große Arizona-Supermarkt (Kroger) – App mit Coupons, Fuel Points.", "Fry's Food Tempe AZ"],
    ["ALDI", "Tempe", "Deutsche Wurzeln! In der Weihnachtszeit deutsche Wochen mit Lebkuchen, Stollen, Rotkohl, Spätzle.", "ALDI Tempe AZ"],
    ["Costco", "Tempe", "Großpackungen: Butter, Käse, Fleisch, Nüsse. Gut für Partys und den Gefrierschrank.", "Costco Tempe AZ"]
  ]}
];
window.TEMPE_TIPS = [
  ["☀️", "Hitze!", "Von Mai bis September wird's über 40 °C (104 °F): Kühltasche ins Auto, Fleisch und Milch zuletzt einkaufen und früh am Morgen auf den Markt."],
  ["🌶️", "Chili-Saison", "Im August und September rösten Sprouts und viele Märkte Hatch-Chilis frisch vor der Tür. Säckeweise kaufen und einfrieren!"],
  ["🌵", "Typisch Arizona", "Kaktusfeigen-Sirup (prickly pear), Medjool-Datteln aus Yuma, Pekannüsse aus Green Valley, Mesquite-Mehl und Tepary-Bohnen – siehe die Rezepte bei Arizona."],
  ["💰", "Sparen", "Fry's-App für digitale Coupons, Food City für günstiges Gemüse, ALDI für Basics, und im Advent die deutschen Wochen bei ALDI."],
  ["🍺", "Bier & Wein", "Bier und Wein gibt's in Arizona auch im Supermarkt. Arizona-Wein aus Willcox und dem Verde Valley mal probieren!"]
];

// Reihenfolge auf der Liste: wie man durch den Laden läuft.
window.AISLE_ORDER = ["produce", "bakery", "meat", "dairy", "pantry", "spices", "frozen", "drinks", "other", "home"];
window.aisleInfo = (k) => window.AISLES.find((a) => a.k === k) || window.AISLE_OTHER;
