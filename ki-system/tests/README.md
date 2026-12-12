# Tests für A&T

Automatische Browser-Tests mit Playwright. Alle KI-Dienste (Gemini, Claude, Ollama) und Finnhub werden simuliert:
Es braucht keine echten Schlüssel, und es entstehen keine Kosten.

## So laufen die Tests

1. Im Ordner `ki-system` einen einfachen Webserver starten: `python3 -m http.server 8765`
2. In einem zweiten Fenster, ebenfalls im Ordner `ki-system`: `node tests/<name>.js`
3. Jeder Test schreibt nummerierte Zeilen und am Ende `Fehler: []`. Eine leere Liste bedeutet: keine Fehler auf der Seite.

Voraussetzung: Node.js und Playwright (`npm i playwright`, danach `npx playwright install chromium`).

## Besonderheiten

- `geraete.js` prüft die Windows-Fassung auf mehreren Handy- und Laptop-Grössen. Aufruf:
  `node tests/geraete.js <Pfad zu A-und-T/app/index.html aus dem entpackten Windows-Paket>`.
  Er liest den Besitzer-Code aus `tests/besitzer-code.txt`. **Diese Datei nie ins Repo stellen.**
- `akhi2-test.js` und `claude-test.js` brauchen das Claude-SDK lokal unter `tests/sdk/sdk.esm.js`
  (von jsDelivr: `@anthropic-ai/sdk`, ESM-Bundle). `akhi2-test.js` braucht dazu pdf.js unter
  `tests/pdfjs/node_modules/pdfjs-dist` (`npm i pdfjs-dist@4.10.38` im Ordner `tests/pdfjs`).
- Bildschirmfotos landen in `tests/shots/`. Diesen Ordner vorher anlegen.
- In jedem Test steht `gesehenVersion: '5.23'`. Nach einer neuen Version diese Zahl in allen Tests anpassen,
  sonst verdeckt das Fenster „Das ist neu“ die Knöpfe.

## Was welcher Test prüft

| Test | Bereich |
|---|---|
| akhi-test, akhi2-test, akhi-stimme-test, sprechen-test, weck2-test | Akhi: Dashboard, Werkzeuge, Rat der KIs, Upload, Stimme, Weckwort |
| claude-test, einfach-test, gemini-pro-test, hermes-test | KI-Anbieter: Claude, Gemini (Modellwahl, Prüfrunde), Hermes lokal |
| voraus-test | Vorausdenken, nächste Schritte, Vorschlags-Knöpfe |
| lern-test | Gedächtnis und tägliches Lernen |
| sicherung-test, sicherung2-test, zwei-fenster, groesse-test | Speicher, Sicherung, Schutz vor Datenverlust |
| v13, auto-test2, depot-pruef-test, limit-test, yuh-test | Depot, selbstständiger Handel, Risiko, Bilanz, Yuh |
| handeln-test | Bereich „Handeln“: Freischaltung über das KI-Gehirn, Code-Feld, Start-Karte, Startkapital, Plan mit Halal-ETFs, Kern ohne Stop, Handy-Breite |
| autopilot-test | Autopilot: fällige Prüfungen nach Uhrzeit, Morgen-/Abendprüfung (Merkliste, Lehre, Einstellungen in Grenzen, keine Orders), Testphase und Auswertung, Hintergrund-Fenster schliesst sich bei offener App, startet den Plan selbst |
| labor-test | Trading-Labor (Lage beim Kauf, Statistik), nur stärker als der Markt, Mindestgrösse, Aufräumen, Cockpit (Laptop und Handy), Boykott-Sperre |
| wissen-handel-test | Nachrichten, Trend über Tage und Marktbild für die KI, Halal-ETF-Universum. Braucht das echte KI-Gehirn (Endpunkte /abo/news und /abo/verlauf) |
| strategie-test | Version 5.31: 20-Punkte-Prüfung vor jedem selbstständigen Kauf (kein Hinterherlaufen, Trend über Wochen, Branchen-Grenze, nicht in der ersten und letzten Stunde) und einmaliger Neustart mit 100'000 (Lehren bleiben) |
| welt-test | Welt-Handel: Kurse aller Börsen in USD, Handelszeiten (Sonntag Riad, nachts Asien, morgens Europa), keine Orders an geschlossenen Auslandsbörsen, Scanner nur offene Börsen, Branchen-Radar. Braucht das echte KI-Gehirn |
| bremse-test | Aufräumen (Kleinstpositionen, Boykott) löst die Verlust-Bremse nicht aus, echte Verluste schon |
| abo-handel-test | Ende-zu-Ende ohne Finnhub und ohne KI-Schlüssel: Claude über das Abo, Kurse über das KI-Gehirn, Halal-Sperre, Stop-Loss, Zeitgrenze bei hängender KI |
| geraete, knopf-test, mess-test | Darstellung auf Geräten, Startzeit, Grösse der KI-Anfragen |
