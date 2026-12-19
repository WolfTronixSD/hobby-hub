// English texts for einkauf.js (shopping help; loaded only in English mode). Only the labels change, the matching rules stay.
(function () {
  const AT = { drinks: "Drinks", home: "You probably have this at home", produce: "Fruit & vegetables", dairy: "Milk, cheese & eggs", pantry: "Pantry: cans, rice, pasta, oil", frozen: "Frozen", bakery: "Bread, rolls & tortillas", spices: "Spices & baking", meat: "Meat, sausage & fish" };
  (window.AISLES || []).forEach((a) => { if (AT[a.k]) a.t = AT[a.k]; });
  if (window.AISLE_OTHER) window.AISLE_OTHER.t = "Other";
  const W = {
    sd: {
      produce: "Farmers markets (Vista Sat, Little Italy Sat), Sprouts, Northgate",
      meat: "Tip Top Meats Carlsbad for sausage & German food · Northgate counter · Costco",
      dairy: "Trader Joe's (skyr instead of quark), Sprouts, Costco",
      bakery: "Tip Top Meats (bread, pretzels) · Northgate tortilleria",
      spices: "Northgate/Vallarta (chiles & spices in bulk, cheap) · World Market",
      pantry: "Costco, Trader Joe's, World Market (mustard, pickles)",
      drinks: "Total Wine / BevMo (German beer & wine)",
      frozen: "Trader Joe's, Costco",
      other: "Target or Amazon"
    },
    tempe: {
      produce: "Singh Meadows Farmers Market (Fri+Sat) · Sprouts · Food City (cheap chiles, limes)",
      meat: "German Sausage Co. (Phoenix, Indian School Rd) for bratwurst, weisswurst, Leberkäs · Fry's · Costco",
      dairy: "Trader Joe's, Sprouts, Fry's · quark: skyr or ricotta",
      bakery: "German Sausage Co. (bread & rolls) · Food City (bolillos, fresh tortillas)",
      spices: "Food City & Lee Lee (chiles and spices in bags) · World Market",
      pantry: "Costco, ALDI, Lee Lee International (Chandler)",
      drinks: "Total Wine (German beer) · Fry's",
      frozen: "Trader Joe's, ALDI",
      other: "Target, IKEA Tempe (lingonberries, crispbread)"
    },
    sinz: {
      produce: "Weekly market at the town hall (Friday) · Zoller farm shop",
      meat: "Weekly market (Friday) · EDEKA Scheck-in (Winterhalter sausage)",
      dairy: "EDEKA Scheck-in · Leiberstung village shop",
      bakery: "Local bakers · Leiberstung village shop",
      spices: "EDEKA Scheck-in",
      pantry: "EDEKA Scheck-in · Leiberstung village shop",
      drinks: "Winemakers in Ebenung (Kopp, Liebich) · EDEKA",
      frozen: "EDEKA Scheck-in",
      other: "EDEKA Scheck-in"
    }
  };
  const C = window.SHOP_CITIES || {};
  Object.keys(W).forEach((c) => { if (C[c] && C[c].where) Object.assign(C[c].where, W[c]); });
})();
window.TEMPE_SHOP = [
  { icon: "🇩🇪", t: "German food", items: [
    ["German Sausage Co.", "Phoenix, 4900 E Indian School Rd (about 20 min from Tempe)", "German butcher & deli: bratwurst, weisswurst, Nürnberger, Leberkäs, Landjäger, blood sausage, plus bread, rolls, mustard, pickles, Ritter Sport and baking mixes. Tue–Fri 8:30 am–5 pm, Sat 8:30 am–4 pm, closed Sun+Mon.", "German Sausage Co 4900 E Indian School Rd Phoenix"],
    ["IKEA Tempe", "Tempe, off the I-10", "Lingonberries, crispbread, pearl sugar, mustard and pickles – Swedish things that Germans like too.", "IKEA Tempe AZ"],
    ["Cost Plus World Market", "several stores in the East Valley", "Bahlsen, Haribo, Händlmaier mustard, Hengstenberg pickles, and Lebkuchen and stollen at Christmas time.", "World Market Tempe AZ"]
  ]},
  { icon: "🧺", t: "Farmers markets", items: [
    ["Singh Meadows Farmers Market", "Tempe, 1490 E Weber Dr (by Rio Salado)", "Small market on an old golf meadow, year-round Friday and Saturday mornings, with a café. Local vegetables, eggs, bread, honey.", "Singh Meadows 1490 E Weber Dr Tempe"],
    ["Gilbert Farmers Market", "Gilbert, downtown by the water tower", "Saturday mornings, one of the biggest markets in the East Valley: fruit, vegetables, meat, baked goods.", "Gilbert Farmers Market"],
    ["Mesa Farmers Markets", "Mesa", "Several markets in Mesa, e.g. in Eastmark – dates on mesaaz.gov.", "Mesa farmers market AZ"]
  ]},
  { icon: "🌮", t: "Mexican & international", items: [
    ["Food City", "several stores in Tempe & Mesa", "Mexican supermarket: fresh tortillas, bolillos, chiles, tomatillos, meat counter with carne asada, cheap fruit and vegetables.", "Food City Tempe AZ"],
    ["Lee Lee International Supermarket", "Chandler, Dobson Rd", "Huge international market: Asian, Latin American, Eastern European, even a German corner. Spices and rice are very cheap.", "Lee Lee International Supermarket Chandler"],
    ["H Mart", "Mesa", "Big Korean market – great for cabbage (make your own sauerkraut!), radish and thinly sliced meat.", "H Mart Mesa AZ"]
  ]},
  { icon: "🛒", t: "Supermarkets", items: [
    ["Sprouts Farmers Market", "several in Tempe", "Sprouts comes from Phoenix! Good fruit & vegetables, organic, nuts and flour from bulk bins. Fresh-roasted Hatch chiles in August/September.", "Sprouts Tempe AZ"],
    ["Trader Joe's", "Tempe", "Skyr, pretzels, good butter, frozen vegetables, cheap nuts and wine.", "Trader Joe's Tempe AZ"],
    ["Fry's Food", "everywhere", "The big Arizona supermarket (Kroger) – app with coupons, fuel points.", "Fry's Food Tempe AZ"],
    ["ALDI", "Tempe", "German roots! German weeks at Christmas time with Lebkuchen, stollen, red cabbage, spaetzle.", "ALDI Tempe AZ"],
    ["Costco", "Tempe", "Big packs: butter, cheese, meat, nuts. Good for parties and the freezer.", "Costco Tempe AZ"]
  ]}
];
window.TEMPE_TIPS = [
  ["☀️", "Heat!", "From May to September it gets over 40 °C (104 °F): put a cooler in the car, buy meat and milk last, and go to the market early in the morning."],
  ["🌶️", "Chile season", "In August and September Sprouts and many markets roast Hatch chiles fresh outside the door. Buy them by the sack and freeze them!"],
  ["🌵", "Typical Arizona", "Prickly pear syrup, Medjool dates from Yuma, pecans from Green Valley, mesquite flour and tepary beans – see the Arizona recipes."],
  ["💰", "Saving money", "Fry's app for digital coupons, Food City for cheap vegetables, ALDI for basics, and the German weeks at ALDI before Christmas."],
  ["🍺", "Beer & wine", "In Arizona you can buy beer and wine at the supermarket too. Try Arizona wine from Willcox and the Verde Valley!"]
];
