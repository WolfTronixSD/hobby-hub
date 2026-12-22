// English mode: translates page text (menus, buttons, headings), recipe names and ingredients into English.
// Works like dialect.js: watches the page and swaps whole text pieces. Text without a translation stays German.
// Add a phrase: put the exact German text (as shown on the page, trimmed) into T.
(function () {
  const KEY = "cm.lang";
  let on = localStorage.getItem(KEY) === "en";

  const REG = { "Badisch": "Baden", "Schwäbisch": "Swabian", "Bayrisch": "Bavarian", "Mexikanisch": "Mexican", "Spanisch": "Spanish", "Französisch": "French", "Smoothies": "Smoothies", "Für den Hund": "For the dog", "Halberstung": "Halberstung", "Helgas Leckereien": "Helga's treats", "Backen": "Baking", "Süße Leckerli": "Sweet treats", "Arizona": "Arizona" };
  const UNIT = { TL: "tsp", EL: "Tbsp", Prise: "pinch", Bund: "bunch", Zehe: "clove", Blatt: "sheet", Zweig: "sprig", Scheibe: "slice", Pck: "pkg", Rolle: "roll", Flasche: "bottle", "Messlöffel": "scoop", Portion: "portion", Dose: "can", Tasse: "cup", Becher: "tub", Beutel: "packet", Glas: "jar" };

  const T = {
    // header, tabs, Wulf
    "Chef Wulf kocht · San Diego 🌴": "Chef Wulf cooks · San Diego 🌴",
    "Rezepte": "Recipes", "Logbuch": "Log", "Freunde": "Friends", "Kochschule": "Cooking school", "Mehr": "More",
    "Maßeinheiten umstellen": "Switch units", "App oder Rezept teilen": "Share the app or recipe", "Musik": "Music", "Sound & Stimme": "Sound & voice",
    "Chef Wulf – antippen!": "Chef Wulf – tap me!",
    "Wuff Wuff! Ich bin Chef Wulf 🐺 Tipp mich an für Witze, Sound & um deinen eigenen Hund aufzunehmen!": "Woof woof! I'm Chef Wulf 🐺 Tap me for jokes, sounds, or to record your own dog!",
    "🔊 Sound": "🔊 Sound", "🎙️ Mein Hund": "🎙️ My dog",
    "Was macht ein Hund in der Küche? Er wartet, bis was runterfällt. 🦴": "What does a dog do in the kitchen? Waits for something to fall. 🦴",
    "Chef Wulf heizt den Ofen vor…": "Chef Wulf is preheating the oven…",
    // home
    "Badisch, Schwäbisch, Bayrisch und mehr – mit Chef Wulf 🐺. Rezepte mit Cups & Gramm, US-Ersatz aus San Diego, Vorlesen, Musik und Wuff!": "Baden, Swabian, Bavarian and more – with Chef Wulf 🐺. Recipes in cups & grams, US substitutes from San Diego, read-aloud, music and woof!",
    "Wuff!": "Woof!",
    "🎬 Neu hier? Chef Wulfs Vorführung uff Badisch": "🎬 New here? Chef Wulf's tour (in Baden dialect)",
    "Grüß Gott & Howdy! Was kochen wir heute? 🦴": "Grüß Gott & howdy! What are we cooking today? 🦴",
    "🌍 Wetter & Uhrzeit": "🌍 Weather & time", "lädt …": "loading …",
    "Jetzt: ein Viertele 🍷": "Now: a glass of wine 🍷", "Jetzt: alle schlafen 😴": "Now: everyone's asleep 😴",
    "Wetter gerade nicht erreichbar – Uhrzeiten stimmen trotzdem. 🐾": "Weather unavailable right now – the times are still right. 🐾",
    "🕘 Kartung & Halberstung sind San Diego": "🕘 Kartung & Halberstung are", "voraus. Wetter:": "ahead of San Diego. Weather:", "voraus.": "ahead of San Diego.", "Tempe ist": "Tempe is", "1 Stunde": "1 hour", "Wetter:": "Weather:", "Tempe hat gerade": "Tempe currently has", "dieselbe Uhrzeit": "the same time as San Diego",
    "🌟 Rezept des Tages": "🌟 Recipe of the day", "Los geht's 👨‍🍳": "Let's go 👨‍🍳",
    "Wochenplan & Einkaufshilfe": "Meal plan & shopping helper", "Einkaufen in Tempe": "Shopping in Tempe", "Rezept-Roulette": "Recipe roulette",
    "Weihnachtsküche": "Christmas kitchen", "Rezept-Swipe": "Recipe swipe", "Küchen-Rechner": "Kitchen calculator", "🎄 Glockenspiel „O Tannenbaum“": "🎄 Glockenspiel “O Christmas Tree”",
    "Kühlschrank-Check": "Fridge check", "Spartipps": "Money-saving tips", "Saisonkalender": "Seasonal calendar", "Koch-Musik": "Cooking music",
    "Alles Weitere …": "Everything else …", "Alle Rezepte": "All recipes", "Alle": "All",
    "Jede Zeit": "Any time", "≤ 1 Std": "≤ 1 h", "⚡ ≤ 30 Min": "⚡ ≤ 30 min", "⚡ ≤ 45 Min": "⚡ ≤ 45 min",
    "🟢 leicht": "🟢 easy", "🟡 mittel": "🟡 medium", "🔴 Profi": "🔴 pro",
    "❤️ Favoriten": "❤️ Favorites", "🆕 noch nie gekocht": "🆕 never cooked", "🆕 Noch nie gekocht": "🆕 Never cooked", "🥕 ohne Fleisch": "🥕 meatless",
    "von Helga": "by Helga", "👤 von Familie": "👤 by family", "✓ gekocht": "✓ cooked",
    "Spätzle, Haxe, Tacos, Smoothie…": "Spätzle, pork knuckle, tacos, smoothie…",
    "Halberstung – das Fröschedorf": "Halberstung – the frog village", "🐸 Halberstung – das Fröschedorf": "🐸 Halberstung – the frog village",
    // recipe page
    "Deine Bewertung:": "Your rating:", "👨‍🍳 Kochmodus": "👨‍🍳 Cook mode", "🔊 Vorlesen": "🔊 Read aloud", "✅ Hab's gekocht!": "✅ I cooked it!",
    "🤍 Favorit": "🤍 Favorite", "❤️ Favorit": "❤️ Favorite", "📤 Teilen": "📤 Share", "⬇️ Download": "⬇️ Download", "🗓️ In Wochenplan": "🗓️ Add to meal plan",
    "🗳️ Vorschlagen": "🗳️ Suggest", "📸 Koch-Duell": "📸 Cook-off", "✏️ Bearbeiten": "✏️ Edit", "💾 In mein Kochbuch": "💾 Save to my cookbook",
    "🧺 Zutaten": "🧺 Ingredients", "🛒 Auf die Einkaufsliste": "🛒 Add to shopping list", "🇺🇸 San-Diego-Tipp:": "🇺🇸 San Diego tip:",
    "🍻 Dazu passt:": "🍻 Goes well with:", "🍷 Winzer in Sinzheim →": "🍷 Wineries in Sinzheim →", "📝 Schritt für Schritt": "📝 Step by step",
    "🔊 vorlesen": "🔊 read", "✓ erledigt": "✓ done", "📖 Mein Logbuch & Freunde": "📖 My log & friends",
    "Noch nicht gekocht. Drück „✅ Hab's gekocht!“ wenn du fertig bist – mit Foto, Sternen und Notizen.": "Not cooked yet. Tap “✅ I cooked it!” when you're done – with photo, stars and notes.",
    "👥 Lade Freunde ein": "👥 Invite friends", ", dann könnt ihr hier kommentieren und live zusammen kochen.": " to comment here and cook together live.",
    "Timer starten": "Start timer", "n. B.": "to taste", "📜 Geschichte": "📜 History",
    "Rezept nicht gefunden.": "Recipe not found.",
    // cook mode & log dialog
    "⬅️ Zurück": "⬅️ Back", "Weiter ➡️": "Next ➡️", "🔊 Nochmal": "🔊 Again", "🎉 Fertig!": "🎉 Done!", "📸 Foto": "📸 Photo",
    "Wuff! Wie war's? Erzähl's mir!": "Woof! How was it? Tell me!", "Datum": "Date", "Sterne": "Stars",
    "Notizen (was hast du geändert? wie war's?)": "Notes (what did you change? how was it?)", "Speichern 🐾": "Save 🐾",
    "Mit meiner Küche (Freunde) teilen": "Share with my kitchen (friends)", "Warte auf Mitköche… Lade sie im Chat ein!": "Waiting for fellow cooks… Invite them in the chat!",
    // shopping list from picked recipes, cook mode (v1.14.0)
    "🧺 Rezepte für die Einkaufsliste": "🧺 Recipes for the shopping list",
    "Such dir Rezepte aus und stell die Portionen ein – ich zähle alle Zutaten zusammen.": "Pick your recipes and set the servings – I'll add up all the ingredients.",
    "Rezept suchen, z. B. Spätzle": "Search recipes, e.g. Spätzle", "Nix gefunden 🐾": "Nothing found 🐾", "Entfernen": "Remove",
    "Kleinere Schrift": "Smaller text", "Größere Schrift": "Bigger text", "Eigener Timer": "Custom timer", "⏱️ Eigener Timer:": "⏱️ Custom timer:", "Zutaten": "Ingredients",
    "💡 Bildschirm bleibt an": "💡 Screen stays on", "💡 Tipp: Stell die automatische Sperre aus, dann bleibt der Bildschirm an": "💡 Tip: turn off auto-lock so the screen stays on",
    "Antippen, was schon bereitsteht.": "Tap what you've already got ready.",
    "Getränke": "Drinks", "Hast du bestimmt daheim": "You probably have this at home", "Obst & Gemüse": "Fruit & vegetables", "Milch, Käse & Eier": "Milk, cheese & eggs",
    "Vorrat: Dosen, Reis, Nudeln, Öl": "Pantry: cans, rice, pasta, oil", "Tiefkühl": "Frozen", "Brot, Brötchen & Tortillas": "Bread, rolls & tortillas",
    "Gewürze & Backzutaten": "Spices & baking", "Fleisch, Wurst & Fisch": "Meat, sausage & fish", "Sonstiges": "Other",
    "Ins Logbuch eingetragen! 🎉": "Added to your log! 🎉", "Foto ging nicht": "Photo didn't work", "Schließen": "Close",
    "Sprachsteuerung geht in diesem Browser nicht (Chrome/Safari probieren)": "Voice control doesn't work in this browser (try Chrome/Safari)",
    "🎙️ Sag „weiter“, „zurück“, „nochmal“, „Wuff“ oder „Quak“": "🎙️ Voice commands are in German: say „weiter“ (next), „zurück“ (back), „nochmal“ (again)",
    // share
    "📤 CookingMaster teilen": "📤 Share CookingMaster", "Schick Chef Wulf an Familie und Freunde – einfach Link antippen, nichts installieren.": "Send Chef Wulf to family and friends – they just tap the link, nothing to install.",
    "Genau diese Seite teilen": "Share this exact page", "📤 Teilen…": "📤 Share…", "✉️ E-Mail": "✉️ Email", "📋 Kopieren": "📋 Copy", "📋 Link": "📋 Link", "E-Mail": "Email",
    "Link kopiert 🐾": "Link copied 🐾", "Link markiert – jetzt kopieren": "Link selected – now copy it", "Kopiert 🐾": "Copied 🐾",
    "📱 QR-Code zum Scannen": "📱 QR code to scan", "QR-Code konnte nicht laden": "QR code couldn't load",
    "📨 Freunde einladen": "📨 Invite friends", "Teilen geht hier nicht – kopier den Link": "Sharing doesn't work here – copy the link",
    // regions
"🍖 Hauptgerichte": "🍖 Main dishes", "🌱 Helgas Spargel-Spezial": "🌱 Helga's asparagus special", "🥔 Beilagen": "🥔 Sides",
    "🥦 Gemüse": "🥦 Vegetables", "🥗 Salate & Vesper": "🥗 Salads & cold suppers", "🥣 Soßen": "🥣 Sauces", "🍮 Süßes": "🍮 Sweets", "🫙 Grundrezepte": "🫙 Basics",
    "➕ Helga-Rezept eintragen": "➕ Add a Helga recipe", "📖 Helgas Lexikon": "📖 Helga's glossary", "📖 Helgas Lexikon – für San Diego übersetzt": "📖 Helga's glossary – translated for San Diego",
    "🥨 Noch mehr Gebackenes aus den anderen Küchen": "🥨 More baking from the other kitchens", "🍰 Noch mehr Süßes aus den anderen Küchen": "🍰 More sweets from the other kitchens",
    "Helgas Familienrezepte – aus ihrem handgeschriebenen Kochbuch, mit allen Tricks und Geheimzutaten. 37 Rezepte aus ihrem Kochbuch, in ihren eigenen Worten. Fehlt eins? Einfach dazuschreiben!": "Helga's family recipes – from her handwritten cookbook, with all her tricks and secret ingredients, in her own (German) words. Missing one? Just add it!",
    "🍽️ Was man in Halberstung isst": "🍽️ What people eat in Halberstung", "🛒 Einkaufen in Sinzheim": "🛒 Shopping in Sinzheim", "🐸 Zum Sinzheim-Einkaufsführer": "🐸 Sinzheim shopping guide",
    "🌴 Von San Diego nach Halberstung": "🌴 From San Diego to Halberstung", "Das Fröschedorf": "The frog village", "Wo liegt's?": "Where is it?", "Wie groß?": "How big?",
    "Sehenswert": "Worth seeing", "Vereine": "Clubs", "Feste": "Festivals", "🐸 Quak!": "🐸 Ribbit!", "🔔 Kapellenglocke": "🔔 Chapel bell", "🌐 Halberstung auf sinzheim.de": "🌐 Halberstung on sinzheim.de",
    "Ortsteil von Sinzheim bei Baden-Baden. Badische Küche, Musik, Maifest und ganz viele Frösche. Quak!": "A village in Sinzheim near Baden-Baden. Baden food, music, a May festival and lots of frogs. Ribbit!",
    // more
    "✨ Mehr": "✨ More", "Alles, was Chef Wulf sonst noch kann – nach Themen sortiert.": "Everything else Chef Wulf can do – sorted by topic.",
    "🍳 Kochen": "🍳 Cooking", "Eigenes Rezept": "Your own recipe", "Mystery-Korb": "Mystery basket", "Party-Planer": "Party planner", "Hundeleckerli": "Dog treats",
    "Helgas Leckereien": "Helga's treats", "Arizona": "Arizona", "Smoothies": "Smoothies",
    "🛒 Einkaufen & Sparen": "🛒 Shopping & saving", "Einkaufen San Diego": "Shopping San Diego", "Einkaufen Tempe": "Shopping Tempe", "Einkaufen Sinzheim": "Shopping Sinzheim",
    "Familien-Orte": "Family places", "Kräutergarten": "Herb garden", "Haltbar machen": "Preserving", "Bio & Gesund": "Organic & healthy",
    "🐸 Familie & Heimat": "🐸 Family & home", "Halberstung": "Halberstung", "Fotoalbum": "Photo album", "Familien-Quiz": "Family quiz", "Links & Videos": "Links & videos", "Vorführung": "Tour",
    "🎶 Spaß & Wissen": "🎶 Fun & knowledge", "Regionen-Quiz": "Region quiz", "Geschichte": "History", "Food-News": "Food news", "Downloads & PDF": "Downloads & PDF",
    "❓ Hilfe": "❓ Help", "Hilfe": "Help", "App teilen": "Share the app", "Feedback & Neues": "Feedback & what's new", "Zurück zum Hobby Hub": "Back to Hobby Hub",
    // plan / shopping
    "🗓️ Wochenplan & Einkaufshilfe": "🗓️ Meal plan & shopping helper",
    "Plane die Woche, ich baue die Einkaufsliste – sortiert nach Gängen im Laden, mit Tipp, wo du's kriegst. 🍺": "Plan the week and I'll build the shopping list – sorted by store aisle, with tips on where to get things. 🍺",
    "Diese Woche": "This week", "🎲 Wulf plant für mich": "🎲 Wulf plans for me", "– Rezept wählen –": "– pick a recipe –",
    "Mo": "Mon", "Di": "Tue", "Mi": "Wed", "Do": "Thu", "Fr": "Fri", "Sa": "Sat", "So": "Sun",
    "🛒 Einkaufsliste": "🛒 Shopping list", "🧹 Leeren": "🧹 Clear", "📍 Ich kaufe ein in:": "📍 I shop in:",
    "Leer. Plane Rezepte oder tippe im Rezept auf „🛒 Auf die Einkaufsliste“.": "Empty. Plan some recipes or tap “🛒 Add to shopping list” on a recipe.",
    "💡 Mehr Läden, Märkte und Tipps:": "💡 More stores, markets and tips:", "Einkaufsführer 🇺🇸 San Diego": "Shopping guide 🇺🇸 San Diego",
    "Herunterladen": "Download", "Drucken": "Print", "Teilen": "Share", "Eigenes hinzufügen, z. B. Kaffee": "Add your own, e.g. coffee",
    "🛒 Meine Einkaufsliste": "🛒 My shopping list", "🌵 Arizona-Rezepte": "🌵 Arizona recipes", "Karte öffnen ↗": "Open map ↗",
    "🛒 San-Diego-Einkaufsführer": "🛒 San Diego shopping guide", "🌵 Einkaufen in Tempe, AZ": "🌵 Shopping in Tempe, AZ", "👨‍👩‍👧 Familien-Orte": "👨‍👩‍👧 Family places",
    "👨‍👩‍👧 Tipps von Familie & Freunden": "👨‍👩‍👧 Tips from family & friends", "➕ Eigenen Ort eintragen": "➕ Add your own place",
    "🇩🇪 Deutsche Spezialitäten": "🇩🇪 German specialties", "🥩 Metzger & Fisch": "🥩 Butchers & fish", "🌮 Mexikanisch & Asiatisch": "🌮 Mexican & Asian",
    "🛒 Supermärkte: wofür welcher?": "🛒 Supermarkets: which one for what?", "🏷️ Label-Check: was steht drauf, was steckt drin?": "🏷️ Label check: what it says vs. what's inside",
    "🥩 Fleisch-Übersetzer Deutsch → US-Theke": "🥩 Meat translator German → US counter", "🇩🇪 Deutsches": "🇩🇪 German food", "🧺 Farmers Markets": "🧺 Farmers markets",
    "🌮 Mexikanisch & International": "🌮 Mexican & international", "🛒 Supermärkte": "🛒 Supermarkets", "💡 Tipps für Tempe": "💡 Tips for Tempe", "🛒 Supermarkt": "🛒 Supermarket",
    "🧺 Markt & Hofladen": "🧺 Market & farm shop", "🍷 Winzer in Sinzheim": "🍷 Wineries in Sinzheim", "👍 gut": "👍 good", "🤔 okay": "🤔 okay", "👎 Trick": "👎 trick",
    // log
    "📖 Mein Kochbuch-Log": "📖 My cooking log", "🏅 Abzeichen": "🏅 Badges", "📊 Fortschritt": "📊 Progress", "🍽️ Was ich gekocht habe": "🍽️ What I've cooked",
    "💾 Backup": "💾 Backup", "📂 Laden": "📂 Load", "⬇️ Als Text": "⬇️ As text", "Noch leer! Koch was und drück „✅ Hab's gekocht!“": "Still empty! Cook something and tap “✅ I cooked it!”",
    "Erstes Gericht": "First dish", "1 Rezept gekocht": "Cooked 1 recipe", "Am Herd": "At the stove", "5 Mal gekocht": "Cooked 5 times", "Küchenchef": "Head chef", "20 Mal gekocht": "Cooked 20 times",
    "Badener": "Badener", "5 badische Rezepte": "5 Baden recipes", "Spätzle-Profi": "Spätzle pro", "5 schwäbische Rezepte": "5 Swabian recipes", "Wiesn-Wolf": "Oktoberfest wolf", "5 bayrische Rezepte": "5 Bavarian recipes",
    "Südstaatler": "Southerner", "Badisch + Schwäbisch + Bayrisch": "Baden + Swabian + Bavarian", "Weltenbummler": "Globetrotter", "Mexikanisch, Spanisch & Französisch": "Mexican, Spanish & French",
    "Mixer-Meister": "Blender master", "3 Smoothies": "3 smoothies", "Bester Freund": "Best friend", "Hundeleckerli gebacken": "Baked dog treats", "Mutprobe": "Dare", "Ein Profi-Rezept (🔴)": "A pro recipe (🔴)",
    "Food-Fotograf": "Food photographer", "3 Fotos im Logbuch": "3 photos in the log", "Innereien-Held": "Offal hero", "Nierle, Leber, Kutteln oder Ochsenmaul": "Kidneys, liver, tripe or ox muzzle", "Alle 75 deutschen Rezepte": "All 75 German recipes",
    // friends
    "👥 Meine Küche": "👥 My kitchen", "Erstelle eine Küche, lade Freunde & Familie ein und seht, wer was gekocht hat – mit Fotos, Sternen, Kommentaren, Wochenplan-Wünschen und Live-Zusammenkochen.": "Create a kitchen, invite friends & family and see who cooked what – with photos, stars, comments, meal-plan wishes and live cooking together.",
    "🆕 Neue Küche": "🆕 New kitchen", "Küche erstellen": "Create kitchen", "🔑 Code bekommen?": "🔑 Got a code?", "Beitreten": "Join", "Dein Name": "Your name",
    "Kein Konto nötig. Alles läuft über einen öffentlichen Server – jeder mit dem Code kann mitlesen, also nur an Freunde geben.": "No account needed. Everything runs on a public server – anyone with the code can read along, so only share it with friends.",
    "Freunde-Küche": "friends' kitchen", "Tipp: In einer": "Tip: in a", "sieht die ganze Familie eure Orte.": "the whole family sees your places.",
    // new recipe form
    "➕ Eigenes Rezept": "➕ Your own recipe", "Für Helgas Leckereien – tipp ihr Rezept ab oder fotografier die Seite.": "For Helga's treats – type up her recipe or take a photo of the page.",
    "Name *": "Name *", "Kategorie": "Category", "👵 Helgas Leckereien": "👵 Helga's treats", "Bild-Stil (falls kein Foto)": "Picture style (if no photo)",
    "🍖 Braten": "🍖 Roast", "🍲 Suppe": "🍲 Soup", "🥘 Eintopf/Soße": "🥘 Stew/sauce", "🍝 Spätzle/Nudeln": "🍝 Spätzle/noodles", "🥟 Knödel/Maultaschen": "🥟 Dumplings", "🌭 Wurst": "🌭 Sausage",
    "🍰 Torte/Kuchen": "🍰 Cake", "🥧 Blechkuchen/Flammkuchen": "🥧 Sheet cake/tarte flambée", "🥨 Brot/Brezel": "🥨 Bread/pretzel", "🥗 Salat": "🥗 Salad", "🐟 Fisch": "🐟 Fish", "🥞 Pfannkuchen": "🥞 Pancakes",
    "🥔 Kartoffeln": "🥔 Potatoes", "🌮 Taco": "🌮 Taco", "🍚 Reis": "🍚 Rice", "🧀 Auflauf": "🧀 Casserole", "🥤 Getränk": "🥤 Drink", "🍪 Plätzchen": "🍪 Cookies",
    "Englischer Name (optional)": "English name (optional)", "Kurzbeschreibung": "Short description", "Portionen": "Servings", "Zeit (Min.)": "Time (min)", "Schwierigkeit": "Difficulty",
    "🧺 Zutaten – eine pro Zeile (z. B. „500 g Mehl“, „2 Eier“, „1 cup Zucker“)": "🧺 Ingredients – one per line (e.g. “500 g flour”, “2 eggs”, “1 cup sugar”)",
    "📝 Schritte – eine pro Zeile": "📝 Steps – one per line", "💡 Geheimtipp / Geschichte": "💡 Secret tip / story", "📸 Foto vom Gericht": "📸 Photo of the dish",
    "Mit meiner Küche teilen (sobald du in einer Küche bist)": "Share with my kitchen (once you're in one)", "💾 Speichern": "💾 Save", "Abbrechen": "Cancel",
    "z. B. Helgas Apfelkuchen": "e.g. Helga's apple cake", "Warum ist es so lecker? Wann gab's das?": "Why is it so good? When did you have it?", "z. B. Helga nimmt immer einen Schuss Rum!": "e.g. Helga always adds a splash of rum!",
    "500 g Mehl\n3 Eier\n1 Prise Salz\n2 EL Butter": "500 g flour\n3 eggs\n1 pinch salt\n2 Tbsp butter", "Ofen auf 180 °C vorheizen.\nButter und Zucker schaumig rühren.\n…": "Preheat the oven to 350 °F.\nCream butter and sugar.\n…",
    // fridge
    "🧊 Kühlschrank-Check": "🧊 Fridge check", "Tipp an, was du da hast – Chef Wulf schnüffelt die passenden Rezepte raus. Salz, Öl & Gewürze setze ich voraus.": "Tap what you have – Chef Wulf sniffs out matching recipes. I assume you have salt, oil & spices.",
    "Quark": "Quark", "Kohl": "Cabbage", "Hähnchen": "Chicken", "Hack": "Ground meat", "Rind": "Beef", "Schwein": "Pork", "Wurst": "Sausage", "Fisch": "Fish", "Garnelen": "Shrimp", "Kirschen": "Cherries",
    "Paprika": "Bell pepper", "Spinat": "Spinach", "Pilze": "Mushrooms", "Linsen": "Lentils", "Tortillas": "Tortillas", "Avocado": "Avocado", "Brötchen": "Rolls", "Brot": "Bread", "Bier": "Beer", "Wein": "Wine",
    "Beeren": "Berries", "Joghurt": "Yogurt", "Alles abwählen": "Clear all", "Tipp oben an, was du hast!": "Tap what you have above!",
    // party
    "🎉 Party-Planer": "🎉 Party planner", "Wähle ein Thema und die Gästezahl – ich rechne alle Mengen um und baue die Einkaufsliste.": "Pick a theme and the number of guests – I'll scale all amounts and build the shopping list.",
    "🍺 Oktoberfest": "🍺 Oktoberfest", "🌮 Taco Night": "🌮 Taco night", "🥘 Tapas-Abend": "🥘 Tapas night", "🍝 Schwabenfest": "🍝 Swabian feast", "🍷 Badischer Weinabend": "🍷 Baden wine night", "🥖 Pariser Bistro": "🥖 Paris bistro",
    "👥 Gäste:": "👥 Guests:", "Auf meine Liste": "Add to my list", "🖨️ Drucken": "🖨️ Print", "⏰ Ablauf": "⏰ Timeline",
    "2 Tage vorher: Einkaufen (Fleisch beim Metzger vorbestellen).": "2 days before: shop (pre-order meat from the butcher).", "1 Tag vorher: Teige, Salate, Desserts, Marinaden.": "1 day before: doughs, salads, desserts, marinades.",
    "Party-Tag: Braten & Hauptgerichte in den Ofen, Musik an (🎵 oben), Wulf bellt bei jedem Timer.": "Party day: roasts & mains in the oven, music on (🎵 at the top), Wulf barks at every timer.",
    // roulette, mystery
    "🎡 Rezept-Roulette": "🎡 Recipe roulette", "Keine Ahnung, was es geben soll? Dreh das Rad – Chef Wulf entscheidet!": "No idea what to make? Spin the wheel – Chef Wulf decides!",
    "Alles": "Everything", "🇩🇪 Deutsch": "🇩🇪 German", "🌎 Welt": "🌎 World", "🗳️ Vorschläge": "🗳️ Suggestions", "🎡 Drehen!": "🎡 Spin!", "🔀 Neue Auswahl": "🔀 New selection",
    "🧺 Mystery-Korb": "🧺 Mystery basket", "Wie im TV: Wulf packt 3 Überraschungs-Zutaten in den Korb. Wer zaubert das kreativste Gericht daraus?": "Like on TV: Wulf packs 3 surprise ingredients into the basket. Who can make the most creative dish?",
    "Noch leer – pack den Korb!": "Still empty – pack the basket!", "🧺 Korb packen!": "🧺 Pack the basket!",
    "Regeln: Alle 3 Zutaten müssen rein. Salz, Öl, Mehl, Gewürze sind immer erlaubt. Foto ins Logbuch oder ins Koch-Duell!": "Rules: all 3 ingredients must go in. Salt, oil, flour and spices are always allowed. Photo into the log or the cook-off!",
    // season
    "🍓 Saison in San Diego": "🍓 In season in San Diego", "Passende Rezepte": "Matching recipes", "📅 Das ganze Jahr": "📅 The whole year", "jetzt": "now",
    "Jan": "Jan", "Feb": "Feb", "Mär": "Mar", "Apr": "Apr", "Mai": "May", "Jun": "Jun", "Jul": "Jul", "Aug": "Aug", "Sep": "Sep", "Okt": "Oct", "Nov": "Nov", "Dez": "Dec",
    "Januar": "January", "Februar": "February", "März": "March", "April": "April", "Juni": "June", "Juli": "July", "August": "August", "September": "September", "Oktober": "October", "November": "November", "Dezember": "December",
    "Januar:": "January:", "Februar:": "February:", "März:": "March:", "April:": "April:", "Mai:": "May:", "Juni:": "June:", "Juli:": "July:", "August:": "August:", "September:": "September:", "Oktober:": "October:", "November:": "November:", "Dezember:": "December:",
    "Zitrusfrüchte": "Citrus", "Kohl & Sauerkraut": "Cabbage & sauerkraut", "Kaki": "Persimmons", "Avocados": "Avocados", "Grünkohl": "Kale",
    "Zitrusfrüchte, Avocados, Grünkohl, Feldsalat/Mâche, Brokkoli, Erdbeeren (früh)": "Citrus, avocados, kale, mâche, broccoli, strawberries (early)",
    "Avocados, Erdbeeren, Orangen, Spinat, Artischocken, Lauch": "Avocados, strawberries, oranges, spinach, artichokes, leeks",
    "Erdbeeren, Spargel, Erbsen, Artischocken, Avocados, Kumquats": "Strawberries, asparagus, peas, artichokes, avocados, kumquats",
    "Spargel, Erdbeeren, Avocados, Frühlingszwiebeln, Rhabarber, Kräuter": "Asparagus, strawberries, avocados, green onions, rhubarb, herbs",
    "Kirschen (Central Valley), Erdbeeren, Zucchini, Avocados, Bohnen, Aprikosen": "Cherries (Central Valley), strawberries, zucchini, avocados, beans, apricots",
    "Tomaten, Zucchini, Mais, Pfirsiche, Blaubeeren, Gurken": "Tomatoes, zucchini, corn, peaches, blueberries, cucumbers",
    "Tomaten, Paprika, Auberginen, Melonen, Pflaumen, Feigen": "Tomatoes, bell peppers, eggplant, melons, plums, figs",
    "Zwetschgen (Italian prune plums), Tomaten, Mais, Feigen, Chilis, Trauben": "Italian prune plums, tomatoes, corn, figs, chiles, grapes",
    "Äpfel (Julian), Zwetschgen, Trauben, Granatäpfel, Kürbis, Paprika": "Apples (Julian), prune plums, grapes, pomegranates, squash, bell peppers",
    "Äpfel (Julian), Kürbis, Birnen, Granatäpfel, Kaki, Pilze": "Apples (Julian), squash, pears, pomegranates, persimmons, mushrooms",
    "Äpfel, Kaki, Kohl, Rote Bete, Zitrusfrüchte, Feldsalat": "Apples, persimmons, cabbage, beets, citrus, mâche",
    "Zitrusfrüchte, Kohl & Sauerkraut, Rosenkohl, Kaki, Avocados, Grünkohl": "Citrus, cabbage & sauerkraut, Brussels sprouts, persimmons, avocados, kale",
    // album, downloads, quiz, tour
    "📸 Familien-Fotoalbum": "📸 Family photo album", "Eure Bilder vom Kochen, Feiern und Zusammensein. Bilder werden klein gerechnet; aus Videos nimmt Chef Wulf ein Standbild.": "Your pictures of cooking, celebrating and being together. Pictures are shrunk; from videos Chef Wulf takes a still.",
    "➕ Bilder hochladen": "➕ Upload pictures", "🔒 Wer sieht die Bilder?": "🔒 Who sees the pictures?", "Sie bleiben auf deinem Gerät. Willst du sie mit der Familie teilen? Erst in eine": "They stay on your device. Want to share them with the family? First join a",
    "gehen – dann sieht sie nur, wer euren Küchencode hat. Nicht auf der öffentlichen Website.": "– then only people with your kitchen code see them. Not on the public website.",
    "Noch keine Bilder. Lade eure schönsten Koch- und Familienmomente hoch! 📷": "No pictures yet. Upload your best cooking and family moments! 📷",
    "📚 Downloads": "📚 Downloads", "Das ganze Kochbuch oder einzelne Regionen zum Drucken, als PDF oder Datei – in cups/°F.": "The whole cookbook or single regions to print, as PDF or file – in cups/°F.",
    "Meine Favoriten": "My favorites", "Kochbuch als Datei (offline)": "Cookbook as a file (offline)", "Einkaufsliste": "Shopping list",
    "🧠 Großes Familien-Quiz": "🧠 Big family quiz", "10 Fragen über Halberstung, Helgas Küche, Baden, Schwaben, Bayern und San Diego. Rekord:": "10 questions about Halberstung, Helga's kitchen, Baden, Swabia, Bavaria and San Diego. Record:",
    "🎲 Alles": "🎲 Everything", "👵 Helga": "👵 Helga", "🥨 Deutsche Küche": "🥨 German cooking", "👨‍🍳 Kochwissen": "👨‍🍳 Cooking know-how", "😂 Spaß": "😂 Fun",
    "🔄 Nochmal": "🔄 Again", "📣 In der Küche angeben": "📣 Brag in the kitchen", "🎓 Kochschule": "🎓 Cooking school",
    "🎮 Woher kommt's?": "🎮 Where's it from?", "Punkte:": "Points:",
    "🎬 Chef Wulfs Vorführung": "🎬 Chef Wulf's tour", "▶️ Film ab!": "▶️ Play!", "📺 Demo-Video": "📺 Demo video", "⬅️ Zrück": "⬅️ Back",
    "Alles Wichtige in 2 Minute – uff Badisch, mit Stimm un Musik. Lehn di zurück!": "Everything important in 2 minutes – in Baden dialect, with voice and music. Sit back!",
    "Metrisch: Gramm, ml, °C": "Metric: grams, ml, °C",
    // phase 2: page intros and leftovers (v1.14.0)
    "Wochenmarkt am Freitag, Hofladen, Weingut, Märkte im Jahr – plus Tipps, was du nach San Diego mitnehmen darfst. Und die Familie kann eigene Orte eintragen!": "Weekly market on Friday, farm shop, wineries, markets through the year – plus tips on what you may take to San Diego. And the family can add their own places!",
    "Flug SAN → Frankfurt, dann mit dem Zug nach Baden-Baden (ca. 1 Std. 20) – oder Flughafen Karlsruhe/Baden-Baden (FKB) direkt um die Ecke.": "Fly SAN → Frankfurt, then take the train to Baden-Baden (about 1 h 20) – or Karlsruhe/Baden-Baden airport (FKB) right around the corner.",
    "Zeitunterschied: Halberstung ist San Diego 9 Stunden voraus.": "Time difference: Halberstung is 9 hours ahead of San Diego.",
    "Heimweh-Tipp in SD: Badisches gibt's bei Tip Top Meats in Carlsbad – und ab sofort hier im Kochbuch.": "Homesick tip in SD: Baden food at Tip Top Meats in Carlsbad – and from now on right here in the cookbook.",
    "). Das Frosch-Logo mit der Goldkette ist Wolfgangs Halberstung-Frosch.": "). The frog logo with the gold chain is Wolfgang's Halberstung frog.",
    "Badische Klassiker aus der Gegend Baden-Baden, Rastatt und Ortenau – plus die Fröschle-Spätzle, extra fürs Fröschedorf erfunden.": "Baden classics from around Baden-Baden, Rastatt and the Ortenau – plus the frog-village spaetzle, invented just for the frog village.",
    "Deftig genießen und trotzdem fit bleiben – plus Bio-Labels in den USA verstehen.": "Enjoy hearty food and still stay fit – plus understanding organic labels in the US.",
    "Hinweis: Allgemeine Tipps, keine Ernährungsberatung. Bei Allergien und Krankheiten bitte Arzt fragen.": "Note: general tips, not nutrition advice. For allergies and illnesses please ask a doctor.",
    "Chef Wulf erklärt alles. Und wenn nicht: bellen hilft.": "Chef Wulf explains everything. And if not: barking helps.",
    "🌿 Wulfs Kräutergarten": "🌿 Wulf's herb garden", "Frische Kräuter vom Balkon – in San Diego wächst fast alles das ganze Jahr.": "Fresh herbs from the balcony – in San Diego almost everything grows all year.",
    "Warum gibt's Maultaschen? Wer hat den California Burrito erfunden? Chef Wulf erzählt.": "Why are there Maultaschen? Who invented the California burrito? Chef Wulf tells the story.",
    "Techniken, Spickzettel und Quiz. Jede Lektion endet mit einer Frage – richtig = Wuff!": "Techniques, cheat sheets and quizzes. Every lesson ends with a question – right = Woof!",
    "📖 Küchen-Wörterbuch Deutsch → US": "📖 Kitchen dictionary German → US",
    "YouTube-Anleitungen, Rezept-Seiten und Heimat-Links – von Chef Wulf gesammelt.": "YouTube how-tos, recipe sites and links from home – collected by Chef Wulf.",
    "Tipp: In jedem Rezept gibt's jetzt den Knopf „▶️ YouTube“ – der sucht direkt passende Videos.": "Tip: every recipe now has a “▶️ YouTube” button – it searches for matching videos right away.",
    "SWR1, SWR3, Radio Regenbogen, Rock Antenne, 80s Hi-NRG – oder Chef Wulfs eigene Melodien. Kochlöffel als Mikro erlaubt! 🎤": "SWR1, SWR3, Radio Regenbogen, Rock Antenne, 80s Hi-NRG – or Chef Wulf's own tunes. Wooden spoon as a mic allowed! 🎤",
    "Tippen zum Abspielen – das Radio läuft weiter, während du durch die Rezepte gehst. Unten erscheint die Radio-Leiste mit ⏹.": "Tap to play – the radio keeps playing while you browse the recipes. The radio bar with ⏹ appears at the bottom.",
    "Die größten Hits aller Zeiten": "The greatest hits of all time", "Pop, Comedy und gute Laune": "Pop, comedy and good vibes",
    "Aus der Heimat: Karlsruhe, Baden-Baden, Sinzheim": "From home: Karlsruhe, Baden-Baden, Sinzheim", "Regenbogen – Nur die Musik": "Regenbogen – just the music",
    "⭐ Eigenen Sender hinzufügen": "⭐ Add your own station",
    "Name und Stream-Adresse (beginnt mit https://, z. B. aus deiner WRadio-App oder von radio-browser.info). Wird nur auf diesem Gerät gespeichert.": "Name and stream address (starts with https://, e.g. from your WRadio app or radio-browser.info). Saved only on this device.",
    "📻 WRadio öffnen ↗": "📻 Open WRadio ↗",
    "Der alte Kinderreim „Erbsen, Bohnen, Linsen …“ (Verfasser unbekannt) – un dazu Chef Wulfs eigene Strophe uff Badisch. Mitsinge, Kochlöffel als Mikro, un bei „Tuuut!“ alle zusamme! 🎺": "The old German nursery rhyme “Peas, beans, lentils …” (author unknown) – plus Chef Wulf's own verse in Baden dialect (the song stays German, it's about beans making you toot). Sing along, wooden spoon as a mic, and everyone together at “Tuuut!” 🎺",
    "▶️ Erbsen, Bohn'n und Linsen … (Musik: Jürgen Fastje)": "▶️ Peas, beans and lentils … (music: Jürgen Fastje)",
    "💡 Wissenschaftlich: Hülsenfrüchte enthalten Ballaststoffe, die im Darm Gas machen. Tipp gegen's Grinse: einweichen, Wasser wegschütten, Kümmel oder Bohnenkraut dazu.": "💡 The science: legumes contain fiber that makes gas in the gut. Tip against the tooting: soak them, pour off the water, add caraway or savory.",
    "Antippen zum Anhören. Der Stern ⭐ ist deine Timer-Klingel – die läutet, wenn die Spätzle fertig sind.": "Tap to listen. The star ⭐ is your timer bell – it rings when the spaetzle are done.",
    "⏰ Alter Küchenwecker": "⏰ Old kitchen timer", "🛷 Schlittenglöckle (Weihnachten)": "🛷 Sleigh bells (Christmas)", "🐸 Fröschedorf-Glöckle (mit Quak)": "🐸 Frog village bell (with a ribbit)",
    "Selbst komponiert, läuft direkt im Browser – ganz ohne Internet-Stream.": "Composed by us, plays right in the browser – no internet stream needed.",
    "Spätzle schaben": "Scraping spaetzle", "im Takt von 80s Hi-NRG – 128 BPM = perfekte Spätzle-Länge.": "to the beat of 80s Hi-NRG – 128 BPM = perfect spaetzle length.",
    "mit Rock Antenne – 10 Minuten = ca. 3 Rocksongs.": "with Rock Antenne – 10 minutes = about 3 rock songs.", "Soße rühren": "Stirring sauce",
    "zu SWR1 – und bei jedem Refrain mitsingen.": "to SWR1 – and sing along with every chorus.", "mit Radio Regenbogen – Heimatgefühl in San Diego.": "with Radio Regenbogen – a feeling of home in San Diego.",
    "Einkochen, Fermentieren, Einfrieren, Dörren – wie Oma, aber sicher. Weniger wegwerfen, mehr Vorrat.": "Canning, fermenting, freezing, drying – like Grandma, but safe. Throw away less, stock up more.",
    "🍓 Was ist gerade frisch?": "🍓 What's fresh right now?", "🧊 Rezepte, die sich toll einfrieren lassen": "🧊 Recipes that freeze really well",
    "Sicherheitshinweis: Beim Einkochen immer geprüfte Rezepte und Zeiten verwenden (nchfp.uga.edu). Säurearme Lebensmittel nur im Druck-Einkocher.": "Safety note: always use tested recipes and times for canning (nchfp.uga.edu). Low-acid foods only in a pressure canner.",
    "Schwäbisch sparen in San Diego: lecker essen für wenig Dollar.": "Saving the Swabian way in San Diego: tasty food for few dollars.",
    "🌿 Kräuter selbst ziehen": "🌿 Grow your own herbs", "🪙 Günstige Klassiker (unter ca. 3 $ pro Portion)": "🪙 Cheap classics (under about $3 per serving)",
    "Frisch kaufen: Freitags auf dem Wochenmarkt am Rathaus oder im Hofladen – siehe": "Buy fresh: Fridays at the weekly market by the town hall or at the farm shop – see",
    "Noch keine eigenen Orte. Kennt ihr einen tollen Metzger, Bäcker oder Hofladen? Tragt ihn ein!": "No family places yet. Know a great butcher, baker or farm shop? Add it!",
    "Wo bekomme ich Weißwurst, Quark und gute Tortillas? Und was bedeuten die Labels?": "Where do I get weisswurst, quark and good tortillas? And what do the labels mean?",
    "Eure Lieblings-Läden, Märkte und Geheimtipps – von der ganzen Familie eingetragen.": "Your favorite shops, markets and secret tips – added by the whole family.",
    "Markt, Hofladen, Weingut – frisch einkaufen rund um Halberstung, das Fröschedorf.": "Market, farm shop, winery – shopping fresh around Halberstung, the frog village.",
    "Stand Dezember 2026 – Zeiten bitte vor dem Besuch prüfen, z. B. auf": "As of December 2026 – please check times before you go, e.g. on",
    "Wo gibt's in der Wüste Bratwurst, gutes Brot und frische Chilis? Chef Wulfs Einkaufshilfe für Tempe und das East Valley.": "Where do you get bratwurst, good bread and fresh chiles in the desert? Chef Wulf's shopping help for Tempe and the East Valley.",
    "Stand Dezember 2026 – Öffnungszeiten bitte vor dem Besuch prüfen (Karte öffnen).": "As of December 2026 – please check opening hours before you go (open the map).",
    "Was ist neu, was kommt als Nächstes – und deine Ideen für Chef Wulf.": "What's new, what's next – and your ideas for Chef Wulf.",
    "💬 Feedback geben": "💬 Give feedback", "💬 Verbesserungsvorschläge & Feedback": "💬 Suggestions & feedback",
    "Idee, Rezeptwunsch, Fehler gefunden oder einfach Lob? Schreib's rein! Tipp: In einer": "An idea, a recipe wish, found a bug or just want to say something nice? Write it here! Tip: in a",
    "Idee, Rezeptwunsch, Fehler gefunden oder einfach Lob? Schreib's rein! Deine Küche": "An idea, a recipe wish, found a bug or just want to say something nice? Write it here! Your kitchen",
    "sieht die ganze Familie die Vorschläge und kann abstimmen.": "the whole family sees the suggestions and can vote.", "sieht es und kann mit 👍 abstimmen.": "sees it and can vote with 👍.",
    "💡 Idee": "💡 Idea", "🍲 Rezeptwunsch": "🍲 Recipe wish", "🐞 Fehler": "🐞 Bug", "📜 Versionsverlauf": "📜 Version history", "neu": "new", "Teil von Wolfies Hobby Hub 🐺": "Part of Wolfie's Hobby Hub 🐺",
    "🎓 Wulfs Kochschule": "🎓 Wulf's cooking school", "🎮 Regionen-Quiz spielen": "🎮 Play the region quiz", "🧠 Familien-Quiz": "🧠 Family quiz",
    "🫙 Haltbar machen": "🫙 Preserving", "💰 Spartipps": "💰 Money-saving tips", "🗓️ Wochenplan": "🗓️ Weekly plan", "🌱 Bio & Gesund": "🌱 Organic & healthy",
    "🏷️ Label-Check": "🏷️ Label check", "🥕 Leichte Rezepte aus dem Kochbuch": "🥕 Light recipes from the cookbook", "🪴 So geht's los": "🪴 Getting started",
    "📜 Geschichte & Geschichten": "📜 History & stories", "Rezepte ansehen →": "See recipes →", "🔗 Links & Videos": "🔗 Links & videos",
    "Infos zu Halberstung: Gemeinde Sinzheim (": "Info about Halberstung: town of Sinzheim (",
    "→ top round cap / picanha (oft als tri-tip ersetzbar)": "→ top round cap / picanha (tri-tip often works instead)", "→ veal sausage meat (beim Metzger fragen)": "→ veal sausage meat (ask the butcher)",
    "🎶 Koch-Musik": "🎶 Cooking music", "📻 Radio beim Kochen": "📻 Radio while cooking", "Hits ohne Gequassel": "Hits without the chatter", "Rock aus Bayern": "Rock from Bavaria",
    "80er Italo Disco & Hi-NRG – Kochen im Disco-Takt": "80s Italo disco & Hi-NRG – cooking to the disco beat", "Schlager & Oldies aus Karlsruhe": "Schlager & oldies from Karlsruhe",
    "➕ Sender speichern": "➕ Save station", "🫘 Des Erbse-Bohne-Linse-Lied": "🫘 The pea-bean-lentil song (in Baden dialect)", "▶️ Erbse-Bohne-Linse-Lied – Video 2": "▶️ Pea-bean-lentil song – video 2",
    "🎤 Chef Wulf singt vor": "🎤 Chef Wulf sings it", "⏹ Stopp": "⏹ Stop", "▶️ Auf YouTube suchen": "▶️ Search on YouTube", "🔔 Glocken & Klingeln": "🔔 Bells & chimes",
    "✨ Ding-Ding (Standard)": "✨ Ding-ding (default)", "⛪ Kirchenglocke Sinzheim": "⛪ Sinzheim church bell", "🐸 Halberstunger Kapellenglocke": "🐸 Halberstung chapel bell", "🕰️ Turmuhr-Gong": "🕰️ Tower clock gong", "🐄 Kuhglocke vom Schwarzwald": "🐄 Black Forest cowbell",
    "🚲 Fahrradklingel": "🚲 Bicycle bell", "🛎️ Hotel-Tischglocke": "🛎️ Hotel desk bell", "🎶 Glockenspiel „Essen isch fertig!“": "🎶 Glockenspiel “Dinner's ready!”", "🧘 Klangschale (ganz entspannt)": "🧘 Singing bowl (totally relaxed)",
    "🐺 Chef Wulfs eigene Melodien": "🐺 Chef Wulf's own tunes", "🍺 Biergarten-Polka": "🍺 Beer garden polka", "💃 Koch-Disco-Tipps": "💃 Cooking disco tips", "Teig kneten": "Kneading dough", "Sonntagsbraten": "Sunday roast",
    "💡 Tipps": "💡 Tips", "Noch nichts hier.": "Nothing here yet.", "➕ Ort eintragen": "➕ Add a place", "🌍 Anderswo": "🌍 Elsewhere",
    "🍓 Saison in Sinzheim": "🍓 In season in Sinzheim", "Einkaufen in Sinzheim": "Shopping in Sinzheim",
    "Frisch aus dem Hobby Hub: deutsche Küche & Food-Welt, stündlich aktualisiert.": "Fresh from the Hobby Hub: German cooking & food world, updated hourly.",
    "alle schlafen 😴": "everyone's asleep 😴", "Frühstück ☕🥨": "breakfast ☕🥨", "zweites Frühstück 🥨": "second breakfast 🥨", "Mittagessen 🍽️": "lunch 🍽️", "Kaffee & Kuchen 🍰": "coffee & cake 🍰",
    "Abendessen / Vesper 🥖": "dinner / supper 🥖", "ein Viertele 🍷": "a glass of wine 🍷", "Mitternachtssnack 🌙": "midnight snack 🌙",
    // about / feedback
    "📤 Per WhatsApp / SMS schicken": "📤 Send by WhatsApp / SMS", "📨 Absenden": "📨 Send"
  };
  const RULES = [
    [/^(\S+) (Getränke|Hast du bestimmt daheim|Obst & Gemüse|Milch, Käse & Eier|Vorrat: Dosen, Reis, Nudeln, Öl|Tiefkühl|Brot, Brötchen & Tortillas|Gewürze & Backzutaten|Fleisch, Wurst & Fisch|Sonstiges)$/, (m, e, a) => e + " " + T[a]],
    [/^(\d+) von (\d+) offen$/, (m, a, b) => a + " of " + b + " left"],
    [/^🛒 (\d+) Zutaten auf der Einkaufsliste$/, (m, n) => "🛒 " + n + " ingredients added to the shopping list"],
    [/^⏱️ (\d+)(?:–(\d+))? ?(Min\.|Minuten|Std\.|Stunden|Sek\.|min|minutes?|hours?|hrs?|h|sec|seconds?) – Timer starten$/, (m, a, b, u) => "⏱️ " + a + (b ? "–" + b : "") + " " + (({ "Min.": "min", Minuten: "min", "Std.": "h", Stunden: "h", "Sek.": "sec" })[u] || u) + " – start timer"],
    [/^⏱️ Timer (\d+) Min gestartet$/, (m, n) => "⏱️ " + n + " min timer started"],
    [/^⭐ (.+)$/, (m, x) => (T[x] ? "⭐ " + T[x] : m)],
    [/^Jetzt: (.+)$/, (m, x) => "Now: " + (T[x] || x)],
    [/^(.+) · (\d+)\. (Jan|Feb|Mär|Apr|Mai|Juni|Juli|Aug|Sept|Okt|Nov|Dez)\.? (\d{4})$/, (m, src, d, mo, y) => src + " · " + ({ Juni: "Jun", Juli: "Jul", Sept: "Sep" }[mo] || T[mo] || mo) + " " + d + ", " + y],
    [/^Was ist im (\S+) frisch auf den Farmers Markets\?$/, (m, mo) => "What's fresh at the farmers markets in " + (T[mo] || mo) + "?"],
    [/^Was ist im (\S+) frisch rund um Sinzheim, Bühl und die Rheinebene\?$/, (m, mo) => "What's fresh around Sinzheim, Bühl and the Rhine plain in " + (T[mo] || mo) + "?"],
    [/^→ (.+), gewürfelt$/, (m, x) => "→ " + x + ", diced"],
    [/^(\d+) Rezepte?$/, (m, n) => n + (n === "1" ? " recipe" : " recipes")],
    [/^(⏱️ |≤ |≈ )?(?:(\d+) Std)?(?: ?(\d+) Min\.?)?$/, (m, p, h, mi) => (h || mi ? (p || "") + [h && h + " h", mi && mi + " min"].filter(Boolean).join(" ") : m)],
    [/^🍽️ (\d+) Portionen$/, (m, n) => "🍽️ " + n + " servings"],
    [/^(\d+) Port\.$/, (m, n) => n + " serv."],
    [/^(„.*“) · (\d+) Rezepte$/, (m, q, n) => q + " · " + n + " recipes"],
    [/^➕ Eigenes (.+)-Rezept eintragen$/, (m, r) => "➕ Add your own " + (REG[r] || r) + " recipe"],
    [/^Schritt (\d+) von (\d+)$/, (m, a, b) => "Step " + a + " of " + b],
    [/^Frage (\d+) \/ (\d+)$/, (m, a, b) => "Question " + a + " / " + b],
    [/^Ganzes Kochbuch \((\d+)\)$/, (m, n) => "Whole cookbook (" + n + ")"],
    [/^Alle \((\d+)\)$/, (m, n) => "All (" + n + ")"],
    [/^(\d+) Mal gekocht · (\d+) verschiedene Rezepte · (\d+\/\d+) Abzeichen$/, (m, a, b, c) => `Cooked ${a} times · ${b} different recipes · ${c} badges`],
    [/^🛒 Party-Einkauf für (\d+)$/, (m, n) => "🛒 Party shopping for " + n],
    [/^≈ (.+) Kochzeit gesamt – plane 1 Tag vorher Teige & Salate!$/, (m, t) => "≈ " + t.replace(" Std", " h").replace(" Min", " min") + " total cooking time – make doughs & salads a day ahead!"],
    [/^🐺 CookingMaster v([\d.]+) · Was ist neu\? · 💬 Feedback$/, (m, v) => "🐺 CookingMaster v" + v + " · What's new? · 💬 Feedback"],
    [/^(Mo|Di|Mi|Do|Fr|Sa|So)\., (\d+)\. (Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez)\.?$/, (m, d, n, mo) => T[d] + ", " + T[mo] + " " + n],
    [/^(\d+) Stunden$/, (m, n) => n + " hours"],
    [/^Timer fertig! (.*)$/, (m, t) => "Timer done! " + t],
    [/^🏅 Neues Abzeichen: (.*)$/, (m, t) => "🏅 New badge: " + (T[t] || t)],
    [/^Rekord: (\d+)$/, (m, n) => "Record: " + n],
    [/^\/ (\d+) {1,2}· Rekord: (\d+)$/, (m, a, b) => "/ " + a + " · Record: " + b],
    [/^([\d,¼½¾⅓⅔⅛ ]+) (TL|EL|Prise|Bund|Zehe|Blatt|Zweig|Scheibe|Pck|Rolle|Flasche|Messlöffel|Portion|Dose|Tasse|Becher|Beutel|Glas)$/, (m, q, u) => q + " " + UNIT[u]],
    [/^(\S+) (Badisch|Schwäbisch|Bayrisch|Mexikanisch|Spanisch|Französisch|Für den Hund|Backen|Süße Leckerli|Helgas Leckereien)$/, (m, e, r) => e + " " + REG[r]]
  ];

  // Recipe names and ingredients come from the recipe data.
  let DATA = null, US = null, N = -1;
  function data() {
    const n = (window.R || []).length;
    if (DATA && n === N) return DATA;
    N = n;
    DATA = Object.assign({}, REG); US = {};
    (window.R || []).forEach((r) => {
      if (r.en && r.n) { DATA[r.n] = r.en; US["🇺🇸 " + r.en] = "🇩🇪 " + r.n; }
      (r.i || []).forEach((x) => { if (x[2] && x[3] && !T[x[2]]) DATA[x[2]] = x[3]; });
    });
    return DATA;
  }

  function tx(s) {
    if (!on || !s) return s;
    const t = s.trim(); if (!t) return s;
    let r = T[t];
    if (r == null) { const d = data(); r = d[t] != null ? d[t] : US[t]; }
    if (r == null) for (const [re, f] of RULES) { if (re.test(t)) { const v = t.replace(re, f); if (v !== t) { r = v; break; } } }
    if (r == null) return s;
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0];
    return lead + r + trail;
  }

  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|CODE)$/;
  function walk(node) {
    if (!on || !node) return;
    if (node.nodeType === 3) { const p = node.parentNode; if (p && !SKIP.test(p.nodeName) && !(p.closest && p.closest(".notx"))) { const t = tx(node.nodeValue); if (t !== node.nodeValue) node.nodeValue = t; } return; }
    if (node.nodeType !== 1 || SKIP.test(node.nodeName)) return;
    if (node.placeholder) { const t = tx(node.placeholder); if (t !== node.placeholder) node.placeholder = t; }
    if (node.title) { const t = tx(node.title); if (t !== node.title) node.title = t; }
    if (node.nodeName === "INPUT" && /^(button|submit)$/.test(node.type)) { const t = tx(node.value); if (t !== node.value) node.value = t; }
    for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
  }
  let busy = false;
  const obs = new MutationObserver((muts) => { if (busy || !on) return; busy = true; try { muts.forEach((m) => { if (m.type === "characterData") walk(m.target); else if (m.type === "attributes") walk(m.target); else m.addedNodes.forEach(walk); }); } finally { busy = false; } });
  function mark() { document.documentElement.lang = on ? "en" : "de"; document.documentElement.classList.toggle("lang-en", on); }
  if (on && window.DIALECT && DIALECT.on()) DIALECT.set(false);
  function start() { mark(); obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["title", "placeholder"] }); if (on) { busy = true; walk(document.body); busy = false; } }
  if (document.body) start(); else addEventListener("DOMContentLoaded", start);

  // In English mode, speech that isn't German gets an English voice (recipe steps, translated toasts).
  const GERMAN = /[äöüßÄÖÜ]|\b(und|der|die|das|ist|nicht|mit|ein|eine|ich|du|wir|isch|net)\b/;
  if (window.SND && SND.say) { const o = SND.say; SND.say = function (text, lang, ...rest) { if (on && (!lang || lang === "de") && typeof text === "string") { const t = tx(text).replace(/^Schritt (\d+)\./, "Step $1."); if (t !== text || !GERMAN.test(t)) return o.call(this, t, "en", ...rest); } return o.call(this, text, lang, ...rest); }; }

  // English recipe texts and guide pages: cookmaster/en/*.js, loaded only in English mode, before app.js runs.
  // A recipe file calls EN_R({ id: { d, p: [...], us, fun } }); guide files replace the German tables.
  window.EN_R = (map) => { (window.R || []).forEach((r) => { const e = map[r.id]; if (e) Object.assign(r, e, { trEn: true }); }); };
  if (on && document.readyState === "loading") ["r-baden", "r-schwaben", "r-bayern", "r-world", "r-extra", "r-helga", "r-backen", "r-arizona", "guides", "preserve", "halberstung", "einkauf", "quiz", "about"].forEach((f) => document.write('<script src="en/' + f + '.js?v=' + (document.currentScript && (document.currentScript.src.split("?v=")[1] || "")) + '"><\/script>'));

  window.LANG = {
    on: () => on, tx,
    set(v) { on = !!v; localStorage.setItem(KEY, on ? "en" : "de"); mark(); if (on) { busy = true; walk(document.body); busy = false; } }
  };
})();
