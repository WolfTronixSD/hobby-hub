# hobby-hub
Wolfie's Hobby Hub


A car-friendly hobby dashboard with big buttons: top 10 podcasts, top 10 YouTube channels and live news for **Ham Radio** (Shows & News, Hamfests), **ESP32**, **Arduino**, **Electronic Gardening**, **Computers**, **AI**, **DIY Drones**, **Food**, **Longevity Hacks**, **3D Printing**, **Bambu Lab**, **Fitness** (24 Hour Fitness, Running SD, Weight Lifting, Workout Music, Plans & Apps), **Comedy** (German, World, Live Shows), **Money Saver** (Groceries, Gas & Car, Travel, Bills, Shopping, Budget & Invest), **Sports** (USA, Europe, Deutschland), **World News** (USA, World, EU, Deutschland, Politics, Business, Tech, Science, Health, Sports), **Meditation** (Guided, Sadhguru, Esther Hicks, Jonathan Goldman, Crystal Bowls, Binaural Beats) and **Traveling** (Road Trips USA, Europe, Asia, Camping) **San Diego** (Today, This Week, Weather, MTB, Hiking, Snorkeling, Breweries, Party, Fun, News), **Tempe, AZ** (same categories) and **Flying** (KMYF, Weather, ATIS, Events). A hobby can have `subs` for sub-categories.

- Static site served by GitHub Pages (no backend).
- `data.js` holds the podcast and YouTube lists. Add a hobby by adding another entry.
- `scripts/fetch_news.py` pulls RSS feeds into `news.json`; the `Update news` workflow runs it hourly (GitHub may skip some scheduled runs) and puts the file on the branch `news`, because `main` is protected. Open pages re-check it every 15 minutes; `news.json` on `main` is only a backup.
- Tip: open the site on your phone and choose "Add to Home Screen" to use it like an app.
- Live weather: Open-Meteo (no key) with approximate location from the IP address (geojs.io, then ipapi.co). A hobby sub with `weather: {name, lat, lon}` shows a live forecast panel.
- Events: a sub can have `events: [{name, date, end, place, desc, url}]` (or `recur: "last-saturday"`); past ones hide automatically.
- Voice control: the 🎤 button (Web Speech API) opens a section by name; add extra spoken words to `ALIASES` in `app.js`.
- Works offline (`sw.js`). Run `node scripts/check_site.mjs` before pushing; CI runs it too.
- Release: bump `APP_VERSION` + CHANGELOG in `version.js`, `CHANGELOG.md`, the `?v=` params in `index.html` and the `CACHE` name in `sw.js`.
- Version: `version.js` holds the version number and history shown on the site; `CHANGELOG.md` mirrors it.
- `trails.js` holds the Trail Picker trails (San Diego and Tempe). The MTB and Hiking pages of both cities show a picker that ranks them by season and the live Open-Meteo forecast; add a trail by adding an entry.
- `apps.js` lists my own apps (the big buttons under the clocks). Each opens in its own tab (`target="hub-<id>"`) so they can run side by side. ✏️ Edit (or long press) hides buttons per phone (localStorage `hiddenApps`); removed ones can be brought back.
- `superlearn/` is Superlearning Alpha: relaxation (breathing orb, binaural beats, nature sounds), then flashcards with spaced repetition, memory, a Lozanov concert mode, own audio files and news read aloud. Own `sw.js` and manifest; the hub's `sw.js` skips it.
- `cookmaster/` is Wolfs CookingMaster, a cookbook (Badisch/Schwäbisch/Bayrisch + Mexican/Spanish/French/smoothies) with Chef Wulf, unit toggle, read-aloud cook mode, cooking log and MQTT friend kitchens. Recipes are plain data in `cookmaster/r-*.js`; `sw.js` skips it.
- `claude3d/` is the Claude 3D Print page: Box Forge plus the community tools print3d and Kiln that let Claude design parts and make Bambu print files. `sw.js` skips it.
- `holdem/` is Howl'em Poker (formerly Apex Hold'em Lab), a single-file 6-max poker game (Texas Hold'em, Omaha, Short Deck, Crazy Pineapple, Seven Card Stud, Razz, Five Card Draw) with five AI bots, a live coach and five languages. For online tables set `FIREBASE_CONFIG` in the file (rules are in `FIRESTORE_RULES`). Its AI-generated voice clips are in `holdem/voice/`, its printable cheat sheets in `holdem/sheets/`, the on-screen version for TV and phone in `holdem/tv/`. `sw.js` skips it.
- `21/` is Apex 21, a single-file card table with Blackjack and 17+4, an exact coach, strategy table and card counting trainer in five languages. Its AI-generated voice clips are in `21/voice/`. `sw.js` skips it.
- `checkup/` is Super Checkup, a self-contained goofy doctor's-office page (eyes, ears, reaction time, eye gym). `sw.js` skips it.
- Lab Rodeo (cowboy lab-marker flash cards) lives in its own repo `lab-rodeo` at https://wolftronixsd.github.io/lab-rodeo/.
- `morse/` redirects to Dit Dah Dojo, the Morse trainer, which now lives at https://wolftronixsd.github.io/morse-trainer/ (repo `morse-trainer`).
- `stepper-lab/` is Stepper Lab, 13 single-file stepper-motor project simulations. `plane-pointer/` is the Plane Pointer design page (3D model, BOM, wiring) plus `PlanePointer_v1.zip` (STL/STEP/CadQuery/MicroPython). `sw.js` skips both. `esp32-audio-lab/` is the ESP32-S3 Audio Lab web flasher (Web Serial, Chrome/Edge) with prebuilt firmwares in `fw/`; `sw.js` skips it too.
- `obd/` is the WolfTronix OBD web flasher (Web Serial, Chrome/Edge) and the signed update files that the boards fetch at home. `extras.h` holds the Hyundai/Kia decoding rules adapted from OBDb (CC BY-SA 4.0). `sw.js` skips the folder.

## License

My own code is [MIT](LICENSE). Libraries, firmware files, recordings and data from others keep their own licenses, see [THIRD_PARTY.md](THIRD_PARTY.md).
