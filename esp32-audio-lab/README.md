# ESP32-S3 Audio Lab (WolfTronix)

Browser flasher for 64 audio firmwares (pschatzmann arduino-audio-tools examples + WolfTronix customs)
built for ESP32-S3 (4 MB Huge APP, OPI PSRAM, USB CDC on boot, Arduino-ESP32 3.3.13).

Wiring: MAX98357A BCLK=6, LRC=7, DIN=8 · INMP441 SCK=6, WS=7, SD=9, L/R=GND.

## Use it
* **GitHub Pages:** put all files in a repo (or a folder of your hobby-hub repo), enable Pages, open in Chrome/Edge.
* **Locally:** double-click `run_local.bat` (Windows, needs Python) -> http://localhost:8000
Web Serial does not work from file:// or inside sandboxed previews, and not in Safari/Firefox.

WiFi name/password and station lists are written into the downloaded firmware copy in your browser
(placeholder strings + recomputed image checksum/SHA-256), so nothing leaves your PC.
