// Bump APP_VERSION and the ?v= numbers in index.html, and add an entry at the top of CHANGELOG for every release.
const APP_VERSION = "2.106.2";
const CHANGELOG = [
  {
    version: "2.106.2",
    date: "2027-01-01",
    at: "2027-01-02T01:01:00Z",
    title: "Headlines get their own place",
    changes: [
      "📰 Headlines are stored separately, so friends can work on the site without getting in the way of the news robot"
    ]
  },
  {
    version: "2.106.1",
    date: "2027-01-01",
    at: "2027-01-01T23:56:00Z",
    title: "Waterfall lamp wiring",
    changes: [
      "🔌 Wiring drawings for the waterfall lamp: stereo with two amps, radar, motion sensor and mist relay"
    ]
  },
  {
    version: "2.106.0",
    date: "2027-01-01",
    at: "2027-01-01T23:28:00Z",
    title: "Waterfall lamp: the animals move in",
    changes: [
      "🐸 The waterfall lamp's phone page has frogs, toucans, owls and a living waterfall picture you can tap",
      "📲 The lamp updates itself over WiFi, drives several WLED lights and saves your own scenes",
      "🎧 Real bird, brook and night recordings, and true stereo with a second speaker"
    ]
  },
  {
    version: "2.105.0",
    date: "2027-01-01",
    at: "2027-01-01T23:09:00Z",
    title: "Waterfall lamp: better WLED search",
    changes: [
      "🔎 The waterfall lamp finds all your WLEDs, shows search progress, and lets you disconnect or switch to another one"
    ]
  },
  {
    version: "2.104.0",
    date: "2027-01-01",
    at: "2027-01-01T22:53:00Z",
    title: "Waterfall lamp: version and history",
    changes: [
      "🏷️ The waterfall lamp's phone page shows its version and history, and tells you when a newer version is out"
    ]
  },
  {
    version: "2.103.0",
    date: "2027-01-01",
    at: "2027-01-01T21:53:00Z",
    title: "Waterfall lamp wakes you up",
    changes: [
      "🌅 Waterfall lamp: sunrise alarm with snooze, scenes that follow the day, motion start, mist maker and Home Assistant",
      "🏷️ Audio Lab: every firmware card shows its own version and history"
    ]
  },
  {
    version: "2.102.0",
    date: "2027-01-01",
    at: "2027-01-01T21:33:00Z",
    title: "Waterfall lamp: WLED, Sonos, sharing",
    changes: [
      "💡 The waterfall lamp drives WLED lights: they flow with the water and react to birds and thunder, no microphone needed",
      "📺 Waterfall sounds page: play on the phone, Sonos, Apple TV or a TV, with sleep timer and an 8x32 LED matrix guide",
      "🔗 Audio Lab: Share button on every firmware"
    ]
  },
  {
    version: "2.101.0",
    date: "2027-01-01",
    at: "2027-01-01T20:37:00Z",
    title: "Audio Lab: waterfall lamp",
    changes: [
      "🌊 New Audio Lab firmware for the waterfall lamp: waterfall with jungle birds, 9 scenes, synthesized live so it never loops",
      "Mixer page for the phone at http://waterfall.local, or over the lamp's own WiFi: 9 sound sliders, EQ, echo, bass enhancer, night mode, sleep timer",
      "Listen to a preview on the firmware card before flashing"
    ]
  },
  {
    version: "2.100.0",
    date: "2027-01-01",
    at: "2027-01-01T06:17:00Z",
    title: "Mau-Mau and 20 ab with friends",
    changes: [
      "👥 Mau-Mau and 20 ab: up to four people over the internet – ☰ → 'Mit Freunden spielen', send the link, see who joined, tap 'Los geht's'; free seats are played by Andy, Kalle and Melli",
      "Everyone sees themselves at the bottom; trump choice, staying in, swapping, the 'Mau!' button and wishes all travel between the phones",
      "Reload keeps your seat; if someone leaves or is gone for a minute, the computer takes over their seat and the game goes on"
    ]
  },
  {
    version: "2.99.0",
    date: "2027-01-01",
    at: "2027-01-01T05:27:00Z",
    title: "66: play with a friend",
    changes: [
      "👥 66 am Strand: play against a friend over the internet – ☰ → 'Mit Freund spielen', open a table, send the link; each of you sees yourself at the bottom",
      "Trump-9 swap, closing, marriages and the score work exactly as in solo; after a reload both phones reconnect by themselves and keep the score",
      "Your solo score against Melli stays untouched and comes back when you leave the table"
    ]
  },
  {
    version: "2.98.2",
    date: "2026-12-31",
    at: "2027-01-01T00:17:00Z",
    title: "Card games: no more freeze after an error",
    changes: [
      "🐞 20 ab and the other card games: fixed the 'undefined is not an object (e.t)' error in the take-back list; if anything still goes wrong, the game says so and starts a new hand by itself instead of freezing"
    ]
  },
  {
    version: "2.98.1",
    date: "2026-12-30",
    at: "2026-12-31T05:11:00Z",
    title: "Card games: print sheet without leaving the game",
    changes: [
      "🖨️ 'Spielzettel drucken' now opens the iPhone share sheet (Print, Save to Files) and you stay in the game – before, the PDF filled the screen in the home-screen app with no way back and no print button"
    ]
  },
  {
    version: "2.98.0",
    date: "2026-12-30",
    at: "2026-12-30T16:40:00Z",
    title: "Schafkopf guide and print sheet, card games fit the iPhone",
    changes: [
      "Schafkopf now has Spielbeschreibung, Strategie and a Spielzettel to print with a score pad, like 66, 20 ab and Mau-Mau.",
      "New 📖 button next to the hint button in all four card games: rules, strategy and the print sheet one tap away.",
      "On the iPhone the top bar with the menu no longer hides under the clock, and the blue strip at the bottom is gone."
    ]
  },
  {
    version: "2.97.0",
    date: "2026-12-30",
    at: "2026-12-30T08:40:00Z",
    title: "66, 20 ab and Mau-Mau: game guide, strategy and print sheets",
    changes: [
      "Each of the three card games now has a Spielbeschreibung and a Strategie tab (tap the title or ☰ > Strategie).",
      "New Spielzettel to print for playing with real cards and friends: rules and tips on the front, a score pad on the back (☰ > Spielzettel zum Ausdrucken, Letter or A4)."
    ]
  },
  {
    version: "2.96.0",
    date: "2026-12-30",
    at: "2026-12-30T03:25:00Z",
    title: "Howl'em Poker: wolf pack mode",
    changes: [
      "You howl when you win a pot and the whole pack howls on big ones. Wolves growl at an all-in and whimper when you go broke. Funny wolf lines pop up when you win and from the bots. Switch it off in the game's Settings."
    ]
  },
  {
    version: "2.95.6",
    date: "2026-12-30",
    at: "2026-12-30T03:05:00Z",
    title: "Poker game is now Howl'em Poker",
    changes: [
      "The poker game is called Howl'em Poker, with the wolf logo. Old links and online tables keep working."
    ]
  },
  {
    version: "2.95.5",
    date: "2026-12-30",
    at: "2026-12-30T03:10:00Z",
    title: "Poker game is now Alpha Wolf Poker",
    changes: [
      "The poker game's final name is Alpha Wolf Poker, still with the wolf logo. Old links and online tables keep working."
    ]
  },
  {
    version: "2.95.4",
    date: "2026-12-30",
    at: "2026-12-30T03:05:00Z",
    title: "Poker game renamed WolfTronix Hold'em Lab",
    changes: [
      "Apex Hold'em Lab is now WolfTronix Hold'em Lab and wears the wolf logo, in the game and on its Hobby Hub button. Old links and online tables keep working."
    ]
  },
  {
    version: "2.95.3",
    date: "2026-12-30",
    at: "2026-12-30T02:55:00Z",
    title: "Apex Hold'em Lab 1.8: share button",
    changes: [
      "New Share with friends button on the poker start screen and a share icon in the top bar. On a phone it opens the share sheet (Messages, WhatsApp and so on); at an online table it sends the table link."
    ]
  },
  {
    version: "2.95.2",
    date: "2026-12-29",
    at: "2026-12-29T21:05:00Z",
    title: "WolfTronix OBD 3.1",
    changes: [
      "Pictures of the screen on the memory card, a fuel pressure page, Prius v hybrid battery, car models in the log names, and faster access to the last pages."
    ]
  },
  {
    version: "2.95.1",
    date: "2026-12-29",
    at: "2026-12-29T19:56:00Z",
    title: "WolfTronix OBD 3.0",
    changes: [
      "The hybrid battery check no longer gives false alarms, special readings take turns, and codes cannot be cleared while driving."
    ]
  },
  {
    version: "2.95.0",
    date: "2026-12-28",
    at: "2026-12-29T07:55:00Z",
    title: "Apex 21: Blackjack and 17+4",
    changes: [
      "New card table with Blackjack and the German classic 17+4. An exact coach explains every move, with a strategy table and a card counting trainer, in five languages."
    ]
  },
  {
    version: "2.94.0",
    date: "2026-12-28",
    at: "2026-12-29T06:49:00Z",
    title: "Apex Hold'em Lab 1.7: seven poker games",
    changes: [
      "Omaha, Short Deck, Crazy Pineapple and Razz join the table. The new learning centre has coach tips, your typical mistakes, an odds calculator and five exercises."
    ]
  },
  {
    version: "2.93.3",
    date: "2026-12-28",
    at: "2026-12-29T06:38:00Z",
    title: "WolfTronix OBD 2.9",
    changes: [
      "Drive logs reach the garage display reliably, and a memory card can move to another board. The flash page now uses the fast speed by default."
    ]
  },
  {
    version: "2.93.2",
    date: "2026-12-28",
    at: "2026-12-29T05:08:00Z",
    title: "WolfTronix OBD 2.8",
    changes: [
      "The drive log now records fuel pressure, the fuel mixture at full gas and the real date and time."
    ]
  },
  {
    version: "2.93.1",
    date: "2026-12-28",
    at: "2026-12-29T04:46:00Z",
    title: "WolfTronix OBD 2.7",
    changes: [
      "Hybrid battery cells also for older Hyundai and Kia hybrids. Boards with 2.x update by WiFi."
    ]
  },
  {
    version: "2.93.0",
    date: "2026-12-28",
    at: "2026-12-29T04:05:00Z",
    title: "WolfTronix OBD 2.6",
    changes: [
      "New look with more pages: Service reminders, fuel cost, fuel mixture, last drive and a Check-up of the car's health.",
      "Drive log on a memory card, with extra detail when the car is at full power.",
      "Fixes for the phone page in Safari, for home WiFi and for the gear display.",
      "Boards with version 1.x need one flash by USB. After that, updates come over WiFi again."
    ]
  },
  {
    version: "2.92.1",
    date: "2026-12-28",
    at: "2026-12-28T08:35:00Z",
    title: "WolfTronix OBD 1.3",
    changes: [
      "🎨 Fixes swapped red and blue on some CYD displays: tap BOOT once"
    ]
  },
  {
    version: "2.92.0",
    date: "2026-12-27",
    at: "2026-12-27T23:55:00Z",
    title: "New app: WolfTronix OBD",
    changes: [
      "🚗 Flash page for the WolfTronix OBD car display (CYD or ESP32-S3), version 1.2. Boards with home WiFi also find their signed updates here"
    ]
  },
  {
    version: "2.91.0",
    date: "2026-12-26",
    at: "2026-12-27T07:06:00Z",
    title: "Apex Hold'em Lab 1.6: online tables",
    changes: [
      "👥 Poker with friends: online tables are connected to Firebase. Host a table and share the link"
    ]
  },
  {
    version: "2.90.0",
    date: "2026-12-26",
    at: "2026-12-27T04:05:00Z",
    title: "Superlearning 1.13: number answers list what they count",
    changes: [
      "📋 \"How many countries does Mexico border?\" now shows 3 and then names them. Works for every country's neighbours, planets, continents and many more"
    ]
  },
  {
    version: "2.89.1",
    date: "2026-12-26",
    at: "2026-12-27T03:40:00Z",
    title: "Superlearning 1.12.1: answer choices on the cards",
    changes: [
      "🔤 Quiz questions like \"Which of these…\" now show their answer choices. Tap one and the card flips to show if you were right"
    ]
  },
  {
    version: "2.89.0",
    date: "2026-12-26",
    at: "2026-12-27T02:45:00Z",
    title: "Apex Hold'em Lab 1.5: quiz, back button, version history",
    changes: [
      "🏆 New poker quiz: which hand wins, and what is it called? Three levels, streaks, a record, and a short reason after every answer",
      "↩️ The cheat sheet now opens inside the game with a big Back button",
      "📜 Version number and history in the game"
    ]
  },
  {
    version: "2.88.0",
    date: "2026-12-26",
    at: "2026-12-27T02:16:00Z",
    title: "Apex Hold'em Lab: read the cheat sheet on TV or phone",
    changes: [
      "📺 The whole poker cheat sheet opens without a download: four big boards to flip through on the TV, plain text on the phone (Help → Read here or on TV)"
    ]
  },
  {
    version: "2.87.1",
    date: "2026-12-26",
    at: "2026-12-27T02:08:00Z",
    title: "Apex Hold'em Lab: TV board",
    changes: [
      "📺 Poker at a glance: one widescreen picture for the TV with hand rankings, what you can do on your turn and how a hand runs, in five languages (Help → TV board)"
    ]
  },
  {
    version: "2.87.0",
    date: "2026-12-26",
    at: "2026-12-27T01:53:00Z",
    title: "Apex Hold'em Lab: cheat sheet and memory tricks",
    changes: [
      "📄 Poker cheat sheet as a PDF to download and print: hand rankings from top to bottom, strategies for Hold'em, Stud and Draw (Help → Cheat sheet)",
      "🧠 New Memory tab in the help: a ten-stop story to remember the ranking, tricks for the numbers and a short self-test",
      "🗣️ Both in English, Hochdeutsch, Badisch, Schwäbisch and Bairisch"
    ]
  },
  {
    version: "2.86.1",
    date: "2026-12-26",
    at: "2026-12-27T00:44:01Z",
    title: "Doppelkopf 1.18.1: clearer result screen",
    changes: [
      "🧮 Extra points for the losing side now show as −1, so the lines add up to the game value",
      "👵 \"Gegen die Alten\" is listed under Sonderpunkte, and that heading is left-aligned"
    ]
  },
  {
    version: "2.86.0",
    date: "2026-12-25",
    at: "2026-12-26T07:18:00Z",
    title: "Apex Hold'em Lab: Seven Card Stud and Five Card Draw",
    changes: [
      "🃏 Two new poker games to choose from: Seven Card Stud with open cards and fixed limit, and Five Card Draw with card swapping",
      "🎓 The coach knows both games: win chance, outs that are still live, and which cards to swap and why",
      "🗣️ Rules, bots, voices and multiplayer work for all three games, in all five languages"
    ]
  },
  {
    version: "2.85.0",
    date: "2026-12-25",
    at: "2026-12-26T02:04:00Z",
    title: "Apex Hold'em Lab: natural voices",
    changes: [
      "🗣️ Every poker bot and the dealer now has its own natural AI voice, in English, Hochdeutsch, Badisch, Schwäbisch and Bairisch",
      "🎧 Voices come from the seat of the player who is talking, and the lounge jazz gets quieter while someone speaks"
    ]
  },
  {
    version: "2.84.0",
    date: "2026-12-25",
    at: "2026-12-25T22:59:00Z",
    title: "New: Apex Hold'em Lab, poker with a pro coach",
    changes: [
      "♠️ New button Apex Hold'em Lab: 6-max No-Limit Hold'em against five AI bots with their own playing styles (play money only)",
      "🎓 Live coach with win chance, pot odds, outs, board texture, a Why? button, opening-range chart, hand history and bankroll chart",
      "🗣️ English, Hochdeutsch, Badisch, Schwäbisch and Bairisch, with generated casino sounds, voice, lounge jazz and a cheeky 😏 mode"
    ]
  },
  {
    version: "2.83.1",
    date: "2026-12-22",
    at: "2026-12-22T00:55:00Z",
    title: "CookingMaster: Tempe in weather & time",
    changes: [
      "🌵 CookingMaster v1.17.1: the home page weather & time widget now shows Tempe, AZ next to San Diego, Kartung and Halberstung (Arizona time, no daylight saving)"
    ]
  },
  {
    version: "2.83.0",
    date: "2026-12-22",
    at: "2026-12-22T00:50:00Z",
    title: "CookingMaster: realistic Sinzheim and Halberstung bells",
    changes: [
      "⛪ CookingMaster v1.17.0: the Sinzheim church bell now sounds like a real tower peal – three swinging bronze bells with real bell overtones, clapper hits and church echo",
      "🐸 New bell: the Halberstung chapel bell, a small swinging chapel bell (pick it under Koch-Musik or 🔊 as your timer bell)"
    ]
  },
  {
    version: "2.82.0",
    date: "2026-12-21",
    at: "2026-12-21T13:08:00Z",
    title: "Schafkopf extras, Bavarian deck, review, AI level",
    changes: [
      "🐑 Schafkopf: Klopfen after 4 cards, Kontra (Du) and Re, Ramsch when everyone passes (Jungfrau, Durchmarsch), Bavarian deck with Eichel, Gras, Herz, Schellen, Ober and Unter",
      "📜 'Alle Stiche' after each hand: every trick, and where the computer would have played differently – with the reason",
      "🔁 Same cards again: replay the exact deal; the new result replaces the old one",
      "🤖 AI strength easy / medium / hard; Mau-Mau house rules (9 reverses direction, Ace plays again)"
    ]
  },
  {
    version: "2.81.0",
    date: "2026-12-21",
    at: "2026-12-21T06:36:00Z",
    title: "Take back moves, hints, last trick",
    changes: [
      "↶ Schafkopf, 66, 20 ab, Mau-Mau: take back your move as often as you like within a hand (the hand is replayed exactly up to that point)",
      "💡 Hint button shows the computer's card, 🕘 shows the last trick, ⏩ fast tempo and ⚡ auto-play when only one card fits (menu), win rate in the score window",
      "↶ Skat v1.39.0: visible take-back button, up to 12 moves back"
    ]
  },
  {
    version: "2.80.0",
    date: "2026-12-21",
    at: "2026-12-21T06:40:00Z",
    title: "CookingMaster: Christmas kitchen, calculator and recipe swipe",
    changes: [
      "🎄 CookingMaster v1.16.0: Weihnachtsküche with a 24-door Advent calendar, countdown to Christmas Eve, falling snow, holiday menu and a cookie baking checklist",
      "🍪 5 new Christmas recipes: Butterbredle, Spritzgebäck, Christstollen, Kinderpunsch (with Glühwein version) and Heiligabend-Würstle mit Kartoffelsalat",
      "⚖️ Kitchen calculator (cups ↔ grams per ingredient, °C ↔ °F, pan size converter, German → US ingredient swaps) and 💘 recipe swipe; new 🎄 „O Tannenbaum“ timer bell"
    ]
  },
  {
    version: "2.79.0",
    date: "2026-12-21",
    at: "2026-12-21T05:50:00Z",
    title: "Funnier lines and a new Slang dialect",
    changes: [
      "💬 Skat v1.38.0 and Doppelkopf v1.18.0: lots of new funny lines for Andy and Melli, plus a new dialect 'Slang 😎' (Sheesh, Digga, GOAT …)",
      "🃏 Schafkopf, 66, 20 ab, Mau-Mau: Andy, Kalle and Melli now talk – greetings, trick comments, wins and losses, Mau-Mau teasing on 7 and 8; switch 'Sprüche' and 'Slang' in ☰"
    ]
  },
  {
    version: "2.78.0",
    date: "2026-12-21",
    at: "2026-12-21T04:58:00Z",
    title: "Card games: sound, beach towel table, 20 ab rules",
    changes: [
      "🔊 Schafkopf, 66, 20 ab and Mau-Mau now sound like Skat: card snaps from the player's side, shuffling, trick sweep, win/lose jingles, waves and gulls, and Andy, Kalle and Melli speak their calls (each switchable in ☰)",
      "🎨 Beach-towel play mat, cards dealt one by one from the dealer, the winning card glows, pulsing turn ring, +/− points float up, confetti when you win",
      "🔻 20 ab: clubs trump means everyone plays (hearts still doubles); first decide, then swap",
      "🐞 Mau-Mau: you can pass when the stack is empty; smarter Wenz and Solo bidding; 10,000 computer test games without errors"
    ]
  },
  {
    version: "2.77.1",
    date: "2026-12-21",
    at: "2026-12-21T04:41:00Z",
    title: "20 ab: trump from the first three cards",
    changes: [
      "🔻 20 ab: everyone first gets 3 cards, the trump maker chooses from those 3, then 2 more cards (3 + 2 instead of 2 + 3)"
    ]
  },
  {
    version: "2.77.0",
    date: "2026-12-20",
    at: "2026-12-21T04:34:00Z",
    title: "Four new card games: Schafkopf, 66, 20 ab, Mau-Mau",
    changes: [
      "🐑 Schafkopf am Strand: Sauspiel (call an ace, secret partner), Wenz and Solo against Andy, Kalle and Melli, with Laufende, Schneider and Schwarz",
      "6️⃣ 66 am Strand: two players against Melli – trump-9 swap, 20/40 marriages, closing the talon, Bummerl to 7",
      "🔻 20 ab am Strand: choose trump from two cards, stay in or drop out, swap up to 3 cards, hearts doubles – first to 0 wins",
      "🃏 Mau-Mau am Strand: 7 draw two (stackable), 8 skip, Bube wishes a suit, don't forget to tap 'Mau!'",
      "All four on the same beach table (karten/), with rules, tips and running scores; the self-test now plays them too"
    ]
  },
  {
    version: "2.76.4",
    date: "2026-12-20",
    at: "2026-12-20T18:55:00Z",
    title: "Skat & Doppelkopf: review tips fixed and smarter",
    changes: [
      "💡 Skat v1.37.3 and Doppelkopf v1.17.3: the suggested card in the review no longer overlaps the trick above, red suits are red, and two more reasons (card could not win when you played it; partner would have won anyway)"
    ]
  },
  {
    version: "2.76.3",
    date: "2026-12-20",
    at: "2026-12-20T18:40:00Z",
    title: "Skat & Doppelkopf: review explains the AI's card",
    changes: [
      "💡 Skat v1.37.2 and Doppelkopf v1.17.2: in 'Alle Stiche', each 'Die KI hätte hier … gespielt' now says why (won the trick, saved points, second round of a suit gets trumped, pull trumps, add points for your partner …)"
    ]
  },
  {
    version: "2.76.2",
    date: "2026-12-20",
    at: "2026-12-20T01:30:00Z",
    title: "CookingMaster: Peter's Apfelkuchen",
    changes: [
      "🍎 CookingMaster v1.15.1: new recipe Peter's Apfelkuchen, an apple crumble cake for a 26 cm springform, under Süße Leckerli, typed up from Peter's recipe sheet"
    ]
  },
  {
    version: "2.76.1",
    date: "2026-12-19",
    at: "2026-12-19T17:30:00Z",
    title: "Skat & Doppelkopf review: smarter announcements, readable plates",
    changes: [
      "🧠 Doppelkopf v1.17.1: the AI announces Re and Kontra only with a really strong hand (Kontra success about 80 % instead of 58 %)",
      "📱 Skat v1.37.1: name plates in portrait shorten the status first ('Vorhand') instead of shrinking it to tiny text",
      "1️⃣ Both games show 'Spiel 1' instead of 'Spiel 0' before the first game"
    ]
  },
  {
    version: "2.76.0",
    date: "2026-12-19",
    at: "2026-12-19T16:50:00Z",
    title: "Superlearning: German memory tricks",
    changes: [
      "🇩🇪 Superlearning v1.12.0: picture words in German, English or both, also in the daily workout",
      "🎵 Number rhymes (eins – Heinz, zwei – Brei…), number shapes and 16 German date verses",
      "🎮 Two new games: rhymes & shapes and date verses"
    ]
  },
  {
    version: "2.75.0",
    date: "2026-12-19",
    at: "2026-12-19T16:35:00Z",
    title: "Superlearning: faces match the names",
    changes: [
      "🙂 Superlearning v1.11.1: in Names & faces, men's names get a man's face and women's names a woman's face",
      "🔤 The four answer choices always match the face's gender"
    ]
  },
  {
    version: "2.74.0",
    date: "2026-12-19",
    at: "2026-12-19T07:00:00Z",
    title: "CookingMaster: everything in English",
    changes: [
      "🇺🇸 CookingMaster v1.15.0: English mode is complete. All 188 recipe descriptions and cooking steps are in English now",
      "📚 The guides, Halberstung, Helga's glossary, shopping help, preserving tips, the family quiz and the version history are English too",
      "⏱️ Timers and °C/°F conversion work in the English steps, and read-aloud speaks English"
    ]
  },
  {
    version: "2.73.0",
    date: "2026-12-19",
    at: "2026-12-19T06:50:00Z",
    title: "Superlearning: memory workout, names and memory palace",
    changes: [
      "💪 Superlearning v1.11.0: a daily 5-minute memory workout (numbers, words, names, order) with its own streak",
      "🙂 Names & faces trainer: meet made-up people with a picture for each name, or save the people you really meet",
      "🏰 Memory palace: build a route through your own home, place things along it and walk it back, also for your own lists"
    ]
  },
  {
    version: "2.72.0",
    date: "2026-12-19",
    at: "2026-12-19T06:45:00Z",
    title: "CookingMaster: shopping list from your recipes, better cook mode",
    changes: [
      "🛒 Pick several recipes on the shopping list page, set the servings, and get one merged list sorted by store aisle, with which recipe each item is for",
      "👨‍🍳 Cook mode keeps the screen on even after you switch apps, has A−/A+ for bigger text, big timer buttons for every time in a step, quick timers and swipe to the next step",
      "🇺🇸 Works in German, Badisch and English"
    ]
  },
  {
    version: "2.71.0",
    date: "2026-12-19",
    at: "2026-12-19T05:47:00Z",
    title: "Podcasts: Apple button opens the show",
    changes: [
      "🎵 The Apple button on 232 podcast cards now opens the show's own Apple Podcasts page (newest episodes first) instead of a search",
      "🌐 Those cards keep their Website button next to it",
      "🔎 Shows that couldn't be matched for sure still open an Apple search"
    ]
  },
  {
    version: "2.70.0",
    date: "2026-12-19",
    at: "2026-12-19T05:00:00Z",
    title: "CookingMaster in English",
    changes: [
      "🇺🇸 CookingMaster v1.13.0: English mode – tap the 🇩🇪 button at the top until it shows 🇺🇸 (German → Baden dialect → English)",
      "Menus, buttons, recipe names and ingredients switch to English; recipe steps and long guides stay German for now"
    ]
  },
  {
    version: "2.69.0",
    date: "2026-12-19",
    at: "2026-12-19T03:20:00Z",
    title: "CookingMaster: share button",
    changes: [
      "📤 CookingMaster v1.12.0: new share button at the top – send the app, or the recipe or page you're on, by WhatsApp, SMS, email, link or QR code",
      "📤 Also under Mehr → App teilen"
    ]
  },
  {
    version: "2.68.0",
    date: "2026-12-19",
    at: "2026-12-19T02:30:00Z",
    title: "CookingMaster: shopping helper for Tempe, Arizona recipes, tidier menus",
    changes: [
      "🛒 CookingMaster v1.11.0: the shopping list is now sorted by store aisle and tells you where to buy each aisle in San Diego, Tempe AZ or Sinzheim",
      "🌵 New shopping guide for Tempe and the East Valley (German Sausage Co., farmers markets, Food City, Lee Lee, Sprouts …)",
      "🌵 New Arizona section with 12 recipes: Sonoran Hot Dog, Chimichanga, Green Chile Stew, Cheese Crisp, prickly pear lemonade, Hatch-Chili-Kässpätzle and more",
      "✨ Simpler home page and the 'Mehr' page sorted into topics"
    ]
  },
  {
    version: "2.67.0",
    date: "2026-12-19",
    at: "2026-12-19T02:10:00Z",
    title: "Superlearning: remember numbers and dates",
    changes: [
      "🔢 Superlearning v1.10.0: new 'Numbers & dates' area. Learn the Major System sound code and 100 picture words (German or English) with short games",
      "🎂 Save birthdays of your people, see who's next and practice them; plus a famous birthdays game",
      "📞 Learn phone numbers by heart, 🏛️ history dates game with 83 events, ⚡ number sprint and a number-to-pictures converter"
    ]
  },
  {
    version: "2.66.0",
    date: "2026-12-18",
    at: "2026-12-19T01:30:00Z",
    title: "Skat & Doppelkopf: solo practice, counting practice, self-test",
    changes: [
      "🎯 Doppelkopf v1.17.0: practise Damensolo, Bubensolo or Fleischloser with a fitting hand (menu → Solo üben); practice games don't count",
      "🧮 Skat v1.37.0 and Doppelkopf: counting practice – a short question about unseen trumps or your party's points after a few tricks, with a hit rate",
      "📱 Skat: name plates no longer overlap on small phones or in portrait",
      "🧪 Behind the scenes: shared code for both games (shared/) and an automatic self-test that plays hundreds of games before an update"
    ]
  },
  {
    version: "2.65.0",
    date: "2026-12-19",
    at: "2026-12-19T01:45:00Z",
    title: "Hamfests: 2027 dates",
    changes: [
      "🎪 Hamfests list refreshed for 2027: Quartzfest, Thunderbird (Glendale), HamCation, Yuma (now confirmed Feb 26-27), Visalia DX Convention, Scottsdale, Hamvention, HAM RADIO Friedrichshafen, Field Day, Camarillo Micro Expo and Southern Arizona Hamfest",
      "📅 Pacificon, HamTastic San Diego and SuperFest have not set 2027 dates yet; they'll be added once announced"
    ]
  },
  {
    version: "2.64.5",
    date: "2026-12-18",
    at: "2026-12-18T22:40:00Z",
    title: "Skat & Doppelkopf: game help, partner badge, fair Zocker",
    changes: [
      "ⓘ Skat v1.36.6: tap the game in the middle for an explanation (trumps, suits, base value), like in Doppelkopf",
      "🎲 Skat: 'Zocker' AI characters no longer call random Kontra/Re; they just need a slightly weaker hand",
      "🤝 Doppelkopf v1.16.2: your partner gets a 🤝 on their name plate once known"
    ]
  },
  {
    version: "2.64.4",
    date: "2026-12-16",
    at: "2026-12-16T23:59:00Z",
    title: "Morse trainer works offline again",
    changes: [
      "📡 Fix: every hub update wiped the saved copies of the other apps on this site, so Dit Dah Dojo (and Superlearning) failed without signal. The hub now only clears its own old copies. Open the Morse trainer once with signal and it works offline again"
    ]
  },
  {
    version: "2.64.3",
    date: "2026-12-16",
    at: "2026-12-16T17:30:00Z",
    title: "Doppelkopf: see who you play with",
    changes: [
      "👥 Doppelkopf v1.16.1: the top-left line names your partner once known (e.g. 'Kontra mit Melli') and is no longer cut to 'Wolf …'"
    ]
  },
  {
    version: "2.64.2",
    date: "2026-12-15",
    at: "2026-12-15T18:30:00Z",
    title: "Doppelkopf 1.16.0: smarter hard AI",
    changes: [
      "🧠 Doppelkopf on Schwer: the AI uses what announcements reveal (Re = holds a Kreuz-Dame, Kontra = none) when it guesses the other hands, and tries about twice as many card layouts per move"
    ]
  },
  {
    version: "2.64.1",
    date: "2026-12-15",
    at: "2026-12-15T17:50:00Z",
    title: "Claude 3D Print button",
    changes: [
      "🖨️ New app button Claude 3D Print: one page with Box Forge, print3d (Claude Code skill that makes Bambu Studio 3MF projects) and Kiln (MCP server that designs, slices and runs prints), with install lines and links"
    ]
  },
  {
    version: "2.64.0",
    date: "2026-12-15",
    at: "2026-12-15T17:40:00Z",
    title: "Trail Picker, Tide Wolf and Box Forge buttons",
    changes: [
      "🎯 Trail Picker on the San Diego and Tempe Mountain Biking and Hiking pages: pick MTB, Hike or Both and a day, tap Suggest tours and get the 5 best trails for the season and the live forecast",
      "🌧️ It knows heat, rain, snow in the mountains, wind and mud after rain (many San Diego trails close until they dry)",
      "🗺️ Each tour has the reasons, a start-time tip on hot days, directions and trail info",
      "🐺 New app buttons: Tide Wolf and Box Forge"
    ]
  },
  {
    version: "2.63.15",
    date: "2026-12-13",
    at: "2026-12-13T18:40:00Z",
    title: "Skat: never Kontra with one trump",
    changes: [
      "🛡️ Skat v1.36.5: the AI never calls Kontra with only one trump, and on Easy the declarer no longer says Re at random"
    ]
  },
  {
    version: "2.63.14",
    date: "2026-12-13",
    at: "2026-12-13T18:40:00Z",
    title: "Skat: replay Ramsch, smarter Kontra",
    changes: [
      "🔁 Skat v1.36.4: 'Spiel wiederholen' on the Ramsch result too (same cards, Ramsch again, doesn't count)",
      "🃏 The Ramsch result shows the Skat cards again",
      "🧠 Andy and Melli only say Kontra with a hand that really threatens the declarer; no more random Kontra on Leicht"
    ]
  },
  {
    version: "2.63.13",
    date: "2026-12-13",
    at: "2026-12-13T18:30:00Z",
    title: "Superlearning 1.9.1: answers no longer cut off in car mode",
    changes: [
      "🚗 Car mode waits about a second after each spoken answer before the mic or the next card starts, so the end of the answer isn't clipped on CarPlay or Bluetooth"
    ]
  },
  {
    version: "2.63.12",
    date: "2026-12-08",
    at: "2026-12-11T20:51:00Z",
    title: "CookingMaster 1.10.0: Glocken & Klingeln",
    changes: [
      "🔔 11 Glocken zur Auswahl (Koch-Musik und 🔊-Menü): Kirchenglocke, Turmuhr-Gong, Kuhglocke, Küchenwecker, Fahrradklingel, Hotelglocke, Glockenspiel, Schlittenglöckle, Klangschale, Fröschedorf-Glöckle",
      "⏰ Der Timer läutet mit deiner Lieblingsglocke, danach bellt Chef Wulf"
    ]
  },
  {
    version: "2.63.11",
    date: "2026-12-10",
    at: "2026-12-10T09:40:00Z",
    title: "Skat: remaining cards stay visible",
    changes: [
      "👀 Skat v1.36.3: when someone takes all remaining tricks, everyone's remaining cards stay face-up for a few seconds"
    ]
  },
  {
    version: "2.63.10",
    date: "2026-12-10",
    at: "2026-12-10T09:30:00Z",
    title: "Skat: no conceding after Kontra",
    changes: [
      "🐞 Skat v1.36.2: the AI defenders no longer offer to concede after one of them called Kontra"
    ]
  },
  {
    version: "2.63.9",
    date: "2026-12-10",
    at: "2026-12-10T09:20:00Z",
    title: "Skat: Sächsische Spitze sorted from the deal",
    changes: [
      "🎯 Skat v1.36.1: in Sächsische Spitze practice the hand is sorted in Sächsische Spitze order right from the deal"
    ]
  },
  {
    version: "2.63.8",
    date: "2026-12-10",
    at: "2026-12-10T08:55:00Z",
    title: "Skat: practise Sächsische Spitze",
    changes: [
      "🎯 Skat v1.36.0: Menu → Extras → Sächs. Spitze üben. Every game becomes a Sächsische Spitze with a fitting hand and no bidding; play it yourself, defend, or take turns. Practice games don't count"
    ]
  },
  {
    version: "2.63.7",
    date: "2026-12-08",
    at: "2026-12-10T08:08:00Z",
    title: "CookingMaster 1.9.5: Knöpfe auf allen Handys",
    changes: [
      "📱 Fix: Ohne Sprachausgabe (WhatsApp-/Samsung-Browser) blieben alle Knöpfe hängen – jetzt läuft alles, nur eben ohne Stimme",
      "🔇 Sound und Stimme können keinen Knopf mehr blockieren"
    ]
  },
  {
    version: "2.63.6",
    date: "2026-12-09",
    at: "2026-12-09T16:35:00Z",
    title: "Doppelkopf: tap the game name for an explanation",
    changes: [
      "ⓘ Doppelkopf v1.15.3: tap the game name in the middle (e.g. Bubensolo) and a box explains the game, its trumps and suits",
      "🏷️ The game isn't shown twice top-left any more, and the top-left labels no longer run into Andy's name plate"
    ]
  },
  {
    version: "2.63.5",
    date: "2026-12-09",
    at: "2026-12-09T16:20:00Z",
    title: "Skat & Doppelkopf: tap to zoom results",
    changes: [
      "🔍 Skat v1.35.3 and Doppelkopf v1.15.2: tap the result window to zoom in (it scrolls then), tap again to shrink it back"
    ]
  },
  {
    version: "2.63.4",
    date: "2026-12-09",
    at: "2026-12-09T10:30:00Z",
    title: "App buttons: long names fit",
    changes: [
      "📐 Long app names like CookingMaster and Superlearning shrink to fit their button instead of running over the edge, also with larger iPhone text"
    ]
  },
  {
    version: "2.63.3",
    date: "2026-12-08",
    at: "2026-12-09T05:26:00Z",
    title: "CookingMaster 1.9.4: Badische Linsensuppe",
    changes: [
      "🍲 Neues Rezept: Badische Linsensuppe (mit US-Einkaufstipps)",
      "🔎 Suche findet Wörter in jeder Reihenfolge, auch badisch/badische",
      "➕ Nichts gefunden? Knopf legt es direkt als eigenes Rezept an"
    ]
  },
  {
    version: "2.63.2",
    date: "2026-12-08",
    at: "2026-12-08T18:00:00Z",
    title: "Skat: no doubled game label",
    changes: [
      "🏷️ Skat v1.35.2: once a game is announced, it's shown only in the middle pill and the declarer's chip, not again top-left; the top-left label (bidding, Ramsch, Bock) no longer runs into Andy's name plate"
    ]
  },
  {
    version: "2.63.1",
    date: "2026-12-08",
    at: "2026-12-08T17:55:00Z",
    title: "Skat & Doppelkopf: game mode always visible",
    changes: [
      "🏷️ Skat v1.35.1 and Doppelkopf v1.15.1: the top-left label always shows what is being played (bidding, Ramsch, game and declarer, solo, Bock)",
      "📐 Result window scales to fit completely in landscape"
    ]
  },
  {
    version: "2.63.0",
    date: "2026-12-08",
    at: "2026-12-08T17:45:00Z",
    title: "Skat & Doppelkopf: easier to read on phones",
    changes: [
      "👓 Skat v1.35.0 and Doppelkopf v1.15.0: big cards, hand in two rows, high contrast, last trick shown big, AI voices announce played cards",
      "📱 Landscape: bigger trick cards"
    ]
  },
  {
    version: "2.62.0",
    date: "2026-12-08",
    at: "2026-12-08T17:40:00Z",
    title: "Superlearning: stats, quick quiz, own decks, sleep & focus sounds",
    changes: [
      "🚀 Superlearning Alpha v1.9.0: due cards come first in quiz, type and car mode; a progress page with streaks, reviews per day and accuracy per subject; offline car mode that saves 150 new cards before a drive; a 10-card quick quiz; make your own deck by pasting a list or CSV; one-tap sleep, nap, unwind, focus and deep-work sounds"
    ]
  },
  {
    version: "2.61.19",
    date: "2026-12-08",
    at: "2026-12-08T10:21:00Z",
    title: "CookingMaster 1.9.3: Wetter in °C und °F",
    changes: [
      "🌡️ Das Wetter auf der Startseite zeigt jetzt immer Celsius und Fahrenheit"
    ]
  },
  {
    version: "2.61.18",
    date: "2026-12-08",
    at: "2026-12-08T10:07:00Z",
    title: "CookingMaster 1.9.2: Demo-Video mit Ton",
    changes: [
      "🔊 Das Demo-Video spielt jetzt Polka, und Chef Wulf sagt jede Folie an"
    ]
  },
  {
    version: "2.61.17",
    date: "2026-12-08",
    at: "2026-12-08T10:05:00Z",
    title: "CookingMaster 1.9.1: Erbse-Bohne-Linse-Lied",
    changes: [
      "🫘 Neues Lied in der Koch-Musik: Kinderreim + badische Strophe, Chef Wulf singt vor (Karaoke)",
      "▶️ Zwei YouTube-Videos zum Lied, auch unter Links",
      "🍲 Linsen-, Bohnen- und Erbsenrezepte verlinken aufs Lied"
    ]
  },
  {
    version: "2.61.16",
    date: "2026-12-08",
    at: "2026-12-08T10:00:00Z",
    title: "CookingMaster 1.9.0: Badische Vorführung",
    changes: [
      "🎬 Neue Diashow #/tour: 13 Folien uff Badisch, Chef Wulf liest vor, mit Polka-Musik",
      "📹 Kurzes Demo-Video der wichtigsten Funktionen",
      "🏠 Link auf der Startseite: Neu hier?"
    ]
  },
  {
    version: "2.61.15",
    date: "2026-12-08",
    at: "2026-12-08T09:52:00Z",
    title: "CookingMaster: friendlier invite link",
    changes: [
      "👋 CookingMaster v1.8.1: invite links now open the start page with a welcome – who invited you, a name field and the best places to start"
    ]
  },
  {
    version: "2.61.14",
    date: "2026-12-08",
    at: "2026-12-08T09:41:00Z",
    title: "CookingMaster: version, history & feedback",
    changes: [
      "ℹ️ CookingMaster v1.8.0: version number on every start page, full version history, and a feedback box for ideas, recipe wishes, bugs and praise – your kitchen can vote with 👍"
    ]
  },
  {
    version: "2.61.13",
    date: "2026-12-08",
    at: "2026-12-08T09:38:00Z",
    title: "CookingMaster: private family photo album",
    changes: [
      "📸 CookingMaster v1.7.0: private Familien-Fotoalbum – upload many pictures at once (shrunk to low-res, still frame from videos), sort by occasion, share only with your kitchen – never on the public site"
    ]
  },
  {
    version: "2.61.12",
    date: "2026-12-08",
    at: "2026-12-08T09:36:00Z",
    title: "CookingMaster: Koch-Musik & Badisch",
    changes: [
      "🎶 CookingMaster v1.6.0: Koch-Musik – SWR1, SWR3, Radio Regenbogen, Rock Antenne, 80s Hi-NRG and SWR4 Baden Radio (from WRadio), add your own stations; keeps playing while you browse recipes",
      "🟨🟥 Badisch mode: tap the flag in the header and the whole site – and the read-aloud voice – schwätzt Badisch"
    ]
  },
  {
    version: "2.61.11",
    date: "2026-12-08",
    at: "2026-12-08T09:25:00Z",
    title: "CookingMaster: Backen & Süße Leckerli",
    changes: [
      "🍞 CookingMaster v1.5.0: new section Backen – our family Vollkornbrot (6 loaves, 2 weeks in the fridge), Sonntagsbrötchen, Roggenmischbrot, homemade sourdough, Dinkel, Körner, Zwiebel and Kartoffelbrot, quick Quarkbrötchen",
      "🍰 New section Süße Leckerli – Badische Herrencreme, Rote Grütze, Käsekuchen, Bienenstich, versunkener Apfelkuchen, Bratäpfel, Vanillekipferl, Zimtsterne, Donauwelle, Eierlikörkuchen, Schokopudding – plus all sweets from the other kitchens"
    ]
  },
  {
    version: "2.61.10",
    date: "2026-12-08",
    at: "2026-12-08T09:21:00Z",
    title: "CookingMaster: Tessiner Lauchsuppe & Lasagne photos",
    changes: [
      "🥣 CookingMaster v1.4.3: Helga's Tessiner Lauchsuppe (now 37 recipes) and real photos for her Lasagne, layer by layer"
    ]
  },
  {
    version: "2.61.9",
    date: "2026-12-08",
    at: "2026-12-08T09:19:00Z",
    title: "CookingMaster: Helga's Lasagne",
    changes: [
      "🍝 CookingMaster v1.4.2: Helga's Lasagne joins her cookbook (now 36 recipes)"
    ]
  },
  {
    version: "2.61.8",
    date: "2026-12-08",
    at: "2026-12-08T09:07:00Z",
    title: "CookingMaster: Winzer in Sinzheim",
    changes: [
      "🍷 CookingMaster v1.4.1: Winzer in Sinzheim – Weingut Kopp, Weingut Liebich and Weingut Angelika Vogel, plus neighbours in Neuweier and Bühl; Helga's recipes now suggest her Lieblingswein from Ebenung"
    ]
  },
  {
    version: "2.61.7",
    date: "2026-12-08",
    at: "2026-12-08T09:04:00Z",
    title: "CookingMaster: weather, quiz, links & Helga's photo",
    changes: [
      "🌍 CookingMaster v1.4.0: live weather and clocks for San Diego, Kartung and Halberstung on the start page – with what everyone is eating right now",
      "🧠 Big family quiz: 36 questions about Halberstung, Helga's kitchen, Baden, Schwaben, Bayern, San Diego and cooking",
      "🔗 Links & videos page, plus a ▶️ YouTube button on every recipe",
      "👵 Helga's photo on her page, tile and icons"
    ]
  },
  {
    version: "2.61.6",
    date: "2026-12-08",
    at: "2026-12-08T09:00:00Z",
    title: "CookingMaster: Helga's cookbook is here!",
    changes: [
      "👵 CookingMaster v1.3.0: 35 recipes from Helga's cookbook in her own words – Rahmblättle, Saure Rüben, Spargel-Spezial, Zwiebelschnitzel, Sauerbraten and more – with Chef Wulf jokes and San Diego tips",
      "📖 Helgas Lexikon explains Wella, Sicomatic, Jena-Schüssel & Co. for San Diego",
      "🏡 Einkaufen in Sinzheim now includes the Dorfladen Leiberstung"
    ]
  },
  {
    version: "2.61.5",
    date: "2026-12-08",
    at: "2026-12-08T08:52:00Z",
    title: "CookingMaster: season calendar for Sinzheim",
    changes: [
      "🍓 CookingMaster v1.2.2: Saison in Sinzheim – what's fresh each month around Sinzheim, Bühl and the Rhine plain (Spargel, Bühler Zwetschgen, Keschde …), with local tips and matching recipes; browse any month in both calendars"
    ]
  },
  {
    version: "2.61.4",
    date: "2026-12-08",
    at: "2026-12-08T08:22:00Z",
    title: "CookingMaster: shopping in Sinzheim & family places",
    changes: [
      "🐸 CookingMaster v1.2.1: new shopping guide for Sinzheim – Friday market, farm shop, EDEKA with regional goods, Weingut Kopp, yearly markets, and what you may take home to San Diego",
      "👨‍👩‍👧 Family and friends can add their own favourite shops and markets – shared in your kitchen, with a map link"
    ]
  },
  {
    version: "2.61.3",
    date: "2026-12-08",
    at: "2026-12-08T07:45:00Z",
    title: "CookingMaster: Helga, friends' recipes & cooking together",
    changes: [
      "👵 CookingMaster v1.2.0: new section Helgas Leckereien – ready for Helga's cookbook",
      "➕ Upload your own recipes (with photo); friends in your kitchen see them and can save them",
      "🗳️ Propose what to cook next and vote with 👍",
      "🎡 Rezept-Roulette, 🧺 Mystery-Korb challenge and 📸 Koch-Duell with photo voting",
      "👨‍🍳 Live cook-along shows each cook's step, emoji reactions fly across all phones, and the host's timers run everywhere"
    ]
  },
  {
    version: "2.61.2",
    date: "2026-12-07",
    at: "2026-12-08T07:45:00Z",
    title: "CookingMaster: the real Halberstung frog",
    changes: [
      "🐸 CookingMaster v1.1.1: Wolfgang's Halberstung frog with the gold chain is now the logo – he hops on the home page, on the Halberstung tile and page, and jumps and quaks when you tap him"
    ]
  },
  {
    version: "2.61.1",
    date: "2026-12-07",
    at: "2026-12-08T07:50:00Z",
    title: "CookingMaster: Halberstung & preserving",
    changes: [
      "🐸 CookingMaster v1.1: Halberstung page (the Fröschedorf near Baden-Baden) with a frog chef, local facts, link to sinzheim.de and new Fröschle-Spätzle",
      "🫙 New Haltbar machen section: canning (USDA-safe), fermenting, freezing, drying and pickling"
    ]
  },
  {
    version: "2.61.0",
    date: "2026-12-07",
    at: "2026-12-08T07:30:00Z",
    title: "New: Wolfs CookingMaster cookbook",
    changes: [
      "🐺 Wolfs CookingMaster: 25 badische, 25 schwäbische and 25 bayrische recipes plus Mexican, Spanish, French, smoothies and dog treats, with Chef Wulf the cooking dog",
      "🇺🇸 Cups/oz/°F or grams/°C, San Diego shopping tips and US substitutes for every recipe, scalable servings",
      "🔊 Read-aloud cook mode with voice control and timers, background music, and your own dog's recorded bark",
      "👥 Cooking log with photos, ratings and badges; friend kitchens with chat, shared ratings and live cook-along; downloads (PDF, text, calendar, whole cookbook)",
      "🎓 Kochschule with quizzes, history, organic & health, label decoder, money saver, herb garden, season calendar, fridge check, week planner, party planner, food news"
    ]
  },
  {
    version: "2.60.2",
    date: "2026-12-07",
    at: "2026-12-07T17:00:00Z",
    title: "Superlearning: car mode shuffles every time",
    changes: [
      "🔀 Superlearning Alpha v1.8.1: car mode shuffles the cards every time, so the order never repeats, and similar cards no longer come right after each other"
    ]
  },
  {
    version: "2.60.1",
    date: "2026-12-07",
    at: "2026-12-07T15:40:00Z",
    title: "Skat & Doppelkopf: card magnifier",
    changes: [
      "🔎 Skat v1.34.0 and Doppelkopf v1.14.0: tap any card on the table or in a result to see it big; press and hold a hand card to peek; bigger cards in the review"
    ]
  },
  {
    version: "2.60.0",
    date: "2026-12-06",
    at: "2026-12-06T22:50:00Z",
    title: "Superlearning: silent car mode",
    changes: [
      "📖 Superlearning Alpha v1.8.0: silent car mode with no voice and no taps. It shows the question, waits, shows the answer and moves on. Pick a subject with one tap for a mix of 100+ cards; new cards load by themselves when all are done"
    ]
  },
  {
    version: "2.59.0",
    date: "2026-12-06",
    at: "2026-12-06T04:30:00Z",
    title: "Skat & Doppelkopf: league, review, characters",
    changes: [
      "🃏 Doppelkopf v1.13.0: five players against the AI (the dealer sits out), Armut and Pflichtsolo online, daily challenge, statistics",
      "🔍 Skat v1.33.0 and Doppelkopf: review after every game shows where the AI would have played differently",
      "🏆 League across all game nights with player of the month; the scorekeeper can add nights too",
      "🎭 AI characters (careful, normal, gambler), 🎨 card backs, table tops, night mode, 😂 emoji reactions online"
    ]
  },
  {
    version: "2.58.0",
    date: "2026-12-05",
    at: "2026-12-05T23:40:00Z",
    title: "Superlearning: version and history at the top",
    changes: [
      "🆕 Superlearning Alpha v1.7.0: the version now shows at the top of the app. Tap it for a “What's new” list of every update; a dot marks an update you have not looked at yet"
    ]
  },
  {
    version: "2.57.2",
    date: "2026-12-05",
    at: "2026-12-05T23:20:00Z",
    title: "Superlearning: car mode voice fix",
    changes: [
      "🔊 Superlearning Alpha v1.6.2: car mode speaks with the device voice again by default (the online voice stayed silent on some iPhones). Online voice and CarPlay fix stay as options to try, and both now switch to the device voice right away if they fail"
    ]
  },
  {
    version: "2.57.1",
    date: "2026-12-05",
    at: "2026-12-05T23:10:00Z",
    title: "Superlearning: car mode voice through CarPlay",
    changes: [
      "🚘 Superlearning Alpha v1.6.1: in car mode the voice can now come through CarPlay and Bluetooth. New “Voice output” setting: online voice played like music (default on iPhone), a CarPlay trick for the device voice that works offline, or the device voice as before; the test button uses your choice"
    ]
  },
  {
    version: "2.57.0",
    date: "2026-12-05",
    at: "2026-12-05T21:45:00Z",
    title: "Superlearning: Ham Radio Academy",
    changes: [
      "📻 Superlearning Alpha v1.6.0: all official US amateur radio exam questions – Technician (2026–2030 pool, 409), General (2023–2027, 423) and Amateur Extra (2024–2028, 599), with the figures and the latest errata",
      "📝 Practice exams like the real test (one question per group, 35 or 50 questions, pass mark shown), PASS stamp, practice certificate and results per topic",
      "🧠 Learn by topic with instant feedback, FCC rule links, Morse code beeps for right answers, mistakes list, readiness meter, a practice call sign spoken in the phonetic alphabet, and hands-free study in car mode"
    ]
  },
  {
    version: "2.56.1",
    date: "2026-12-05",
    at: "2026-12-05T21:30:00Z",
    title: "Skat & Doppelkopf: scorekeeper, house rules, learning mode and more",
    changes: [
      "✍️ Scorekeeper for real-card game nights (Skat with Seeger-Fabian, Doppelkopf for 4 or 5 players): enter games, totals are worked out automatically, print or share",
      "🏠 Doppelkopf v1.12.0: new house rules Schweinchen, Armut, Bock rounds and compulsory solo; badges show solo type, wedding, poverty and pigs",
      "🎓 Learning mode in both games: after your move the coach explains what would have been better",
      "🎙️ Doppelkopf: record your own voices; 📲 home-screen hint, app icon and offline play; 🔁 guests rejoin the table automatically after a reload"
    ]
  },
  {
    version: "2.56.0",
    date: "2026-12-05",
    at: "2026-12-05T20:30:00Z",
    title: "Superlearning: daily challenge, focus timer, calendar and an audit",
    changes: [
      "⚡ Superlearning Alpha v1.5.0: a daily challenge with 10 cards, your mistakes first, bonus XP and its own streak",
      "🍅 Focus timer (pomodoro): 15 to 45 minutes of learning with baroque music, a singing bowl at the switch and a breathing or rest break; a live countdown in the top bar",
      "📅 Learning calendar for the last 16 weeks, keyboard shortcuts on the PC (press ?)",
      "🔍 Audit fixes: the screen no longer zooms out on small iPhones, streaks and daily goals now roll over at your local midnight instead of UTC, a broken streak shows 0, backups are checked before they replace your progress, a warning when storage is full, Surprise me can be cancelled, switches are announced to screen readers, visible keyboard focus and calmer confetti with reduced motion"
    ]
  },
  {
    version: "2.55.0",
    date: "2026-12-04",
    at: "2026-12-05T05:40:00Z",
    title: "Superlearning: back button, summaries, learn only what failed",
    changes: [
      "‹ Superlearning Alpha v1.4.0: a back button in the top bar on every screen, also works with the phone's back gesture and Escape; ↩ go back to the previous card while learning",
      "🎯 Learn only what failed: every wrong answer (learn, quiz, typing, blitz, car) goes on a mistakes list per deck and leaves it after two right answers. Drill it from Home, the deck page, the summary or hands-free in car mode",
      "📊 New session summary with score ring, right and wrong, time, seconds per card, XP and comparison to last time, plus a drive summary after car mode and your recent sessions per deck"
    ]
  },
  {
    version: "2.54.0",
    date: "2026-12-04",
    at: "2026-12-05T03:20:00Z",
    title: "Superlearning: deep meditation",
    changes: [
      "🪷 Superlearning Alpha v1.3.0: eight voice-guided meditations – resonance breathing (6 breaths a minute), cyclic sighing, focus before learning, wakeful rest after learning, body scan, yoga nidra deep rest, loving kindness and a silent timer with bells",
      "🥣 Realistic sounds made live on your device: singing bowls, temple gong, wind chimes, tingsha, wood block, heartbeat, frame drum, water drops and an old clock as metronome, plus tanpura, Om choir, crystal bowls, shruti box and deep earth drones in a stone-hall reverb",
      "🌬️ A breath tone that rises and sinks with your breathing, a dim mode for eyes-closed sessions, and a page explaining the research behind each session"
    ]
  },
  {
    version: "2.53.0",
    date: "2026-12-04",
    at: "2026-12-05T03:30:00Z",
    title: "Superlearning: car mode",
    changes: [
      "🚗 Superlearning Alpha v1.2.0: hands-free car mode reads each card, waits while you think, says the answer and moves on; voice commands, steering wheel and headphone buttons, huge dashboard screen, optional answer-out-loud",
      "🎯 Clearer screen: the subject you're learning is big on top, with one-tap +25, +50 or +100 new cards from the internet; decks grouped by subject and a subject picker",
      "🎙️ Voice studio: natural and premium voices ranked first, previews, female/male filter and warm speaking styles",
      "🎻 One-tap 60 BPM baroque music on home and in car mode, new harpsichord style; card of the day, Surprise me slot machine and new badges"
    ]
  },
  {
    version: "2.52.13",
    date: "2026-12-04",
    at: "2026-12-05T00:35:00Z",
    title: "Skat & Doppelkopf: no more mixing up spades and clubs",
    changes: [
      "🎨 Skat v1.31.3 and Doppelkopf v1.11.3: bigger suit symbols in the card corners, and the four-colour deck is now switched on (♠ green, ♦ orange) – can be turned off under View"
    ]
  },
  {
    version: "2.52.12",
    date: "2026-12-04",
    at: "2026-12-04T22:20:00Z",
    title: "Skat: guests choose their own Schieberamsch cards; 29 more naughty lines",
    changes: [
      "🔀 Skat v1.31.2: in multiplayer Schieberamsch, guests now pick the 2 cards they pass on themselves (the AI used to do it for them)",
      "😈 Skat v1.31.2 and Doppelkopf v1.11.2: 29 new crude naughty lines in German and the dialects"
    ]
  },
  {
    version: "2.52.11",
    date: "2026-12-03",
    at: "2026-12-03T10:40:00Z",
    title: "Skat & Doppelkopf: easier-to-read cards, game badge",
    changes: [
      "🃏 Skat v1.31.1 and Doppelkopf v1.11.1: big, bold card corners that are easy to read even in a tight fan",
      "🏷️ Skat: two circles next to the declarer show the game (♣/♠/♥/♦, G, N) and the bid"
    ]
  },
  {
    version: "2.52.10",
    date: "2026-12-02",
    at: "2026-12-02T19:20:00Z",
    title: "Skat & Doppelkopf: naughty mode round 3 (German only)",
    changes: [
      "😈 Skat v1.31.0 and Doppelkopf v1.11.0: almost 200 new, much cruder naughty-mode lines – German and all dialects only"
    ]
  },
  {
    version: "2.52.9",
    date: "2026-12-02",
    at: "2026-12-02T18:55:00Z",
    title: "Skat multiplayer: Bock/Ramsch for everyone, choose rematch length",
    changes: [
      "🐐🐷 Skat v1.30.4: Bock round, Ramsch, Schieben, Grand Hand etc. are now shown to all multiplayer players, including the 🐐/🐷 strip and 'new Bock round' in the result",
      "🔁 At the end of a list you choose how many games the next list or rematch has (3–36)"
    ]
  },
  {
    version: "2.52.8",
    date: "2026-12-02",
    at: "2026-12-02T18:35:00Z",
    title: "Skat & Doppelkopf: brighter cards",
    changes: [
      "🃏 Skat v1.30.3 and Doppelkopf v1.10.2: whiter card faces, and cards you can't play are only lightly dimmed"
    ]
  },
  {
    version: "2.52.7",
    date: "2026-12-02",
    at: "2026-12-02T17:55:00Z",
    title: "Skat & Doppelkopf: printing inside the Claude app",
    changes: [
      "🖨️ Skat v1.30.2 and Doppelkopf v1.10.1: Print/PDF also works when the game runs inside the Claude app (share menu with Print / Save to Files)"
    ]
  },
  {
    version: "2.52.6",
    date: "2026-12-02",
    at: "2026-12-02T17:40:00Z",
    title: "Skat & Doppelkopf: print buttons, A4 or Letter, Doppelkopf score sheets",
    changes: [
      "🖨️ Doppelkopf v1.10.0: three printable score sheets (Classic, Beach, Tournament) like Skat's",
      "🖨️ Print and PDF buttons for score sheets and cheat sheets; on iPhone they open the share menu with Print / Save to Files",
      "📄 Paper size picked automatically from the device time zone (US Letter in the Americas, otherwise A4), switchable"
    ]
  },
  {
    version: "2.52.5",
    date: "2026-12-02",
    at: "2026-12-02T17:15:00Z",
    title: "Skat: printable score sheets",
    changes: [
      "🖨️ Skat v1.30.0: three printable score sheets (Classic, Beach, Tournament) for Skat nights with up to 4 players, with rules and bid values on top – Menu → Extras"
    ]
  },
  {
    version: "2.52.4",
    date: "2026-12-02",
    at: "2026-12-02T17:00:00Z",
    title: "Fix: cheat sheet showed 'undefined'",
    changes: [
      "📄 Skat v1.29.2 and Doppelkopf v1.9.2: the in-game cheat sheet shows its content again"
    ]
  },
  {
    version: "2.52.3",
    date: "2026-12-02",
    at: "2026-12-02T16:55:00Z",
    title: "Skat & Doppelkopf: feedback by email",
    changes: [
      "✉️ Skat v1.29.1 and Doppelkopf v1.9.1: the feedback panel can now also send an email to Wolfgang"
    ]
  },
  {
    version: "2.52.2",
    date: "2026-12-02",
    at: "2026-12-02T16:45:00Z",
    title: "Skat & Doppelkopf: send feedback",
    changes: [
      "💬 Skat v1.29.0 and Doppelkopf v1.9.0: friends can send bugs, wishes or praise straight from the menu via WhatsApp/SMS/iMessage or copy, with game, version and device attached"
    ]
  },
  {
    version: "2.52.1",
    date: "2026-12-02",
    at: "2026-12-02T16:30:00Z",
    title: "Skat cheat sheet: Spitze & Sächsische Spitze",
    changes: [
      "📄 Skat v1.28.2: the cheat sheet (in the game and as a PDF) now explains Spitze and Sächsische Spitze"
    ]
  },
  {
    version: "2.52.0",
    date: "2026-12-01",
    at: "2026-12-02T03:30:00Z",
    title: "Superlearning: card library",
    changes: [
      "📚 Superlearning Alpha v1.1.0: new card library with 46 free decks (908 cards) in 12 subjects: languages, science, math, geography, history, coding, electronics, radio & flying, music & art, body & health and fun",
      "🎲 12 endless practice decks with a fresh set every time: times tables, mental math, percent, Roman numerals, binary, hex, unit conversions, time math and Ohm's law",
      "🌐 More free online sources: The Trivia API (10 topics), Wikidata (elements, currencies, languages, books, films, paintings, cities) and 24 Open Trivia DB topics, plus search, subject filters, preview and a daily Brain buffet"
    ]
  },
  {
    version: "2.51.19",
    date: "2026-12-01",
    at: "2026-12-02T03:00:00Z",
    title: "Skat & Doppelkopf: settings keep their scroll position",
    changes: [
      "📜 Skat v1.28.1 and Doppelkopf v1.8.1: tapping a setting no longer jumps the menu back to the top"
    ]
  },
  {
    version: "2.51.18",
    date: "2026-12-01",
    at: "2026-12-02T01:00:00Z",
    title: "Skat & Doppelkopf: speech bubbles toggle, tidier menu",
    changes: [
      "💬 Skat v1.28.0 and Doppelkopf v1.8.0: speech bubbles can be turned off (characters just talk); announcements stay visible",
      "▶ Big 'Continue' button at the bottom of the menu, always in view; the other buttons are no longer red"
    ]
  },
  {
    version: "2.51.17",
    date: "2026-12-01",
    at: "2026-12-02T00:30:00Z",
    title: "Skat & Doppelkopf: voice matches the name",
    changes: [
      "👨👩 Skat v1.27.4 and Doppelkopf v1.7.3: characters speak with a male or female voice to match their first name, even after renaming"
    ]
  },
  {
    version: "2.51.16",
    date: "2026-12-01",
    at: "2026-12-01T23:55:00Z",
    title: "Skat: Mickey Mouse voice fixed",
    changes: [
      "🐭 Skat v1.27.3: the old pitch slider in the character editor now changes the AI voices only slightly; 'All normal' also resets pitch and speed"
    ]
  },
  {
    version: "2.51.15",
    date: "2026-12-01",
    at: "2026-12-01T23:30:00Z",
    title: "Skat & Doppelkopf: fix for squeaky voices",
    changes: [
      "🔧 Skat v1.27.2 and Doppelkopf v1.7.1: when a device plays audio at the wrong speed (Mickey Mouse voices), the game now measures it and corrects the voices"
    ]
  },
  {
    version: "2.51.14",
    date: "2026-12-01",
    at: "2026-12-01T23:10:00Z",
    title: "Doppelkopf: take back a move",
    changes: [
      "↶ Doppelkopf v1.7.0: new take-back button (single player) undoes your last card or an accidental announcement, as often as you like",
      "🗣️ Skat v1.27.1 / Doppelkopf: an 'All normal' button in the voice type panel"
    ]
  },
  {
    version: "2.51.13",
    date: "2026-12-01",
    at: "2026-12-01T22:40:00Z",
    title: "Doppelkopf: no accidental announcements",
    changes: [
      "🛡️ Doppelkopf v1.6.1: the Re/Kontra/No 90 button is smaller and further from the cards, and asks for a second tap before announcing"
    ]
  },
  {
    version: "2.51.12",
    date: "2026-11-30",
    at: "2026-12-01T01:10:00Z",
    title: "Skat & Doppelkopf: naughty mode round 2",
    changes: [
      "😈 Skat v1.27.0 and Doppelkopf v1.6.0: about 300 more and cheekier naughty-mode lines in every dialect and in English, and the characters tease each other more often"
    ]
  },
  {
    version: "2.51.11",
    date: "2026-11-30",
    at: "2026-11-30T20:45:00Z",
    title: "Skat & Doppelkopf: clearer English voices",
    changes: [
      "🗣️ Skat v1.26.3 and Doppelkopf v1.5.3: hard-to-understand English AI voice lines re-spoken more clearly"
    ]
  },
  {
    version: "2.51.10",
    date: "2026-11-29",
    at: "2026-11-30T05:30:00Z",
    title: "Skat & Doppelkopf: more naughty lines, no repeats",
    changes: [
      "😈 Skat v1.26.2 and Doppelkopf v1.5.2: over 300 new naughty-mode lines, with 20 tease exchanges per dialect instead of 6",
      "🔁 No line repeats until all the others have been used, even across games"
    ]
  },
  {
    version: "2.51.9",
    date: "2026-11-29",
    at: "2026-11-30T04:25:00Z",
    title: "Skat & Doppelkopf: all German voices clearer",
    changes: [
      "🗣️ All German AI voice lines (incl. naughty mode) checked with speech recognition and the hard-to-understand ones re-spoken",
      "🔄 Updated voices load right away instead of coming from the old browser cache"
    ]
  },
  {
    version: "2.51.8",
    date: "2026-11-29",
    at: "2026-11-30T03:55:00Z",
    title: "Skat & Doppelkopf: last trick for guests, clearer voices",
    changes: [
      "↻ Skat v1.26.1 and Doppelkopf v1.5.1: the 'last trick' button now also works for guests in multiplayer",
      "🗣️ Hard-to-understand AI voice lines re-spoken more clearly (first batch)"
    ]
  },
  {
    version: "2.51.7",
    date: "2026-11-29",
    at: "2026-11-30T02:25:00Z",
    title: "Skat & Doppelkopf: voice types",
    changes: [
      "🗣️ Skat v1.26.0 and Doppelkopf v1.5.0: choose a voice type for each character (normal, deep, high, squeaky, raspy, monster, robot, tipsy, radio, echo)",
      "🔇 With AI voices on, the robotic browser voice no longer fills in while the voices load"
    ]
  },
  {
    version: "2.51.6",
    date: "2026-11-29",
    at: "2026-11-29T23:30:00Z",
    title: "Skat & Doppelkopf: naughty mode, volume",
    changes: [
      "😈 Skat v1.25.0 and Doppelkopf v1.4.0: optional naughty mode (18+, asked once) with cheeky, suggestive lines and much more banter between the characters, in every dialect and in English, with AI voices",
      "🔊 Doppelkopf now has the volume mixer from Skat, and with several tabs open only the most recently used one plays sound"
    ]
  },
  {
    version: "2.51.5",
    date: "2026-11-29",
    at: "2026-11-29T22:45:00Z",
    title: "Skat & Doppelkopf: cheat sheet in the game",
    changes: [
      "📄 Skat v1.24.0 and Doppelkopf v1.3.0: the cheat sheet now opens inside the game with tabs for rules, strategy and memo, a back button and a tappable card tracker – just for that game; a printable PDF per game is still available"
    ]
  },
  {
    version: "2.51.4",
    date: "2026-11-29",
    at: "2026-11-29T22:00:00Z",
    title: "Skat & Doppelkopf: fixes",
    changes: [
      "🃏 Skat v1.23.4: the \"you lead\" hint no longer covers the Kontra question",
      "📄 Skat and Doppelkopf v1.2.3: the cheat sheet opens from the hub, so it also works inside the Claude app"
    ]
  },
  {
    version: "2.51.3",
    date: "2026-11-29",
    at: "2026-11-29T21:30:00Z",
    title: "Skat & Doppelkopf: printable cheat sheet",
    changes: [
      "📄 Skat v1.23.3 and Doppelkopf v1.2.2: new menu button for a printable cheat sheet (German, US Letter, 6 pages): rules, strategy and a memo sheet with card tracker and score sheet for each game"
    ]
  },
  {
    version: "2.51.2",
    date: "2026-11-29",
    at: "2026-11-29T16:20:00Z",
    title: "Skat & Doppelkopf: hint behind panels",
    changes: [
      "🃏 Skat v1.23.2 and Doppelkopf v1.2.1: the \"you lead\" hint (and Doppelkopf's announce button) no longer sits on top of open panels like the rules or the menu"
    ]
  },
  {
    version: "2.51.1",
    date: "2026-11-29",
    at: "2026-11-29T09:30:00Z",
    title: "Doppelkopf: full audit",
    changes: [
      "👑 Doppelkopf am Strand v1.2.0: rules checked against the DDV rules (wedding deadlines, replies to announcements, scoring when nobody makes their announcement, standard lead in solos), a much stronger \"Hard\" AI that calculates ahead (also used for tips), fixes for the score sheet in portrait and English theme names, and multiplayer now starts counting at game 1"
    ]
  },
  {
    version: "2.51.0",
    date: "2026-11-29",
    at: "2026-11-29T10:00:00Z",
    title: "New: Superlearning Alpha",
    changes: [
      "🧠 New app Superlearning Alpha: relax into alpha with a breathing orb, binaural or isochronic beats and ocean, beach, rain, fire, forest or space sounds, then learn",
      "🃏 Flashcards with spaced repetition (wrong cards come back three cards later), quiz with combos, typing, 60-second blitz and a Lozanov concert read over 60 BPM baroque music",
      "🧩 Memory game for one or two players, decks from Open Trivia DB, REST Countries, Wikipedia and word lists with translation, or your own lists",
      "🎧 Plays your own audio files and reads the hub news aloud over the beats, with a selectable voice and funny voice modes; German and English"
    ]
  },
  {
    version: "2.50.1",
    date: "2026-11-28",
    at: "2026-11-29T09:30:00Z",
    title: "Doppelkopf: multiplayer",
    changes: [
      "👑 Doppelkopf am Strand v1.1.0: multiplayer – invite up to 3 friends with a link or WhatsApp; Andy, Kalle and Melli fill free seats, everyone sees the table from their own seat, guests can call Re/Kontra and announcements, and the round survives reloads and short dropouts"
    ]
  },
  {
    version: "2.50.0",
    date: "2026-11-28",
    at: "2026-11-29T08:00:00Z",
    title: "New: Doppelkopf am Strand",
    changes: [
      "👑 New app Doppelkopf am Strand: four players at the beach table (you, Andy, Kalle and Melli) with official DDV rules – weddings, solos, Re/Kontra with announcements up to Schwarz, fox, Doppelkopf and Charlie – AI voices, score sheet, tips and a share button",
      "🃏 Skat am Strand v1.23.1: menu button to jump to Doppelkopf"
    ]
  },
  {
    version: "2.49.13",
    date: "2026-11-28",
    at: "2026-11-29T06:05:00Z",
    title: "Audio Lab 1.9: AirPlay 2 without rewiring",
    changes: [
      "🍏 AirPlay 2 speaker is now built for the Audio Lab wiring (BCLK 6, LRC 7, DIN 8) and flashes straight from the Audio Lab: no wire moving, no extra installer"
    ]
  },
  {
    version: "2.49.12",
    date: "2026-11-28",
    at: "2026-11-29T06:10:00Z",
    title: "Skat: who leads",
    changes: [
      "🃏 Skat am Strand v1.23.0: you can always see who leads – a gold \"kommt raus\" badge on the name and a short hint above the cards; when it's your lead it stays until you play"
    ]
  },
  {
    version: "2.49.11",
    date: "2026-11-28",
    at: "2026-11-29T06:00:00Z",
    title: "Skat: your own name",
    changes: [
      "🃏 Skat am Strand v1.22.9: on first start the game asks for your name, so friends no longer play as \"wolfi\""
    ]
  },
  {
    version: "2.49.10",
    date: "2026-11-28",
    at: "2026-11-29T05:50:00Z",
    title: "Audio Lab 1.8: AirPlay 2",
    changes: [
      "🍏 New AirPlay 2 speaker entry: turn the ESP32-S3 into a speaker for iPhone and Mac (open-source airplay-esp32), with rewiring steps and a button to its browser installer"
    ]
  },
  {
    version: "2.49.9",
    date: "2026-11-28",
    at: "2026-11-29T05:50:00Z",
    title: "Skat: Schneider hint",
    changes: [
      "🃏 Skat am Strand v1.22.8: clear hint that Schneider and Schwarz can only be announced in a Hand game"
    ]
  },
  {
    version: "2.49.8",
    date: "2026-11-28",
    at: "2026-11-29T05:40:00Z",
    title: "Skat: share button",
    changes: [
      "🃏 Skat am Strand v1.22.7: new \"Share the game\" button in the menu – send the link via WhatsApp, SMS, email, the share sheet or copy it, with a QR code for friends sitting next to you"
    ]
  },
  {
    version: "2.49.7",
    date: "2026-11-28",
    at: "2026-11-29T05:30:00Z",
    title: "Skat: AI voices",
    changes: [
      "🃏 Skat am Strand v1.22.6: Andy and Melli speak with natural neural voices (Supertonic 3) in German, English and dialect, the two Skat cards you pick up fly in and glow gold with a NEU badge, and questions in landscape no longer cover the faces"
    ]
  },
  {
    version: "2.49.6",
    date: "2026-11-28",
    at: "2026-11-29T02:30:00Z",
    title: "Audio Lab 1.7: TTS volume fix",
    changes: [
      "🔊 Text-to-speech firmware: Vol + / Vol − buttons work now, plus 'vol 18' and a Vol max button"
    ]
  },
  {
    version: "2.49.5",
    date: "2026-11-28",
    at: "2026-11-29T02:15:00Z",
    title: "Audio Lab 1.6: flash-mode helper",
    changes: [
      "🛟 If the board won't connect (e.g. a radio keeps playing), the Audio Lab now shows how to force flash mode (hold BOOT while plugging in) with a Try again button"
    ]
  },
  {
    version: "2.49.4",
    date: "2026-11-28",
    at: "2026-11-29T02:00:00Z",
    title: "Audio Lab 1.5: radio diagnostics",
    changes: [
      "🔊 ATC radio beeps at startup so you know the speaker works, and shows the stream data rate every 5 s",
      "Pick any station number (type 16 + Enter); quick keys for KMYF Tower and Music, louder default volume"
    ]
  },
  {
    version: "2.49.3",
    date: "2026-11-28",
    at: "2026-11-29T01:45:00Z",
    title: "Audio Lab 1.4: San Diego ATC built in",
    changes: [
      "✈️ ATC + Internet Radio now comes with the 15 San Diego ATC feeds from WRadio (KMYF, KSAN, KSDM, KRNM) plus 3 SomaFM stations",
      "Audio Lab always loads its newest files (no more stale browser cache)"
    ]
  },
  {
    version: "2.49.2",
    date: "2026-11-28",
    at: "2026-11-29T01:30:00Z",
    title: "Audio Lab 1.3: one-screen layout",
    changes: [
      "🖥️ Audio Lab redesigned: firmware list on the left, the selected firmware with Flash button on the right, monitor and wiring as tabs below. No long scrolling",
      "Every firmware explains what it does and how to use it, with its own quick-key buttons (Next station, Test alarm, Bass +...)",
      "Monitor opens by itself after flashing; Audio Lab now has its own version history (click the version badge)"
    ]
  },
  {
    version: "2.49.1",
    date: "2026-11-28",
    at: "2026-11-29T00:30:00Z",
    title: "Audio Lab: serial output on both USB ports",
    changes: [
      "🔌 Audio Lab now detects whether the board is on its native USB port or its COM/UART port and flashes the matching firmware, so messages show in the serial monitor on either port",
      "Hid the empty spectrum box unless the Spectrum analyzer is running; noted that the boot-time core_dump checksum line is harmless"
    ]
  },
  {
    version: "2.49.0",
    date: "2026-11-28",
    at: "2026-11-28T22:15:00Z",
    title: "Audio Lab: German sounds, alarm clock, visualizer",
    changes: [
      "🚨 Alarm box v2 with 19 sounds: Martinshorn Polizei and Feuerwehr, German sirens Warnung, Entwarnung and Feueralarm, Bahnhof-Gong, Kuckucksuhr, Kirchenglocken, Pausengong, Fahrradklingel, smoke alarm and more",
      "⏰ New Wolf Wecker alarm clock: internet time, a 06:30 sets the alarm, volume ramps up, BOOT = snooze",
      "🎛️ New spectrum analyzer: live bars right in the Audio Lab serial monitor, optional WS2812 strip",
      "📚 Top picks from more libraries: ESP32-audioI2S (radio, talking TTS, equalizer, talking clock), ESP8266Audio, Mozzi synths and ESP_SR offline voice commands (\"Hi ESP\")"
    ]
  },
  {
    version: "2.48.0",
    date: "2026-11-28",
    at: "2026-11-28T21:45:00Z",
    title: "ESP32-S3 Audio Lab button",
    changes: [
      "🔊 New Audio Lab button: flash 46 audio firmwares straight from Chrome or Edge onto an ESP32-S3 with a MAX98357A (+ optional INMP441 mic)",
      "37 pschatzmann arduino-audio-tools examples plus WolfTronix ATC radio, baby monitor, walkie-talkie, alarm siren, Morse keyer and test tools",
      "Type your WiFi once: it is written into each firmware in your browser before flashing. Built-in serial monitor with quick keys"
    ]
  },
  {
    version: "2.47.5",
    date: "2026-11-24",
    at: "2026-11-24T18:00:00Z",
    title: "Skat: audit and design review",
    changes: [
      "🃏 Skat am Strand v1.22.5: compact game list and coach on phones in portrait, the volume mixer closes when another panel opens, emoji reactions no longer cover the result, more English translations"
    ]
  },
  {
    version: "2.47.4",
    date: "2026-11-23",
    at: "2026-11-23T20:20:00Z",
    title: "Skat: clear questions",
    changes: [
      "🃏 Skat am Strand v1.22.4: every question now stays visible above the buttons (bid 18?, Kontra?, Re?, Grand Hand?, push?), so bidding and Kontra can't be mixed up"
    ]
  },
  {
    version: "2.47.3",
    date: "2026-11-15",
    at: "2026-11-16T05:15:00Z",
    title: "Skat: pick a man or woman figure",
    changes: [
      "🃏 Skat am Strand v1.22.3: friends, and you as host, choose a 👨 man or 👩 woman figure with their own hair and shirt, optionally with a photo",
      "Friends who fall behind (app in the background, slow network) now catch up right away, so the game number matches for everyone"
    ]
  },
  {
    version: "2.47.2",
    date: "2026-11-15",
    at: "2026-11-16T05:10:00Z",
    title: "Skat: friends find the table on any network",
    changes: [
      "🃏 Skat am Strand v1.22.2: your table now listens on all three servers at once, so friends find it even when their network, like a PC or office Wi-Fi, blocks one of them",
      "As soon as a friend sits at the table, a big ▶️ Los geht's button appears"
    ]
  },
  {
    version: "2.47.1",
    date: "2026-11-15",
    at: "2026-11-16T04:00:00Z",
    title: "Skat: multiplayer freeze fixed",
    changes: [
      "🃏 Skat am Strand v1.22.1: friends' phones no longer freeze when the host's app reloads or was in the background",
      "Played cards stay visible for friends for at least a second, and moves always show up in the right order",
      "Unanswered questions are re-sent automatically"
    ]
  },
  {
    version: "2.47.0",
    date: "2026-11-15",
    at: "2026-11-15T23:00:00Z",
    title: "Skat: voice messages, photos, rematch",
    changes: [
      "🃏 Skat am Strand v1.22.0: 🎙️ voice messages in multiplayer. Hold the button and speak (up to 6 seconds)",
      "📷 Your own photo instead of Andy or Melli: friends appear at the table with their face, and you appear for them",
      "📋 Friends see the game list and the coach analysis of their own games",
      "🔁 Rematch button after the final results"
    ]
  },
  {
    version: "2.46.0",
    date: "2026-11-15",
    at: "2026-11-15T22:30:00Z",
    title: "Skat: better multiplayer",
    changes: [
      "🃏 Skat am Strand v1.21.0: pick the number of games, invite friends, then tap \"Los geht's\" and the list starts at game 1",
      "Switching apps for a moment no longer ends anything: the game waits until everyone is back and friends keep their seat",
      "Friends can set sound, music, scene and voices and hear Andy and Melli talk; 💬 quick chat with emojis and phrases",
      "The Skat and trick cards no longer cover your hand in landscape"
    ]
  },
  {
    version: "2.45.1",
    date: "2026-11-07",
    at: "2026-11-08T01:00:00Z",
    title: "Skat: full multiplayer lists",
    changes: [
      "🃏 Skat am Strand v1.20.1: before inviting, choose how many games the multiplayer list has (3 to 36)",
      "The whole list is played with everyone, with the result for all players at the end, then a new list starts",
      "Your own list is kept aside and comes back when you end multiplayer; the top shows \"Spiel 3/12\""
    ]
  },
  {
    version: "2.45.0",
    date: "2026-11-07",
    at: "2026-11-08T00:40:00Z",
    title: "Skat: multiplayer that connects",
    changes: [
      "🃏 Skat am Strand v1.20.0: multiplayer now goes through a relay server instead of a direct phone-to-phone link, so it also works on the same Wi-Fi, behind routers and on mobile data. Please send a new invite link",
      "Fixed a freeze in the English version that could hang a friend's phone while it was looking for the table"
    ]
  },
  {
    version: "2.44.0",
    date: "2026-11-06",
    at: "2026-11-06T13:55:00Z",
    title: "Skat in English",
    changes: [
      "🃏 Skat am Strand v1.19.0: 🇬🇧 English language. Menu → \"Play in English\" (and back with \"Auf Deutsch spielen\")",
      "Menus, rules, coach, results and Andy's and Melli's chatter in English, with English voices",
      "New players whose phone is set to English, like invited friends, start in English automatically"
    ]
  },
  {
    version: "2.43.1",
    date: "2026-11-05",
    at: "2026-11-06T06:55:00Z",
    title: "Skat: multiplayer reconnects",
    changes: [
      "🃏 Skat am Strand v1.18.1: your table reopens with the same invite link after the app was in the background or reloaded",
      "Friends keep looking for the table for up to 2 minutes and reconnect on their own after a dropout",
      "Clearer messages when a friend can't find the table"
    ]
  },
  {
    version: "2.43.0",
    date: "2026-11-05",
    at: "2026-11-06T06:40:00Z",
    title: "Skat: play with friends",
    changes: [
      "🃏 Skat am Strand v1.18.0: 👥 multiplayer with an invite link. Menu → Mehrspieler → Freund einladen, then share the link",
      "Up to two friends take Andy's or Melli's seat and play on their own phone; empty seats are still played by the AI",
      "If a friend drops out, Andy or Melli take over again automatically"
    ]
  },
  {
    version: "2.42.11",
    date: "2026-11-05",
    at: "2026-11-05T16:20:00Z",
    title: "Skat: see the cards when someone claims the rest",
    changes: [
      "🃏 Skat am Strand v1.17.12: when Andy or Melli say \"Der Rest ist meins!\", their remaining cards are shown face up in the middle of the table for a moment"
    ]
  },
  {
    version: "2.42.10",
    date: "2026-11-04",
    at: "2026-11-05T07:45:00Z",
    title: "Skat: no more easy Durchmarsch",
    changes: [
      "🃏 Skat am Strand v1.17.11: in Ramsch, Andy and Melli now watch out: once someone has taken every trick so far, they grab a trick on purpose to stop the Durchmarsch"
    ]
  },
  {
    version: "2.42.9",
    date: "2026-11-04",
    at: "2026-11-05T07:20:00Z",
    title: "Skat: shorter games, later Kontra",
    changes: [
      "🃏 Skat am Strand v1.17.10: the game ends early as soon as one player is sure to take all remaining tricks",
      "💥 A red Kontra! button lets you say Kontra until the first trick is over",
      "🕶️ Andy and Melli no longer wear sunglasses on their hair"
    ]
  },
  {
    version: "2.42.8",
    date: "2026-11-04",
    at: "2026-11-05T06:45:00Z",
    title: "Skat: highscores, and your tricks swing to you",
    changes: [
      "🃏 Skat am Strand v1.17.9: 🏆 your 10 best games, best list, an all-time table (lists won and points for wolfi, Andy and Melli) and your last lists are kept, even after a new list",
      "5 new achievements: Riesenspiel, Tausender, Listensieger, Seriensieger and Listen-Profi",
      "Your own pile next to Andy is gone: when you win a trick, the cards swing down to you"
    ]
  },
  {
    version: "2.42.7",
    date: "2026-11-04",
    at: "2026-11-04T17:30:00Z",
    title: "Skat: Andy and Melli play Grand when it pays",
    changes: [
      "🃏 Skat am Strand v1.17.8: the players now pick the game that earns the most, not just the safest one, so a sure Grand is no longer played as a suit game",
      "The coach's Skat-drücken tip uses the same choice"
    ]
  },
  {
    version: "2.42.6",
    date: "2026-11-03",
    at: "2026-11-04T03:35:00Z",
    title: "Skat: Bock/Ramsch tracker and scores on the table",
    changes: [
      "🃏 Skat am Strand v1.17.7: a 🐐/🐷 strip on the right shows the Bock and Ramsch rounds, played ones crossed out",
      "Each player's total points now show under their name",
      "The coach's Ramsch tips are fixed: in Ramsch everyone plays alone"
    ]
  },
  {
    version: "2.42.5",
    date: "2026-11-03",
    at: "2026-11-03T20:15:00Z",
    title: "Skat: hand a bit tighter",
    changes: [
      "🃏 Skat am Strand v1.17.6: your cards are closer together again; the round buttons stay at the edges"
    ]
  },
  {
    version: "2.42.4",
    date: "2026-11-03",
    at: "2026-11-03T20:10:00Z",
    title: "Skat: more room for your cards",
    changes: [
      "🃏 Skat am Strand v1.17.5: the round buttons sit closer to the screen edges, so your hand spreads wider"
    ]
  },
  {
    version: "2.42.3",
    date: "2026-11-03",
    at: "2026-11-03T08:25:00Z",
    title: "Skat: your pile moved, mixer fits sideways",
    changes: [
      "🃏 Skat am Strand v1.17.4: your trick pile now sits further left and lower so it no longer looks like Andy's",
      "🔊 The sound mixer shows all sliders in landscape (two columns)"
    ]
  },
  {
    version: "2.42.2",
    date: "2026-11-02",
    at: "2026-11-03T07:22:00Z",
    title: "Skat: everyone's trick pile",
    changes: [
      "🃏 Skat am Strand v1.17.3: each player has their own trick pile that grows with every trick, so you can see at a glance who is still a Jungfrau"
    ]
  },
  {
    version: "2.42.1",
    date: "2026-11-02",
    at: "2026-11-03T07:15:00Z",
    title: "Skat: no points during the game",
    changes: [
      "🃏 Skat am Strand v1.17.2: the trick pile, last trick and coach tips no longer show Augen while you play; points appear at the end"
    ]
  },
  {
    version: "2.42.0",
    date: "2026-11-02",
    at: "2026-11-03T07:10:00Z",
    title: "Skat: photos, own voices, sound mixer and more",
    changes: [
      "🃏 Skat am Strand v1.17.1: 🔊 button opens a mixer for overall, music, background, card sounds and voices",
      "📷 Your own photos for Andy and Melli: the face is found and fitted, the background is removed (colorful, sticker or original style)",
      "🎙️ Record your own voices (works here in the Hobby Hub) or pick audio files, with fun effects",
      "🌊 9 background soundscapes, ukulele on the beach, harmonica in the West",
      "🦀 Funny card backs per theme, deal animation, emoji fireworks on big tricks, emoji reactions",
      "😎 Andy bids bold, 🧠 Melli plays smart; Bayrisch + Badisch dialect mix and warmer voices",
      "📊 Statistics and 17 achievements, 🧑‍🏫 live coach tips, 📅 daily challenge, bigger and nicer cards, real glasses"
    ]
  },
  {
    version: "2.41.1",
    date: "2026-11-02",
    at: "2026-11-03T03:50:00Z",
    title: "Skat: list ends on time",
    changes: [
      "🃏 Skat am Strand v1.15.4: the game number now matches the Spielliste, so a 12-game list really ends after game 12"
    ]
  },
  {
    version: "2.41.0",
    date: "2026-11-02",
    at: "2026-11-03T03:15:00Z",
    title: "Stepper Lab and Plane Pointer",
    changes: [
      "⚙️ New button: Stepper Lab, 13 interactive NEMA17 + ESP32 project simulations (plane pointer, sat rotator, sand table, split-flap and more)",
      "✈️ New button: Plane Pointer, the full design of a desk arrow that points at the nearest aircraft: 3D model, parts, wiring, firmware and a CAD download",
      "Both have a 🔗 Share button that copies a public link"
    ]
  },
  {
    version: "2.40.3",
    date: "2026-11-02",
    at: "2026-11-03T01:05:00Z",
    title: "Skat: Spielverlauf shows everyone's cards",
    changes: [
      "🃏 Skat am Strand v1.15.3: Spielverlauf on the result screen now shows all players' cards and the Skat, then the tricks"
    ]
  },
  {
    version: "2.40.2",
    date: "2026-11-02",
    at: "2026-11-03T01:00:00Z",
    title: "Skat: see everyone's cards for every game",
    changes: [
      "🃏 Skat am Strand v1.15.2: tap › next to any game in the Spielliste to see how all cards and the Skat were dealt",
      "Erneut spielen works for older games too"
    ]
  },
  {
    version: "2.40.1",
    date: "2026-11-02",
    at: "2026-11-03T00:50:00Z",
    title: "Skat: cleaner prompts, ⓘ opens the game sheet",
    changes: [
      "🃏 Skat am Strand v1.15.1: Kontra/Weiter no longer overlap the game info; long announcements wrap in portrait",
      "Rules and other panels close when you tap outside them (or the ✕)",
      "The ⓘ button opens Aktuelles Spiel / Spielliste / Coach and shows everyone's cards from the last game"
    ]
  },
  {
    version: "2.40.0",
    date: "2026-11-02",
    at: "2026-11-03T00:45:00Z",
    title: "Skat: trick pile and real card pictures",
    changes: [
      "🃏 Skat am Strand v1.15.0: your trick pile with an Augen counter (tap it to see the last trick)",
      "Real card pictures on the result screen and in Aktuelles Spiel, plus \"sofort gepasst\""
    ]
  },
  {
    version: "2.39.0",
    date: "2026-11-02",
    at: "2026-11-03T00:30:00Z",
    title: "Skat: Ramsch, Bock and list length",
    changes: [
      "🃏 Skat am Strand v1.14.0: new ⚙️ Hausregeln page with games per list (1–12, with a winner's ceremony)",
      "🐷 Ramsch after a passed hand, Schieberamsch, Jungfrau, Durchmarsch, Dauerramsch and Grand Hand in Ramsch rounds",
      "🐐 Bockrunden (games count double) with all the triggers, plus \"3 Bock, 3 Ramsch\""
    ]
  },
  {
    version: "2.38.0",
    date: "2026-11-02",
    at: "2026-11-03T00:00:00Z",
    title: "Skat: smarter players and bug reports",
    changes: [
      "🃏 Skat am Strand v1.13.0: Andy and Melli no longer throw away a trump ace or ten, or drop a ten on a trick the other side wins",
      "🐞 Fehler melden: tap a bad move and the players remember to avoid it; copy a report to send to Claude",
      "Pitch and speaking-speed sliders for each player's voice"
    ]
  },
  {
    version: "2.37.0",
    date: "2026-11-02",
    at: "2026-11-02T23:40:00Z",
    title: "Skat: pick each player's voice",
    changes: [
      "🃏 Skat am Strand v1.12.0: choose any German voice on your phone for Andy and Melli, including downloaded Enhanced and Premium voices, with a ▶ Test button"
    ]
  },
  {
    version: "2.36.0",
    date: "2026-11-02",
    at: "2026-11-02T22:00:00Z",
    title: "Skat settings travel with a link",
    changes: [
      "🃏 Skat am Strand v1.11.0: 🔗 Einstellungen mitnehmen makes a link that brings your theme, dialect, level, font, names and looks to any phone, browser or home-screen icon"
    ]
  },
  {
    version: "2.35.0",
    date: "2026-11-02",
    at: "2026-11-02T21:45:00Z",
    title: "Skat speaks dialect",
    changes: [
      "🃏 Skat am Strand v1.10.0: Andy and Melli can talk Badisch, Schwäbisch, Kölsch or Bayrisch",
      "Louder, fuller card sound, and the sounds now play even with the iPhone silent switch on"
    ]
  },
  {
    version: "2.34.1",
    date: "2026-11-02",
    at: "2026-11-02T21:20:00Z",
    title: "Skat buttons always visible",
    changes: [
      "🃏 Skat am Strand v1.9.1: the round buttons no longer hide under the cards on iPhones with a notch"
    ]
  },
  {
    version: "2.34.0",
    date: "2026-11-02",
    at: "2026-11-02T21:10:00Z",
    title: "Skat: your own players and fonts",
    changes: [
      "🃏 Skat am Strand v1.9.0: rename the players and change their skin, hair, shirt, beard, glasses and voice",
      "Pick a font (round, classic, funny, Western, space, Vegas or matching the theme) and text size S to XL"
    ]
  },
  {
    version: "2.33.1",
    date: "2026-11-02",
    at: "2026-11-02T20:45:00Z",
    title: "Skat version number",
    changes: [
      "🃏 Skat am Strand shows its version (v1.8.1) in its menu, with its own What's new list"
    ]
  },
  {
    version: "2.33.0",
    date: "2026-11-02",
    at: "2026-11-02T20:15:00Z",
    title: "Skat: Schenken, Zug zurück and funny sounds",
    changes: [
      "🃏 Skat am Strand: the ⏩ button now opens Schenken (or Aufgeben), Rest zu mir, Automatisch spielen and Zug zurücknehmen",
      "Funny theme sounds: horses, gunshots and squeaky wagon wheels in the Wild West, laser blasts and flybys in space, slot machines and coins in Vegas"
    ]
  },
  {
    version: "2.32.1",
    date: "2026-11-02",
    at: "2026-11-02T19:25:00Z",
    title: "Skat: Kontra and Re",
    changes: [
      "🃏 Skat am Strand now has Kontra and Re: Kontra doubles the result, Kontra plus Re quadruples it (switch it off in the Skat menu)"
    ]
  },
  {
    version: "2.32.0",
    date: "2026-11-02",
    at: "2026-11-02T18:50:00Z",
    title: "Skat am Strand button",
    changes: [
      "🃏 New Skat am Strand button: play Skat against Andy and Melli with official rules, Spielliste, Coach and three difficulty levels",
      "Themes: beach, Wild West, space and Las Vegas, with music, sound and German voices",
      "Sonderregeln Spitze and Sächsische Spitze can be switched on or off in its menu"
    ]
  },
  {
    version: "2.31.0",
    date: "2026-11-01",
    at: "2026-11-01T18:00:00Z",
    title: "Skyhawk School button",
    changes: [
      "🛩️ New Skyhawk School button: Jean-Jacques' C172 flight sim based at KMYF, with lessons, ATC radio practice, quizzes and a mock checkride",
      "Opens on claude.ai, so sign in to Claude to fly"
    ]
  },
  {
    version: "2.30.0",
    date: "2026-10-29",
    at: "2026-10-29T17:30:00Z",
    title: "Lab Rodeo button",
    changes: [
      "🤠 New Lab Rodeo button: cowboy flash cards and quiz for blood and urine lab markers, vitamins, hormones and supplements",
      "Includes hands-free auto-play, memory tricks and a US vs Europe comparison"
    ]
  },
  {
    version: "2.29.0",
    date: "2026-10-28",
    at: "2026-10-28T20:15:00Z",
    title: "Happy Hour in San Diego and Tempe",
    changes: [
      "🍻 New Happy Hour sub in San Diego and Tempe AZ: happy hour and lunch deal sites and apps",
      "San Diego: SDHH app, SD Reader today's happy hours, happyhopper, HappyHourMaps, FindMeCheapFood, Taco Tuesday guide",
      "Tempe: Tempe Tourism's 40+ happy hours, happyhopper Phoenix, FindMeCheapFood Tempe, AZ Happy Hour app, Visit Phoenix",
      "Say \"happy hour\" to the 🎤 to jump there"
    ]
  },
  {
    version: "2.28.1",
    date: "2026-10-20",
    at: "2026-10-20T07:05:00Z",
    title: "Claude button opens the Claude app",
    changes: [
      "✳️ On your phone the Claude button now opens the Claude app, where you stay logged in",
      "No Claude app installed? After a moment the hub offers the website instead"
    ]
  },
  {
    version: "2.28.0",
    date: "2026-10-20",
    at: "2026-10-20T06:45:00Z",
    title: "Karaoke Wolf and Claude buttons",
    changes: [
      "🎤 New Karaoke Wolf button: sing along to songs and get scored on your pitch",
      "✳️ New Claude button opens a fresh Claude.ai chat for a fast start"
    ]
  },
  {
    version: "2.27.0",
    date: "2026-10-19",
    at: "2026-10-20T00:30:00Z",
    title: "Wolf Ironman always synced",
    changes: [
      "⚙️ Settings has a Wolf Ironman sync box: paste your sync code once, and the 💪 button always opens your synced workouts",
      "Fixes workouts vanishing when Ironman was opened from the hub (iPhone can give it fresh, empty storage there)"
    ]
  },
  {
    version: "2.26.1",
    date: "2026-10-19",
    at: "2026-10-19T22:35:00Z",
    title: "WRadio keeps playing when the hub closes",
    changes: [
      "Fixed: with the hub on your home screen, WRadio, GoldRabbit, Dit Dah Dojo and NAV opened inside the hub (same website), so closing the hub stopped WRadio. They now open in real Safari like the other apps",
      "Removed the \"re-add the hub\" reminder; the full-screen hub icon works again"
    ]
  },
  {
    version: "2.26.0",
    date: "2026-10-19",
    at: "2026-10-19T22:40:00Z",
    title: "Water visibility",
    changes: [
      "New 🤿 Vis button next to the home weather opens the live Scripps Pier underwater cam, the best way to see how clear the water is (two pilings on the left ≈ 30 ft visibility)",
      "Wave height now shows next to the water temperature: small waves usually mean clearer water",
      "San Diego weather has a 🤿 Live cam tile with the waves and a calm / moderate / rough hint"
    ]
  },
  {
    version: "2.25.0",
    date: "2026-10-19",
    at: "2026-10-19T22:30:00Z",
    title: "Water temperature and visibility",
    changes: [
      "The home weather bar now shows the ocean water temperature 🌊 (°F and °C) and visibility 👁️ in miles",
      "San Diego weather shows them as big Water and Visibility tiles; Tempe shows visibility (no ocean there)",
      "Inland, like Escondido, the water temperature comes from the nearest coast"
    ]
  },
  {
    version: "2.24.0",
    date: "2026-10-19",
    at: "2026-10-19T14:20:00Z",
    title: "Settings, and apps in real Safari tabs",
    changes: [
      "New ⚙️ Settings. The 🎤 voice button is now off by default; turn it on there",
      "The home-screen icon now opens the hub in Safari, so every app opens in its own Safari tab and keeps running (WRadio no longer stops when you go back to the hub)",
      "Re-add the hub to your home screen with Open as Web App switched off; Settings explains how"
    ]
  },
  {
    version: "2.23.0",
    date: "2026-10-18",
    at: "2026-10-19T06:50:00Z",
    title: "Apps keep running when the hub closes",
    changes: [
      "With the hub on your home screen, app buttons now open in real Safari, so WRadio keeps playing after you close the hub",
      "If Safari doesn't open, a button lets you open the app inside the hub instead"
    ]
  },
  {
    version: "2.22.0",
    date: "2026-10-18",
    at: "2026-10-19T05:45:00Z",
    title: "All my apps, side by side",
    changes: [
      "My apps now has every project: GoldRabbit, WRadio, Wolf Ironman, Dit Dah Dojo (Morse), NAV → KMYF, Super Checkup and SeasonHouse",
      "Each app opens in its own tab, so WRadio keeps playing while Morse or another app is open. Tap a button again to jump back to it",
      "✏️ Edit (or a long press) makes the buttons jiggle: tap ✕ to remove one, Undo right after, or bring removed ones back any time",
      "New funny home screen icons for Wolf Ironman and WRadio"
    ]
  },
  {
    version: "2.21.0",
    date: "2026-10-18",
    at: "2026-10-18T21:23:39Z",
    title: "Release times",
    changes: [
      "What's new now shows the time of each release (24-hour, your time zone) next to the date. The first few versions show the date only"
    ]
  },
  {
    version: "2.20.0",
    date: "2026-10-17",
    at: "2026-10-17T21:26:28Z",
    title: "Quiet news reader",
    changes: [
      "Tap a headline and the story opens as plain text inside the hub: no ads, no popups, no autoplay videos or sound",
      "Big 🌐 Open site button when you want the full website, and a ✕ Close button to get back to the headlines",
      "Turn the quiet reader off or on with the big 🛡️ button at the top of any News tab"
    ]
  },
  {
    version: "2.19.0",
    date: "2026-10-17",
    at: "2026-10-17T07:28:04Z",
    title: "Super Checkup 2: iPhone and AirPods",
    changes: [
      "Eye chart: real letter chart plus tumbling E, voice answers, and the instructions read out loud",
      "iPhone calibration sizes itself automatically, or match a card held upright",
      "Color vision: richer dot plates, colorblind goggles, and a D-15 crayon sorting test",
      "Whisper test accepts just the first letter, any capitalization, and small typos",
      "AirPods check: left/right, a 20 Hz to 20 kHz sweep and your own frequency response curve",
      "New Eye Toy Box (astigmatism dial, contrast, blind spot, boss eye), a fake blood pressure cuff, Say Aaah, and 20 badges"
    ]
  },
  {
    version: "2.18.0",
    date: "2026-10-17",
    at: "2026-10-17T05:19:48Z",
    title: "Super Checkup",
    changes: [
      "New 🩺 Super Checkup button opens Dr. Kent's goofy doctor's office: eye chart, near vision, color plates, peripheral vision, hearing, reaction time and a printable certificate",
      "Eye Gym with Bates palming, figure eights, near-far focus and the 20-20-20 rule (for fun and comfort, keep your glasses!)"
    ]
  },
  {
    version: "2.17.0",
    date: "2026-10-15",
    at: "2026-10-15T18:41:49Z",
    title: "Wolf Ironman shortcut",
    changes: [
      "New big 💪 Wolf Ironman button next to GoldRabbit and WRadio opens your daily workout tracker"
    ]
  },
  {
    version: "2.16.0",
    date: "2026-10-13",
    at: "2026-10-13T14:25:56Z",
    title: "Louise Hay",
    changes: [
      "New 💖 Louise Hay button under Meditation: her site, Hay House podcast, books like You Can Heal Your Life, and the 2007 film",
      "Top 10 YouTube: morning, sleep, self-love and healing affirmations, guided meditations, mirror work, and German affirmations",
      "Voice control understands “Louise Hay” and “affirmations”"
    ]
  },
  {
    version: "2.15.0",
    date: "2026-10-13",
    at: "2026-10-13T14:09:57Z",
    title: "RF HW Design and Retirement",
    changes: [
      "New 📶 RF HW Design button: RF podcasts, top 10 YouTube (The Signal Path, W2AEW, Phil's Lab, Robert Feranec and more) and RF news",
      "New 🏖️ Retirement button with Early Retirement, FIRE, Social Security & Medicare, Retirement Investing and Where to Retire",
      "Calculators and sites like cFIREsim, FI Calc, Open Social Security, my Social Security and Medicare.gov",
      "Voice control understands “RF design”, “retirement”, “FIRE”, “early retirement” and “Social Security”"
    ]
  },
  {
    version: "2.14.0",
    date: "2026-10-13",
    at: "2026-10-13T13:59:21Z",
    title: "Tax Savings",
    changes: [
      "New 🧾 Tax Savings button under Money Saver: top 10 tax podcasts and top 10 YouTube picks",
      "Tax websites to bookmark (IRS, Free File, Where's My Refund, California FTB, Tax Foundation, Kiplinger and more) and tax news headlines",
      "Voice control understands “tax”, “taxes” and “IRS”"
    ]
  },
  {
    version: "2.13.0",
    date: "2026-10-13",
    at: "2026-10-13T04:22:24Z",
    title: "Local time and UTC",
    changes: [
      "Two big clocks at the top: your local time (with date and time zone) and UTC/Zulu time"
    ]
  },
  {
    version: "2.12.0",
    date: "2026-10-13",
    at: "2026-10-13T00:45:05Z",
    title: "Money Sites",
    changes: [
      "New 🧠 Money Sites button under Money Saver: NerdWallet, WalletHub, Bankrate, Credit Karma, Doctor of Credit, The Points Guy and more",
      "YouTube picks for savings rates, bank bonuses, credit scores and cash back cards, plus rate and deal headlines",
      "Voice control understands “NerdWallet”, “WalletHub” and “Money Sites”"
    ]
  },
  {
    version: "2.11.0",
    date: "2026-10-13",
    at: "2026-10-13T00:43:12Z",
    title: "Sunrise, sunset and moon phase",
    changes: [
      "The home weather bar shows today's sunrise, sunset and moon phase",
      "San Diego and Tempe weather pages show them as big tiles, with how much of the moon is lit"
    ]
  },
  {
    version: "2.10.1",
    date: "2026-10-13",
    at: "2026-10-13T00:37:13Z",
    title: "Weather in °F and °C",
    changes: [
      "Weather now shows Fahrenheit and Celsius together: on the home bar, the San Diego and Tempe forecast panels and the 5-day tiles"
    ]
  },
  {
    version: "2.10.0",
    date: "2026-10-12",
    at: "2026-10-12T18:33:40Z",
    title: "Voice control",
    changes: [
      "New big 🎤 button: tap it and say a section, like “Ham Radio”, “San Diego weather”, “Comedy YouTube” or “World News Germany”",
      "It reads back where it went, so you can keep your eyes on the road",
      "The 🎵 Apple button on San Diego and Tempe podcasts now opens the show itself, newest episodes first"
    ]
  },
  {
    version: "2.9.2",
    date: "2026-10-12",
    at: "2026-10-12T08:49:14Z",
    title: "San Diego and Tempe podcasts open the actual show",
    changes: [
      "San Diego and Tempe podcast buttons now open the show page in Apple Podcasts, newest episodes first, instead of a search full of old episodes",
      "KPBS San Diego News Now, KJZZ's Sun Up and The Gaggle replace outdated or vague news picks"
    ]
  },
  {
    version: "2.9.1",
    date: "2026-10-12",
    at: "2026-10-12T08:09:11Z",
    title: "More reliable news updates",
    changes: [
      "Headlines are now fetched every hour instead of every 3 hours, because GitHub was skipping most scheduled updates",
      "An open page checks for new headlines every 15 minutes and when you come back to it, no reload needed"
    ]
  },
  {
    version: "2.9.0",
    date: "2026-10-12",
    at: "2026-10-12T00:40:40Z",
    title: "Sports",
    changes: [
      "New Sports button that opens straight to the headlines",
      "USA: NFL, NBA, MLB, NHL, plus Padres, San Diego FC and Arizona teams",
      "Europe: Champions League, Premier League, Formula 1, cycling and tennis",
      "Deutschland: Bundesliga, DFB and Formel 1, in German (kicker, Sportschau)"
    ]
  },
  {
    version: "2.8.0",
    date: "2026-10-12",
    at: "2026-10-12T00:36:06Z",
    title: "World News",
    changes: [
      "New World News button that opens straight to the headlines",
      "Regions: USA, World, EU and Deutschland (German sources: tagesschau, SPIEGEL, ZEIT)",
      "Topics: Politics, Business, Tech, Science, Health and Sports",
      "Each section also lists top news podcasts and YouTube channels"
    ]
  },
  {
    version: "2.7.1",
    date: "2026-10-12",
    at: "2026-10-12T00:26:21Z",
    title: "Exact weather location",
    changes: [
      "New 📍 button next to the home weather: tap once to use your phone's GPS instead of the internet-connection guess (which can say Oceanside when you're in Escondido)",
      "The site remembers your choice and updates when you move; tap 📍 again to switch back",
      "The city shows ≈ when it's a guess and 📍 when it's GPS"
    ]
  },
  {
    version: "2.7.0",
    date: "2026-10-12",
    at: "2026-10-12T00:23:27Z",
    title: "Shortcuts to GoldRabbit and WRadio",
    changes: [
      "Two big buttons at the top open your other apps: GoldRabbit (live stocks) and WRadio (internet radio)"
    ]
  },
  {
    version: "2.6.0",
    date: "2026-10-12",
    at: "2026-10-12T00:03:26Z",
    title: "Aviation events and Money Saver",
    changes: [
      "Flying: new Events section with upcoming air shows and fly-ins, focused on San Diego (SD Air & Space Museum, El Centro Blue Angels, March ARB, plus Oshkosh and SUN 'n FUN)",
      "Flying Events links: Miramar Air Show, FAA safety seminars, EAA Chapter 14, CAF at Gillespie Field and more",
      "New Money Saver button: Groceries, Gas & Car, Travel Deals, Bills & Subscriptions, Shopping & Cash Back, Budget & Invest",
      "Each Money Saver section has 10 tips, 10 YouTube picks and its own news"
    ]
  },
  {
    version: "2.5.0",
    date: "2026-10-11",
    at: "2026-10-11T23:53:43Z",
    title: "Hamfests and live comedy",
    changes: [
      "Ham Radio now has two sections: Shows & News and Hamfests",
      "Hamfests: upcoming events with dates and countdowns (HamTastic San Diego, Pacificon, SuperFest Mesa, Quartzfest, Yuma, HamCation, Hamvention)",
      "Past events drop off automatically; the monthly W6TRW swap meet always shows its next date",
      "Comedy: new Live Shows section for clubs and tours in San Diego, Tempe/Phoenix and Germany"
    ]
  },
  {
    version: "2.4.0",
    date: "2026-10-11",
    at: "2026-10-11T23:41:00Z",
    title: "Meditation, George Carlin and iPhone fixes",
    changes: [
      "New Meditation button: Guided, Sadhguru, Esther Hicks, Jonathan Goldman, Crystal Bowls and Binaural Beats",
      "Sound sections list Spotify picks plus YouTube sessions",
      "George Carlin added to World Comedy",
      "iPhone: Spotify buttons now open the Spotify app on the right search instead of its home screen",
      "iPhone: wolf icon for Add to Home Screen (remove the old shortcut and add it again)"
    ]
  },
  {
    version: "2.3.0",
    date: "2026-10-11",
    at: "2026-10-11T23:27:59Z",
    title: "Comedy and Workout Music",
    changes: [
      "New Comedy button with German Comedy and World Comedy",
      "German Comedy: Gemischtes Hack, Fest & Flauschig, heute-show, Loriot, Der Postillon and more, all in German",
      "World Comedy: SmartLess, Conan, SNL, Netflix Is A Joke, Taskmaster and more",
      "New Workout Music under Fitness: top 10 Spotify playlists and top 10 YouTube workout mixes",
      "Menu adjusts its columns so rows stay even as buttons are added"
    ]
  },
  {
    version: "2.2.0",
    date: "2026-10-11",
    at: "2026-10-11T22:56:30Z",
    title: "Live weather",
    changes: [
      "Home screen shows current weather where you are (approximate location from your internet connection); tap it for the full forecast",
      "New Weather button under San Diego and Tempe with live conditions and a 5-day forecast",
      "Weather guides: NWS forecasts, radar, wind, surf, air quality, plus mountain and desert forecasts for day trips",
      "Tempe weather adds heat safety, monsoon tracking and road conditions",
      "Weather is saved so it still shows when you lose signal"
    ]
  },
  {
    version: "2.1.0",
    date: "2026-10-11",
    at: "2026-10-11T22:38:30Z",
    title: "Wolfie's Hobby Hub and Fitness",
    changes: [
      "New name: Wolfie's Hobby Hub, with a wolf logo and matching app icon",
      "New Fitness button with 24 Hour Fitness, Running SD, Weight Lifting and Plans & Apps",
      "24 Hour Fitness: club finder, SD and Tempe club maps, classes, app and membership help",
      "Running SD: routes like Mission Bay, Lake Miramar and Torrey Pines, run clubs and races",
      "Weight Lifting: top strength podcasts and YouTube coaches",
      "Plans & Apps: free programs, workout apps, calculators and stretching",
      "Hobby menu now fits 2 rows on desktop"
    ]
  },
  {
    version: "2.0.0",
    date: "2026-10-11",
    at: "2026-10-11T22:32:57Z",
    title: "Production ready: faster, works offline, cleaner menu",
    changes: [
      "Cleaner hobby menu: compact tiles with icon and name, 3 per row on phones, 5 on desktop",
      "Works offline: the site and your last headlines open even with no signal in the car",
      "Offline banner, and a warning when headlines are more than 12 hours old",
      "Proper app icon for Add to Home Screen",
      "Link previews with a picture when shared in text, WhatsApp or email",
      "Faster first load: font no longer blocks the page, news file is smaller",
      "Automatic checks catch broken links or data before they go live",
      "News updater retries safely so headline refreshes no longer fail on busy days"
    ]
  },
  {
    version: "1.9.0",
    date: "2026-10-11",
    at: "2026-10-11T22:27:30Z",
    title: "Share with friends",
    changes: [
      "New 📤 Share button: send the site by text, WhatsApp, email or copy the link",
      "Option to share the exact hobby page you're looking at",
      "Fixed the header subtitle looking like a button on phones"
    ]
  },
  {
    version: "1.8.0",
    date: "2026-10-11",
    at: "2026-10-11T22:02:19Z",
    title: "Tempe, Flying and Snorkeling",
    changes: [
      "New Tempe, AZ button with the same 8 categories as San Diego",
      "New Flying button: KMYF, aviation Weather and ATIS KMYF (126.9 MHz)",
      "New Snorkeling button under San Diego with the Scripps Pier underwater camera for visibility"
    ]
  },
  {
    version: "1.7.0",
    date: "2026-10-11",
    at: "2026-10-11T21:50:36Z",
    title: "San Diego",
    changes: [
      "New San Diego button with 8 sub-buttons: Today, This Week, Mountain Biking, Hiking, Breweries, Party, Fun and News",
      "Local event calendars, trails, breweries, venues and San Diego news feeds",
      "Lists can now be shorter or longer than 10"
    ]
  },
  {
    version: "1.6.0",
    date: "2026-10-11",
    at: "2026-10-11T21:43:33Z",
    title: "Traveling",
    changes: [
      "New Traveling hobby with four big sub-buttons: Road Trips USA, Europe, Asia and Camping",
      "Each sub-category has its own podcasts, YouTube and news"
    ]
  },
  {
    version: "1.5.0",
    date: "2026-10-11",
    at: "2026-10-11T21:37:59Z",
    title: "3D Printing and Bambu Lab",
    changes: [
      "New 3D Printing hobby: podcasts, YouTube and news",
      "New Bambu Lab section: official guides, MakerWorld, Bambu-focused videos and news"
    ]
  },
  {
    version: "1.4.0",
    date: "2026-10-11",
    at: "2026-10-11T21:36:39Z",
    title: "Food and Longevity Hacks",
    changes: [
      "New Food hobby: cooking, recipes and food science",
      "New Longevity Hacks hobby: healthspan, sleep, exercise and aging science",
      "Hobby buttons in a 3×3 grid on big screens"
    ]
  },
  {
    version: "1.3.1",
    date: "2026-10-11",
    at: "2026-10-11T21:30:07Z",
    title: "Always load the newest version",
    changes: [
      "Fixed phones and browsers showing an old cached copy after an update"
    ]
  },
  {
    version: "1.3.0",
    date: "2026-10-11",
    at: "2026-10-11T21:23:42Z",
    title: "Computers, AI and DIY Drones",
    changes: [
      "New Computers hobby: PC hardware, Linux and security",
      "New AI hobby: machine learning, chatbots and AI news",
      "New DIY Drones hobby: FPV quads, builds and autopilots",
      "Hobby buttons in a 4-column grid on big screens"
    ]
  },
  {
    version: "1.2.0",
    date: "2026-10-11",
    at: "2026-10-11T21:18:59Z",
    title: "Version history",
    changes: [
      "Version number shown in the header",
      "New \"What's new\" page with the full history"
    ]
  },
  {
    version: "1.1.0",
    date: "2026-10-11",
    title: "Arduino and Electronic Gardening",
    changes: [
      "New Arduino hobby: top 10 podcasts, top 10 YouTube channels, news",
      "New Electronic Gardening hobby: smart watering, sensors, grow lights, hydroponics",
      "Hobby buttons in a 2×2 grid on phones"
    ]
  },
  {
    version: "1.0.0",
    date: "2026-10-11",
    title: "First release",
    changes: [
      "Ham Radio and ESP32 hobbies",
      "Top 10 podcasts with Apple, Spotify and website buttons",
      "Top 10 YouTube channels",
      "Live news headlines, refreshed every 3 hours",
      "Big car-friendly buttons, dark and light mode"
    ]
  }
];
