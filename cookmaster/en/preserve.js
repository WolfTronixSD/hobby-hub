// English texts for preserve.js (loaded only in English mode, after en/guides.js).
window.PRESERVE = [
  { icon: "🫙", t: "Canning (water bath)", items: [
    "Only for acidic foods: jam, fruit, applesauce, pickles, tomatoes with added acid (2 tbsp lemon juice per quart jar).",
    "Rinse jars with new lids (Ball/Kerr mason jars at Target, Walmart, Ace) with hot water, fill to about 1 cm below the rim, wipe the rim clean.",
    "Cover the jars completely with boiling water and boil for the USDA time (e.g. jam 10 min, applesauce 20 min). In San Diego at sea level the basic times apply; in Julian (≈ 1300 m) about 10 min longer.",
    "Check after 24 hours: the lid must not “click” any more when you press it. Otherwise put it in the fridge and eat it soon."] },
  { icon: "⚠️", t: "Safety: pressure canning", items: [
    "Vegetables, meat, beans, broth and soups are low in acid – they must NOT be canned in a water bath or the oven (risk of botulism!).",
    "For those you need a pressure canner (e.g. Presto or All American) and tested recipes.",
    "Reliable sources: National Center for Home Food Preservation (nchfp.uga.edu) and the USDA Complete Guide to Home Canning.",
    "Grandma's “turn the jar upside down” method for jam is considered unsafe today – use a water bath instead."] },
  { icon: "🥬", t: "Fermenting (sauerkraut & co.)", items: [
    "Sauerkraut: 1 kg finely shredded white cabbage + 20 g salt (2 %), knead until juice comes out, press firmly into the jar – the cabbage must stay under the brine.",
    "Weigh it down, cover loosely, and let it ferment at room temperature for 2–4 weeks. San Diego is warm: use the coolest spot in the house, and it goes faster too.",
    "White kahm yeast film on top: skim it off. Colorful, fluffy mold or a rotten smell: throw it away.",
    "Then store it in the fridge – eaten raw it's full of probiotics."] },
  { icon: "🧊", t: "Freezing like a pro", items: [
    "Pre-freeze spaetzle, Maultaschen and dumplings separately on a tray, then bag them – that way they don't stick together.",
    "Freeze broth and sauces in ice cube trays or flat in a zip bag (thaws quickly).",
    "Chopped herbs with oil in ice cube trays = flavor cubes for sauces.",
    "Label with the date! Cooked food keeps well for about 3 months, raw meat 6–12 months. Thaw in the fridge, not on the counter."] },
  { icon: "☀️", t: "Drying & dehydrating", items: [
    "Dry herbs (marjoram, thyme, oregano, rosemary) in bundles upside down in a shady, airy spot – the dry San Diego air helps.",
    "Dry apples, plums or tomatoes in the oven at 60 °C with the door slightly open, or in a dehydrator.",
    "Dice stale rolls and dry them = bread for dumplings; finely grated = breadcrumbs.",
    "Store airtight and dark."] },
  { icon: "🥒", t: "Pickling in vinegar", items: [
    "German-style pickles: vinegar, water, sugar, salt, mustard seed, dill, onion – processed in a water bath.",
    "Quick fridge pickles (red onions, radishes, jalapeños): pour hot vinegar brine over them, ready after 1 hour, keeps 3–4 weeks in the fridge – perfect for tacos and sausage salad.",
    "Always use vinegar with at least 5 % acidity and don't dilute the recipe amounts."] },
  { icon: "🍞", t: "Leftovers & everyday storage", items: [
    "Put cooked food in the fridge within 2 hours (1 hour on hot days) and eat it within 3–4 days.",
    "Store potatoes and onions separately, dark and cool; keep apples away from other fruit (they make it ripen faster).",
    "Bread in linen or a bread box, not in the fridge – better to freeze it in slices.",
    "“Best by” is not an expiration date: look, smell, taste. Take “use by” seriously for meat and fish."] }
];
if (window.HELP && !window.HELP.some((h) => /preserve food/.test(h[0]))) window.HELP.splice(6, 0, ["How do I preserve food?", "Menu “✨ More” → “🫙 Preserving”: canning, fermenting, freezing, drying and pickling, with USDA safety rules."]);
