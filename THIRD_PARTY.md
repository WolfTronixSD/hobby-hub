# What the MIT license covers, and what it doesn't

The [MIT license](LICENSE) covers the code, pages and drawings made for this project by WolfTronixSD.
It does not cover the parts below. They keep the license of their authors.

## Firmware files in `esp32-audio-lab/fw/`

A compiled `.bin` contains the libraries it was built with, so the license of those libraries applies to the file as a whole.

| Files | Contains | License |
|---|---|---|
| `ps-*`, `wt-*` except `wt-waterfall` | [arduino-audio-tools](https://github.com/pschatzmann/arduino-audio-tools), some with [libhelix](https://github.com/pschatzmann/arduino-libhelix), [Maximilian](https://github.com/pschatzmann/Maximilian) or speech libraries | GPL-3.0 (Maximilian: MIT; each speech library has its own) |
| `ai2s-*` | [ESP32-audioI2S](https://github.com/schreibfaul1/ESP32-audioI2S) | GPL-3.0 |
| `e8a-*` | [ESP8266Audio](https://github.com/earlephilhower/ESP8266Audio) | GPL-3.0 |
| `mz-*` | [Mozzi](https://github.com/sensorium/Mozzi) | LGPL-2.1 or later |
| `airplay2` | [airplay-esp32](https://github.com/rbouteiller/airplay-esp32) v0.3.0, build recipe in branch `airplay-build` | GPL-3.0 with an exception for Espressif parts |
| `sr-*`, `boot-sr16/` | [ESP-SR](https://github.com/espressif/esp-sr) | Espressif MIT, for Espressif chips only |
| all | [Arduino-ESP32](https://github.com/espressif/arduino-esp32) and ESP-IDF | LGPL-2.1 and Apache-2.0 |

The WolfTronix sketches in `esp32-audio-lab/src/` are MIT as source. Library examples belong to their libraries.

## Recordings

- `esp32-audio-lab/fw/wt-sounds.bin`: birds by kvgarlic and stream by gluckose (CC0, freesound.org), summer night by Lisa Redfern (public domain, soundbible.com)
- `cookmaster/sound.js`: church bells (CC0, Wikimedia Commons)

## Code and data in the web apps

- `esp32-audio-lab/app.js` bundles [esptool-js](https://github.com/espressif/esptool-js) (Apache-2.0) and pako (MIT and Zlib)
- `skat/mp/`: [MediaPipe](https://github.com/google/mediapipe) (Apache-2.0)
- `skat/qrcode.js`, `doko/qrcode.js`: QR code library by Kazuhiko Arase (MIT)
- `obd/extras.h`: decoding rules adapted from [OBDb](https://github.com/OBDb) (CC BY-SA 4.0)
- `superlearn/`: ham radio question pools (NCVEC, public domain); Open Trivia DB and Wikipedia texts (CC BY-SA), country data by mledoze (ODbL), word lists by FrequencyWords
- `news.json`: headlines belong to their publishers

## Not free to reuse

Photos of people and the voice recordings in this repository are personal. Please don't use them in other projects.

Something missing or wrong? Please open an issue.
