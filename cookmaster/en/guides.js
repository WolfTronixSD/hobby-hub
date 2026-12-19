// English versions of the guide tables in guides.js (loaded only in English mode).
// Same structure as the German tables; GLOSSARY and REGIONS stay as they are.
window.PAIR = {
  b: ["Baden Pinot Gris or Pinot Noir", "Rothaus Tannenzäpfle (pilsner)"],
  s: ["Trollinger with Lemberger", "Stuttgarter Hofbräu or a Dinkelacker"],
  y: ["Helles or Dunkel (Augustiner, Ayinger)", "Wheat beer (Weihenstephaner)"],
  mx: ["Agua fresca or horchata", "Mexican lager (Pacifico, Modelo) or a margarita"],
  es: ["Rioja or Albariño", "Sangria or tinto de verano"],
  fr: ["Pinot Noir / Burgundy", "Cider from Brittany"],
  sm: ["Enjoy it straight", "With ice cubes"],
  dog: ["Fresh water", "A walk"]
};
window.SD_PAIR = {
  b: "Local: a Pinot Gris from the Temecula Valley",
  s: "Local: a Kellerbier from Fall Brewing (North Park)",
  y: "Local: a Helles from Mike Hess or Ballast Point",
  mx: "Local: Baja wine from the Valle de Guadalupe",
  es: "Local: Tempranillo from Ramona",
  fr: "Local: Pinot Noir from Santa Barbara County",
  sm: "", dog: ""
};

window.LESSONS = [
  { id: "spaetzle", icon: "🍝", t: "Scraping Spätzle like Grandma", lvl: "Basics", body: [
    "The dough has to “throw bubbles”: beat it with a wooden spoon until it's stretchy and glossy and tears off the spoon.",
    "Dip the board and knife (or dough scraper) in the hot water and spread the dough thinly on the front edge of the board.",
    "Scrape thin strips into the simmering salted water with quick movements – keep wetting the knife.",
    "As soon as they float, skim them off. No board? A Spätzle press, Spätzle slicer or, in a pinch, a colander with large holes."],
    quiz: { q: "How can you tell Spätzle are done?", a: ["They float to the top", "They turn brown", "After 20 minutes"], ok: 0 } },
  { id: "knoedel", icon: "🥟", t: "Dumplings that don't fall apart", lvl: "Basics", body: [
    "Let the dough rest for 15 minutes so the bread soaks up the liquid.",
    "Wet your hands and roll the dumplings firm and round – no cracks on the surface.",
    "The water may only simmer, never boil hard. Boiling = dumpling soup.",
    "Cook one test dumpling first: if it falls apart, knead in a few breadcrumbs or a little flour."],
    quiz: { q: "How hot should the water be for dumplings?", a: ["Boiling hard", "Barely simmering", "Lukewarm"], ok: 1 } },
  { id: "kruste", icon: "🐷", t: "Perfect pork crackling", lvl: "Advanced", body: [
    "Score the rind in a diamond pattern, but not into the meat.",
    "Salt the rind well – salt draws out water, and dry skin puffs up.",
    "Finish under top heat/broiler at 220–240 °C and stay close.",
    "Trick: first cook the rind skin side down in water in the oven for 20 minutes – then it's easy to score."],
    quiz: { q: "What makes the crackling crispy?", a: ["Lots of gravy on top", "Dry skin, salt and high heat", "Low temperature"], ok: 1 } },
  { id: "lauge", icon: "🥨", t: "Pretzel lye – safely with baking soda", lvl: "Advanced", body: [
    "Real pretzel lye is sodium hydroxide: very caustic – only with gloves, goggles and stainless steel/glass.",
    "Safe alternative: bake baking soda on a sheet at 120 °C for 60 minutes. That makes it more alkaline.",
    "60 g of this “baked baking soda” in 1 l boiling water – dip the pretzels for 30 seconds.",
    "Chill the pretzels uncovered beforehand so they form a skin and split open nicely."],
    quiz: { q: "Why do you bake the baking soda first?", a: ["For more flavor", "It becomes more alkaline", "So it doesn't clump"], ok: 1 } },
  { id: "maultasche", icon: "📦", t: "Folding Maultaschen", lvl: "Advanced", body: [
    "Roll the dough thin (pasta machine setting 5–6), strips about 12 cm wide.",
    "Spread the filling thinly down the middle, brush the dough edges with water.",
    "Fold over one side, then the other.",
    "Press down firmly with the handle of a wooden spoon and cut at the pressed spots – there are your classic rectangles."],
    quiz: { q: "What are “Herrgottsbscheißerle”?", a: ["Pretzels", "Maultaschen", "Spätzle"], ok: 1 } },
  { id: "hefe", icon: "🍞", t: "Yeast dough without drama", lvl: "Basics", body: [
    "Liquid only lukewarm (max. 37 °C) – yeast dies in heat.",
    "Never put salt directly on the yeast, mix it into the flour first.",
    "Knead for a long time (8–10 min) until the dough is smooth and pulls away from the bowl.",
    "San Diego tip: in dry Santa Ana air use a little more water; on cool days let it rise in the oven with the light on."],
    quiz: { q: "How warm may the milk be for yeast dough?", a: ["Lukewarm, max. about 37 °C", "Boiling", "Ice-cold"], ok: 0 } },
  { id: "mehlschwitze", icon: "🥄", t: "Roux & thickening sauces", lvl: "Basics", body: [
    "Cook equal parts butter and flour while stirring: light for béchamel, dark for game and tripe sauces.",
    "Cold liquid into a hot roux (or the other way round) – then nothing clumps.",
    "Simmer for at least 10 minutes so the floury taste disappears.",
    "Lumps? A quick blitz with the immersion blender – nobody will notice."],
    quiz: { q: "What prevents lumps?", a: ["Hot into hot", "Cold into hot", "Flour straight into boiling milk"], ok: 1 } },
  { id: "messer", icon: "🔪", t: "Knives & onions: the claw technique", lvl: "Basics", body: [
    "Curl your fingertips like a paw (claw grip); your knuckles guide the knife.",
    "Halve the onion, leave the root on, cut lengthwise and across, then dice.",
    "Sharp knife = fewer tears and fewer accidents.",
    "Cold onions from the fridge irritate your eyes less."],
    quiz: { q: "How do you hold your hand while cutting?", a: ["Flat with fingers stretched out", "As a claw (paw)", "Behind your back"], ok: 1 } },
  { id: "salsa", icon: "🌶️", t: "Toasting chiles & salsas", lvl: "Basics", body: [
    "Toast dried chiles (guajillo, ancho) in a dry pan for 20–30 seconds per side until fragrant – don't burn them or they turn bitter.",
    "Soak in hot water for 15 minutes, then blend.",
    "The heat sits in the seeds and veins: remove them for mild.",
    "Burning? Drink milk or horchata, not water."],
    quiz: { q: "What helps against chile heat?", a: ["Water", "Milk or horchata", "More chile"], ok: 1 } },
  { id: "units", icon: "📏", t: "Metric ↔ imperial cheat sheet", lvl: "Basics", body: [
    "1 cup = 240 ml · 1 tablespoon (Tbsp) = 15 ml = 1 EL · 1 teaspoon (tsp) = 5 ml = 1 TL",
    "1 oz = 28 g · 1 lb = 454 g · 1 stick butter = 113 g",
    "180 °C = 350 °F · 200 °C = 400 °F · 220 °C = 425 °F",
    "Flour: 1 cup ≈ 125 g · sugar: 1 cup ≈ 200 g · For baking a kitchen scale is worth it (about $12 at Target)."],
    quiz: { q: "How many grams are in 1 lb?", a: ["100 g", "454 g", "1000 g"], ok: 1 } }
];

window.HISTORY = [
  { r: "b", t: "Baden: wine, sunshine & French neighbors", body: [
    "Baden lies between the Black Forest and the Rhine – the sunniest region in Germany. Wine since the Romans, asparagus in Schwetzingen since the 17th century.",
    "Being next to Alsace shapes the food: Flammkuchen, snails and a love of cream sauces and wine in every pot.",
    "“We can do everything – except speak standard German” is a Württemberg slogan; Badeners answer with good food.",
    "Black Forest cake: invented in 1915 by pastry chef Josef Keller (in Bad Godesberg), but the kirsch makes it Black Forest."] },
  { r: "s", t: "Swabia: thrifty, inventive, Spätzle", body: [
    "Württemberg was poor and barren for a long time: the Swabian Jura gave spelt, lentils and potatoes. Brilliant everyday dishes came from that.",
    "Spätzle are documented since the 18th century. Since 2012 “Schwäbische Spätzle” is a protected EU name.",
    "Maultaschen are said to have been invented at Maulbronn Abbey: meat hidden in dough during Lent.",
    "Thrift is a Swabian virtue: leftover dishes like Ofenschlupfer, Bettelmann and fried Maultaschen are classics."] },
  { r: "y", t: "Bavaria: beer, Brotzeit & beer gardens", body: [
    "The Purity Law of 1516 (water, malt, hops) made Bavarian beer world-famous.",
    "Beer gardens began because brewers planted chestnut trees over their cellars to keep the beer cool – and then served it right there.",
    "The Weißwurst was invented in Munich in 1857 when a butcher ran out of sheep casings.",
    "The first Oktoberfest in 1810 was Crown Prince Ludwig's wedding party. Today: 6 million visitors, 7 million liters of beer."] },
  { r: "mx", t: "Mexico & San Diego: neighbors at the stove", body: [
    "Corn, chiles, beans and cocoa were domesticated in Mexico thousands of years ago.",
    "Baja cooking (Ensenada, Tijuana) shapes San Diego: fish tacos, carne asada, Caesar salad (invented in Tijuana in 1924!).",
    "The California burrito with fries comes from San Diego. The adobada taco is the brother of tacos al pastor.",
    "German immigrants brought beer and the accordion to northern Mexico in the 19th century – that gave us Modelo, Pacifico and norteño music!"] },
  { r: "es", t: "Spain: tapas & saffron", body: [
    "The Moors brought rice, saffron and almonds to Spain – without them there'd be no paella.",
    "Tapas (“lids”) supposedly started because people put bread on their wine glass to keep flies out.",
    "Paella comes from Valencia's rice fields: farmers cooked lunch with rabbit, snails and beans over orange wood."] },
  { r: "fr", t: "France: the mother of cooking schools", body: [
    "Around 1900 Auguste Escoffier organized the kitchen into brigades and mother sauces – still the basis of every professional kitchen.",
    "Julia Child brought French cooking into American living rooms in 1961 – she later lived in Santa Barbara.",
    "Alsace and Lorraine switched between Germany and France several times: Flammkuchen, quiche and sauerkraut (choucroute) connect both cuisines."] }
];

window.HEALTH = [
  { icon: "🥬", t: "Wulf's plate rule", body: "Half the plate vegetables/salad, a quarter protein (meat, fish, lentils), a quarter potatoes/Spätzle. Hearty is fine – just not every day." },
  { icon: "🌾", t: "Healthier Spätzle & dumplings", body: "Half whole-spelt flour, half white flour. Instead of butter-fried onions, roast the onions in the oven. Stretch Kässpätzle with broccoli." },
  { icon: "🫘", t: "Lentils are a superfood", body: "Lentils with Spätzle have lots of fiber and plant protein. Alb lentils or French green lentils keep their shape." },
  { icon: "🥒", t: "Fermented = happy gut", body: "Raw sauerkraut (refrigerated: Bubbies, Wildbrine) is full of probiotics. Don't cook it – fold it in at the end." },
  { icon: "🧂", t: "Less salt, more herbs", body: "Chives, parsley, marjoram and lemon zest add flavor. Use bacon sparingly as a seasoning, not as the main ingredient." },
  { icon: "🍺", t: "Beer & wine in moderation", body: "A Maß is 1 liter (≈ 2 pints) – about 430 kcal. Non-alcoholic wheat beer is a good isotonic sports drink." },
  { icon: "🌱", t: "Understanding organic in the US", body: "“USDA Organic” = at least 95 % organic ingredients, no synthetic pesticides, no GMOs. “100% Organic” = fully organic. “Made with organic” = at least 70 %. “Natural” means practically nothing!" },
  { icon: "🍓", t: "Where organic pays off (Dirty Dozen)", body: "Buy organic strawberries, spinach, kale, grapes, peaches, apples, bell peppers. Conventional is OK for avocados, onions, pineapple, corn, papaya (EWG's Clean Fifteen)." },
  { icon: "🐄", t: "Meat labels", body: "“Grass-fed” (best with an AGA or USDA seal); “pasture-raised” for eggs & chicken is better than “free range” or “cage-free”. “Certified Humane” or “Animal Welfare Approved” are real certifications." },
  { icon: "🐟", t: "Fish labels", body: "MSC (blue) for wild-caught, ASC for farmed; Seafood Watch (Monterey Bay Aquarium app) shows what's sustainable. Local: Tuna Harbor Dockside Market." }
];

window.BUYING = [
  { icon: "🇩🇪", t: "German specialties", items: [
    ["Tip Top Meats & European Deli", "Carlsbad", "German butcher & deli: Weißwurst, Leberkäs, Brät, Schäufele, bread, mustard, pickles. With a restaurant (Zwiebelrostbraten!)."],
    ["German Deli (online)", "Shipping", "Huge selection: Spätzle flour, wafers, Sahnesteif, spices, Haribo."],
    ["Cost Plus World Market", "several stores", "Händlmaier mustard, Bahlsen, Hengstenberg pickles, pearl sugar, Lebkuchen in season."],
    ["IKEA Mission Valley", "Mission Valley", "Lingonberries, pearl sugar, crispbread."],
    ["Total Wine / BevMo", "several stores", "German beers, Riesling, kirsch, fruit brandy."]] },
  { icon: "🥩", t: "Butchers & fish", items: [
    ["Iowa Meat Farms", "Mission Gorge", "Premium butcher, game by order, marrow bones."],
    ["Siesel's Meats", "Bay Park", "Traditional butcher, offal and special cuts by order."],
    ["Tuna Harbor Dockside Market", "Downtown, Sat. mornings", "Fishermen sell straight from the boat: rockfish, yellowtail, sea urchin, mackerel."],
    ["Catalina Offshore Products", "Morena", "Sushi-grade fish, whole fish too."]] },
  { icon: "🌮", t: "Mexican & Asian", items: [
    ["Northgate Market", "several stores", "Tortillería, carne asada, chamorro (pork shank!), tripe, chiles, crema, cheap vegetables."],
    ["Vallarta Supermarkets", "several stores", "Fresh tortillas, meat counter, pan dulce."],
    ["Zion Market / H Mart / 99 Ranch", "Kearny Mesa", "Pork hocks, turmeric, horseradish, cheap herbs."]] },
  { icon: "🥕", t: "Farmers markets", items: [
    ["Little Italy Mercato", "Saturday", "Biggest market in the city, great bread, flowers, cheese."],
    ["Hillcrest Farmers Market", "Sunday", "Lots of vegetables and international stalls."],
    ["Vista Farmers Market", "Saturday", "Avocados & fruit straight from North County."],
    ["Ocean Beach Farmers Market", "Wednesday afternoon", "With street food and music."]] },
  { icon: "🛒", t: "Supermarkets: which one for what?", items: [
    ["Trader Joe's", "", "Cheese (Gruyère, Camembert), frozen cherries, nuts, wine – best value for money."],
    ["Sprouts", "", "Organic vegetables, bulk bins (lentils, oats, spices loose = cheap), quark."],
    ["Costco", "", "Meat in bulk, butter, vanilla, olive oil, organic frozen fruit for smoothies."],
    ["Whole Foods", "", "Specialty cheeses, crème fraîche, organic meat, wild fish."],
    ["Food 4 Less / Grocery Outlet", "", "Cheap staples; Grocery Outlet often has organic bargains."]] }
];

window.LABELS = [
  ["USDA Organic", "≥ 95 % organic ingredients, no synthetic pesticides, no GMOs.", "good"],
  ["Non-GMO Project Verified", "Independently verified GMO-free – says nothing about pesticides.", "ok"],
  ["Natural / All Natural", "Almost meaningless, not verified (for meat it only means minimally processed).", "bad"],
  ["Grass-fed (AGA)", "Cattle eat only grass – credible with a seal.", "good"],
  ["Pasture-raised", "Hens get real outdoor space (≈ 10 m² per hen with Certified Humane).", "good"],
  ["Free range", "Access to the outdoors – can be one small door.", "ok"],
  ["Cage-free", "Not in cages, but often in barns.", "ok"],
  ["No hormones added (pork/chicken)", "Hormones are banned for pork and chicken in the US anyway – a marketing trick.", "bad"],
  ["Certified Humane / Animal Welfare Approved", "Strict animal welfare checks.", "good"],
  ["MSC / ASC", "Sustainable wild catch / responsible aquaculture.", "good"],
  ["Sell by / Best by", "Sell by is for the store. Best by is about quality, not an expiry date – smell & look!", "ok"],
  ["Use by", "Take it seriously for meat/fish.", "ok"]
];

window.SAVE = [
  { icon: "🗓️", t: "Meal plan = less waste", body: "With the meal planner you only buy what you need. Plan leftovers: dumplings → Knödelgröstl, Maultaschen → fried with egg, bread → Ofenschlupfer." },
  { icon: "🏷️", t: "Sale days in San Diego", body: "Sprouts: on Wednesdays two weekly ads overlap. Ralphs/Vons: digital coupons in the app. Northgate & Vallarta: cheap meat and vegetables." },
  { icon: "⚖️", t: "Bulk bins & Costco", body: "Buy lentils, oats, flour and spices loose at Sprouts/WinCo – often 50 % cheaper than in jars. Buy meat at Costco, portion and freeze." },
  { icon: "🥩", t: "Cheap cuts of meat", body: "Pork shoulder, shank, beef shank, brisket and chicken thighs are cheap and taste best after long braising." },
  { icon: "🌿", t: "Grow your own herbs", body: "A bunch of parsley costs $2. A plant costs $4 and keeps giving for a year – see Herb garden." },
  { icon: "🧊", t: "Freeze like a pro", body: "Spätzle, Maultaschen, dumplings, broth and goulash freeze perfectly. Broth in ice cube trays = sauce turbo." },
  { icon: "🍞", t: "Leftover bread = gold", body: "Stale bread becomes dumpling bread, breadcrumbs, croutons, Kirschenmichel or Bettelmann." },
  { icon: "🍋", t: "Neighbors & fruit trees", body: "Lemons, oranges, avocados and figs grow in many San Diego gardens. Swap on Nextdoor or at produce swaps." }
];

window.HERBS = [
  { icon: "🌿", t: "Chives", sun: "sun/part shade", water: "regularly", tip: "Comes back every year. The flowers are edible. For potato salad, Flädlesuppe, Bibbeleskäs." },
  { icon: "🌱", t: "Parsley", sun: "part shade", water: "keep moist", tip: "Sow in autumn – in San Diego it grows all winter. Flat-leaf for cooking, curly for garnish." },
  { icon: "🪴", t: "Marjoram & oregano", sun: "full sun", water: "little", tip: "Mediterranean, loves the SD climate. Marjoram is the Germans' sausage and potato herb." },
  { icon: "🌿", t: "Thyme & rosemary", sun: "full sun", water: "very little", tip: "Almost indestructible and drought-tolerant – perfect for San Diego (water is scarce!)." },
  { icon: "🍃", t: "Lovage (Maggi herb)", sun: "part shade", water: "regularly", tip: "Tastes like Maggi! For broths and soups. Seeds online (Botanical Interests, Baker Creek)." },
  { icon: "🌼", t: "Dill", sun: "sun", water: "regularly", tip: "Sow in winter/spring; in the SD summer it bolts quickly. For fish and pickles." },
  { icon: "🥬", t: "Cilantro", sun: "part shade", water: "regularly", tip: "Loves the cool season (Oct–April). Sow again every 3 weeks for a steady supply – for tacos and salsa." },
  { icon: "🌶️", t: "Chiles & jalapeños", sun: "full sun", water: "moderate", tip: "Often perennial in San Diego! Plant in March. One bush is enough for a year of salsa." },
  { icon: "🌿", t: "Basil", sun: "full sun", water: "regularly, in the morning", tip: "Likes warmth, not below 10 °C. Pinch off the flowers and it grows bushier." },
  { icon: "🍋", t: "Lemon tree (Meyer)", sun: "full sun", water: "deep, infrequent", tip: "Works in a pot on the balcony. Lemons almost all year – never buy lemons again!" }
];
window.HERB_BASICS = [
  "Pots with a drainage hole + herb potting soil (e.g. at Walter Andersen Nursery, Point Loma/Poway, or Home Depot).",
  "San Diego is zone 10: many herbs grow all year. The main planting seasons are autumn (Oct–Nov) and spring (Feb–April).",
  "Water in the morning. Keep Mediterranean herbs (rosemary, thyme, oregano) on the dry side.",
  "Harvest regularly = bushier plants. Always cut just above a pair of leaves.",
  "Free help: UC Master Gardeners San Diego (hotline & workshops) and the San Diego Botanic Garden in Encinitas.",
  "Dog in the garden? No slug pellets – use beer traps instead. And careful: onions, chives and garlic are poisonous for dogs."
];

window.SEASON = {
  1: ["Citrus", "Avocados", "Kale", "Mâche", "Broccoli", "Strawberries (early)"],
  2: ["Avocados", "Strawberries", "Oranges", "Spinach", "Artichokes", "Leeks"],
  3: ["Strawberries", "Asparagus", "Peas", "Artichokes", "Avocados", "Kumquats"],
  4: ["Asparagus", "Strawberries", "Avocados", "Green onions", "Rhubarb", "Herbs"],
  5: ["Cherries (Central Valley)", "Strawberries", "Zucchini", "Avocados", "Beans", "Apricots"],
  6: ["Tomatoes", "Zucchini", "Corn", "Peaches", "Blueberries", "Cucumbers"],
  7: ["Tomatoes", "Bell peppers", "Eggplant", "Melons", "Plums", "Figs"],
  8: ["Prune plums (Italian)", "Tomatoes", "Corn", "Figs", "Chiles", "Grapes"],
  9: ["Apples (Julian)", "Prune plums", "Grapes", "Pomegranates", "Squash", "Bell peppers"],
  10: ["Apples (Julian)", "Squash", "Pears", "Pomegranates", "Persimmons", "Mushrooms"],
  11: ["Apples", "Persimmons", "Cabbage", "Beets", "Citrus", "Mâche"],
  12: ["Citrus", "Cabbage & sauerkraut", "Brussels sprouts", "Persimmons", "Avocados", "Kale"]
};

window.HELP = [
  ["How do I switch to cups/ounces?", "Tap “g/°C ↔ cups/°F” at the top right. Temperatures and cm in the steps switch too."],
  ["How does cook mode work?", "In a recipe tap “👨‍🍳 Cook mode”: big text, the screen stays on, steps are read aloud. Voice commands are German: „weiter“ (next), „zurück“ (back), „nochmal“ (again) (Chrome/Safari with microphone). Start a timer with ⏱️ right in the step."],
  ["How do I record my dog?", "Tap Chef Wulf at the bottom right → “🎙️ Record bark”. Up to 4 seconds, saved only on this device. After that Wulf barks with your dog's voice."],
  ["How do I invite friends?", "“👥 Friends” tab → create a kitchen → share the invite link (WhatsApp, SMS, QR code). Friends see what you've cooked, your stars and comments, and you can cook together live."],
  ["Who can see my kitchen?", "Anyone who knows the kitchen code. The data runs through a public server (MQTT) with no account. Don't share anything private and only give the code to friends."],
  ["Where is my stuff saved?", "On your device (browser storage). With “💾 Backup” in the log you can save everything as a file and load it on another device."],
  ["How do I download recipes?", "In a recipe: 🖨️ Print/PDF, 📄 text file or 📅 calendar. Under “📚 Downloads” there's the whole cookbook as a printable file and your shopping list."],
  ["Where do the stars come from?", "The yellow stars are the CookMaster rating (popularity & classic status, our estimate). Your own stars and your friends' are shown below."],
  ["The voice sounds strange?", "The reading voice comes from your device. In the “🔊 Sound” menu you can pick another voice. On iPhone: Settings → Accessibility → Spoken Content → Voices → English."],
  ["Is this healthy?", "Hearty classics are a treat. In “🌱 Organic & healthy” you'll find tips to make them lighter."]
];
