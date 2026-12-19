# Gemeinsamer Code von Skat und Doppelkopf

Diese Dateien stehen in `skat/index.html` und `doko/index.html` jeweils zwischen
`/* @shared:NAME begin … */` und `/* @shared:NAME end */`. Beide Spiele bleiben eigenständige Einzeldateien.

- Ändern: Datei hier in `shared/` bearbeiten, dann `node scripts/shared.mjs sync`.
- Direkt in einem Spiel geändert: `node scripts/shared.mjs from skat` (oder `from doko`) übernimmt die Änderung in die Quelle und das andere Spiel.
- `node scripts/check_site.mjs` schlägt fehl, wenn eine Kopie nur in einem Spiel geändert wurde.
- `node scripts/selftest.mjs` spielt Computerpartien und prüft Regeln, Punkte, Skriptfehler und Überlappungen auf vier Bildschirmgrößen.
