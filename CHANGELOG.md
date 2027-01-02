# Changelog

The site shows this history on its "What's new" page (source: `version.js`).


## 2.106.2 (2027-01-01): Headlines on their own branch

- `Update news` force-pushes one commit with `news.json` to the branch `news`, because `main` will be protected and GitHub Actions cannot bypass rulesets in a personal repo. Hub, CookingMaster 1.17.2 and Superlearning 1.13.1 read it from raw.githubusercontent.com, `news.json` on `main` is the backup.

## 2.106.1 (2027-01-01): Waterfall lamp wiring

- `esp32-audio-lab/` 2.6: SVG wiring for stereo (two MAX98357A, right SD via 470 kΩ) and optional parts in `waterfall/#wiring`, linked from the card and the Wiring tab.

## 2.106.0 (2027-01-01): Waterfall lamp 1.5

- `wt-waterfall` 1.5: 16 MB layout (`fw/boot-ota16`, two 3 MB app slots, `sounds` partition at 0x610000). OTA with `esp_https_ota` from this site (certificate bundle, rollback unless the new firmware plays for 20 s); WiFi credentials from the flasher are copied to NVS because OTA images are not patched. Up to 12 WLEDs in an own task, 8 own scenes, 3 recorded layers (stereo IMA ADPCM, `wt-sounds.bin`), L/R test and swap, new page.
- Recordings: birds (kvgarlic, CC0), stream (gluckose, CC0), summer night (Lisa Redfern, public domain), via the Blanket project.
- Manifest: `extra` (more files to flash), `flash16` (chip). Keep the sound pack format `WTS1` stable: OTA does not update the pack.
- Tested: PC render with sanitizers, full firmware with sound pack in the emulator (no radio), page against a mock API. Not yet tested on a board: OTA download, WLED with several lights, stereo.

## 2.105.0 (2027-01-01): Waterfall lamp 1.4

- `wt-waterfall` 1.4: `wt_find.h` merges up to five mDNS rounds, separate address lookups and `/json/nodes` of every WLED found; own task, progress in `/state` (`wl.pct`). Disconnect, previous `/json/state` restored when leaving a WLED. No WLED selected = nothing is sent (was multicast).

## 2.104.0 (2027-01-01): Waterfall lamp 1.3

- `wt-waterfall` 1.3: version pill and history on the lamp page; compares itself with `hist[0].v` of the live manifest. For each new build raise `LAMP_VERSION`, `VH` in `page.h`, `sw` in `wt_auto.h` and the manifest together.

## 2.103.0 (2027-01-01): Waterfall lamp 1.2, firmware versions

- `wt-waterfall` 1.2: `wt_auto.h` (sun times, day scenes, alarm state machine, LD2450 parser, presence, mist duty and 60 min limit, MQTT discovery). Radar GPIO 18/17, PIR GPIO 4, mist GPIO 10. WLED's Sunrise effect (104) during the ramp.
- Manifest: `hist` per firmware (from the git history), shown as chip, list suffix and history on the card. Add an entry at the top for every new build.
- Tested: PC asserts for clock changes, weekends, snooze and radar frames; scripted alarm in the emulator; page against a mock API. Not yet tested with real radar, mist maker, broker or WLED.

## 2.102.0 (2027-01-01): Waterfall lamp WLED sync, play page, sharing

- `wt-waterfall`: `wt_light.h` sends AudioReactive Sound Sync V2 (44 bytes, UDP 11988, unicast to the chosen WLED or multicast 239.0.0.1, 40/s). Bands are whitened against their slow average; note, splash and thunder events set `samplePeak`. `/json/state` looks per scene, `/json/cfg` one-tap setup, mDNS `_wled._tcp` discovery.
- `esp32-audio-lab/waterfall/`: player with six 8-minute loops, AirPlay picker, sleep timer, matrix guide.
- Audio Lab 2.1: Share button and `?fw=<id>` links; manifest `page`/`pageName`.
- Tested: simulated Waterfall/Matripix effects, mock lamp API, emulator without radio. Not yet tested with a real WLED.

## 2.101.0 (2027-01-01): Audio Lab waterfall lamp

- `esp32-audio-lab/` 2.0: new firmware `wt-waterfall` (USB + UART builds, Arduino-ESP32 3.3.13). `wt_nature.h` is a portable C++ engine (noise bands, bubble model, bird/frog voices, crickets, thunder, wind, pad, FDN reverb, mastering chain); `page.h` is the phone mixer; WiFi optional with own hotspot fallback.
- Manifest: new category `relax`, `wifiopt` in `needs` (empty WiFi name allowed), `preview` (audio player on the card).
- Tested: PC render of all scenes with address/UB sanitizer, engine speed in the ESP32-S3 emulator, mixer page against a mock API. Not yet tested on a real board.

## 2.100.0 (2027-01-01): Mau-Mau and 20 ab multiplayer

- `karten/` 1.8.0: generic `inputFor(p, local, ai, delay)` for every decision (cards, choices, swaps, Mau flag); logical seats from the host, each device rotates (`MP.rot`); lobby with up to 3 guests (`hello`/`lobby`/`welcome` with seat, names, humans, rotated score); host relays guest moves to all; seat kept via sid (sessionStorage / `kst_mp`); `bye` or 60 s silence → host plays that seat (`MP.proxy`) until the next deal makes it a computer seat. Mau-Mau now deals starting left of the dealer (same cards for everyone).
- Tested: 2–4 humans auto and tapped, 20 % message loss, guest reload, guest leaving, guest vanishing; 66 multiplayer and all solo games unchanged.

## 2.99.0 (2027-01-01): 66 multiplayer

- `karten/` 1.7.0: lockstep multiplayer for 66 over the same public MQTT brokers as Skat. Host sends the seed and dealer per hand (`deal`), guest mirrors the dealer so both get the same cards mirrored; only moves travel (`mv` with trump-9 swap / close acts). `need` requests, 900 ms resend, epoch per host session, score handed over in `welcome`, auto-rejoin via `kst_mp` after reload. Solo score kept in `P.s66solo`.
- Tested with two browser windows (BroadcastChannel transport `?mpbc`): 54 auto hands mirrored exactly, 48 tapped hands, 25 % message loss, guest and host reloads.

## 2.98.2 (2026-12-31): card games crash guard

- `karten/` 1.6.2: `recIn` stores only objects, all readers of `S.inputs`/`REPLAY.inputs` guard against empty entries; `resolvePend` always resolves even if bookkeeping throws; `onCrash()` shows message + line and restarts the hand (restores `P` from `S.pSnap`, max 3 in 20 s).

## 2.98.1 (2026-12-30): print sheet via share sheet

- `karten/` 1.6.1: Spielzettel links replaced by buttons; `preloadSheet()` fetches the PDF early, `printSheet()` hands it to `navigator.share` (files) so the user activation survives; desktop falls back to `window.open`. Fixes being stuck in the full-screen PDF in the iPhone home-screen app.

## 2.98.0 (2026-12-30): Schafkopf guide, iPhone safe area

- `karten/` v1.6.0: KGUIDE.schafkopf (rules for real cards, strategy, score pad) and `karten/sheets/Schafkopf-Spielzettel(-A4).pdf`. 📖 tool button opens rules/strategy/print sheet; rules open in their own layer (`#rv`) so a pending choice stays.
- iPhone: `black-translucent` status bar, `--sat/--sab` safe-area insets on the top bar, info pill, overlays and `layout()` (top seat, table centre, hand).

## 2.97.0 (2026-12-30): Card game guides and print sheets

- `karten/` v1.5.0: new `karten/guide.js` (KGUIDE) with Spielbeschreibung and Strategie for 66, 20 ab and Mau-Mau. Rules overlay has tabs Spielbeschreibung / Strategie and a PDF link; menu has Strategie and Spielzettel buttons.
- `karten/sheets/*-Spielzettel(-A4).pdf`: 2-page print sheets (rules + strategy, score pad), made by `node scripts/karten_sheets.mjs <karten version>` from guide.js.

## 2.96.0 (2026-12-30): Howl'em Poker wolf pack mode

- `holdem/` v1.10.0: synthesized howl, pack howl, growl and whimper (`Sfx.howl/pack/growl/whimper`), wolf toasts and bot bubbles (`WOLF`), setting `cfg.wolf` (Settings > Wolf sounds and jokes).

## 2.95.6 (2026-12-30): Howl'em Poker

- `holdem/` is now Howl'em Poker (game v1.9.0 entry updated). Wolf logo, address, saved data and Firebase project unchanged.

## 2.95.5 (2026-12-30): Alpha Wolf Poker

- `holdem/` renamed again, now Alpha Wolf Poker (game v1.9.0 entry updated). Wolf logo, address, saved data and Firebase project unchanged.

## 2.95.4 (2026-12-30): WolfTronix Hold'em Lab

- `holdem/` renamed from Apex Hold'em Lab to WolfTronix Hold'em Lab with `logo.svg` as its logo, favicon and app button image (game v1.9.0). Address, saved data and Firebase project unchanged.

## 2.95.3 (2026-12-30): Apex Hold'em Lab 1.8

- Share with friends button on the start screen and a share icon in the top bar of `holdem/`. Uses the phone share sheet, falls back to copying the link; at an online table it shares the table link.

## 2.95.2 (2026-12-29): WolfTronix OBD 3.1

- Screen pictures on the card, fuel pressure page, Prius v readings, model names in log files, mirror display on a long press. New files `obd/*-3.1.bin`.

## 2.95.1 (2026-12-29): WolfTronix OBD 3.0

- No false alarm from the hybrid cell check, fair turns for special readings, no clearing of codes while driving, recovery from lost reader answers. New files `obd/*-3.0.bin`.

## 2.95.0 (2026-12-28): Apex 21: Blackjack and 17+4

- New `21/`: Blackjack (split, double, surrender, insurance) and 17+4 with an exact coach, strategy table, practice drills and Hi-Lo counting trainer.

## 2.94.0 (2026-12-28): Apex Hold'em Lab 1.7: seven poker games

- `holdem/`: Omaha, Short Deck, Crazy Pineapple, Razz; learning centre with coach tips before the move, leak report, odds calculator and three new exercises. A check is no longer graded as a call.

## 2.93.3 (2026-12-28): WolfTronix OBD 2.9

- Reliable sending of drive logs to the garage display, numbering goes on when a card moves to another board, fast flashing by default. New files `obd/*-2.9.bin`.

## 2.93.2 (2026-12-28): WolfTronix OBD 2.8

- Drive log with fuel pressure, mixture at full gas, and real date and time. New files `obd/*-2.8.bin`.

## 2.93.1 (2026-12-28): WolfTronix OBD 2.7

- Hybrid battery cells also for older Hyundai and Kia hybrids. New files `obd/*-2.7.bin`.

## 2.93.0 (2026-12-28): WolfTronix OBD 2.6

- New look and pages (Service, cost, mixture, last drive, Check-up), drive log on a memory card, fixes for Safari, home WiFi and the gear display. New files `obd/*-2.6.bin`. Boards with version 1.x need one flash by USB, because the updater itself changed.

## 2.92.1 (2026-12-28): WolfTronix OBD 1.3

- Display setting for panels with red and blue exchanged. New files `obd/*-1.3.bin`; the 1.2 files stay for repairs.

## 2.92.0 (2026-12-27): WolfTronix OBD 1.2

- `obd/` is the web flasher for the WolfTronix OBD car display plus its update files. Boards read `<board>.txt` (version) and fetch `<board>-<version>.bin`, which must be signed. `sw.js` skips it.

## 2.91.0 (2026-12-26): Apex Hold'em Lab 1.6.0

- `FIREBASE_CONFIG` set (project `apex-poker-88308`; anonymous sign-in and Firestore with `FIRESTORE_RULES` must be on). Clearer messages when one of them is missing.

## 2.90.0 (2026-12-26): Superlearning 1.13.0

- `superlearn/lists.js`: `ansList(card)` names what a "How many…?" answer counts (country borders from mledoze/countries, ODbL, plus the `COUNTED` patterns). It returns a list only when its length equals the card's answer. Add new sets to `COUNTED`.

## 2.89.1 (2026-12-26): Superlearning 1.12.1

- Cards with choices (`card.c`) show them in learn, type and concert (`cardOpts`, `optsHtml` in `superlearn/cards.js`); blitz takes its wrong answer from them; editing a deck keeps them.

## 2.89.0 (2026-12-26): Apex Hold'em Lab 1.5.0

- Quiz (`Quiz`, `QuizGen`; `holdem/?quiz` opens it), cheat-sheet reader as an overlay (`Reader`, `postMessage('apex-back')`), version list `VERSIONS` in `holdem/index.html`: add an entry with every release.

## 2.88.0 (2026-12-26): Poker cheat sheet reader

- `holdem/tv/{lang}.html`: four boards (`{lang}-1..4.jpg`) with arrow keys, taps and full screen on wide screens; text view on phones (`?view=tv|txt`). `holdem/tv/` picks the language. Replaces `holdem/sheets/Poker-Tafel-*.jpg`.

## 2.87.1 (2026-12-26): Poker TV board

- `holdem/sheets/Poker-Tafel-{lang}.jpg` (2560×1440), linked in the help next to the cheat sheet.

## 2.87.0 (2026-12-26): Poker cheat sheet

- `holdem/sheets/Poker-Spickzettel-{lang}[-A4].pdf`: four pages (ranking, memory techniques, Hold'em strategy, Stud and Draw), US Letter and A4; `UI.sheetUrl()` picks the paper size. Help has a new tab from `MEMO`.

## 2.86.1 (2026-12-26): Doppelkopf 1.18.1 result screen

- `doko/index.html`: `showResult` signs every line from the winner's side (Re if nobody wins), so the rows add up to the Spielwert; "Gegen die Alten" is shown under Sonderpunkte; heading left-aligned. Scoring in `settle` is unchanged.

## 2.86.0 (2026-12-25): Seven Card Stud and Five Card Draw

- `holdem/index.html`: `G.v` = `holdem` | `stud` | `draw`. Stud: $2 ante, $5 bring-in, fixed limit 10/20, bet plus three raises. Draw: blinds 5/10, no limit, one swap of up to five cards. `winChance` simulates each variant (stud counts dead cards, draw uses the opponents' swap counts). New clips in `holdem/voice/*-extra.bin`.

## 2.85.0 (2026-12-25): Apex Hold'em Lab voices

- `holdem/voice/{lang}-{core|nice|naughty}.bin`: pre-rendered neural speech (Supertonic 3, AI-generated; 6 speakers), loaded on demand by `Clips` in `holdem/index.html`. System voice stays as fallback. After changing a pack, raise `VOICE_VER`; after changing `BANTER`, action words or hand names in `TXT`, the clips must be re-rendered.

## 2.84.0 (2026-12-25): Apex Hold'em Lab

- `holdem/index.html`: single-file 6-max No-Limit Hold'em trainer. Pure engine (evaluator, min-raise, side pots, Monte Carlo equity), 5 bot profiles, coach, RFI heatmap, `TXT`/`HELP`/`BANTER` in en/de/bad/swb/bay, Web Audio synthesis, speechSynthesis, localStorage key `apexHoldemLab.v1`. Multiplayer uses Firestore once a web config is set (`FIREBASE_CONFIG` or the lobby); otherwise solo. `sw.js` skips it.

## 2.83.1 (2026-12-22): CookingMaster 1.17.1 Tempe weather

- `cookmaster/weather.js`: fourth place Tempe (America/Phoenix), cache key `cm.wx2`, time-difference note for Tempe; grid is 4 columns, 2 on phones.

## 2.83.0 (2026-12-22): CookingMaster 1.17.0 realistic bells

- `cookmaster/sound.js`: `realBell()` plays a recording from `cookmaster/snd/` when present, else `modelBell()`: pre-rendered strike buffers from real minor-third bell partials (detuned pairs for the bronze warble, clapper click), swinging strike patterns and a generated tower reverb. `SND.BELLS.kirche` uses it (3-bell peal), new `SND.BELLS.halberstung` (small chapel bell). `SND.stopBell()` fades out a ringing bell when another one is tapped.

## 2.82.0 (2026-12-21): Schafkopf extras, review, same deal, AI level

- `karten/` 1.4.0: Klopfen/Kontra/Re/Ramsch (`S.mult`, `SK.ramschAI`), Bavarian deck generated at runtime from the French SVGs (`cardSvgFor`, `setDeck`), trick log `S.tlog` + `showReview` with `revReason`, `sameAgain()` restores `P` and replays the seed, AI noise per level, Mau-Mau `mm9`/`mmA`. 11.388 computer games and 503 undo checks without errors.

## 2.81.0 (2026-12-21): undo, hint, last trick

- `karten/` 1.3.0: seeded RNG per hand (`mulberry32`), every human input recorded (`S.inputs`: card/ch/swap/act); undo restarts the hand with the same seed and replays inputs instantly (`RP`). 486 automated undo checks restored the exact state. Hint (`pend.ai`), last trick overlay, `P.cfg.fast`, `P.cfg.autoOne`, `P.st` win rate.
- skat 1.39.0: `#bUndo` round button, `S.undoStack` (12), `moveLog` in snapshots; shared styles synced.

## 2.80.0 (2026-12-21): CookingMaster 1.16.0 Christmas kitchen

- `cookmaster/xmas.js` (#/xmas: Advent calendar, countdown, snow canvas, menu, bake list, December home banner) and `cookmaster/tools.js` (#/calc kitchen calculator, #/swipe recipe swipe). Both register through `window.CM_ADDONS`, which `app.js` runs before the first render with a helper API.
- 5 recipes in `r-baden.js` / `r-backen.js` with English texts in `en/`; `SND.BELLS.tannenbaum`.

## 2.79.0 (2026-12-21): funnier lines, Slang dialect

- shared `05-dialects.js`: more `QUIPS.beach` lines for seats 1/2 and new `DIA.slang` (+ `DIALECTS` entry); skat 1.38.0, doko 1.18.0.
- `karten/` 1.2.0: `KQ` quips per persona (andy, kalle, melli) + slang pool, `kq()` on tricks/results/greet, Mau-Mau 7/8/draw lines; menu toggles `talk`, `slang`.

## 2.78.0 (2026-12-21): card games sound and look

- `karten/` 1.1.0: Web-Audio core and card/shuffle/sweep/win/lose sounds from Skat, own wave+gull ambience, speechSynthesis voices per seat; `#mat` towel, `dealAnim()`, `.card.win`, `floatTxt()`, `confetti()`; menu toggles; `?bench` mode (no rendering, microtask waits) runs ~500 games/s per game.
- 20 ab: clubs forces everyone in; Mau-Mau pass button when stack and pile are empty; Wenz/Solo thresholds lowered (Wenz 5 %, won 78 %).

## 2.77.1 (2026-12-21): 20 ab deals 3 + 2

- `karten/` 1.0.1: 20 ab deals 3 cards, trump is chosen from them, then 2 more (as in Brostedt’s rules and the “Zwanzig Ab” app).

## 2.77.0 (2026-12-20): Schafkopf, 66, 20 ab, Mau-Mau

- New page `karten/` (single file, `KARTEN_VERSION` 1.0.0): one beach table engine for 2–4 seats with card art, scene and avatars taken from Skat/Doko; games `?g=schafkopf|66|20ab|maumau`, `?auto&turbo` for computer-only test games, scores in localStorage `karten-strand-v1`.
- Four hub buttons; `scripts/selftest.mjs` plays all four and checks invariants (120 eyes, zero-sum, legal cards, 32 cards in Mau-Mau) and overlaps at 4 screen sizes.

## 2.76.4 (2026-12-20): review tip layout and reasons

- shared `06-coach-extras.js`: `.rvTip .rcs` gets its own box (no overflow upward), `revName()` colours suits and forces text glyphs (U+FE0E); new reasons “played blind with too many points” and “led into partner’s sure trick”.

## 2.76.3 (2026-12-20): review explains the AI card

- shared `06-coach-extras.js`: `revReason()` compares the played and the suggested card in that trick (would it win, points given or added, earlier rounds of the suit, trump lead) and adds a `.rvWhy` sentence under each tip. One change, both games (skat v1.37.2, doko v1.17.2).

## 2.76.2 (2026-12-20): Peter's Apfelkuchen

- cookmaster v1.15.1: new recipe `ds-peters-apfelkuchen` (r:"ds", by:"Peter") in r-backen.js plus English text in en/r-backen.js, transcribed from Wolfgang's photo of Peter's recipe sheet. Handwritten note "2× Zitrone + 1 Pck. Gelatine + Zucker" is part of the Belag (confirmed by Wolfgang); other notes left out.


## 2.76.1 (2026-12-19): review of Skat and Doppelkopf

- doko v1.17.1: `aiWantsAnnounce` level-0 need Re 84→94, Kontra 90→100 (solo unchanged). Sims before: Re announced in 79 % of games (83 % success), Kontra 24 % (58 %); after: Re ~53 %, Kontra ~10 % (80 %).
- skat v1.37.1: `fitPlates()` abbreviates first, shrinks to min 10 px, then ellipsis.
- both: title shows `Math.max(1, P.gameNo)`.
- Review also checked: self-test (88 Skat, 58 Doppelkopf games, 4 screen sizes) clean; Skat declarer wins 79 %, no overbids.

## 2.76.0 (2026-12-19): Superlearning German memory tricks

- superlearn v1.12.0 (`memo.js`): `S.memo.peg` can be "de", "en" or "both" (one-time migration `S.memo.pv = 2` moves non-German users to "both"); `pegChip`/`pegLine` show the English word under the German one in "both". `pegLangChips()`/`bindPegLang()` are global and used in the workout's number feedback (`train.js`). New `germanTricks()` sheet with `REIM` (Zahl-Reim 1–10), `FORM` (Zahl-Form 0–9), `VERSE` (16 Merksprüche, negative year = BC) and games `reim` and `spruch`; history hints add the matching verse via `verseFor(y)`.

## 2.75.0 (2026-12-19): Superlearning faces match names

- superlearn v1.11.1: `HOOKS` entries carry a gender (`m`/`f`); `faceFor` picks a man or woman emoji face to match, and `choices()` fills the four answer buttons with same-gender names (round people first, then other `HOOKS` names).

## 2.74.0 (2026-12-19): CookingMaster v1.15.0, English mode complete

- New `cookmaster/en/*.js` (recipes per file via `EN_R({id: {d, p, us, fun}})`, plus guides, preserve, halberstung, einkauf, quiz, about). `lang.js` loads them with `document.write` only when `cm.lang` is "en", so German and Badisch load nothing extra. English steps keep °C/cm/g so `convText` still converts; `addTimers`/`stepTimers` also match "min/h/sec". `readAll` and `stepSpeech` speak English. `CM_HISTORY_EN` gives the version history in English. When a recipe or guide text changes in German, update the matching `en/` file too (verify step counts match).

## 2.73.0 (2026-12-19): Superlearning memory gym

- superlearn v1.11.0: new `train.js` (one IIFE, state in `S.train`). `Views.workout` (4 rounds: digits with adaptive length `S.train.w.lvl`, 8-of-16 word recall, 4 names, 6-item order; own streak in `S.train.w`), `Views.names` (made-up people from `HOOKS` name pictures, saved people with an optional 120 px photo), `Views.palace` (route editor in `S.train.route`, practice walk and own-list walk). Home gets the workout card on top plus two tiles; the Numbers & dates hub links the palace.

## 2.72.0 (2026-12-19): CookingMaster v1.14.0, shopping list and cook mode

- Shopping list (`#/plan`): new "Rezepte für die Einkaufsliste" picker. Picks are stored in `cm.shopPick` as `[{id, s}]`, scaled by servings and merged with the week plan and extra items; count units round up. Each item shows the recipes it's for. "🛒 Auf die Einkaufsliste" on a recipe now adds a pick instead of loose items. Share, download and print use the current language.
- Cook mode: wake lock is requested again on `visibilitychange`, A−/A+ text size (`cm.cookFs`), big timer buttons per step, quick timers (1 to 60 min), running timers shown inside cook mode, swipe and arrow keys, tickable ingredients. Fixes the ingredients sheet opening behind cook mode.
- English phrases in `lang.js`, a few Badisch words in `dialect.js`.

## 2.71.0 (2026-12-19): Apple show pages for podcasts

- Podcast entries can carry an `apple:` show-page URL (looked up with the iTunes Search API, each match checked by name and publisher). `podcastCard` uses it for the 🎵 Apple button and keeps `url` as the 🌐 Website button. Old entries with the show page in `url` still work.
- Shows without a confident match keep the Apple search.

## 2.70.0 (2026-12-19): CookingMaster in English

- cookmaster v1.13.0: new `lang.js` (`window.LANG`, `cm.lang` = `en`). Like `dialect.js` it walks the DOM with a MutationObserver, but swaps whole trimmed text nodes (plus `title`/`placeholder`) from the `T` phrase table, `RULES` regexes for dynamic text (times, servings, counts, metric units, dates), and recipe data (`r.n` → `r.en`, ingredient `x[2]` → `x[3]`). Untranslated text stays German. `html.lang-en` hides the duplicate English sub-lines. `#dialbtn` now cycles Hochdeutsch → Badisch → English (reload when leaving a mode). Translated toasts are spoken with an English voice.

## 2.69.0 (2026-12-19): CookingMaster share button

- cookmaster v1.12.0: header button `#appsharebtn` calls `shareApp()`. On `#/r/ID` it reuses `shareRecipe()`; elsewhere it opens a sheet with the app link (optionally the current page's hash, checkbox `#shdeep`), native share when `navigator.share` exists, WhatsApp, SMS, email, copy and QR. `qrDialog(link, label)` now takes any link (defaults to the kitchen invite). New route `#/share` (tile in `MORE` → Hilfe) opens the sheet for the whole app and returns to `#/more`.

## 2.68.0 (2026-12-19): CookingMaster shopping helper, Tempe guide, Arizona recipes

- cookmaster v1.11.0: new `einkauf.js` (`AISLES` keyword classifier `aisleOf()`, `AISLE_ORDER`, `SHOP_CITIES` per-aisle store hints for sd/tempe/sinz, `TEMPE_SHOP`, `TEMPE_TIPS`). `#/plan` groups the list by aisle with a city picker (`cm.shopCity`); print/download/share use the grouped text. `#/shop/tempe` page, Tempe chip in `shopSwitch`, `tempe` area for family places.
- New `r-arizona.js`: region `az` (12 recipes, PAIR/SD_PAIR/HISTORY entries); added to `CATS` and the roulette "world" filter.
- Home quick menu cut from 18 to 8 buttons (region tiles already cover Helga/Backen/Süß); `#/more` grouped into 5 topics via `MORE`. Fixed a garbled 1.10.0 entry in `CM_HISTORY`.

## 2.67.0 (2026-12-19): Superlearning numbers & dates

- superlearn v1.10.0: new `superlearn/memo.js` (views `memo`, `memoq`, `memobday`, `memophone`, `memospan`). Major System code, peg words 00–99 in DE and EN (`majorOf()` decodes every peg back to its number), history dates (83), famous birthdays (45), own birthdays/phone numbers in `S.memo`. Adds decks `memo-pegs-*`, `memo-hist-*`, `memo-bday-*` to `BUILTIN_DECKS`.

## 2.66.0 (2026-12-18): solo practice, counting practice, shared code, self-test

- `shared/` holds 10 code blocks used by both games, marked `@shared:NAME` in each index.html; `scripts/shared.mjs` (check/sync/from) and `check_site.mjs` fails if one copy drifts.
- `scripts/selftest.mjs`: plays Skat and Doppelkopf in auto mode, checks Kontra rule, 120/240 card points, zero-sum Doppelkopf scores, page errors, stalls, and label overlaps at 844×390, 932×430, 667×375, 390×844.
- doko v1.17.0: `P.cfg.dkDrill` {type D/B/F/mix, who me/opp/mix}, `dkDrillDeal` picks a fitting hand, reservations skipped, practice not scored.
- shared `10-count-quiz.js`: counting questions after tricks 3/6 (Skat) or 4/8 (Doppelkopf), menu toggle `P.cfg.countQ`, stats `P.countStats`.
- skat v1.37.0: `fitPlates()` shrinks/abbreviates plate status by neighbour distance (portrait and small landscape); doko `fitSub()` also runs after `updatePlates()`.

## 2.65.0 (2026-12-19): 2027 hamfest dates

- data.js `ham-events.events`: dropped past 2026 entries (Pacificon, HamTastic, SuperFest); added Thunderbird Hamfest, Visalia IDXC, Scottsdale ARC, HAM RADIO Friedrichshafen, Field Day, Bored Net Micro Expo, Southern Arizona Hamfest; Yuma fixed to Feb 26-27. Sources: event sites and ARRL hamfest calendar (checked 2026-12-19).

## 2.64.5 (2026-12-18): Skat game help, fair Zocker, Doppelkopf partner badge

- skat v1.36.6: `skatExplain()`/`showSkatExplain()` on `#gameInfo` tap. Removed the shared `if(!IS_D)` wrappers that made persona `z` call Kontra (18 %) / Re (20 %) at random; persona now shifts the thresholds in `aiWantsKontra`/`aiWantsRe` (z −0,5, v +0,5). Sim: 161 games, 2 Zocker, 10 Kontras, all with ≥ 3 trumps.
- doko v1.16.2: `.mate` 🤝 in `updatePlates()` from `S.known[0]`.

## 2.64.4 (2026-12-16): Keep other apps' offline caches

- sw.js `activate` deleted every cache on the origin except its own, including `ditdahdojo-*` (morse-trainer) and `superlearn-*`, so those apps broke offline after each hub release. Now it only deletes `hobby-hub-*` caches.

## 2.64.3 (2026-12-16): Doppelkopf partner in top line

- doko v1.16.1: `#tsub` gets `.tn` (own name) and `.pm` (known partners from `S.known[0]`); `fitSub()` hides the name, shrinks to 82 %, then moves the line under `#gameInfo` instead of clipping.

## 2.64.2 (2026-12-15): Doppelkopf hard AI

- doko v1.16.0: `mcCons()` rejects Monte-Carlo deals that contradict announcements in a normal game (Re announcer must hold an unplayed Kreuz-Dame, Kontra announcer none; up to 20 retries); `mcChoose` 40 → 70 samples, time budget 140 → 220 ms.

## 2.64.1 (2026-12-15): Claude 3D Print button

- New `claude3d/` page (self-contained, skipped by `sw.js`) and app button: Box Forge, print3d (mfranzon/print3d) and Kiln (codeofaxel/Kiln) with install commands.

## 2.64.0 (2026-12-15): Trail Picker, Tide Wolf and Box Forge

- New `trails.js` (`TRAIL_AREAS`): 17 San Diego and 13 Tempe trails with type, zone, level, length, climb, shade, mud flag and best/ok months.
- app.js: Trail Picker panel on sd-mtb, sd-hike, tp-mtb, tp-hike (podcasts tab). One Open-Meteo call per area (daily, past_days=3, forecast_days=5, cached 30 min); `scoreTrail()` scores season, heat (eased by shade), cold, mountain snow, storms, rain chance, mud from the last 3 days' rain and wind. Top 5 with reasons, start-time tip, Apple Maps and info links.
- apps.js: Tide Wolf and Box Forge buttons.

## 2.63.15 (2026-12-13): Skat Kontra gate

- skat v1.36.5: hard gate in `aiWantsKontra` (suit: ≥3 trumps or 2 trumps + 2 aces; grand: ≥2 jacks or 3 aces); `aiWantsRe` no longer random on level 0 (threshold 4.2).

## 2.63.14 (2026-12-13): Skat replay Ramsch, Kontra AI

- skat v1.36.4: `#rRep` on Ramsch result; `S.replay.mode` keeps ramsch/bock/normal and skips `gameMode()` (queue untouched). Skat cards in result were inside `<p>` (parser closed it before the card `<div>`s) → `<div>`. `aiWantsKontra` now `kontraScore()` ≥ 7,2 (Schwer 6,8), Andy −0,3, Melli +0,2, +0,3 if bid ≥ 36, no random Kontra on Leicht (sims: declarer used to win 80–85 % after AI Kontra).

## 2.63.13 (2026-12-13): Superlearning car-mode answer pause

- superlearn v1.9.1: `Car.TAIL` (1100 ms) passed as `tail` when the answer is spoken; `CarVoice` waits it out before resuming the silent keep-alive track / AudioContext, then the mic listens. Second "twice" gap 900 → 600 ms.

## 2.63.12 (2026-12-08): Neue Timer-Glocken

- Selectable synthesized bells for the kitchen timer

## 2.63.11 (2026-12-10): Skat rest-trick reveal

- skat v1.36.3: `showRest(x)` panel with all remaining hands before `autoRest`/`claimRest` finish the game.

## 2.63.10 (2026-12-10): Skat Kontra/schenken fix

- skat v1.36.2: `aiMaybeSchenken` returns early when `S.kontraBy>=0`.

## 2.63.9 (2026-12-10): Skat saxon sort

- skat v1.36.1: `sortHand` wrapper uses `{type:'saxon'}` when `S.drill` or a saxon game is active and no game is passed.

## 2.63.8 (2026-12-10): Skat drill for Sächsische Spitze

- skat v1.36.0: `P.cfg.drill` (me/opp/mix) → `drillSeat()`, `drillDeal()` deals a Saxon hand (strength 6,9–9,6) to the declarer, bidding skipped (bid 18), `S.practice`; `cands()` and `gameChoicePanel` offer only Saxon while `S.drill`; menu `openDrill()`. Not in multiplayer or daily/replay.

## 2.63.7 (2026-12-08): Knöpfe auf Samsung & WhatsApp-Browser

- Buttons work on phones/in-app browsers without speech synthesis

## 2.63.6 (2026-12-09): Doppelkopf game explanation, top-left fit

- doko v1.15.3: `#gameInfo` tap → `showGameExplain()`/`gameExplain(g)` popup (silent wedding shown as Normalspiel to others); `gmodeText()` returns only Bock/Vorbehalte once a game is set; `fitTop()` shrinks/clips/hides `#gmode` and `#tsub` before plates.

## 2.63.5 (2026-12-09): tap to zoom results

- skat v1.35.3, doko v1.15.2: a tap inside the result panel (not on a button) toggles `ov._big` (zoom ×1,45 of the fitted value, min 1, max 1,6, `overflow-y:auto`); `.zhint` line shows the hint; new overlay content resets it.

## 2.63.4 (2026-12-09): long app names fit

- `fitAppNames()` in app.js shrinks `.app-btn b` (down to 62 %) until it fits its column; runs after `renderApps()`, on resize and after fonts load.

## 2.63.3 (2026-12-08): Badische Linsensuppe & bessere Suche

- Badische Linsensuppe, smarter search, add-own from empty search

## 2.63.2 (2026-12-08): Skat game label not doubled

- skat v1.35.2: `gmodeText()` returns only Bock once a declarer has a game (the game is already in `#gameInfo` and the plate); `fitGmode()` shortens the label (drops the last `·` part) or caps its width before the opponent plates/`#gameInfo`.

## 2.63.1 (2026-12-08): game mode label, result fit

- skat v1.35.1, doko v1.15.1: `#gmode` label under/next to the game number (polled from `S`), `fitResultOv()` zooms result panels to fit short landscape screens.

## 2.63.0 (2026-12-08): Skat & Doppelkopf readability

- skat v1.35.0, doko v1.15.0: `cfg.bigc` (cw ×1,15), `cfg.rows2` (two-row `handPos` in portrait), `cfg.hic` (darker `suitColor`, stroked indices), `cfg.lastBig` (`#lastBig` before `collectTrick`), `cfg.annCard` (new `voices/cards-de-{m,f,k}.json`, 32 Supertonic clips each); larger landscape trick scale.

## 2.62.0 (2026-12-08): Superlearning stats, quick quiz, own decks, sounds

- superlearn v1.9.0: `plus.js`. `dueFirst()` orders quiz/type pools and puts due cards ahead in silent car queues (cards shown silently get a 12 h first interval); `grade()` wrapper records `S.subjStats` and `S.revDays`; new `stats` view (streak, best streak, today, total, accuracy, due, 7-day bars, per-subject mastery/accuracy); car setup shows unseen offline stock with "Save 150" and tops up in the background below 60; `quickQuiz()` (10 cards, due first) on home and deck pages; `openPaste()` paste-or-CSV deck maker, also in the loader sheet; `PRESETS` sleep/nap/unwind/focus/deep-work on Relax and Meditate.

## 2.61.19 (2026-12-08): Wetter in °C und °F

- Weather shows both Celsius and Fahrenheit

## 2.61.18 (2026-12-08): Demo-Video mit Ton

- Demo video now plays with music and voice

## 2.61.17 (2026-12-08): Des Erbse-Bohne-Linse-Lied

- Erbse-Bohne-Linse song with karaoke and videos

## 2.61.16 (2026-12-08): Chef Wulfs Vorführung uff Badisch

- Badisch demo slideshow and video for CookingMaster

## 2.61.15 (2026-12-08): CookingMaster invite landing

- cookmaster v1.8.1: `#/join/CODE~Name` redirects to `#/` with `welcomeBox()`.

## 2.61.14 (2026-12-08): CookingMaster version & feedback

- cookmaster v1.8.0: `about.js` (`CM_VERSION`, `CM_HISTORY`), `#/about` with feedback shared as retained `fb/<id>` and votes in the member record.

## 2.61.13 (2026-12-08): CookingMaster family photo album

- cookmaster v1.7.0: `#/album` (images in IndexedDB, shared as retained `alb/<id>` 480px JPEG in the kitchen room, video still frames).

## 2.61.12 (2026-12-08): CookingMaster radio & Badisch mode

- cookmaster v1.6.0: `radio.js` (`#/music`, radio bar, own stations in localStorage), `dialect.js` (Badisch word map via MutationObserver, wraps `SND.say`).

## 2.61.11 (2026-12-08): CookingMaster baking & desserts

- cookmaster v1.5.0: `r-backen.js` (regions `bk`, `ds`, 20 recipes, `CROSS` links), unit Glas.

## 2.61.10 (2026-12-08): CookingMaster Helga soup & photos

- cookmaster v1.4.3: `h-tessiner-lauchsuppe`, `img/h-lasagne*.jpg`, recipe `gal` gallery field.

## 2.61.9 (2026-12-08): CookingMaster Helga's lasagne

- cookmaster v1.4.2: `h-lasagne` in `r-helga.js`.

## 2.61.8 (2026-12-08): CookingMaster Sinzheim winemakers

- cookmaster v1.4.1: wine groups in `SINZ_SHOP`, pairing link to `#/shop/sinzheim` for helga/hb/b recipes.

## 2.61.7 (2026-12-08): CookingMaster weather, quiz, links, Helga photo

- cookmaster v1.4.0: `weather.js` (Open-Meteo, 30 min cache), `quiz.js` (`#/bigquiz`, `#/links`), YouTube search button, `helga.jpg` / `helga-mini.jpg` with `ico()` helper.

## 2.61.6 (2026-12-08): CookingMaster Helga's cookbook

- cookmaster v1.3.0: `r-helga.js` (35 recipes, groups `HELGA_GROUPS`, `HELGA_LEXIKON`), grouped Helga page, Leiberstung in `SINZ_SHOP`, units Tasse/Becher/Beutel.

## 2.61.5 (2026-12-08): CookingMaster Sinzheim season calendar

- cookmaster v1.2.2: `#/season/sinzheim` (data `SEASON_SINZ`, `SEASON_SINZ_NOTE` in `halberstung.js`), month picker on both season pages.

## 2.61.4 (2026-12-08): CookingMaster Sinzheim shopping & family places

- cookmaster v1.2.1: `#/shop/sinzheim` (data `SINZ_SHOP`, `SINZ_TIPS` in `halberstung.js`), `#/shop/family`; own places shared as retained `place/<id>`; backup now includes own recipes and places; cook mode closes on navigation.

## 2.61.3 (2026-12-08): CookingMaster Helga, friends' recipes, cooking together

- cookmaster v1.2.0: `helga.js` adds region `helga`; own recipes (`#/new`, `#/edit`, shared as retained `rec/<id>`), proposals + votes, `#/roulette`, `#/mystery`, Koch-Duell (`duel`, `duelE`, `duelW`), live cook-along crew (`p/<uid>`), `react` and `timer` topics.

## 2.61.2 (2026-12-07): CookingMaster Halberstung frog logo

- cookmaster v1.1.1: `frog-halberstung.webp` / `-192.png` (background cut out) replace the SVG frog; CSS `hop` / `bigjump` animations.

## 2.61.1 (2026-12-07): CookingMaster Halberstung & preserving

- cookmaster v1.1.0: `halberstung.js` adds region `hb` (route `#/halberstung`, frog SVG, `SND.quak()`), `preserve.js` adds `#/preserve`.

## 2.61.0 (2026-12-07): Wolfs CookingMaster

- New `cookmaster/` app (own folder, skipped by `sw.js`): recipes in `r-*.js`, guides in `guides.js`, WebAudio bark/music + speechSynthesis in `sound.js`, MQTT friend kitchens in `friends.js`, hash-routed UI in `app.js`. Button added to `apps.js`, German food feed `cookmaster` added to `fetch_news.py`.

## 2.60.2 (2026-12-07): Superlearning car shuffle

- superlearn v1.8.1: `carMix()` in `carread.js` gives every car queue (silent and voice mode, each start and each new batch) a fresh random order, keeps cards of the same kind (front with digits masked) apart, and never starts with the card just shown.

## 2.60.1 (2026-12-07): Skat & Doppelkopf card magnifier

- skat v1.34.0, doko v1.14.0: `#zoomOv` magnifier (tap table/result cards, long-press hand cards with click suppression), `realCards` carry `data-cids`, review cards at 40 px.

## 2.60.0 (2026-12-06): Superlearning silent car mode

- superlearn v1.8.0: `carread.js`. `S.car.read` (on by default) makes car mode silent: `Car.say` is a no-op, the loop shows question and answer for `S.car.qSec`/`S.car.aSec` seconds plus extra for long text, with a countdown bar. One-tap subject tiles build a per-subject "Car mix" deck (`deck.carmix`) from your decks, the library, generators and online top-up to 100+. The queue holds unseen cards (`S.carSeen`); when it empties, 50 new cards are fetched, or the deck restarts shuffled.

## 2.59.0 (2026-12-06): Skat & Doppelkopf league, review, AI characters

- doko v1.13.0: five-player mode (`cfg.five`, Uschi takes the dealer's seat, `P.s5`/`P.d5`), Armut and Pflichtsolo over MQTT (`rAsk` kinds `armut`, `armutT`, `pflicht`), seeded daily challenge with snapshot/restore, `P.dst` statistics.
- skat v1.33.0 + doko: review (`S.rev`, marks in `showTricks`), AI characters (`cfg.pers`), league in `localStorage.strandLiga` (also written by `skat/schreiber.html`), card backs/table tops/night mode, emoji reaction bar online; skat stats by game type and daily share text.

## 2.58.0 (2026-12-05): Superlearning version badge and history

- superlearn v1.7.0: `history.js` adds a version pill (`#verBtn`) next to the brand in the top bar and a bilingual "What's new" sheet built from `SL_HISTORY`; `S.seenVer` drives a dot for unseen updates; settings footer reads `SL_VERSION`; the idle mixer pill shows only 🎛️ on phones so the top bar fits.

## 2.57.2 (2026-12-05): Superlearning car voice hotfix

- superlearn v1.6.2: `S.car.out` defaults to `device` again (one-time migration `S.car.outV2`); online voice gets a 4 s start timeout plus a length-based end watchdog and falls back to plain `Voice.say` at once; the CarPlay trick no longer waits forever on `AudioContext.suspend/resume` and leaves `navigator.audioSession` alone; the start tap primes `speechSynthesis`, and the media player is only unlocked in online mode.

## 2.57.1 (2026-12-05): Superlearning car voice via CarPlay

- superlearn v1.6.1: `carvoice.js`. iOS plays `speechSynthesis` on its own route (often the phone speaker under CarPlay). Car mode now speaks through a media element with an online MP3 voice (chunks of ≤180 chars, playbackRate for speed, unlocked on the start tap, falls back to the device voice and after two failures switches to the CarPlay trick), or the device voice while the AudioContext is suspended, the silent Now Playing loop paused and `navigator.audioSession.type` set to auto.

## 2.57.0 (2026-12-05): Superlearning Ham Radio Academy

- superlearn v1.6.0: `ham.js` plus `ham/{tech,general,extra}.json` and the pool figures (NCVEC pools, public domain, via russolsen/ham_radio_question_pool; answer keys cross-checked against the official PDFs incl. Feb 2026 errata). Pools load on demand and register as built-in decks `ham-tech`, `ham-general`, `ham-extra`; new views `ham` and `hamq` (practice and exam); quiz and car mode keep the official A–D order (`card.ord`); learn/type on ham decks open the multiple-choice screen; car mode skips internet top-ups for ham decks.

## 2.56.1 (2026-12-05): scorekeeper, Doppelkopf house rules, learning mode

- New skat/schreiber.html, linked from both game menus.
  - Skat: 3 or 4 players (dealer sits out at 4); game value from base value, Spitzen and levels, including overbid, Kontra/Re and Bock; Seeger-Fabian totals.
  - Doppelkopf: 4 or 5 players; normal game, wedding or solo, points from losers' eyes, announcements, extra points and Bock, solo ×3, sum check.
  - Undo last entry, new list, print (Letter/A4 by time zone), share; data kept in localStorage.
- Doppelkopf v1.12.0 house rules:
  - Schweinchen: both ♦A become the highest trumps.
  - Armut: three trumps or fewer can be handed to a partner, who returns his weakest cards; single player only.
  - Bock rounds: triggered by 120:120 or a lost Re/Kontra, 4 games ×2, at most 8 pending.
  - Pflichtsolo: forced at the end of a list for anyone without a solo.
  - Plate badges for solo, wedding, poverty and pigs.
- Learning mode (cfg.lern) in Skat v1.32.0 and Doppelkopf: compares your card with the coach's suggestion and explains the difference (trick lost, overtaking a partner, giving away points, leading trumps or not).
- Doppelkopf gets Skat's own-voice recording, stored in IndexedDB "doko-voices".
- Both games:
  - Home-screen hint (iOS share instructions, Android install prompt) on the hub.
  - apple-touch-icon; the service worker is registered from the game pages for offline use.
  - Guests auto-rejoin a room they joined in the last 6 h after a reload.

## 2.56.0 (2026-12-05): Superlearning daily challenge, focus timer, audit

- superlearn v1.5.0: `bells.js` (daily challenge via `S.daily`, Focus pomodoro timer persisted in `S.focus` with a top-bar pill, XP per local day in `S.days` and a 16-week heatmap, keyboard shortcuts, switch aria-labels via MutationObserver, reduced-motion confetti, stale mistake lists dropped, migration for UTC-dated `lastDay`).
- Audit fixes: `today()` uses the local calendar day; top bar shrinks instead of widening the layout viewport on 320–390 px phones; backup import is validated and confirmed; storage-full warning; Surprise me stops when its sheet is closed; `:focus-visible` outline.

## 2.55.0 (2026-12-04): Superlearning back button, summaries, mistakes

- superlearn v1.4.0: `review.js` wraps `go()` with a navigation stack (top-bar back button, history.pushState for the phone back gesture, Escape), wraps `grade()` to keep `S.fails` per deck (wrong = 2, each right answer −1), session history `S.hist`, mistake drills on Home/deck/car, car drive summary; learn mode undo stack; richer study summary.

## 2.54.0 (2026-12-04): Superlearning deep meditation

- superlearn v1.3.0: `meditate.js` with its own meditation bus and a generated convolution reverb; modal-synthesis singing bowl (inharmonic modes split into beating pairs), gong with blooming partials, koshi-style chimes, tingsha, wood block, heartbeat, frame drum, drops, clock; tanpura with a swept jawari filter, formant Om choir, crystal bowls, shruti box, earth drone; breath-paced tone; pause-aware guided session runner with eight bilingual scripts, research sheet, sound lab and sound bath; ducks under the voice; entry from Relax, Home and the mixer.

## 2.53.0 (2026-12-04): Superlearning car mode

- superlearn v1.2.0: `car.js` (hands-free loop with cancellable speech and waits, Web Speech recognition for commands and spoken answers, Media Session handlers on a looping near-silent audio element for wheel/headphone buttons, screen wake lock, auto-fetch of 25 cards per round, car sounds); `more.js` (subject detection, bulk loader for 25/50/100 cards from Open Trivia DB with session token and 5 s spacing, The Trivia API, MyMemory word lists with a per-pair offset, generator and library fallback offline; subject picker, Surprise me, card of the day, grouped decks screen, new badges); `voices.js` (voice ranking, voice studio, speaking styles); harpsichord style for the 60 BPM baroque pad; car tab.

## 2.52.13 (2026-12-04): spades vs clubs

- Corner suit pips are 17 units (was 12,5).
- A one-time migration (cfg.fourMig) switches on the four-colour deck for every existing player, with a toast pointing to Settings → View to turn it off.

## 2.52.12 (2026-12-04): guest Schieberamsch, more naughty lines

- Skat multiplayer: a guest who takes the Skat in Schieberamsch is asked with a new 'push' request and chooses 2 non-jack cards in the normal discard bar. If they time out or drop, the AI picks the cards instead.
- The discard bar now says "schieben" instead of "drücken" while passing cards on.
- 29 new German naughty lines with voices (naughty-de packs now 953 clips). Voice URLs bumped to ?r=7.

## 2.52.11 (2026-12-03): readable cards, game badge

- Card indices are now 24-unit Arial Black (was 16-unit Georgia) with a larger suit pip, moved slightly inward.
- Skat: the declarer's name plate gets a badge with game symbol, bid value and H/O for hand or ouvert. It sits left of the plate in landscape and below it in portrait.

## 2.52.10 (2026-12-02): naughty mode round 3

- About 40 new lines per German dialect (10 more tease pairs, more trick, win, loss, Kontra and Re lines); English unchanged. German naughty packs now hold 926 clips per voice. Voice URLs bumped to ?r=6.

## 2.52.9 (2026-12-02): Skat multiplayer Bock/Ramsch sync, rematch length

- Host toasts that mention Bock, Ramsch, Schieben, Jungfrau, Durchmarsch, Grand Hand, Kontra or Spitze are forwarded to guests.
- The Bock/Ramsch queue (P.queue/P.qDone) and the Ramsch-round flag are part of the guest view and drive the guest's 🐐/🐷 strip.
- The result text adds "(Bock ×2)" and any newly triggered Bock round.
- The list-end panel gets chips for 3/6/9/12/18/24/36 games. The rematch button label and NET.listLen update live.

## 2.52.8 (2026-12-02): brighter cards

- Card face gradient is now white to #f8f5ec (was #fdfbf5 to #f3eee2). Unplayable cards use brightness 0,86 / saturate 0,75 (was 0,6 / 0,55).

## 2.52.7 (2026-12-02): printing inside the Claude app

- When not on github.io (inside the Claude artifact), PDFs load from files published next to the page and are handed over with the artifact downloads capability. On iOS that opens the native share sheet. The hub build keeps using fetch plus Web Share, a download, or the print.html viewer.

## 2.52.6 (2026-12-02): print buttons, A4/Letter, Doppelkopf sheets

- New doko/Doko-Liste-{Klassisch,Strand,Turnier}.pdf (+ -A4).
  - Rules on top: parties, points, announcements, extra points, solo, balance check.
  - Columns for Re party, announcements and points. The tournament sheet adds Fuchs, Karlchen, Doppelkopf and Bock columns.
- Every score sheet and cheat sheet now also exists as -A4.pdf.
  - paperAuto() picks Letter or A4 from the device time zone; Americas → Letter, except mostly-A4 South American and Greenland zones.
  - It falls back to the language region. The chooser lets you override it (P.cfg.paper).
- pdfAction() fetches the PDF and either opens the share sheet (iOS: Print / Save to Files), downloads it, or falls back to the new skat/print.html viewer. That viewer has Print, Download and Share buttons and auto-prints on desktop.
- The cheat sheet's "Zum Ausdrucken" link is replaced by Print and PDF buttons (Skat v1.30.1, Doppelkopf v1.10.0).

## 2.52.5 (2026-12-02): printable score sheets

- Three 2-page US Letter score sheets in skat/:
  - Skatliste-Klassisch.pdf: green, with a compact rules box.
  - Skatliste-Strand.pdf: beach banner, base values shown as card tiles, one colour per player.
  - Skatliste-Turnier.pdf: landscape, rules sidebar, columns for m/o, H, S, Sw, O, K/R and Bock, ✓/✗ per player, Seeger-Fabian totals.
  - Each has 4 player columns (+/− and running total) and a continuation page.
- Skat menu → Extras → "🖨️ Spielliste drucken" opens a chooser with thumbnails.

## 2.52.4 (2026-12-02): cheat sheet fix

- The previous update embedded the cheat sheet data for both games instead of just the current one, so the panel showed "undefined". Each game now embeds only its own section.

## 2.52.3 (2026-12-02): feedback by email

- FB_MAIL is set, so the feedback panel now shows a "✉️ Per E-Mail" button. It opens a prefilled mailto: with subject and body. The address is assembled at runtime so it is not a plain string in the source.

## 2.52.2 (2026-12-02): feedback panel

- New feedback panel: Skat menu → Extras, Doppelkopf menu top row.
  - Pick a kind (bug / wish / praise), write a message, add a name.
  - Send it through the Web Share sheet, with a clipboard fallback, or copy it.
  - Game, version, device, browser, screen size, host and language are attached.
- An email button appears once FB_MAIL is set.

## 2.52.1 (2026-12-02): Spitze in the cheat sheet

- Skat cheat sheet: house-rule sections for Spitze (lowest trump wins the last trick: +1 level, announced +2, losing it loses the game) and Sächsische Spitze (reversed Grand, ♦J high, 7 high in the suits, base value 20, ♣J is the Spitze).
- The PDF stays at 3 US Letter pages. The in-game panel was regenerated (Skat v1.28.2, Doppelkopf v1.8.2).

## 2.52.0 (2026-12-01): Superlearning card library

- superlearn v1.1.0: new `library.js` (46 built-in decks in 12 subjects, 12 random generators, The Trivia API and Wikidata SPARQL loaders) and `library-ui.js` (library screen with search, subject chips, preview sheet, Brain buffet); Open Trivia DB categories expanded to 24; library button on the decks screen and home; superlearn sw cache 1.1.0.

## 2.51.19 (2026-12-01): settings keep scroll position

- When openOverlay re-renders a panel with the same title (for example a chip toggled in the menu), it restores the scroll position of both the panel and the overlay.

## 2.51.18 (2026-12-01): speech bubbles toggle, tidier menu

- New "💬 Sprechblasen" chip under Ton.
  - When off, chatter bubbles (quips, naughty lines, tease exchanges) are hidden.
  - Announcements, reservations and multiplayer chat still show.
- Menu: the Continue button moved to a large button pinned to the bottom of the panel. Every other button is now tan, so red marks only the main action.

## 2.51.17 (2026-12-01): voice matches the name

- vGender() now checks the first name against lists of common German and English female and male names. Unknown names ending in -a, -ine or -ette count as female.
- Only an explicit switch in Skat's player editor (stored as voiceSet) overrides the name.
- In Doppelkopf, Kalle's own voice is used only while seat 2 has a male name.

## 2.51.16 (2026-12-01): Skat Mickey Mouse fix

- Cause: a pitchF of up to 2× from Skat's character editor, meant for the browser voice, was applied in full to the AI voices once v1.26 made real pitch shifting possible. It is now mapped to 0,86–1,16×.
- "All normal" resets vt, pitchF and rateF (Skat v1.27.3, Doppelkopf v1.7.2).

## 2.51.15 (2026-12-01): squeaky-voice fix

- Both games compare the AudioContext clock with performance.now() every 20 s, on focus and on first tap. If the ratio is off by more than 10 %, the voice playbackRate is scaled by 1/ratio and a toast says so. A known cause is an iOS audio session left at a voice-call sample rate.
- The voice type panel shows a diagnostic line: sample rate and clock ratio.

## 2.51.14 (2026-12-01): Doppelkopf take-back

- Doppelkopf v1.7.0: before each of your own moves the game state is saved, up to 14 deep.
  - The ↶ button (left column, single player only) restores it.
  - While waiting for you, it undoes your previous card. During the computer's turn, it undoes the card you just played. If you just announced, it undoes the announcement.
  - Implementation: playTrick can resume a partly played trick; the play loop checks for an undo request after every wait.
- The voice type panel gets an "All normal" reset (both games).

## 2.51.13 (2026-12-01): Doppelkopf, no accidental announcements

- Doppelkopf v1.6.1: the announcement button is 14 px and no longer pulses; it moved about 50 px further above the hand.
- The first tap arms it (green "Kontra? Tap again ✓", 3,5 s); the second tap announces.
- Taps within 0,7 s of touching a card are ignored.

## 2.51.12 (2026-11-30): naughty mode round 2

- Naughty content grew to about 120 lines per dialect: 32 tease pairs and roughly 50 % more lines in every other category. Voice packs: de 732, en 149 clips per voice.
- Tease exchanges: chance 34 % → 55 % per trick, minimum gap 8 s → 6,5 s. The share of naughty lines in quips rose from 85 % to 90 %. Voice URLs bumped to ?r=5.

## 2.51.11 (2026-11-30): clearer English voices

- The English voice packs (male, female, Kalle, naughty and Doppelkopf) went through the same Whisper check; 106 weak clips were re-synthesised and average WER fell from about 0,28 to 0,21. Voice URLs bumped to ?r=4.

## 2.51.10 (2026-11-29): more naughty lines, no repeats

- Naughty mode content grew from about 250 to 580 lines: per dialect 6 greetings, 12 trick wins, 10 trick losses, 8 game wins and losses, 6 partner lines, 6 Kontra, 4 Re and 20 tease pairs. Voice packs were extended to match (de: 480 clips, en: 96 clips per voice).
- A shuffle bag per dialect and category is kept in localStorage (strandNBag), so every line comes once before any repeats, never twice in a row.
- Voice URLs bumped to ?r=3.

## 2.51.9 (2026-11-29): all German voices clearer

- Voice packs batch 2: the German naughty packs (female, Kalle) and the Doppelkopf German male pack were re-checked and weak clips re-synthesised. That covers about 520 of 2.400 German clips; average Whisper WER fell from about 0,58 to 0,46, and most of what is left is dialect spelling.
- Voice pack URLs now carry ?r=2, so browsers drop their force-cached old packs.

## 2.51.8 (2026-11-29): last trick for guests, clearer voices

- Skat v1.26.1 / Doppelkopf v1.5.1: multiplayer guests now see the ↻ last-trick button. Skat syncs the last trick in mpView/mpApply.
- Voice packs: each clip was checked with Whisper speech recognition. Weak clips were re-synthesised (3 candidates, slightly slower) and the best one kept. First batch: German male/female/Kalle base packs and the German male naughty pack.

## 2.51.7 (2026-11-29): voice types

- Skat v1.26.0 / Doppelkopf v1.5.0: "🗣️ Stimmtyp" button in the sound settings opens a per-character voice type panel with a ▶ sample. The types are pitch shifts that keep the tempo (WSOLA), plus effects: raspy, monster, robot (ring modulation), tipsy (detune wobble), radio and echo.
- With AI voices on, say() no longer falls back to speechSynthesis. A line waits up to 3,5 s for its voice pack to load, or else stays silent.

## 2.51.6 (2026-11-29): naughty mode, single-tab audio, Doppelkopf mixer

- Skat v1.25.0 / Doppelkopf v1.4.0: "😈 Frech-Modus (18+)" toggle in the sound settings, off by default, with a one-time adult confirmation.
  - Dialect-aware lines (Hochdeutsch, Bayrisch, Badisch, Schwäbisch, Kölsch, English) for greetings, tricks, wins and losses, partner wins, Kontra and Re.
  - Lines are spoken about 1,7× as often, plus two-character tease exchanges after tricks.
  - Supertonic 3 voice packs in voices/naughty-{de,en}-{m,f,k}.json.
- Both games: a BroadcastChannel "strand-audio" lets only the most recently focused tab play sound (others suspend their AudioContext and speech).
- Doppelkopf: the speaker button now opens Skat's volume mixer (all / music / ambience / cards / voices) instead of only muting.

## 2.51.5 (2026-11-29): in-game cheat sheet

- skat/index.html v1.24.0 and doko/index.html v1.3.0: "📄 Spickzettel" opens an in-game panel (tabs Regeln / Strategie / Merkzettel, back button, tappable card tracker, "Zähler leeren"), generated from the same source as the PDF so both stay in sync. Each game shows only its own sheet.
- The combined PDF is replaced by skat/Skat-Spickzettel.pdf and doko/Doppelkopf-Spickzettel.pdf (US Letter, 3 pages each), behind the optional "🖨️ Zum Ausdrucken" button (absolute hub URL so it opens from the Claude app).

## 2.51.4 (2026-11-29): lead hint during questions, cheat sheet link

- skat/index.html v1.23.4: #leadTip is hidden while a question is open (body.asking or #bidUI shown).
- Skat v1.23.4 and doko v1.2.3: the cheat sheet button links to the absolute hub URL, because the Claude artifact viewer can't open relative PDFs.

## 2.51.3 (2026-11-29): cheat sheet PDF

- skat/ and doko/ now ship Skat-Doppelkopf-Spickzettel.pdf (US Letter, 6 pages: rules, strategy and memo with card tracker, points tally and blank score sheet for Skat and Doppelkopf), linked from a new "📄 Spickzettel" menu button (Skat v1.23.3, Doppelkopf v1.2.2, also in the Doppelkopf guest menu).

## 2.51.2 (2026-11-29): lead hint layering fix

- skat/index.html v1.23.2, doko/index.html v1.2.1: #leadTip is now created inside #stage (below #overlay, z-index 500) instead of on body, and is hidden while an overlay is open; Doppelkopf's #annBtn too.

## 2.51.1 (2026-11-29): Doppelkopf audit

- doko/index.html v1.2.0, checked against the DDV short rules:
  - Wedding: announcement deadlines shift by the clarification trick (trick 1 → 11 cards, trick 2 → 10, trick 3 → 9); after three tricks without a partner the wedding becomes a solo and the third trick counts as the clarification trick.
  - Replies (Re/Kontra) are allowed with one card fewer than the opponents' announcement needs.
  - When neither party makes its announcement, only the under-90/60/30/schwarz points, the points against announcements and the extras count.
  - In solos the player to the dealer's left leads; the soloist leading is now an optional house rule.
- 15 scoring and deadline unit cases pass.
- Hard AI: Monte-Carlo playouts (≈40 sampled deals consistent with known voids, about 140 ms budget per move). Against the heuristic AI it scores about +1,6 points per game; the tip bulb uses it too.
- Multiplayer edge cases tested: joining mid-game, a 4th guest gets "table full", a guest leaves, the host hands a seat to the AI.
- Fixes: the first multiplayer game was numbered 0, the score sheet was clipped in portrait, English theme names, and the "mixed" dialect label now names Kalle's Kölsch.

## 2.51.0 (2026-11-29): Superlearning Alpha

- New superlearn/ app (v1.0.0, plain static files with its own service worker and manifest): relax view with breathing patterns, a beat that glides from 15 Hz to the target wave and voice guidance; sound carpet mixer (binaural/isochronic beats, noise and nature soundscapes using the Skat am Strand / Dit Dah Dojo noise recipes, generated 60 BPM baroque pad, ducking, sleep timer); listen view (own audio files kept in IndexedDB, ../news.json read aloud, random Wikipedia, live radio links); flashcards with SM-2 style scheduling, learn/quiz/type/concert/blitz modes; memory game; deck loaders for Open Trivia DB, REST Countries, Wikipedia, FrequencyWords + MyMemory, CSV/TSV/JSON links and files; XP, levels, streaks, badges, confetti, DE/EN, four themes.
- apps.js: new Superlearning button; sw.js leaves /superlearn/ to the network.

## 2.50.1 (2026-11-28): Doppelkopf multiplayer

- doko/index.html v1.1.0: host-authoritative multiplayer over the same public MQTT brokers as Skat (topic dokostrand/v1/<room>, host listens on all brokers, persistent client ids). Seats 1–3 can be guests (seat map in localStorage, rejoin after reload), rAsk for reservations and card play with re-send and AI fallback after 90 s away, rotated per-guest snapshots and events (deal, play, collect, bubbles, voices, results, score sheet), guest announcements validated by the host, lobby with list length and "Los geht's" (solo sheet kept aside and restored on "End multiplayer"), guest menu with theme/sound/quick chat/leave. Guest figures (man/woman) get per-seat colours; avatar SVG ids are made unique per seat. An unfinished game keeps its number after a reload.

## 2.50.0 (2026-11-28): Doppelkopf am Strand

- New doko/ app (index.html v1.0.0, single file built from Skat am Strand's art, sound and voice modules plus a new 4-player engine): DDV tournament rules (26 trumps, first of two equal cards wins, optional second-Dulle rule), reservations (wedding with clarification trick, silent wedding, queens/jacks/aces and suit solos), Re/Kontra and No 90/60/30/Schwarz with card-count deadlines and replies, DDV scoring including against-announcement points, "against the old ones" and extras (Doppelkopf, fox, Charlie; none in solos), heuristic AI on three levels, score sheet, tricks review, rules, share panel with QR code, DE/EN.
- doko/voices: Supertonic 3 packs for the new character Kalle (voice-*-k) and Doppelkopf phrases for Andy and Melli (doko-*); Andy's and Melli's base packs load from ../skat/voices.
- apps.js: new Doppelkopf button; sw.js leaves /doko/ to the network. skat/index.html v1.23.1: menu link to Doppelkopf.

## 2.49.13 (2026-11-28): Audio Lab 1.9

- esp32-audio-lab: `airplay2` full 8 MB image (rbouteiller/airplay-esp32 v0.3.0, GPL-3.0, I2S pins changed to BCK 6 / WS 7 / DO 8, built by `.github/workflows/airplay-build.yml` on the `airplay-build` branch) flashed at 0x0; manifest `full` entries.

## 2.49.12 (2026-11-28): Skat lead indicator

- skat/index.html v1.23.0: setTurn now calls leadTip(): at the start of every trick a gold "▶ kommt raus" badge under the leader's name plate plus a #leadTip pill above the hand (AI: 1,5 s, first trick 2,4 s; human: until the card is played). Also shown to multiplayer guests.

## 2.49.11 (2026-11-28): Skat name prompt

- skat/index.html v1.22.9: one-time name prompt (localStorage skatNameOk) before the rules on first start; it also seeds the multiplayer join name, and guests show their own name locally right away. Existing players see it once with their current name prefilled.

## 2.49.10 (2026-11-28): Audio Lab 1.8

- esp32-audio-lab: external-firmware entries (`external` URL in manifest; Flash button opens the project's own installer). First one: rbouteiller/airplay-esp32 AirPlay 2 receiver (fixed pins BCK 11 / DIN 12 / LRC 13).

## 2.49.9 (2026-11-28): Skat Schneider hint

- skat/index.html v1.22.8: "Skat aufnehmen oder Hand spielen?" mentions that Schneider/Schwarz announcements need a Hand game; the declare panel shows a locked hint chip when the Skat was picked up.

## 2.49.8 (2026-11-28): Skat share button

- skat/index.html v1.22.7: menu button "📤 Spiel teilen" opens a share panel for the public game URL (navigator.share, wa.me, sms:, mailto:, clipboard) with a QR code from skat/qrcode.js (qrcode-generator 1.4.4, MIT; unpkg fallback).

## 2.49.7 (2026-11-28): Skat AI voices

- skat/index.html v1.22.6: pre-rendered Supertonic 3 (int8, sherpa-onnx; © Supertone Inc., OpenRAIL-M) voice packs in skat/voices/voice-{de,en}-{m,f}.json (MP3 40 kbps as base64, 564 German and 203 English lines each), played through Web Audio with per-seat panning and theme effects; system speech remains the fallback for anything not in a pack and when "KI-Stimmen" is off. Picked-up Skat cards: 1.1 s showcase, lift, gold glow and NEU badge until discard. Landscape question label sits above the buttons (36vw) instead of over the avatars.

## 2.49.6 (2026-11-28): Audio Lab 1.7

- esp32-audio-lab ai2s-tts: +/- on an empty line change volume instead of being queued as text; `vol N` command; Vol max quick key.

## 2.49.5 (2026-11-28): Audio Lab 1.6

- esp32-audio-lab: connect failure opens a help dialog (manual download mode via BOOT on power-up, re-pick port, other USB port) with a retry that re-requests the port.

## 2.49.4 (2026-11-28): Audio Lab 1.5

- esp32-audio-lab wt-atc-radio: I2S starts before WiFi with an 880 Hz test beep, 5 s `stream:` stats (kB/s + I2S format), multi-digit station select, default volume 0.8.

## 2.49.3 (2026-11-28): Audio Lab 1.4

- esp32-audio-lab: wt-atc-radio default station list (firmware + page) now holds the 15 WRadio San Diego LiveATC feeds + 3 SomaFM. Cache busting: `app.js?v=`, `manifest.json?v=` and `cache: "no-cache"` firmware fetches; clear hint when the page is opened from file://.

## 2.49.2 (2026-11-28): Audio Lab 1.3 layout

- esp32-audio-lab: app-style one-screen layout (sidebar list, faceplate card, tabbed dock: Monitor / Flash log / Wiring / Libraries / Version history / Own .bin). Manifest gains per-firmware `use` text and monitor quick `keys`. Monitor auto-opens after flash; About dialog on first visit.

## 2.49.1 (2026-11-28): Audio Lab UART builds

- esp32-audio-lab: every firmware now also built with USB CDC on boot disabled (`fw/uart/`). The flasher picks `fw/` when the Web Serial port is Espressif native USB (VID 0x303A), else `fw/uart/` (CH340/CP210x/CH343 COM port), so `Serial` output reaches the monitor. Spectrum canvas honours `hidden`.

## 2.49.0 (2026-11-28): Audio Lab more firmwares

- esp32-audio-lab: 64 firmwares. New WolfTronix `wt_sounds.h` sound engine (19 synthesized sounds incl. German signals) used by Alarm & Siren v2 and the new Wolf Wecker (NTP alarm clock). New Spectrum analyzer (FFT "S:" lines drawn as bars on a canvas in the monitor, WS2812 via RMT on GPIO 5). Added 5 ESP32-audioI2S, 5 ESP8266Audio, 5 Mozzi (I2S DAC mode) and an ESP_SR voice-command firmware with its own 16 MB partition table + srmodels.bin at 0xC10000 (`fw/boot-sr16/`).

## 2.48.0 (2026-11-28): ESP32-S3 Audio Lab

- New `esp32-audio-lab/` (button "Audio Lab"): esptool-js Web Serial flasher with 46 prebuilt ESP32-S3 firmwares in `fw/` (Arduino-ESP32 3.3.13, 4 MB Huge APP, OPI PSRAM, USB CDC on boot; MAX98357A BCLK 6/LRC 7/DIN 8, INMP441 SD 9). WiFi/station placeholders are patched in the browser and the image checksum + SHA-256 recomputed. Custom sketch sources in `src/*.txt`. `sw.js` skips the folder.

## 2.47.5 (2026-11-24): Skat audit and design review

- skat/index.html v1.22.5: compact portrait Spielliste/Coach (innerWidth<620), mixer removed on openOverlay, emote z-index below overlays, sentence-split fallback in the English translator plus new TR_DICT entries. Audited with ~240 automated games across 5 rule sets (no invariant violations or JS errors) and the multiplayer regression.

## 2.47.4 (2026-11-23): Skat question labels

- skat/index.html v1.22.4: askQ label above the bid buttons for humanBid (say/hold value) and every humanAsk (Kontra, Re, Grand Hand, Schieben, Schenken; guests get the host's question text) instead of a short toast.

## 2.47.3 (2026-11-15): Skat figures and catch-up

- skat/index.html v1.22.3: human seats render via mpAvatar with chosen figure (fig 1/2, GUEST_LOOK hair/shirt, optional photo; phOverride with 'in' semantics, lookOv); figure picked on the join screen, guest menu and host panel, sent with hello/photo messages; host always announces its own figure to guests. Guest event queue fast-forwards animations when the tab is hidden or 2+ events are queued and resyncs on becoming visible.

## 2.47.2 (2026-11-15): Skat host on all brokers

- skat/index.html v1.22.2: host connects to all MQTT brokers in parallel (NET.mqs) and replies to each guest via the broker its messages came in on, so a guest that falls back to another broker still reaches the table; panel opens automatically and a floating Los geht's button shows when a guest joins before the list starts.

## 2.47.1 (2026-11-15): Skat multiplayer freeze fix

- skat/index.html v1.22.1: guest processes events and asks strictly in order through one queue (trick sync paused while busy); collect waits until the last card was visible 1.3 s; a newer host epoch aborts a stale ask (it blocked the queue forever after a host reload); stale-epoch asks skipped; host re-sends unanswered asks every 25 s, guest re-shows the UI or re-sends its answer; event steps time out after 9 s; photo/voice size caps; no asks during the Los geht's reload.

## 2.47.0 (2026-11-15): Skat voice, photos, guest list, rematch

- skat/index.html v1.22.0: push-to-talk (#bTalk, MediaRecorder audio/mp4 or webm at 32 kbit/s, max 6 s, base64 over MQTT, host relays with mpEv skip); multiplayer photo (pickPhoto slot 9, shrunk to 180x208 PNG, skatMpPhoto) shown via getPhoto/look overrides and mpAvatar (host's photo on Andy's figure for guests); rotated history sync (mpRotH, 'hist' messages) with guest-side coach texts and openSheet wrapper; Revanche / Mehrspieler beenden buttons in listEnd for multiplayer hosts.

## 2.46.0 (2026-11-15): Skat multiplayer lobby and resilience

- skat/index.html v1.21.0: lobby (guests watch, isRem only after start), host taps Los geht's -> mpStartNow saves list and reloads into game 1; host re-hosts on load when a list runs and waits up to 25 s for saved guests (skatMpSeats). Persistent MQTT sessions (clean:false, stable client ids), epochs drop stale messages, unique ask ids, pending asks re-sent on hello; no drops on silence (away marker, host can let the AI take over), guests wait with a banner instead of reloading. Guest settings menu (sound, scene, voices) saved to skatGuestCfg, AI speech relayed to guests, quick chat. Skat and own trick slot kept above the hand; guarded onHandTap when no game.

## 2.45.1 (2026-11-07): Skat multiplayer list length

- skat/index.html v1.20.1: Mehrspieler panel asks list length (3/6/9/12/18/24/36, P.cfg.mpLen); new list starts with the next game (playGame wrapper), solo list backed up in P.soloBak and restored by mpStop; listEnd notifies guests; view carries listLen; title shows Spiel n/len.

## 2.45.0 (2026-11-07): Skat multiplayer over MQTT relay

- skat/index.html v1.20.0: replaced PeerJS/WebRTC with MQTT over WebSockets (mqtt.js 5.10.1 from unpkg; public brokers EMQX, HiveMQ, Mosquitto, first reachable wins, index in invite link &b=). Topics skatstrand/v2/<room>/h and /g/<guestId>, QoS 1 with per-sender sequence dedupe; guest re-sends hello until seated, host answers unknown guests with 'who'; host/guest heartbeats; room saved as skatMpRoom2. Fixed catastrophic regex backtracking in the English fallback translator (froze pages on long untranslated text).

## 2.44.0 (2026-11-06): Skat English

- skat/index.html v1.19.0: P.cfg.lang ('de'/'en'; new players detected from navigator.language, existing players stay German). English via TR_DICT (~660 German UI segments, {} placeholders compiled to regex) applied by a MutationObserver to text nodes and placeholder/title/aria-label; SN/RN/POSN swapped, gameName/cardName English; DIA.en chatter pack, English TTS voices and bid numbers. Menu toggle reloads the page.

## 2.43.1 (2026-11-05): Skat multiplayer reconnects

- skat/index.html v1.18.1: host room id kept in localStorage (6 h) and reopened on visibilitychange/pageshow/start; unavailable-id retried; guest retries connect for 120 s with status and error codes; guest auto-reloads and rejoins (saved name) after a dropout; host panel shows connection status and iPhone background hint.

## 2.43.0 (2026-11-05): Skat multiplayer with invite

- skat/index.html v1.18.0: PeerJS (unpkg CDN, public PeerJS broker) host-authoritative multiplayer. Host = table, runs the engine; guests join via ?join=<peer id> and take seat 1/2. Host asks remote seats via rAsk (bid, declare incl. skat/press/game choice, Kontra/Re, card play, Ramsch Grand-Hand/Schieben) with AI fallback on drop; state mirrored to guests as rotated snapshots (mpView) plus play/collect/bubble/deal/result events. Heartbeat drops silent guests after 15 s. Guest mode disables save().

## 2.42.11 (2026-11-05): Skat claim reveal

- skat/index.html v1.17.12: autoRest(x) for x>0 fans the claimer's remaining cards face up in the table centre (~2 s), then sweeps them to the pile.

## 2.42.10 (2026-11-04): Skat Durchmarsch defence

- skat/index.html v1.17.11: aiRamsch blocks a threatening Durchmarsch (another player holds all tricks, at least 2): lead sure winners or strongest card, overtake the threat cheaply, play strongest card while the threat is still to play; Monte-Carlo ramsch utility -160 when another player makes all 10 tricks.

## 2.42.9 (2026-11-04): Skat early finish, late Kontra

- skat/index.html v1.17.10: sureRest(w)/autoRest(w) end play when the trick winner's cards beat every outstanding card (skipped while the Spitze card is out); #lateK button for a human defender until trick 2 starts (S.inPlay wrapper on playPhase), AI declarer answers Re; head glasses removed from Andy and Melli avatars.

## 2.42.8 (2026-11-04): Skat highscores, trick swing

- skat/index.html v1.17.9: P.stats gains top (10 best won declarer games), lists (last 30 finished lists), listsWon/listsPlayed, tot/ltw all-time per player; recordList() in listEnd (guarded by P.date); hsHtml() in openStats; 5 new ACH; own pile (seat 0) hidden, collectTrick(0) gathers then swings the trick down off-screen.

## 2.42.7 (2026-11-04): Skat game choice by expected value

- skat/index.html v1.17.8: aiDeclare0 ranks candidates by aiEV(v,sc)=v*(3p-2) with p=logistic(1.6*(sc-1.5)) instead of sc alone (hand and pickup); aiDeclareFor12 (coach) likewise. Fixes Kreuz Spitze chosen over a sure Grand (3 Buben + 6 Kreuz A/10).

## 2.42.6 (2026-11-03): Skat queue strip, plate totals, Ramsch coach

- skat/index.html v1.17.7: #qStrip renders P.qDone (crossed, current highlighted) + P.queue; P.scores in .ps .tot; coachLive has a g.ramsch branch (dodge / dump advice); landscape #toast top 12.5%.

## 2.42.5 (2026-11-03): Skat hand spread

- skat/index.html v1.17.6: landscape handSpan cap W*.86 → W*.72.

## 2.42.4 (2026-11-03): Skat buttons to the edges

- skat/index.html v1.17.5: landscape .rbtn/#title/#gameInfo offsets 7% → 1.5%; handSpan cap W*.7 → W*.86; pilePos(0) follows the left buttons.

## 2.42.3 (2026-11-03): Skat pile position, landscape mixer

- skat/index.html v1.17.4: pilePos(0) moved; #mixer.wide two-column layout beside the button in landscape, max-height with scroll.

## 2.42.2 (2026-11-02): Skat per-player trick piles

- skat/index.html v1.17.3: renderPile draws #pile/#pile1/#pile2 from S.tricks (one back per trick, stacked upward, dashed slot when empty); collectTrick flies to pilePos(w).

## 2.42.1 (2026-11-02): Skat hides points during play

- skat/index.html v1.17.2: pile counter and last-trick Augen only when phase is done; coach tips without numbers; renderPile after settle.

## 2.42.0 (2026-11-02): Skat v1.17.1

- skat/index.html v1.17.1: audio buses (OUTB/MASTER=sfx/VBUS/AMBBUS/music) with a quick mixer on the speaker button; soundscapes (SCAPE); photo upload with MediaPipe face detection + selfie segmentation (assets base64-embedded in skat/mp/a/*.js, served through a fetch shim); custom voice clips in IndexedDB (recording only when the page is not framed); themed card backs (CARDBACK); deal animation, emoji effects, stats/achievements, live coach, seeded daily deal; dialect mix bayrisch/badisch.

## 2.41.1 (2026-11-02): Skat list-length fix

- skat/index.html v1.15.4: P.gameNo derived from P.history.length+1 (it drifted on reloads/replays); listEnd also checked before dealing; ON_CLOSE hook so closing the list view after Liste beendet always continues.

## 2.41.0 (2026-11-02): Stepper Lab and Plane Pointer pages

- stepper-lab/index.html: single-file canvas sims (13 stepper projects) with share panel; deep links via #id.
- plane-pointer/index.html: design page with embedded STL geometry (three.js from jsdelivr), BOM, wiring SVG, firmware notes; PlanePointer_v1.zip download.
- apps.js: stepperlab and planepointer buttons. sw.js skips both folders.

## 2.40.3 (2026-11-02): Skat Spielverlauf hands

- skat/index.html v1.15.3: dealHtml() shared by Aktuelles Spiel and showTricks; Spielverlauf starts with all hands + Skat.

## 2.40.2 (2026-11-02): Skat per-game hand review

- skat/index.html v1.15.2: › button per Spielliste row opens openSheet('cur', index) with all hands + Skat from P.history[i].dealt; replay any listed deal.

## 2.40.1 (2026-11-02): Skat prompt layout and info sheet

- skat/index.html v1.15.1: body.asking hides #gameInfo and moves #bidUI below the toast; portrait toast/bubble wrap; dismissable() tap-outside close for overlays, sticky ✕ on rules; #bInfo opens openSheet(); S.prevDeal shows the last game's hands in Aktuelles Spiel.

## 2.40.0 (2026-11-02): Skat trick pile and real cards

- skat/index.html v1.15.0: #pile (your side's won cards + Augen, tap = last trick), realCards() renderer for the result skat and Aktuelles Spiel hands, "sofort gepasst" when passing at 18.

## 2.39.0 (2026-11-02): Skat Ramsch, Bock, list length

- skat/index.html v1.14.0: P.queue of upcoming bock/ramsch games, gameMode() per deal; playRamsch (Schieben with no jacks, aiRamsch, Jungfrau/Durchmarsch/skat-to-last-trick scoring), Grand Hand in Ramsch rounds (declarer leads), Bock ×2 with configurable triggers, listLen 1–12 with listEnd ceremony; house-rules panel with switches.

## 2.38.0 (2026-11-02): Skat sanity rules, bug reports, voice sliders

- skat/index.html v1.13.0: sane() filter before every AI move (no defender lead of a non-top trump A/10, no losing 10/A when last to play on an opponent trick, avoids patterns in P.learn); Leicht random rate 35% → 22%. 🐞 report from ⏩ and the result screen stores moveKey patterns and copies a text report. Per-player pitch/rate multipliers (iOS Safari exposes only a limited voice list to web pages).

## 2.37.0 (2026-11-02): Skat voice picker

- skat/index.html v1.12.0: per-player voice select (look.voiceName) from speechSynthesis.getVoices() German voices, with test button; falls back to the automatic best voice.

## 2.36.0 (2026-11-02): Skat settings link

- skat/index.html v1.11.0: settings + names exported as base64 JSON in `#s=` on the hub URL; imported and saved on load, then the hash is cleared. Asks for persistent storage.

## 2.35.0 (2026-11-02): Skat dialects

- skat/index.html v1.10.0: cfg.dialect (hoch/badisch/schwaebisch/koelsch/bayrisch) for answers, quips, Kontra and Re; fuller card sound (swish, slap, body, knock); navigator.audioSession.type = "playback" so Web Audio ignores the silent switch.

## 2.34.1 (2026-11-02): Skat buttons visible

- skat/index.html v1.9.1: round buttons above the card layer (z-index 80); landscape hand span leaves room for the side button columns and the safe-area inset.

## 2.34.0 (2026-11-02): Skat players and fonts

- skat/index.html v1.9.0: "Spieler anpassen" (names, skin/hair/shirt swatches, beard/glasses/freckles toggles, male/female voice) via SVG recoloring; "Schrift & Größe" with Google Fonts loaded on demand and a --uis size multiplier.

## 2.33.1 (2026-11-02): Skat version number

- skat/index.html: SKAT_VERSION 1.8.1 shown in the Skat menu title and rules; new "Was ist neu" panel with the game's release history.

## 2.33.0 (2026-11-02): Skat actions and theme sounds

- skat/index.html: state-driven play loop with snapshots for Zug zurücknehmen; ⏩ opens an action panel (Schenken for defenders / Aufgeben for the declarer before the first trick is done, Rest zu mir when every card left is a sure winner, Automatisch spielen, tempo). Synthesized theme sound effects in the ambience and on big tricks.

## 2.32.1 (2026-11-02): Skat Kontra and Re

- skat/index.html: optional Kontra & Re house rule (cfg.kontra, default on). Defenders may say Kontra before the first trick, the declarer may answer Re; ×2 / ×4 on the score, shown in the result and Spielliste.

## 2.32.0 (2026-11-02): Skat am Strand button

- New `skat/index.html`: the single-file Skat game (also published as a Claude artifact), hosted here so it's public and keeps its own score list in localStorage. apps.js: added Skat am Strand (`skat/`, emoji icon) before Claude. sw.js: `/skat/` is left to the network like `/checkup/`, so the game never replaces the hub's saved copy.

## 2.31.0 (2026-11-01): Skyhawk School button

- apps.js: added Skyhawk School (Jean-Jacques' Skyhawk School, the C172 sim at https://claude.ai/artifact/AZn6qTWHiQgFb2wbS4fYqD) to APPS, after NAV → KMYF. Emoji icon only. It's a private Claude artifact, so it needs a signed-in claude.ai session.

## 2.30.0 (2026-10-29): Lab Rodeo button

- apps.js: added Lab Rodeo (https://wolftronixsd.github.io/lab-rodeo/, repo `lab-rodeo`) to APPS, after Super Checkup. Emoji icon only.

## 2.29.0 (2026-10-28): Happy Hour in San Diego and Tempe

- data.js: new subs `sd-hh` and `tp-hh` ("Happy Hour", 🍻, labels "Deals"), placed before Party. Links checked 2026-10-28: sdhh.app, sandiegoreader.com/specials (today's happy hours), happyhopper.app/metro/san-diego and /metro/phoenix, happyhourmaps.com (city picker, no city URLs), findmecheapfood.com/deals/us/{san-diego-ca,tempe-az,phoenix-az}, tempetourism.com happy hour blog, visitphoenix.com. app.js: voice aliases "happy hour", "deals", "lunch specials".

## 2.28.1 (2026-10-20): Claude button opens the Claude app

- apps.js: optional `appLink` per app; Claude uses `claude://`. app.js: on iPhone/Android a tap goes to `appLink` first; if the page is still visible after 1.5 s, a toast offers the website (via x-safari when the hub runs from the home screen). claude.ai/new itself isn't a universal link, so the plain https link never opened the app.

## 2.28.0 (2026-10-20): Karaoke Wolf and Claude buttons

- apps.js: added Karaoke Wolf (https://wolftronixsd.github.io/karaoke-wolf/) and Claude (https://claude.ai/new) to APPS. Emoji icons only, since neither has a hosted icon image.

## 2.27.0 (2026-10-19): Wolf Ironman always synced

- Settings: sync code box (localStorage "ironSync"); the Ironman button opens `…#sync=CODE&auto=1`, which Ironman v1.2.0 joins without asking. iPhone gives Safari, the home-screen app and in-app browser sheets separate storage, so the code travels with the link.

## 2.26.1 (2026-10-19): Same-site apps go to Safari

- app.js: the standalone x-safari hand-off tested `origin !== location.origin`, which skipped every app on wolftronixsd.github.io (WRadio, GoldRabbit, Morse, NAV), so they opened in the hub's in-app browser sheet and died with it. Now anything outside the hub folder (HUB_BASE) goes to Safari; also checks display-mode standalone. Dropped the 2.24 re-add hint toast.

## 2.26.0 (2026-10-19): Water visibility

- No free source publishes underwater visibility as a number (pierviz has fixed piling distances only), so: 🤿 link to https://coollab.ucsd.edu/pierviz/ beside 📍 (hidden when no sea data, e.g. Tempe) and as a tile on coastal weather panels. Marine call now also gets `wave_height` (length_unit=imperial, cache key sst2) shown as a clarity clue.

## 2.25.0 (2026-10-19): Water temperature and visibility

- app.js: `visibility` added to the Open-Meteo current block (cache key wx3), shown in statute miles ("10+ mi" when wide open). Water temp from the Open-Meteo Marine API (`sea_surface_temperature`), one multi-point call stepping up to 0.45° west so inland spots use the nearest coast; cached 1 h (key sst1); hidden when no sea point (Tempe).

## 2.24.0 (2026-10-19): Settings, and apps in real Safari tabs

- index.html/app.js: ⚙️ settings sheet (reuses share-panel styles); 🎤 hidden unless localStorage "voice" = "1".
- manifest display "browser" and no apple-mobile-web-app-capable, so the home-screen icon opens the hub in Safari and app links (target="hub-<id>") become real tabs. Full-screen installs get a hint (max 3 times) and instructions in Settings.

## 2.23.0 (2026-10-18): Apps keep running when the hub closes

- app.js: when the hub runs standalone on iPhone (navigator.standalone), external app buttons open via the `x-safari-https://` scheme so they live in Safari, not in the hub's in-app browser sheet that iOS closes with the hub. Fallback toast after 1.5 s offers the normal link.

## 2.22.0 (2026-10-18): All my apps, side by side

- apps.js: new APPS list (id, name, sub, color, emoji, url, optional img) rendered into #appNav by app.js; added Dit Dah Dojo, NAV → KMYF and SeasonHouse.
- Every app link uses target="hub-<id>" so each app gets its own tab/window and they run in parallel; Super Checkup no longer replaces the hub.
- ✏️ Edit / long press: jiggle mode with ✕ to hide a button (localStorage "hiddenApps"), Undo toast, and restore chips for hidden apps.

## 2.21.0 (2026-10-18): Release times

- What's new now shows the time of each release (24-hour, your time zone) next to the date. The first few versions show the date only.

## 2.20.0 (2026-10-17): Quiet news reader
- app.js: headline taps open #readerBackdrop with article text from the Jina Reader (r.jina.ai) rendered by mdToHtml (images and link targets dropped); RSS teaser plus Open site fallback when it fails; 🛡️ toggle (localStorage "quiet", default on)
- fetch_news.py: items carry an optional summary (RSS description / Atom summary, max 300 chars, not for Google News)

## 2.19.0 (2026-10-17): Super Checkup 2
- checkup/: Sloan letter chart + tumbling E with SpeechRecognition answers and spoken cues; iPhone ppi table for auto calibration, upright-card manual calibration shared by eye chart and near card
- checkup/: denser grid-packed dot plates (HSL palettes, blue-yellow and two-digit plates), feColorMatrix colorblind simulation, D-15 cap test
- checkup/: whisper test accepts first letters, any case, Levenshtein typos; iOS silent-switch audio unlock
- checkup/: AirPods check (L/R, phase trick, log sweep, loudness-match curve), Eye Toy Box station, BP cuff gag, mic "Aaah" meter, badges

## 2.18.0 (2026-10-17): Super Checkup
- new checkup/ page (single self-contained index.html): vitals, tumbling-E acuity with card calibration, near card, pseudo-Ishihara plates, peripheral flashes + Amsler, beep/whisper/mosquito hearing, reaction time, eye gym, certificate
- index.html: fourth app button to checkup/; apps grid 4 columns (2x2 on phones)
- sw.js: skips /checkup/ so it never overwrites the hub's offline copy

## 2.17.0 (2026-10-15): Wolf Ironman shortcut
- index.html: third app button to Wolf Ironman (https://darling-kheer-93b7f4.netlify.app/); apps grid 3 columns, on phones the third button spans the row

## 2.16.0 (2026-10-13): Louise Hay
- meditation: new med-hay sub (Guides, YouTube, news); feed in fetch_news.py; voice ALIASES

## 2.15.0 (2026-10-13): RF HW Design and Retirement
- new hobby rf (flat) and retire (subs ret-early, ret-fire, ret-ss, ret-invest, ret-where); feeds in fetch_news.py; voice ALIASES

## 2.14.0 (2026-10-13): Tax Savings
- money hobby: new save-tax sub (podcasts, YouTube, tax sites as newsSources); save-tax feeds in fetch_news.py; voice ALIASES

## 2.13.0 (2026-10-13): Local time and UTC
- .clock-row with LOCAL and UTC tiles above the weather bar; tickClocks() in app.js updates every second

## 2.12.0 (2026-10-13): Money Sites
- money hobby: new save-sites sub (labels Sites) with NerdWallet, WalletHub and similar; save-sites feeds in fetch_news.py; voice ALIASES for it

## 2.11.0 (2026-10-13): Sunrise, sunset and moon phase
- Open-Meteo daily sunrise/sunset (cache key now wx2:); moon phase computed locally from the mean synodic month; .wx-sky chips on forecast panels

## 2.10.1 (2026-10-13): Weather in °F and °C
- app.js degC/degFC helpers; home bar, forecast panel, feels-like and 5-day tiles show both units; phone CSS stacks °C under °F

## 2.10.0 (2026-10-12): Voice control
- Floating #micBtn uses the Web Speech API (SpeechRecognition / webkitSpeechRecognition, en-US) to match hobby and category names plus ALIASES and tab words; speaks the result with speechSynthesis; explains unsupported browsers and permission errors in #voicePanel
- podcastCard: the Apple button uses p.url when it is a podcasts.apple.com show page (2.9.2 had only changed the Website link)

## 2.9.2 (2026-10-12): Direct podcast show links for San Diego and Tempe
- Apple Podcasts search URLs in sandiego/tempe subs (news, MTB, hiking) replaced with /podcast/<slug>/id<N> show pages; search results listed old episodes first
- Renamed San Diego News Matters to San Diego News Now; KJZZ search -> KJZZ's Sun Up; Arizona Republic search -> The Gaggle; Loam Wolf (no podcast feed) -> GMBN Presents

## 2.9.1 (2026-10-12): More reliable news updates
- news.yml cron changed from every 3 hours to hourly; only 1 of about 4 expected scheduled runs had fired
- app.js re-fetches news.json every 15 minutes while visible and on returning to the page

## 2.9.0 (2026-10-12): Sports
- sports hobby (defaultTab: news) with subs sp-usa, sp-eu, sp-de

## 2.8.0 (2026-10-12): World News
- worldnews hobby (defaultTab: news) with subs wn-usa, wn-world, wn-eu, wn-de, wn-politics, wn-business, wn-tech, wn-science, wn-health, wn-sports
- A hobby can set `defaultTab`; picking it switches to that tab

## 2.7.1 (2026-10-12): Exact weather location
- 📍 button uses browser geolocation (city name via BigDataCloud reverse geocode), saved per device; IP lookup stays the default

## 2.7.0 (2026-10-12): Shortcuts to GoldRabbit and WRadio
- Top-of-page buttons linking to GoldRabbit (wolftronixsd.github.io/tickerdeck) and WRadio (wolftronixsd.github.io/Wradio)

## 2.6.0 (2026-10-12): Aviation events and Money Saver
- Flying: fly-events sub with dated events (San Diego focus) and event links
- Money Saver hobby with subs save-groceries, save-gas, save-travel, save-bills, save-shopping, save-budget

## 2.5.0 (2026-10-11): Hamfests and live comedy
- Ham Radio split into subs ham-main (former content, news key renamed from ham) and ham-events
- Subs can list `events` (date, end, place, url, or recur: "last-saturday"); past events are hidden automatically
- Comedy: com-live sub with club and tour links
- check_site validates events

## 2.4.0 (2026-10-11): Meditation, George Carlin and iPhone fixes
- Meditation hobby with subs med-guided, med-sadhguru, med-hicks, med-goldman, med-bowls, med-binaural
- George Carlin replaces Kill Tony in World Comedy YouTube picks
- Phones: open.spotify.com search links open the Spotify app via spotify:search:, falling back to the web
- apple-touch-icon.png at the site root with sizes and a cache-busting version

## 2.3.0 (2026-10-11): Comedy and Workout Music
- Comedy hobby with subs com-de (German content) and com-row (rest of world)
- Fitness: Workout Music sub (fit-music) with Spotify playlists and YouTube mixes; labels can set icon and heading
- Hobby grid picks its desktop column count to keep rows even

## 2.2.0 (2026-10-11): Live weather
- Home-screen weather bar using IP-based location (geojs.io, ipapi.co fallback) and Open-Meteo, cached for offline
- Weather subs for San Diego (sd-wx) and Tempe (tp-wx) with live conditions, 5-day forecast and guides
- Sub-category rows pick 4, 5 or 3 columns to avoid a lonely last row

## 2.1.0 (2026-10-11): Wolfie's Hobby Hub and Fitness
- Renamed to Wolfie's Hobby Hub with a wolf logo (logo.svg), new app icons and link preview image
- Fitness hobby with subs: 24 Hour Fitness, Running SD, Weight Lifting, Plans & Apps (with news feeds)
- Hobby menu: 8 per row on desktop, 4 on tablets, 3 on phones

## 2.0.0 (2026-10-11): Production ready
- Compact hobby menu (3 per row on phones, 5 on desktop), tagline moved to tooltip
- Offline support via service worker (sw.js), offline banner, stale-news warning
- App icons, Open Graph / Twitter link previews (og-image.png)
- Non-blocking web font, compact news.json (20 items per topic)
- scripts/check_site.mjs and the Check site workflow validate data, URLs, feeds and version numbers
- News workflow rebases and retries before pushing

## 1.9.0 (2026-10-11): Share with friends
- New Share button: text, WhatsApp, email, copy link

## 1.8.0 (2026-10-11): Tempe, Flying and Snorkeling
- New Tempe, AZ button with the same categories as San Diego
- New Flying button: KMYF, Weather, ATIS KMYF
- New San Diego Snorkeling button with the Scripps Pier underwater cam

## 1.7.0 (2026-10-11): San Diego
- New San Diego button with Today, This Week, Mountain Biking, Hiking, Breweries, Party, Fun and News

## 1.6.0 (2026-10-11): Traveling
- New Traveling hobby with sub-categories Road Trips USA, Europe, Asia and Camping

## 1.5.0 (2026-10-11): 3D Printing and Bambu Lab
- New 3D Printing hobby and Bambu Lab section with guides, YouTube and news

## 1.4.0 (2026-10-11): Food and Longevity Hacks
- New Food and Longevity Hacks hobbies with podcasts, YouTube and news
- Hobby buttons in a 3×3 grid on big screens

## 1.3.1 (2026-10-11): Always load the newest version
- Fixed browsers showing an old cached copy after an update

## 1.3.0 (2026-10-11): Computers, AI and DIY Drones
- New Computers, AI and DIY Drones hobbies with podcasts, YouTube and news
- Hobby buttons in a 4-column grid on big screens

## 1.2.0 (2026-10-11): Version history
- Version number shown in the header
- New "What's new" page with the full history

## 1.1.0 (2026-10-11): Arduino and Electronic Gardening
- New Arduino and Electronic Gardening hobbies with podcasts, YouTube and news
- Hobby buttons in a 2×2 grid on phones

## 1.0.0 (2026-10-11): First release
- Ham Radio and ESP32 hobbies, top 10 podcasts and YouTube channels
- Live news headlines refreshed every 3 hours
- Big car-friendly buttons, dark and light mode
