# Gewinn-Suche für A&T

Jede Nacht sucht die KI neue Wege, mit vollautomatischem An- und Verkauf halal Gewinn zu machen. Neue Nächte kommen oben dazu, mit Datum. Ganz oben steht die laufende Top-10 über alle Nächte.

**Ehrlich vorweg:** Nichts hier ist ein Gewinnversprechen. Die Zahlen stammen aus Studien und Tests der Vergangenheit. Solche Vorteile werden nach der Veröffentlichung im Schnitt um mindestens ein Drittel kleiner ([McLean & Pontiff, Journal of Finance 2016](https://econpapers.repec.org/RePEc:bla:jfinan:v:71:y:2016:i:1:p:5-32)). Alles ist zuerst im Übungs-Depot zu prüfen. Für Rechts-, Steuer- und Scharia-Fragen braucht es eine Fachperson (Treuhand, ESTV, Gelehrter).

---

## Laufende Top-10 (Stand: 26. Dezember 2026)

Sortiert nach erwartetem Gewinn pro Zeit, für A&T mit eigenem Geld, ohne Hebel. **Neu diese Nacht:**
- **Platz 3 ergänzt:** Kern-ETFs nur an Tagen kaufen, an denen der Kurs **nicht nahe am Tageshoch** schliesst (Lage im Tagesbereich unter 0,8, am besten unter 0,2). Neu nachgeprüft für 2013 bis 2026 an 15 Aktien-ETFs (Quantpedia, Dezember 2026), ohne Kosten gerechnet; kostet A&T nichts extra, weil nur der Zeitpunkt geplanter Käufe wechselt.
- **Platz 5, 6 und 7 ergänzt:** Zwei neue Grossstudien (Chen & Welch 2026, Avramov u. a. 2026): Bei grossen Aktien sind die bekannten Vorteile seit 2005 fast weg (etwa 0,07 % pro Monat), ein grosser Teil ist nur Marktbewegung. Jede Strategie im Labor **getrennt gegen einfaches Halten** messen (`gegenEtf`), erst dann echtes Geld.
- **Platz 2 ergänzt:** Indonesien-Verfügung Kep-00186/BEI/12-2026 (gültig ab 1. Januar bis 30. Juni 2027).
- Knapp ausserhalb, neu: Japan-Liste der Firmen mit Plan zu Kapitalkosten (nur Labor), Thonet-Bugholzstühle (schwach belegt), Aussenbordmotoren mit Schweizer Zulassung (schwach belegt).
- Verworfen: IBS als tägliche Ganz-Strategie, Quartals-Kalender bei SPY, Wetter-Effekt, Steuer-Verkäufe in Kanada und Japan, Golden Week als Signal, Formatkreissägen, Gabelstapler, Artek-Hocker, Domains, Orientteppiche, Caran d'Ache.

| Platz | Möglichkeit | Bereich | Seit | Automatisierung | Braucht vom Nutzer |
| --- | --- | --- | --- | --- | --- |
| 1 | Steuer-Schutz im Echthandel: Umschlag und Haltedauer messen und begrenzen (sonst drohen Einkommenssteuer und AHV auf alle Gewinne). Punkt 5 des Kreisschreibens 36 bestätigt (Kursgewinne unter 50 % des Reineinkommens). **Neu: Steuer-Bremse am Ex-Tag (keine Kurz-Käufe kurz vor einer Dividende über 1 %, Verkauf vor dem Ex-Tag, wenn das Ziel fast erreicht ist) und Liste der verlorenen Quellensteuer pro Börse (z. B. `.JK` 20 %, `.T` 10 %, `.SR` 5 %, `.KL` 0 %)**. **Neu: Korea-Stichtage pro Firma (seit der Reform bei rund 50 % der Firmen nicht mehr Ende Dezember), für `.KS`/`.KQ` nur gemeldete `exDividendDate` verwenden** | Börse | 6.12. / 17.12. / 22.12.2026 | voll (Messen und Bremsen) | Entscheid zum Steuer-Modus, Steuervorbescheid bei der Steuerverwaltung Basel-Stadt, **W-8BEN beim Broker, DA-1 mit der Steuererklärung, eigener Grenzsteuersatz** |
| 2 | **Ausstieg korrigieren:** Stops weiter (8 bis 12 % statt 2 bis 5 %), nur am Schlusskurs prüfen (Not-Stop bei −15 %), Positionsgrösse nach Risiko, Teilverkauf bei +8 % abschalten und den Abstand danach nie halbieren. Zuerst 3 Monate im Labor gegeneinander testen. **Neu: Stops nicht in den 0,5 % knapp unter einer runden Zahl, Gewinn-Limits knapp unter der runden Zahl (`rundePreis()`)**. **Tageslimits pro Börse (`KURSGRENZEN`, `amLimit()`): am unteren Limit Stop erst am nächsten Morgen, Positionsgrösse mit Sprung-Risiko, Taiwan nicht am oberen Limit verkaufen. Neu (25.12.): Indonesien bis 30. Juni 2027 unten −7 %, oben 35/25/20 % je nach Kurs; Positionsgrösse mit 2 Limit-Tagen (14 %) rechnen, Sonder-Beobachtungsliste nicht kaufen** | Börse | 10.12. / 17.12. / 18.12. / 19.12.2026 | voll | nichts (nur Übungs-Depot) |
| 3 | Kosten und Ausführung: günstiger Broker (IBKR), Dollar auf Vorrat, weniger Umschlag, Limit-Aufträge, keine Käufe in der ersten und letzten Stunde (seit A&T 5.30/5.31 für die USA), keine Käufe kleiner Halal-ETFs bei grosser Spanne, Gebühren pro Börse mit Minimum. Kern-ETFs und wenig gehandelte Aktien in der Schlussauktion mit Limit kaufen. Echthandel entweder IBKR „Entwurf + Freigabe“ oder vollautomatisch über die Saxo OpenAPI (zuerst 4 Wochen Übungs-Umgebung, nur Limit-Aufträge, Tages-Obergrenzen). **Neu: Saxo erlaubt private Programme; nie ein Währungs-Unterkonto ins Minus (sonst Zins), eigener Autopilot-Topf mit Obergrenze, Not-Aus nach 5 Ablehnungen**. Kapitalmassnahmen-Wache über Saxo `/ca/v2` (Bezugsrechte nie verfallen lassen, immer aktiv wählen, Übernahme-Angebote annehmen, Wahl-Dividende 2 Tage vor der Frist wählen). **Neu: nur ganze Handelseinheiten (`HANDELSEINHEIT`, `einheit()`), Bruchteile nur in den USA; Kursstufen-Bremse (`KURSSTUFEN`, `stufeRelativ()`, neuer Punkt in `kaufCheckliste()`)** **Neu: Kursstufen-Karte pro Börse (Malaysia unter RM 2.50 gesperrt, Taiwan-Sägezähne, Hongkong ab HK$ 1.25), Grenze 1 % für den Monats-Topf; Hongkong-Pakete pro Aktie monatlich neu laden (nur noch 8 Grössen), Restposten markieren** **Neu: US-Nachtsitzung (seit 6. Dezember 2026) meiden, Aufträge nur „Tag, reguläre Börsenzeit“, nur Kurse der regulären Sitzung (`regularMarketPrice`) für Käufe** **Neu: Mittagspausen in Asien (`MITTAGSPAUSE` in `js/welt.js`, `boerseOffenCode()`): in der Pause nicht handeln, 15 Minuten nach der Wiedereröffnung keine neuen Käufe, alte Kurse (`regularMarketTime` älter als 10 Minuten) nie für Käufe** **Neu: Börsen-Kalender (`BOERSEN_KALENDER`, `tagesZeit()` in `js/welt.js`, auch für `boerseOffen()` und `boerseMinutenBisSchluss()` in `js/depot.js`): Feiertage und Halbtage an allen Börsen, an Halbtagen und am ersten Tag nach langen Schliessungen keine Käufe in der ersten Stunde, Alt-Kurs-Schutz für alle Börsen** **Neu (26.12.): Kern-ETF-Käufe nicht bei einer Lage im Tagesbereich über 0,8 (`fondsKaufen()`, Warteliste `IBS_WARTEN`, höchstens 5 Tage warten)** | Börse | 2.12. / 5.12. / 6.12. / 8.12. / 9.12. / 10.12. / 11.12. / 12.12. / 18.12. / 19.12. / 20.12. / 21.12. / 22.12. / 23.12. / 26.12.2026 | voll, ausser Neuanmeldung bei Saxo ab und zu | Konto bei IBKR (Freigabe der Aufträge) oder bei Saxo ohne Margin (schriftliche Fragen an Saxo) |
| 4 | Sukuk-Parkplatz: ungenutztes Bargeld ab 30 Tagen in einen Sukuk-ETF legen (HSBC-ETF mit Scharia-Gremium bevorzugen), nur wenn er klar mehr bringt als Halal-Bargeld (2,5 bis 4 %). SPSK kostet 0,50 % | Börse | 7.12. / 9.12.2026 | voll | Scharia-Entscheid zu Sukuk (Gelehrter), Broker, der den ETF handelt |
| 5 | Kurzfrist-Umkehr: liquide Verlierer kaufen, am besten **Verlierer innerhalb der eigenen Branche ohne Nachricht** als Kauf-Zeitpunkt für Aktien, die A&T ohnehin will. **Neu (Labor): nur den Verlust während der Handelszeit zählen (Eröffnung bis Schluss), Verluste über Nacht nicht (Miwa 2019)**. **Neu: Tokio-Beleg für Erholung nach grossen Tagesverlusten (Bremer u. a. 1997), Ergebnis im Labor getrennt für `T` messen** **Neu: Branchen-bereinigte Umkehr in 64 Ländern belegt (Stosik & Zaremba 2026), Malaysia 1 bis 4 Wochen; `brancheRelativ()` pro Börse, Labor-Gruppe `brancheUmkehrWelt`, Börsen mit Fortsetzung herausnehmen** **Neu (Labor): nur die Rest-Rendite ohne Markt- und Branchen-Anteil zählen, Verluste drehen schneller als Gewinne, kein Kauf, wenn der ganze Markt fällt (Baldi-Lanfranchi u. a., NBER 2026), `restRendite()`, Labor-Gruppe `umkehrRest`** **Neu (26.12.): jede Gruppe getrennt gegen den Kern-ETF messen (`gegenEtf` in `setupStatistik()`), echtes Geld erst nach 100 Trades mit `gegenEtf > 0` (Chen & Welch 2026)** | Börse | 2.12. / 9.12. / 16.12. / 22.12. / 24.12. / 25.12.2026 | voll (Eröffnungskurse nötig) | nichts |
| 6 | Kurzfrist-Momentum nur bei viel gehandelten Aktien; an der Börse Tokio nicht allein auf Stärke kaufen. Im Labor: Abstand 21- zu 200-Tage-Durchschnitt (MAD) als Zusatzpunkt. **Neu im Labor: Kurven-Krümmung als Bremse (oberstes Fünftel nicht kaufen); Gegenbeleg zu schnellen Trends beachten** | Börse | 5.12. / 9.12. / 13.12. / 14.12.2026 | voll | nichts |
| 7 | Kurssprung mit Grund: nach einem grossen Sprung mit Nachricht kaufen, ohne Nachricht nie. **Neu (nur Labor): an den Börsen KL, JK und SR nach einem Schock über +2 Standardabweichungen 10 Tage Pluspunkt, nach einem Absturz ohne schlechte Nachricht Erholungs-Kauf** | Börse | 6.12. / 15.12.2026 | voll (neue Datenquelle) | nichts |
| 8 | Bremsen: kein Kauf nach extremem Tagessprung (MAX-Filter), nach Ansturm der Kleinanleger oder kurz vor dem Ende der Sperrfrist nach einem Börsengang. 2 Börsentage vor einer Schliessung von 3 oder mehr Tagen (Eid, Neujahr in Asien) an dieser Börse nicht kaufen (Saudi- und **neu Indonesien-Daten 2027**). **Neu: keine US-Käufe nach verspäteten Berichten an die SEC (NT 10-K, NT 10-Q) oder Berichtigungen (90 Tage). Momentum-Wendepunkte (12- und 2-Monats-Trend von SPUS uneins: halbe Grösse für neue Einzelkäufe). **Neu: vor dem Mondneujahr nur keine neuen Käufe, bestehende Positionen nicht deswegen verkaufen (Hongkong 5. bis 9. Februar 2027, Taiwan 4. bis 10. Februar).** **Neu: Mondneujahr 2027 Jakarta 5. Februar zu (keine neuen Käufe 3. und 4. Februar), Seoul und Kuala Lumpur wahrscheinlich ab 8. Februar zu (keine neuen Käufe 4. und 5. Februar, amtlich nachprüfen).** Keine US-Käufe 30 Tage nach einer Verkaufs-Serie von Insidern (ohne 10b5-1-Plan) und 90 Tage nach einem gemeldeten Hacker-Angriff (8-K Punkt 1.05)** | Börse | 4.12. / 6.12. / 8.12. / 10.12. / 11.12. / 12.12. / 13.12. / 14.12. / 20.12.2026 | voll | Feiertage einmal im Jahr eintragen |
| 9 | Quartalszahlen und Analysten-Schätzungen als Signal und Bremse, Gewinn-Saisonalität, Ton des Gesprächs zu den Quartalszahlen, Bremse bei späterem Termin als im Vorjahr. **Neu (nur Labor, nicht USA): Prämie rund um Quartalszahlen, Kauf vor bestätigtem Termin (Yahoo `calendarEvents`), Verkauf bis 3 Tage danach** | Börse | 2.12. / 3.12. / 6.12. / 8.12. / 9.12. / 21.12.2026 | voll (neue Datenquelle) | eventuell eigener Schlüssel für Gesprächs-Abschriften (roic.ai nur privat) |
| 10 | Gebrauchtes mit festem Ankaufspreis als Untergrenze (Handys, Objektive), defekte Jura-Kaffeemaschinen, Thermomix, Siebträger, Feldstecher, Bürostühle. Rational-Kombidämpfer aus Gastro-Konkursen (CHF 700 bis 1'600 pro Gerät), Fujifilm X100V, Macs nur bei klar tiefem Einkauf. Miele-Waschmaschinen und -Tumbler, auch defekte (**korrigiert: grob CHF 100 bis 300 pro Gerät**), Le Creuset. Concept2-Rudergeräte (Ricardo verkauft CHF 850, grob CHF 100 bis 170 pro Gerät, Saisonware; **neu: Oktober/November kaufen, Januar oder Mai/Juni verkaufen**), Hilleberg-Zelte (grob CHF 80 bis 180 pro Zelt). Analoge Kompaktkameras Contax T2 und Olympus mju II (grob CHF 150 bis 200 pro Stück, seltene Funde); Tippfehler-Alarm bei den gespeicherten Suchen. **Neu: Mittelformat-Kameras Hasselblad 500, Rolleiflex 2.8F, Pentax 67 (Catawiki und eBay verkauft CHF 480 bis 2'160; grob CHF 100 bis 300 pro Stück) und Pentax 67 aus Japan über Buyee (grob CHF 150 bis 280, ohne Zoll seit 2024). **Neu: Motorräder Dezember bis Februar kaufen, März bis Mai verkaufen (grob CHF 200 bis 700 pro Maschine, Kapital CHF 5'000 bis 10'000, Führerausweis A); Leica M6 aus Nachlässen (grob CHF 200 bis 500 pro Kamera, nicht aus Japan)**. **Neu: Gastro-Kaffeevollautomaten Schaerer und Franke aus Restaurant-Schliessungen (Ricardo-Angebote CHF 1'999 bis 3'500; grob CHF 300 bis 1'000 pro Gerät, seltene Funde)** | ausserhalb | 2.12. bis 17.12.2026 | Suche und Rechnung voll, Rest Handarbeit | Kapital CHF 1'000–10'000, Zeit, Anmeldung als Trödelgewerbe |

Aus der Top-10 gefallen (bleiben gültig): Glattes Momentum („Frosch im Topf“), Monatsende und Markt-Ampel, kleine Online-Firma kaufen, Branchen-Momentum über Monate und Steuerung nach Schwankung, Rauschband-Ausbruch bei Halal-ETFs, Halal-Momentum in Malaysia und am Golf, Print-on-Demand mit Gelato, eigene digitale Produkte, Schallplatten und LEGO-Sets. Knapp ausserhalb: **Japan: Firmen mit Plan zu Kapitalkosten und Aktienkurs (neu, nur Labor)**, **Thonet-Bugholzstühle (neu, schwach belegt)**, **Aussenbordmotoren mit Schweizer Zulassung (neu, schwach belegt)**, **Wiederaufnahme durch Analysten (wieder aufgegriffen, nur Labor, Gratis-Daten von Yahoo prüfen)**, **ausländische Börsen als Vorzeichen für US-Aktien (neu, nur Labor)**, **de-Sede-Ledermöbel (neu, schwach belegt)**, **Hotel-Räumungen als Einkaufsquelle (neu, Beifang)**, **Aufnahme in den KOSPI 200 (nur Labor)**, **Fussball-Bremse nach einem Ausscheiden (neu, nur Labor)**, **Holzspalter aus Österreich (neu, schwach belegt)**, **ETF-Auswahl mit technischen Signalen (neu, zurückgestellt)**, **Softeis-Maschinen aus Gastro-Schliessungen (neu, Beifang)**, **Europäische Halal-Aktien an US-Feiertagen (nur Labor)**, **Aufnahme in den Nikkei 225 (neu, nur Labor)**, **Squeeze-out in Deutschland als Bargeld-Parkplatz (neu, Zins-Anteil spenden)**, **Sortimo- und Bott-Fahrzeugeinrichtungen (neu, schwach belegt)**, **Wegner-Stühle (neu, zurückgestellt)**, **Japan-Juli: Käufe in Tokio erst nach dem 10. Juli (neu, nur Papier-Test)**, **Fluke- und Testo-Messgeräte nur mit Kaufbeleg (neu, schwach belegt)**, **Pacojet aus Gastro-Schliessungen (neu, schwach belegt)**, **Wild-Heerbrugg-Mikroskope und Theodolite (neu, schwach belegt)**, **Schwyzerörgeli (neu, Halal-Vorbehalt Musik)**, **Analysten-Uneinigkeit als Kauf-Bremse (neu, nur Labor)**, **Passap-Strickmaschinen (neu, schwach belegt)**, **Nagra-Tonbandgeräte (neu, Halal-Vorbehalt Musik)**, **Saudi-Drift nach guten Quartalszahlen (nur Labor)**, **Hermes-Schreibmaschinen (neu, schwach belegt)**, **Bolex-H16-Filmkameras (neu, schwach belegt)**, **Bergeon-Uhrmacherwerkzeug aus Nachlässen (neu, schwach belegt)**, **Laurastar (neu, Beifang)**, **Südwärts-Flüsse nach Hongkong (nur Labor)**, **Oldtimer-Traktoren Bührer und Hürlimann (neu, schwach belegt)**, **seltene Freitag-Taschen (neu, Beifang)**, **Honda-Stromerzeuger (neu, Beifang)**, **Insider-Käufe Schweiz und Deutschland (nur Labor)**, **Netto-Ausschüttungsrendite für den Monats-Topf (neu, nur Labor)**, **Ereignis-Wache Saudi-Ausländer-Grenze (neu)**, **Honda-Schneefräsen (neu, schwach belegt)**, **IBC-Tanks (neu, Beifang)**, **Japan: tiefes Kurs-Buchwert-Verhältnis plus hohe Eigenkapital-Rendite (neu, nur Labor)**, **Japan: kein Kauf kurz vor dem Stichtag für Aktionärsgeschenke (neu, Bremse)**, **Ramadan-Effekt (neu, nur Papier-Test Februar 2027)**, **Glatz-Sonnenschirme (neu, schwach belegt)**, **Text-Änderungen im US-Bericht als Bremse (Lazy Prices, neu, nur Labor)**, **Australien: Juli-Erholung nach Steuer-Verkäufen (neu, nur Papier-Test Juni 2027)**, **Volumen-Schub ohne Kurssprung (neu, nur Labor)**, **Winter-Kompletträder für Elektroautos (neu, schwach belegt)**, **Grafikrechner fürs Gymnasium (neu, Beifang)**, **Ein Gesamtwert aus 21 Tagesrenditen (DRIF, neu, nur Papier-Test)**, **Gleicher-Wochentag-Momentum als Zeitpunkt-Hilfe (neu, nur Labor)**, **Revox- und Thorens-Geräte revidieren lassen (neu, Halal-Vorbehalt Musik)**, **Hifishark als Preis-Alarm (neu)**, **Chef auf Abruf: Chef geht, Nachfolger offen (neu, nur Labor)**, **Tauziehen über Nacht nur USA und Kanada (neu, nur Labor)**, **MAD für Länder (neu, nur Labor)**, **De'Longhi-Klimageräte im Winter kaufen (neu, mit Halal-Vorbehalt)**, **Thule-Dachboxen (neu, schwach belegt)**, **Umsatz-Überraschungen in Taiwan (neu, nur Labor)**, **Kern-ETFs vor US-Wirtschaftszahlen kaufen (neu)**, **Nachbarn am gleichen Firmensitz (neu, nur Labor)**, **Bilanz-Wachstum als Filter (neu, nur Labor)**, **Vorwerk Kobold, Winterhalter-Gastro-Spüler, Popcornmaschine vermieten (neu)**, Neues Geld an Tagen mit grossen Dividenden-Zahlungen anlegen (neu, nur Labor)**, **Übernahme-Angebote in bar als Bargeld-Parkplatz (neu, nur Labor)**, **Bremse vor Investorentagen (neu, nur Labor)**, **Gratis-Markenware abholen (neu)**, **Anhänger vermieten (neu)**, Kern-ETFs in Angst-Phasen nicht verkaufen, Bremse nach Kapitalerhöhungen (nur Labor), Bremse am letzten Tag des Quartals (nur Labor), Branchen-Ansteckung bei Quartalszahlen (nur Labor), Mähroboter nach Saison, Qualitäts-Bremse mit dem F-Score, Länder-Momentum für das Budget pro Börse (nur Labor), Kauf nach Streichung aus einem Index (nur Labor), Astronomie-Zubehör aus Nachlässen, Neuaufnahmen in die Scharia-Liste von Malaysia (nur Labor), Ölpreis-Verzögerung (nur Labor), Labor-Messgeräte, Thule-Velo-Anhänger, 13F-Konsens der langfristigen Hedgefonds (nur Labor), Rennvelo-Gruppen und Laufräder, HiFi-Kopfhörer, alte Schweizer Qualitätsware für Käufer im Ausland, Konkurs-Auktionen für kleine Markenware, Arbeitsspeicher (RAM) und PC-Teile, Reverb, Bruttogewinn-Filter, Dividenden-Monat, Rest-Momentum, LEGO-Teile, Insider-Käufe.

**Nicht empfohlen oder nicht erlaubt** (Details in den Nächten unten): Tickets mit Aufpreis, Geschenkkarten mit Rabatt, Booster-Packungen bei Sammelkarten, Restposten-Paletten ohne Inhaltsliste, klassisches Dropshipping ohne Offenlegung, Kauf-Bots auf eBay und Ricardo, Amazon-Arbitrage, Gold- oder Silber-„Arbitrage“, Swissmint-Münzen, Turnschuhe, Uhren, Auto-Import, E-Bike-Handel, KI-Aktien-Noten als alleiniges Signal, Copy-Trading, Eröffnungs-Ausbruch, Saison-Arbitrage mit Ski und Velos, Grading von Sammelkarten, gebrauchte Kindersitze, Kalendermonat-Saisonalität, KI-Stimmung aus Schlagzeilen als Haupt-Signal, Aufnahme in den S&P 500, Abspaltungen (Spin-offs), gebrauchte Software-Lizenzen, Laptop-Posten aus Leasing-Rückläufern, Bücher-Arbitrage, Werbe-Arbitrage (AdSense), Preisfehler ausnützen, Politiker-Käufe kopieren, „Sell in May“ mit Wechsel in Sukuk, ADR gegen Heimatbörse, Montags-Effekt, Briefmarken und Münz-Sammlungen, Druckerpatronen, 3D-Drucker als Handelsware, Stock-Fotos, Plugin-Lizenzen, DJI-Drohnen, Verkaufsautomaten, Scraper für Tutti und Ricardo, Analysten-Hochstufungen als Kauf-Signal, Freitags-Quartalszahlen, Nordwärts-Geldflüsse nach China, 52-Wochen-Tief, ETF-Preis gegen Inhaltswert als Strategie, Aktienrückkäufe in den USA, Industrie-Steuerungen (SPS), woom-Kindervelos, Stokke-Stühle, Garmin-Uhren, Nintendo Switch 2, Tonies, Ramadan-Waren als Geschäft, Verfallswoche der Optionen, Accrual-Effekt, Dividenden-Einführung, Kursziele der Analysten, Zahltags-Effekt, Nespresso-Maschinen (Nestlé, Boykott), Dyson Airwrap, Montblanc-Füller, Brompton-Faltvelos, Technics-Plattenspieler, Playmobil, Artemide-Lampen, Galaxus-Retouren, Zielfernrohre und Nachtsicht-Geräte, Prognose-Märkte (Glücksspiel), Zwangsverkäufe von Fonds, Google-Suchinteresse als Signal, Eid als Kauf-Signal, Firmen-IT mit Datenlöschung, Laptops ausschlachten, Mahlkönig EK43, Rimowa, Arc'teryx, Velo-Rollentrainer, CFD-Handel per KI (Dukascopy), **Freedom24, Kleinstposten bei Rückkauf-Angeboten, zweite Handelslinie bei Schweizer Rückkäufen, Vor-Feiertags-Effekt ausserhalb der USA, Glassdoor-Bewertungen, Stellen-Inserate, App-Downloads und Web-Besuche als Signal, Rückkauf-Ankündigungen in Japan (zurückgestellt), Zeichnung von Halal-Börsengängen in Malaysia und am Golf, Grafikkarten, KitchenAid, Wohnmobil vermieten, Elektromobile, Bonsai**, **Zakat-Saison, „People also watch“ als Signal, Text-Branchen-Peers, „gerade Wochen“ im Zinsentscheid-Zyklus, Aktien mit hohem Beta an Makro-Tagen, ETF-Zu- und Abflüsse, Rating-Herabstufungen, Dividenden-Erhöhungen, Währungs-Verzögerung, Sonos, Bang & Olufsen, Festbänke, Teppichreiniger und Hüpfburgen vermieten, zoll-auktion.de, Notion- und Canva-Vorlagen, Winter-Restposten, Back Market als Ausstieg**, **Pleite-Risiko-Bremse, eigene Schwankung (IVOL), RSI(2) auf ETFs, 13D-Meldungen von Aktivisten, Faktor-Momentum, Gratisaktien am Golf, Abgang des Finanzchefs, Gesamtmarkt auf Rekordhoch, Dachbox vermieten, Stihl-Akkugeräte, Kindle, Hasselblad, Bose, Fritz-Hansen-Egg-Chair, Bernina 770**, **Skandal-Bremse mit Yahoo-Daten (veraltet), Patent-Erteilungen (zurückgestellt), Ölpreis übers Wochenende am Golf, Asien-Schluss für Europa, ETF-Umkehr nach Extrem-Tagen, Rücknahme der Prognose, Dividenden-Kürzungen, Staatsaufträge, SEC-Briefe, Risiko-Text im Jahresbericht, FDA-Termine und Rückrufe, Diwali-Handel, Japans Geschäftsjahres-Ende, Aktien ohne Medienberichte, Drawdown-Schalter, Thule EasyFold, Mamiya 7 aus Japan, japanische HiFi-Geräte, Tamiya, Küchenmesser, Moccamaster, Schleich, iPads, Balkonkraftwerke, Stehpulte, Synthesizer, Bernina 1008**, **Kunden-Momentum, Gewinn-Überhang, Verlust aller Analysten, Generalversammlung fern vom Sitz (zurückgestellt), Kurs-Anstieg vor der Generalversammlung, Steuer-Verkäufe in Grossbritannien und Indien, Wochentag-Effekte in Saudi-Arabien, Lern-Modelle „Reviving Anomalies“ und „Disclosure Drift“, Trade Republic (keine Schnittstelle), Ooni-Pizzaöfen, Golfschläger, Reitsättel, Leica aus Japan**, **Kauf nach Aktien-Splits, Kauf nach neuer Analysten-Abdeckung, Abbau von Kreuzbeteiligungen in Japan, Dachzelte, Lastenvelos**, **Dividenden-Erhöhungen in Saudi-Arabien, Restposten-Trick bei Hongkong-Bezugsrechten, V-ZUG-Einbaugeräte, Tourismus-Plakate, Bolex 8 mm**, **Eröffnungs-Lücken schliessen (Gap Fade), Topf mit schwankungsarmen Halal-Aktien, Aufnahme in US-Scharia-Indizes (zurückgestellt), Landi-Stühle, SBB-Bahnhofsuhren, Kern-Reisszeuge**, **Metall-Preise für Minen-Aktien, Japan-Prognose-Erhöhungen (zurückgestellt), Nifty-Shariah-Momentum (zurückgestellt), Wohnwagen, Faltkajaks, Kajaks und SUP**, **Ausländer-Käufe in Korea und Taiwan pro Aktie, gehebelte ETFs am Tagesende als Signal, Naef-Holzspielzeug, Militärvelos, abgelaufene .ch-Domains**, **NISA-Januar-Käufe als Signal, koreanische Hochdividenden-Aktien wegen der Steuer, Technogym-Laufbänder, Vintage-Swatch, Fundvelo-Versteigerungen**, **Kundenzufriedenheit (ACSI) als Signal, Squeeze-out als Kurzfrist-Handel, Aufsitzmäher**, **Block-Verkäufe über Nacht kaufen, Sommerzeit-Effekt, Paar-Handel nur mit Kauf, Hang-Seng-Aufnahmen, Vespa-Roller nach Saison, Treppenlifte**, **Kauf nach Handelsstopp, Embru-Schulstühle, Velobörsen-Handel, Medizingeräte aus Praxis-Auflösungen**, **IBS als tägliche Ganz-Strategie, Quartals-Kalender bei SPY, Wetter-Effekt, Steuer-Verkäufe in Kanada und Japan, Golden Week, Hijrah-Index-Aufnahmen (zurückgestellt), Formatkreissägen, Gabelstapler, Artek-Hocker, Domains, Orientteppiche, Grills (zurückgestellt), Caran d'Ache**.

---

## Nacht vom 26. Dezember 2026 (fünfundzwanzigste Suche)

Rund 27 Suchen. Schwerpunkte: **Lage des Schlusskurses im Tagesbereich (Internal Bar Strength, IBS) bei ETFs**, neu nachgeprüft für 2013 bis 2026 (Quantpedia, 21. Dezember 2026), **zwei neue Grossstudien, wie wenig von den bekannten Börsen-Vorteilen bei grossen Aktien übrig bleibt** (Chen & Welch, Juli 2026; Avramov u. a., September 2026), **Japan: Liste der Firmen mit Plan zu Kapitalkosten und Aktienkurs** (Tokioter Börse), Signale getrennt statt gemischt (Morales 2026), Quartals-Kalender bei SPY, Nachprüfung Indonesien und Saudi-Arabien, Wetter-Effekt, Steuer-Verkäufe in Kanada und Japan, Golden Week, Hijrah-Index in Malaysia, Konkurrenz (Alpaca, IBKR, Zoya); ausserhalb der Börse: **Thonet-Bugholzstühle**, **gebrauchte Aussenbordmotoren**, Formatkreissägen, Gabelstapler, Artek-Hocker, Domains, Orientteppiche, Grills, Caran d'Ache:
- **Börse:** Quantpedia (IBS 2013–2026, Teil I und II; Quartals-Kalender SPY; Morales 2026; Kapazität der Anomalien), IDEAS/arXiv (Chen & Welch 2026; Pandey & Joshi 2023), Harvard Law School Forum, JPX, JAIST (Tamura), Emitennews, Kontan, CNBC Indonesia, Pillsbury, Gulf Business, Critical Finance Review (Dong & Tremblay 2021), Purdue, Ivey, Hosei (Takahashi), World Scientific (Ziemba), LSEG/FTSE Russell, The Star.
- **Konkurrenz:** Alpaca-Blog, securities.io, Zoya-Blog, HalalWallet.
- **Ausserhalb der Börse:** Ricardo, Tutti, eBay.de, Quittenbaum, Auktionshaus Stahl, Art+Object, Catawiki, 1stdibs, maschinensucher.de, landwirt.com, BAV, Kanton St. Gallen, NameSilo, Freename, NamePros, Grillfürst.

**Wichtig zu den Quellen:** Auch diese Nacht wurden keine Seiten im Volltext geöffnet. Gesperrt in dieser Umgebung waren **arxiv.org** (Chen & Welch 2026), **papers.ssrn.com** (Morikawa u. a.) und **japanmarketnotesjp.substack.com**; diese Seiten müssten in den Netzwerk-Einstellungen der Sitzung erlaubt werden. Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Preise ausserhalb der Börse sind **Angebote**, ausser es steht „verkauft“ oder „Zuschlag“ (Preis bei einer Versteigerung). Umrechnung: Euro 0,94 Franken, Neuseeland-Dollar grob 0,50 Franken.

**App-Code:** Kein App-Code geändert. Nachgeprüft auf `origin/claude/epic-hypatia-7apja5` (letzter Stand 6. Dezember, App-Version 5.31): Der Aktien-Scanner in `js/depot.js` (Zeilen 870 und 893 bis 896) berechnet schon die **Lage im Tagesbereich** (`lage`, 0 = Tagestief, 1 = Tageshoch) und **gibt Aktien nahe am Tageshoch mehr Punkte** (`punkte = … * (0.4 + 0.6 * lage)`, erlaubt bis `lage <= 0.92`). Der Kern-ETF-Kauf `fondsKaufen()` (Zeile 346) kauft sofort, ohne auf die Lage zu achten. Der Kursverlauf `/abo/verlauf` liefert nur Schlusskurse (`j.c`, `js/labor.js` Zeile 154), keine Tageshochs und -tiefs.

### Wichtigste Erkenntnis zuerst

**Erstens:** Eine einfache, kostenlose Regel mit frischem Beleg: **ETFs schliessen nach einem Tag nahe am Tagestief im Schnitt am nächsten Tag besser, nach einem Tag nahe am Tageshoch schlechter.** Neu nachgeprüft an 15 weltweiten Aktien-ETFs für 2013 bis 2026 hielt die **Kauf-Seite**, die Verkaufs-Seite brach ein ([Quantpedia, 21. Dezember 2026](https://quantpedia.com/buy-the-panic-skip-the-euphoria-the-internal-bar-strength-effect-thirteen-years-later-2013-2026/)). Für A&T heisst das nicht „jeden Tag handeln“, sondern: **Geplante Käufe von Kern-ETFs an einem Tag mit tiefer Lage machen, nie bei einer Lage über 80 %** (Punkt 1). Das kostet nichts extra und erhöht den Umschlag nicht.

**Zweitens:** Zwei neue Grossstudien sagen deutlich: **Bei grossen, viel gehandelten Aktien ist von rund 200 bekannten Börsen-Vorteilen seit 2005 fast nichts übrig, im Schnitt etwa 0,07 % pro Monat** ([Chen & Welch, Juli 2026](https://ideas.repec.org/p/arx/papers/2607.06502.html)). Und bei den Kauf-Seiten der Strategien ist **ein grosser Teil des Gewinns einfach Marktbewegung** ([Avramov u. a. 2026, Zusammenfassung Quantpedia](https://quantpedia.com/the-capacity-of-equity-anomalies/)). Für A&T: Der Kern-ETF bleibt das Fundament; jede Kurzfrist-Regel muss im Labor **getrennt gegen einfaches Halten** gemessen werden (Punkt 2).

**Drittens:** Die offene Frage zu Indonesien ist beantwortet: Die Verfügung heisst laut Berichten **Kep-00186/BEI/12-2026**, gültig ab 1. Januar 2027 (Punkt 4).

---

### 1. Kern-ETFs nur an Tagen mit tiefer Lage im Tagesbereich kaufen (Internal Bar Strength, IBS; Ergänzung zu Platz 3)

- **Was:** Die „Lage des Schlusskurses im Tagesbereich“ (englisch Internal Bar Strength, IBS) ist (Schluss − Tagestief) ÷ (Tageshoch − Tagestief). 0 heisst: Schluss am Tagestief, 1 heisst: Schluss am Tageshoch. Regel für A&T:
  - Geplante Käufe von Kern-ETFs (Sparplan, Fonds-Kauf, Nachkauf nach dem Neu-Gewichten) **nicht an einem Tag mit Lage über 0,8** ausführen, sondern auf den nächsten Tag verschieben (höchstens 5 Börsentage warten, dann trotzdem kaufen).
  - Wenn möglich **kurz vor Börsenschluss bei Lage unter 0,2** kaufen (in der Schlussauktion mit Limit, wie in Platz 3).
  - **Nicht** gemeint: jeden Tag ein- und aussteigen. Das wäre zu viel Umschlag (Steuer-Schutz, Platz 1) und zu teuer.
- **Warum halal:** Normaler Kauf mit eigenem Geld zu einem besseren Zeitpunkt. Kein Hebel, kein Leerverkauf, keine Wette.
- **Belege:**
  - Ursprüngliche Regel: Pagonidis (2013), Kauf bei tiefer Lage, Verkauf am nächsten Tag. **Neu nachgeprüft für 2013 bis 2026** an 15 weltweiten Aktien-ETFs, Haltedauer 1 Tag: Die Kauf-Seite verdoppelte ungefähr die Sharpe-Kennzahl (Gewinn im Verhältnis zur Schwankung) von reinem Halten; die Verkaufs-Seite fiel auf eine Sharpe-Kennzahl von 0,38 und drehte nach 2022 ins Minus. **Nur an Tagen mit Lage über 0,8 aussteigen** schlug laut Quantpedia reines Halten um mehr als 3 Prozentpunkte pro Jahr bei einem Drittel weniger Rückgang ([Quantpedia, Teil I](https://quantpedia.com/buy-the-panic-skip-the-euphoria-the-internal-bar-strength-effect-thirteen-years-later-2013-2026/)).
  - **Einschränkung:** Diese Zahlen sind **ohne Kosten** gerechnet (Einstieg zum Schlusskurs des Vortags). Der Effekt war am Dienstag am stärksten und am Montag am schwächsten ([Quantpedia, Teil II](https://quantpedia.com/the-internal-bar-strength-effect-revisited-ii-calendar-and-trend-robustness-of-the-ibs-after-2013)).
  - Unabhängige Studie mit Länder-ETFs 2009 bis 2019: IBS hilft bei der Vorhersage am nächsten Tag; je mehr ETFs im Korb, desto besser; aber die Zeit im Markt ist kurz ([Pandey & Joshi, arXiv 2023](https://arxiv.org/abs/2306.12434v1)).
  - Getestet wurde mit grossen Länder- und Index-ETFs, **nicht mit Halal-ETFs** wie SPUS oder HLAL. Dass es dort auch gilt, ist eine Annahme, die das Labor zuerst prüfen muss.
- **Gewinn und Risiko:** Ehrlich: Bei einem einzelnen Kauf geht es um einen Bruchteil eines Prozents (der Vorteil von einem Tag). Über viele Sparplan-Käufe kann das trotzdem etwas bringen, ohne zusätzliche Kosten. Risiko: Warten verpasst manchmal einen steigenden Markt; deshalb die Grenze von 5 Börsentagen.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/depot.js`, `fondsKaufen()` (Zeile 346): Vor jedem Teil-Kauf aus `kursHolen()` die Lage berechnen (`k.hoch > k.tief ? (k.kurs - k.tief) / (k.hoch - k.tief) : 0.5`, gleiche Formel wie Zeile 870). Bei Lage über 0,8 den Kauf in eine Warteliste `IBS_WARTEN` (Symbol, Betrag, Datum) legen; neue Funktion `ibsWartelistePruefen()` in der Abendprüfung (`js/autopilot.js`) kauft, sobald die Lage unter 0,8 liegt oder 5 Börsentage vorbei sind.
  - Nur in den letzten 30 Minuten vor Schluss prüfen (die Lage am Mittag sagt wenig über den Schluss), an Halbtagen nach dem Börsen-Kalender (Platz 3).
  - `js/labor.js`: Neue Gruppe in `SETUP_GRUPPEN`: „Lage beim ETF-Kauf“ mit den Fächern „unter 0,2“, „0,2 bis 0,8“, „über 0,8“, gemessen als Rendite nach 1, 5 und 20 Tagen.
  - Schnittstelle: keine neue; `kursHolen()` liefert `hoch`, `tief` und `kurs` schon (`js/depot.js` Zeile 149).

### 2. Ehrlich messen: Jede Kurzfrist-Regel getrennt gegen einfaches Halten prüfen (Ergänzung zu Platz 5, 6 und 7)

- **Was:** Neue Belege, dass Börsen-Vorteile bei grossen Aktien heute sehr klein sind:
  - **Chen & Welch (Juli 2026):** Von rund 200 veröffentlichten Strategien (Kauf der Besten, Verkauf der Schlechtesten) bleibt bei den 3'000 grössten Aktien (ohne Kleinstfirmen) im Schnitt **0,26 % pro Monat**, nach 2005 nur noch **0,07 % pro Monat**. Ihr Fazit: Die Börsen waren sehr effizient ([IDEAS](https://ideas.repec.org/p/arx/papers/2607.06502.html)).
  - **Avramov, Bongaerts, Crego & Kværner (2026):** Die Kauf-Seiten von 35 Strategien bestehen zu einem grossen Teil aus normaler Marktbewegung; mit einem strengeren Vergleich bleibt nur etwa **die Hälfte** (Verhältnis 0,54) des Vorteils ([Quantpedia](https://quantpedia.com/the-capacity-of-equity-anomalies/)). Gut für A&T: Bei kleinen Beträgen spielt die „Kapazität“ (wie viel Geld eine Strategie verträgt) keine Rolle; ein Auftrag in Teilen über den Tag verteilt ist günstiger als ein grosser auf einmal (39 % mehr Kapazität).
  - **Morales (Februar 2026):** Wert und Schwung (Value und Momentum) **getrennt in zwei Töpfen** schlugen eine gemischte Punktzahl bei den 1'000 grössten US-Aktien 2000 bis 2026 ([Quantpedia](https://quantpedia.com/dont-mix-what-should-be-separated-why-combining-value-and-momentum-signals-destroys-alpha/), [CXO](https://www.cxoadvisory.com/value-premium/how-best-to-combine-value-and-momentum/)). Getestet mit Kauf **und** Verkauf; für reines Kaufen nicht nachgewiesen.
- **Warum halal:** nur Messen; ehrlich gegenüber dem Nutzer (keine Täuschung über den Nutzen des Autopiloten).
- **Gewinn und Risiko:** Kein eigener Gewinn, aber **Schutz vor Verlust**: Regeln, die nur Marktbewegung mitnehmen, kosten Gebühren und Steuern, ohne mehr zu bringen als der Kern-ETF.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/depot.js`, `orderAufgeben()`: Bei jedem Autopilot-Kauf den Kurs des Vergleichs-ETFs mitspeichern (`o.setup.etfKurs`, z. B. SPUS für US-Aktien, der passende Länder- oder Welt-Halal-ETF sonst), beim Verkauf ebenso.
  - `js/labor.js`, `setupStatistik()` (Zeile 21): Pro Fach zusätzlich `gegenEtf` = Rendite des Trades minus Rendite des ETFs in derselben Zeit. In `statistikText()` nur Fächer mit **positivem `gegenEtf` nach Kosten** als „gut“ zeigen.
  - `js/autopilot.js`: Eine Strategie-Gruppe (z. B. `brancheUmkehrWelt`, `umkehrRest`) bekommt erst echtes Geld, wenn sie nach mindestens 100 Trades `gegenEtf > 0` hat. Die bestehende Gesamt-Prüfung „hat das einfache Halten geschlagen“ (Zeile 85) bleibt.
  - Labor-Versuch zu Morales: in `kandidaten()` neben der gemischten Punktzahl einen zweiten Weg „getrennte Töpfe“ (je Strategie ein eigenes Tagesbudget) testen und vergleichen.

### 3. Japan: Firmen mit Plan zu Kapitalkosten und Aktienkurs bevorzugen (nur Labor, Liste der Tokioter Börse)

- **Was:** Seit März 2023 verlangt die Tokioter Börse (TSE), dass Firmen einen Plan für „Kapitalkosten und Aktienkurs“ veröffentlichen. Die TSE führt eine **Liste der Firmen, die das getan haben**, als Excel-Datei, **jeden Monat neu, etwa am 15.** ([JPX, 15. Januar 2025](https://www.jpx.co.jp/english/news/1020/20250115-01.html), [JPX, 26. September 2025](https://www.jpx.co.jp/english/news/1020/20250926-02.html)). 2024 hatten 86 % der Prime-Firmen und 44 % der Standard-Firmen einen Plan; wer keinen hat, ist eher klein, hoch bewertet oder hat einen Gross-Aktionär. Idee für A&T: Japanische Halal-Aktien (`.T`) mit **Kurs-Buchwert-Verhältnis unter 1** bevorzugen, **wenn** sie auf der Liste stehen und ihren Plan im letzten Jahr erneuert haben.
- **Warum halal:** normale Aktien mit eigenem Geld; nur Firmen, die den Halal-Test von A&T bestehen (Vorsicht: viele japanische Firmen haben viel verzinstes Bargeld, das bei der Prüfung zählt).
- **Belege (mittel, nicht stark):**
  - Morikawa, Nakasuji & Okada (Arbeitspapier SSRN 2024): Firmen mit **ausführlicheren** Plänen hatten deutlich höhere Zusatz-Renditen; um die Grenze Kurs-Buchwert = 1 herum hob die Aufforderung selbst die Bewertung ([SSRN, Zusammenfassung im Suchergebnis](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5063936)); nicht begutachtet.
  - Laut TSE schnitten die als „gutes Beispiel“ genannten Firmen nach der Aufforderung besser ab als vergleichbare ([Harvard Law School Forum, Oktober 2025](https://corpgov.law.harvard.edu/2025/10/21/tokyo-stock-exchange-initiative-on-cost-of-capital-and-stock-price-conscious-management/)). Am stärksten verbesserten sich Firmen, die im letzten Jahr erstmals oder neu veröffentlicht hatten ([JPX](https://www.jpx.co.jp/english/equities/follow-up/b5b4pj000004yqcc-att/vk0khi000002qke5.pdf)).
  - **Gegenbeleg:** Eine japanische Folgestudie fand den früher gemessenen Zusammenhang mit der vergangenen Rendite in neueren Daten **nicht mehr** ([Tamura, JAIST](https://dspace.jaist.ac.jp/dspace/bitstream/10119/20200/1/kouen40_175.pdf)). Viele Pläne sind laut Anlegern nur „formal“ ([Harvard Law School Forum](https://corpgov.law.harvard.edu/2025/10/21/tokyo-stock-exchange-initiative-on-cost-of-capital-and-stock-price-conscious-management/)).
- **Gewinn und Risiko:** Unbekannt; eher ein **Monats-Filter** als ein Kurzfrist-Signal. Risiko: Der Effekt ist schon bekannt und vielleicht eingepreist. Passt zur Japan-Idee vom 16. Dezember (tiefes Kurs-Buchwert-Verhältnis plus hohe Eigenkapital-Rendite).
- **Automatisierung:** voll, sobald die Excel-Datei automatisch geladen wird.
- **Bauplan für A&T:**
  - KI-Gehirn: neue Route `/abo/tse-liste`, lädt einmal im Monat (ab dem 16.) die Excel-Liste von jpx.co.jp und gibt die Firmen-Nummern (4 Ziffern) mit Datum der letzten Veröffentlichung zurück. Ohne Schlüssel, öffentlich.
  - `js/labor.js`: Gruppe `japanPlan` in `SETUP_GRUPPEN` („auf der Liste, im letzten Jahr erneuert“ / „auf der Liste, älter“ / „nicht auf der Liste“), nur für `.T`.
  - Kein Echtgeld, bis das Labor 12 Monate Vergleich gegen den Japan-Halal-Teil des Welt-Fonds hat.

### 4. Indonesien und Saudi-Arabien: Stand der offenen Fragen (Ergänzung zu Platz 2 und 8)

- **Indonesien:** Die neue Verfügung heisst laut Emitennews **Kep-00186/BEI/12-2026**, gültig ab **1. Januar 2027**, ersetzt Kep-00158/BEI/10-2026 (Kontan nennt Kep-00157; nicht im Original geprüft). Unten weiter **−7 %**, oben gestaffelt nach Kurs, Sonder-Beobachtungsliste mit eigenen Regeln ([Emitennews](https://www.emitennews.com/news/bei-berlakukan-aturan-arb-7-persen-hingga-juni-2027), [Kontan](https://investasi.kontan.co.id/news/bei-perpanjang-batas-auto-rejection-asimatris-hingga-juni-2027-ini-ketentuannya)). Für `KURSGRENZEN` in `js/depot.js`: Quelle „Kep-00186/BEI/12-2026, gültig bis 30.06.2027“ eintragen und am 1. Juni 2027 eine Erinnerung zum Nachprüfen setzen.
- **Saudi-Arabien:** Keine Meldung, dass die Ausländer-Grenze von **49 %** pro Firma (einzelner Ausländer 10 %) im Dezember 2026 gefallen ist. Die Aufsicht CMA hatte nur angekündigt, die Grenzen „2026 zu überprüfen“ ([Pillsbury](https://www.pillsburylaw.com/en/news-and-insights/saudi-arabia-main-market-foreign-investors.html), [Gulf Business](https://gulfbusiness.com/en/2025/finance/saudi-foreign-ownership-at-49-investors-get-pass/)). Die Ereignis-Wache vom 17. Dezember bleibt.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Ganz-Strategie IBS (jeden Tag ein- und aussteigen):** Ohne Kosten gerechnet, täglicher Umschlag; das widerspricht dem Steuer-Schutz (Platz 1) und frisst bei Halal-ETFs mit grosser Spanne den Vorteil. Nur die Zeitpunkt-Regel aus Punkt 1.
- **Quartals-Kalender bei SPY (nur im ersten Monat des Quartals halten):** Erster Monat im Schnitt **+1,45 %**, zweiter +0,92 %, dritter +0,47 % (nicht sicher, t = 1,3); die vorsichtigste Mischung brachte aber nur **7,60 % pro Jahr gegen 10,75 %** bei reinem Halten ([Quantpedia](https://quantpedia.com/earnings-calendar-seasonality-in-spy-which-month-of-the-quarter-to-own/)). Weniger Gewinn; verworfen.
- **Wetter (Sonnenschein) als Kauf-Signal:** In 49 Ländern 1973 bis 2012 messbar ([Dong & Tremblay, Critical Finance Review 2021](https://nowpublishers.com/article/Details/CFR-0098)), aber andere Studien halten es für Zufallsfunde aus dem Durchsuchen vieler Daten (Übersicht bei [Smith & Zurhellen 2015](https://openjournals.uwaterloo.ca/index.php/rofea/article/download/1420/1831)); kein Kauf-Test mit Kosten. Verworfen.
- **Steuer-Verkäufe in Kanada (Kauf im Dezember, Verkauf im Januar):** Für 2000 bis 2013 **kein** Januar-Effekt in Kanada gefunden ([Ivey/Globe and Mail](https://www.ivey.uwo.ca/media/1j0hcjbk/is-the-january-effect-a-slam-dunk-this-year_-the-globe-and-mail.pdf)); ältere Studien sehen andere Gründe ([IDEAS, Athanassakos 2002](https://ideas.repec.org/a/mfj/journl/v6y2002i1p1-27.html)). Verworfen.
- **Steuer-Verkäufe in Japan im Dezember:** Seit der Steuersenkung 2003 deutlich schwächer ([Takahashi, Hosei](https://www.hosei.ac.jp/application/files/7415/7655/5058/DP-16E002.pdf)). Verworfen.
- **Golden Week in Japan (vor oder nach den Feiertagen kaufen):** nur alte Daten bis 1988, Ergebnis nicht frei zugänglich ([Ziemba, World Scientific](https://ideas.repec.org/h/wsi/wschap/9789811222634_0011.html)). Die Bremse vor langen Schliessungen (Platz 8) deckt das schon ab; Golden Week 2027 in den Börsen-Kalender aufnehmen.
- **Aufnahme in den FTSE-Bursa-Malaysia-Hijrah-Index:** nur 1 bis 4 Wechsel pro halbes Jahr (Dezember 2025: Eco-Shop, Frontken, Malayan Cement, ViTrox neu), keine Studie zum Kurs-Effekt gefunden ([The Star](https://www.thestar.com.my/business/business-news/2025/12/12/bursa-makes-changes-to-indices), [LSEG](https://www.lseg.com/en/media-centre/press-releases/ftse-russell/2026/ftse-bursa-malaysia-klci-june-2026-semi-annual-review)). Zu wenige Fälle; zurückgestellt.

### Konkurrenz: was neu ist

- **Alpaca:** seit 2. Dezember **Prognose-Märkte** (Wetten auf Ereignisse über Kalshi) im Übungs-Handel ([Alpaca](https://alpaca.markets/blog/alpaca-launches-prediction-markets-for-paper-trading-on-trading-api/)): **Glücksspiel, für A&T nie.** Seit 6. Dezember Handel fast rund um die Uhr an fünf US-Börsen (23 Stunden an 5 Tagen) und Optionen ausserhalb der Börsenzeit ([securities.io](https://www.securities.io/alpaca-readies-apis-for-five-us-exchanges-joining-overnight-trading/), [securities.io](https://www.securities.io/alpaca-adds-extended-hours-equity-options-trading-to-its-apis/)). Optionen sind nicht halal; die Nacht-Sitzung meidet A&T schon (Platz 3). Alpacas MCP-Schnittstelle (Anschluss für KI-Assistenten) hat 65 Werkzeuge und startet im Übungs-Handel ([Alpaca](https://alpaca.markets/blog/tag/trading-api/)); für Schweizer Privatpersonen weiterhin nicht nutzbar.
- **Zoya, Wahed, Musaffa:** keine neue Funktion im Dezember 2026 gefunden ([Zoya-Blog](https://blog.zoya.finance/ar/tag/zoya-news), [HalalWallet](https://www.halalwallet.us/blog/zoya-vs-musaffa-2026); HalalWallet ist selbst ein Mitbewerber).
- **Composer, IBKR, eToro:** nichts Neues gegenüber den Nächten vom 11. bis 25. Dezember.
- **Lehre für A&T:** Keiner der Halal-Anbieter zeigt dem Nutzer, ob seine Regeln **einfaches Halten schlagen**. Punkt 2 wäre ein echter Unterschied zur Konkurrenz.

---

### Ausserhalb der Börse

#### 5. Thonet-Bugholzstühle aus Schweizer Nachlässen, Verkauf an Auktionen im Ausland (schwach belegt)

- **Was:** Bugholzstühle von Thonet (z. B. Nr. 14 und 214, Wiener Kaffeehausstühle) stehen in vielen alten Schweizer Restaurants, Pfarrhäusern und Wohnungen. Auf Ricardo liegen Thonet-Angebote zwischen **CHF 30 und 3'250**, z. B. Schaukelstuhl CHF 150, Stuhl „Wiener Secession“ CHF 260 ([Ricardo](https://www.ricardo.ch/de/b/thonet/)); auf Tutti grob CHF 40 bis 600 ([Tutti](https://www.tutti.ch/fr/vi/thonet-bugholzstuhl-zu-verkaufen/80500651)). An Auktionen im Ausland verkauft: Jubiläumsstuhl 214K **Zuschlag EUR 1'500** (Quittenbaum 2022), Satz von 4 Stühlen 214 um 1900 **EUR 500** (Auktionshaus Stahl), Knotenstuhl 214 **NZ$ 1'200** (Art+Object) ([Quittenbaum](https://quittenbaum.de/en/auctions/design/158B/thonet-frankenberg-214k-anniversary-chair-1985-114482), [Stahl](https://www.auktionshaus-stahl.de/en/article/47676-michael-thonet-a-set-of-4-classical-chairs), [Art+Object](https://live.artandobject.co.nz/lots/view/4-AAC15B)).
- **Warum halal:** echte Ware, ehrlich beschrieben. **Vorsicht:** Viele Stühle sind „im Stil von Thonet“ oder von anderen Herstellern (Kohn, Fischel, Horgenglarus); nur mit Stempel oder Etikett als Thonet verkaufen, sonst ehrlich „Bugholzstuhl, Hersteller unbekannt“.
- **Gewinn und Risiko:** Ehrlich: Einzelne gewöhnliche Stühle bringen kaum etwas (Satz von 4 für EUR 500). Lohnend sind nur **frühe, gestempelte Stücke und Sätze** (eigene grobe Schätzung CHF 50 bis 300 pro Stuhl, wenn der Einkauf unter CHF 60 liegt). Risiko: Fälschungen und Nachbauten, lockere Verbindungen und gerissenes Geflecht (Reparatur CHF 80 bis 150), sperriger Versand.
- **Automatisierung:** gespeicherte Suchen auf Ricardo und Tutti mit „Thonet“, „Bugholz“, „Kaffeehausstuhl“, Höchstpreis und Preis-Rechner voll; Besichtigung (Stempel unter der Sitzfläche), Abholung und Versand Handarbeit. Verkauf über Catawiki oder Pamono.
- **Bauplan für A&T:** `js/occasion.js` (geplant), `EINKAUF_LIMITEN`: `{ kategorie: "Designmöbel", marke: "Thonet", modelle: ["Nr. 14", "214", "209", "18"], maxEinkaufCHF: 60, pflicht: ["Foto Stempel/Etikett", "Foto Geflecht"], vergleich: ["Quittenbaum Zuschlag", "Catawiki verkauft"], status: "verkaufte Preise sammeln" }`.

#### 6. Gebrauchte Aussenbordmotoren mit Schweizer Abgas-Zulassung (schwach belegt, Saisonware)

- **Was:** Kleine Viertakt-Aussenbordmotoren (Yamaha, Honda, Suzuki, Tohatsu, 2 bis 15 PS) im Herbst und Winter kaufen, revidieren lassen (Impeller, Öl, Zündkerze) und im Frühling vor der Bootssaison verkaufen. Angebote in Deutschland: Yamaha 6 PS Viertakt EUR 350 bei einem Händler, Mercury 6 PS Zweitakt EUR 695; ein Johnson 6 PS Zweitakt wurde für **EUR 199 verkauft** ([gebraucht-kaufen.de](https://www.gebraucht-kaufen.de/yamaha-6-ps-aussenborder), [eBay.de](https://www.ebay.de/b/Yamaha-Aussenborder-4-Ps/78518/bn_7005529212)).
- **Wichtig (Recht):** Auf Schweizer Gewässern und dem Bodensee gelten eigene Abgas-Vorschriften; Motoren brauchen eine **Abgas-Typenprüfung**, das Bundesamt für Verkehr (BAV) führt eine Liste zugelassener Motoren, Ausnahmen nur im Einzelfall ([BAV-Liste](https://www.bav.admin.ch/dam/fr/sd-web/86JUdKfcYzK8/liste_homologierterschiffsmotorengemaesssav.pdf), [Kanton St. Gallen](https://www.sg.ch/content/dam/sgch/verkehr/schifffahrt/schiff/14%20Antrag%20um%20Ausnahmegenehmigung.pdf)). Ob ein gebrauchter Motor aus dem Ausland in der Schweiz zugelassen werden kann, war nicht zu klären. **Deshalb:** nur Motoren kaufen und verkaufen, die schon im Schweizer Schiffsausweis eingetragen sind oder nachweislich zugelassen sind, und das in der Anzeige ehrlich angeben. Alte Zweitakter nicht an Schweizer Käufer verkaufen, die sie auf dem See einsetzen wollen.
- **Warum halal:** echte Ware, ehrlich beschrieben, keine Täuschung über die Zulassung.
- **Gewinn und Risiko:** Ehrlich: Ein Saison-Unterschied bei den Preisen ist **nicht belegt** (keine Daten gefunden). Eigene grobe Schätzung CHF 100 bis 300 pro Motor, wenn der Einkauf klar unter den Angeboten liegt. Risiko: versteckte Schäden (Getriebe, Korrosion vom Salzwasser), Zulassung, wenige Käufer im Winter.
- **Automatisierung:** gespeicherte Suchen und Preis-Notizen voll; Prüfung, Revision und Abholung Handarbeit.
- **Bauplan für A&T:** `js/occasion.js` (geplant): `{ kategorie: "Boot", art: "Aussenborder", marken: ["Yamaha", "Honda", "Suzuki", "Tohatsu"], nurViertakt: true, pflicht: ["Schweizer Zulassung belegt"], kaufMonate: [10, 11, 12, 1], verkaufMonate: [3, 4, 5], status: "Preise von Oktober bis Mai mitschreiben" }`. Damit kann A&T nach einem Jahr selbst prüfen, ob es einen Saison-Unterschied gibt.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Formatkreissägen aus Schreinerei-Auflösungen (Martin, Hammer) | Meist „Preis auf Anfrage“; einzige Zahl: Hammer K3 (2024) EUR 4'740 bei einem Händler ([landwirt.com](https://landwirt.com/en/used-farm-machinery,5204648,Sonstige-Hammer-Formatkreissaege-K3-Winner-Comfort.html), [maschinensucher.de](https://www.maschinensucher.de/mss/martin+t+60)). Schwer, Transport und Anschluss (Starkstrom) teuer, Haftung bei Sicherheitsmängeln. Verworfen. |
| Gebrauchte Gabelstapler | Nur Angebote (z. B. Jungheinrich EUR 14'042), keine Margen; Lagerplatz, Prüfpflichten, Transport ([maschinensucher.de](https://www.maschinensucher.de/mss/gabelstapler)). Verworfen. |
| Artek-Hocker 60 (Alvar Aalto) | Händler verlangen bis EUR 1'200, an Catawiki aber nur **EUR 111 verkauft** ([Catawiki](https://www.catawiki.com/de/l/102746967-artek-alvar-aalto-60), [1stdibs](https://www.1stdibs.com/de/buy/artek-stool)). Händler-Preise täuschen; verworfen. |
| Domains kaufen und weiterverkaufen | Profis verkaufen nur **1 bis 4 %** ihrer Domains pro Jahr ([NameSilo](https://www.namesilo.com/questions/developers-and-investors/what-is-a-domain-portfolio-sell-through-rate), [Freename](https://freename.com/blog/domain-aftermarket-report-q1-2025)); jährliche Gebühren laufen weiter, Geld kommt sehr langsam. Markennamen sind verboten (Täuschung, Recht). Für „Gewinn in kurzer Zeit“ ungeeignet. |
| Orientteppiche aus Nachlässen | Verkaufte Preise sehr tief (z. B. 126 × 250 cm für EUR 79 auf eBay.de, [eBay.de](https://www.ebay.de/b/Antiker-Orientteppich/37978/bn_55200913)); Echtheit und Alter schwer zu prüfen. Verworfen. |
| Weber- und Big-Green-Egg-Grills im Winter kaufen | Keine verkauften Preise und kein Saison-Beleg gefunden; Zustand (Brenner, Roste) entscheidet ([Grillfürst](https://www.grillfuerst.de/magazin/kaufberatung/gebrauchten-weber-grill-kaufen/)). Zurückgestellt. |
| Caran-d'Ache-Füller und alte Neocolor-Sets | Keine verkauften Sammler-Preise gefunden; alte Neocolor-Sets um USD 25 ([eBay](https://www.ebay.com.au/shop/neocolor)). Verworfen. |

### Für die nächste Nacht offen

- IBS: Volltext Quantpedia (Wert der Regel „Lage unter 0,2“, Kosten), und ob der Effekt bei SPUS, HLAL und den UCITS-Halal-ETFs an der SIX auch gilt (Labor ab sofort messen).
- Chen & Welch (2026): Ergebnis nur für die Kauf-Seite und für Länder ausserhalb der USA (braucht `arxiv.org` in den Netzwerk-Einstellungen).
- Japan: aktuelle TSE-Liste (Dezember 2026) herunterladen, wie viele `.T`-Aktien der A&T-Halal-Liste darauf stehen; Volltext Morikawa u. a. (braucht `papers.ssrn.com`).
- Aussenborder: ob gebrauchte Motoren aus der EU in der Schweiz zugelassen werden können (BAV, Typenprüfstellen); Preise von Oktober bis Mai.
- Thonet: verkaufte Preise auf Catawiki für Nr. 14 und 214 mit Stempel.
- Golden Week 2027 und Mondneujahr für den Börsen-Kalender amtlich nachprüfen.
- Weiterhin offen (siehe 25. Dezember): Volltext Baldi-Lanfranchi u. a., Jiao (2026), Yahoo `upgradeDowngradeHistory`, Halbtage 31. Dezember amtlich, de-Sede-Preise, Volltext Stosik & Zaremba, KOSPI-200-Regeln, Gelehrten-Fragen (Musik, Ihtikar, Squeeze-out).

---

## Nacht vom 25. Dezember 2026 (vierundzwanzigste Suche)

Rund 30 Suchen. Schwerpunkte: **Entscheid zu den Kursgrenzen in Indonesien** (endlich gefallen), **neue Studie zur Kurzfrist-Umkehr: Verluste ohne Markt-Grund drehen schneller als Gewinne** (NBER, September 2026), **ausländische Börsen als Vorzeichen für US-Aktien** (Financial Analysts Journal, September 2026), **Analysten nehmen eine Aktie wieder auf** (Journal of Banking & Finance 2018), Nachprüfung Halbtage am 31. Dezember, Dividenden-Kürzungen und -Erhöhungen, Handelsstopps, neue Halal-Apps (Tabadulat, Zad, Akinda, Halal Terminal); ausserhalb der Börse: **de-Sede-Ledermöbel aus Schweizer Nachlässen**, **Hotel-Räumungen als Einkaufsquelle**, Embru- und Horgenglarus-Stühle, Velobörsen, gebrauchte Medizingeräte:
- **Börse:** CNBC Indonesia, Kontan, Beritasatu, RMOL, Sinar Harapan, Koran Jakarta, NBER/CEPR/EconPapers (Baldi-Lanfranchi, Collin-Dufresne & Daniel 2026), CFA Institute/arXiv (Jiao 2026), EconPapers/IDEAS (Philippot 2018), NBER (Irvine), Europa-Universität Viadrina (Soucek & Wasserek), Drexel, Massey, MDPI 2022, Financecalendar, Syfe, MarketHours, Tsinghua, Tilburg, MPRA.
- **Konkurrenz:** Zawya (Tabadulat), Crowdfund Insider (Zad mit Alpaca), App Store, GetApp und Trustpilot (Akinda), Halal Terminal, TradingView/Finance Magnates (eToro), FinanceFeeds (Composer), Google Play (Zoya).
- **Ausserhalb der Börse:** Ricardo, eBay.de, 1stdibs, Catawiki, Bukowskis, Whoppah, Chairish, de Sede, Blick, Tageskarte, Hogapage, Hospitality-on, Pro Velo Zürich, TCS/Velocorner, Swissmedic.

**Wichtig zu den Quellen:** Auch diese Nacht wurden keine Seiten im Volltext geöffnet. Gesperrt in dieser Umgebung waren **rpc.cfainstitute.org** (Jiao 2026), **www.nber.org** und **kentdaniel.net** (Baldi-Lanfranchi u. a. 2026); diese Seiten müssten in den Netzwerk-Einstellungen der Sitzung erlaubt werden. Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Preise ausserhalb der Börse sind **Angebote**, keine verkauften Stücke, ausser es steht „Zuschlag“ (Preis bei einer Versteigerung). Umrechnung: Euro 0,94 Franken, Schwedische Krone grob 0,08 Franken.

**App-Code:** Kein App-Code geändert. Nachgeprüft auf `origin/claude/epic-hypatia-7apja5`: keine neuen Versionen seit dem 6. Dezember (App-Version 5.31). `js/depot.js` Zeile 932 sagt weiterhin „Feiertage sind nicht berücksichtigt“. Die App holt Kurse und Firmendaten über den lokalen Dienst `/abo/kurs`, `/abo/firma`, `/abo/verlauf` und `/abo/news` (`js/depot.js` Zeile 117, `js/labor.js` Zeilen 141 und 153); eine Route für Analysten-Daten gibt es noch nicht.

### Wichtigste Erkenntnis zuerst

**Erstens:** **Indonesien hat entschieden.** Die Börse BEI verlängert die heutige Regel bis **30. Juni 2027**: Ein Kurs darf an einem Tag höchstens **7 % fallen** (bei Aktien unter Rp 15 höchstens Rp 1), nach oben gelten je nach Kurs **35 %, 25 % oder 20 %** ([CNBC Indonesia, 23. Dezember](https://www.cnbcindonesia.com/market/20261223223255-17-796957/bei-perpanjang-aturan-arb-saham-hingga-juni-2027-ini-rinciannya), [Kontan](https://investasi.kontan.co.id/news/bei-perpanjang-batas-auto-rejection-asimatris-hingga-juni-2027-ini-ketentuannya), [Beritasatu](https://www.beritasatu.com/ekonomi/3050958/bei-perpanjang-batas-arb-7-persen-hingga-juni-2027)). Platz 2 kann den „schlechtesten Fall 35 %“ ab 2. Januar durch die echte Regel ersetzen.

**Zweitens:** Eine neue Studie bestätigt und schärft Platz 5: **Nicht der ganze Kursverlust dreht, sondern nur der Teil ohne Markt-Grund**, und **Verluste drehen schneller als Gewinne** ([Baldi-Lanfranchi, Collin-Dufresne & Daniel, NBER 2026](https://econpapers.repec.org/RePEc:nbr:nberwo:35840)). Das passt genau zu einer Plattform, die nur kaufen darf.

**Drittens:** Eine kleine, gut belegte Lücke im Kalender: **Am 31. Dezember ist die SIX geschlossen, Singapur schliesst um 12:00 Uhr, Euronext um 14:05 Uhr** (Punkt 4).

---

### 1. Indonesien: echte Kursgrenzen bis 30. Juni 2027 eintragen (Korrektur zu Platz 2, dringend)

- **Was:** Ab 1. Januar 2027 gilt an der Börse Jakarta (`.JK`) weiter die ungleiche Regel: unten **−7 %** pro Tag, oben **+35 %** (Kurs Rp 15 bis 200), **+25 %** (über Rp 200 bis 5'000) und **+20 %** (über Rp 5'000). Für Aktien von Rp 1 bis 14 ist die Grenze unten 1 Rupiah. Die Regel gilt für das Haupt-, Entwicklungs- und New-Economy-Segment; Aktien im Beschleunigungs-Segment und auf der Sonder-Beobachtungsliste haben eigene Regeln ([CNBC Indonesia](https://www.cnbcindonesia.com/market/20261223223255-17-796957/bei-perpanjang-aturan-arb-saham-hingga-juni-2027-ini-rinciannya), [Kontan](https://investasi.kontan.co.id/news/bei-perpanjang-batas-auto-rejection-asimatris-hingga-juni-2027-ini-ketentuannya), [RMOL](https://rmol.id/read/2026/12/24/732929/bei-perpanjang-batas-arb-saham-hingga-juni-2027-simak-ketentuannya)). Die Meldung von „gleichen Grenzen oben und unten ab Januar“ hat die Börse selbst als falsch bezeichnet ([Koran Jakarta](https://koran-jakarta.com/2026-12-16/auto-rejection-masih-dikaji-bei-siapkan-perombakan-aturan-2027)). Nach dem 30. Juni 2027 wird neu geprüft.
- **Warum halal:** Es geht nur um richtige Risiko-Rechnung im eigenen Depot. Kein Zins, kein Hebel.
- **Gewinn und Risiko:** Kein eigener Gewinn, aber weniger Fehler: Mit dem schlechtesten Fall (35 %) wären die Positionen in Jakarta unnötig klein geblieben. Mit −7 % kann A&T normal grosse Positionen halten. Risiko bleibt: An einem Tag mit −7 % kann man oft **gar nicht verkaufen** (keine Käufer am Limit), der Stop greift erst am nächsten Tag; mehrere Limit-Tage nacheinander sind möglich.
- **Automatisierung:** voll.
- **Bauplan für A&T:** `js/welt.js`: `KURSGRENZEN.JK = { unten: 0.07, untenMinRp: 1, oben: [[14, 0.35], [200, 0.35], [5000, 0.25], [Infinity, 0.20]], gueltigBis: "2027-06-30", segmente: ["Utama", "Pengembangan", "Ekonomi Baru"] }`. `sprungRisiko(symbol)` nimmt für `.JK` neu 7 % plus einen Folgetag (also 14 % für die Positionsgrösse). Die Morgenprüfung (`pilotPruefung("morgen")` in `js/autopilot.js`) bekommt ab **1. Juni 2027** die Notiz „Indonesien-Grenzen nach dem 30. Juni prüfen“. Aktien der Sonder-Beobachtungsliste (Papan Pemantauan Khusus) gar nicht kaufen (eigene Regeln, oft Handel nur in Auktionen).

### 2. Kurzfrist-Umkehr: nur den Verlust ohne Markt-Grund zählen, Verlierer bevorzugen (Ergänzung zu Platz 5, zuerst Labor)

- **Was:** Die Studie teilt jede Tages- oder Wochenrendite in zwei Teile: den Teil, den Markt und Branche erklären (**systematisch**), und den Rest, der nur die Firma betrifft (**Residuum**, „Rest-Rendite“). Ergebnis: Der systematische Teil **läuft weiter** (Fortsetzung), nur der Rest **dreht um**. Und: **Negative Rest-Schocks drehen viel schneller zurück als positive** ([Baldi-Lanfranchi, Collin-Dufresne & Daniel, NBER Working Paper 35840, 2026](https://econpapers.repec.org/RePEc:nbr:nberwo:35840); [CEPR DP21967](https://cepr.org/publications/dp21967)). Ein daraus gebauter Faktor erklärt die meisten bekannten Kurzfrist-Effekte und auch die „Strafe für stark schwankende Aktien“ (nach dieser Korrektur kein eigener Effekt mehr). Schon früher war belegt, dass die Umkehr mit Rest-Renditen besser funktioniert als mit rohen Renditen (Collin-Dufresne & Daniel 2014, in der Studie zitiert).
- **Warum das für A&T wichtig ist:** A&T darf nur kaufen. Wenn die schnelle Umkehr vor allem bei **Verlusten** liegt, sitzt der nutzbare Teil genau auf der erlaubten Seite. Zweitens: Ein Verlust, der vom **ganzen Markt** kommt (z. B. alle Tech-Aktien fallen), ist **kein** Umkehr-Signal, sondern eher ein Zeichen für weiteres Fallen. A&T sollte dann nicht „billig nachkaufen“.
- **Warum halal:** normale Käufe echter Halal-Aktien, kein Leerverkauf, kein Hebel.
- **Belege und Grenzen:** Nur USA, Arbeitspapier (noch nicht begutachtet). Zahlen zu Rendite nach Kosten waren in den Zusammenfassungen nicht sichtbar (Volltext gesperrt). Die Branchen-Studie vom 24. Dezember (Stosik & Zaremba, 64 Länder) zeigt aber in dieselbe Richtung. Realistisch: **kein neuer Gewinn für sich allein**, sondern bessere Auswahl bei Platz 5 und weniger „Fallen ins fallende Messer“.
- **Automatisierung:** voll; braucht nur Tageskurse der Aktie, eines Markt-ETFs und des Branchen-Durchschnitts.
- **Bauplan für A&T:** `js/labor.js` neue Funktion `restRendite(symbol, tage)`: Beta der Aktie zum Markt der eigenen Börse aus 120 Tagen schätzen (für die USA SPUS oder der S&P 500, sonst der Landes-Index aus `BOERSEN`), dann `rest = rendite − beta × marktRendite − (brancheRelativ)`. Labor-Gruppe `umkehrRest`: Kauf nur, wenn `rest` über 5 Tage im untersten Zehntel liegt **und** die Markt-Rendite derselben Tage **nicht** stark negativ ist (Markt nicht unter −3 %). Vergleich gegen die bisherige Gruppe `brancheUmkehrWelt`. Verkauf nach 5 bis 20 Börsentagen oder über die normalen Stops. Ergebnisse getrennt pro Börse.

### 3. Analysten nehmen eine Aktie wieder auf (nur Labor, zuerst USA; am 16. Dezember zurückgestellt, neu: mögliche Gratis-Datenquelle)

- **Neu gegenüber dem 16. Dezember:** Damals zurückgestellt, weil kostenpflichtige Analysten-Daten nötig schienen. Yahoo liefert aber im Modul `upgradeDowngradeHistory` für viele US-Aktien Datum, Bank und Note gratis; damit lässt sich eine Wiederaufnahme vielleicht selbst erkennen (noch nicht geprüft, siehe „offen“).
- **Was:** Wenn ein Analyst eine Aktie **nach mehr als 6 Monaten Pause wieder neu bewertet** (Wiederaufnahme, „Reinitiation“), war das in einer Studie die **einzige** Art von Analysten-Meldung, die **nach Kosten** über **3 und 6 Monate** einen messbaren Mehrertrag brachte. Am stärksten war es bei Analysten, die oft an Gesprächen mit der Firmenleitung teilnehmen. Momentum und die Drift nach Quartalszahlen erklären es nicht ([Philippot, Journal of Banking & Finance 2018](https://ideas.repec.org/a/eee/jbfina/v94y2018icp208-220.html)). Zusätzlich: Erstbewertungen mit „Kaufen“ bringen am Tag selbst etwa **3 bis 4 %** ([Irvine, NBER](https://users.nber.org/~confer/2004/mms04/irvine.pdf)); eine deutsche Studie fand aber, dass **ein Tag Verspätung** den Gewinn bei normalen Empfehlungs-Änderungen fast ganz auffrisst ([Soucek & Wasserek, Viadrina](https://www.europa-uni.de/site-wiwi/de/forschung/publikationen-projekte/dp/_dokumente/358_Soucek_Wasserek.pdf)). Für A&T taugt also nur die **langsame** Drift nach Wiederaufnahmen, nicht der Tag-1-Sprung.
- **Warum halal:** Kauf echter Halal-Aktien aufgrund öffentlicher Informationen. Kein Insider-Wissen, kein Hebel.
- **Gewinn und Risiko:** Die Zusammenfassung nennt keine Höhe; ehrlich geschätzt **ein kleiner Zusatzpunkt**, wenige Fälle pro Monat. Risiko: Die Erkennung von „Wiederaufnahme“ ist fehleranfällig (eine Studie von 2023 zeigt Messfehler schon bei der Erkennung von Erstbewertungen, [University of Alberta](https://www.ualberta.ca/accounting-business-analytics/media-library/documents/conference-related/identification-of-analyst-coverage-initiations.pdf)). Die Studie ist alt (Daten vor 2015) und nur für die USA.
- **Automatisierung:** voll, wenn Yahoo `upgradeDowngradeHistory` (Liste mit Datum, Bank, alter und neuer Note) zuverlässig liefert.
- **Bauplan für A&T:** Im lokalen Dienst neue Route `/abo/analysten?symbol=…` (Yahoo `quoteSummary`, Modul `upgradeDowngradeHistory`). In `js/labor.js` Funktion `wiederaufnahme(symbol)`: Eintrag mit Aktion `init` (oder `reit`) von einer Bank, die zur selben Aktie **mehr als 180 Tage** keinen Eintrag hatte, **und** neue Note „Buy/Outperform/Overweight“. Labor-Gruppe `analystWieder`: Kauf am **zweiten** Börsentag nach der Meldung (nicht am Tag selbst), halten 60 Börsentage. Nur Halal-Liste, nur liquide Aktien.

### 4. 31. Dezember 2026: SIX zu, Singapur und Euronext nur am Morgen (Ergänzung zu Platz 3, dringend)

- **Was:** Nach mehreren Kalender-Seiten: **SIX Swiss Exchange am 31. Dezember geschlossen** ([Financecalendar](https://www.financecalendar.com/event/six-swiss-new-year-s-eve-2026/)), **Singapur (SGX) Handel 9:00 bis 12:00 Uhr**, Schluss-Auktion bis 12:16 Uhr ([Syfe](https://www.syfe.com/magazine/sgx-trading-hours/), [MarketHours](https://markethours.io/market-holidays/sgx)), **Euronext Schluss 14:05 Uhr MEZ** ([Financecalendar](https://www.financecalendar.com/event/euronext-new-year-s-eve-half-trading-day-2026-early-close/), [MarketHours](https://markethours.io/market-holidays/euronext/2026)). Das bestätigt die offene Frage vom 24. Dezember, aber **nicht amtlich** (Seiten von SIX, SGX und Euronext selbst nachprüfen). Für Bursa Malaysia, Jakarta, Taipeh, Manila und Bangkok wurde nichts Sicheres gefunden.
- **Warum wichtig:** Ohne Kalender meint A&T, Euronext sei bis 17:30 Uhr offen, und rechnet nach 14:05 mit alten Kursen; in Singapur bekommt eine Kauf-Order am Nachmittag keine Ausführung. In der Schweiz würde das Übungs-Depot an einem geschlossenen Tag „handeln“.
- **Gewinn und Risiko:** Kein Gewinn für sich, verhindert falsche Übungs-Ergebnisse und im Echthandel liegen gebliebene Aufträge.
- **Automatisierung:** voll.
- **Bauplan für A&T:** In die Tabelle `BOERSEN_KALENDER` (Bauplan vom 23. Dezember, `js/welt.js`) eintragen: `"2026-12-31": { SW: "zu", SI: { schluss: 720 }, PA: { schluss: 845 }, AS: { schluss: 845 }, BR: { schluss: 845 }, LS: { schluss: 845 } }` (Minuten nach Mitternacht, Ortszeit; `PA`, `AS`, `BR`, `LS` = Paris, Amsterdam, Brüssel, Lissabon). Bis die Tabelle gebaut ist: In der Abendprüfung am 30. Dezember eine Notiz „Morgen SIX zu, SGX bis 12:00, Euronext bis 14:05“.

### 5. Ausländische Börsen als Vorzeichen für US-Aktien (nur Labor, aufwendig)

- **Was:** Ein Lern-Programm prüft für jede US-Aktie, ob die Renditen von **47 ausländischen Börsen** und einzelner ausländischer Aktien (verzögert) ihre nächste Rendite vorhersagen. Ein Kauf-und-Verkauf-Depot brachte etwa **12 % pro Jahr Mehrertrag**; **der Gewinn liegt vor allem auf der Kauf-Seite**, darum geht es laut Autor auch günstig nur mit Käufen ([Jiao, Financial Analysts Journal 2026](https://rpc.cfainstitute.org/research/financial-analysts-journal/2026/foreign-signal-radar), [arXiv](https://arxiv.org/abs/2504.07855)). Am stärksten bei US-Firmen mit wenig Auslands-Geschäft und wenig ausländischen Anlegern und in Zeiten mit wenig Presse. Wichtig sind Signale aus grossen Handelspartnern und Änderungen der Geldpolitik.
- **Warum halal:** Nur Kauf echter Halal-Aktien. Keine Termingeschäfte.
- **Gewinn und Risiko:** Die 12 % gelten für Kauf **und** Leerverkauf zusammen und vor Kosten, mit über 100'000 Modellen gerechnet. Die Vorabversion und die Zeitschrift widersprechen sich, ob Schwellenländer-Signale besonders wichtig sind. Für A&T realistisch nur eine **einfache Nachbildung** mit wenigen Signalen, Ertrag unbekannt. Gefahr der Überanpassung (Modell passt sich dem Zufall der Vergangenheit an) ist hoch.
- **Automatisierung:** voll, aber rechenintensiv; braucht lange Kursreihen vieler Börsen.
- **Bauplan für A&T:** Erst nach den einfachen Punkten. In `js/labor.js` `auslandSignal(symbol)`: für jede Halal-US-Aktie eine einfache Regression der Wochenrendite auf die **Vorwochen-Renditen** von 10 Landes-ETFs bzw. Indizes (Japan, China, Deutschland, Korea, Taiwan, Indien, Kanada, Mexiko, Grossbritannien, Brasilien), jedes Quartal neu geschätzt, nur mit Daten **vor** dem Test-Zeitraum. Labor-Gruppe `auslandRadar`: oberstes Zehntel der Vorhersage kaufen, eine Woche halten. Mindestens 6 Monate Papier-Test, bevor Geld hinein darf.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Kauf nach Dividenden-Kürzung (Erholung erhoffen; schon früher verworfen, neue Belege bestätigen das):** Ob die Kurse nach einer Kürzung weiter fallen, ist umstritten; mit Kontrolle der Gewinne gibt es keinen sicheren Effekt ([Journal of Finance 2008 über IDEAS](https://ideas.repec.org/a/bla/jfinan/v63y2008i2p987-1020.html)). Nur in Neuseeland während Corona eine Erholung nach **Streichungen** ([Massey](https://mro.massey.ac.nz/bitstreams/e4a88084-94e1-44be-9b73-6eac58097687/download)). Verworfen.
- **Kauf nach Dividenden-Erhöhung (Drift; schon früher verworfen, bestätigt):** Reaktion am Tag selbst in Indien, Malaysia und Griechenland belegt, aber keine Studie mit Kauf-Strategie und Kosten gefunden; je öfter eine Firma erhöht, desto kleiner die Reaktion ([UTS](https://opus.lib.uts.edu.au/bitstream/10453/34456/2/02whole.pdf)). Verworfen.
- **Kauf nach einem Handelsstopp:** In China nach Pflicht-Stopps eher negative Renditen, in Indonesien kein Effekt, nur mehr Schwankung ([MPRA](https://mpra.ub.uni-muenchen.de/92037/1/MPRA_paper_92037.pdf)). Als **Bremse** sinnvoll: nach einer Handelsaussetzung 5 Tage nicht kaufen. Kein eigener Punkt.
- **Vor-Feiertags-Effekt:** schon am 11. und 23. Dezember behandelt; nichts Neues aus den 2020er-Jahren ausser den Golf-Börsen ([MDPI 2022](https://doaj.org/article/3b22c835f3194425859888ded9ec85d8)).

### Konkurrenz: was neu ist

- **Tabadulat (Vereinigte Arabische Emirate):** volle Bewilligung der Finanzaufsicht in Abu Dhabi (FSRA, Kategorie 3A) als Halal-Broker, Gebühr ab **0,25 %** pro Handel, Bruchteile ab 1 Dollar, Halal-Prüfer und Zakat-Rechner ([Zawya](https://www.zawya.com/en/press-release/companies-news/tabadulat-secures-full-fsra-license-to-launch-uaes-first-free-halal-trading-platform-ez1uuq1v)). Seit Juni mit KI-Assistent. **Kein Autopilot.** Für A&T: 0,25 % ist teurer als IBKR (Platz 3); kein Grund zu wechseln.
- **Zad (Securities House, Kuwait):** Halal-App mit **Alpaca** als Broker im Hintergrund, rund 4'000 US-Aktien und ETFs, ab 100 Dollar ([Crowdfund Insider](https://www.crowdfundinsider.com/?p=203505)). Zeigt: Alpaca lässt Halal-Anbieter zu. Für A&T als Schweizer Privatperson nicht nutzbar, aber ein Beleg, dass eine spätere A&T-Version für andere Nutzer über Alpaca laufen könnte.
- **Akinda (USA):** Halal-Prüfer mit „Akinda-Punktzahl“ (10 Punkte, Halal plus Bilanz-Qualität), KI-Chartanalyse im Bezahl-Abo, Backtest-Werkzeug und eine **Schnittstelle für Firmen** (B2B-API) mit Umsatz-Aufteilung pro Halal-Kriterium ([GetApp](https://www.getapp.ca/software/2391070/akinda), [Trustpilot](https://www.trustpilot.com/review/akinda.io)). Eine eigene MCP-Schnittstelle (Anschluss für KI-Assistenten) von Akinda fand ich nicht bestätigt.
- **Halal Terminal:** MCP-Schnittstelle für KI-Assistenten mit Halal-Prüfung nach AAOIFI, DJIM, FTSE, MSCI und S&P, Reinigungs-Betrag für Dividenden und Zakat, Gratis-Stufe sehr klein ([Halal Terminal](https://www.halalterminal.com/blog/posts/islamic-finance-mcp-server)). Für A&T als **zweite Meinung** zur eigenen Halal-Liste denkbar: einmal im Monat die Aktien mit Abweichung zwischen A&T und Halal Terminal markieren und prüfen lassen. Nur mit eigenem Schlüssel des Nutzers; die Anbieter sagen selbst, dass ihre Prüfung keine Fatwa ist.
- **eToro, Composer, Trade Republic:** nichts Neues im Dezember gefunden (Agent Portfolios bei eToro und „Trade with AI“ bei Composer by SoFi schon früher behandelt). Zoya hat am 9. Dezember ein Update veröffentlicht, Inhalt nicht sichtbar.

---

### Ausserhalb der Börse

#### 6. de-Sede-Ledermöbel (Klingnau AG) aus Schweizer Nachlässen, Verkauf ins Ausland (schwach belegt)

- **Was:** de Sede baut seit den 1960er-Jahren Ledersofas und -sessel im Aargau. In der Schweiz tauchen sie oft in Nachlässen und Haus-Räumungen auf, teils billig (Ricardo: DS-17 Zweisitzer ab CHF 250 Startpreis, beschädigtes Sofa CHF 500; DS-51-Sessel CHF 1'700 bis 2'800 als Angebot) ([Ricardo](https://www.ricardo.ch/de/b/de%20sede/)). Im Ausland liegen Händler-Preise deutlich höher: DS-47-Dreisitzer **EUR 3'770** (1stdibs), DS-85-Tagesbett **etwa EUR 4'316** (Whoppah), gebrauchte de Sede auf eBay.de meist EUR 1'000 bis 2'900 ([1stdibs](https://www.1stdibs.com/de/buy/de-sede-schweiz), [Whoppah](https://www.whoppah.com/products/iconic-ds-85-sofa-bed-by-de-sede-cognac-brown-switzerland-1960s-1FO0Q502JANM), [eBay.de](https://www.ebay.de/b/De-Sede-Mobel-furs-Wohnzimmer/3197/bn_12769693)). Das Schlangen-Sofa DS-600 erzielte bei Bukowskis einen **Zuschlag von SEK 65'000** (Schätzung 25'000 bis 30'000) und bei Cottone **USD 16'470** mit Aufgeld ([Bukowskis](https://bukowskis.com/en/auctions/619/47-ueli-berger-eleanora-peduzzi-riva-och-heinz-ulrich-a-ds-600-non-stop-sofa-for-de-sede-switzerland-1970-s), [Cottone](https://www.cottoneauctions.com/lots/80253/de-sede-ds-600-organic-sofa)), ist aber sehr selten.
- **Warum halal:** echte, langlebige Ware, ehrlich beschrieben (Modell, Lederart, Risse, Polster). Leder von Rindern ist erlaubt. Kein Zins, keine Täuschung. **Vorsicht:** Kopien ehrlich als „im Stil von“ kennzeichnen oder gar nicht verkaufen.
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 300 bis 1'000 pro Stück** bei DS-47, DS-51, DS-85, wenn der Einkauf unter etwa einem Drittel der ausländischen Händler-Preise liegt. Risiko: sperrig (Transport ins Ausland CHF 150 bis 400, Ausfuhr-Papiere), Leder-Reparatur teuer, wenige verkaufte Preise belegt (meist Angebote), Händler-Preise auf 1stdibs sind nicht das, was ein Privatverkäufer bekommt. Kapital CHF 300 bis 2'000 pro Stück.
- **Automatisierung:** gespeicherte Suchen auf Ricardo und Tutti mit Modell-Nummern (DS-47, DS-51, DS-85, DS-600, DS-1025) und Preis-Rechner voll; Besichtigung, Abholung, Reinigung, Fotos und Versand Handarbeit. Verkauf über Catawiki, Whoppah oder Pamono (mit Versand-Partnern).
- **Bauplan für A&T:** `js/occasion.js` (geplant), `EINKAUF_LIMITEN` ergänzen: `{ kategorie: "Designmöbel", marke: "de Sede", modelle: ["DS-47", "DS-51", "DS-85", "DS-600"], maxEinkaufAnteil: 0.33, vergleich: ["Catawiki verkauft", "Whoppah", "eBay.de verkauft"], versandCHF: [150, 400], pflicht: ["Modellnummer/Etikett", "Fotos Risse"], status: "verkaufte Preise sammeln" }`.

#### 7. Methode: Hotel-Räumungen vor Renovationen als Einkaufsquelle (nur Beifang)

- **Was:** Hotels, die renovieren oder schliessen, verkaufen ihr ganzes Inventar zu Festpreisen. Beispiel: Das Park Hotel Gstaad bot über einen Liquidator **über 3'600 Gegenstände** an, Stühle CHF 90 bis 250, Betten bis CHF 800, Abholung durch den Käufer ([Blick](https://www.blick.ch/schweiz/schnaeppchenjaeger-aufgepasst-luxushotel-in-gstaad-veraeussert-kurioses-inventar-id20098936.html)). In Deutschland und Österreich laufen solche Räumungen laufend (Hilton München, Park Hyatt Hamburg, Grand Hotel Europa Innsbruck; [Tageskarte](https://www.tageskarte.io/hotellerie/detail/hilton-munich-park-verkauft-seine-einrichtung.html)). Interessant für den Weiterverkauf sind nur Markenstücke: Designerlampen, Horgenglarus-Stühle (Ricardo-Angebote CHF 60 bis 400 pro Stuhl, [Ricardo](https://www.ricardo.ch/de/b/horgen%20glarus/)), Gastro-Geräte (Rational, Schaerer, schon in der Top-10).
- **Warum halal:** normaler Kauf zu Festpreisen. **Boykott-Hinweis:** Viele ehemalige Revo-Hotels in Deutschland gehen 2026 an **Leonardo Hotels (Fattal, Israel)** ([Hospitality-on](https://hospitality-on.com/en/hospitality/leonardo-hotels-takes-over-seven-ex-revo-hotels-germany-and-targets-twenty-eight)); Räumungen, bei denen Leonardo/Fattal der Verkäufer ist, **nicht kaufen** (Firma aus Israel).
- **Gewinn und Risiko:** ehrlich: ein Hotel-Stuhl für CHF 90 bringt kaum Gewinn; nur einzelne Marken- und Gastrostücke lohnen. Risiko: kurze Verkaufstage, eigener Transport, viel Abfall-Ware.
- **Automatisierung:** Alarm auf Nachrichten-Seiten (Tageskarte, Hogapage, Blick, SHAB-Konkursmeldungen) mit Stichworten „Inventar“, „Räumungsverkauf“, „Liquidation Hotel“ voll; Hingehen Handarbeit.
- **Bauplan für A&T:** In `js/neuigkeiten.js` eine gespeicherte Suche `hotelRaeumung` (Stichworte oben, nur Schweiz und Grenzgebiet), Ausgabe als Hinweis im Branchen-Radar „Einkauf“. Verkäufer gegen die Boykott-Liste prüfen (neue Funktion `boykottVerkaeufer(name)`, geplant, neben `boykottGrund(symbol)` in `js/depot.js` Zeile 511; Leonardo, Fattal, NYX-Hotels eintragen).

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Embru-Schulstühle (Rüti ZH) | Ricardo-Angebot CHF 55 pro Stuhl, 30 Stück an Lager ([Ricardo](https://www.ricardo.ch/de/a/embru-schulstuhl-nr-5-lieferung-moeglich-1298078410/)); 1stdibs-Händler verlangt bis USD 1'059 für einen Kinderstuhl, das ist aber ein Angebot ([1stdibs](https://www.1stdibs.com/furniture/seating/office-chairs-desk-chairs/vintage-swiss-made-height-adjustable-childrens-school-chair-embru-1960/id-f_10739893)). Kein verkaufter Preis; hoher Versand pro Stück. Nur Beifang. |
| Velos an Velobörsen kaufen und verkaufen | Velobörsen von Pro Velo sind vor allem für Private; Händler brauchen eine Zulassung, E-Bikes nur mit Akku-Test (mindestens 70 %, Kosten CHF 60) und erhältlichem Ersatz-Akku ([Pro Velo Zürich](https://www.provelozuerich.ch/wp-content/uploads/2025/12/Checkliste_E_Bikes_fur_Handler_2026.pdf)). E-Bike-Handel ist schon verworfen; kein eigener Punkt. |
| Gebrauchte Medizingeräte aus Praxis-Auflösungen | Ab Juli 2026 Registrierungspflicht bei Swissmedic, Pflichten für Wirtschaftsakteure und Instandhaltung ([BAG](https://www.bag.admin.ch/de/medizinprodukterecht), [Swissmedic](https://www.swissmedic.ch/swissmedic/de/home/medizinprodukte/wiederaufbereitung---instandhaltung/instandhaltung.html)); Haftung und Patientendaten. Verworfen. |
| Restposten aus Velo-Konkursen (Accell Suisse, Alpnach) | Versteigerung schon am 16. November 2026 vorbei ([pedelec-elektro-fahrrad.de](https://pedelec-elektro-fahrrad.de/news/accell-suisse-wird-liquidiert-betriebsinventar-kommt-unter-den-hammer/671603/)); E-Bike-Handel verworfen. Nur als Beispiel für die Konkurs-Wache (Top-10, Platz 10). |

### Für die nächste Nacht offen

- Indonesien: amtliches Schreiben der BEI (Nummer der neuen Verfügung) und ob die Sonder-Beobachtungsliste über Yahoo erkennbar ist.
- Volltext von Baldi-Lanfranchi u. a. (2026): Rendite nach Kosten, Anteil der Kauf-Seite, Halte-Dauer (braucht `www.nber.org` oder `kentdaniel.net` in den Netzwerk-Einstellungen).
- Volltext Jiao (2026): welche Länder-Signale am wichtigsten sind, Wochen- oder Monatsdaten (braucht `rpc.cfainstitute.org`).
- Ob Yahoo `upgradeDowngradeHistory` lange genug zurückreicht, um „mehr als 180 Tage Pause“ sicher zu erkennen.
- Halbtage 31. Dezember amtlich: SIX, SGX, Euronext; dazu Bursa, Jakarta, Taipeh, Manila, Bangkok.
- de Sede: verkaufte Preise auf Catawiki und Ricardo (nicht nur Angebote), Ausfuhr-Kosten in die EU.
- Weiterhin offen (siehe 24. Dezember): Volltext Stosik & Zaremba, KOSPI-200-Regeln, Holzspalter verkaufte Preise, Yahoo `regularMarketTime` an geschlossenen Tagen, Nikkei-Aufnahmen halal, Gelehrten-Frage Squeeze-out, Korea-Quellensteuer, Hongkong-Preisschritte Phase 2, Yahoo `calendarEvents` für `.KL`, `.SR`, `.JK`, Saxo-Standard bei Bezugsrechten, AAOIFI-Normen Nr. 21 und 42, ESTV-Liste „Begrenzungen 2026“, Gelehrten-Fragen (Musik, Ihtikar).

---

## Nacht vom 24. Dezember 2026 (dreiundzwanzigste Suche)

Rund 30 Suchen. Schwerpunkte: **Kurzfrist-Umkehr innerhalb der Branche an Börsen ausserhalb der USA** (neue Studie über 64 Länder, April 2026), **Umstellung des KOSPI 200 in Korea**, **Fussball-Stimmung als Kauf-Bremse**, **Auswahl von ETFs mit technischen Signalen** (neue Studie 2026), Nachprüfung Russell-Umstellung, Hang-Seng-Aufnahmen, Block-Verkäufe, Sommerzeit-Effekt, Paar-Handel nur mit Kauf, Nachprüfung Indonesien und Euronext-Halbtage, Konkurrenz (IBKR, Robinhood, Zoya, Wahed, Musaffa); ausserhalb der Börse: Holzspalter aus Österreich, Vespa-Roller, Treppenlifte, Softeis-Maschinen:
- **Börse:** SSRN (Stosik & Zaremba 2026; Gong & Müller 2026), Journal of Empirical Finance (Zusammenfassung über ebiotrade), JFQA 2015 (Hameed & Mian), NUS, CXO Advisory, International Journal of Business and Society 2013 (Malaysia), AAMJAF 2011, Springer (Zaremba & Shemer), International Review of Financial Analysis 2010 (Yun & Kim) und 2015 (Kot, Leung & Tang), EFMA 2005 und 2007, Asia Business Daily (asiae), Herald Corp, Mirae Asset, Smartkarma, NBER (Chang, Hong & Liskovich), Financial Analysts Journal 2003 (Madhavan), LSEG/FTSE Russell, S&P Global, Journal of Finance 2007 (Edmans, García & Norli), AFC, Al Jazeera, Wikipedia, Kamstra u. a., Gregory-Allen u. a. 2010, Euronext, Financecalendar, Bisnis, Kontan, Emitennews, Investortrust, HKEX, arXiv, NTU.
- **Konkurrenz:** Interactive Brokers (UK-Seite), Finance Magnates, The TRADE, Robinhood, Public, Questrade, Zoya-Blog.
- **Ausserhalb der Börse:** landwirt.com, topagrar, eBay.de, maschinensucher.de, Posch-Katalog, motoscout24/autoscout24, comparis, classic-trader, aroundhome, pflege-helfer24, Stiftung Warentest, gebraucht-kaufen.de.

**Wichtig zu den Quellen:** Auch diese Nacht wurden keine Seiten im Volltext geöffnet. Gesperrt in dieser Umgebung waren **www.lseg.com** (Russell-Termine), **www.asiae.co.kr** (Korea-Rückrechnung), **papers.ssrn.com** (beide neuen Studien) und **thefintechtimes.com**; diese Seiten müssten in den Netzwerk-Einstellungen der Sitzung erlaubt werden. Alle Zahlen stammen aus Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Preise ausserhalb der Börse sind **Angebote**, keine verkauften Stücke. Umrechnung: Euro 0,94 Franken.

**App-Code:** Kein App-Code geändert. Nachgeprüft auf `origin/claude/epic-hypatia-7apja5` (App-Version 5.31): Neu gibt es `js/strategie.js` mit `brancheGenau(symbol)` (Sektor und Industrie aus der Tabelle `BRANCHEN`) und `STRATEGIE.brancheMax`. Die Merkliste des Autopiloten (`js/autopilot.js` Zeile 110) nimmt **nur Aktien im Aufwärtstrend** (über dem 20- und 50-Tage-Schnitt, 3 Monate im Plus). Ein Börsen-Kalender mit Feiertagen fehlt weiterhin (`depot.js` Zeile 932: „Feiertage sind nicht berücksichtigt“), heute am 24. Dezember wirkt die Lücke vom gestrigen Bericht.

### Wichtigste Erkenntnis zuerst

**Erstens:** Die stärkste neue Spur dieser Nacht ist eine **Bestätigung** für Platz 5, und zwar für **alle Börsen**, nicht nur die USA. Eine neue Studie über **64 Länder** zeigt: Die gewöhnliche Kurzfrist-Umkehr („Verlierer des letzten Monats kaufen“) bringt ausserhalb der USA heute fast nichts mehr. Misst man den Verlust aber **gegenüber den Firmen der eigenen Branche**, bringt sie rund **0,53 % pro Monat** (Kauf minus Verkauf, vor Kosten) ([Stosik & Zaremba, SSRN April 2026](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6630998)). A&T kann die Branche dafür seit Version 5.31 aus `brancheGenau()` lesen.

**Zweitens:** Für Korea gibt es eine kleine, gut planbare Gelegenheit: Aktien, die bald in den **KOSPI 200** kommen, vor der Umstellung im Juni und Dezember kaufen (nur Labor, Punkt 2).

**Drittens:** Indonesien hat **immer noch nicht** entschieden. Die Börse sagt, der Entscheid komme vor dem 31. Dezember; die heutigen Sonderregeln für die Untergrenze gelten laut OJK nur bis zum 31. Dezember 2026 (die Berichte nennen 15 % und 7 % uneinheitlich) ([Bisnis, 16. Dezember](https://market.bisnis.com/read/20261216/7/2029987/bei-tengah-review-kebijakan-ara-arb-diumumkan-akhir-2026), [OJK über Bisnis](https://market.bisnis.com/read/20261106/7/2019143/ojk-tekankan-arb-15-jadi-7-hanya-berlaku-sampai-31-desember-2026), [Emitennews](https://emitennews.com/news/beiojk-masih-kaji-ara-arb-2027-bisa-simetris-atau-kembali-asimetris)). Platz 2 bleibt beim schlechtesten Fall.

---

### 1. Kurzfrist-Umkehr innerhalb der Branche an allen grossen Börsen (Ergänzung zu Platz 5, zuerst Labor)

- **Was:** Fällt eine Halal-Aktie in einer Woche oder einem Monat deutlich **stärker als ihre eigene Branche**, ohne schlechte Nachricht, erholt sie sich danach im Schnitt teilweise. Der Grund laut Studien: Grosse Verkäufer brauchen Käufer, und wer kauft, bekommt eine kleine Prämie dafür (englisch „liquidity provision“, Bereitstellen von Liquidität). Wichtig ist der **Vergleich mit der eigenen Branche**: Fällt die ganze Branche, ist das oft eine echte Nachricht (dann wirkt eher der Branchen-Trend weiter); fällt nur die eine Aktie, ist es öfter Druck ohne Grund.
- **Abgrenzung:** Platz 5 hat die Branchen-Umkehr seit dem 9. Dezember, aber mit Belegen fast nur aus den USA. Neu ist der Beleg für **Länder ausserhalb der USA** und die Warnung für kleine Börsen.
- **Belege:**
  - **64 Länder:** Die gewöhnliche Umkehr bringt „fast nichts“, die Branchen-bereinigte Variante **0,53 % pro Monat**, Sharpe-Kennzahl 0,74 (Sharpe = Gewinn im Verhältnis zur Schwankung) ([Stosik & Zaremba, SSRN 2026](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6630998), nur Zusammenfassung; Länderliste, Kosten und Anteil der Kauf-Seite nicht gesehen).
  - **USA, Grundlage:** Umkehr innerhalb der Branche ist grösser als gegenüber dem ganzen Markt und stärker nach Marktverlusten und in unruhigen Zeiten ([Hameed & Mian, JFQA 2015](https://ideas.repec.org/a/cup/jfinqa/v50y2015i1-2p89-117_00.html), [Arbeitspapier NUS](https://web2-bschool.nus.edu.sg/wp-content/uploads/media_rp/publications/BwXb81392625636.pdf), [CXO](https://www.cxoadvisory.com/momentum-investing/short-term-reversal-by-industry)).
  - **Malaysia (wichtig für A&T, viele Halal-Aktien):** Wöchentliche Daten 2000 bis 2010: Umkehr innerhalb der Branche bei **Haltedauer 1 bis 4 Wochen in allen Branchen** signifikant und besser als die Umkehr gegenüber dem ganzen Markt ([Ali, Ahmad & Anusakumar, IJBS 2013](https://www.ijbs.unimas.my/repository/pdf/Vol14No3paper11.pdf)); stärker bei wenig gehandelten Aktien ([AAMJAF 2011](https://ideas.repec.org/a/usm/journl/aamjaf00702_103-119.html)). Ältere Daten, Kosten in Malaysia nicht gerechnet.
  - **Gegenbeleg:** In wenig entwickelten Börsen (Frontier-Märkte) wird aus der Umkehr oft das Gegenteil, eine **Fortsetzung** ([Zaremba & Shemer, Springer](https://link.springer.com/chapter/10.1007/978-3-319-91530-2_3)). Nach McLean & Pontiff ist mit mindestens einem Drittel weniger zu rechnen.
- **Warum halal:** nur Kauf echter Aktien der Halal-Liste mit eigenem Geld. Die Studien rechnen „Kauf minus Leerverkauf“; A&T nutzt **nur die Kauf-Seite** (kein Leerverkauf), und zwar als **Zeitpunkt-Regel** für Aktien, die ohnehin erlaubt sind.
- **Ehrlich:** Wie viel der 0,53 % auf der Kauf-Seite liegt, steht nicht in der Zusammenfassung. Die Kosten sind gross, weil die Umkehr häufigen Wechsel braucht; am besten wirkt die Regel darum nicht als eigene Strategie, sondern als **„wann kaufen“** für Aktien, die A&T sowieso kaufen will (wie bisher bei Platz 5). Steuer-Schutz (Platz 1) beachten: mehr Umschlag.
- **Gewinn und Risiko:** grob 0,2 bis 0,4 % pro Kauf besserer Einstieg (eigene Schätzung aus den Studien, ungeprüft). Risiko: Der Verlust hatte doch einen Grund, den A&T nicht erkennt (dann hilft die Regel „Sprung mit Nachricht“ von Platz 7).
- **Automatisierung:** voll, braucht nur Tageskurse und die Branche.
- **Bauplan für A&T:**
  - Neue Funktion `brancheRelativ(symbol, tage)` in `js/strategie.js`: Rendite der Aktie über 5 und 21 Börsentage **minus** Durchschnitt aller Aktien derselben `brancheGenau(symbol).industrie` an **derselben Börse** (Endung `.KL`, `.T`, `.SR` usw.; mindestens 5 Vergleichsaktien, sonst `sektor` nehmen, sonst `null`).
  - In `js/labor.js` eine Papier-Gruppe `"brancheUmkehrWelt"`: jeden Abend pro Börse die 3 Halal-Aktien mit dem tiefsten `brancheRelativ(…, 5)` unter −5 %, nur wenn keine Nachricht in `js/neuigkeiten.js` vorliegt und der Umsatz über dem Mittel der Börse liegt; Kauf mit Limit am nächsten Tag, Verkauf nach 10 Börsentagen. Ergebnis **getrennt pro Börse** ausweisen. Börsen mit Fortsetzung statt Umkehr (z. B. kleine Golf-Börsen, Jakarta) nach 3 Monaten aus der Regel nehmen.
  - In `js/autopilot.js` (Zeile 110): Die Merkliste nimmt heute nur Aufwärtstrends. Erst wenn das Labor nach Kosten besser ist, darf eine Aktie aus der Merkliste **an einem Tag mit starkem Branchen-relativem Verlust** bevorzugt gekauft werden (gleiche Aktie, besserer Zeitpunkt). Keine Aktie neu aufnehmen, nur weil sie gefallen ist.

### 2. Korea: Aktien vor der Aufnahme in den KOSPI 200 kaufen, am Stichtag verkaufen (nur Labor)

- **Was:** Der KOSPI 200 (Index der 200 grössten Aktien in Seoul) wird zweimal im Jahr umgestellt, im **Juni und Dezember**, jeweils nach dem Verfall der Index-Termingeschäfte. Die Börse rechnet nach festen Regeln (Börsenwert und Handel in den 6 Monaten davor, für Juni etwa November bis April), darum lassen sich Aufnahmen gut **vorhersagen**. Am 10. Dezember 2026 kamen 11 Aktien neu dazu, 12 fielen heraus ([Herald Corp](https://mbiz.heraldcorp.com/article/10965635), [Mirae Asset](https://securities.miraeasset.com/bbs/download/2148041.pdf?attachmentId=2148041)). Nächste Umstellung: **Juni 2027**.
- **Abgrenzung:** Aufnahme in Nikkei 225 (23. Dezember), MSCI (8. Dezember), Stoxx/SMI (7. Dezember) und Streichungen (9. Dezember) sind schon behandelt. Korea war offen.
- **Belege:**
  - Bleibende Kurseffekte bei Aufnahmen, teilweise Rückgabe nach dem Stichtag, viel Handel um den Stichtag und Hinweise auf **Käufe im Voraus** ([Yun & Kim, International Review of Financial Analysis 2010](https://ideas.repec.org/a/eee/finana/v19y2010i4p258-269.html)); fallende Nachfragekurve auch bei [Park & Lee, EFMA 2005](https://www.efmaefm.org/0EFMAMEETINGS/EFMA%20ANNUAL%20MEETINGS/2005-Milan/papers/191-park_paper.pdf). Ältere koreanische Studien fanden keinen Effekt ([KoreaScience 2009](https://koreascience.kr/article/JAKO200920149325697.page?lang=ko)).
  - Ein Analyst von Meritz: „Vorher kaufen“ klappte seit 2010 in **10 von 16 Fällen**, mittlerer Mehrertrag **5,2 Prozentpunkte** gegenüber dem KOSPI ([Asia Business Daily 2025](https://www.asiae.co.kr/en/article/2025043015484870797)). Das ist eine Broker-Aussage, Methode unbekannt.
- **Warum halal:** Kauf echter Aktien, Verkauf vor oder am Stichtag; kein Leerverkauf, keine Termingeschäfte (die Studien erwähnen KOSPI-200-Futures, A&T nutzt sie nicht).
- **Ehrlich:** Viele neue KOSPI-200-Aktien bestehen den Halal-Filter nicht (Banken, Versicherungen, Wertpapierhäuser, Firmen mit hohen Schulden). Pro Umstellung bleiben vielleicht 2 bis 4 Kandidaten. Koreanische Fonds handeln das Muster seit Jahren, der Vorteil ist darum kleiner als früher. Korea hat Handelseinheit 1 Aktie, aber eine Kursgrenze von 30 % pro Tag (Platz 2).
- **Gewinn und Risiko:** pro Fall vielleicht 2 bis 5 % in 3 bis 6 Wochen, unsicher; im Jahr wenige Fälle. Risiko: Vorhersage falsch (Aktie kommt nicht in den Index, Kurs fällt zurück), Markt fällt.
- **Automatisierung:** voll für die Vorhersage aus Börsenwert und Umsatz (Yahoo-Daten für `.KS`), Kontrolle mit der Liste der Börse Ende Mai.
- **Bauplan für A&T:** In `js/labor.js` eine Papier-Gruppe `"kospi200Aufnahme"`: Ab 1. Mai alle Halal-Aktien mit Endung `.KS`, die nicht im KOSPI 200 sind, nach durchschnittlichem Börsenwert November bis April ordnen (`marketCap` aus `js/depot.js`), die obersten Kandidaten innerhalb ihrer Branche gegen das schwächste Indexmitglied vergleichen. Papier-Kauf **nach** der Bekanntgabe der Börse (Ende Mai, Nachricht „KOSPI 200“ in `js/neuigkeiten.js`), Papier-Verkauf am Tag **vor** dem Stichtag in der Schlussauktion mit Limit. Erster Test: Juni 2027. Stichtag in den Börsen-Kalender (`BOERSEN_KALENDER`, Plan vom 23. Dezember) eintragen.

### 3. Fussball-Bremse: am Tag nach einem Ausscheiden der Nationalmannschaft keine neuen Käufe an dieser Börse (nur Labor, ab Dezember 2027)

- **Was:** Nach einer **Niederlage in einem K.-o.-Spiel** einer Welt- oder Kontinental-Meisterschaft fiel der Aktienmarkt des Verlierer-Landes am nächsten Tag im Schnitt um etwa **0,49 %** mehr als normal, stärker bei kleinen Firmen und wichtigen Spielen; Siege bringen keinen Gegeneffekt ([Edmans, García & Norli, Journal of Finance 2007](https://econpapers.repec.org/RePEc:bla:jfinan:v:62:y:2007:i:4:p:1967-1998), 39 Länder, über 1'100 Spiele). Eine unabhängige Nachprüfung mit klarem Ergebnis fand ich nicht ([Erasmus-Masterarbeit](https://thesis.eur.nl/pub/33621/MA-Thesis-Gijs-van-Wijmen-346768.pdf), nur Inhaltsverzeichnis).
- **Termin:** Die Asienmeisterschaft (AFC Asian Cup) in Saudi-Arabien wurde vom Januar 2027 auf **23. Dezember 2027 bis 21. Januar 2028** verschoben ([Wikipedia](https://en.wikipedia.org/wiki/2027_AFC_Asian_Cup), [Al Jazeera](https://www.aljazeera.com/sports/2026/10/26/saudi-arabia-confirms-january-start-for-asian-cup-2027-despite-attacks)). Für A&T betrifft das Saudi-Arabien, Katar, die Emirate, Japan, Korea, Indonesien, Malaysia (falls dabei).
- **Warum halal:** nur eine Bremse (nicht kaufen), kein Wetten auf den Fall. Ob ein Programm Sport-Ergebnisse lesen soll, ist unproblematisch; A&T schliesst keine Wetten ab.
- **Gewinn und Risiko:** sehr klein: höchstens ein paar schlechte Käufe pro Turnier weniger. Daten 20 Jahre alt.
- **Automatisierung:** voll.
- **Bauplan für A&T:** In den Börsen-Kalender (`BOERSEN_KALENDER`) einen Eintrag-Typ `"bremse"` aufnehmen (z. B. `"2028-01-12": { SR: "bremse" }`), den `kaufCheckliste()` wie die Eid-Bremse liest. Ergebnisse der K.-o.-Spiele einmal am Abend aus einer Sport-Schlagzeile in `js/neuigkeiten.js` erkennen („eliminated“, „knocked out“ plus Ländername) oder von Hand eintragen. Zuerst nur im Labor vergleichen.

### Geprüft und für die Börse verworfen oder zurückgestellt (diese Nacht)

- **Russell-Aufnahmen kaufen:** schon am 6. und 9. Dezember behandelt (Aufnahmen drehen nach dem Stichtag um etwa 2 % zurück, Streichungen erholen sich). Neu nur: Die Russell-Indizes werden seit 2026 **zweimal im Jahr** umgestellt (Juni und Dezember; Dezember 2026 gültig nach dem 11. Dezember, laut Suchergebnis) ([LSEG](https://www.lseg.com/en/media-centre/press-releases/ftse-russell/2026/ftse-russell-begins-december-2026-semi-annual-russell-us-indexes-reconstitution)). Die alten Belege gelten für die einmal jährliche Umstellung ([Chang, Hong & Liskovich, NBER](https://www.nber.org/papers/w19290); [Madhavan, FAJ 2003](https://econpapers.repec.org/RePEc:taf:ufajxx:v:59:y:2003:i:4:p:51-64); schwächer ab 2002 laut [Onayev & Zdorovtsov, EFMA 2007](https://efmaefm.org/0EFMAMEETINGS/EFMA%20ANNUAL%20MEETINGS/2007-Austria/papers/0693.pdf)). Für A&T: die bestehende Bremse „keine frischen Russell-Aufnahmen kaufen“ auch **Mitte Dezember** anwenden, nicht nur Ende Juni.
- **Aufnahme in den Hang Seng Index:** Langfristig bringen **gestrichene** Aktien Mehrertrag, aufgenommene nicht ([Kot, Leung & Tang, IRFA 2015](https://ideas.repec.org/a/eee/finana/v42y2015icp407-420.html)); das deckt die Streichungs-Regel vom 9. Dezember schon ab. Kurzfrist-Studie für Aufnahmen nicht gefunden. Verworfen.
- **Block-Verkäufe über Nacht (Platzierungen mit Abschlag) kaufen:** keine Studie mit Erholungs-Nachweis gefunden; laut Dealogic lagen europäische Platzierungen nach dem Verkauf im Schnitt sogar **9 % tiefer** ([ION Analytics](https://ionanalytics.com/insights/dealogic/block-party-european-ecm-investors-bank-alpha/)). Verworfen.
- **Sommerzeit-Wochenende:** Der Originalbefund (Kamstra u. a. 2000) verschwindet in 22 Ländern und ohne zwei Krisen ([Gregory-Allen, Jacobsen & Marquering 2010](https://ideas.repec.org/p/cdl/ucsbec/qt3kd37630.html)), in Europa ebenfalls kein Effekt. Verworfen.
- **Paar-Handel nur mit Kauf (den Verlierer eines Aktien-Paares kaufen):** Paar-Handel braucht eigentlich einen Leerverkauf (nicht halal); die Kauf-Seite allein ist praktisch die Umkehr innerhalb der Branche (Punkt 1). Eine Nachprüfung fand in mehreren Ländern keine stetigen Gewinne mehr ([Erasmus](https://thesis.eur.nl/pub/8530/Cummins,%20R.L.%20%28299180%29.pdf)). Verworfen als eigene Strategie.
- **ETF-Auswahl mit technischen Signalen aus Einzelaktien (Gong & Müller, Journal of Empirical Finance 2026):** Ein Lern-Modell aus 172 technischen Kennzahlen sagt vorher, welche Länder-ETFs besser als der Mittelwert laufen: Kauf minus Verkauf **0,76 % pro Monat nach Kosten**, am stärksten bei China-ETFs und wenig gehandelten ETFs, am schwächsten bei US-ETFs ([Zusammenfassung ebiotrade](https://www.ebiotrade.com/newsf/2026-7/20260715180556099.htm), [SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6725706)). Für A&T zurückgestellt: Das Halal-ETF-Universum (etwa 15 ETFs, vor allem USA und Welt) ist zu klein und zu US-lastig; Studie im Volltext lesen, wenn es Halal-Länder-ETFs gibt.
- **Stock-Connect-Schliesstage in Hongkong:** Wenn der Festland-Kanal (Southbound) wegen Feiertagen geschlossen ist, fehlen in Hongkong Käufer ([SCMP](https://www.scmp.com/business/markets/article/3120899/five-hong-kong-stocks-most-vulnerable-fund-reversal-lunar-new-year)); eine Studie mit Kurseffekt fand ich nicht ([arXiv 2026](https://arxiv.org/html/2602.14754v2) nur zur A-H-Prämie). Für A&T nur: die Schliesstage aus dem HKEX-Kalender in `BOERSEN_KALENDER` als Hinweis eintragen (keine neuen Käufe bei Aktien mit hohem Festland-Anteil, Bericht vom 18. Dezember). Kein eigener Punkt.

### Konkurrenz: was neu ist

- **IBKR Autonomous Trading** (KI handelt selbst im abgetrennten KI-Teil des Kontos): Die UK-Seite sagt weiterhin, dass Kunden von Interactive Brokers (U.K.) sich **nicht neu anmelden** können ([IBKR UK](https://www.interactivebrokers.co.uk/en/trading/ai-integrations.php)); Presseberichte zum Start nannten zwar „UK und Europa“ ([The TRADE](https://www.thetradenews.com/interactive-brokers-rolls-out-autonomous-ai-trading/)), die Seite von IBKR gilt aber. Für Schweizer Kunden also unverändert: „Entwurf + Freigabe“ oder Saxo (Platz 3). Neu: Nach Berichten dürfen KI-Assistenten bei IBKR jetzt auch **Aufträge entwerfen, die der Kunde freigibt** ([Finance Magnates](https://www.financemagnates.com/forex/brokers/interactive-brokers-opens-accounts-to-claude-letting-ai-draft-trades-for-client-sign-off/)); das ist genau der Weg „Entwurf + Freigabe“ aus Platz 3.
- **Robinhood:** etwa 150'000 KI-Agent-Konten seit Mai 2026, dazu Wochenend-Handel mit US-Aktien und ETFs ([Wealth Professional](https://www.wealthprofessional.ca/news/industry-news/robinhood-opens-weekend-trading-on-us-stocks-and-etfs/393667)). Für A&T: Wochenend-Kurse **nicht** für Käufe verwenden, gleiche Begründung wie bei der US-Nachtsitzung (21. Dezember): kleine Umsätze, grosse Spannen. In der Schweiz nicht verfügbar.
- **Zoya, Wahed, Musaffa, Islamicly:** keine Dezember-Neuheiten gefunden. Zoya bewirbt weiter „Zoya Direct“ (eigenes Index-Depot, schon früher erwähnt) und den Zakat-Rechner.

---

### Ausserhalb der Börse

#### 4. Holzspalter aus Österreich in die Schweiz bringen (schwach belegt, Saisonware)

- **Was:** In Österreich gibt es einen grossen Markt für gebrauchte Forst-Maschinen (landwirt.com, topagrar). Holzspalter von Posch und Binderberger (beide aus Österreich) werden dort gebraucht angeboten, z. B. Posch mit 6 Tonnen Spaltkraft EUR 2'200, Binderberger H 20 Z EUR 5'800, Posch Hydro Combi 22 Tonnen EUR 7'500; auf eBay.de Posch-Geräte von EUR 750 bis 20'000 ([landwirt.com](https://www.landwirt.com/Kleinanzeigen/angebote-Holzspalter,200-Niederoesterreich.html), [landwirt.com Binderberger](https://www.landwirt.com/en/used-farm-machinery,5443263,Binderberger-H-20-Z-Holzspalter-.html), [eBay.de Posch](https://www.ebay.de/b/Posch-Forsttechnik-Holzspalter/40474/bn_13629017)). Auf der Schweizer Seite von landwirt.com stehen Posch-Geräte mit CHF 3'080 und 4'204 ([landwirt.com Schweiz](https://www.landwirt.com/en/forestry-and-wood-processing-equipment/log-splitters/posch/country-switzerland)). Ob Schweizer Preise systematisch höher sind, ist **nicht belegt** (nur einzelne Angebote).
- **Warum halal:** echte, nützliche Ware, ehrlich beschrieben (Baujahr, Spaltkraft, Antrieb, Mängel). Kein Zins, keine Täuschung.
- **Recht und Kosten:** Industrie-Zölle der Schweiz sind seit 1. Januar 2024 aufgehoben (eigenes Wissen, nachprüfen); bei der Einfuhr fallen **8,1 % Mehrwertsteuer** an, dazu Transport mit Anhänger oder Spedition. Bei Kauf vom Händler mit Ausfuhrbeleg kann die österreichische Mehrwertsteuer (meist 13 % oder 20 %) zurück; bei Privatkauf nicht. Sicherheit: Geräte mit Zapfwelle oder Kraftstrom brauchen intakte Schutzvorrichtungen (CE, Zweihand-Bedienung); nichts verkaufen, was nicht sicher ist.
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 300 bis 800 pro Gerät**, nur wenn der Einkauf klar unter dem Schweizer Niveau liegt und im **Frühling oder Sommer** gekauft, im **Herbst** (Brennholz-Saison) verkauft wird. Risiko: schwer (Transport), Hydraulik-Schäden, kleine Käuferzahl, Saison; Kapital CHF 2'000 bis 8'000 pro Gerät gebunden.
- **Automatisierung:** gespeicherte Suchen und Preis-Rechner (Einkauf + Transport + 8,1 % MWST gegen Schweizer Angebote) voll; Besichtigung, Transport, Verzollung Handarbeit.
- **Bauplan für A&T:** `js/occasion.js` (geplant), `EINKAUF_LIMITEN` ergänzen: `{ kategorie: "Holzspalter", modell: "Posch/Binderberger 8–22 t", maxEinkaufCHF: null, importAT: true, mwstCH: 0.081, saisonKauf: [4,5,6,7], saisonVerkauf: [9,10,11], pflicht: ["Schutzvorrichtungen", "Hydraulik dicht"], status: "Preise sammeln" }`.

#### Geprüft und verworfen oder zurückgestellt (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Vespa-Roller im Winter kaufen, im Frühling verkaufen | Nur Angebote gefunden (z. B. Vespa 125 LX4 von 2005 CHF 2'285, Primavera 2025 CHF 3'700, neu um CHF 5'700 bis 5'900; [motoscout24/autoscout24](https://www.autoscout24.ch/en/d/piaggio-vespa-125-primavera-tech-euro-5-11746381)); kein Beleg für einen Saison-Unterschied. Deckt sich mit der Motorrad-Regel aus der Top-10 (Platz 10); kein eigener Punkt. |
| Gebrauchte Treppenlifte | Gebraucht in Deutschland EUR 3'000 bis 8'000 für gerade Treppen ([aroundhome](https://www.aroundhome.de/treppenlift/gebraucht/), [pflege-helfer24](https://pflege-helfer24.de/barrierefrei-wohnen/treppenlift/gebrauchte-treppenlifte)), aber Ausbau und Einbau nur durch Fachfirmen, Sicherheits- und Haftungsfragen, Käufer sind oft in Not (Gefahr, Druck auszunützen). Verworfen. |
| Softeis-Maschinen (Carpigiani) aus Gastro-Schliessungen | Angebote EUR 1'600 bis 18'000 ([eBay.de](https://www.ebay.de/b/Carpigiani-Eis-Sahnemaschinen/25366/bn_59499468), [gebraucht-kaufen.de](https://gebraucht-kaufen.de/eis-maschine-carpigiani)), keine verkauften Preise; Kühlung, Hygiene, Saison und Starkstrom. Zurückgestellt; nur als Beifang bei Gastro-Konkursen (wie Rational und Schaerer). |

### Für die nächste Nacht offen

- **Dringend:** Entscheid der BEI und der OJK zu den Indonesien-Grenzen ab 2. Januar 2027 (soll vor dem 31. Dezember kommen).
- Euronext: Der amtliche Kalender nennt 24. und 31. Dezember 2026 als **Halbtage** ([Euronext](https://live.euronext.com/resources/trading-hours-holidays)); die Schlusszeit 14:05 MEZ steht nur bei [Financecalendar](https://www.financecalendar.com/event/euronext-christmas-eve-half-trading-day-2026-early-close/). Amtlich nachprüfen. Weiterhin offen: Singapur, Lissabon, Taipeh, Kuala Lumpur, Jakarta, Manila, Bangkok am 31. Dezember.
- Volltext von Stosik & Zaremba (2026): Länderliste, Anteil der Kauf-Seite, Kosten, Wochen- oder Monatsdaten (braucht `papers.ssrn.com` in den Netzwerk-Einstellungen).
- KOSPI 200: amtliche Regeln der Korea Exchange (Prüfzeitraum, Stichtag Juni 2027) und Halal-Prüfung der elf Aufnahmen vom Dezember 2026.
- Holzspalter: verkaufte Preise auf Ricardo und Tutti; Zoll-Lage für Maschinen nachprüfen.
- Weiterhin offen (siehe 23. Dezember): Yahoo `regularMarketTime` an geschlossenen Tagen, Casado u. a. mit neueren Daten, Nikkei-Aufnahmen 2026 halal, Gelehrten-Frage Squeeze-out, Sortimo/Bott auf Ricardo, Pausen-Zeiten amtlich, Korea-Quellensteuer, Hongkong-Preisschritte Phase 2, Tokio-Schritte ausserhalb TOPIX 500, Bursa-Tabelle, Taiwan über NT$ 1'000, Yahoo `calendarEvents` für `.KL`, `.SR`, `.JK`, Saxo-Standard bei Bezugsrechten, AAOIFI-Normen Nr. 21 und 42, ESTV-Liste „Begrenzungen 2026“, Gelehrten-Fragen (Musik, Ihtikar).

---

## Nacht vom 23. Dezember 2026 (zweiundzwanzigste Suche)

Rund 25 Suchen. Schwerpunkte: **Feiertage und verkürzte Handelstage an allen Börsen** (in keinem bisherigen Bericht als eigene Regel behandelt, und eine Lücke im App-Code, die schon **morgen, am 24. Dezember**, wirkt), **europäische Aktien an US-Feiertagen**, **Aufnahme in den Nikkei 225**, **Squeeze-out (Zwangsabfindung der Klein-Aktionäre) in Deutschland**, Kundenzufriedenheit als Signal, Nachprüfung Indonesien, Konkurrenz (eToro, Wahed, Zoya, Musaffa, Trade Republic, Alpaca, Pionex); ausserhalb der Börse: Fahrzeug-Einrichtungen für Handwerker-Busse (Sortimo, Bott), dänische Design-Stühle (Wegner), Aufsitzmäher:
- **Börse:** NYSE/ICE (Feiertage 2026 bis 2028), HKEX (Rundschreiben MO/DT/247/26), Deutsche Börse, Cboe Europe, ICE, Financecalendar, Herald Corp, Newsquawk, Fundsupermart, JPX, Russell Investments (Liquidität an Feiertagen), Accounting & Finance 2013 (Casado, Muga & Santamaría), International Journal of Finance & Economics 2018 (Batrinca, Hesse & Treleaven), Universität Kobe (Okada, Isagawa & Fujiwara), Pacific-Basin Finance Journal 2006, Nikkei Indexes, Gesetze im Internet (§ 327b AktG), Börsen-Zeitung, SpruchZ, Spruchverfahren-direkt, GSC Research, Marketing Science 2009, UCC Cork, Investortrust, Periskop, Bloomberg Technoz.
- **Konkurrenz:** eToro, Zoya, Wahed, Musaffa, Islamicly, Trade Republic, Alpaca, Pionex.
- **Ausserhalb der Börse:** eBay.de, gebraucht-kaufen.de, mobile.de, Bruun Rasmussen, Bukowskis, 1stDibs, Be Original Americas.

**Wichtig zu den Quellen:** Auch diese Nacht wurden keine Seiten im Volltext geöffnet. Gesperrt in dieser Umgebung war **www.newsquawk.com** (Feiertags-Kalender Dezember 2026 bis Januar 2027); die Seite müsste in den Netzwerk-Einstellungen der Sitzung erlaubt werden. Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei Preisen steht, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Umrechnung: Euro 0,94 Franken, Dänische Krone grob 0,125 Franken.

**App-Code:** Kein App-Code geändert. Nachgeprüft auf `claude/konkurrenz-analyse` (Stand von `claude/epic-hypatia-7apja5`):
- `js/welt.js`, `boerseOffenCode()` (Zeile 39): kennt nur Wochentage, Beginn und Schluss. **Kein Feiertag, kein Halbtag**, an keiner Börse.
- `js/depot.js`, `boerseOffen()` (Zeile 924) und `boerseMinutenBisSchluss()` (Zeile 932): New York immer 9:30 bis 16:00. Der Kommentar in Zeile 923 sagt selbst: „Feiertage sind nicht berücksichtigt.“
- `js/depot.js` Zeile 1039: Der einzige Schutz ist „Kurse älter als 2 Stunden“, und er gilt **nur für die USA** (`FINNHUB_STATUS`).
- `js/depot.js` Zeile 577: KI- und Autopilot-Käufe an anderen Börsen prüfen nur `boerseOffenFuer()`, also ebenfalls ohne Feiertage.

### Wichtigste Erkenntnis zuerst

**Erstens (dringend, betrifft morgen):** Am **Donnerstag, 24. Dezember 2026**, schliesst New York um **13:00 Uhr** statt um 16:00 Uhr ([NYSE/ICE](https://ir.theice.com/press/news-details/2025/NYSE-Group-Announces-2026-2027-and-2028-Holiday-and-Early-Closings-Calendar/default.aspx)). A&T glaubt, es seien noch drei Stunden. Die Regel „keine neuen Käufe in den letzten 30 Minuten“ (`depot.js` Zeile 1050) greift darum nicht, und von 13:00 bis etwa 15:00 Uhr kann das Übungs-Depot mit **eingefrorenen Kursen** handeln, weil der Alt-Kurs-Schutz erst nach 2 Stunden anspringt. Gleichzeitig sind die **SIX in Zürich und Xetra in Frankfurt ganz geschlossen**, London schliesst um 12:30 Uhr, Hongkong und Singapur haben nur einen Vormittag. A&T hält alle diese Börsen für normal offen und hat dort **gar keinen** Alt-Kurs-Schutz. Dasselbe am 31. Dezember.

**Zweitens:** Für die Zeit **nach** dem Bau des Kalenders gibt es einen kleinen, belegten Vorteil: An Tagen, an denen **New York geschlossen** ist, Europa aber offen, stiegen europäische Aktien im Schnitt deutlich stärker als sonst (0,32 % gegen 0,02 % pro Tag in der Studie), vor allem nach einem positiven Vortag in New York (Punkt 2, nur Labor).

**Drittens:** Indonesien hat weiter **nicht entschieden**. Am 16. Dezember bestritt die Börse Berichte, die gleichen Grenzen nach oben und unten würden am 2. Januar gelten; die Frage liegt noch bei der Aufsicht OJK ([Periskop](https://periskop.id/pasar-modal/20261216/bantah-ara-arb-simetris-berlaku-januari-2027-ini-penjelasan-bei), [Investortrust](https://investortrust.id/market/125812/indonesia-stock-exchange-holds-off-on-2027-stock-price-limits-pending-ojk-review)). Platz 2 bleibt beim schlechtesten Fall.

---

### 1. Börsen-Kalender: Feiertage und Halbtage an allen Börsen (Ergänzung zu Platz 3, dringend)

- **Was:** A&T bekommt einen Kalender pro Börse mit **geschlossenen Tagen** und **verkürzten Tagen** (Halbtage, späte Eröffnung). An einem geschlossenen Tag gilt die Börse als zu: keine Käufe, keine Verkäufe, keine Stop-Prüfung mit alten Kursen. An einem Halbtag gilt die kürzere Schlusszeit für alle Regeln, die mit „Minuten bis Schluss“ rechnen (keine Käufe in den letzten 30 Minuten, Kauf in der Schlussauktion, Abendprüfung). Dazu ein **Alt-Kurs-Schutz für alle Börsen**, nicht nur für die USA.
- **Die nächsten Tage (Ortszeit, aus Börsen- und Broker-Angaben, amtlich nachprüfen):**

| Tag | Börse (Endung) | Was gilt | Quelle |
| --- | --- | --- | --- |
| Do 24.12.2026 | New York (US) | Schluss 13:00 | [NYSE/ICE](https://ir.theice.com/press/news-details/2025/NYSE-Group-Announces-2026-2027-and-2028-Holiday-and-Early-Closings-Calendar/default.aspx) |
| Do 24.12.2026 | Zürich (`SW`), Frankfurt (`DE`) | ganz geschlossen | [Deutsche Börse](https://cashmarket.deutsche-boerse.com/cash-en/trading/trading-calendar-and-trading-hours), [ICE-Liste](https://www.ice.com/publicdocs/futures/Christmas_And_New_Year_2026.pdf), [Financecalendar](https://www.financecalendar.com/event/xetra-christmas-eve-2026/) |
| Do 24.12.2026 | London (`L`) | Schluss 12:30 | [Financecalendar](https://www.financecalendar.com/?p=2595), Newsquawk (laut Suchergebnis) |
| Do 24.12.2026 | Paris, Amsterdam, Brüssel, Lissabon (Euronext) | verkürzt, Schluss am frühen Nachmittag (Angaben uneins: 14:00 oder 14:05 MEZ) | [Financecalendar](https://www.financecalendar.com/event/euronext-christmas-eve-half-trading-day-2026-early-close/), Newsquawk (laut Suchergebnis) |
| Do 24.12.2026 | Hongkong (`HK`) | nur Vormittag, Schluss 12:00 | [HKEX MO/DT/247/26](https://www.hkex.com.hk/Services/Circulars-and-Notices/Participant-and-Members-Circulars/SEHK/2026/20261201_MO_DT_247_26?sc_lang=en) |
| Do 24.12.2026 | Singapur (`SI`) | Halbtag (Schlusszeit nachprüfen) | [Fundsupermart](https://secure.fundsupermart.com/fsm/funds/fund-holiday-calendar) |
| Fr 25.12.2026 | Europa, Amerika, Hongkong, Singapur, Seoul, Kuala Lumpur, Jakarta, Manila, Mumbai, Sydney | geschlossen; offen bleiben u. a. Tokio, Shanghai, Shenzhen, Taipeh und die Golf-Börsen (nachprüfen; Jakarta ist oft auch am 24. Dezember zu) | Börsen-Kalender |
| Mi 30.12.2026 | Seoul (`KS`, `KQ`) | letzter Handelstag 2026 | [Herald Corp](https://mbiz.heraldcorp.com/article/10972943), [Newsquawk](https://www.newsquawk.com/headlines/korea-exchange-says-south-koreas-final-equity-trading-day-in-2026-is-on-december-30th-and-equity-markets-will-reopen-onjanuary-4th-2027) |
| Do 31.12.2026 | Tokio (`T`) | geschlossen bis und mit 3. Januar | [JPX](https://www.jpx.co.jp/english/corporate/about-jpx/calendar/index.html) |
| Do 31.12.2026 | Zürich, Frankfurt, Mailand, Stockholm, Wien | geschlossen | [Cboe Europe](https://www.cboe.com/en/about/hours/european-equities/), [Financecalendar](https://www.financecalendar.com/?p=1652) |
| Do 31.12.2026 | London 12:30, Euronext verkürzt, Lissabon bis 12:55, Hongkong nur Vormittag, Singapur Halbtag | verkürzt | wie oben |
| Mo 4.1.2027 | Seoul | **Eröffnung erst 10:00** statt 9:00 | [Herald Corp](https://mbiz.heraldcorp.com/article/10972943) |
| 2027 | New York | geschlossen: Karfreitag 26. März, 5. Juli, 24. Dezember (Weihnachten); Schluss 13:00 am 26. November | [NYSE/ICE](https://ir.theice.com/press/news-details/2025/NYSE-Group-Announces-2026-2027-and-2028-Holiday-and-Early-Closings-Calendar/default.aspx) |

  Malaysia: Für Heiligabend und Silvester fand ich keinen Halbtag; geschlossen am 25. Dezember und 1. Januar ([The Star](https://www.thestar.com.my/business/business-news/2025/12/23/bursa-malaysia-to-close-for-christmas-and-new-year-holidays), Angaben für 2025, für 2026 nachprüfen). Taipeh: keine Angabe gefunden. Aus eigenem Wissen, nachprüfen: In Seoul beginnt der Handel auch am Tag der grossen Schul-Abschlussprüfung (Suneung, im November) eine Stunde später.
- **Warum halal:** nur ehrliche Preise und tiefe Kosten. Kein Hebel, nichts Neues gekauft.
- **Belege, dass diese Tage teuer sind:**
  - Am Freitag nach Thanksgiving (Halbtag) lag das US-Volumen bei etwa **45 %** eines normalen Tages, am Tag davor bei etwa 80 %; laut Russell steigen bei wenig Volumen die Spannen und die versteckten Kosten ([Russell Investments, November 2026](https://russellinvestments.com/content/ri/de/en-gb/insights/russell-research/2026/11/holiday-trading-effect.html), [Advisor Perspectives](https://www.advisorperspectives.com/commentaries/2026/11/14/holiday-trading-effect-timing-liquidity-investor-impact)). Russell nennt die Methode nicht; eine Studie mit gemessenen Spannen an Halbtagen fand ich nicht.
  - Europa: An Tagen, an denen mindestens eine andere grosse Börse Feiertag hat, war das Volumen im Schnitt **8,5 % tiefer** ([Batrinca, Hesse & Treleaven, IJFE 2018](https://econpapers.repec.org/RePEc:wly:ijfiec:v:23:y:2018:i:4:p:675-704)). Ähnlich in Brasilien ([UFMG 2022](https://revistas.face.ufmg.br/index.php/contabilidadevistaerevista/article/view/6517/3864)).
  - Ausserhalb der Hauptzeit sind Spannen drei- bis viermal so gross ([Berkeley, After Hours Costs](https://faculty.haas.berkeley.edu/hender/After_Hours_Costs.pdf)); das ist der gleiche Grund wie bei der Nachtsitzung (21. Dezember).
- **Gewinn und Risiko:** kein eigener Gewinn, aber drei Fehler weniger:
  1. **Ehrlichkeit des Übungs-Depots:** Ohne Kalender „kauft“ A&T am 24. Dezember in Zürich und Frankfurt zum Kurs vom 23. Dezember, obwohl es keinen Handel gibt. Am 28. Dezember springt der Kurs dann auf den echten Wert. Das ist Gewinn oder Verlust, den es nie gab, und verfälscht Labor und Bilanz.
  2. **Stops mit alten Kursen:** Ein Stop kann an einem geschlossenen Tag nicht ausgeführt werden. Das Übungs-Depot darf ihn darum auch nicht zum alten Kurs „ausführen“.
  3. **Kosten im Echthandel:** An Halbtagen und am Tag nach einem langen Wochenende nur noch Verkäufe, die nötig sind (Stop), keine neuen Käufe (eigene Regel, angelehnt an die Belege oben).
- **Automatisierung:** voll. Der Nutzer muss den Kalender einmal im Jahr bestätigen (oder A&T lädt ihn, siehe unten).
- **Bauplan für A&T:**
  - In `js/welt.js` eine Tabelle `BOERSEN_KALENDER = { "2026-12-24": { US: [570, 780], L: [480, 750], HK: [570, 720], SW: "zu", DE: "zu", PA: [540, 845] }, "2026-12-25": { US: "zu", ... }, "2026-12-31": { T: "zu", KS: "zu", SW: "zu", DE: "zu", MI: "zu", ST: "zu", VI: "zu", L: [480, 750], HK: [570, 720] }, "2027-01-04": { KS: [600, 930], KQ: [600, 930] } }` (Minuten nach Mitternacht, Ortszeit; Datum = Ortsdatum der Börse). Dieselbe Tabelle nimmt die Eid-, Mondneujahr- und Indonesien-Daten aus früheren Nächten auf (Platz 8), damit es nur **eine** Quelle gibt.
  - Neue Funktion `tagesZeit(code, jetzt)`: gibt `null` (zu) oder `[beginn, schluss]` zurück; Standard aus `BOERSEN_ZEIT`, Ausnahme aus `BOERSEN_KALENDER`. `boerseOffenCode()` nutzt sie. Danach greift die Mittagspausen-Regel vom 22. Dezember.
  - In `js/depot.js` `boerseOffen()` und `boerseMinutenBisSchluss()` auf `tagesZeit("US", jetzt)` umstellen. Dann greift die 30-Minuten-Regel (Zeile 1050) am 24. Dezember ab 12:30 Uhr New Yorker Zeit.
  - Neue Regel in `kaufCheckliste()`: an einem Halbtag und am **ersten Handelstag nach 3 oder mehr geschlossenen Tagen** keine neuen Käufe in der ersten Stunde (Stops bleiben aktiv).
  - Alt-Kurs-Schutz für alle Börsen (gleiche Funktion wie beim Mittagspausen-Plan vom 22. Dezember): Ist `regularMarketTime` eines Kurses älter als 30 Minuten, obwohl die Börse laut Kalender offen ist, kein Kauf und kein Stop-Verkauf im Übungs-Depot, sondern Protokoll „Kurs alt, Börse vielleicht geschlossen“. Das fängt fehlende Feiertage ab.
  - Pflege: Die Tabelle einmal im Dezember für das nächste Jahr ergänzen. Nasdaq, NYSE und HKEX veröffentlichen ihre Listen ein Jahr im Voraus. Ein Test in `tests/`: `boerseOffenCode("SW", 24.12.2026 10:00 Zürich)` muss `false` geben, `boerseMinutenBisSchluss(24.12.2026 12:40 New York)` muss 20 geben.

### 2. Europäische Halal-Aktien an Tagen, an denen New York geschlossen ist (nur Labor)

- **Was:** An einem US-Feiertag ist Europa offen, aber die grossen US-Anleger fehlen. Eine Studie fand an diesen Tagen eine deutlich höhere Rendite europäischer Aktienindizes: im Schnitt **0,32 % gegen 0,02 %** an normalen Tagen, mit **weniger** Schwankung. Am stärksten war es, wenn New York am Vortag **im Plus** geschlossen hatte ([Casado, Muga & Santamaría, Accounting & Finance 2013](https://ideas.repec.org/a/bla/acctfi/v53y2013i1p111-136.html), [Arbeitspapier](https://www.efmaefm.org/0efmameetings/EFMA%20ANNUAL%20MEETINGS/2011-Braga/papers/0465.pdf), [CFA-Zusammenfassung](https://rpc.cfainstitute.org/research/cfa-digest/2013/11/the-effect-of-us-holidays-on-the-european-markets-when-the-cats-away-digest-summary)). Laut den Autoren lässt sich der Effekt nicht mit Wochentag, Januar oder Vor-Feiertag erklären.
- **Für A&T:** Am Abend vor einem US-Feiertag (wenn New York im Plus schloss) kauft das Labor einen Korb liquider europäischer Halal-Aktien (`.SW`, `.DE`, `.PA`, `.AS`, `.L`) mit Limit in der Schlussauktion und verkauft ihn am Schluss des Feiertags. 2027 sind das etwa 7 Tage: 18. Januar, 15. Februar, 31. Mai, 18. Juni (Juneteenth), 5. Juli, 6. September, 25. November (nachprüfen; Karfreitag zählt nicht, weil Europa dann auch zu ist).
- **Warum halal:** Kauf echter Aktien der Halal-Liste mit eigenem Geld; die Autoren nennen Index-Futures, A&T nutzt nur Aktien oder Halal-ETFs.
- **Ehrlich:** Die Daten sind über 15 Jahre alt, eine neuere Nachprüfung der **Rendite** fand ich nicht (die Studie von 2018 misst nur das Volumen). Nach McLean & Pontiff ist mit mindestens einem Drittel weniger zu rechnen. Zwei Kauf- und Verkaufskosten pro Tag fressen bei 0,3 % viel davon; mit Gebühren von 0,5 % pro Auftrag (Standard in A&T) bleibt **nichts**. Nur mit sehr günstigem Broker (IBKR, Platz 3) überhaupt denkbar.
- **Gewinn und Risiko:** klein; im besten Fall grob 0,1 bis 0,2 % nach Kosten auf das eingesetzte Geld pro Feiertag, etwa 1 % pro Jahr auf einen kleinen Topf. Risiko: Nachrichten am Feiertag; Stimmung kann am Folgetag drehen.
- **Automatisierung:** voll (braucht Punkt 1).
- **Bauplan für A&T:** in `js/labor.js` eine Papier-Gruppe `"usFeiertagEuropa"`: am Vortag 30 Minuten vor Schluss der jeweiligen Europa-Börse prüfen, ob `BOERSEN_KALENDER[morgen].US === "zu"` und SPUS heute im Plus ist; dann Papier-Kauf der 10 liquidesten europäischen Halal-Aktien zum Schlusskurs, Papier-Verkauf am Feiertag zum Schlusskurs, mit den echten Gebühren aus den Einstellungen. Nach zwei Jahren (etwa 14 Fälle) entscheiden. Ohne Gewinn nach Kosten: verwerfen.

### 3. Aufnahme in den Nikkei 225: nach der Ankündigung kaufen, vor dem Stichtag verkaufen (nur Labor, wenige Fälle)

- **Was:** Der Nikkei 225 wird zweimal im Jahr überprüft (Stichtag 1. Geschäftstag im April und Oktober; Ankündigung meist Anfang März und Anfang September), mit höchstens 3 Wechseln pro Mal ([Nikkei Indexes](https://indexes.nikkei.co.jp/nkave/archives/news/20260305J_1.pdf)). Indexfonds und Händler müssen die neuen Aktien kaufen. Die Studie: Neue Aktien steigen am Tag der Ankündigung und **weiter bis zum Tag vor dem Stichtag**, fallen am Stichtag und geben den Anstieg danach **ganz zurück** ([Okada, Isagawa & Fujiwara, Universität Kobe / Pacific-Basin Finance Journal 2006](https://ideas.repec.org/a/eee/pacfin/v14y2006i4p395-409.html), 69 Aufnahmen 1991 bis 2002; Rückgang nach dem Stichtag auch bei [Tu 2012](https://ideas.repec.org/a/ibf/ijbfre/v6y2012i4p59-71.html); kleine Firmen reagieren stärker). Bei der Grossumstellung im April 2000 stiegen neue Aktien in 5 Tagen um 19 % ([Emerald 2003](https://emerald.com/insight/content/doi/10.1016/S1569-3767(03)04010-X)).
- **Abgrenzung:** Der Bericht vom 9. Dezember behandelt **Streichungen** (Kauf danach). Das hier ist die Gegenseite: **Aufnahmen**, Kauf **nach** der Ankündigung, Verkauf **vor** dem Stichtag.
- **Warum halal:** Kauf echter Aktien; kein Leerverkauf (die Rückgabe nach dem Stichtag wird nur durch frühes Verkaufen vermieden, nicht durch Wetten auf den Fall).
- **Ehrlich:** Heute raten viele Händler die Aufnahmen **vorher** (japanische Broker schreiben Vorhersage-Artikel), darum ist ein Teil des Anstiegs schon vor der Ankündigung im Kurs. Die Daten sind alt. Und: Viele neue Nikkei-Aktien bestehen den Halal-Filter nicht (z. B. Händler mit Alkohol im Sortiment, Firmen mit hohen Schulden). Pro Jahr bleibt vielleicht **ein** Fall.
- **Gewinn und Risiko:** pro Fall vielleicht einige Prozent in 3 bis 4 Wochen, aber zu wenige Fälle und unsicher. Risiko: Der Anstieg kam schon vorher; Markt fällt in dieser Zeit.
- **Automatisierung:** voll, sobald die Ankündigung als Nachricht erkannt wird.
- **Bauplan für A&T:** `js/neuigkeiten.js`: Schlagzeilen mit „Nikkei 225“ und „replace“/„銘柄入れ替え“ Anfang März und Anfang September erkennen; Kandidaten mit der Halal-Liste und `BOYKOTT` abgleichen. `js/labor.js`, Papier-Gruppe `"nikkeiAufnahme"`: Kauf am Tag nach der Ankündigung (Schlussauktion, Limit), Verkauf **zwei** Börsentage vor dem Stichtag. Erste Gelegenheit: Ankündigung für April 2027, voraussichtlich Anfang März 2027.

### 4. Squeeze-out in Deutschland: Rest-Aktien bis zur Barabfindung halten, Zins-Anteil spenden (nur Labor, Ergänzung zum Bargeld-Parkplatz vom 11. Dezember)

- **Was:** Wer 90 oder 95 % einer deutschen Aktiengesellschaft hält, darf die restlichen Aktionäre gegen eine **Barabfindung** hinausdrängen (Squeeze-out). Der Preis steht vor der Hauptversammlung fest. Danach können Aktionäre in einem **Spruchverfahren** (Gerichtsverfahren über die Höhe der Abfindung) eine Nachzahlung erstreiten, die **alle** ehemaligen Aktionäre bekommen, auch die, die nicht klagen. Beispiele aus diesen Wochen: Hamburger Hafen und Logistik, Abfindung EUR 21.16, eingetragen am 25. November 2026; 4SC, EUR 2.50, eingetragen am 14. Dezember 2026; LS Invest, geplante EUR 11.68, Hauptversammlung 18. Dezember 2026 ([SpruchZ](https://spruchverfahren.blogspot.com/2026/12/bekanntmachung-zum-squeeze-out-bei-der.html), [Spruchverfahren-direkt](https://www.spruchverfahren-direkt.de/?p=5629)).
- **Belege zur Nachzahlung:**
  - Über 400 Verfahren 2002 bis 2013: in fast **70 %** eine Nachbesserung, zusammen rund EUR 600 Millionen; Dauer in zwei Instanzen im Schnitt **4 Jahre und 7 Monate** ([Weimann 2015, über GSC Research](http://www.gsc-research.de/blog/post/2015/03/12/neues-buch-empirische-untersuchung-zu-spruchverfahren/index.html)).
  - Eine neuere Auswertung (Solventis 2022, laut Suchergebnis) nennt im Schnitt nur **13,5 %** Nachbesserung, Fälle ohne Nachzahlung eingerechnet; eine ältere Untersuchung der Deutschen Bank 76 % (nur abgeschlossene Fälle, mit Ausreissern) ([Börsen-Zeitung](https://www.boersen-zeitung.de/sonderbeilagen/schwierige-abwehr-von-squeeze-out-spekulationen)). Die Zahlen hängen stark von der Auswahl ab.
- **Halal: Achtung, Zins-Anteil.** Die Barabfindung wird ab der Bekanntmachung der Eintragung mit **5 Prozentpunkten über dem Basiszinssatz** verzinst (§ 327b Absatz 2 Aktiengesetz, [Gesetze im Internet](https://www.gesetze-im-internet.de/aktg/__327b.html)); auch Nachzahlungen aus dem Spruchverfahren enthalten meist Zinsen (nicht nachgeprüft). Das ist **Zins (Riba)**. Der Kauf der Aktie selbst und der Verkauf zum Abfindungspreis sind ein normaler Kauf und Verkauf. Der Zins-Anteil muss aber **getrennt ausgewiesen und gespendet** werden (Reinigung, wie bei unerlaubten Einnahmen). Den Gelehrten fragen, ob ein Kauf **in Erwartung** der Zinsen überhaupt erlaubt ist. Ohne diese Antwort: nur Labor.
- **Gewinn und Risiko:** **Kurzfristig fast nichts:** Nach der Ankündigung handelt die Aktie meist **auf oder über** der Abfindung, weil Spekulanten auf die Nachzahlung hoffen. Der eigentliche Gewinn kommt im Schnitt erst nach **4 bis 5 Jahren** und ist unsicher. Für das Ziel „viel Gewinn in kurzer Zeit“ ungeeignet; höchstens als Bargeld-Parkplatz, wenn die Aktie **unter** der Abfindung zu haben ist. Risiko: lange Bindung, Ausgang offen, Zins-Frage.
- **Automatisierung:** Erkennen voll (Meldungen „Squeeze-out“, „Übertragungsverlangen“, „Barabfindung“); Abwicklung beim Broker automatisch (die Aktien werden ausgebucht, Geld kommt). Nachzahlungen Jahre später kommen ebenfalls automatisch, wenn das Depot noch besteht.
- **Bauplan für A&T:** in der geplanten Funktion `uebernahmeRechner()` (Bericht vom 11. Dezember) einen Typ `"squeezeOut"` mit Feldern `abfindung`, `eintragungsDatum`, `zinsAnteilSpenden: true`. Kauf nur, wenn Kurs mindestens 1 % **unter** der Abfindung liegt und die Eintragung höchstens 3 Monate entfernt ist. In `js/export.js` den Zins-Anteil (Abfindungszinsen) in der Jahres-Übersicht als „zu spenden“ ausweisen. Schweiz: Kraftloserklärung nach Finanzmarktinfrastrukturgesetz zum Angebotspreis, ohne Spruchverfahren (eigenes Wissen, nachprüfen); dort gibt es keine Nachzahlung zu erwarten.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Kundenzufriedenheit (ACSI-Index) als Kauf-Signal:** Die erste Studie fand hohe Renditen bei Firmen mit zufriedenen Kunden ([Fornell u. a. 2006, Diskussion in Marketing Science 2009](https://pubsonline.informs.org/doi/10.1287/mksc.1090.0495)). Nachprüfungen fanden einen Vorteil nur bei Computer- und Internet-Firmen ([Jacobson & Mizik 2009](https://econpapers.repec.org/RePEc:inm:ormksc:v:28:y:2009:i:5:p:810-819)) oder **keinen nach Risiko** ([O'Sullivan, Hutchinson & O'Connell 2009](https://ideas.repec.org/a/eee/ijrema/v26y2009i2p154-161.html)). Neuere Messungen fand ich nicht. Ausserdem nur US-Firmen, nur einmal im Jahr. Verworfen.
- **Squeeze-out als Kurzfrist-Handel:** siehe Punkt 4; nur als Parkplatz unter der Abfindung, nicht als Gewinn-Strategie.

### Konkurrenz: was neu ist

- **Nichts Grosses seit gestern.** Keine Dezember-Neuheiten bei Wahed, Musaffa, Islamicly, Trade Republic, Alpaca oder Pionex gefunden. Zoya bewirbt einen Zakat-Rechner, der die Bestände aus verbundenen Broker-Konten liest (Datum der Ankündigung unklar, [Zoya-Blog](https://blog.zoya.finance/a-new-way-to-calculate-and-give-zakat-on-zoya)). Das ist kein Gewinn-Werkzeug, aber eine Idee für A&T: Zakat aus dem Übungs-/Echt-Depot rechnen (gehört nicht in diese Gewinn-Suche).
- **eToro „Agent Portfolios“** (schon im September-Bericht erwähnt): laut Hilfe-Seite weiter Beta, Mindestbetrag USD 200, Aufträge nur in US-Dollar, der KI-Agent kann nur im Unterkonto handeln und kein Geld abziehen ([eToro-Hilfe](https://www.etoro.com/help/investing-and-trading/what-is-the-agent-portfolio-on-etoro/)). Für A&T gilt weiter: eToro bietet viele Produkte mit Hebel (CFD); ein Unterkonto, das nur echte Aktien ohne Hebel kauft, müsste eToro schriftlich bestätigen.
- **US-Handel fast rund um die Uhr:** Nasdaq und NYSE Arca handeln seit dem 6. Dezember 2026 an 23 Stunden pro Tag, Pause 20:00 bis 21:00 Uhr New Yorker Zeit; die Haupt-NYSE bleibt bei ihren Zeiten ([Morgan Lewis](https://www.morganlewis.com/pubs/2026/12/nyse-arca-and-nasdaq-to-launch-23-hour-trading-sessions), [Jones Day](https://www.jonesday.com/en/insights/2026/09/nyse-and-nasdaq-move-to-23hour-trading-day-overnight-session-is-an-evolution-but-not-yet-a-revolution)). Hongkong prüft als Antwort einen Handelstag von 15,5 Stunden und das Ende der Mittagspause ([SCMP](https://scmp.com/business/markets/article/3376740/hkex-weighs-15-1/2-hour-trading-day-amid-turf-war-over-nasdaqs-nearly-round-clock-plan), [Finance Magnates](https://www.financemagnates.com/institutional-forex/exchanges/hkex-may-scrap-lunch-break-and-open-stock-trading-earlier/)). Für A&T: Die Mittagspausen-Tabelle (22. Dezember) und der Kalender (Punkt 1) müssen pflegbar sein, weil sich Zeiten jetzt öfter ändern. Die Regel „nur reguläre Sitzung“ (21. Dezember) bleibt.

---

### Ausserhalb der Börse

#### 5. Fahrzeug-Einrichtungen für Handwerker-Busse (Sortimo, Bott) aus Leasing-Rückgaben und Geschäfts-Aufgaben (schwach belegt)

- **Was:** Elektriker, Sanitär- und Servicefirmen bauen in ihre Lieferwagen Regal-Systeme ein (Sortimo, Bott, Würth). Wird der Bus zurückgegeben oder verkauft, wird die Einrichtung oft ausgebaut und billig abgegeben. Andere Handwerker kaufen sie gern gebraucht, weil neu mehrere Tausend Franken fällig sind (Neupreis ganzer Systeme fand ich nicht). Die Einrichtung passt nur in bestimmte Fahrzeuge (z. B. VW Crafter, Mercedes Sprinter, Ford Transit, Renault Trafic): Das Modell und die Masse sind darum der wichtigste Teil der Anzeige.
- **Warum halal:** echte, nützliche Ware, ehrlich beschrieben (Fahrzeugtyp, Radstand, fehlende Teile). Weniger Diebstahl-Gefahr als bei Werkzeug (gross, fest verschraubt), trotzdem nur mit Herkunft (Firma, Fahrzeug-Ausweis-Kopie oder Rechnung) kaufen.
- **Belege (nur Angebote, keine verkauften Preise):** eBay.de: ganze Sortimo-Systeme von Händlern EUR 795 bis 1'584 plus Versand, privat bis EUR 2'100; Bott-Systeme von Händlern EUR 960 bis 1'990, privat ab EUR 450; ein Händler bietet ein Sprinter-System für EUR 770 und ein grosses „Globelyst“-System für EUR 2'310 ([eBay.de Sortimo](https://ebay.de/b/Sortimo-Fahrzeugeinrichtung/42611/bn_55207282), [eBay.de Bott](https://www.ebay.de/b/Bott-Fahrzeugeinrichtung/42611/bn_55201591), [FES-Laden](https://www.ebay.de/str/fes)); für den VW Caddy 13 Angebote EUR 50 bis 1'056, im Schnitt EUR 485 ([gebraucht-kaufen.de](https://gebraucht-kaufen.de/fahrzeugeinrichtung-caddy)). Dass Händler davon leben, zeigt eine Nachfrage, aber auch Konkurrenz.
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 200 bis 600 pro System**, wenn es für unter CHF 400 aus einer Leasing-Rückgabe oder Betriebs-Auflösung zu haben ist. Risiko: sperrig (Abholung mit Bus, Lagerplatz), passt nur in wenige Fahrzeuge, Käufer wollen oft einbauen lassen; fehlende Kleinteile; Versand teuer, darum fast nur Abholung in der Region.
- **Automatisierung:** gespeicherte Suchen auf Ricardo, Tutti, eBay-Kleinanzeigen und bei Konkurs-Auktionen („Sortimo“, „Bott vario“, „Fahrzeugeinrichtung“, „Werkstatteinrichtung Bus“); Preis-Prüfung gegen eBay.de-Angebote (verkaufte Preise noch sammeln); Abholung, Fotos und Ausbau Handarbeit.
- **Bauplan für A&T:** `js/occasion.js` (geplant), `EINKAUF_LIMITEN` ergänzen: `{ kategorie: "Fahrzeug-Einrichtung", modell: "Sortimo/Bott komplett, Sprinter/Crafter langer Radstand", maxEinkaufCHF: 400, verkauftCHF: null, pflicht: ["Herkunft belegt", "Fahrzeugtyp und Radstand"], status: "Preise sammeln" }`.

#### Geprüft und verworfen oder zurückgestellt (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Dänische Design-Stühle (Wegner CH24 „Wishbone“) aus Nachlässen | Verkaufte Preise: 5 Stühle mit Gebrauchsspuren DKK 10'000 (Juni 2024), ein Stuhl im Zwangsverkauf DKK 10'500 (Mai 2024) ([Bruun Rasmussen](https://bruun-rasmussen.dk/m/lots/921054B4B9F4)); Sätze von 8 bis 10 Stühlen mit Schätzung EUR 4'000 bis 6'000 ([Bukowskis](https://www.bukowskis.com/en/lots/1697393-hans-j-wegner-eight-ch-24-chairs-carl-hansen-son-denmark-21th-century)). Viele Kopien; echte erkennt man am einteiligen Rückenbogen, am sauberen Geflecht und an Stempel oder Plakette ([Be Original](https://beoriginalamericas.com/blog/how-to-identify-an-original-carl-hansen-and-son), [1stDibs](https://www.1stdibs.com/answers/how-to-identify-an-original-wishbone-chair)). Gebraucht nahe am Neupreis, also kleine Marge, dazu Fälschungs-Risiko. Zurückgestellt; nur mit Stempel und klar tiefem Einkauf. |
| Aufsitzmäher und Rasentraktoren (Husqvarna, Stihl) im Winter kaufen | Nur Angebote gefunden (gebraucht gewerblich EUR 1'698, privat EUR 2'200, neu ab EUR 3'169, [eBay.de](https://www.ebay.de/b/Marke-Husqvarna-Produktart-Aufsitzmaher/260921/bn_57320954)); kein Beleg für einen Saison-Unterschied. Schwer, Transport teuer, Motor-Risiko. Mähroboter nach Saison (frühere Nacht) ist einfacher. Verworfen. |

### Für die nächste Nacht offen

- **Dringend:** Entscheid der BEI und der OJK zu den Indonesien-Grenzen ab 2. Januar 2027.
- Amtliche Schlusszeiten an Halbtagen: Euronext (14:00 oder 14:05 MEZ), Singapur, Lissabon; ob Taipeh, Kuala Lumpur, Jakarta, Manila und Bangkok am 31. Dezember verkürzt handeln; amtliche Feiertags-Listen 2027 aller Börsen in `BOERSEN_ZEIT` für den Kalender.
- Ob Yahoo an einem geschlossenen Tag `regularMarketTime` vom letzten Handelstag liefert (dann reicht der Alt-Kurs-Schutz als zweite Sicherung).
- Neuere Nachprüfung von Casado u. a. (2013) mit Daten nach 2010; Halal-Prüfung der Nikkei-Aufnahmen vom April und Oktober 2026 (wie viele hätten den Filter bestanden?).
- Gelehrten-Frage: Kauf einer Aktie im Squeeze-out, wenn ein Teil des Erlöses gesetzliche Zinsen sind.
- Verkaufte Preise für Sortimo- und Bott-Systeme auf Ricardo.
- Weiterhin offen (siehe 22. Dezember): Pausen-Zeiten amtlich, Korea-Quellensteuer, Pacojet und Fluke, Länder-Tabelle Barber u. a., Volltext Bremer u. a., Hongkong-Preisschritte Phase 2, Tokio-Schritte ausserhalb TOPIX 500, Bursa-Tabelle, Taiwan über NT$ 1'000, Yahoo `calendarEvents` für `.KL`, `.SR`, `.JK`, Saxo-Standard bei Bezugsrechten, AAOIFI-Normen Nr. 21 und 42, ESTV-Liste „Begrenzungen 2026“, Gelehrten-Fragen (Musik, Ihtikar).

---

## Nacht vom 22. Dezember 2026 (einundzwanzigste Suche)

Rund 30 Suchen. Schwerpunkte: **Mittagspausen der Börsen in Asien** (in keinem bisherigen Bericht behandelt, und eine Lücke im App-Code), **Korea: Dividenden-Stichtag nicht mehr automatisch Ende Dezember**, **Japan: Verkäufe der ETFs im Juli für ihre Ausschüttungen**, **Tokio: Erholung nach grossen Kursverlusten**, Nachprüfung Indonesien, Prämie rund um Quartalszahlen in Japan, Januar-Käufe über das japanische Steuer-Sparkonto NISA, Konkurrenz (Robinhood, eToro, Composer, 3Commas, Wahed, Musaffa); ausserhalb der Börse: Messgeräte für Handwerker (Fluke, Testo), Pacojet aus Gastro-Schliessungen, Technogym, Swatch, Fundvelo-Versteigerungen:
- **Börse:** Economics Letters (Hongkong 1992), Federal Reserve New York (Liberty Street Economics), arXiv (Japan), Economic Modelling 2019 (China), Finance Research Letters 2019, BCA Sekuritas, Metro TV, SET, Bangkok Post, Mondo Visione, Kaohoon, BDO Securities, EFG Hermes, HKEX, CMC Markets, Herald Corp, Sedaily, Asia Economy, Korea Times, FSC Korea, PwC Korea, Nomura, Matsui, Rakuten Securities, Bloomberg, JFQA 1997 (Tokio), CNBC Indonesia, Kontan, Bisnis, Emitennews, Morningstar, Diamond.
- **Konkurrenz:** Robinhood, eToro, Composer, 3Commas, Wahed, Musaffa (App-Stores).
- **Ausserhalb der Börse:** eBay.de, eBay.com, refurbed, gebraucht-kaufen.de, Metos, Banholzer, Farnell, Testo, Teledyne FLIR, CAAT, AFSC, Kanton Basel-Landschaft, Sotheby's, 1stDibs.

**Wichtig zu den Quellen:** Auch diese Nacht wurden keine Seiten im Volltext geöffnet. Gesperrt in dieser Umgebung waren **en-coller.tau.ac.il** (Volltext von Barber u. a. 2013) und **www.cambridge.org** (Volltext der Tokio-Studie); sie müssten in den Netzwerk-Einstellungen der Sitzung erlaubt werden. Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei Preisen steht, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Umrechnung: Euro 0,94 Franken, Dollar 0,80 Franken.

**App-Code:** Kein App-Code geändert. Nachgeprüft auf `claude/konkurrenz-analyse` (Stand von `claude/epic-hypatia-7apja5`): In `js/welt.js` steht in `BOERSEN_ZEIT` pro Börse nur **ein** Beginn und **ein** Schluss. `boerseOffenCode()` (Zeile 39) meldet darum z. B. Tokio von 9:00 bis 15:30 durchgehend als offen, auch in der Mittagspause. Die Tokio-Schlusszeit 15:30 (seit November 2024) ist richtig eingetragen.

### Wichtigste Erkenntnis zuerst

**Erstens:** Acht Börsen, an denen A&T handelt, machen über Mittag **eine bis zweieinhalb Stunden Pause** (Tokio, Hongkong, Shanghai, Shenzhen, Kuala Lumpur, Jakarta, Bangkok, Manila). A&T weiss das nicht. Das Übungs-Depot kann darum in der Pause zu einem **alten Kurs vom Vormittag** „kaufen“, den es in Wirklichkeit nicht gibt. Im Echthandel würde ein solcher Auftrag bis zur Wiedereröffnung warten und dann in der unruhigsten Viertelstunde des Nachmittags ausgeführt. Das ist ein reiner Kosten- und Ehrlichkeits-Fehler, leicht zu beheben (Punkt 1).

**Zweitens:** In **Korea** zahlen viele Firmen die Dividende nicht mehr an alle, die Ende Dezember Aktien halten. Seit der Reform legt der Verwaltungsrat den Stichtag **nach** dem Dividenden-Beschluss fest, meist im Frühling. 2025 hatten **50,6 %** der dividendenzahlenden Firmen am Hauptmarkt umgestellt. Die Regeln „Dividenden-Monat“ (4. Dezember) und „Steuer-Bremse am Ex-Tag“ (17. Dezember) dürfen für `.KS` und `.KQ` darum nicht mit „Ende Dezember“ rechnen (Punkt 2).

**Drittens:** Indonesien hat weiter **nicht entschieden** (Stand der Suche: Entscheid „vor dem 31. Dezember“ versprochen, im Gespräch sind auch gleiche Grenzen von 20 bis 35 % je nach Preisstufe). Platz 2 bleibt beim schlechtesten Fall 35 %.

---

### 1. Mittagspausen in Asien: in der Pause nicht handeln, nicht mit dem Vormittagskurs rechnen (Ergänzung zu Platz 3)

- **Was:** A&T bekommt pro Börse eine Liste der Handels-**Abschnitte** statt nur Beginn und Schluss. In der Pause gilt die Börse als geschlossen: keine Käufe, keine Verkäufe, keine Stop-Prüfung. Zusätzlich gilt in den ersten **15 Minuten nach der Wiedereröffnung** dieselbe Regel wie für die erste halbe Stunde am Morgen (Platz 3): keine neuen Käufe, nur Limit-Aufträge.
- **Die Pausen (Ortszeit, aus Broker- und Börsen-Angaben, amtlich nachprüfen):**

| Börse (Endung) | Vormittag | Pause | Nachmittag | heute in `BOERSEN_ZEIT` |
| --- | --- | --- | --- | --- |
| Tokio (`T`) | 9:00–11:30 | 11:30–12:30 | 12:30–15:30 | 9:00–15:30 durchgehend |
| Hongkong (`HK`) | 9:30–12:00 | 12:00–13:00 | 13:00–16:00 | 9:30–16:00 durchgehend |
| Shanghai, Shenzhen (`SS`, `SZ`) | 9:30–11:30 | 11:30–13:00 | 13:00–15:00 | 9:30–15:00 durchgehend |
| Kuala Lumpur (`KL`) | 9:00–12:30 | 12:30–14:30 | 14:30–16:45 (dann Schlussauktion) | 9:00–17:00 durchgehend |
| Jakarta (`JK`), Montag bis Donnerstag | 9:00–12:00 | 12:00–13:30 | 13:30–15:50 | 9:00–16:00 durchgehend |
| Jakarta (`JK`), Freitag | 9:00–11:30 | 11:30–14:00 | 14:00–15:50 | wie oben |
| Bangkok (`BK`) | 10:00–12:30 | 12:30–14:00 | 14:00–16:30 | 10:00–16:30 durchgehend |
| Manila (`PS`) | 9:30–12:00 | 12:00–13:00 | 13:00–14:45 (dann Schlussphase bis 15:00) | 9:30–15:00 durchgehend |

  Ohne Mittagspause (laut Quellen): Seoul, Taipeh, Singapur, Mumbai, Riad und die Golf-Börsen.
  Quellen: Jakarta ([Metro TV](https://www.metrotvnews.com/read/b7WCmZ00-wajib-tahu-simak-jam-operasional-perdagangan-saham-di-bei), [BCA Sekuritas](https://bcasekuritas.co.id/en/help/faq/exchange-trading-hours); im Ramadan längere Pause, laut [EBC](https://www.ebc.com/forex/indonesia-trading-hours-and-national-holidays-for-2026)); Bangkok, Nachmittag seit März 2024 ab 14:00 ([SET](https://www.set.or.th/en/market/information/trading-procedure/trading-hours), [Mondo Visione](https://mondovisione.com/news/set-and-mai-to-extend-trading-hours-effective-from-march-25-202434)); Manila ([BDO Securities](https://www.bdo.com.ph/bdo-securities/education/trading-hours), [EFG Hermes](https://tg.efghermes.com/Market/GetById/2699)); Kuala Lumpur ([Futu-Hilfe](https://support.futunn.com/en/topic753), [tradinghours.com](https://www.tradinghours.com/exchanges/myx/trading-hours)); Hongkong ([HKEX](https://www.hkex.com.hk/services/trading/derivatives/overview/trading-mechanism/pre-market-opening-period?sc_lang=en)); Tokio und Shanghai ([CMC Markets](https://www.cmcmarkets.com/en/trading-guides/stock-market-trading-hours)); Tokio hält an der Pause fest ([Herald Corp](https://mbiz.heraldcorp.com/article/10966121)). Jakarta prüft eine Verlängerung um bis zu 30 Minuten ([RCTI+](https://www.rctiplus.com/news/detail/idxchannel/5475764/bei-berencana-tambah-jam-perdagangan-saham-hingga-30-menit)), darum zweimal im Jahr nachprüfen.
- **Warum halal:** Es geht nur um ehrliche Preise und tiefe Kosten. Kein Hebel, nichts Neues gekauft.
- **Belege, dass die Zeit nach der Pause teuer ist:**
  - Tokio: Die Schwankung ist am Morgen hoch, sinkt bis zur Pause und steigt nach der Wiedereröffnung **wieder an** (zweites „U“ am Nachmittag; in Japan insgesamt ein „W“) ([Federal Reserve New York](https://libertystreeteconomics.newyorkfed.org/2014/04/lunch-anyone-volatility-on-the-tokyo-stock-exchange-around-the-lunch-break-on-may-23-2013-and-stock-marke), [Universität Osaka](https://w3iser.iser.osaka-u.ac.jp/coe/dp/pdf/no.10_dp.pdf)). In der Pause selbst ändert sich der Kurs kaum ([arXiv](https://arxiv.org/pdf/1304.6006)).
  - Hongkong: In der Pause ist die Kursänderung deutlich kleiner als am Vormittag und am Nachmittag ([Ho, Cheung, Draper & Pope, Economics Letters 1992](https://ideas.repec.org/a/eee/ecolet/v39y1992i1p85-90.html)).
  - China: Die Rendite des Vormittags sagt die des Nachmittags voraus, was die Autoren mit der 90-Minuten-Pause erklären ([Zhang, Ma & Zhu, Economic Modelling 2019](https://econpapers.repec.org/RePEc:eee:ecmode:v:76:y:2019:i:c:p:319-329)). Das betrifft den **Gesamtmarkt** und ist für A&T kein Kauf-Signal pro Aktie (der Schwung im Tagesverlauf ist laut früheren Nächten bei Einzelaktien schwach).
  - Allgemein: Über Mittag werden die Auftragsbücher dünn und die Spannen breit ([Instinet-Notiz 2011](https://mondovisione.com/_assets/files/Instinet-GTR_Asia-Pacific-Market-Hours-Changes_3-22-11.pdf)). Eine Messung der Spannen genau nach der Wiedereröffnung fand ich nicht.
- **Gewinn und Risiko:** kein eigener Gewinn, aber zwei Fehler weniger:
  1. **Ehrlichkeit des Übungs-Depots:** Heute kann ein Labor- oder Autopilot-Kauf um 12:00 Uhr in Tokio zum Kurs von 11:30 Uhr gebucht werden. Bewegt sich der Markt in der Pause (z. B. wegen Nachrichten aus China), ist das ein Gewinn oder Verlust, den es nie gab. Das verfälscht alle Labor-Vergleiche für Asien.
  2. **Kosten im Echthandel:** eigene grobe Schätzung 0,1 bis 0,3 % pro Auftrag, wenn er unglücklich in die Wiedereröffnung fällt (wie bei der ersten halben Stunde am Morgen, Bericht vom 6. Dezember).
- **Automatisierung:** voll. Braucht vom Nutzer nichts.
- **Bauplan für A&T:**
  - In `js/welt.js` neben `BOERSEN_ZEIT` eine Tabelle `MITTAGSPAUSE = { T: [690, 750], HK: [720, 780], SS: [690, 780], SZ: [690, 780], KL: [750, 870], BK: [750, 840], PS: [720, 780], JK: { "1234": [720, 810], "5": [690, 840] } }` (Minuten nach Mitternacht, Ortszeit).
  - `boerseOffenCode(code, jetzt)`: nach der heutigen Prüfung zusätzlich `if (inPause(code, o)) return false;`.
  - Neue kleine Funktion `minutenSeitWiedereroeffnung(code, jetzt)`; in `js/strategie.js`, `kaufCheckliste()`, die bestehende Sperre „erste halbe Stunde“ auf „erste 15 Minuten nach der Pause“ ausdehnen.
  - Im Kursabruf (`trendDaten()` bzw. dort, wo der Yahoo-Kurs gelesen wird): Wenn `regularMarketTime` älter als 10 Minuten ist und die Börse laut `BOERSEN_ZEIT` offen sein sollte, den Kurs als „alt“ markieren und **nicht** für Käufe nutzen. Das fängt auch Pausen ab, die in der Tabelle fehlen.
  - Test in `tests/`: Tokio Mittwoch 12:00 Ortszeit muss `false` geben, 12:31 `true`; Jakarta Freitag 13:00 `false`, Donnerstag 13:00 `false`, Donnerstag 13:31 `true`.

### 2. Korea: Dividenden-Stichtag pro Firma lesen, nicht Ende Dezember annehmen (Korrektur zu Platz 1)

- **Was:** Korea hat die Dividenden-Regeln umgebaut („zuerst beschliessen, dann investieren“). Früher erhielt die Dividende, wer am letzten Handelstag des Jahres Aktien hielt; erst im März wurde der Betrag bekannt. Jetzt darf der Verwaltungsrat den Stichtag **nach** dem Beschluss festlegen, meist nach der Generalversammlung im März ([Sedaily](https://en.sedaily.com/finance/2025/12/15/dividend-investment-rules-shift-as-korea-adopts-decide), [Asia Economy](https://www.asiae.co.kr/en/article/2025121615205414959), [FSS](https://www.asiae.co.kr/en/article/2024121917455171784)). Für das Geschäftsjahr 2025 hatten **288 Firmen (50,6 %)** der dividendenzahlenden Firmen am Hauptmarkt KOSPI umgestellt; die übrigen halten am 31. Dezember fest ([Sedaily](https://en.sedaily.com/finance/2025/12/15/dividend-investment-rules-shift-as-korea-adopts-decide), [Braindetox, Stand November 2026](https://braindetox.kr/en/posts/dividend_stocks_basics_guide.html)). Bei den Firmen mit altem Stichtag musste man 2025 bis zum **26. Dezember** kaufen.
- **Was das für A&T heisst:**
  - **Steuer-Bremse am Ex-Tag (Platz 1):** Für koreanische Aktien darf A&T den Ex-Tag nicht schätzen. Nur ein von Yahoo gemeldetes `exDividendDate` in der Zukunft zählt. Ohne Datum: keine Ex-Tag-Bremse, aber auch kein Pluspunkt.
  - **Dividenden-Monat (4. Dezember):** Für `.KS` und `.KQ` nur Firmen werten, deren letzter Stichtag bekannt ist. Bei umgestellten Firmen verschiebt sich der „Monat der Ausschüttung“ von Dezember in den Frühling.
  - Die neue koreanische **Sonder-Besteuerung hoher Dividenden** (seit 1. Januar 2026, für Firmen mit hoher Ausschüttung, [FSC](https://fsc.go.kr/eng/pr010101/86320), [PwC Korea](https://www.pwc.com/kr/ko/insights/tax-news-flash/samilpwc_tax-news-flash_260119_en.pdf)) gilt für Einwohner Koreas. Für einen Anleger aus der Schweiz ändert sie die Quellensteuer nicht (nachprüfen). Die Hochdividenden-Indizes stiegen im Februar 2026 in einem Monat um 23 bis 26 % gegen 16 % beim Gesamtmarkt ([Asia Economy](https://www.asiae.co.kr/en/article/2026021114275876252)). Das ist eine kurze Rohzahl ohne Risiko-Bereinigung und **kein** belegter Dauer-Vorteil (siehe Verworfen).
- **Warum halal:** nur Daten richtig lesen; keine neue Anlage.
- **Gewinn und Risiko:** schützt vor zwei Fehlern: einem Kurz-Kauf, der eine Dividende samt verlorener Quellensteuer „erwischt“, und einem falschen Pluspunkt im Dezember. Kleiner Betrag, aber gratis.
- **Automatisierung:** voll.
- **Bauplan für A&T:** in `js/strategie.js` (oder wo die Ex-Tag-Bremse vom 17. Dezember gebaut wird) eine Liste `STICHTAG_UNSICHER = ["KS", "KQ"]`. Für diese Endungen nur `summaryDetail.exDividendDate` aus Yahoo verwenden, wenn es in der Zukunft liegt; sonst Punkt „Dividenden-Monat“ und Ex-Tag-Bremse auslassen und im Protokoll „Stichtag unbekannt (Korea)“ schreiben. Dieselbe Regel kann später für Japan gelten, falls dort Firmen umstellen.

### 3. Japan: in der ersten Juli-Hälfte keine grossen Japan-Käufe, sondern nach dem 10. Juli (nur Papier-Test Juli 2027)

- **Was:** Die grossen japanischen Aktien-ETFs schliessen ihr Geschäftsjahr am **8. und 10. Juli** ab und verkaufen davor Aktien, um Bargeld für ihre Ausschüttungen zu beschaffen („ETF分配金捻出売り“, ETF-Ausschüttungs-Verkäufe). A&T würde neue Käufe an der Börse Tokio, die ohnehin geplant sind, in den Tagen vom 1. bis 10. Juli **zurückhalten** und erst danach ausführen. Bestehende Positionen nicht deswegen verkaufen.
- **Warum halal:** nur Zeitpunkt von Käufen; kein Leerverkauf, keine Futures.
- **Belege (nur Fachpresse, keine Studie):**
  - Nomura nennt die Verkäufe jedes Jahr einen „Sommer-Klassiker“, Termine 8. und 10. Juli ([Nomura, 3. Juli 2026](https://www.nomura.co.jp/wealthstyle/article/0784/index.html)); 2024 wurde das Volumen auf über **1'200 Milliarden Yen** (Aktien und Futures) geschätzt; Daiwa schätzte in einem Jahr rund 330 Milliarden Yen Aktien-Verkäufe pro Termin ([Futu News](https://news.futunn.com/en/post/44676581/breaking-news-is-there-a-trillion-yen-massive-sell-off), [Matsui](https://www.matsui.co.jp/fund/column/etf-dividends/), [Bloomberg](https://www.bloombergquint.com/markets/japan-stocks-may-suffer-etf-dividend-hit-after-boj-buying-spree)).
  - **Gegenbeleg:** Händler verkaufen oft schon vorher Futures und kaufen sie am Termin zurück, das kann den Druck aufheben. 2023 kam nach dem Termin **keine** grosse Erholung (Juli insgesamt −0,05 %) ([Rakuten Securities](https://media.rakuten-sec.net/articles/-/42081), [Monex](https://media.monex.co.jp/articles/-/29697)). Eine Messung über viele Jahre fand ich nicht.
- **Gewinn und Risiko:** unbelegt, eher klein. Es kostet aber fast nichts: Käufe werden nur um höchstens 7 Börsentage verschoben. Risiko: Ein guter Kauf wird verpasst, wenn der Markt in diesen Tagen steigt.
- **Automatisierung:** voll.
- **Bauplan für A&T:** in `js/labor.js` eine Papier-Gruppe `"japanJuli"`: Für jede vom Autopilot im Zeitraum 1. bis 10. Juli 2027 an `T` gekaufte Aktie zusätzlich einen Papier-Kauf am 11. Juli buchen und am 31. Juli beide Wege vergleichen. Erst nach mindestens zwei Jahren (2027 und 2028) als Regel in `kaufCheckliste()` übernehmen.

### 4. Tokio: Erholung nach grossen Kursverlusten bestätigt, aber nur Labor (Ergänzung zu Platz 5)

- **Was:** Eine ältere Studie zur Börse Tokio fand, dass Aktien des Nikkei 300 nach **grossen Tagesverlusten** im Schnitt deutlich steigen, nach grossen Gewinnen dagegen kaum etwas passiert. Das gilt auch nach Bereinigung um den Gesamtmarkt und ohne den Crash von 1987 ([Bremer, Hiraki & Sweeney, JFQA 1997](https://ideas.repec.org/a/cup/jfinqa/v32y1997i03p345-365_00.html)). Das passt zu Platz 5 (Kurzfrist-Umkehr bei liquiden Verlierern ohne Nachricht).
- **Warum halal:** nur Kauf echter Aktien der Halal-Liste.
- **Ehrlich:** Die Autoren selbst schreiben, gewöhnliche Anleger könnten mit diesem Muster **wahrscheinlich keinen Gewinn nach Kosten** machen. Die Daten sind alt. Dazu kommt die Regel vom 9. Dezember, dass Japan **nicht allein auf Stärke** kaufen soll: Für die Börse Tokio passt Umkehr also besser als Trend.
- **Gewinn und Risiko:** klein; nur als Bestätigung, dass Platz 5 für `T` nicht gegen die Belege läuft.
- **Automatisierung:** voll.
- **Bauplan für A&T:** in `js/labor.js` bei der bestehenden Umkehr-Messung (Platz 5) die Ergebnisse zusätzlich nach Börse `T` getrennt ausweisen (`gruppe: "umkehr_T"`). Nach 6 Monaten entscheiden, ob Tokio im Autopilot mehr Gewicht bei Umkehr-Käufen bekommt.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Januar-Käufe über das japanische Steuer-Sparkonto NISA als Signal:** Im Januar fliesst viel neues Geld in NISA-Konten (Januar 2026 erstmals über 2'000 Milliarden Yen in Fonds, [Diamond](https://diamond.jp/zai/articles/-/1045660)). Das meiste geht aber in **Fonds mit ausländischen Aktien**, nicht in japanische Einzelaktien ([Tiger Brokers](https://www.itiger.com/news/1194415524), [Investing.com](https://ng.investing.com/news/stock-market-news/japanese-retail-inflow-to-foreign-equities-soars-46-yoy-in-january-93CH-1739911), [Morningstar](https://www.morningstar.com/business/insights/blog/japan-nisa-market-growth-trends)). Eine Messung der Kurswirkung fand ich nicht. Verworfen.
- **Koreanische Hochdividenden-Aktien wegen der neuen Steuer kaufen:** Vorteil gilt nur für Einwohner Koreas; der Anstieg im Februar 2026 ist schon vorbei und nur eine Rohzahl. Verworfen (siehe Punkt 2).
- **Prämie rund um Quartalszahlen in Japan (Frage von gestern):** Keine Japan-Messung gefunden; japanische Studien untersuchen nur Handelsverhalten und Drift nach den Zahlen ([Universität Kobe](https://www.rieb.kobe-u.ac.jp/academic/ra/dp/English/DP2012-06.pdf)). Die Länder-Tabelle von Barber u. a. liegt auf einer gesperrten Seite. Bleibt offen, `T` in der Labor-Strategie `"zahlenPraemie"` vom 21. Dezember vorerst **ohne** Erwartung mitlaufen lassen.

### Konkurrenz: was neu ist

- **Robinhood (17. Dezember 2026):** Kunden können KI-Helfer (Muse, ChatGPT, Grok) über einen **MCP-Server** (Model Context Protocol, eine Schnittstelle, über die eine KI direkt Aufträge geben kann) ans Konto anschliessen und Aktien, Optionen und Krypto handeln lassen; laut Robinhood haben über 250'000 Kunden ein solches Konto eröffnet (Benzinga nennt 150'000) ([Robinhood](https://robinhood.com/newsroom/robinhood-muse-chatgpt-grokbot/)). Seit 9. Dezember über **700 weitere Aktien** im Handel rund um die Uhr an 5 Tagen; ab Januar 2027 geplant: Handel am **Wochenende** (Freitag 20 Uhr bis Montag 4 Uhr New Yorker Zeit) ([Crypto Briefing](https://cryptobriefing.com/robinhood-adds-700-symbols-24-5-trading/), [Proactive Investors](https://proactiveinvestors.com/companies/news/1102742)). Ausserdem bis 4-fache Kaufkraft am Tag (Hebel, für A&T verboten) ([Robinhood HOOD Summit](https://robinhood.com/us/en/support/articles/hood-summit-2026-product-announcements/)).
- **eToro:** Smart Portfolios seit 10. November 2026 auch in den USA ([eToro](https://www.etoro.com/en-us/news-and-analysis/latest-news/press-release/etoro-launches-smart-portfolios-offering-diversified-exposure-to-trends-shaping-markets/)); sonst nichts Neues seit den Berichten vom Juli.
- **Composer:** Verkauf von Optionen mit Rabatt-Programm (für A&T verboten) und ein eigener MCP-Server für KI-Helfer ([StreetInsider](https://www.streetinsider.com/Press+Releases/Composer+Launches+New+Options+Selling+Capability+To+Strengthen+User+Experience/25727482.html)). **3Commas:** „QuantPilot“, ein KI-Werkzeug zum Bauen und Testen von Strategien vor dem Echthandel, seit Juni 2026 offen ([Barchart](https://www.barchart.com/story/news/2553945/quantpilot-goes-public-with-a-new-way-to-research-markets-and-test-strategies-before-live-trading)).
- **Wahed, Musaffa, Zoya:** nichts Neues im Dezember gefunden (Wahed zuletzt September 2026, Musaffa-App zuletzt Juli 2026 aktualisiert, [AppBrain](https://www.appbrain.com/dev/Musaffa/)).
- **Wichtig für A&T:** Die Konkurrenz macht das Handeln **häufiger und länger** (Nacht, Wochenende, KI-Helfer mit direktem Zugriff). Nach allen Belegen der letzten Nächte bezahlen Kleinanleger ausserhalb der Hauptzeit höhere Kosten ([Nasdaq](https://www.nasdaq.com/articles/looking-all-day-data-24-hour-trading)). Ein Wochenend-Handel bei Saxo oder IBKR wäre für A&T darum ebenfalls zu sperren (gleiche Regel wie die Nachtsitzung, 21. Dezember). Die Mittagspausen-Regel (Punkt 1) gehört in dieselbe Linie: „A&T handelt nur, wenn der Markt wirklich offen und die Kosten tief sind.“

---

### Ausserhalb der Börse

#### 5. Messgeräte für Elektriker und Handwerker (Fluke-Multimeter, Testo) aus Geschäfts-Aufgaben, nur mit Kaufbeleg (schwach belegt)

- **Was:** Gute Messgeräte (Fluke 87V, Isolationsmessgeräte, Testo-Wärmebildkameras für Gebäude) stehen in Auflösungen von Elektro- und Sanitärbetrieben. Käufer sind Handwerker und Bastler. Ergänzung zu den Labor- und Messgeräten vom 8. Dezember.
- **Warum halal:** echte, nützliche Werkzeuge, ehrlich beschrieben. **Wichtig:** Werkzeug wird oft gestohlen (Hehlerei, Art. 160 StGB, Bericht vom 5. Dezember). Nur mit Kaufbeleg oder direkt aus einer belegten Geschäfts-Aufgabe oder einem Konkursamt kaufen. Sperrwort „Wärmebild“ (Waffen-Zubehör) bleibt für Jagd-Geräte; Gebäude-Wärmebildkameras (Testo) sind erlaubt, wenn der Text klar „Gebäude/Elektro“ sagt. **FLIR-Geräte** (Teledyne) zuerst mit der Boycat-App prüfen: Teledyne FLIR liefert Militär-Drohnen an über 45 Länder ([CAAT](https://caat.org.uk/?p=29524)); eine Liste mit Israel-Bezug fand ich nicht. Bei Fluke (Fortive) fand ich keinen Eintrag ([AFSC-Liste Oktober 2024](https://afsc.org/sites/default/files/2024-10/divestment-list-for-palestinian-rights-october-2024.pdf)), trotzdem vor dem Start prüfen.
- **Belege:**
  - Fluke 87V: **verkauft** EUR 222.82 (privat), USD 199.99 und USD 349 (Händler); Auktion mit Zubehör endete bei EUR 330; neu EUR 700 bzw. 87V MAX USD 499.99 ([eBay.de](https://www.ebay.de/b/Fluke-87V/58277/bn_7005362507)).
  - FLIR E6: **verkauft** USD 900 (Datum unklar), Händler-Angebote USD 1'486 und EUR 935 ([eBay.com](https://www.ebay.com/shop/flir-e6)). Achtung (aus Foren bekannt, nicht nachgeprüft): Manche günstige FLIR E4 werden mit einer veränderten Software auf die Auflösung der E8 „hochgestuft“; so etwas als E8 zu verkaufen wäre **Täuschung**. A&T kauft und verkauft nur Geräte mit unveränderter Software.
  - Testo: nur ein **Angebot** EUR 570 (Modell unklar); neu Testo 872s EUR 3'219 netto ([eBay.de](https://www.ebay.de/b/Testo-Warmebildkameras/bn_7005763307), [Farnell](https://de.farnell.com/testo/testo-872s/w-rmebildkamera-320x240-30-bis/dp/4071663)).
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 40 bis 120 pro Fluke-Multimeter** (Einkauf unter CHF 120), bei Gebäude-Wärmebildkameras vielleicht CHF 150 bis 400, aber zu wenige verkaufte Preise. Risiko: Kalibrierung abgelaufen (Käufer aus Betrieben wollen ein Protokoll), Fälschungen von Fluke aus Asien, Diebesgut.
- **Automatisierung:** gespeicherte Suchen auf Ricardo, Tutti und bei Konkurs-Auktionen („Fluke 87V“, „Isolationsmessgerät“, „Testo 872“, „Geschäftsaufgabe Elektro“); Preis-Prüfung gegen verkaufte eBay-Stücke; Prüfen (Messung gegen ein zweites Gerät) und Versand Handarbeit.
- **Bauplan für A&T:** `js/occasion.js` (geplant), `EINKAUF_LIMITEN` ergänzen: `{ kategorie: "Messgeräte", modell: "Fluke 87V mit Messleitungen", maxEinkaufCHF: 120, verkauftCHF: 210, pflicht: ["Kaufbeleg oder Konkursamt"], status: "beobachten" }`, `{ modell: "Testo 868/872 (Gebäude)", maxEinkaufCHF: null, status: "Preise sammeln" }`. Neues Feld `boykottPruefen: true` für FLIR.

#### 6. Pacojet (Gastro-Gerät aus Zug) aus Restaurant-Schliessungen (Ergänzung zu Rational und Schaerer, schwach belegt)

- **Was:** Der Pacojet ist ein Schweizer Profi-Gerät, das tiefgekühlte Zutaten zu Glace, Mousse oder Saucen verarbeitet. Er steht in vielen Restaurant-Küchen und kommt bei Schliessungen und Konkursen auf den Markt. Gleiche Einkaufswege wie bei den Rational-Kombidämpfern (Platz 10).
- **Warum halal:** echtes Küchengerät; Zustand, Betriebsstunden und Zubehör (Becher, Messer) ehrlich angeben; vor dem Verkauf reinigen.
- **Belege:** nur **Angebote**: gebrauchter Pacojet (Modell 2) EUR 3'699, „Ausstellungsstück“ Pacojet 4 EUR 6'199 ([gebraucht-kaufen.de](https://gebraucht-kaufen.de/pacojet)); Pacojet 2 Plus GBP 3'500 (eBay-Angebot laut Suchergebnis). Neu: Listenpreis eines Pacojet-4-Pakets EUR 10'916, Aktion EUR 6'500 ([Metos](https://www.metos.fi/en/p/the-pacojet-4-device-with-accessories-p_mg4244890)); Schweizer Händler [Banholzer](https://www.banholzer.ch/en/marke/pacojet/). **Verkaufte** Preise fand ich nicht.
- **Gewinn und Risiko:** ohne verkaufte Preise nur grob: **CHF 500 bis 1'500 pro Gerät**, wenn es in einer Konkurs-Auktion unter CHF 1'500 zu haben ist. Risiko: wenige Käufer (nur Profi-Küchen), teure Ersatzteile, seltene Funde; Kapital gebunden.
- **Automatisierung:** gespeicherte Suchen („Pacojet“) auf Ricardo, Tutti, eGant und bei Gastro-Auktionen; Preis-Prüfung; Abholung und Test Handarbeit.
- **Bauplan für A&T:** `EINKAUF_LIMITEN` `{ kategorie: "Gastro", modell: "Pacojet 2 Plus / 4 komplett", maxEinkaufCHF: 1500, verkauftCHF: null, status: "Preise sammeln" }`; gleiche Gastro-Liste wie Rational und Schaerer.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Technogym-Laufbänder (Skillmill) | Aufbereitete Geräte mit 12 Monaten Garantie kosten bei refurbed EUR 4'599 bis 5'749 gegen EUR 9'900 bis 11'900 neu ([refurbed](https://www.refurbed.de/p/technogym-skillmill-console/178261c/)); Händler mit Garantie besetzen den Markt, Geräte sehr schwer, Transport teuer. |
| Vintage-Swatch aus Nachlässen | Meist nur zweistellige Beträge (9 Stück zusammen USD 141.50 verkauft); hohe Preise nur bei seltenen Stücken (eBay laut Suchergebnis, [1stDibs](https://www.1stdibs.com/creators/swatch)). Uhren sind ausserdem schon verworfen (Fälschungen). |
| Fundvelo-Versteigerungen der Polizei | Kein Termin für Basel gefunden; Mindestgebot CHF 5 pro Velo in Basel-Landschaft ([Kanton BL](https://www.baselland.ch/politik-und-behorden/direktionen/sicherheitsdirektion/generalsekretariat/fundburo-verwertungsdienst/versteigerungen/steigerungsbedingungen)); Velos meist in schlechtem Zustand, Handarbeit hoch. Höchstens als Einkaufsquelle für Teile. |

### Für die nächste Nacht offen

- **Dringend:** Entscheid der BEI zu den Indonesien-Grenzen ab 1. Januar 2027 (versprochen vor dem 31. Dezember).
- Amtliche Handelszeiten mit Pausen von JPX, HKEX, SSE, SZSE, Bursa, IDX, SET und PSE nachprüfen; ob Shenzhen wirklich bis 13:00 Pause hat; Ramadan-Zeiten Jakarta 2027.
- Ob Yahoo `regularMarketTime` in der Mittagspause stehen bleibt (dann reicht die Alt-Kurs-Prüfung in Punkt 1 als Schutz).
- Ob die koreanische Hochdividenden-Steuer die Quellensteuer für Anleger aus der Schweiz ändert; ob Yahoo `exDividendDate` für `.KS` die neuen Stichtage richtig zeigt.
- Verkaufte Preise für Pacojet und Fluke auf Ricardo; Boykott-Prüfung von Teledyne FLIR und Fortive mit der Boycat-App.
- Weiterhin offen: Länder-Tabelle Barber u. a. (2013) (Seite gesperrt), Volltext Bremer u. a. (1997) (Seite gesperrt), Hongkong-Phase 2 der Preisschritte, Tokio-Schritte ausserhalb TOPIX 500, amtliche Bursa-Tabelle, Taiwan-Senkung über NT$ 1'000, amtliche Feiertage 2027 von KRX, Bursa und SGX, Yahoo `calendarEvents` für `.KL`, `.SR`, `.JK`, Spannen der US-Nachtsitzung, Saxo-Standard-Wahl bei Bezugsrechten, AAOIFI-Normen Nr. 21 und 42, ESTV-Liste „Begrenzungen 2026“, Gelehrten-Fragen (Musik bei HiFi, Nagra und Schwyzerörgeli, Ihtikar bei Klimageräten).

---

## Nacht vom 21. Dezember 2026 (zwanzigste Suche)

Rund 25 Suchen. Schwerpunkte: **Prämie rund um Quartalszahlen** (Earnings Announcement Premium: Aktien steigen im Schnitt in der Woche, in der sie ihre Zahlen melden), die **neue Nachtsitzung an den US-Börsen** (seit 6. Dezember 2026 fast 23 Stunden Handel), **Nachprüfung Indonesien und Korea**, Ausländer-Käufe in Korea und Taiwan als Signal, Konkurrenz (Wahed, Zoya, Musaffa, eToro, Alpaca); ausserhalb der Börse Schweizer Nischen (Wild-Heerbrugg-Mikroskope und Vermessungs-Instrumente, Schwyzerörgeli, Naef-Holzspielzeug, Militärvelos, abgelaufene .ch-Domains):
- **Börse:** Journal of Financial Economics (Barber u. a. 2013), NBER und AQR (Frazzini & Lamont), IIM Bangalore (Heitz u. a. 2020), AEA 2024, Pacific-Basin Finance Journal 2023, Yahoo Finance, Investing.com, Stocktitan, SEC, Traders Magazine, Nasdaq, NYSE, Universität Tennessee (Eaton), AEA 2026, BMLL, Liputan6, CNBC Indonesia, Antara, Calendarlabs, Sedaily, arXiv (Korea), Chiao Da Management Review (Taiwan), yahoo-finance2.
- **Konkurrenz:** Wahed, Zoya, Musaffa, eToro, Alpaca.
- **Ausserhalb der Börse:** eBay.de, eBay.com, Catawiki, Unigreenscheme, Ricardo, Galaxus, SFS, local.ch (Reist), Tradera, Velocorner, NamePros, nic.ch, BAKOM.

**Wichtig zu den Quellen:** Auch diese Nacht wurden keine Seiten im Volltext geöffnet. Mehrere Seiten (CXO Advisory, IIM Bangalore, Universität Tel Aviv) sind in dieser Umgebung gesperrt; sie müssten in den Netzwerk-Einstellungen der Sitzung erlaubt werden. Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei Preisen steht, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Umrechnung: Euro 0,94 Franken, Dollar 0,80 Franken.

**App-Code:** Kein App-Code geändert. Nachgeprüft auf `claude/epic-hypatia-7apja5`: `boerseOffen()` in `js/depot.js` (etwa Zeile 933) lässt US-Käufe nur von 9:30 bis 16:00 New Yorker Zeit zu; die Kauf-Prüfung `kaufCheckliste()` in `js/strategie.js` sperrt zusätzlich die erste und letzte Stunde. Quartalszahlen-Termine holt A&T heute **nicht**.

### Wichtigste Erkenntnis zuerst

**Erstens:** Seit dem **6. Dezember 2026** handeln Nasdaq und NYSE Arca US-Aktien von Sonntag 21 Uhr bis Freitag fast rund um die Uhr (Nachtsitzung 21 Uhr bis etwa 4 Uhr New Yorker Zeit, nur Limit-Aufträge). Das Übungs-Depot von A&T ist davon nicht betroffen, weil es nur zur normalen Börsenzeit kauft. **Für den Echthandel** (Saxo oder IBKR) ist es aber eine neue Kostenfalle: In der Nacht sind die Spannen (Unterschied zwischen Kauf- und Verkaufspreis) laut mehreren Messungen etwa **2- bis 3-mal grösser** als am Tag (Punkt 2). Aufträge müssen darum ausdrücklich „nur reguläre Börsenzeit“ sein.

**Zweitens:** Die **Prämie rund um Quartalszahlen** ist einer der wenigen Effekte, die ein Anleger **nur mit Kaufen** nutzen kann (Kauf vor dem Termin, Verkauf danach). Aber: In den USA ist sie seit etwa 2004 weitgehend **verschwunden**; ausserhalb der USA war sie 2013 noch in 9 von 20 Ländern messbar (Punkt 1). Darum nur im Labor und nur ausserhalb der USA.

**Drittens:** Indonesien hat weiter **nicht entschieden** (Stand 16. Dezember, Entscheid bis 31. Dezember versprochen). Platz 2 bleibt beim schlechtesten Fall.

---

### 1. Prämie rund um Quartalszahlen: vor dem Termin kaufen, kurz danach verkaufen (nur Labor, nur ausserhalb der USA)

- **Was:** Aktien, die in den nächsten 1 bis 3 Wochen ihre Quartals- oder Jahreszahlen melden, bekommen einen kleinen Pluspunkt. A&T kauft sie (wenn die übrigen Punkte der Kauf-Prüfung stimmen) einige Tage **vor** dem Termin und verkauft spätestens 3 Börsentage **nach** dem Termin, falls kein anderer Grund zum Halten besteht. Auf Englisch heisst das „Earnings Announcement Premium“ (Prämie im Zahlen-Monat).
- **Warum halal:** nur Kauf und Verkauf echter Aktien von der Halal-Liste, kein Hebel, kein Leerverkauf. Wichtig: Die Studien bauen meist ein Paar aus „Kauf der meldenden Firmen“ und „Leerverkauf der nicht meldenden“. Für A&T zählt nur die Kauf-Seite; die ist in den Studien **nicht einzeln ausgewiesen**.
- **Belege:**
  - USA bis etwa 2004: Aktien, die im kommenden Monat Zahlen melden, brachten etwa **0,6 % pro Monat mehr** als die übrigen (Kauf/Leerverkauf-Paar), über 7 % pro Jahr; am stärksten bei Firmen, deren Handelsvolumen schon bei früheren Terminen stark anstieg; Daten bis zurück 1927 ([Frazzini & Lamont, NBER w13090](https://www.nber.org/papers/w13090), [NBER Digest](https://www.nber.org/digest/mar08/stocks-rise-around-earnings-announcements)).
  - Weltweit 1990 bis 2009 (46 Länder, etwa 200'000 Jahresmeldungen): in **9 von 20** Ländern mit genug Daten deutlich positiv, am stärksten bei kleinen Firmen und dort, wo die Unsicherheit vor dem Termin am grössten ist ([Barber, De George, Lehavy & Trueman, Journal of Financial Economics 2013](https://econpapers.repec.org/RePEc:eee:jfinec:v:108:y:2013:i:1:p:118-138), [CFA-Zusammenfassung](https://rpc.cfainstitute.org/research/cfa-digest/2013/11/the-earnings-announcement-premium-around-the-globe-digest-summary), [Alpha Architect](https://alphaarchitect.com/2016/09/28/introducing-the-global-earnings-announcement-premium/)). **Welche** 9 Länder das sind (z. B. ob Japan, Malaysia, Taiwan dabei sind), stand in keiner Zusammenfassung.
  - **Gegenbeleg USA:** Seit den strengeren US-Meldepflichten (Formular 8-K, ab etwa 2004) ist die Prämie in den USA weitgehend **auf die Tage der 8-K-Meldungen gewandert**; in Grossbritannien lag sie nach 2004 in der Zahlen-Woche aber noch bei etwa **0,88 %** ([Heitz, Narayanamoorthy & Zekhnini 2020](https://www.iimb.ac.in/ARC2020/Papers/The_Disappearing_Earnings_Announcement_Premium.pdf)). Eine neuere Messung mit Optionsdaten findet für die USA nur noch etwa **0,15 %** pro Termin ([AEA 2024](https://aeaweb.org/conference/2024/program/paper/5GGEki7i)).
- **Gewinn und Risiko:** ehrlich klein bis mittel. Wenn die Kauf-Seite ausserhalb der USA etwa die Hälfte der alten Zahlen bringt, wären das grob **0,2 bis 0,4 % pro Termin** vor Kosten. Das liegt in der Grössenordnung der Kosten an teuren Börsen (siehe Kursstufen-Karte vom 20. Dezember). Risiko: Der Kurs springt am Termin stark (in beide Richtungen); die bestehende Regel „Positionsgrösse nach Risiko“ (Platz 2) muss den Sprung einrechnen. Überschneidung mit der bestehenden Bremse „Termin später als im Vorjahr: nicht kaufen“ (9. Dezember) ist gewollt: Diese Bremse bleibt vorrangig.
- **Automatisierung:** voll, wenn die Termine zuverlässig sind. Yahoo liefert im Modul `calendarEvents` das Feld `earnings.earningsDate` und das Merkmal `isEarningsDateEstimate` (ob der Termin nur geschätzt ist); Yahoo gibt keine Garantie für diese Daten ([yahoo-finance2](https://cdn.jsdelivr.net/npm/yahoo-finance2@4.0.2/README.md)). **Nur bestätigte Termine** verwenden.
- **Bauplan für A&T:**
  - In `js/welt.js` (oder dort, wo `trendDaten()` die Yahoo-Daten holt) eine Funktion `zahlenTermin(symbol)`, die `calendarEvents` abfragt und `{ datum, geschaetzt }` 7 Tage im Speicher hält.
  - In `js/labor.js` eine Labor-Strategie `"zahlenPraemie"`: Kauf-Kandidaten mit bestätigtem Termin in 3 bis 15 Kalendertagen; Börsen `KL`, `T`, `HK`, `TW`, `SR`, `JK` (nicht `US`); Verkauf 3 Börsentage nach dem Termin. Vergleichsgruppe: gleiche Kauf-Prüfung ohne Termin. 6 Monate messen (zwei Zahlen-Saisons: Februar und Mai 2027).
  - Erst danach in `js/strategie.js`, `kaufCheckliste()`: `pr("Quartalszahlen bald (bestätigt)", ...)` als **Zusatzpunkt**, nicht als Pflicht.

### 2. Nachtsitzung der US-Börsen: im Echthandel nie ausserhalb der normalen Zeit handeln (Ergänzung zu Platz 3)

- **Was:** Seit 6. Dezember 2026 gibt es an Nasdaq und NYSE Arca eine **Nachtsitzung** von 21 Uhr bis etwa 4 Uhr New Yorker Zeit (in der Schweiz etwa 3 bis 10 Uhr morgens), nur mit Limit-Aufträgen ([Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/nasdaq-nyse-arca-set-launch-180219276.html), [Stocktitan](https://www.stocktitan.net/articles/nasdaq-23-hour-trading-night-session-december-2026), [SEC-Genehmigung](https://www.sec.gov/files/rules/sro/nasdaq/2026/34-104563.pdf)). Dazu baut Alpaca **Wochenend-Handel** für Bruchteile auf (erster Handel am 11. Dezember 2026, [FinanceFeeds](https://financefeeds.com/alpaca-executes-first-fractional-weekend-stock-trade-ahead-of-24-7-rollout/)).
- **Warum halal:** Es geht nur um Kosten; Kauf und Verkauf echter Aktien bleiben gleich.
- **Belege zu den Kosten:** Die SEC schätzte den Nacht-Anteil auf nur etwa **0,9 %** des täglichen Volumens ([Investing.com](https://www.investing.com/analysis/wall-street-after-dark-nasdaq-opens-the-23hour-market-200693137)). Messungen aus den früheren Nacht-Plattformen (z. B. Blue Ocean): Spannen bei S&P-500-Aktien etwa **3,1-mal**, bei ETFs etwa **2,5-mal** breiter als am Tag (Citadel Securities, zitiert in [Traders Magazine](https://www.tradersmagazine.com/featured_articles/23-5-trading-goes-live-as-exchanges-compete-for-overnight-liquidity/)); für Kleinanleger effektive Spannen etwa 3-mal und Preis-Einfluss etwa 6-mal grösser ([Nasdaq](https://www.nasdaq.com/articles/just-how-volatile-are-us-stocks-overnight)); Kleinanleger verlieren in der Nacht im Schnitt an die Händler ([AEA 2026](https://www.aeaweb.org/conference/2026/program/paper/kRz7yE6Q)). Etwas milder: bei viel gehandelten Aktien nur „etwas“ breitere Spannen ([Eaton, Universität Tennessee](https://haslam.utk.edu/wp-content/uploads/2024/11/Eaton-Paper.pdf)). Gemessene Spannen der **neuen** Börsen-Nachtsitzung gibt es noch nicht.
- **Was das für A&T heisst:**
  - **Übungs-Depot:** nichts ändern; `boerseOffen()` erlaubt nur 9:30 bis 16:00 Uhr. Aber: Yahoo könnte Kurse aus der Nacht als „aktuellen Kurs“ liefern. Dann würde das Übungs-Depot morgens mit einem Nachtkurs rechnen, den man in Wirklichkeit nur teuer bekommt.
  - **Echthandel:** Bei Saxo und IBKR jeden Auftrag mit Gültigkeit „Tag, nur reguläre Börsenzeit“ senden; „bis auf Widerruf“-Aufträge (GTC) nie mit Nacht-Erlaubnis. Stop-Loss nie in der Nacht auslösen lassen (eine dünne Nacht kann einen Stop zu einem schlechten Preis auslösen).
  - **Studien über Nacht-Renditen** (z. B. „Tauziehen über Nacht“, 13. Dezember) beruhen auf Schlusskurs bis Eröffnungskurs. Wenn in der Nacht mehr gehandelt wird, könnten diese Effekte kleiner werden. Im Labor beobachten.
- **Gewinn und Risiko:** kein Gewinn-Signal, aber Schutz: Ein einziger Kauf in der Nacht kann bei einer kleineren US-Aktie grob 0,2 bis 0,5 % zusätzliche Kosten verursachen (eigene grobe Schätzung aus den Faktoren oben).
- **Automatisierung:** voll.
- **Bauplan für A&T:** in `js/depot.js` bei `kursHolen()` (oder dort, wo der Yahoo-Kurs gelesen wird) nur `regularMarketPrice` mit `regularMarketTime` innerhalb der letzten regulären Sitzung verwenden; Kurse aus `preMarketPrice`, `postMarketPrice` oder einer Nacht-Angabe nie für Käufe benutzen, nur anzeigen. Im geplanten Echthandel-Modul (Saxo-Bauplan vom 11. Dezember) eine feste Regel `ORDER_STANDARD = { gueltig: "DayOrder", aussenzeit: false }` und eine Prüfung, die jeden Auftrag mit `aussenzeit: true` ablehnt und ins Protokoll schreibt.

### 3. Indonesien und Korea: Stand der offenen Fragen (Ergänzung zu Platz 2 und 8)

- **Indonesien:** Am 16. Dezember 2026 hat die Börse BEI bestritten, dass ab Januar 2027 gleiche obere und untere Grenzen gelten. Geprüft werden drei Wege: alles wie heute (untere Grenze 7 %), gleiche Grenzen oben und unten, oder eine grössere untere Grenze. Entscheid „vor dem 31. Dezember“ ([CNBC Indonesia](https://www.cnbcindonesia.com/market/20261216101912-17-794646/masih-dikaji-bei-bantah-berlakukan-ara-arb-simetris-mulai-2027), [Liputan6](https://www.liputan6.com/bisnis/read/8355079/bei-bantah-auto-rejection-saham-bakal-simetris-mulai-januari-2027), [Antara](https://www.antaranews.com/berita/5923697/bei-masih-kaji-kebijakan-auto-rejection-untuk-2027)). Ältere Meldungen über „35 % ab 2027“ ([Katadata](https://katadata.co.id/finansial/bursa/6ab10d458e4d5/bei-ubah-aturan-auto-rejection-batas-arb-makin-lebar-jadi-35-mulai-2027)) sind damit **nicht bestätigt**. Platz 2 bleibt: bis zur Mitteilung schlechtester Fall 35 %.
- **Korea:** Weiter keine amtliche KRX-Liste für 2027. Seollal fällt auf Sonntag, 7. Februar 2027 (Feiertage 6. bis 8., Ersatztag wahrscheinlich 9. Februar) ([Sedaily](https://en.sedaily.com/news/2026/06/29/south-korea-to-have-119-holidays-in-2027-under-five-day), [Calendarlabs](https://www.calendarlabs.com/krx-market-holidays-2027/)). Eintrag `sicher: false` vom 20. Dezember bleibt.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Ausländer-Käufe in Korea und Taiwan als Signal pro Aktie:** Beide Börsen veröffentlichen täglich die Netto-Käufe der Ausländer. Gefunden wurden aber nur Belege für den **Gesamtmarkt** und am gleichen Tag, nicht für den nächsten Tag und nicht pro Aktie ([Herald](https://mbiz.heraldcorp.com/article/10913034), [Chiao Da Management Review 2009](https://ibm.nycu.edu.tw/ibm/cmr/2009_Issue1/2009_Issue1_175-208.html)); eine neue Arbeit für Korea 2020 bis 2024 ist noch nicht begutachtet ([arXiv](https://arxiv.org/pdf/2601.05716v2)); eine ältere Studie fand sogar, dass Ausländer in Korea **schlechter** handeln als Einheimische ([Choe, Kho & Stulz, NBER](https://nber.org/system/files/working_papers/w10502/w10502.pdf)). Verworfen.
- **Gehebelte ETFs am Tagesende** (diese Fonds kaufen am Ende starker Tage nach und drücken den Schlusskurs, [Federal Reserve, Tuzun 2013](https://www.federalreserve.gov/pubs/feds/2013/201348/201348pap.pdf)): Für A&T kein eigenes Signal; bestätigt nur die bestehende Regel „keine US-Käufe in der letzten Stunde“ (Platz 3).

### Konkurrenz: was neu ist

- **Wahed, Zoya, Musaffa:** keine neue Funktion im Dezember 2026 gefunden. Wahed hat 2026 vor allem **Immobilien-Fonds** gestartet (USA ab USD 100, April 2026; Mekka und Medina mit SEDCO, September 2026; [AAP](https://www.aap.com.au/aapreleases/cision20260430ae47364/), [Wahed News](https://wahed.com/news)) und im Januar 2026 zwei UCITS-ETFs mit zusätzlichem Menschenrechts-Filter ([PR Newswire](https://tools.prnewswire.com/en-us/live/20823/release/20260119EN65933)). Für A&T: Diese ETFs sind schon im ETF-Universum (Bericht vom 5. Dezember); der zusätzliche Filter passt zur Boykott-Sperre.
- **Alpaca:** seit 7. Dezember 2026 Optionen ausserhalb der Börsenzeit (für A&T verboten, nur zur Kenntnis), seit 11. Dezember Wochenend-Handel mit Bruchteilen, Zusammenarbeit mit **Kalshi** (Prognose-Märkte, für A&T Glücksspiel und verboten) ([Alpaca](https://alpaca.markets/blog/alpaca-partners-with-kalshi-to-expand-prediction-market-access-through-its-global-brokerage-infrastructure/), [Securities.io](https://www.securities.io/alpaca-adds-extended-hours-equity-options-trading-to-its-apis/)).
- **eToro:** nichts Neues seit „Agent Portfolios“ (April 2026) und der KI-App (Juli 2026), schon in früheren Berichten.
- **Wichtig für A&T:** Die Konkurrenz baut vor allem **mehr Handelszeit** (Nacht, Wochenende). Nach den Belegen oben bringt das Kleinanlegern im Schnitt **höhere Kosten**, nicht mehr Gewinn. A&T sollte das bewusst **nicht** nachbauen und es als Vorteil erklären: „A&T handelt nur, wenn die Kosten tief sind.“

---

### Ausserhalb der Börse

#### 4. Wild-Heerbrugg-Instrumente (Mikroskope, Theodolite) aus Firmen-, Schul- und Nachlass-Auflösungen (schwach belegt)

- **Was:** Wild Heerbrugg (Kanton St. Gallen, später Leica) baute Stereo-Mikroskope (M3, M3Z, M5, M8) und Vermessungs-Geräte (Theodolit T2, Nivelliere NK). Sie stehen oft in Auflösungen von Werkstätten, Schulen, Labors und Vermessungsbüros. Käufer: Uhrmacher, Elektronik-Bastler (Löten), Sammler von Vermessungs-Instrumenten. Ergänzung zu den Labor- und Messgeräten vom 8. Dezember.
- **Warum halal:** echte Ware, nützliche Werkzeuge; Zustand und Vollständigkeit (Licht, Stativ, Okulare) ehrlich angeben.
- **Belege:**
  - Mikroskope: eBay **verkauft**: M3Z-Körper mit Halter USD 199.99, M3Z EUR 180 ([eBay](https://www.ebay.de/itm/156980895064)); M420-Makroskop mit Lichtquelle USD 2'762 ([Suchergebnis eBay](https://www.ebay.de/b/Wild-Heerbrugg-in-Labor-Stereomikroskope/124712/bn_7005162075)). **Angebote**: M3Z mit Licht USD 1'888, M5-Kopf USD 189. Neu kostet ein einfaches Leica-Stereo-Mikroskop laut Händler-Angebot (nur für Firmen) CHF 3'550 bis 3'955 netto ([SFS](https://www.sfs.ch/CH/de/dl/p/614925)).
  - Theodolit T2: eBay **verkauft** USD 1'100 und USD 1'199 (Datum unklar); auf Catawiki dagegen ein T2 mit Koffer bei Gebot EUR 190, Schätzung EUR 250 bis 300 ([Catawiki](https://www.catawiki.com/en/l/100162076-wild-heerbrugg-topographic-theodolite-metal-brass-1960-1970-t2), [eBay](https://www.ebay.de/itm/366011022597)). Der grosse Abstand deutet darauf hin, dass **Käufer in den USA** mehr zahlen als europäische Auktions-Käufer; mit nur 2 verkauften Stücken ist das aber kein Beweis.
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 100 bis 300 pro Mikroskop** (wenn komplett mit Licht und Stativ und unter CHF 200 eingekauft) und **CHF 200 bis 600 pro T2** bei Verkauf in die USA (Versand und Zoll abziehen). Risiko: Optik mit Pilz oder verstellten Prismen schwer prüfbar; viele Einzelteile ohne Licht verkaufen sich schlecht; seltene Funde.
- **Automatisierung:** gespeicherte Suchen auf Ricardo, Tutti und bei Konkurs-Auktionen („Wild Heerbrugg“, „Stereomikroskop“, „Theodolit“, „Wild M3“); Preis-Prüfung gegen verkaufte eBay-Stücke; Prüfen, Reinigen und Versand Handarbeit.
- **Bauplan für A&T:** `js/occasion.js` (geplant), `EINKAUF_LIMITEN` ergänzen: `{ kategorie: "Optik/Labor", modell: "Wild M3/M3Z/M5 komplett mit Licht", maxEinkaufCHF: 200, verkauftCHF: 450, status: "beobachten" }`, `{ modell: "Wild T2 Theodolit mit Koffer", maxEinkaufCHF: 250, verkauftCHF: 850, markt: "eBay USA", status: "beobachten" }`. Feld `verkauftCHF` nur aus **verkauften** Stücken der letzten 12 Monate füllen.

#### 5. Schwyzerörgeli aus Nachlässen, mit Fach-Ankauf als Untergrenze (mit Halal-Vorbehalt)

- **Was:** Das Schwyzerörgeli (Schweizer Handharmonika) steht in vielen Nachlässen. Gute Marken (Eichhorn, Reist, Nussbaumer, Ruckstuhl) werden auf Ricardo zu vierstelligen Preisen angeboten. Werkstätten wie Reist (Sumiswald) **kaufen gebrauchte Instrumente an** ([local.ch](https://www.local.ch/en/d/sumiswald/3454/music-shop-musical-instruments/aemmitaler-oergeli-manufaktur-4jw9Py3X_exHjvy6_XXRlg), [Wikipedia](https://wikipedia.com/wiki/Schwyzer%C3%B6rgeli)); deren Angebot wäre die Untergrenze („zuerst den Ausstieg kennen“, Bericht vom 3. Dezember).
- **Warum halal (mit Vorbehalt):** Es ist ein Musikinstrument. Dazu gilt dieselbe Gelehrten-Frage wie bei Revox und Nagra (Musik). Ohne Antwort eines Gelehrten **nicht** starten.
- **Belege:** nur **Angebote**: Eichhorn 3-chörig 18 Bass, gestimmt, CHF 1'700; Eichhorn CHF 900 bis 2'400; Reist „Wiener Turbo“ CHF 6'800; ein altes Nussbaumer CHF 250; ein Eichhorn B für CHF 15'000 ohne Gebot ([Ricardo](https://www.ricardo.ch/de/s/orgeli/), [Ricardo Eichhorn](https://www.ricardo.ch/de/b/eichhorn/)). **Verkaufte** Preise nicht gefunden; Ankaufspreise der Werkstätten nicht veröffentlicht.
- **Gewinn und Risiko:** ohne verkaufte Preise **nicht seriös schätzbar**. Risiko: Stimmung und Bälge (Faltenbalg) sind teuer zu richten; Wert hängt stark an Marke, Stimmung und Zustand; nur in der Schweiz gefragt.
- **Automatisierung:** gespeicherte Suchen („Schwyzerörgeli Nachlass“, „Eichhorn“, „Örgeli“); vor jedem Kauf Foto an eine Werkstatt für ein Ankaufs-Angebot (Handarbeit).
- **Bauplan für A&T:** `EINKAUF_LIMITEN` `{ kategorie: "Instrumente", modell: "Schwyzerörgeli (Eichhorn, Reist)", maxEinkaufCHF: null, ankaufWerkstatt: "Angebot einholen", halalVorbehalt: "Musik", status: "gesperrt bis Gelehrten-Antwort" }`.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Naef-Holzspielzeug (Ponte, Diamant) | Gebraucht kaum gehandelt; verkauft z. B. ein Würfelpuzzle USD 44.95; neue Stücke USD 160 bis 460 ([eBay](https://www.ebay.de/itm/166619189636)). Zu wenig Abstand und zu wenige Funde. |
| Schweizer Militärvelos (MO-93, MO-05) | MO-93 **verkauft** EUR 60 bis 120, MO-05 **Angebote** EUR 250 bis 285 ([eBay](https://ebay.de/b/Militarvelo/bn_7005716214), [Wikipedia](https://en.wikipedia.org/wiki/Swiss_army_bicycle)); schwer (über 20 kg), Versand teuer. Zu wenig pro Stück. |
| Abgelaufene .ch-Domains auffangen und verkaufen | Keine Daten zu Wiederverkaufs-Preisen; kurze Namen werden laut Forum sofort von anderen aufgefangen ([NamePros](https://www.namepros.com/posts/ch-general-discussion.5381309/)); .ch hat keine Nachfrist ([Dynadot](https://www.dynadot.com/de/hilfe/frage/1101)); Risiko von Marken-Verletzungen (Täuschung). Ab 1. Januar 2027 neuer Vertrag BAKOM–SWITCH ([BAKOM](https://www.bakom.admin.ch/en/ch-internet-domain-names)), Regeln dann neu prüfen. |

### Für die nächste Nacht offen

- **Dringend:** Entscheid der BEI zu den Indonesien-Grenzen ab 1. Januar 2027 (versprochen bis 31. Dezember).
- Welche 9 Länder in Barber u. a. (2013) eine Prämie rund um Quartalszahlen zeigen; ob es neuere Messungen für Japan, Malaysia, Taiwan oder Saudi-Arabien gibt; ob die Kauf-Seite allein wirkt.
- Ob Yahoo `calendarEvents.earnings.earningsDate` für `.KL`, `.SR`, `.JK` bestätigte Termine liefert.
- Erste gemessene Spannen der neuen US-Nachtsitzung; ob Yahoo Nachtkurse in `regularMarketPrice` einmischt; ob Saxo die Nachtsitzung anbietet und wie man sie abschaltet.
- Verkaufte Preise für Schwyzerörgeli (Ricardo, abgeschlossene Auktionen) und Ankaufspreise von Werkstätten.
- Weiterhin offen: Hongkong-Phase 2 der Preisschritte, Tokio-Schritte ausserhalb TOPIX 500, amtliche Bursa-Tabelle, Taiwan-Senkung über NT$ 1'000, amtliche Feiertage 2027 von KRX, Bursa und SGX, Yahoo `earningsTrend`, Paketgrössen der 63 Hongkong-Aktien, Saxo-Standard-Wahl bei Bezugsrechten, AAOIFI-Normen Nr. 21 und 42, ESTV-Liste „Begrenzungen 2026“, Gelehrten-Fragen (Musik bei HiFi, Nagra und Schwyzerörgeli, Ihtikar bei Klimageräten).

---

## Nacht vom 20. Dezember 2026 (neunzehnte Suche)

Rund 30 Suchen. Schwerpunkte: **Kursstufen-Tabellen** (kleinster erlaubter Preisschritt) für Tokio, Hongkong, Taiwan, Kuala Lumpur und Riad (offene Frage von gestern); **neue Paketgrössen in Hongkong**; **Börsen-Feiertage zum Mondneujahr 2027** in Jakarta, Seoul, Kuala Lumpur und Singapur; **Nachprüfung Indonesien**; zwei neue Börsen-Ideen (**Uneinigkeit der Analysten** als Bremse, **Eröffnungs-Lücken schliessen**) und eine Gegenprüfung (**schwankungsarme Halal-Aktien**); dazu Schweizer Nischen ausserhalb der Börse (Passap-Strickmaschinen, Nagra-Tonbandgeräte, Landi-Stühle, SBB-Bahnhofsuhren, Kern-Reisszeuge):
- **Börse:** Bisnis.com, Kontan, EmitenNews, Metro TV, Fortune IDN, IDX Channel, Katadata (Indonesien), JPX, HKEX (Board-Lot-Reform, Reduction of Minimum Spreads), The Standard, TPEx, TWSE, Taiwan News, Enterprise AM, Argaam, Gulf News (Riad), iOCBC, RHB (Malaysia), The Star, Sedaily, Office Holidays, Journal of Finance (Diether, Malloy & Scherbina 2002), Journal of Empirical Finance (Leippold & Lohre 2014), Cambridge Repository, Ivey/Western Ontario, NBER, Universität Turku, LSE (Lou, Polk & Skouras), JFQA (Aboody u. a. 2018), arXiv, Universität Kansas, HRMARS (Malaysia), Emerald (IJIF), MPRA.
- **Konkurrenz:** Wahed, Zoya, Musaffa, Islamicly, Composer, Alpaca, Robinhood.
- **Ausserhalb der Börse:** eBay.de, eBay.com, Ricardo, Catawiki, Audio-Markt, Bonhams, Dorotheum, Artcurial, Christie's (über art.salon), Vitra, Mondaine-Preisvergleiche.

**Wichtig zu den Quellen:** Auch diese Nacht wurden keine Seiten im Volltext geöffnet. Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei Preisen steht, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Umrechnung: Euro 0,94 Franken, Dollar 0,80 Franken, Pfund grob 1,07 Franken.

**App-Code:** Diese Nacht wurde kein App-Code geändert. Die Baupläne beziehen sich auf den Stand von `claude/epic-hypatia-7apja5`. Nachgeprüft im Code: Die Kauf-Prüfung heisst `kaufCheckliste(symbol, k, wert)` und steht in `js/strategie.js` (etwa Zeile 54, nicht in `depot.js`); dort kommen neue Bremsen als weiterer `pr(...)`-Punkt dazu. Analysten-Schätzungen (Yahoo `earningsTrend`) holt A&T heute **nicht**; das KI-Gehirn in `js/labor.js` kennt nur die Werkzeuge `marktbild`, `nachrichten_abfragen` und `trend_abfragen`.

### Wichtigste Erkenntnis zuerst

**Erstens, Korrektur zur Kursstufen-Bremse von gestern:** Mit der Grenze „ein Preisschritt höchstens 0,4 % des Kurses“ trifft die Bremse in **Malaysia nicht nur Aktien unter RM 1, sondern alle unter RM 2.50**. Grund: Von RM 1.00 bis RM 9.99 ist der Schritt 1 sen (RM 0.01), bei RM 1.20 sind das 0,83 %. Auch **Taiwan** hat „Sägezähne“: Wenn eine Aktie über NT$ 10, NT$ 100 oder NT$ 1'000 steigt, wird der Schritt sprunghaft fünfmal grösser. Die Bremse braucht darum eine **Tabelle pro Börse** (Punkt 1), nicht eine einzelne Preisgrenze.

**Zweitens:** In Hongkong gibt es ab der zweiten Phase der Reform nur noch **acht erlaubte Paketgrössen** (1, 50, 100, 500, 1'000, 2'000, 5'000, 10'000 Aktien). Die Firmen müssen innerhalb von 6 Monaten nach dem Umstieg auf Wertpapiere ohne Papier-Urkunde (Start 16. November 2026) wechseln, also bis etwa **Mai 2027**. A&T muss die Paketgrösse pro Aktie darum regelmässig neu holen, nicht einmal fest eintragen (Punkt 2).

**Drittens:** Diese Nacht wieder **kein starkes neues Kauf-Signal**. Eine Bremse mit Beleg (Uneinigkeit der Analysten, nur Labor) ist neu; zwei weitere Ideen fallen durch.

---

### 1. Kursstufen-Karte für fünf Börsen (Ergänzung zu Platz 3)

- **Was:** Für jede Börse die Tabelle der Preisschritte eintragen und daraus berechnen, ab welchem Kurs ein Schritt mehr als 0,4 % kostet. Über dieser „Schmerzgrenze“ kauft A&T nicht (Bremse von gestern).
- **Warum halal:** reine Kosten-Kontrolle, keine Spekulation.
- **Belege und Karte** (Schritt geteilt durch den tiefsten Kurs im Band; **fett** = Bremse greift bei 0,4 %):

| Börse | Band | Schritt | teuerster Fall im Band | Quelle |
| --- | --- | --- | --- | --- |
| Kuala Lumpur (`.KL`) | unter RM 1 | RM 0.005 | **über 0,5 %** | [iOCBC](https://iocbc.com/research/market-information-malaysia.html), [RHB](https://www.rhbtradesmart.com/stock-exchanges-malaysia.html) |
| | RM 1.00 bis 9.99 | RM 0.01 | **1,0 % bei RM 1.00, 0,4 % bei RM 2.50** | ebenda |
| | RM 10.00 bis 99.98 | RM 0.02 | 0,2 % | ebenda |
| | ab RM 100 | RM 0.10 | 0,1 % | ebenda |
| Taiwan (`.TW`, `.TWO`) | unter NT$ 10 | 0.01 | 0,1 % bei NT$ 10, **0,4 % ab NT$ 2.50 abwärts** | [TPEx](https://www.tpex.org.tw/en-us/mainboard/trading/rules/system.html) |
| | NT$ 10 bis unter 50 | 0.05 | **0,5 % bei NT$ 10 (bis NT$ 12.50)** | ebenda |
| | NT$ 50 bis unter 100 | 0.1 | 0,2 % | ebenda |
| | NT$ 100 bis unter 500 | 0.5 | **0,5 % bei NT$ 100 (bis NT$ 125)** | ebenda |
| | NT$ 500 bis unter 1'000 | 1 | 0,2 % | ebenda |
| | ab NT$ 1'000 | 5 | **0,5 % bei NT$ 1'000 (bis NT$ 1'250)**; Senkung auf NT$ 1 nur vorgeschlagen | [Taiwan News](https://www.taiwannews.com.tw/en/news/6397944) |
| Hongkong (`.HK`) | HK$ 0.50 bis 10 | HK$ 0.005 (Phase 2, geplant ab 3. August 2026; Start **nicht bestätigt**, vorher 0.01) | **0,4 % bis HK$ 1.25** (mit 0.01: bis HK$ 2.50) | [HKEX](https://www.hkex.com.hk/services/trading/securities/overview/trading-mechanism/reduction-of-minimum-spreads) |
| | HK$ 10 bis 20 | HK$ 0.01 (seit 4. August 2025) | 0,1 % | ebenda |
| | HK$ 20 bis 50 | HK$ 0.02 (seit 4. August 2025) | 0,1 % | ebenda |
| | unter HK$ 0.50 | nicht gefunden | vorsorglich nie kaufen | – |
| Tokio (`.T`), TOPIX-500-Firmen | bis ¥ 1'000 / 3'000 / 10'000 / 30'000 | ¥ 0.1 / 0.5 / 1 / 5 | höchstens etwa 0,05 % | [JPX](https://www.jpx.co.jp/english/equities/trading/domestic/07.html) |
| Tokio, übrige Firmen | Tabelle nicht gefunden | – | bis zur Nachprüfung: Schritt aus den Tagesdaten schätzen | – |
| Riad (`.SR`), seit 29. Juni 2025 | bis SAR 24.99 / 49.98 / 99.95 / 249.90 / 499.80 / darüber | 0.01 / 0.02 / 0.05 / 0.10 / 0.20 / 0.50 | 0,1 % (nur unter SAR 2.50 teurer) | [Enterprise AM](https://enterpriseam.com/ksa/2025/06/30/tadawul-amends-equity-tick-sizes-stock-split-procedures/), [Gulf News](https://gulfnews.com/business/markets/saudi-exchange-lowers-tick-sizes-to-cut-investor-costs-boost-trading-efficiency-1.500178247) |

- **Gewinn und Risiko:** Ein Kauf und Verkauf kostet mindestens einen Schritt, oft zwei (einmal beim Kauf über der Mitte, einmal beim Verkauf darunter). Bei einer Malaysia-Aktie zu RM 1.20 sind das grob **0,8 bis 1,7 % pro Runde**, mehr als der erwartete Vorteil der meisten Kurzfrist-Signale in diesem Bericht (meist 0,2 bis 1 % pro Woche). Die Bremse spart also Geld, kostet aber Auswahl: wahrscheinlich fällt ein grosser Teil der etwa 848 Malaysia-Aktien der Halal-Liste weg (Zahl nicht gezählt). Risiko: Die Tabellen von iOCBC (Malaysia) und Enterprise AM (Riad) sind nicht die amtlichen Quellen.
- **Vorschlag zur Grenze:** Für Aktien, die A&T **länger** halten will (Monats-Topf, über 20 Tage), die Grenze auf 1 % lockern; für Kurzfrist-Käufe bei 0,4 % bleiben.
- **Automatisierung:** voll.
- **Bauplan für A&T:** in `js/welt.js` eine Konstante `KURSSTUFEN = { KL: [[1, 0.005], [10, 0.01], [100, 0.02], [Infinity, 0.10]], TW: [[10, 0.01], [50, 0.05], [100, 0.1], [500, 0.5], [1000, 1], [Infinity, 5]], HK: [[0.5, null], [10, 0.005], [20, 0.01], [50, 0.02]], SR: [[25, 0.01], [50, 0.02], [100, 0.05], [250, 0.10], [500, 0.20], [Infinity, 0.50]] }` (je Eintrag: Obergrenze in Heimwährung, Schritt; `null` = nie kaufen); `stufeRelativ(symbol, kursHeimwaehrung)` sucht den Schritt und teilt ihn durch den Kurs. Wichtig: `kursHolen()` speichert heute nur den Dollar-Kurs (Bericht vom 19. Dezember), also zuerst den Heimwährungs-Kurs mitspeichern. In `js/strategie.js`, `kaufCheckliste()`: `pr("Preisschritt klein genug (höchstens " + (langfristig ? "1" : "0,4") + " %)", rel <= grenze, (rel * 100).toFixed(2) + " %")`. Für Hongkong-Werte über HK$ 50 und Tokio ausserhalb TOPIX 500 bis zur Nachprüfung den Schritt aus den Tagesdaten schätzen (kleinster Unterschied zwischen zwei Schlusskursen der letzten 60 Tage).

### 2. Hongkong: nur noch acht Paketgrössen, Wechsel bis etwa Mai 2027 (Ergänzung zu Platz 3)

- **Was:** HKEX hat die über 40 möglichen Paketgrössen auf **acht** gekürzt: 1, 50, 100, 500, 1'000, 2'000, 5'000 und 10'000 Aktien (200 ist **nicht** dabei). Ein Paket soll mindestens HK$ 1'000 wert sein (vorher HK$ 2'000) und bei Paketen über 100 Aktien höchstens HK$ 50'000. Phase 1 lief ab 2. Juli 2026; in Phase 2 müssen alle Firmen innerhalb von 6 Monaten nach dem Umstieg auf Aktien ohne Papier-Urkunde (Start 16. November 2026) eine der acht Grössen wählen ([The Standard](https://www.thestandard.com.hk/finance/article/336001/HKEX-to-standardise-board-lot-units-to-eight-options-and-cut-board-lot-value-floor-guidance-to-1000), [HKEX-Schlussbericht Juni 2026](https://www.hkex.com.hk/-/media/HKEX-Market/News/Market-Consultations/2016-Present/December-2025-Board-Lot-Framework-Enhancements/Conclusions-Jun-2026/cp202606cc.pdf), [HKEX-Mitteilung](https://www.hkex.com.hk/News/Market-Communications/2026/260630news)).
- **Was das für A&T heisst:** Gute Nachricht: Pakete werden kleiner (eine Halal-Aktie in Hongkong kostet bald oft nur noch HK$ 1'000 bis 5'000, also grob CHF 100 bis 500 pro Paket). Schlechte Nachricht: Wenn eine Firma die Paketgrösse wechselt, können alte Bestände zu **Restposten** (weniger als ein Paket) werden. Restposten verkauft man in Hongkong nur mit Abschlag; ein automatischer Restposten-Handel kommt frühestens im **dritten Quartal 2027** ([HKEX](https://www.hkex.com.hk/News/Market-Communications/2026/260630news)).
- **Gewinn und Risiko:** kein Gewinn-Signal, aber Schutz vor unverkäuflichen Resten. Grösse: klein, solange A&T in Hongkong wenig hält (63 Aktien auf der Halal-Liste).
- **Automatisierung:** voll, wenn die Paketgrösse aus einer Quelle kommt (Yahoo liefert sie nicht; in Frage kommen die HKEX-Wertpapierliste oder später die Saxo-Instrumentdaten).
- **Bauplan für A&T:** in `js/welt.js`, `HANDELSEINHEIT` (Bauplan vom 19. Dezember) für `.HK` nicht fest eintragen, sondern `{ HK: "pro Aktie" }` und eine Tabelle `HK_PAKETE = { "0700.HK": 100, ... }` mit Datum `stand: "2026-12-20"`; bis Juni 2027 jeden Monat neu laden. Neue Regel in `js/depot.js`, `orderAufgeben()`: Beim Verkauf in Hongkong immer **ganze Pakete** verkaufen; wenn nach einem Wechsel ein Rest bleibt, Rest im Depot markieren (`restposten: true`) und nicht automatisch verkaufen.

### 3. Mondneujahr 2027: Feiertage für Jakarta, Seoul, Kuala Lumpur und Singapur (Ergänzung zu Platz 8)

- **Was:** Die Feiertags-Bremse („2 Börsentage vor einer Schliessung von 3 oder mehr Tagen keine neuen Käufe“) braucht die Daten.
- **Belege:**
  - **Jakarta:** Laut Kalender der BEI für 2027 nur **ein** freier Börsentag zum Mondneujahr, **Freitag 5. Februar 2027** (Feiertag selbst am Samstag, 6. Februar). Mit dem Wochenende sind das 3 Tage ohne Handel ([Fortune IDN](https://www.fortuneidn.com/market/kalender-libur-bei-2027-d7w02-00-yyq45-qs381g), [IDX Channel](https://www.idxchannel.com/market-news/dear-investor-ini-kalender-libur-bursa-efek-indonesia-2027/all)). Weiter im Kalender: 24. und 31. Dezember 2027 geschlossen.
  - **Seoul:** Seollal vom 6. bis 9. Februar 2027 (Ersatz-Feiertag 9. Februar). Die Börse ist darum **wahrscheinlich Montag 8. und Dienstag 9. Februar** zu; die amtliche KRX-Mitteilung fehlt noch ([Sedaily](https://en.sedaily.com/news/2026/06/29/south-korea-to-have-119-holidays-in-2027-under-five-day), [Office Holidays](https://www.officeholidays.com/holidays/south-korea/korean-new-year)).
  - **Kuala Lumpur:** Feiertag 6. und 7. Februar 2027 (Wochenende); die Mitteilung der Bursa kommt erst kurz vorher (2026 kam sie am 11. Februar, [The Star](https://www.thestar.com.my/business/business-news/2026/02/11/bursa-malaysia-closed-for-cny-holiday-on-feb-17-18)). Wahrscheinlich ist **Montag 8. Februar** zu (Ersatztag), nicht bestätigt ([Office Holidays](https://www.officeholidays.com/holidays/malaysia/chinese-new-year)).
  - **Singapur:** Ersatz-Feiertag Montag 8. Februar 2027 ([publicholidays.sg](https://publicholidays.sg/?p=87)).
- **Folgerung:** In Jakarta, Seoul, Kuala Lumpur und Singapur gibt es zum Mondneujahr 2027 wahrscheinlich **nur 3 Tage ohne Handel** (mit Wochenende). Nach der eigenen Regel ab 3 Tagen greift die Bremse knapp: **Jakarta 3. und 4. Februar, Seoul und Kuala Lumpur 4. und 5. Februar keine neuen Käufe**. Bestehende Positionen nicht deswegen verkaufen (wie gestern).
- **Bauplan für A&T:** in `js/welt.js`, Liste `SCHLIESSUNGEN_2027` (Bauplan vom 11. Dezember) ergänzen: `{ boerse: "JK", von: "2027-02-05", bis: "2027-02-07" }`, `{ boerse: "KS", von: "2027-02-06", bis: "2027-02-09", sicher: false }`, `{ boerse: "KL", von: "2027-02-06", bis: "2027-02-08", sicher: false }`; Einträge mit `sicher: false` Anfang Februar automatisch als Aufgabe „amtlich nachprüfen“ anzeigen.

### 4. Bremse: keine Kurzfrist-Käufe, wenn die Analysten sehr uneinig sind (nur Labor, USA)

- **Was:** Wenn die Gewinn-Schätzungen der Analysten für das laufende Jahr weit auseinander liegen (hoch minus tief, geteilt durch den Durchschnitt), keine neue Kurzfrist-Position eröffnen.
- **Warum halal:** nur eine Kauf-Bremse; keine Leerverkäufe nötig. Gerade hier liegt der Teil des Effekts, den ein Halal-Anleger nutzen kann: Der Minderertrag entsteht laut der Theorie, weil Pessimisten die überbewertete Aktie nicht leer verkaufen können. Wer nicht leer verkauft, kann nur **meiden**.
- **Belege:** Original: Aktien mit der grössten Uneinigkeit brachten in den USA 9,48 % pro Jahr weniger als die mit der kleinsten, am stärksten bei kleinen Firmen und bei Aktien, die im letzten Jahr schlecht liefen ([Diether, Malloy & Scherbina, Journal of Finance 2002](https://www.kellogg.northwestern.edu/faculty/mcdonald/ftp/practicum/papers/dms3.pdf)). International: schwächer; in den USA und einigen Ländern Europas vorhanden, aber stark gehäuft um das Platzen der Technologie-Blase 2000 bis 2002 ([Leippold & Lohre, Journal of Empirical Finance 2014](https://ideas.repec.org/a/eee/empfin/v29y2014icp331-342.html)). **Gegenbeleg:** Nach der Finanzkrise 2008 ist der Effekt deutlich schwächer geworden ([Cambridge Repository](https://www.repository.cam.ac.uk/handle/1810/305502)); ein Teil des Signals stammt wohl aus der Rechenweise, nicht aus der Uneinigkeit selbst ([PolyU](https://ira.lib.polyu.edu.hk/bitstream/10397/70811/1/a0801-n18_MS_Dispersion_PolyU.pdf)). Neue Variante mit Maschinen-Prognosen findet den Effekt vor allem bei Aktien, die teuer leer zu verkaufen sind ([Bali u. a., NBER](https://www.nber.org/system/files/working_papers/w31583/revisions/w31583.rev1.pdf)). Viele Effekte schrumpfen ohne Kleinst-Firmen stark ([Hou, Xue & Zhang](https://www.nber.org/papers/w23394.pdf)).
- **Gewinn und Risiko:** ehrlich klein. Wenn überhaupt, spart die Bremse ein paar Zehntelprozent pro Jahr bei den kleineren US-Aktien. Risiko: Überschneidung mit bestehenden Bremsen (MAX-Filter, Rummel-Aktien, Quartalszahlen-Bremse); darum nur im Labor messen. Nur sinnvoll bei mindestens 3 Analysten.
- **Automatisierung:** voll, wenn Yahoo die Analysten-Schätzungen liefert. Yahoo zeigt auf der Seite „Analysis“ pro Aktie die Anzahl Analysten, den Durchschnitt, die tiefste und die höchste Schätzung ([Yahoo Finance](https://sg.finance.yahoo.com/quote/E/analysis/)); die Felder im Modul `earningsTrend` sind **nicht amtlich beschrieben** und vor dem Bauen nachzuprüfen.
- **Bauplan für A&T:** im KI-Gehirn (`js/labor.js`) ein viertes Werkzeug `analysten_abfragen` (Symbol → `{ anzahl, schnitt, tief, hoch }` für das laufende Jahr); in `js/strategie.js` eine Funktion `uneinigkeit(a) { return a.anzahl >= 3 && Math.abs(a.schnitt) > 0.1 ? (a.hoch - a.tief) / Math.abs(a.schnitt) : null; }`. Im Labor: Kurzfrist-Käufe in zwei Gruppen teilen (oberstes Fünftel der Uneinigkeit gegen den Rest) und 3 Monate vergleichen. Erst danach als `pr("Analysten nicht stark uneinig", ...)` in `kaufCheckliste()`.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Eröffnungs-Lücken schliessen** („Gap Fade“: nach einem Sprung über Nacht am gleichen Tag gegen den Sprung handeln). Eine grosse Arbeit für die USA 2011 bis 2024 findet zwar, dass Sprünge über Nacht oft während des Tages teilweise zurückgehen, aber vor allem bei kleinen, wenig gehandelten Aktien; der Autor hält es für eine **Eigenheit der Eröffnung, nicht für einen nutzbaren Vorteil** ([Universität Turku](https://www.utupub.fi/bitstreams/88057d2a-1ee8-4c05-9592-c535a21b502c/download)). Bei Aktien mit viel Aufmerksamkeit etwa +0,13 % über Nacht und −0,13 % am Tag ([Universität Kansas](https://kuscholarworks.ku.edu/bitstream/1808/10965/1/Koch_Paying%20Attention.pdf)), weniger als die Kosten. Nach Quartalszahlen ist der Sprung meist echte Information ([arXiv](https://arxiv.org/pdf/2601.08962)). Verworfen. Bestätigt aber zwei bestehende Regeln: keine Käufe in der ersten Stunde (Platz 3) und Kurssprung nur mit Grund (Platz 7).
- **Schwankungsarme Halal-Aktien als eigener Topf** („Low Volatility“): In Malaysia schlugen schwankungsarme Scharia-Aktien den normalen Markt, aber **nicht den Scharia-Index** ([Hussin u. a. 2018, über UCT](https://open.uct.ac.za/bitstreams/03e6e814-f879-4bc6-9282-4ee5587656fa/download), [HRMARS](https://hrmars.com/papers_submitted/7756/heuristic-based-low-volatility-portfolio-for-retail-investors-in-malaysian-stock-market.pdf)). Für A&T, das ohnehin nur Halal-Aktien hält, kein Vorteil. Verworfen.
- **Aufnahme in einen Scharia-Index als Kauf-Signal (USA, Golf):** Für den Dow-Jones-Islamic-Index und die Golf-Version gibt es Kurs-Reaktionen bei Aufnahme und Streichung ([MPRA](https://mpra.ub.uni-muenchen.de/12728/1/MPRA_paper_12728.pdf), [Emerald, IJIF](https://emerald.com/insight/content/doi/10.1108/IJIF-02-2021-0038/full/html)), aber keine Studie zum S&P 500 Shariah und keine freie Quelle mit den Änderungs-Terminen. Zurückgestellt (Malaysia-Version steht seit 8. Dezember im Labor).
- **Indonesien:** Stand 17. Dezember weiter **kein Entscheid** zu den Grenzen ab 1. Januar 2027; bis 31. Dezember gilt die untere Grenze von 7 % ([Bisnis.com](https://market.bisnis.com/read/20261216/7/2029987/bei-tengah-review-kebijakan-ara-arb-diumumkan-akhir-2026), [EmitenNews](https://emitennews.com/news/beiojk-masih-kaji-ara-arb-2027-bisa-simetris-atau-kembali-asimetris), [Metro TV](https://www.metrotvnews.com/read/b1oC68Xr-bei-masih-kaji-kebijakan-auto-rejection-untuk-2027)). Platz 2 bleibt wie gestern (schlechtester Fall 35 %).

### Konkurrenz: was neu ist

- **Wahed, Musaffa, Islamicly:** keine neue Funktion im Dezember 2026 gefunden. **Zoya:** neben dem Zakat-Rechner (gestern) gibt es **Zoya Direct** (eigenes Depot, das einen Index nachbildet, „Direct Indexing“) und eine Anbindung an den kanadischen Broker Questrade ([Zoya-Blog](https://blog.zoya.finance/ar/tag/zoya-news)); Datum nicht gefunden.
- **Robinhood:** seit 27. Mai 2026 „Agentic Trading“ (fremde KI-Programme dürfen im Konto handeln, zuerst nur Aktien) und seit 29. September 2026 eigene „Robinhood Agents“, die Strategien bauen und automatisch handeln ([Axios](https://www.axios.com/2026/05/27/robinhood-ai-trading-credit-card), [Fortune](https://fortune.com/2026/09/29/robinhood-trading-agents-hood-openai-anthropic/)). Für Schweizer Kunden ohne Bedeutung (kein Konto in der Schweiz), aber es zeigt: Ein KI-Autopilot wie in A&T wird bei grossen Brokern zum Standard. Der Unterschied von A&T bleibt der **Halal-Filter vor jedem Auftrag** und die Bremsen in diesem Bericht.
- **Composer:** Übernahme durch **SoFi bestätigt** ([The Paypers](https://thepaypers.com/mergers-aquisitions-and-investments/news/sofi-acquires-ai-startup-composer-to-democratise-trading-strategies)); bisher (19. Dezember) als „nicht bestätigt“ geführt.
- **Wichtig für A&T:** Keiner der Konkurrenten mit KI-Handel prüft Kursstufen oder Paketgrössen ausserhalb der USA; alle handeln vor allem US-Aktien mit Bruchteilen.

---

### Ausserhalb der Börse

#### 5. Passap-Strickmaschinen (E6000, Duomatic 80) aus Nachlässen, geprüft verkaufen oder als Ersatzteile (schwach belegt)

- **Was:** Passap (Madag, Dübendorf) baute Strickmaschinen, die in vielen Schweizer Haushalten stehen. Nur die elektronische **E6000** (vor allem mit Farbwechsler) ist ganz wertvoll; ältere **Duomatic**-Maschinen bringen meist wenig, ihre **Ersatzteile** (Nadeln, Schlitten, Fadenspanner) verkaufen sich aber laufend.
- **Warum halal:** echte Ware, Werkzeug für Handarbeit; Zustand („nur eingeschaltet, nicht geprüft“) ehrlich angeben.
- **Belege:** eBay.de **verkauft**: E6000 mit 4-Farben-Wechsler, gereinigt und geprüft, USD 1'599 (grob CHF 1'280), Datum unklar ([eBay](https://www.ebay.de/itm/286679417898)). Angebote E6000 in den USA USD 1'100 bis 1'700 ([eBay.com](https://www.ebay.com/t/Passap-E6000-In-Knitting-Machines/28146/bn_7022466611)). Duomatic 80 mit Motor, überholt: **Angebot** EUR 899 ([eBay](https://www.ebay.de/itm/226990123899)); Duomatic im Schnitt nur etwa EUR 96 (Vergleichsseite, veraltet, [gebraucht-kaufen.de](https://gebraucht-kaufen.de/strickmaschine-passap-duomatic)). Ersatzteile **verkauft**: Nadel-Satz USD 16, Fadenspanner USD 38; ein britischer Händler meldet 89 und 197 verkaufte Stück einzelner Teile ([eBay.co.uk](https://www.ebay.co.uk/shop/passap-e6000)). Ricardo-Preise nicht gefunden.
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 200 bis 700 pro E6000**, wenn der Einkauf unter CHF 300 gelingt; Duomatic eher **CHF 50 bis 200** über Teile. Risiko: Elektronik der E6000 (Konsole) schwer prüfbar; Gewicht (über 20 kg) macht Versand ins Ausland teuer; seltene Funde.
- **Automatisierung:** gespeicherte Suchen („Passap“, „Strickmaschine Nachlass“, „E6000“, „Duomatic“); Preis-Prüfung gegen verkaufte eBay-Stücke; Prüfen, Fotos und Zerlegen Handarbeit.
- **Bauplan für A&T:** `js/occasion.js` (geplant), `EINKAUF_LIMITEN` `{ kategorie: "Handarbeit", modell: "Passap E6000 (mit Konsole)", maxEinkaufCHF: 300, verkauftCHF: 1100, status: "beobachten" }` und `{ modell: "Passap Duomatic (Teile)", maxEinkaufCHF: 60, teileVerkauf: true }`.

#### 6. Nagra-Tonbandgeräte (Kudelski, Cheseaux) aus Nachlässen von Filmern und Radioleuten (mit Halal-Vorbehalt)

- **Was:** Tragbare Nagra-Geräte (III, 4.2, IV-S, E, SN) aus der Schweiz waren das Standard-Gerät für Filmton und Radio-Reportagen. Sie werden von Sammlern und Tonleuten weltweit gesucht.
- **Warum halal (mit Vorbehalt):** Das Gerät ist ein Aufnahme-Werkzeug (Film, Reportage, Sprache). Viele Käufer nutzen es aber zum Musikhören; dazu gilt dieselbe Frage an einen Gelehrten wie bei den Revox-Geräten (Bericht vom 14. Dezember).
- **Belege:** Ricardo-**Angebot**: Nagra 4.2 mit Pilot und 2 Spulen CHF 1'250 ([Ricardo](https://www.ricardo.ch/de/s/tonband/)). Catawiki **verkauft**: Nagra III (braucht neue Riemen und Einstellung) EUR 440, Nagra E EUR 400, Nagra IV-SJ mit Mikrofonen EUR 8'673 (Datum unklar) ([Catawiki](https://www.catawiki.com/de/l/75420205-nagra-3), [Catawiki](https://www.catawiki.com/en/l/99045927-kudelski-nagra-e-portable-tape-recorder)). eBay **verkauft** Nagra III GBP 850 (Jahr unklar) ([eBay](https://www.ebay.de/itm/205596590953)). Händler-**Angebote** IV-S bis EUR 16'500 sind nicht der Marktpreis ([Audio-Markt](https://www.audio-markt.de/en/market/nagra-professional-nagra-iv-s-qgb-2783947773)).
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 200 bis 1'000 pro Gerät**, bei IV-S mit Zubehör mehr; seltene Funde. Risiko: Revision teuer und nur bei wenigen Fachleuten; der Preis hängt stark am Modell (III und E deutlich billiger als IV-S).
- **Automatisierung:** gespeicherte Suchen („Nagra“, „Kudelski“, „Tonbandgerät Nachlass Film“) und Hifishark als Preis-Alarm (Bericht vom 14. Dezember, [Hifishark](https://hifishark.com/model/nagra-iv-s)); Rest Handarbeit.
- **Bauplan für A&T:** `EINKAUF_LIMITEN` `{ kategorie: "Audio", modell: "Nagra IV-S / 4.2", maxEinkaufCHF: 800, verkauftCHF: 1800, halalVorbehalt: "Musik", status: "beobachten" }`; Nagra III und E mit `maxEinkaufCHF: 200`.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Landi-Stühle (Hans Coray, 1938) | Alte Stücke bringen gut Geld (Dorotheum: 6 Stühle EUR 2'304; Artcurial: 1 Stuhl EUR 1'324; Christie's: 2 Stühle CHF 5'760 im Jahr 2012, [Dorotheum](https://fahrzeuge.dorotheum.com/en/l/6866695), [Artcurial](https://www.artcurial.com/en/sales/6524/lots/36-a), [art.salon](https://art.salon/artwork/hans-coray_two-landi-chairs_AID17030)), aber Vitra stellt den Stuhl neu her ([Vitra](https://vitra.com/en-us/product/landi-chair)) und es gibt viele Nachbauten. Alt und neu sicher zu unterscheiden braucht Fachwissen (Täuschungs-Risiko). |
| SBB-Bahnhofsuhren (Mondaine, Mobatime) | Gebrauchte Mondaine-Uhren auf eBay meist EUR 13 bis 149, neu EUR 168 bis 339; echte Mobatime-Bahnhofsuhren ohne verkaufte Preise gefunden ([eBay](https://ebay.de/b/Schweizer-Bahnhofsuhr/bn_7005744442)). Zu wenig Abstand. |
| Kern-Aarau-Reisszeuge (Zirkel-Sets) | verkauft etwa GBP 18, Angebote USD 30 bis 99 ([eBay](https://www.ebay.de/itm/326636635773)); zu wenig pro Stück. |

### Für die nächste Nacht offen

- **Dringend:** amtliche Mitteilung der BEI zu den Indonesien-Grenzen ab 1. Januar 2027 (kommt bis 31. Dezember).
- Ob die Hongkong-Phase 2 der Preisschritte (HK$ 0.005 zwischen 0.50 und 10) am 3. August 2026 wirklich gestartet ist; Schritte unter HK$ 0.50 und über HK$ 50.
- Tokio: Schritt-Tabelle für Firmen ausserhalb des TOPIX 500; welche der 53 Japan-Aktien der Halal-Liste im TOPIX 500 sind.
- Amtliche Tabelle der Bursa Malaysia (ob iOCBC noch stimmt); wie viele Malaysia-Aktien der Halal-Liste unter RM 2.50 kosten.
- Ob Taiwan die Senkung über NT$ 1'000 (von 5 auf 1) beschlossen hat.
- Amtliche Feiertage 2027 von KRX, Bursa Malaysia und SGX zum Mondneujahr.
- Ob Yahoo `earningsTrend` (tief, hoch, Anzahl) für US-Aktien zuverlässig liefert; ob es für `.KL`, `.SR` Schätzungen gibt.
- Weiterhin offen: Paketgrössen der 63 Hongkong-Aktien, Korea-Handelseinheit, Saxo-Standard-Wahl bei Bezugsrechten, AAOIFI-Normen Nr. 21 und 42, ESTV-Liste „Begrenzungen 2026“, Gelehrten-Fragen (Musik bei HiFi und Nagra, Ihtikar bei Klimageräten).

---

## Nacht vom 19. Dezember 2026 (achtzehnte Suche)

Rund 35 Suchen. Schwerpunkte: **Handelseinheiten** (wie viele Aktien man an einer Börse mindestens kaufen muss) und **Kursstufen** (kleinster erlaubter Preisschritt) pro Börse, beides in keinem früheren Bericht behandelt; **Nachprüfung der Indonesien-Grenzen von gestern** (mit Korrektur); Quartalszahlen in **Saudi-Arabien**; **Mondneujahr 2027** und die bestehende Feiertags-Bremse; dazu neue Schweizer Nischen ausserhalb der Börse (Hermes-Schreibmaschinen, Bolex-Filmkameras, Bergeon-Uhrmacherwerkzeug, Laurastar, V-ZUG, Tourismus-Plakate):
- **Börse:** Bisnis.com, Kontan, EmitenNews, Katadata, Fortune IDN, Investortrust, Detik, IDX Channel (Indonesien), JPX, HKEX (Board-Lot-Reform), Clearstream, CFA Institute, Interactive Brokers, IDX, BCA Sekuritas, Mandiri Sekuritas, Saudi Exchange, TWSE, TPEx, Focus Taiwan, FSMOne, iOCBC, RHB, NYSE, Nasdaq, Quarterly Review of Economics and Finance, Applied Financial Economics, Brunel University, Emerald (IJIMEFM), Frontiers, IG, UBS, Saxo.
- **Konkurrenz:** Wahed, Zoya, Musaffa, Islamicly, Composer, Alpaca, eToro.
- **Ausserhalb der Börse:** eBay.de, eBay.com, Ricardo, Catawiki, Leitz Photographica Auction, Kamerastore, Dobiaschofsky, Bilanz, Fust, Kaufland, Galaxus.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk keine Seite zum Öffnen zu (abgewiesen: bura.brunel.ac.uk). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei Preisen steht, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Umrechnung: Euro 0,94 Franken, Dollar 0,80 Franken.

**App-Code:** Diese Nacht wurde kein App-Code geändert. Die Baupläne beziehen sich auf den Stand von `claude/epic-hypatia-7apja5`. Nachgeprüft im Code: `orderAufgeben()` in `js/depot.js` (etwa Zeile 576) rundet jede Anzahl auf 4 Nachkommastellen, und `orderRegeln()` (etwa Zeile 531) sagt ausdrücklich „Bruchteile wie 0.25 sind erlaubt“, **an jeder Börse**. `kursHolen()` in `js/welt.js` (etwa Zeile 87 bis 101) rechnet jeden Kurs sofort in Dollar um und speichert den Kurs in der Heimwährung nicht. Darum weiss A&T heute weder, dass man in Tokio, Kuala Lumpur oder Jakarta nur ganze Pakete von 100 Aktien kaufen kann, noch wie gross ein Preisschritt im Verhältnis zum Kurs ist.

### Wichtigste Erkenntnis zuerst

**Erstens, Korrektur zu gestern:** Die Börse Jakarta (BEI/IDX) hat am **16. Dezember 2026** bestritten, dass die Grenzen ab 1. Januar 2027 sicher wieder gleich gross nach oben und unten sind. Der Entscheid fällt zusammen mit der Aufsicht OJK und wird **vor dem 31. Dezember 2026** veröffentlicht; es kann auch bei ungleichen Grenzen bleiben. Die Zahlen 35/25/20 % von gestern stammen aus Plänen vom September. A&T soll darum beide Fälle kennen und bis zur Mitteilung mit dem schlechteren rechnen.

**Zweitens:** Das Übungs-Depot ist bei Aktien ausserhalb der USA **zu optimistisch**, weil es Bruchteile erlaubt. In Tokio, Malaysia und Indonesien muss man immer **100 Aktien** auf einmal kaufen, in Taiwan normal **1'000** (kleinere Mengen nur im eigenen Markt für Restposten), in Hongkong legt jede Firma ihre eigene Paketgrösse fest. IBKR erlaubt Bruchteile nur in den USA, Kanada und Europa. Strategien, die im Labor mit 0,37 Aktien von Toyota gut aussehen, lassen sich echt nicht umsetzen.

**Drittens:** Bei billigen Aktien in Malaysia und Indonesien ist schon **ein einziger Preisschritt** oft 1 % des Kurses oder mehr. Wer kauft und wieder verkauft, zahlt dann mindestens diesen Schritt als versteckte Kosten. Eine einfache **Kursstufen-Bremse** spart hier wahrscheinlich mehr Geld als manches neue Kauf-Signal.

Diese Nacht wieder **kein starkes neues Kauf-Signal**. Am besten belegt ist eine Labor-Idee für Saudi-Arabien (Punkt 4).

---

### 1. Indonesien: Grenzen ab 1. Januar 2027 noch offen (Korrektur zu Platz 2)

- **Was:** Die Tabelle `KURSGRENZEN` aus dem Bauplan von gestern bekommt für Jakarta (`.JK`) zwei Varianten und einen Schalter. Bis die offizielle Mitteilung da ist, nimmt A&T für die **Positionsgrösse** den schlechtesten Fall (bis 35 % Sturz an einem Tag möglich) und für das **Übungs-Depot** die heute geltende Regel.
- **Belege:** Verlauf nach Zeitungen: Ab **28. September 2026** untere Grenze 15 % für Aktien über Rp 10, Aktien von Rp 1 bis Rp 10 dürfen nur um Rp 1 steigen oder fallen ([Katadata](https://katadata.co.id/amp/finansial/bursa/6ab0fe985f085/harga-minimum-saham-jadi-rp-1-mulai-pekan-depan-auto-rejection-disesuaikan), [Detik](https://finance.detik.com/bursa-dan-valas/d-8672776/saham-rp-1-mulai-berlaku)); ab **19./20. Oktober** befristet 7 % (Bericht vom 18. Dezember). Am **16. Dezember** bestritt der Handelsdirektor der BEI, dass die gleichen Grenzen ab Januar fest beschlossen seien; Mitteilung „vor dem 31. Dezember 2026“ ([Kontan](https://investasi.kontan.co.id/news/auto-rejection-dikabarkan-bakal-kembali-simetris-mulai-januari-2027-bei-bantah), [Bisnis.com](https://market.bisnis.com/read/20261216/7/2029987/bei-tengah-review-kebijakan-ara-arb-diumumkan-akhir-2026), [EmitenNews](https://emitennews.com/news/beiojk-masih-kaji-ara-arb-2027-bisa-simetris-atau-kembali-asimetris), [Investortrust](https://investortrust.id/market/125812/indonesia-stock-exchange-holds-off-on-2027-stock-price-limits-pending-ojk-review)). Die Quellen sind sich auch bei der Stufe Rp 50 bis 200 nicht einig (35 % oder 15 %).
- **Gewinn und Risiko:** kein Gewinn, sondern Schutz vor zu grossen Positionen in einer Zeit mit unklaren Regeln.
- **Bauplan für A&T:** `js/welt.js`: `KURSGRENZEN.JK = { bis2026: { unten: 0.07 }, ab2027: null, schlimmsterFall: 0.35 }`; `sprungRisiko(symbol)` nimmt bei `ab2027 === null` den `schlimmsterFall`. Morgenprüfung (`pilotPruefung("morgen")` in `js/autopilot.js`): ab 2. Januar 2027 eine Notiz „Indonesien-Grenzen 2027 prüfen und eintragen“, bis jemand `ab2027` gesetzt hat. **Die nächste Nacht soll die Mitteilung suchen.**

### 2. Handelseinheiten pro Börse: nur ganze Pakete kaufen (Ergänzung zu Platz 3)

- **Was:** A&T rundet jede Kauf- und Verkaufsmenge auf die kleinste handelbare Einheit der Börse ab (Handelseinheit, englisch „board lot“ oder „trading unit“). Ist das Geld für ein ganzes Paket zu wenig oder würde ein Paket die Risiko-Grenze sprengen, kauft A&T diese Aktie **nicht** und nimmt die nächste. Beim Verkauf bleiben nie Reste unter einer Einheit übrig (Reste lassen sich nur schlecht und mit Abschlag verkaufen).
- **Warum halal:** reine Ausführungs-Regel für normale Kassa-Käufe.
- **Belege (Regeln):**

  | Börse | Kleinste Einheit | Beleg |
  | --- | --- | --- |
  | Tokio (`.T`) | **100 Aktien**, nach den Kotierungsregeln nicht änderbar; die Börse bittet die Firmen, das Mindest-Investment auf etwa ¥ 100'000 zu senken (im Schnitt etwa ¥ 200'000, also grob CHF 1'000) | [JPX](https://www.jpx.co.jp/english/equities/improvements/unit/index.html), [Nippon.com](https://nippon.com/en/news/yjj2025042400482/tse-to-ask-firms-to-lower-minimum-trading-unit-to-100-000-yen.html) |
  | Kuala Lumpur (`.KL`) | **100 Aktien** | [FSMOne](https://support.fsmone.com.my/hc/en-us/articles/9978114654479-What-is-the-minimum-board-lot-size-for-the-different-exchanges) |
  | Jakarta (`.JK`) | **100 Aktien** (1 Lot) seit 2014; kleinere Mengen nur im Verhandlungs-Markt, wenn jemand Gegenpartei ist | [IDX](https://www.idx.id/en/products-services/trading-hours-and-mechanism/), [Mandiri Sekuritas](https://www.mandirisekuritas.co.id/en/siaran-pers-artikel/artikel/1-lot-saham-berapa-lembar) |
  | Hongkong (`.HK`) | **je nach Firma** (heute über 40 verschiedene Grössen); Reform auf 8 Grössen (1, 50, 100, 500, 1'000, 2'000, 5'000, 10'000), Paketwert HKD 1'000 bis 50'000; Phase 1 seit 2. Juli 2026 nur für neue Firmen, Phase 2 noch ohne Datum. Restposten unter einem Paket handeln meist **1 bis 5 % unter dem Kurs** | [HKEX Schlussfolgerungen Juni 2026](https://www.hkex.com.hk/-/media/HKEX-Market/News/Market-Consultations/2016-Present/December-2025-Board-Lot-Framework-Enhancements/Conclusions-Jun-2026/cp202606cc.pdf), [The Standard](https://www.thestandard.com.hk/finance/article/336001/HKEX-to-standardise-board-lot-units-to-eight-options-and-cut-board-lot-value-floor-guidance-to-1000), [Clearstream](https://clearstream.com/clearstream-en/securities-services/market-coverage/asia-pacific/hong-kong/1281166!addToPrintBasket), [IBKR](https://ibkb.interactivebrokers.com/article/4418) |
  | Taiwan (`.TW`) | **1'000 Aktien**; kleinere Mengen im eigenen Restposten-Handel während des Tages (seit Oktober 2020, seit 7. Dezember 2026 schon ab 9:00 Uhr, ab 5. Juli 2027 Abgleich jede Sekunde); Umstellung auf 1 Aktie wird geprüft | [TPEx](https://www.tpex.org.tw/en-us/mainboard/trading/rules/odd-lot.html), [Focus Taiwan](https://focustaiwan.tw/business/202612070017), [CNA über Washinmura](https://aeo.washinmura.jp/ai/cna/en/news/2026-04-21-taiwan-stock-exchange-considering-1-shar) |
  | Riad (`.SR`) | **1 Aktie** | [Saudi Exchange](https://www.saudiexchange.sa/wps/portal/saudiexchange/rules-guidance/capital-market-overview) |
  | Seoul (`.KS`) | 1 Aktie (**nicht nachgeprüft**) | – |
  | USA, Kanada, Europa | Bruchteile bei IBKR möglich (nur Aktien aus einer Liste) | [IBKR](https://www.interactivebrokers.com/support/faq/content/fractional-share-trading-1163260722) |

- **Gegenbelege:** keine; die Regeln sind fest. Offen ist, ob Saxo irgendwo Bruchteile erlaubt (nicht gefunden) und welche Paketgrösse jede der 63 Hongkong-Aktien hat (Yahoo liefert sie nicht).
- **Gewinn und Risiko:** **Kein neuer Gewinn**, sondern ehrliche Labor-Zahlen. Bei 100'000 Startgeld und höchstens 8 Positionen (`STRATEGIE.maxPositionen` in `js/strategie.js`) sind etwa 12'500 pro Position geplant; ein Paket von 100 teuren Tokio-Aktien kann darüber liegen, ein Paket von 1'000 Taiwan-Aktien zu TWD 1'000 kostet etwa TWD 1 Mio. (grob CHF 25'000). Solche Aktien fallen dann weg. Eigene Schätzung: Der Rest-Bargeld-Anteil durch Abrunden steigt um 1 bis 3 % des Handelsgeldes.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/welt.js`: `HANDELSEINHEIT = { T: 100, KL: 100, JK: 100, TW: 1000, TWO: 1000, SR: 1, KS: 1, KQ: 1, HK: null }` und `function einheit(symbol) { var b = boerseVon(symbol); return b === "US" ? 0.0001 : (HANDELSEINHEIT[b] !== undefined ? HANDELSEINHEIT[b] : 1); }`. Für Hongkong `null` = unbekannt: kein Kauf, bis die Paketgrösse in der Halal-Liste steht (Feld `h.lot`).
  - `js/depot.js`, `orderAufgeben()`: statt `Math.floor(anzahl * 10000) / 10000` → `var e = einheit(symbol); anzahl = Math.floor(anzahl / e) * e;`. Ist danach `anzahl === 0`, Meldung „Ein ganzes Paket (" + e + " Stück) ist zu teuer oder sprengt die Risiko-Grenze“.
  - `js/depot.js`, `anzahlNachRisiko()`: genauso auf Einheiten abrunden, nicht auf 4 Nachkommastellen. `orderRegeln()`: Satz „Bruchteile sind erlaubt“ nur noch für US-Aktien.
  - `js/depot.js`, Teilverkauf (etwa Zeile 994, `haelfte`): auf ganze Einheiten runden; Rest unter einer Einheit nie entstehen lassen.
  - `js/labor.js`: Kennzahl „Käufe wegen Handelseinheit ausgelassen“ pro Börse.

### 3. Kursstufen-Bremse: keine Aktien, bei denen ein Preisschritt zu teuer ist (Ergänzung zu Platz 3)

- **Was:** Jede Börse hat einen kleinsten Preisschritt (Kursstufe, englisch „tick size“). Bei billigen Aktien ist dieser Schritt im Verhältnis zum Kurs gross. Die Spanne zwischen Kauf- und Verkaufskurs ist mindestens ein Schritt, oft mehr. A&T rechnet vor jedem Kauf `Schritt ÷ Kurs` und kauft nicht, wenn das über **0,4 %** liegt (dann kostet allein die Spanne für Kauf und Verkauf zusammen fast 1 %).
- **Warum halal:** reine Kosten-Regel.
- **Belege:**
  - **Malaysia:** Schritt RM 0,005 unter RM 1, RM 0,01 von RM 1 bis 9,99, RM 0,02 von RM 10 bis 99,98, RM 0,10 ab RM 100 ([iOCBC](https://iocbc.com/research/market-information-malaysia.html), [FSMOne](https://support.fsmone.com.my/hc/en-us/articles/9978153922703-What-are-the-minimum-bid-sizes-for-BURSA), [RHB](https://www.rhbtradesmart.com/stock-exchanges-malaysia.html)). Beispiel: Aktie zu RM 0,40 → ein Schritt = **1,25 %**; zu RM 1,05 → 0,95 %; zu RM 9,90 → 0,10 %.
  - **Indonesien:** Rp 1 unter Rp 200, Rp 2 bis Rp 500, Rp 5 bis Rp 2'000, Rp 10 bis Rp 5'000, Rp 25 darüber (Regel von 2016, für 2026 nicht offiziell nachgeprüft) ([Fortune IDN](https://www.fortuneidn.com/market/luky/mengenal-fraksi-harga-saham-dalam-investasi-arti-dan-fungsi), [Gotrade](https://www.heygotrade.com/id/edukasi/fraksi-harga-saham/)). Beispiel: Aktie zu Rp 520 → ein Schritt = **0,96 %**; zu Rp 1'950 → 0,26 %. Seit 28. September 2026 dürfen Aktien bis **Rp 1** fallen; Fachleute warnen, dass ein Schritt dann einen sehr grossen Prozent-Sprung macht ([Katadata](https://katadata.co.id/amp/finansial/bursa/6ab9b7b693815/implementasi-harga-minimum-saham-rp1-berlaku-apa-yang-perlu-dicermati-investor), [Indonesia Business Post](https://indonesiabusinesspost.com/7397/markets-and-finance/idx-lowers-minimum-share-price-to-rp1-from-rp50-starting-september-28)).
  - **Allgemein:** Aktien, deren Spanne fast immer genau einen Schritt beträgt („tick constrained“), haben künstlich hohe Handelskosten ([NYSE](https://www.nyse.com/publicdocs/Tick_Constrained_Stocks.pdf), [Nasdaq](https://www.nasdaq.com/articles/why-ticks-matter)). In Indonesien sank nach kleineren Schritten die angezeigte Menge im Orderbuch vor allem bei billigen Aktien ([Unmer](https://jurnal.unmer.ac.id/index.php/jkdp/article/download/7402/pdf)); in Taiwan sanken nach kleineren Schritten die Kosten vor allem bei billigen, viel gehandelten Aktien ([NCCU](https://ah.lib.nccu.edu.tw/bitstream/140.119/61656/1/191201.pdf)).
  - **Indonesien, Sonder-Brett:** Aktien auf dem „Papan Pemantauan Khusus“ (Sonder-Beobachtungs-Brett, Handel nur in Auktionen, englisch „full call auction“) bleiben unter anderem bei einem **verweigerten Prüfungsurteil** des Revisors dort; 92 Aktien kamen am 28. September 2026 davon weg ([Bisnis.com](https://market.bisnis.com/read/20260928/7/2007687/bei-ubah-ketentuan-papan-pemantauan-khusus-fca-berlaku-hari-ini-289), [Katadata](https://katadata.co.id/finansial/bursa/6ab88bb98f54a/bei-keluarkan-92-saham-dari-fca-picu-volatilitas-saat-harga-bawah-rp-1-berlaku)). Solche Aktien nie kaufen.
- **Gegenbelege:** Ich fand keine Studie, die direkt zeigt, dass Aktien mit grossem Schritt **schlechtere Renditen** bringen; der Beleg betrifft nur die Kosten. Bei sehr viel gehandelten billigen Aktien kann die Spanne genau einen Schritt betragen und trotzdem gut handelbar sein; die Bremse lässt dann einige gute Aktien aus.
- **Gewinn und Risiko:** eigene grobe Schätzung: bei betroffenen Käufen **0,5 bis 2 % weniger Kosten pro Kauf und Verkauf**; wie viele der 848 Malaysia- und 617 Indonesien-Aktien betroffen sind, ist nicht gezählt (viele Malaysia-Aktien kosten unter RM 1). Kein Risiko ausser verpassten Chancen.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/welt.js`, `kursHolen()`: vor der Umrechnung `kursLokal: q.c` (Kurs in Heimwährung) im Cache-Objekt `c` mitspeichern.
  - `js/welt.js`: `KURSSTUFEN = { KL: [[1, 0.005], [10, 0.01], [100, 0.02], [Infinity, 0.10]], JK: [[200, 1], [500, 2], [2000, 5], [5000, 10], [Infinity, 25]] }` und `function stufeRelativ(symbol, kursLokal)` → Schritt ÷ Kurs. Für weitere Börsen (Tokio, Hongkong, Taiwan, Riad) die Tabellen nachtragen, bis dahin `null` (keine Bremse).
  - `js/strategie.js`, `kaufCheckliste()`: neuer Punkt `pr("Preisschritt klein genug (höchstens 0,4 % des Kurses)", r === null || r <= 0.004, r === null ? "" : (r * 100).toFixed(2) + " %")`. Die Liste hat dann 21 Punkte; der Text „20-Punkte-Prüfung“ in `kaufCheckliste()` und in den Lehren muss angepasst werden.
  - Indonesien: Aktien unter Rp 200 oder mit Vermerk Sonder-Brett nie kaufen (Feld `h.fca` in der Halal-Liste, Pflege von Hand, bis eine Datenquelle gefunden ist).

### 4. Saudi-Arabien: nach guten Quartalszahlen nicht zu früh aufgeben, nach schlechten nicht in Panik verkaufen (nur Labor)

- **Was:** An der Börse Riad (`.SR`, 381 Aktien auf der Halal-Liste) gibt es kaum Analysten-Schätzungen. Darum misst A&T die Überraschung am **gleichen Quartal des Vorjahres** (Gewinn höher oder tiefer). Nach einer klar guten Meldung bekommt die Aktie **20 Börsentage einen Pluspunkt** (der Kurs steigt oft erst nach den ersten 5 Tagen richtig). Nach einer schlechten Meldung mit starkem Sturz verkauft A&T in den ersten 5 Tagen **nicht ohne Stop-Grund** (der Kurs dreht oft wieder).
- **Warum halal:** normales Kauf-Signal und Halte-Regel für Aktien der Halal-Liste.
- **Belege:**
  - Alzahrani & Skerratt (2010): Der Saudi-Markt reagiert auf gute Nachrichten in den ersten 5 Tagen zu schwach, danach verstärkt sich die Reaktion über Wochen (Drift nach Quartalszahlen, englisch „post-earnings announcement drift“). Auf schlechte Nachrichten reagiert er in den ersten 5 Tagen zu stark und dreht danach. Erklärung: viele Kleinanleger, keine Analysten ([IDEAS](https://ideas.repec.org/a/ids/ijmefi/v3y2010i4p338-358.html), [Brunel-Arbeitspapier](https://bura.brunel.ac.uk/handle/2438/5110)).
  - Syed & Bajwa (2018): deutliche Über-Renditen und Drift nach Quartalszahlen in Saudi-Arabien, gemessen gegen das Vorjahres-Quartal ([Emerald, IJIMEFM](https://emerald.com/insight/content/doi/10.1108/IMEFM-02-2017-0044/full/html)).
- **Gegenbelege:** Beide Studien sind alt (vor der Öffnung für ausländische Anleger 2015 und vor der Aufnahme in die MSCI-Schwellenländer 2019); seither handeln mehr Profis, und der Vorteil ist vermutlich kleiner. Die Grösse der Über-Rendite stand nicht in den Zusammenfassungen (Volltext gesperrt). Die Studien zu Dividenden-Erhöhungen in Saudi-Arabien zeigen eher eine sofortige Reaktion und mögliche Vorab-Lecks, also nichts, was A&T noch nutzen kann ([Frontiers 2025](https://www.frontiersin.org/articles/10.3389/fams.2025.1574134/full)).
- **Gewinn und Risiko:** eigene vorsichtige Schätzung **0 bis 3 % pro Jahr** mehr auf dem Saudi-Teil. Risiko: Die Tageslimits von ±10 % (Bericht vom 18. Dezember) verzögern die Reaktion zusätzlich; Kosten und Quellensteuer (5 % auf Dividenden, Bericht vom 17. Dezember) beachten.
- **Automatisierung:** voll, wenn die Daten kommen. **Offen:** ob Yahoo für `.SR` die Quartalsgewinne (`earnings` oder `incomeStatementHistoryQuarterly`) liefert; sonst Argaam oder die Saudi-Exchange-Seite über das KI-Gehirn.
- **Bauplan für A&T:** KI-Gehirn-Route `/abo/quartal?symbol=XXXX.SR` (Gewinn dieses Quartals und des Vorjahres-Quartals, Datum der Meldung). `js/labor.js`: Labor-Gruppe „Saudi-Drift ja/nein“ für 3 Monate. `js/depot.js`, `kandidaten()`: Pluspunkt `saudiDrift` 20 Börsentage ab Meldung, nur wenn Gewinn mindestens 20 % über dem Vorjahres-Quartal und Kurs-Reaktion der ersten 2 Tage positiv. Erst nach einem guten Labor-Ergebnis in die `kaufCheckliste()`.

### 5. Mondneujahr 2027: Feiertags-Bremse genauer machen (Ergänzung zu Platz 8)

- **Was:** Die Bremse „2 Börsentage vor einer Schliessung von 3 oder mehr Tagen nicht kaufen“ bleibt für **neue** Käufe. Neu: A&T **verkauft** vor dem Mondneujahr (chinesisches Neujahr) keine bestehenden Positionen nur wegen der Schliessung, denn in den Tagen davor waren die Kurse in Asien eher stark. Die Daten 2027 eintragen.
- **Belege:** In China, Hongkong, Japan, Malaysia, Südkorea und Taiwan gab es 1999 bis 2012 eine deutlich positive Rendite vor dem Mondneujahr ([Yuan & Gupta, Quarterly Review of Economics and Finance 2014](https://ideas.repec.org/a/eee/quaeco/v54y2014i4p529-537.html)). In Hongkong liegt der Effekt auf **4 Börsentagen**: 3 vor und 1 nach dem Feiertag ([McGuinness & Harris, Applied Financial Economics 2011](https://ideas.repec.org/a/taf/apfiec/v21y2011i13p917-929.html), [McGuinness 2005](https://ideas.repec.org/a/taf/apfiec/v15y2005i16p1107-1123.html)). Malaysia 2001 bis 2010: höhere Renditen um Weihnachten und Mondneujahr ([Wong & Lim 2016](https://ideas.repec.org/a/ibn/ijbmjn/v11y2016i2p274.html)).
- **Gegenbelege:** Als **Kauf-Signal** schon am 11. Dezember verworfen (nur Daten bis 2012, neuere Tests mit viel Rauschen). In Vietnam kein Effekt nach dem Feiertag ([MDPI 2025](https://mdpi.com/1911-8074/18/8/448)). Darum nur: nicht verkaufen, nicht extra kaufen.
- **Daten 2027:** Hongkong am **5. Februar** nur Vormittag, geschlossen am **8. und 9. Februar** (6. und 7. sind Wochenende) ([Financecalendar](https://www.financecalendar.com/event/hkex-lunar-new-year-s-eve-half-day-trading-2027-early-close/), [The Standard](https://www.thestandard.com.hk/news/article/332145/Hong-Kongs-2027-public-holidays-revealed-A-complete-guide-to-maximizing-your-annual-leave)). Taiwan: staatliche Feiertage **4. bis 10. Februar**, Börse laut Bericht 9 Tage zu (genaue Tage offen) ([UDN](https://money.udn.com/money/story/5607/9296993), [Honichi](https://honichi.com/news/2026/06/01/taiwan-holidays-2027/)). Malaysia, Indonesien, Südkorea, Singapur: **nicht gefunden**, vor dem Bauen auf den Börsen-Seiten nachsehen.
- **Bauplan für A&T:** `js/welt.js`, `BOERSEN_FEIERTAGE` (Bauplan vom 11. Dezember): `HK: ["2027-02-05h", "2027-02-08", "2027-02-09"]`, `TW: ["2027-02-04", … "2027-02-10"]` (Tage nach der TWSE-Liste ergänzen). In `regelnPruefen()` (`js/depot.js`) sicherstellen, dass kein Verkauf mit dem Grund „Börse bald zu“ entsteht.

### 6. Kapitalmassnahmen: Ohne Wahl verfallen Bezugsrechte oft (Antwort auf die offene Frage von gestern)

- Was Saxo ohne Wahl tut, fand ich nicht. Saxo schreibt nur, dass die Bank für Verluste aus Kapitalmassnahmen nicht haftet und der Kunde die Unterlagen selbst lesen soll ([Saxo](https://www.home.saxo/pl-pl/rates-and-conditions/stocks/trading-conditions)). Bei IG ist die Standard-Wahl ausdrücklich „nichts tun und verfallen lassen“ ([IG](https://www.ig.com/en/help-and-support/articles/565012-what-happens-to-my-shares-position-if-a-company-offers-a-rights-issue)), bei UBS hängt sie vom Ereignis ab ([UBS](https://www.ubs.com/sg/en/wealthmanagement/digital-banking/faq/corporate-actions.html)). **Folge für A&T:** Die Kapitalmassnahmen-Wache (Platz 3) muss immer aktiv wählen und darf sich nie auf die Standard-Wahl verlassen.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Dividenden-Erhöhungen in Saudi-Arabien:** positive Reaktion am Tag der Meldung, Hinweise auf Vorab-Lecks ([Frontiers 2025](https://www.frontiersin.org/articles/10.3389/fams.2025.1574134/full), [Saudi-Dissertation](https://drepo.sdl.edu.sa/items/958ef606-e3dd-4ec8-a0d3-5b69b5016386)); kein Weiterlaufen belegt, also nichts für A&T.
- **Wenige Hongkong-Aktien halten, um bei Bezugsrechten Extra-Aktien zu bekommen** (alter Trick mit Restposten, [SCMP](https://www.scmp.com/article/995231/shun-tak-issue-puts-focus-odd-lots)): Ausnützen einer Lücke, Restposten schwer verkäuflich. Verworfen.
- **Mondneujahr als Kauf-Signal:** bleibt verworfen (Punkt 5).

### Konkurrenz: was neu ist

- **Wahed, Musaffa, Islamicly, eToro:** keine neue Handels-Funktion im Dezember 2026 gefunden. **Zoya** liest jetzt Depots bei Brokern automatisch ein und rechnet die Zakat (Pflichtabgabe) für das ganze Depot, mit Spende über Every.org ([Zoya-Blog](https://blog.zoya.finance/a-new-way-to-calculate-and-give-zakat-on-zoya)); kein Gewinn-Bezug, aber eine Idee für den Bereich Zakat in A&T.
- **Composer:** Eine Testseite schreibt, Composer gehöre seit 2026 SoFi und erlaube neuen Konten keine Optionen mehr ([Money Crashers](https://www.moneycrashers.com/composer-review/)); **nicht bestätigt**. Ohne Bedeutung für A&T (Optionen sind ohnehin verboten).
- **Wichtig für A&T:** Keiner der Halal-Konkurrenten erwähnt Handelseinheiten oder Kursstufen, weil fast alle nur US-Aktien mit Bruchteilen anbieten. A&T handelt in Asien und am Golf und muss das selbst lösen.

---

### Ausserhalb der Börse

#### 7. Hermes-Schreibmaschinen (Paillard, Yverdon) in der Schweiz kaufen, international verkaufen (schwach belegt)

- **Was:** Tragbare Schreibmaschinen Hermes Baby, Hermes 3000 und Hermes Media aus Brockenhäusern, Nachlässen und Ricardo günstig kaufen, reinigen, Farbband ersetzen und auf eBay ins Ausland verkaufen. Gesucht sind funktionierende Geräte **mit Koffer**, besondere Farben (Mintgrün), kursive Schrift und Tastaturen für den Käufer (QWERTY für die USA und Grossbritannien, QWERTZ für Deutschland und Österreich).
- **Warum halal:** echte Ware, Zustand und Tastatur offen angeben.
- **Belege:** Ricardo-**Angebote**: Hermes Baby mit Koffer CHF 150 (Sofortkauf), Hermes Baby mit Schweizer Tastatur bei CHF 2 mit einem Gebot, Hermes 2000 CHF 5 ohne Gebot ([Ricardo](https://www.ricardo.ch/de/s/hermes/)). eBay **verkauft**: Hermes 3000 mit Koffer USD 270 und USD 400; Hermes Baby USD 150; Sonderausgabe Mintgrün kursiv USD 390; weisse Hermes Baby aus Brasilien USD 600 ([eBay.de-Suche](https://www.ebay.de/itm/197654159039), Zusammenfassung mehrerer verkaufter Stücke). Ein Hermes Baby mit Koffer ging in Grossbritannien auch für nur GBP 49.99 weg.
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 50 bis 200 pro Maschine** nach Gebühren und Versand. Risiko: schwer (Versand ins Ausland teuer, nicht nachgeprüft), Bruch beim Versand, Ersatzteile; viele Geräte bringen nur CHF 50 bis 100.
- **Automatisierung:** gespeicherte Suchen („Hermes Baby“, „Hermes 3000“, „Schreibmaschine Koffer Nachlass“); Preis-Prüfung gegen verkaufte eBay-Stücke; Reinigung und Versand Handarbeit.
- **Bauplan für A&T:** `js/occasion.js` (geplant), `EINKAUF_LIMITEN` `{ kategorie: "Büro", modell: "Hermes Baby / 3000 mit Koffer", maxEinkaufCHF: 60, verkauftCHF: 250, versandAusland: true, status: "beobachten" }`; in `auslandPreis()` (Bauplan vom 6. Dezember) die Tastatur als Feld mitgeben.

#### 8. Bolex-H16-Filmkameras (16 mm) aus Nachlässen, nicht die 8-mm-Modelle (schwach belegt)

- **Was:** Unter den vielen alten Bolex-Kameras (Paillard-Bolex, Sainte-Croix) nur die **H16** (vor allem H16 Reflex und Rex mit Switar-Objektiven) kaufen. 8-mm- und Super-8-Modelle sind fast wertlos. Verkauf an Filmschulen und Filmer über eBay, Catawiki oder Kamerastore.
- **Warum halal:** echte Ware; Kamera als Werkzeug.
- **Belege:** 8 mm: Ricardo-Angebot Bolex 8SL CHF 45, Catawiki **verkauft** Bolex H8 EUR 110 und Bolex 155 Super 8 EUR 35 ([Ricardo](https://www.ricardo.ch/de/a/bolex-paillard-modell-8sl-1315011840/), [Catawiki](https://www.catawiki.com/de/l/102943846-bolex-h8)). H16 Reflex: Leitz-Auktion Zuschlag **EUR 384** (Schätzung EUR 400 bis 600) ([Leitz](https://www.leitz-auction.com/en/Bolex-H16-Reflex/AI-20-13037)); Kamerastore verkauft geprüft für CHF 968 ([Kamerastore](https://kamerastore.com/products/bolex-h16-reflex)); eBay **verkauft** von GBP 343 (defekt) bis USD 1'600 (Rex-1 mit Zubehör) und USD 3'499 (Rex 5 mit Switar-Zoom) ([eBay](https://www.ebay.de/itm/226775497245)).
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 150 bis 600 pro H16**, wenn der Einkauf unter CHF 300 gelingt; seltene Funde. Risiko: Federwerk und Verschluss nur von Fachleuten prüfbar, Revision teuer; viele Angebote sind hoch angesetzte Händlerpreise.
- **Automatisierung:** gespeicherte Suchen („Bolex H16“, „Bolex Reflex“, „Switar“) mit Ausschluss „8mm“, „Super 8“; Rest Handarbeit.
- **Bauplan für A&T:** `EINKAUF_LIMITEN` `{ kategorie: "Kameras", modell: "Bolex H16 / Reflex / Rex", ausschluss: ["8mm", "Super 8", "H8", "C8"], maxEinkaufCHF: 300, verkauftCHF: 700, status: "beobachten" }`.

#### 9. Bergeon-Uhrmacherwerkzeug aus Nachlässen einzeln verkaufen (schwach belegt)

- **Was:** Werkzeug-Nachlässe von Uhrmachern (Jura, Biel, Basel) kaufen und die Marken-Stücke (Bergeon, Horotec) einzeln verkaufen; namenloses Werkzeug als Posten.
- **Warum halal:** echte Ware; keine Uhren (Uhren-Handel wurde am 2. Dezember wegen Fälschungen verworfen).
- **Belege (meist Angebote):** gebrauchter Bergeon-Koffer 7817 USD 249 gegen USD 1'499 neu; Bergeon-Werkzeug für Pendeluhren aus einem Uhrmacher-Nachlass **verkauft** USD 1'000; gemischter alter Nachlass-Posten **verkauft** USD 231; namenlose Posten nur einige Zehn Dollar ([eBay](https://www.ebay.com/itm/156657300841), [eBay Bergeon](https://www.ebay.com/b/Bergeon-Pocket-Watch-Tools-and-Parts/10324/bn_57329724)).
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 100 bis 500 pro Nachlass**, viel Sortier- und Fotoarbeit; Nachlässe sind selten. Risiko: Fachwissen nötig, um wertvolle Spezialwerkzeuge zu erkennen.
- **Automatisierung:** gespeicherte Suchen („Uhrmacher Werkzeug Nachlass“, „Bergeon“, „Uhrmacherdrehbank“); Rest Handarbeit.
- **Bauplan für A&T:** `EINKAUF_LIMITEN` `{ kategorie: "Werkzeug", modell: "Uhrmacher-Nachlass (Bergeon)", maxEinkaufCHF: 200, status: "beobachten" }`.

#### Kleine Ergänzung: Laurastar-Bügelsysteme (Beifang)

- Ricardo-Angebote: Laurastar Lift CHF 140 ohne Gebot, Laurastar Smart U CHF 650 bis 860 ([Ricardo](https://www.ricardo.ch/de/b/laurastar/)); neu Lift Xtra etwa EUR 499 bis 599 ([Kaufland](https://www.kaufland.de/c/buegeleisen/laurastar/~10821/ref-21=60673/), [MediaMarkt](https://www.mediamarkt.at/de/product/_laurastar-dampfb%C3%BCgelstation-lift-xtra-titanium-1751119.html)). Fust verkauft selbst Occasionen mit Garantie ([Fust](https://www.fust.ch/haushalt/buegeln-naehen/dampfbuegelstation-buegelstation/laurastar-occasion-lift-xtra-aluminium-/p/IP549179OCC)), das drückt die Preise. Nur als zusätzliche gespeicherte Suche „Laurastar Smart“ mit Limit CHF 300.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| V-ZUG-Einbaugeräte (Combi-Steam) aus Renovationen | Ausbau und Einbau brauchen einen Elektriker, die Schweizer Norm 55 cm passt fast nur in der Schweiz; Ricardo-Angebote CHF 450 bis 975, nur das teure Gerät eindeutig neu, keine verkauften Preise ([Ricardo](https://www.ricardo.ch/de/s/steamer/)). |
| Alte Schweizer Tourismus-Plakate | Wert hängt an Grafiker, Zustand und Echtheit; Nachdrucke schwer zu erkennen (Täuschungs-Risiko); Zuschläge oft unter der Schätzung (z. B. Mürren: Schätzung CHF 2'400, Zuschlag CHF 1'400) ([Dobiaschofsky](https://dobiaschofsky.com/g279.html), [Bilanz](https://www.bilanz.ch/archiv/plakate-am-nerv-der-zeit/jdsc0tj)). Viel Kapital pro Stück, Gelehrten-Frage zu Bildern von Lebewesen. |
| Bolex-8-mm- und Super-8-Kameras | verkauft nur EUR 35 bis 110 (siehe Punkt 8). |
| Laurastar als eigenes Geschäft | Fust verkauft Occasionen mit Garantie, Abstand unklar (siehe oben). |

### Für die nächste Nacht offen

- **Dringend:** offizielle Mitteilung der BEI zu den Grenzen ab 1. Januar 2027 (kommt bis 31. Dezember).
- Paketgrössen der 63 Hongkong-Aktien der Halal-Liste (Quelle mit Paketgrösse pro Aktie, z. B. HKEX-Wertpapierliste); Datum von Phase 2 der Board-Lot-Reform.
- Kursstufen-Tabellen für Tokio, Hongkong, Taiwan, Riad; ob die Indonesien-Tabelle von 2016 noch gilt; wie viele Halal-Aktien in Malaysia unter RM 1 kosten (aus der Halal-Liste und Yahoo zählen).
- Korea: Handelseinheit nachprüfen; ob Saxo irgendwo Bruchteile erlaubt.
- Börsen-Feiertage zum Mondneujahr 2027 für Malaysia, Indonesien, Südkorea, Singapur und die genauen Tage in Taiwan.
- Ob Yahoo für `.SR` Quartalsgewinne liefert; Volltext Alzahrani & Skerratt (Grösse der Drift).
- Weiterhin offen: JPX-Tabelle der Tageslimits (Ausweitungs-Regeln), Saxo-Standard-Wahl bei Bezugsrechten, AAOIFI-Normen Nr. 21 und 42, HKEX-Südwärts-Daten, ESTV-Liste „Begrenzungen 2026“, Yahoo `exDividendDate` für `.KL`, `.JK`, `.SR`, Gelehrten-Fragen (Musik bei HiFi, Ihtikar bei Klimageräten, Sukuk, Bezugsrechte, Bilder auf Plakaten), Netzwerk-Freigabe für bura.brunel.ac.uk, developer.saxobank.com, estv.admin.ch, ideas.repec.org, ricardo.ch.

---

## Nacht vom 18. Dezember 2026 (siebzehnte Suche)

Rund 40 Suchen. Schwerpunkte: **Kursgrenzen pro Börse** (bisher in keinem Bericht behandelt, dringend wegen einer Regeländerung in Indonesien am 1. Januar 2027), **Kapitalmassnahmen** (Bezugsrechte, Übernahme-Angebote, Wahl-Dividenden) und wie man sie über eine Schnittstelle automatisch erledigt, **Geldflüsse aus China nach Hongkong**, dazu neue Nischen ausserhalb der Börse (Oldtimer-Traktoren, Freitag-Taschen, Stromerzeuger, Netzwerk-Geräte, Europaletten, Brennholz, Schulranzen):
- **Börse:** Bursa Efek Indonesia (über Bisnis.com, Kontan, Katadata, Stockbit, BCA Sekuritas, RRI), Saudi Exchange, JPX, KRX, TPEx, Universität Gadjah Mada (UGM), NYCU Taiwan, PLOS One, Springer, SAGE, Pacific-Basin Finance Journal, HKEX, Review of Finance, International Review of Finance, AUT, ECGI, Tilburg, S&P Global, Saxo Developer-Portal, IBKR, UBS, IG, AAOIFI (über die State Bank of Pakistan), Journal of Accounting Research, Journal of Finance, FDIC, Warwick, Korea Times, Man Group.
- **Konkurrenz:** Wahed, Musaffa, Trade Republic, eToro, Robinhood.
- **Ausserhalb der Börse:** Ricardo, Tutti, eBay.de, eBay.com, landwirt.com, classic-trader, truckscout24, maschinensucher, Freitag, Kleinanzeigen, industrie-fachwissen, TechTarget, Hornbach, Destatis (über ms-aktuell), SRF.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk keine Seite zum Öffnen zu (abgewiesen: developer.saxobank.com). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei Preisen steht, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Umrechnung: Euro 0,94 Franken.

**App-Code:** Diese Nacht wurde kein App-Code geändert. Die Baupläne beziehen sich auf den Stand von `claude/epic-hypatia-7apja5`. Nachgeprüft im Code: Die Stop-Prüfung in `js/depot.js` (Schleife nach `stopBerechnen()`, etwa Zeile 985 bis 1012) verkauft im Übungs-Depot sofort zum aktuellen Kurs, sobald `k <= s.stop`. Sie weiss nichts davon, dass eine Börse an einem Tag gar nicht tiefer handeln lässt oder dass am Tageslimit oft niemand kauft. Die Halal-Liste enthält 617 Aktien aus Indonesien (`.JK`), 848 aus Malaysia (`.KL`), 381 aus Saudi-Arabien (`.SR`), 63 aus Hongkong (`.HK`), 49 aus Taiwan (`.TW`), 32 aus Korea (`.KS`).

### Wichtigste Erkenntnis zuerst

**Erstens, dringend: Indonesien ändert in 2 Wochen die Tagesgrenze nach unten.** Die Börse Jakarta (IDX) lässt eine Aktie seit dem 19./20. Oktober 2026 an einem Tag höchstens **7 %** fallen (untere Grenze, auf Indonesisch „Auto Rejection Bawah“, ARB). Ab dem **1. Januar 2027** soll die Grenze wieder gleich gross sein wie nach oben, also je nach Kurs **bis 35 %, 25 % oder 20 %** an einem Tag. Für A&T heisst das: Ein Stop-Loss bei Indonesien-Aktien (617 auf der Liste) kann ab Januar an einem schlechten Tag viel tiefer ausgeführt werden als heute. Und schon heute ist das Übungs-Depot zu optimistisch: Es verkauft am Stop sofort, obwohl am unteren Limit im echten Handel oft niemand kauft. Die Testergebnisse im Labor sind darum für `.JK`, `.SR` und `.TW` geschönt. Das ist kein neuer Gewinn, sondern verhindert, dass A&T eine Strategie für gut hält, die echt Geld verliert.

**Zweitens:** Bei **Kapitalmassnahmen** (Bezugsrechte bei Kapitalerhöhungen, Übernahme-Angebote in bar, Wahl zwischen Dividende in bar oder in Aktien) muss der Besitzer selbst entscheiden. Wer nichts tut, verliert oft Geld: In Finnland verloren Kleinanleger 1995 bis 2002 mindestens **EUR 9,9 Millionen**, weil sie Bezugsrechte verfallen liessen, zu billig verkauften oder zu früh ausübten. Die **Saxo OpenAPI** hat dafür eigene Schnittstellen (Ereignisse abfragen, Wahl abgeben, Dauer-Anweisungen). A&T kann das also vollautomatisch erledigen, was keiner der Halal-Konkurrenten bietet.

**Drittens:** Diese Nacht kein starkes neues **Kauf-Signal** an der Börse. Die beste neue Idee (Kauf von Hongkong-Aktien, die Anleger aus Festland-China stark kaufen) ist nur mit einer Long-Short-Rechnung belegt und nur fürs Labor.

---

### 1. Kursgrenzen pro Börse ins Übungs-Depot und in den Stop-Loss einbauen (Ergänzung zu Platz 2)

- **Was:** Viele Börsen der Halal-Liste begrenzen, wie stark eine Aktie an einem Tag steigen oder fallen darf (Tageslimit, englisch „daily price limit“). A&T soll diese Grenzen kennen und drei Dinge tun:
  1. **Übungs-Depot ehrlich machen:** Liegt der Kurs am unteren Limit, gilt ein Stop-Verkauf im Übungs-Depot als **nicht ausgeführt** und wird am nächsten Börsentag zur Eröffnung neu versucht. So sieht das Labor die echten Verluste.
  2. **Risiko vor dem Kauf rechnen:** Die Positionsgrösse nach Risiko (Platz 2) soll nicht nur den Stop-Abstand nehmen, sondern bei Börsen mit weiter Grenze auch den möglichen Sprung über den Stop hinaus (Indonesien ab 2027 bis 35 %, Malaysia 30 %, Korea 30 %). Bei `.JK` darum ab 1. Januar 2027 kleinere Einzelpositionen.
  3. **Taiwan (`.TW`):** Schliesst eine Aktie, die A&T besitzt, genau am **oberen** Limit, verkauft A&T an diesem Tag nicht (auch nicht für das Gewinnziel), sondern frühestens zur Eröffnung am nächsten Tag. Schliesst sie am **unteren** Limit, verkauft A&T zur nächsten Eröffnung, ohne auf eine Erholung zu warten.
- **Warum halal:** Nur Ausführungs-Regeln für normale Kassa-Käufe und -Verkäufe. Kein Hebel, keine Leerverkäufe.
- **Belege:**
  - **Indonesien:** IDX senkte die untere Grenze ab dem 19./20. Oktober 2026 bis 31. Dezember 2026 auf **7 %**, die obere Grenze bleibt **35 %** (Kurs IDR 11 bis 200), **25 %** (über 200 bis 5'000) und **20 %** (über 5'000) ([Bisnis.com](https://market.bisnis.com/read/20261019/7/2013651/bei-pangkas-batas-auto-rejection-bawah-arb-jadi-asimetris-7), [RRI](https://rri.co.id/en/business/2823614/idx-applies-7-percent-asymmetric-lower-limit-rule-until-year-end), [BCA Sekuritas](https://bcasekuritas.co.id/en/latest-news/news/bei-sesuaikan-batas-bawah-auto-rejection-efek-bersifat-ekuitas)). Ab **1. Januar 2027** sollen obere und untere Grenze gleich sein ([Kontan](https://investasi.kontan.co.id/news/bei-berencana-berlakukan-auto-rejection-simetris-mulai-1-januari-2027), [Katadata: ARB bis 35 %](https://katadata.co.id/finansial/bursa/6ab10d458e4d5/bei-ubah-aturan-auto-rejection-batas-arb-makin-lebar-jadi-35-mulai-2027), [Stockbit](https://snips.stockbit.com/snips-terbaru/-bei-ubah-klasifikasi-auto-rejection-per-28-september-2026-arb-simetris-per-2027), [EmitenNews](https://emitennews.com/news/bei-ungkap-alasan-pencabutan-arb-asimetris-15-mulai-1-januari-2027)). **Die genauen Prozente ab 2027 sind nur aus Zeitungen belegt**, die offizielle Mitteilung der IDX vor dem Bauen lesen.
  - **Saudi-Arabien:** ±10 % zum Vortages-Schluss, bei neuen Aktien ±30 % an den ersten drei Tagen ([Saudi Exchange](https://www.saudiexchange.sa/wps/portal/saudiexchange/rules-guidance)). **Malaysia:** sehr weite Grenze von etwa 30 % ([Massey-Studie](https://mro.massey.ac.nz/bitstreams/ec600020-6ee8-455f-985f-3fc63d67587a/download), [Moomoo Malaysia](https://moomoo.com/my/support/topic9_45)). **Tokio:** feste Yen-Beträge je nach Kurs, die bei mehreren Limit-Tagen erweitert werden ([JPX](https://www.jpx.co.jp/english/equities/trading/domestic/06.html)). **Korea:** 30 % ([KRX](https://global.krx.co.kr/contents/GLB/06/0602/0602010201/GLB0602010201T5.jsp)). **Taiwan:** 10 % seit 2015 (vorher 7 %) ([SAGE 2025](https://sage.cnpereading.com/doi/10.1177/21582440251367806)).
  - **Weiterlaufen nach einem Limit-Tag:** In Taiwan lief der Kurs nach einem Schluss am Limit am nächsten Morgen in **über 80 %** der Fälle in die gleiche Richtung weiter (1996 bis 2005, [NYCU](https://ir.lib.nycu.edu.tw/bitstream/11536/107881/1/10239863-01904-222.pdf)). In China ist Weiterlaufen am nächsten Tag viel häufiger als Umkehr, vor allem nach Tagen am unteren Limit (2000 bis 2011, [PLOS One](https://pmc.ncbi.nlm.nih.gov/articles/PMC4395215)). Eine andere Taiwan-Studie findet Weiterlaufen über Nacht, aber Umkehr am Tag danach ([Springer](https://link.springer.com/doi/10.1007/s12197-009-9075-5)).
- **Gegenbelege:** Die Taiwan-Zahlen sind alt (vor der Erweiterung auf 10 % im Jahr 2015). Für Indonesien gibt es nur Masterarbeiten zur Wirkung der Grenzen, mit gemischten Ergebnissen ([UGM](https://etd.repository.ugm.ac.id/home/detail_pencarian_downloadfiles/1492849)). Für Malaysia und Saudi-Arabien fand ich keine Studie zum Weiterlaufen nach Limit-Tagen (zum Saudi-Limit schon im Bericht vom 12. Dezember: nur schwache Belege).
- **Gewinn und Risiko:** Punkt 1 und 2 bringen **keinen direkten Gewinn**, sondern ehrliche Labor-Zahlen und weniger böse Überraschungen. Bei Stop-Abständen von 5 bis 12 % kann ein einziger Tag mit −20 % in Indonesien einen Verlust verdoppeln. Punkt 3 (Taiwan) ist ein kleiner Ausführungs-Vorteil bei nur 49 Aktien, eigene grobe Schätzung: einige Zehntel Prozent pro betroffenem Verkauf, selten.
- **Automatisierung:** voll. Die Grenzen sind feste Regeln; der Vortages-Schluss kommt schon heute aus Yahoo.
- **Bauplan für A&T:**
  - `js/welt.js`: neue Tabelle `KURSGRENZEN = { JK: { bis: "2026-12-31", unten: 0.07, oben: [[200, 0.35], [5000, 0.25], [Infinity, 0.20]] }, JK2027: { ab: "2027-01-01", gleich: true }, SR: { unten: 0.10, oben: 0.10 }, KL: { unten: 0.30, oben: 0.30 }, KS: { unten: 0.30, oben: 0.30 }, TW: { unten: 0.10, oben: 0.10 } }` und Funktion `amLimit(symbol, kurs, vortag)` → `"oben"`, `"unten"` oder `null` (mit 0,3 % Spielraum). Für Tokio (`.T`) zuerst die Yen-Tabelle der JPX eintragen, bis dahin `null`.
  - `js/depot.js`, Stop-Schleife nach `stopBerechnen()`: vor `orderAufgeben(sym, "verkauf", …)` prüfen `if (amLimit(sym, k, vortag) === "unten") { p.stopWartet = heuteISO(); meldungen.push(sym + ": unteres Tageslimit, Verkauf morgen zur Eröffnung"); continue; }`. Am nächsten Börsentag wird `p.stopWartet` zuerst verkauft. Für `.TW` beim Gewinnziel: `if (amLimit(sym, k, vortag) === "oben") continue;`.
  - `js/depot.js`, Positionsgrösse (Platz 2): `risikoProAktie = Math.max(stopAbstand, sprungRisiko(symbol))` mit `sprungRisiko()` = halbe Tagesgrenze der Börse (Indonesien ab 2027 also etwa 10 bis 17 %).
  - `js/labor.js`: Kennzahl „Stops am Limit verschoben“ pro Börse, damit man sieht, wie oft es passiert.

### 2. Kapitalmassnahmen-Wache: Bezugsrechte, Übernahme-Angebote und Wahl-Dividenden nie verpassen (Ergänzung zu Platz 3)

- **Was:** Manchmal muss der Aktionär selbst wählen (freiwillige Kapitalmassnahme, englisch „voluntary corporate action“):
  - **Bezugsrechte** (englisch „rights“): Bei einer Kapitalerhöhung darf jeder Aktionär neue Aktien unter dem Börsenkurs kaufen. Das Recht hat einen Wert. Wer weder ausübt noch verkauft, verliert ihn.
  - **Übernahme-Angebot in bar:** Die Idee „Ziel-Aktie kaufen und Angebot annehmen“ (Bericht vom 11. Dezember) funktioniert nur, wenn jemand das Angebot auch **annimmt**.
  - **Wahl-Dividende** (englisch „scrip dividend“): Die Firma zahlt in bar oder in neuen Aktien. Der Preis der Aktien wird am Ex-Tag festgelegt, gewählt werden darf meist 1 bis 4 Wochen später. Das ist eine kleine Gratis-Wahlmöglichkeit: Ist der Kurs bis dahin gestiegen, Aktien nehmen, sonst bar.
  A&T fragt jeden Tag die offenen Ereignisse ab und wählt nach festen Regeln: Bezugsrechte bei Aktien, die A&T weiter halten will und deren Verlauf gut ist, ausüben, sonst **verkaufen, nie verfallen lassen**; Übernahme-Angebote in bar annehmen, wenn der Kurs unter dem Angebot liegt; bei Wahl-Dividenden das Wertvollere wählen.
- **Warum halal:** Das Bezugsrecht ist ein Anspruch auf echte Aktien. Die AAOIFI-Norm Nr. 42 zu finanziellen Rechten erlaubt den Verkauf von Rechten gegen Geld, wenn Gharar (übermässige Unsicherheit) und Täuschung vermieden werden ([State Bank of Pakistan, AAOIFI-Normen](https://www.sbp.org.pk/ifpd/2024/C4-Annex.pdf)); der genaue Wortlaut zu Bezugsrechten fehlte in der Zusammenfassung, darum **vor dem Echtgeld einen Gelehrten fragen**. Aktien statt Bargeld bei der Wahl-Dividende ist ein normaler Aktien-Erwerb. Nur Aktien der Halal-Liste; nach einer Kapitalerhöhung mit neuen Schulden die Halal-Prüfung wiederholen.
- **Belege:**
  - Finnland 1995 bis 2002: Aktionäre verloren mindestens **EUR 9,9 Millionen** durch zu frühes Ausüben, zu billigen Verkauf oder Verfallen-Lassen; am meisten Kleinanleger mit wenig Erfahrung ([Rantapuska & Knüpfer, Review of Finance 2008](https://ideas.repec.org/a/oup/revfin/v12y2008i4p701-733.html)).
  - Australien: Kleinanleger machen nur zu etwa **60 %** mit, Institutionen zu 94 %; im Median wandern etwa 0,25 % des Börsenwerts von den Kleinanlegern zu den Institutionen ([Au Yong et al., International Review of Finance 2021](https://ideas.repec.org/a/bla/irvfin/v21y2021i3p917-944.html)). Wer nicht mitmacht, verliert im Schnitt fast 26 % des Angebotswerts (Median 5 %) an die anderen ([Xia, AUT](https://acfr.aut.ac.nz/__data/assets/pdf_file/0008/928070/Shareholder-participation-and-wealth-transfer-in-rights-offerings_Qinqin-Xia.pdf)).
  - Wahl-Dividenden: vor allem in Spanien, Frankreich und Grossbritannien (80 % aller Wahl-Dividenden 2023), die Wahl ist eine eingebaute Kaufoption ([S&P Global 2023](https://cdn.ihsmarkit.com/www/pdf/1023/Scrip-dividends-in-2023.pdf)); Firmen nutzen sie, um Bargeld zu sparen ([ECGI / Tilburg](https://www.ecgi.global/node/4592)).
  - **Schnittstelle:** Die Saxo OpenAPI hat `GET /ca/v2/events` (Ereignisse, gefiltert nach aktiv, vergangen, kommend), `PUT /ca/v2/elections` und `PUT /ca/v2/elections/bulk` (Wahl abgeben) und Dauer-Anweisungen ([Saxo Developer](https://www.developer.saxo/openapi/learn/events-elections-and-standing-instructions), [Referenz](https://www.developer.saxo/openapi/referencedocs/ca/v2/events)). Seit **1. Dezember 2026** lehnt Saxo Wahlen mit Bruchteilen bei der Anzahl ab ([Saxo geplante Änderungen](https://www.developer.saxo/openapi/releasenotes/planned-changes)). Bei IBKR muss der Kunde selbst über ein Werkzeug wählen und ist allein verantwortlich ([IBKR](https://ibkb.interactivebrokers.com/node/1070)). Bei UBS gilt ohne Anweisung die Standard-Wahl ([UBS](https://www.ubs.com/sg/en/wealthmanagement/digital-banking/faq/corporate-actions.html)).
- **Gegenbelege:** **Bezugsrechte zu kaufen** lohnt sich nicht: In Grossbritannien brachten gekaufte Rechte leicht negative Renditen, weil sie meist überteuert sind ([FMG/LSE](https://www.fmg.ac.uk/sites/default/files/publications/DP727.pdf)). Darum nur Wache für **eigene** Positionen, kein Handel mit fremden Rechten. Bei Kapitalerhöhungen fällt der Kurs ohnehin (Bremse vom 10. Dezember). In der Schweiz ist auch die Aktien-Dividende steuerbares Einkommen (Steuer-Bremse vom 17. Dezember gilt weiter).
- **Gewinn und Risiko:** Kein Kurs-Vorteil, sondern **vermiedene Verluste**. Eigene grobe Schätzung: bei einer Kapitalerhöhung mit Abschlag 5 bis 20 % auf den Kurs geht ohne Handeln etwa der Wert des Rechts verloren, oft **2 bis 10 % der Position**. Selten (wenige Fälle im Jahr bei 30 Positionen), aber dann gross. Risiko: falsche Wahl durch Programmfehler; darum zuerst nur in der Saxo-Übungs-Umgebung (SIM) und mit Meldung an den Nutzer vor jeder Wahl.
- **Automatisierung:** voll mit Saxo; mit IBKR nur halb (Meldung, Nutzer wählt im Portal).
- **Bauplan für A&T:**
  - KI-Gehirn: neue Route `/broker/ereignisse` liest `GET /ca/v2/events?EventStatus=Active` und gibt pro Ereignis `symbol`, `art` (Rights, Tender, Dividend Option), `frist`, `optionen` zurück.
  - `js/depot.js`, neue Funktion `kapitalmassnahmen()`, aufgerufen in der **Morgenprüfung** (`pilotPruefung("morgen")` in `js/autopilot.js`): Regeln wie oben, Ergebnis als `autoNotiz()`. Im Übungs-Depot (ohne Broker) wenigstens erkennen: Fällt ein Kurs über Nacht um mehr als 10 % ohne Nachricht und ohne Dividende, Hinweis „mögliche Kapitalerhöhung oder Split prüfen“, statt einen Stop auszulösen.
  - Wahl erst 2 Börsentage vor der Frist abgeben (dann ist die Wahl-Dividende am wertvollsten), immer ganze Zahlen (Saxo-Regel seit 1. Dezember 2026).
  - `js/labor.js`: Zähler „Kapitalmassnahmen erkannt / gewählt / verpasst“.

### 3. Hongkong: Aktien bevorzugen, die Anleger aus Festland-China stark kaufen (nur Labor)

- **Was:** Über „Stock Connect“ (Börsen-Verbindung zwischen Festland-China und Hongkong) kaufen chinesische Anleger Hongkong-Aktien (Südwärts-Flüsse, englisch „southbound flows“). Steigt ihr Anteil an einer Aktie in einer Woche stark, bekommt die Aktie bei A&T einen Pluspunkt für die nächste Woche.
- **Warum halal:** nur ein Kauf-Signal für Aktien der Halal-Liste (63 aus Hongkong).
- **Belege:** Südwärts-Flüsse sagen kurzfristige Renditen in Hongkong voraus; eine Long-Short-Mischung mit wöchentlichem Umschichten brachte bis **25,84 % pro Jahr** über den üblichen Risiko-Faktoren ([Ding, Song, Bian & Zhang, Pacific-Basin Finance Journal 2025](https://ideas.repec.org/a/eee/pacfin/v93y2025ics0927538x25002240.html)). Hinweise auf Informationsvorsprung bei Aktien mit viel Festland-Geschäft ([SSRN](https://papers.ssrn.com/abstract=3395141)).
- **Gegenbelege:** Nur die Zusammenfassung gelesen; wie viel auf der Kauf-Seite liegt, ist unbekannt (bei vielen Studien kommt die Hälfte aus Leerverkäufen, die für A&T verboten sind). Die HKEX veröffentlicht die Nordwärts-Flüsse seit Mai 2024 nicht mehr laufend (Bericht vom 8. Dezember); ob die täglichen Südwärts-Bestände pro Aktie frei und dauerhaft verfügbar sind, ist offen (Seite „Top Stock Connect Shareholdings“, [HKEX](https://www.hkex.com.hk/en/Mutual-Market/Stock-Connect/Reference-Materials/Technical-Documents?sc_lang=en)); die CCASS-Daten sind lizenzpflichtig für Weitergabe.
- **Gewinn und Risiko:** eigene vorsichtige Schätzung **0 bis 3 % pro Jahr** mehr auf dem Hongkong-Teil, nur wenige Aktien. Risiko: Datenquelle fällt weg wie bei den Nordwärts-Flüssen.
- **Automatisierung:** voll, wenn die Daten frei abrufbar sind.
- **Bauplan für A&T:** zuerst prüfen, ob die HKEX-Seite täglich eine Tabelle pro Aktie liefert. Dann KI-Gehirn-Route `/abo/suedwaerts` (wöchentliche Änderung des Anteils pro `.HK`-Kürzel), in `js/labor.js` Labor-Gruppe „Südwärts-Plus ja/nein“ für 3 Monate.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Wahl-Rabatt bei Dividenden-Wiederanlage in Australien** (DRP, 1,5 bis 2,5 % Rabatt, [Market Index](https://www.marketindex.com.au/news/how-to-make-your-investments-pay-for-themselves)): Der Rabatt gilt nur auf die Dividende (bei 4 % Dividende also etwa 0,1 % der Position), die Dividende ist in der Schweiz steuerbar. Zu klein.
- **Bezugsrechte am Markt kaufen:** leicht negative Renditen ([FMG/LSE](https://www.fmg.ac.uk/sites/default/files/publications/DP727.pdf)); in Finnland waren die Bezugspreise zwar 20 % zu tief bewertet ([Aalto](https://epub.lib.aalto.fi/en/ethesis/id/13600)), aber nur 45 Fälle und Masterarbeit. Nur die Wache für eigene Positionen (Punkt 2).
- **Bremse nach Zweifel des Revisors am Fortbestand** (Going Concern): Drift von etwa −14 % im Jahr danach, aber nach Kosten wenig Gewinn ([Kausar, Taffler & Tan 2009](https://wrap.warwick.ac.uk/49206/)); Halal-Aktien haben wegen der Schulden-Grenze selten solche Fälle. Höchstens als Zeile in der Halal-Prüfung.
- **Korea, Exporte der ersten 20 Tage als Signal für Chip-Aktien:** keine Studie gefunden, nur Zeitungsmeldungen ([Korea Times](https://www.koreatimes.co.kr/economy/20261021/exports-double-in-1st-20-days-of-october-on-robust-chip-shipments)). Zurückgestellt.
- **Japan, Monats-Umsätze der Detailhändler:** In Japan gibt es nach dem ersten Kurssprung kaum Weiterlaufen, eher Umkehr ([Man Group](https://www.man.com/insights/whispers-of-now-how)). Verworfen.
- **52-Wochen-Tief als Signal:** nur wenige und meist US-Belege; das 52-Wochen-Hoch steckt schon in der Markt-Ampel ([Avramov, Kaplanski & Subrahmanyam](https://anderson-review.ucla.edu/wp-content/uploads/2021/03/Avramov-Kaplanski-Subra_2018_SSRN-id3111334.pdf)).
- **Aufnahme in den S&P 500 Shariah:** keine eigene Studie gefunden; die Belege zum Dow Jones Islamic Market Index stehen schon im Bericht.

### Konkurrenz: was neu ist

- **Wahed, Musaffa, eToro, Robinhood:** keine Meldungen aus Dezember 2026 gefunden. Musaffa bietet weiter vier verwaltete US-Portfolios mit automatischer Neugewichtung und eingebauter Reinigung (Purification, Spende des unerlaubten Anteils der Erträge), für USD 15 im Monat ([Musaffa](https://www.musaffa.com/managed-halal-portfolios), [App Store](https://apps.apple.com/us/app/id1614624968)).
- **Trade Republic:** neue Depot-Ansicht mit Wärmekarte (Heatmap) und Gesamtvermögen (9. Dezember 2026, [broker-test.at](https://www.broker-test.at/news/trade-republic-baut-die-app-um-neues-portfolio-neue-suche-mit-heatmap-gesamtvermoegen-im-profil/)); Aktien verschenken ([Silicon Canals](https://siliconcanals.com/trade-republic-launches-stock-gifting-ahead-of-the-christmas-season-to-allow-trade-republic-users-to-support-their-family-and-friends-on-their-savings-journeys/)). Kein Gewinn-Bezug.
- **Wichtig für A&T:** Keiner der Halal-Konkurrenten erwähnt eine automatische Behandlung von Kapitalmassnahmen oder Tageslimits pro Börse. Musaffa und Wahed handeln fast nur US-Aktien und haben das Problem kaum; A&T handelt in Indonesien, Malaysia und Saudi-Arabien und braucht es.

---

### Ausserhalb der Börse

#### 4. Oldtimer-Traktoren Bührer und Hürlimann aus Hof-Aufgaben (schwach belegt)

- **Was:** Alte Schweizer Traktoren (Bührer, Produktion bis 1978; Hürlimann) aus Hof-Aufgaben, Nachlässen und Scheunen-Räumungen günstig kaufen, mit gültiger Prüfung (MFK) oder Veteranen-Zulassung an Sammler verkaufen. Am besten im Winter einkaufen, im Frühling vor den Oldtimer-Treffen verkaufen (eigene Vermutung, nicht belegt).
- **Warum halal:** echte Ware, Zustand und Papiere offen angeben, keine Täuschung über Originalität.
- **Belege (fast alles Angebote):** Ricardo: Bührer LFD 4 (1954) CHF 6'900, MFD 4 CHF 5'000 bis 6'200, OF 18 CHF 4'500, OS 13 CHF 1'800; ein Bührer MFD 4/5 (1957) hatte **330 Gebote** bei CHF 605 (Auktion noch offen) ([Ricardo Bührer](https://www.ricardo.ch/de/b/buehrer/)). Tutti: Bührer CHF 3'000 bis 4'650 ([Tutti](https://www.tutti.ch/fr/vi/buehrer-ms-12-10-1961/81469885)). Händler: Bührer VS 13 (1969) etwa EUR 4'900 mit MFK ([landwirt.com](https://www.landwirt.com/gebrauchte/Gebrauchte-Buehrer-Traktoren.html)). Bührer gilt als gesucht, vor allem in der Schweiz und Süddeutschland ([classic-trader](https://www.classic-trader.com/ch/automobile/suche/huerlimann)).
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 500 bis 1'500 pro Traktor**, wenn der Einkauf unter CHF 2'500 gelingt. Kapital CHF 2'000 bis 5'000 pro Stück, Monate gebunden. Risiko: Motor- oder Getriebeschaden, Ersatzteile, Transport mit Tieflader, Platz zum Unterstellen. Die vielen Gebote zeigen Interesse, aber keine verkauften Endpreise.
- **Automatisierung:** gespeicherte Suchen („Bührer“, „Hürlimann D“, „Traktor Oldtimer Hofaufgabe“) auf Ricardo, Tutti, landwirt.com; Rest Handarbeit.
- **Bauplan für A&T:** nur Beobachtung in `js/occasion.js` (geplant): `EINKAUF_LIMITEN` `{ kategorie: "Fahrzeuge", modell: "Bührer/Hürlimann Oldtimer", maxEinkaufCHF: 2500, kaufMonate: [11,12,1,2], verkaufMonate: [3,4,5], verkauftCHF: null, status: "beobachten" }`. Endpreise von Ricardo-Auktionen 3 Monate notieren, bevor ein festes Limit gilt.

#### 5. Seltene Freitag-Taschen (Beifang, schwach belegt)

- **Was:** Gebrauchte Taschen der Zürcher Firma Freitag (aus LKW-Planen) aus Brockenhäusern und Ricardo kaufen und seltene oder eingestellte Modelle (z. B. R-Serie, F52 Miami Vice, F14 Dexter) international auf eBay verkaufen.
- **Warum halal:** echte Ware. Jede Tasche ist ein Einzelstück, Fotos zeigen den genauen Zustand.
- **Belege:** eBay.de: Freitag R121 **verkauft** EUR 280 ([eBay](https://www.ebay.de/itm/316614871908)); Angebote gebraucht EUR 95 bis 500 (seltene R123), F14 Dexter EUR 175, F77 Ben EUR 224 ([eBay Freitag](https://www.ebay.de/b/Freitag-Bag/bn_7005659130)). Freitag kaufte 2025 in Zürich in einem befristeten Test gebrauchte Taschen für **CHF 49 bis 145** zurück ([Freitag Comeback](https://freitag.ch/mission/circular-services/comeback)); die Tauschbörse S.W.A.P. erlaubt **keinen Verkauf** ([Freitag S.W.A.P.](https://freitag.ch/swap)).
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 30 bis 120 pro Tasche**, Kapital klein (CHF 50 bis 150 pro Stück). Risiko: Fälschungen sind selten, aber Modelle schwer zu bestimmen; nur wenige Modelle sind wirklich gesucht.
- **Automatisierung:** gespeicherte Suchen („Freitag Tasche“, „Freitag R“, „Freitag F52“); Inserat-Vorlage voll, Versand Handarbeit.
- **Bauplan für A&T:** `EINKAUF_LIMITEN` `{ kategorie: "Taschen", modell: "Freitag R-Serie / F52 / F14", maxEinkaufCHF: 90, verkauftCHF: 260, status: "beobachten" }`.

#### Kleine Ergänzung: Honda-Stromerzeuger EU22i/EU2200i (zu den Honda-Schneefräsen)

- Gebrauchte Honda-Inverter-Stromerzeuger werden in den USA für etwa **60 bis 75 % des Neupreises** angeboten (USD 700 bis 750 gegen 1'000 bis 1'150 neu, nur Angebote) ([eBay.com](https://www.ebay.com/p/3049310232), [eBay.com](https://ebay.com/p/11015634269)). Gleiche Käufer und Plattformen wie bei den Schneefräsen (Bericht vom 17. Dezember). Keine Schweizer Preise und keine verkauften Preise gefunden; nur als zusätzliche gespeicherte Suche „Honda EU22i“. **Ehrlichkeit:** nicht mit Angst vor Stromausfällen werben.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Gebrauchte Schulranzen (Ergobag) | gebraucht nur EUR 8 bis 35, ein **verkaufter** für EUR 35 gegen EUR 220 neu ([eBay.de](https://www.ebay.de/b/Ergobag-Schulranzen-Ranzen-Taschen-Rucksacke/122952/bn_59499185)); Marge zu klein für Versand und Reinigung. |
| Europaletten-Handel | Händler verkaufen Klasse A für etwa EUR 12 bis 14 und kaufen selbst in Mengen an ([Kleinanzeigen](https://www.kleinanzeigen.de/pro/willy-paletten), [industrie-fachwissen](https://industrie-fachwissen.de/verpackung/europaletten-preise-epal-neu-gebraucht-klassen-tausch-einkauf)); lohnt nur mit Lastwagen und Lager, keine Schweizer Preise. |
| Brennholz im Sommer kaufen, im Winter verkaufen | Preisunterschied nicht belegt, Brennholz-Preise steigen weniger als Pellets ([ms-aktuell/Destatis](https://ms-aktuell.de/welt/heizen-holz-preise-22-11-2026/)); Lagerplatz, Trocknung, Gewicht. |
| Netzwerk-Geräte aus Büro-Auflösungen (Cisco Meraki, Ubiquiti) | Meraki-Geräte brauchen eine Lizenz, gebraucht teils nur USD 50 bis 60; kein Garantie- und Wartungsanspruch ([eBay.com](https://ebay.com/t/Cisco-Enterprise-Network-Switches-3-Layer/51268/bn_93496975), [TechTarget](https://searchnetworking.techtarget.com/feature/Pros-and-cons-of-buying-used-networking-equipment-on-eBay)). Täuschungs-Risiko bei lizenzgebundener Ware. |
| Elektrisch höhenverstellbare Schreibtische | Neue einfache Modelle kosten nur EUR 75 bis 165; gebrauchte Markentische bei Ricardo CHF 180 bis 550 (Angebote) ([Ricardo](https://www.ricardo.ch/de/c/82167/)); sperrig, kleiner Abstand. |
| Thule-Velo-Träger für die Anhängerkupplung | gebraucht EasyFold XT EUR 666 bis 699 gegen etwa EUR 760 neu (Angebote) ([eBay.de](https://www.ebay.de/p/19037137845)); kleiner Abstand, keine Saison-Daten. |
| Minibagger aus Konkursen (Kubota, Takeuchi) | Kapital CHF 12'000 bis 50'000, nur Angebotspreise (z. B. Takeuchi TB 228, 2014, EUR 12'900, [maschinensucher](https://www.maschinensucher.de/takeuchi-tb+228/i-22368792)); Erlöse oft 20 bis 30 % unter den Erwartungen ([bau.net](https://bau.net/text/231220-minibagger-miete-wert)). Zu viel Risiko für den Anfang. |

### Für die nächste Nacht offen

- Offizielle IDX-Mitteilung zu den Grenzen ab 1. Januar 2027 (genaue Prozente pro Preisstufe) und die Yen-Tabelle der JPX für Tokio.
- Ob Yahoo für `.JK` am Limit-Tag einen Kurs liefert, der genau auf der Grenze liegt (Stichprobe nach einem ARB-Tag).
- Saxo: Was passiert ohne Wahl bei Bezugsrechten (Standard-Option)? Gibt es die Ereignisse auch in der Übungs-Umgebung (SIM)? Gilt das für Aktien in Jakarta, Kuala Lumpur und Riad?
- AAOIFI-Norm Nr. 21 und Nr. 42 im Wortlaut zu Bezugsrechten.
- HKEX: ob die Südwärts-Bestände pro Aktie täglich frei abrufbar sind; Volltext von Ding et al. 2025 (Anteil der Kauf-Seite).
- Weiterhin offen: ESTV-Liste „Begrenzungen 2026“, Yahoo `exDividendDate` für `.KL`, `.JK`, `.SR`, SIX-Management-Transaktionen, Saudi-Ausländer-Grenze, Miwa 2019, Gelehrten-Fragen (Musik bei HiFi, Ihtikar bei Klimageräten, Sukuk, Bezugsrechte), `/abo/verlauf` mit `o`, Netzwerk-Freigabe für developer.saxobank.com, estv.admin.ch, ideas.repec.org, econpapers.repec.org, ricardo.ch, etoro.com.

---

## Nacht vom 17. Dezember 2026 (sechzehnte Suche)

Rund 35 Suchen. Schwerpunkte: **Steuern auf Dividenden** (bisher in keinem Bericht behandelt), **Insider-Käufe in Europa und der Schweiz**, **runde Kurse bei Limit- und Stop-Aufträgen**, **Öffnung der Börse Saudi-Arabien** und neue Nischen ausserhalb der Börse (Gastro-Kaffeemaschinen, Schneefräsen, Wohnwagen, Kajaks, IBC-Tanks):
- **Börse:** ESTV und kantonale Steuerämter (Zug, Winterthur, Basel-Landschaft), SwissBanking, Saxo Schweiz, IBKR, PwC Tax Summaries, Deloitte, KPMG, Mustachian Post, SIX, SIX Exchange Regulation, Swiss Journal of Economics and Statistics, TU Wien, CEFS (TU München), Management Science, Journal of Finance, EFMA, Journal of Asset Management, CFA Institute, Argaam, Arab News, Norton Rose Fulbright, Bloomberg, Zawya.
- **Konkurrenz:** Wahed, Zoya, Musaffa, Islamicly, eToro, Composer (SoFi).
- **Ausserhalb der Börse:** Ricardo, eBay.de, landwirt.com, Hornbach, promobil, web.de (CIVD-Zahlen), Statista, paddlingmag, Oru Kayak, Gantbeamtung Basel-Stadt.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk keine Seite zum Öffnen zu (abgewiesen unter anderem estv.admin.ch, ideas.repec.org, repositum.tuwien.at, etoro.com). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei Preisen steht, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Umrechnung: Euro 0,94 Franken.

**App-Code:** Diese Nacht wurde kein App-Code geändert. Die Baupläne beziehen sich auf den Stand von `claude/epic-hypatia-7apja5`. Zur Grösse: Die Halal-Liste (`js/halal-welt.js`) enthält unter anderem etwa 848 Aktien aus Malaysia (`.KL`), 617 aus Indonesien (`.JK`), 381 aus Saudi-Arabien (`.SR`), 77 aus Indien (`.NS`), 53 aus Japan (`.T`), aber nur 13 aus der Schweiz (`.SW`) und 12 aus Deutschland (`.DE`). Das bestimmt, welche Ideen viel bringen.

### Wichtigste Erkenntnis zuerst

**Erstens: Dividenden kosten einen Schweizer Privatanleger Geld, das A&T heute nicht sieht.** Kursgewinne im Privatvermögen sind in der Schweiz steuerfrei, Dividenden sind normales Einkommen. Am Tag nach dem Stichtag (Ex-Tag, englisch „ex-dividend date“) fällt der Kurs ungefähr um die Dividende. Wer eine Aktie nur für ein paar Tage hält und dabei über den Ex-Tag kommt, tauscht also einen steuerfreien Kursgewinn gegen steuerbares Einkommen. Dazu kommt die Quellensteuer des Herkunftslandes (vom Staat direkt abgezogene Steuer auf die Dividende), die je nach Land nur teilweise zurückkommt. In Indonesien (617 Aktien auf der Liste) sind es ohne Zusatz-Formular **20 %**, die verloren gehen können. A&T sollte das Datum und die Höhe der nächsten Dividende kennen und kurze Käufe davor meiden. Das ist kein Kurs-Vorteil, sondern ein sicherer Kosten-Vorteil.

**Zweitens:** Insider-Käufe (Chefs kaufen Aktien der eigenen Firma) bringen auch in der **Schweiz und in Deutschland** danach im Schnitt Mehrertrag, etwa **1,5 bis 3,6 % in 20 Tagen** vor Kosten. Ob nach Kosten etwas bleibt, ist umstritten. Weil A&T nur wenige Schweizer und deutsche Aktien hat, ist es nur ein Zusatzpunkt.

**Drittens:** Stop-Aufträge nicht knapp unter **runden Kursen** (z. B. 49.95 bei 50.00) setzen. Dort sammeln sich viele Stops, und Kurse rutschen nach dem Durchbruch oft schneller weiter. Gewinn-Limits besser knapp **unter** der runden Zahl setzen.

---

### 1. Steuer-Bremse am Ex-Tag und Quellensteuer-Liste pro Börse (Ergänzung zu Platz 1)

- **Was:** A&T kennt für jede Aktie das nächste Ex-Datum und die Dividenden-Rendite. Daraus zwei Regeln:
  1. **Kurz-Kauf-Bremse:** Kein neuer Kauf, wenn das Ex-Datum innerhalb der geplanten Haltedauer liegt (beim Autopiloten meist 1 bis 10 Börsentage) **und** die Dividende mehr als 1 % des Kurses ausmacht. Kauf frühestens am Ex-Tag.
  2. **Verkauf vor dem Ex-Tag:** Steht eine Position kurz vor ihrem Verkaufsziel (z. B. weniger als 1 % unter dem Gewinn-Limit) und ist morgen Ex-Tag, dann heute verkaufen statt morgen.
  3. **Quellensteuer-Liste:** In `js/welt.js` pro Börse der Satz, der bei einem Schweizer Anleger **endgültig verloren** geht (nach Rückforderung und Anrechnung). Diesen Satz zieht A&T bei jeder Rechnung mit Dividenden ab (Dividenden-Monat, Kern-ETFs, Sukuk-Parkplatz).
- **Warum halal:** Nur Steuer-Planung mit erlaubten Mitteln; keine Täuschung, alle Steuern werden korrekt deklariert. Kein Zins, kein Kredit.
- **Belege:**
  - **Kursgewinne steuerfrei, Dividenden steuerbar:** Kapitalgewinne auf Beteiligungen im Privatvermögen sind steuerfrei, im Geschäftsvermögen steuerbar ([Steuerbuch Basel-Landschaft](https://kanton.baselland.ch/finanz-und-kirchendirektion/steuerverwaltung-steuerbuch/band-1/einkommen/downloads-1/band1_024_08.pdf)). Teilbesteuerung der Dividende (nur 70 % steuerbar) gibt es erst ab einer Beteiligung von **10 %** an der Firma, also nie für A&T ([Steuerbuch Basel-Landschaft](https://kanton.baselland.ch/finanz-und-kirchendirektion/steuerverwaltung-steuerbuch/band-1/berechung/downloads-1/band1_034_05.pdf)). Darum hängt alles auch am Steuer-Schutz von Platz 1: Gilt der Nutzer als gewerbsmässiger Händler, sind auch die Kursgewinne steuerbar.
  - **Kurs fällt am Ex-Tag etwa um die Dividende:** [SIX](https://www.six-group.com/en/investing/education/investment-knowledge/articles/dividends.html). In der Schweiz ist der Ex-Tag meist einen Börsentag vor dem Stichtag. Eine Studie über 14'844 Dividenden aus 17 europäischen Ländern 2018 bis 2022 findet um den Ex-Tag zusätzliche Kursbewegungen, wenn wenig Dividenden ausbezahlt werden ([Ducret, Eugster, Isakov & Weisskopf, Uni Freiburg 2025](https://folia.unifr.ch/documents/330825/files/WP_SES_540.pdf)).
  - **USA:** Abkommen Schweiz–USA: höchstens **15 %** Quellensteuer für Privatanleger, aber nur mit dem Formular **W-8BEN** beim Broker (sonst 30 %) ([IBKR Campus](https://www.interactivebrokers.com/campus/trading-lessons/form-w-8ben/), [Taxes for Expats](https://www.taxesforexpats.com/country-guides/switzerland/us-switzerland-tax-treaty.html)). Die 15 % werden in der Schweiz mit dem Formular **DA-1** an die Steuer angerechnet. Bei US-Aktien in einem **Schweizer** Depot wird zusätzlich ein „Steuerrückbehalt USA“ von weiteren 15 % abgezogen, der ebenfalls mit DA-1 (bzw. Formular R-US) zurückkommt, ohne Untergrenze ([Kanton Zug](https://zg.ch/de/steuern-finanzen/steuern/verrechnungssteuer/anrechnung-auslaendischer-quellensteuern), [Wegleitung DA-1, Winterthur](https://stadt.winterthur.ch/themen/leben-in-winterthur/arbeit-steuern/steuern/datei/438-wegleitung-da1_da-3-2022-bf-def.pdf)). Saxo Schweiz wendet das Abkommen seit 8. Januar 2022 direkt an ([Saxo](https://home.saxo/en-ch/legal/withholding-tax/withholding-tax)).
  - **US-ETF gegen irischen ETF:** Bei einem ETF mit Sitz in Irland gehen die 15 % US-Steuer **im Fonds** verloren und lassen sich nicht anrechnen; bei einem US-ETF (z. B. SPUS, HLAL) mit W-8BEN lassen sie sich über DA-1 anrechnen. Unterschied grob **0,2 bis 0,3 % pro Jahr** bei 1,5 bis 2 % Dividenden-Rendite ([Mustachian Post](https://www.mustachianpost.com/vt-vwrl-valld-world-etf-swiss-investor/), [Quantroutine](https://quantroutine.com/learn/investing-taxes-switzerland/), [SSGA](https://www.ssga.com/us/en/institutional/insights/considerations-for-non-us-investors-us-etfs-vs-irish-ucits)). **Gegenpunkt:** US-ETFs sind US-Vermögen für die US-Erbschaftssteuer. Für Schweizer gilt das Abkommen von 1951 mit einem anteiligen Freibetrag, es braucht im Todesfall aber eine Meldung an die US-Steuerbehörde (Formular 706-NA) ([Vontobel](https://www.vontobel.com/en-ch/insights/us-estate-tax-on-swiss-estates-what-investors-should-know/), [The Poor Swiss](https://thepoorswiss.com/us-estate-tax-swiss-investors/)). Das betrifft die Wahed-UCITS-ETFs (Bericht vom 5. Dezember): steuerlich bei Dividenden etwas schlechter, dafür ohne US-Erbschafts-Frage.
  - **Andere Länder:** Malaysia erhebt **keine** Quellensteuer auf Dividenden ([LHDN](https://www.hasil.gov.my/en/international/double-taxation-avoidance-agreement-dtadtaa/withholding-tax-rates/), [PwC](https://taxsummaries.pwc.com/malaysia/corporate/withholding-taxes)). Saudi-Arabien **5 %** ([Deloitte](https://www2.deloitte.com/content/dam/Deloitte/global/Documents/Tax/dttl-tax-withholding-tax-rates-2023.pdf)). Japan 15,315 % im Land, nach Abkommen bleiben **10 %** ([ESTV-Liste, Zusammenfassung](https://res.cloudinary.com/adminch/image/private/s--gOEWojDh--/v1735530360/Bundespublikationen/672-201-1d.pdf)). Indonesien **20 %**, der tiefere Satz nach Abkommen nur mit einem bestätigten DGT-Formular, mindestens 365 Tagen Haltedauer und strengeren Regeln seit PMK-112/2025 ([PwC Indonesien](https://taxsummaries.pwc.com/Indonesia/Corporate/Withholding-taxes), [RSM](https://www.rsm.global/indonesia/sites/default/files/media/publications/Client%20Alert/2026/RSM%20Indonesia%20Client%20Alert%20-%20Revisions%20to%20Framework%20for%20Implementing%20Tax%20Treaties.pdf)); für A&T also praktisch immer 20 %. Deutschland **26,375 %**, Rückforderung des Teils über 15 % nur elektronisch beim Bundeszentralamt ([BASF](https://www.basf.com/global/en/investors/share-and-adrs/adrs-for-us-investors/taxation/faq-adr-taxation), [Deloitte](https://www.deloitte.com/lu/en/services/tax/research/germany-switzerland-welcome-digital-filing-tax-reclaims-1-december-2023.html)); Banken verlangen dafür z. B. 10 % des Betrags ([ZKB](https://www.zkb.ch/media/zkb/dokumente/en/legal/preisuebersichten/schedule-of-fees-tax-reclaim.pdf)). Die amtliche Liste aller Abkommens-Sätze: [SwissBanking, Stand 30. Juni 2026](https://www.swissbanking.ch/_Resources/Persistent/e/f/b/6/efb621a675c9f52975b1eff082cfecca55dc1f49/Table%20of%20DTT%20rates%20%28Status%20as%20of%2030%20June%202026%29.pdf) und [ESTV Begrenzungen 2026](https://www.estv.admin.ch/dam/de/sd-web/zmFS2DrRvXKZ/dba-begrenzungen-2026-de.pdf) (beide nicht geöffnet, vor dem Bauen nachlesen).
- **Gegenbelege:** Nicht jede Quellensteuer ist verloren: Was über DA-1 angerechnet wird, senkt die Schweizer Steuer. Ob in Indonesien ein Teil anrechenbar ist, steht nicht sicher da. Für Aktien, die A&T **lange** hält (Kern), lohnt die Bremse nicht: Wer ohnehin Monate hält, kommt an Ex-Tagen nicht vorbei.
- **Gewinn und Risiko (eigene Rechnung, keine Studie):** Ein Kurz-Kauf über den Ex-Tag einer Aktie mit 4 % Dividende kostet bei 25 % Grenzsteuersatz etwa **1 %** dieser Position (4 % × 25 %), in Indonesien mit 20 % Quellensteuer eher **1,5 bis 1,8 %**. Wie oft das beim Autopiloten vorkommt, muss das Labor zählen. Bei den Kern-ETFs bringt die richtige Sitz-Wahl etwa **0,2 bis 0,3 % pro Jahr**. Kein Kurs-Risiko; nur der Nachteil, dass manchmal ein guter Kauf einen Tag später kommt.
- **Automatisierung:** voll. Yahoo liefert in den Kennzahlen das Ex-Datum (`exDividendDate`) und die Dividende (`dividendRate`, `dividendYield`). Die Formulare W-8BEN und DA-1 macht der Nutzer selbst (einmal bzw. einmal im Jahr mit der Steuererklärung).
- **Bauplan für A&T:**
  - KI-Gehirn: Route `/abo/kennzahlen?symbol=` (geplant seit 16. Dezember für KBV und ROE) um `exDatum` und `dividendeProzent` erweitern, einmal pro Tag zwischenspeichern.
  - `js/welt.js`: neue Konstante `QUELLENSTEUER_VERLOREN = { US: 0, KL: 0, SR: 0.05, T: 0.10, JK: 0.20, DE: 0.11375, SW: 0 }` (Werte nach dem Nachlesen der ESTV-Liste und dem Entscheid zu DA-1 eintragen; US nur 0, wenn W-8BEN erledigt ist, sonst 0.15). Funktion `dividendenKosten(symbol, grenzsteuer)` = `dividendeProzent × (grenzsteuer + QUELLENSTEUER_VERLOREN[börse])`.
  - `js/depot.js`, `kandidaten()`: wenn `exDatum` in den nächsten 7 Kalendertagen liegt und `dividendenKosten > 0.5 %`, dann `punkte −= 5` (praktisch kein Kauf). Grenzsteuersatz als Einstellung in `autoEinstellungen()` (Vorgabe 25 %, Nutzer trägt den eigenen ein).
  - `js/depot.js`, `regelnPruefen()`: neue Regel „Verkauf vor Ex-Tag“, wenn die Position weniger als 1 % unter dem Gewinn-Limit steht und morgen Ex-Tag ist.
  - `js/autopilot.js`, `pilotPruefung()`: in der Abendprüfung eine Zeile „Dividenden-Steuer gespart: CHF …“ (Summe der vermiedenen `dividendenKosten`).
  - `js/labor.js`: Gruppe „über Ex-Tag gehalten ja/nein“, um zu messen, wie oft es vorkommt.
  - Hinweis für den Nutzer (in der App, Bereich Echthandel): „W-8BEN beim Broker ausfüllen“ und „DA-1 mit der Steuererklärung einreichen“.

### 2. Insider-Käufe in der Schweiz und in Deutschland (Ergänzung zur US-Insider-Route, nur Labor)

- **Was:** Wie bei den US-Insidern (Bericht vom 3. Dezember), aber für die Schweiz und die EU: Kaufen Chefs oder Verwaltungsräte Aktien der eigenen Firma mit eigenem Geld, bekommt die Aktie für 20 Börsentage einen Zusatzpunkt. Nur Käufe am Markt, keine Zuteilungen aus Lohnplänen.
- **Warum halal:** Öffentliche Pflichtmeldungen lesen ist erlaubt (kein Insider-Wissen), normale Käufe.
- **Belege:**
  - **Schweiz:** Zingg, Lang & Wyttenbach, Swiss Journal of Economics and Statistics 2007: deutliche Mehrerträge nach Insider-Geschäften und **einige** Hinweise, dass Nachahmer daran verdienen können ([EconPapers](https://econpapers.repec.org/RePEc:ses:arsjes:2007-iii-4), [Springer, frei lesbar](https://link.springer.com/article/10.1007/BF03399242)). TU Wien (Graas 2015, 1'568 Schweizer Meldungen Mai 2011 bis Juni 2014): positive Mehrerträge nach Käufen, negative nach Verkäufen, stärker bei kleinen Firmen ([TU Wien](https://repositum.tuwien.at/handle/20.500.12708/9218)). Dazu eine Dissertation der Uni St. Gallen ([Alexandria](https://www.alexandria.unisg.ch/55637/)).
  - **Deutschland:** Betzer & Theissen: **+3,60 %** in den 20 Tagen nach Käufen, −3,54 % nach Verkäufen ([EFMA 2005](https://www.efmaefm.org/0efmsymposium/2005/papers/38-Eric_Theissen_paper.pdf)). Neuere Arbeit (CEFS, TU München): **+1,46 %** in 10 Tagen und **+1,99 %** in 20 Tagen nach der **Meldung** ([CEFS](https://www.fa.mgt.tum.de/fileadmin/w00chf/cefs/Working_Paper/200804_cefs_wp.pdf)).
  - **Europa breit:** Käufe von Top-Chefs brachten im Monat danach etwa **2 %** Mehrertrag nach Risiko, am stärksten bei kleinen Firmen (Studie 1999 bis 2008, laut Suchzusammenfassung, [HEC](https://www.hec.edu/sites/default/files/documents/FBR_2021_11_05.pdf)). Die EU-Regel MAR (Marktmissbrauchs-Verordnung, Meldung innert 3 Arbeitstagen) hat daran laut einer Studie wenig geändert ([CBS](https://research.cbs.dk/en/studentProjects/profitability-of-insider-trading-a-cross-country-analysis-on-euro/)).
- **Gegenbelege:** Die CEFS-Arbeit schliesst, dass das **Risiko** (Kursschwankung während des Haltens) Nachahmern den Gewinn wegfrisst. Grimberg & Herberger: Auf Branchen-Ebene lässt sich nichts verdienen, nur Firma für Firma. Die meisten Zahlen sind alt (vor 2015).
- **Gewinn und Risiko:** Klein. A&T hat nur 13 Schweizer und 12 deutsche Aktien; eigene Schätzung **wenige Signale pro Jahr**, je +0,5 bis 1,5 % nach Kosten, wenn es überhaupt hält.
- **Automatisierung:** teilweise. In der Schweiz veröffentlicht die SIX Exchange Regulation alle Management-Transaktionen auf ihrer Webseite, ohne Namen, aber mit Funktion (z. B. „Mitglied der Geschäftsleitung“) ([SER](https://www.ser-ag.com/en/topics/management-transactions.html), [SIX-Handbuch](https://handbooks.six-group.com/en/investor-relations/regulatorisches-umfeld-regelwerk-und-reporting-six/offenlegung-von-management-transaktionen)). Eine offizielle Schnittstelle oder ein Download wurde **nicht** gefunden. Vor dem Bauen bei der SER fragen (management-transactions@six-group.com), ob ein automatischer Abruf erlaubt ist. Für Deutschland gibt es die Meldungen in der BaFin-Datenbank, ebenfalls ohne bekannte Schnittstelle.
- **Bauplan für A&T:** nur wenn die SER den Abruf erlaubt. KI-Gehirn: Route `/abo/insider` (aus dem Bauplan vom 3. Dezember) um `?boerse=SW` erweitern; einmal pro Abend die neuen Meldungen holen, nur Art „Kauf“, Funktion „Geschäftsleitung“ oder „Verwaltungsrat“. `js/labor.js`: Labor-Gruppe „Insider-Kauf Schweiz“ (20 Tage). Erst nach 12 Monaten und mindestens 20 Fällen in `kandidaten()` als `punkte + 1`.

### 3. Runde Kurse bei Stop- und Limit-Aufträgen (Ergänzung zu Platz 2 und 3)

- **Was:** Drei kleine Regeln für die Preise, die A&T in Aufträge schreibt:
  1. **Stop-Loss** (automatischer Verkauf bei Kursrückgang) nie in den 0,5 % knapp unter einer runden Zahl (ganze Zahl, bei Kursen über 100 auch Zehner), sondern ein Stück tiefer, unter die Häufung.
  2. **Gewinn-Limit** (Verkauf zu einem Zielpreis) knapp **unter** der runden Zahl setzen (z. B. 49.90 statt 50.00), weil dort viele Verkaufs-Limits warten und der Kurs oft abprallt.
  3. **Kauf-Limit** knapp **über** einer runden Zahl ist eher gut: Aktien, die knapp über einer runden Zahl schliessen, liefen am nächsten Tag etwas besser als solche knapp darunter.
- **Warum halal:** Nur die Wahl des Preises in normalen Aufträgen.
- **Belege:**
  - Osler, Journal of Finance 2003 (Devisenmarkt, 9'700 Aufträge einer Grossbank): Gewinn-Limits häufen sich **genau auf** runden Zahlen (Kurs prallt ab), Stop-Loss-Verkäufe **knapp darunter** (Kurs fällt nach dem Durchbruch schneller) ([EconPapers](https://econpapers.repec.org/RePEc:bla:jfinan:v:58:y:2003:i:5:p:1791-1819), [New York Fed](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr150.html)).
  - Aktien: Bhattacharya, Holden & Jacobsen, Management Science 2012 (über 100 Millionen US-Geschäfte): zu viele Käufe knapp unter und zu viele Verkäufe knapp über runden Zahlen; Händler verlieren damit fast **1 Milliarde Dollar pro Jahr** ([Kelley School](https://host.kelley.iu.edu/cholden/Bhattacharya%20Holden%20and%20Jacobsen%20(2012).pdf)). Schlusskurse knapp **über** einer runden Zahl brachten am nächsten Tag etwa **0,13 %** ([EFMA 2009](https://efmaefm.org/0efmameetings/efma%20annual%20meetings/2009-Milan/papers/719.pdf)) bzw. **0,25 %** ([Zhang, AFA](https://afajof.org/management/viewp.php?n=131712)) mehr als knapp darunter. Häufung auf 5- und 10-Rappen-Schritten auch an der Euronext ([EFMA 2007](https://www.efmaefm.org/0EFMAMEETINGS/EFMA%20ANNUAL%20MEETINGS/2007-Austria/papers/0286.pdf)).
- **Gegenbelege:** Osler misst Devisen, nicht Aktien. Bei den Aktien sind die Gewinne aus einer Handelsstrategie laut einer späteren Arbeit „gemischt“. Darum **keine** eigene Strategie, nur bessere Preise in Aufträgen, die A&T ohnehin gibt.
- **Gewinn und Risiko:** klein, eigene Schätzung **0,05 bis 0,2 % pro betroffenem Auftrag**, vor allem weil weniger Stops in einem kurzen Absacker ausgelöst werden. Risiko: Ein tieferer Stop verliert im echten Absturz etwas mehr (darum höchstens 0,5 % tiefer).
- **Automatisierung:** voll.
- **Bauplan für A&T:** `js/depot.js`, neue Funktion `rundePreis(preis, art)` mit `art = "stop" | "ziel" | "kauf"`: nächste runde Stufe `r` (1 bei Kursen bis 100, 10 darüber; bei Kursen unter 10 auch 0.5); bei `stop`, wenn `preis` zwischen `r × 0.995` und `r` liegt, `preis = r × 0.99`; bei `ziel`, wenn `preis` zwischen `r` und `r × 1.005` liegt, `preis = r − kleinsterSchritt`. Aufruf in `stopBerechnen()` und beim Setzen von Gewinn-Limits in `orderAufgeben()`. `js/labor.js`: Gruppe „Stop verschoben ja/nein“, um zu messen, ob weniger Stops unnötig auslösen.

### 4. Netto-Ausschüttungsrendite als Filter für den Monats-Topf (nur Labor)

- **Was:** Für den Monats-Topf (nicht für den Tageshandel) bevorzugt A&T Halal-Aktien mit hoher **Netto-Ausschüttungsrendite** (englisch „net payout yield“): Dividenden plus Aktienrückkäufe minus neu ausgegebene Aktien, geteilt durch den Börsenwert, über die letzten 12 Monate. Wegen Punkt 1 zählt der Rückkauf-Teil mehr als die Dividende (Rückkäufe erhöhen den Kurs, steuerfrei).
- **Warum halal:** normale Käufe; Rückkäufe sind kein Zinsgeschäft.
- **Belege:** Boudoukh, Michaely, Richardson & Roberts, Journal of Finance 2007: Ausschüttungen mit Rückkäufen sagen Renditen viel besser voraus als die Dividende allein ([Wharton](https://finance.wharton.upenn.edu/~mrrobert/resources/Publications/PayoutPredJF2007.pdf)). Auch ausserhalb der Stichprobe (1927 bis 2014) am besten unter den Ausschüttungs-Massen ([CFA Institute](https://rpc.cfainstitute.org/research/cfa-digest/2018/05/dig-v48-n5-3)). International: Walkshäusl, Journal of Asset Management 2016, 1994 bis 2014: Aktien mit hoher Netto-Ausschüttung schlugen solche mit tiefer, auch nach Grösse, Bewertung und Momentum ([CFA-Zusammenfassung](https://rpc.cfainstitute.org/research/cfa-digest/2016/08/net-payout-yields-and-the-cross-section-of-international-stock-returns-digest-summary), [Uni Regensburg](https://epub.uni-regensburg.de/44118/)).
- **Gegenbelege:** Die stärksten Zahlen stammen von den Erfindern des Masses; die Leistung schwankt stark zwischen Zeitabschnitten ([Alpha Architect](https://alphaarchitect.com/wp-content/uploads/2022/11/AAJOISum14EnhancingTheInvestmentPerormancesofYieldBasedStrategies.pdf)). Viel überschneidet sich mit den bestehenden Filtern „Bilanz-Wachstum“ (12. Dezember) und „Bruttogewinn“ (4. Dezember). Die alten Berichte verwerfen „Rückkauf-Ankündigungen“ als Kauf-Signal; hier geht es um tatsächlich bezahlte Rückkäufe über 12 Monate, nicht um Ankündigungen.
- **Gewinn und Risiko:** eigene Schätzung höchstens **+1 % pro Jahr** auf den Monats-Topf, falls der Effekt nach Kosten bleibt. Risiko: Firmen, die viel ausschütten, wachsen oft langsam.
- **Automatisierung:** voll, wenn Yahoo die Kapitalfluss-Zahlen liefert (Dividenden bezahlt, Rückkäufe, Aktien-Ausgabe im Bericht „cashflowStatementHistory“). Bei Aktien aus Malaysia und Indonesien fehlen diese Felder oft.
- **Bauplan für A&T:** Route `/abo/kennzahlen` um `ausschuettungNetto` erweitern (Summe der letzten 4 Quartale ÷ Börsenwert). `js/labor.js`: Gruppe „Netto-Ausschüttung oberes Drittel / Mitte / unteres Drittel“ pro Börse. Nach 6 Monaten Labor nur für den Monats-Topf als Pluspunkt.

### 5. Ereignis-Wache: Saudi-Arabien hebt vielleicht die Ausländer-Grenze auf (nur bei Meldung)

- **Was:** An der Börse Riad dürfen Ausländer zusammen höchstens **49 %** einer Firma besitzen (einzelne nicht strategische Anleger unter 10 %). Die Aufsicht (CMA) prüft seit Februar 2026, die Grenze ganz oder schrittweise aufzuheben; der Chef der CMA sagte, sie werde nach einer Studie neu beurteilt. Wird die Aufhebung **mit Datum** gemeldet, passen MSCI und FTSE die Gewichte erst später an. A&T kauft dann nach der Meldung (nicht am ersten Tag) die Halal-Aktien mit dem grössten erwarteten Gewichts-Zuwachs und verkauft am Tag der Index-Umstellung in der Schlussauktion.
- **Warum halal:** normale Käufe von Aktien auf der Halal-Liste. **Achtung:** Laut Analysten profitieren vor allem **Banken**. Nur die islamischen Banken (z. B. Al Rajhi, Alinma, Bank Albilad, Bank AlJazira) kommen in Frage, und nur, wenn sie auf der A&T-Halal-Liste stehen.
- **Belege:** Schon die Andeutung im September 2025 liess den Leitindex TASI an einem Tag um **5,1 %** steigen, so viel wie seit über 5 Jahren nicht ([Yahoo Finance/Bloomberg](https://finance.yahoo.com/news/saudi-shares-jump-most-5-125129136.html), [Zawya](https://www.zawya.com/capital-markets/equities/saudi-tasi-soars-on-cma-plans-to-ease-foreign-ownership-cap-y0kgib2k)). Erwartete passive Zuflüsse bei voller Öffnung **9,5 bis 10,5 Milliarden Dollar**, vor allem in Banken; Saudi-Gewicht im MSCI-Schwellenländer-Index von 3,3 auf etwa 4 % ([Argaam](https://www.argaam.com/en/article/articledetail/id/1845984), [Argaam](https://www.argaam.com/en/article/articledetail/id/1845339)). Stand 2026: Die Grenze gilt noch, die Prüfung läuft ([Arab News](https://www.arabnews.com/node/2631575/amp), [Argaam](https://www.argaam.com/en/article/articledetail/id/1854363), [Norton Rose Fulbright](https://www.nortonrosefulbright.com/en/knowledge/publications/b6915253/saudi-arabias-capital-market-opens-to-all-foreign-investors-key-reforms)). Index-Aufnahmen am Golf: Bericht vom 8. Dezember.
- **Gegenbelege:** Ausländer halten heute nur etwa 11 % des Marktes; keine Firma ist nahe an der Grenze ([Capital Economics, zitiert bei Semafor](https://www.semafor.com/article/09/26/2025/saudis-proposed-market-reform-shows-renewed-impetus-for-foreign-cash)). Der grösste Sprung kommt am Tag der Meldung, also bevor A&T reagieren kann. Ob danach bis zur Index-Umstellung noch etwas bleibt, ist nicht belegt.
- **Gewinn und Risiko:** unsicher; nur ein Ereignis, vielleicht 2027. Risiko: Die Gewinne sind schon im Kurs, Ölpreis-Schwankungen überdecken alles.
- **Automatisierung:** voll (Nachrichten-Wache).
- **Bauplan für A&T:** `js/labor.js`, `nachrichtenText(symbol)`: Warnwörter „foreign ownership limit“, „CMA“, „تملك الأجانب“ für Endung `.SR`; bei Treffer eine Meldung in der Abendprüfung (`pilotPruefung()` in `js/autopilot.js`) an den Nutzer, **kein** automatischer Kauf. Der Nutzer entscheidet, ob ein Papier-Test bis zum Datum der Index-Umstellung läuft.

### Geprüft und für die Börse verworfen oder zurückgestellt (diese Nacht)

- **Metall-Preise als verzögertes Signal für Minen-Aktien:** Industriemetalle sagen den **Gesamtmarkt** voraus, und zwar je nach Konjunktur in entgegengesetzte Richtung ([Jacobsen, Marshall & Visaltanachoti, Management Science 2019](https://econpapers.repec.org/RePEc:inm:ormnsc:v:65:y:2019:i:7:p:3026-3042)); eine ältere Arbeit sieht Industriemetalle als fast effizient ([EFMA 2009](https://efmaefm.org/0EFMAMEETINGS/EFMA%20ANNUAL%20MEETINGS/2009-Milan/papers/383.pdf)). Keine Studie zu einer Verzögerung bei Minen-Aktien gefunden.
- **Japan, Kauf nach erhöhter Gewinn-Prognose der Firma:** Der Markt reagiert stärker auf Erhöhungen als auf Senkungen (Iwasaki, Otomasa & Shiiba, Arbeitspapier, nur aus der Suchzusammenfassung), aber keine Studie zum Weiterlaufen danach gefunden; die Drift nach Quartalszahlen in Japan nimmt ab ([Jinushi](https://www.rieb.kobe-u.ac.jp/tjar/article/vol13/pdf/13.01.Jinushi.pdf)). Zurückgestellt.
- **Momentum bei Indiens Scharia-Aktien (Nifty Shariah):** keine Studie gefunden; Scharia-Indizes in Indien schwanken weniger, schlagen den Nifty 50 aber nicht ([EconPapers, IMEFM 2025](https://econpapers.repec.org/RePEc:eme:imefmp:imefm-03-2025-0175)). Zurückgestellt.
- **Schlussauktion und Hebel-ETFs (Umkehr über Nacht):** schon im Bericht vom 10. Dezember berücksichtigt (immer mit Limit); Umschichtungen der Hebel-ETFs drehen am nächsten Morgen zurück ([Alpha Architect](https://alphaarchitect.com/2022/06/options-hedging-leveraged-etfs-in-market-swings/)), nichts Neues für A&T.

### Konkurrenz: was neu ist

- **Wahed:** keine neue Handels-Funktion seit September 2026. Neu nur Immobilien-Angebote (Mekka und Medina mit SEDCO Capital, geplant; Malaysia ab RM 500) und ein mit dem Stiftungs-Ministerium von Katar geplantes KI-Werkzeug für Scharia-Aktienanalyse ([Zawya](https://www.zawya.com/en/press-release/companies-news/qatars-general-authority-of-endowments-partners-with-global-islamic-fintech-wahed-334387), [The Peninsula](https://thepeninsulaqatar.com/article/12/06/2026/awqaf-ministry-wahed-mena-to-develop-ai-powered-shariah-compliant-platform)). Kein Bezug zum kurzfristigen Gewinn.
- **Zoya:** Zakat-Rechner, der Depots automatisch einliest ([Zoya Blog](https://blog.zoya.finance/de/eine-neue-methode-um-zakat-mit-zoya-zu-berechnen-und-zu-spenden/)). Für A&T als spätere Komfort-Funktion denkbar, kein Gewinn.
- **eToro, Composer (SoFi), Musaffa, Islamicly:** keine neuen Meldungen seit dem letzten Bericht. Die eToro-Seite mit den Monatswerten von „Sharia-AIGrowth“ zeigt in den Suchergebnissen weiterhin nur Werte bis August 2026 (2026 bis dahin +13,84 %) ([eToro](https://www.etoro.com/smartportfolios/sharia-aigrowth/stats)).
- **Wichtig für A&T:** Keiner der Konkurrenten rechnet für Schweizer Kunden Dividenden-Steuer und Quellensteuer in seine Handelsregeln ein. Punkt 1 wäre ein echter Vorsprung.

---

### Ausserhalb der Börse

#### 6. Gastro-Kaffeevollautomaten (Schaerer, Franke) aus Restaurant-Schliessungen (Ergänzung zu den Rational-Kombidämpfern)

- **Was:** Gleiche Methode wie bei den Rational-Geräten (Bericht vom 10. Dezember): Profi-Kaffeevollautomaten der Schweizer Hersteller Schaerer und Franke aus Konkursen, Geschäftsaufgaben und Büro-Auflösungen günstig kaufen, vom Fachbetrieb entkalken und prüfen lassen, mit Prüfbericht weiterverkaufen (an kleine Cafés, Büros, Vereine).
- **Warum halal:** echte Ware; Zustand, Tassenzähler und Servicegeschichte offen angeben. Hersteller in der Schweiz, kein Eintrag auf Boykott-Listen gefunden (Franke ist eine Schweizer Firma; Schaerer gehört zum französischen Konzern SEB; beide vor dem Start in der Boycat-App prüfen). Keine Geräte kaufen, die mit einer Leasing-Firma oder einem Liefervertrag verbunden sind (fremdes Eigentum).
- **Belege (alles Angebote, keine verkauften Preise):** Ricardo: Franke A800 CHF 3'500, Franke A300 CHF 3'100, revidierte Schaerer Coffee Club CHF 1'999 ([Ricardo Franke](https://www.ricardo.ch/de/b/franke/), [Ricardo Kaffeemaschinen](https://www.ricardo.ch/de/c/40381/)). eBay.de privat: gebrauchte Schaerer EUR 999 bis 1'200, Franke EUR 500 bis 3'500 ([eBay.de Schaerer](https://www.ebay.de/b/Schaerer-in-Kaffeevollautomaten/65643/bn_7004882509), [eBay.de Franke](https://www.ebay.de/b/Franke-Kaffeevollautomaten/65643/bn_7033912016)). Franke A600 in Norwegen etwa NOK 25'000 bis 26'000 ([finn.no](https://www.finn.no/436085288)). Händler in Kanada: Schaerer Coffee Art Plus USD 6'500 mit 30 Tagen Garantie ([SF Equipment](https://sfequipment.ca/?p=6266)). **Gegenbeleg:** Die Coffee-Art-Reihe ist ausgelaufen (Nachfolger „Soul“), Ersatzteile werden mit der Zeit teurer ([Majesty Coffee](https://majestycoffee.com/collections/commercial-espresso-machines/products/schaerer-coffee-art-plus-super-automatic-coffee-machine)).
- **Gewinn und Risiko:** eigene grobe Schätzung **CHF 300 bis 1'000 pro Gerät**, wenn der Einkauf unter CHF 800 gelingt und die Revision unter CHF 400 bleibt. Seltene Funde (wenige pro Jahr in der Region Basel). Risiko: versteckte Schäden an Brühgruppe oder Milchsystem; Käufer sind Firmen, die Garantie erwarten; Gewicht 40 bis 80 kg.
- **Automatisierung:** Suche voll (gespeicherte Suchen auf eGant, Ricardo, Tutti, Troostwijk: „Schaerer“, „Franke A600“, „Franke A800“, „Gastro Kaffeemaschine Konkurs“); Kauf, Revision und Verkauf Handarbeit.
- **Bauplan für A&T:** `js/occasion.js` (geplant), Einträge in `EINKAUF_LIMITEN`: `{ kategorie: "Gastro", modell: "Franke A600/A800", maxEinkaufCHF: 800, revisionCHF: 400, verkauftCHF: null, status: "beobachten" }` und `{ modell: "Schaerer Coffee Club/Art", maxEinkaufCHF: 500, ... }`. Erst nach 3 eigenen Notizen zu **verkauften** Preisen ein festes Limit setzen.

#### 7. Honda-Schneefräsen im Frühling kaufen, im November verkaufen (schwach belegt)

- **Was:** Gebrauchte Honda-Schneefräsen (HSS 655, 760, 970) aus Umzügen ins Flachland oder von Pensionierten von März bis Juni kaufen, im Oktober bis Dezember an Leute in höheren Lagen (Jura, Schwarzwald-Rand, Baselbieter Höhen) verkaufen. Nur Geräte mit Kaufbeleg (wegen Diebstahl-Risiko, Art. 160 StGB, Hehlerei).
- **Warum halal:** echte Ware, Zustand offen angeben.
- **Belege (Angebote):** Ricardo Honda CHF 990 bis 2'600 ([Ricardo](https://www.ricardo.ch/de/a/schneefraese-1326153958/)); landwirt.com HSS 655 (Baujahr 2022) EUR 1'990, HSS 655 TD mit E-Starter EUR 2'999 ([landwirt.com](https://landwirt.com/en/used-farm-machinery,2967535,Honda-Honda-HSS-655-TD-Schneefraese-mit-E-Starter.html)); neu etwa EUR 4'349 bis 4'999 (HSS 760A und 970A) ([eBay.de](https://www.ebay.de/p/22043825539), [Honda Österreich Preisliste](https://www.honda.at/content/dam/local/austria/snowthrowers/pdf/Preisliste-Schneefraesen-2025-2026.pdf)). **Kein Beleg** für einen Preisunterschied zwischen Sommer und Winter gefunden ([landwirt.com Übersicht](https://www.landwirt.com/kommunalgeraete/schneefraesen)).
- **Gewinn und Risiko:** eigene grobe Schätzung CHF 200 bis 500 pro Gerät; Kapital CHF 1'000 bis 2'500 pro Stück, etwa 6 Monate gebunden. Hauptrisiko: schneearmer Winter im Mittelland, dann bleibt das Gerät stehen.
- **Automatisierung:** gespeicherte Suchen „Honda HSS“, „Schneefräse Honda“; Rest Handarbeit, Transport mit Anhänger.
- **Bauplan für A&T:** nur Beobachtung: `EINKAUF_LIMITEN` `{ kategorie: "Garten", modell: "Honda HSS 655/760/970", kaufMonate: [3,4,5,6], verkaufMonate: [10,11,12], verkauftCHF: null, status: "beobachten" }`.

#### Kleine Ergänzung: IBC-Tanks (1'000-Liter-Behälter) als Regentonnen (Beifang)

- Gebrauchte IBC-Tanks gibt es von Firmen für etwa **EUR 50 bis 65**, gespült und als Regentonne angeboten für **etwa EUR 95** (Angebote); neu kosten sie EUR 400 bis 575 ([eBay.de](https://www.ebay.de/b/Ibc-Container-1000l/139915/bn_7005383409), [Hornbach](https://www.hornbach.de/c/garten/gartenbau-landschaftsbau/regenwassernutzung/ibc-container/S25197)). Der Versand (EUR 60) frisst den Gewinn; nur mit Abholung in der Region. **Halal und Ehrlichkeit:** nur Tanks mit Lebensmittel-Vorinhalt (kein Alkohol, keine Chemikalien), Vorinhalt im Inserat nennen. Gewinn grob CHF 20 bis 40 pro Tank, nur als Beifang zu anderen Abholungen. Kein eigener Bauplan.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Wohnwagen im Herbst kaufen, im Frühling verkaufen | Ratgeber nennen Herbst und Winter als günstigste Kaufzeit ([promobil](https://www.promobil.de/wohnwagen/neuheiten/im-herbst-guenstig-caravans-kaufen-die-schnaeppchen-saison-wohnmobil-vorjahresmodell/)), aber der Markt fällt: Neuzulassungen in Deutschland Januar bis September 2026 −7,2 %, Wohnwagen im September −18 %, wachsendes Gebrauchtangebot aus den Corona-Jahren drückt die Preise ([web.de](https://web.de/magazine/reise/neuzulassungen-freizeitfahrzeugen-2026-wohnmobile-wohnwagen-minus-42867778), [web.de](https://web.de/magazine/reise/rueckgang-neuzulassungen-hohe-bestaende-staerken-position-kaeufer-42955386)). Hohes Kapital, Prüfpflicht bei der MFK. |
| Faltkajaks (Oru) | Der Hersteller verkauft selbst aufbereitete Boote mit Rabatt (z. B. Bay „Good“ USD 999 statt 1'499) ([Oru](https://www.orukayak.com/collections/good-refurbished-kayaks)); das drückt den Gebrauchtpreis. |
| Kajaks und SUP allgemein | nur Forenmeinungen, widersprüchlich beim Zeitpunkt (Frühling oder Herbst) ([paddlingmag](https://paddlingmag.com/boats/when-is-the-best-time-to-buy-a-kayak/), [Forum](https://forums.paddling.com/t/best-time-to-buy-a-kayak/28849)); keine verkauften Preise, sperrig. |

### Für die nächste Nacht offen

- ESTV-Liste „Begrenzungen 2026“ und SwissBanking-Tabelle im Original lesen: endgültig verlorene Quellensteuer für alle Börsen der Halal-Liste (vor allem Indonesien, Türkei, Golfstaaten, Indien, Pakistan) und ob ein Teil über DA-1 anrechenbar ist.
- Ob Yahoo `exDividendDate` für `.KL`, `.JK` und `.SR` zuverlässig liefert (Stichprobe von 20 Aktien).
- SIX Exchange Regulation: ob ein automatischer Abruf der Management-Transaktionen erlaubt ist; Zahlen aus Zingg et al. 2007 (Springer, frei lesbar).
- Saudi-Arabien: Ergebnis der CMA-Studie zur Ausländer-Grenze.
- Weiterhin offen: Miwa 2019 im Volltext, Japan-Reform nach 2024, Ramadan-Studie 2026, Ricardo-Satz für Fahrzeuge, Gelehrten-Fragen (Musik bei HiFi, Ihtikar bei Klimageräten, Sukuk), schriftliche Fragen an Saxo, `/abo/verlauf` mit `o`, Netzwerk-Freigabe für estv.admin.ch, ideas.repec.org, econpapers.repec.org, cepr.org, interactivebrokers.co.uk, ricardo.ch, etoro.com.

---

## Nacht vom 16. Dezember 2026 (fünfzehnte Suche)

Rund 25 Suchen. Schwerpunkte: **Japan und Ostasien** (Reformen der Börse, Aktionärsgeschenke, Umkehr-Effekt), **Ramadan-Effekt**, **offene Fragen der letzten Nacht** (Australien, Motorrad-Gebühren, Lazy Prices) und Saisonware:
- **Börse:** Quarterly Journal of Finance, Journal of Banking and Finance, Journal of Corporate Finance, CEPR, ECGI, JPX (Börse Tokio), MSCI, Daiwa Institute (DIR), DLRI, Nikkei, Korea Exchange (über Asia Economy, Seoul Economic Daily), KPMG, Property Council Australia, Quantpedia, QuantConnect, Southampton, UNH, Gulf News, The National.
- **Konkurrenz:** IBKR, Robinhood, Questrade, Gemini, App-Store-Seiten von Musaffa, Zoya, Islamicly.
- **Ausserhalb der Börse:** Comparis/Motoscout24, Ricardo-Hilfe, Blick, Netzwoche (Preisüberwacher), bs.ch (MFK), Gumtree, Consumer Reports, eBay.de, Kleinanzeigen, promobil.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk keine Seite zum Öffnen zu (abgewiesen unter anderem econpapers.repec.org, cepr.org, interactivebrokers.co.uk). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei Preisen steht, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Umrechnung: Euro 0,94 Franken.

**App-Code:** Diese Nacht wurde kein App-Code geändert. Die Baupläne beziehen sich auf den Stand von `claude/epic-hypatia-7apja5`: `trendDaten()` in `js/labor.js` liest aus `/abo/verlauf` heute nur Schlusskurse `c`; die Eröffnungskurse `o` sind seit dem 13. Dezember (Bauplan „Tauziehen über Nacht“) geplant, aber noch nicht gebaut.

### Wichtigste Erkenntnis zuerst

**Erstens:** Die Kurzfrist-Umkehr (Platz 5) lässt sich gezielter machen. Eine Studie zeigt: Nur der Teil eines Wochenverlusts, der **während der Handelszeit** entsteht (von der Eröffnung bis zum Schluss), dreht in der Woche danach zurück. Der Teil, der **über Nacht** entsteht (vom Schluss bis zur nächsten Eröffnung, meist wegen Nachrichten), dreht nicht zurück. Das gilt in den USA, Japan, Grossbritannien und der Eurozone. Für A&T heisst das: Verlierer kaufen, deren Verlust am Tag entstand, nicht solche, die über Nacht abgestürzt sind.

**Zweitens (Warnung):** Australien schafft den **50-%-Rabatt auf Kapitalgewinne per 1. Juli 2027** ab. Viele Anleger werden im Juni 2027 Gewinne mitnehmen, solange der Rabatt noch gilt. Das alte Muster „Verlierer im Juni verkaufen, im Juli zurück“ (Bericht vom 15. Dezember) ist 2027 darum gestört. Der Papier-Test darf laufen, zählt aber nicht als Beleg.

**Drittens:** Der viel zitierte **Ramadan-Effekt** (höhere, ruhigere Kurse in muslimischen Ländern während Ramadan) ist **nicht** verlässlich: Neuere Studien finden je nach Land und Marktlage auch negative Renditen. Ramadan 2027 (voraussichtlich 8. Februar bis 9. oder 10. März) nur als Papier-Test.

---

### 1. Kurzfrist-Umkehr nur für Verluste während der Handelszeit (Ergänzung zu Platz 5, nur Labor)

- **Was:** Heute sucht A&T Verlierer der Woche (Platz 5). Neu wird der Wochenverlust in zwei Teile zerlegt:
  - **Tagesteil** (englisch „intraday return“): Summe von Schluss ÷ Eröffnung − 1 der letzten 5 Tage.
  - **Nachtteil** (englisch „overnight return“): Summe von Eröffnung ÷ Schluss des Vortags − 1.
  - Kauf-Kandidat ist nur, wer einen **grossen Tagesverlust** hat (unterstes Fünftel unter den Halal-Aktien der gleichen Börse). Wer vor allem **über Nacht** verloren hat, wird nicht als Umkehr-Kauf gewertet (dort steckt meist eine echte Nachricht dahinter).
- **Warum halal:** normale Käufe erlaubter Aktien mit eigenem Geld; keine Leerverkäufe.
- **Belege:**
  - Kotaro Miwa, „Short-Term Return Reversals and Intraday Transactions“, Quarterly Journal of Finance 2019: Tagesrenditen drehen in der Folgewoche deutlich zurück, Nachtrenditen nicht. Erklärung: Wer am Tag viel verkaufen muss, gibt einen Preisnachlass; Händler, die das abnehmen, verdienen an der Erholung. Der Effekt ist **nicht** stärker bei Nachrichten (also keine Überreaktion), stärker bei wenig gehandelten Aktien und wenn die Märkte unruhig sind. Gilt laut Zusammenfassung in den USA, Japan, Grossbritannien und der Eurozone, auch ohne den letzten Tag ([IDEAS/RePEc](https://ideas.repec.org/a/wsi/qjfxxx/v09y2019i01ns2010139219500022.html), [Quantpedia](https://quantpedia.com/short-term-return-reversals-and-intraday-transactions/)).
  - Japan, Umkehr über einen Monat: getrieben von Verlierern mit **wenig Handelsvolumen** ([Springer-Buchkapitel](https://rd.springer.com/chapter/10.1007/978-4-431-55501-8_21)). Japan gilt als die Industrie-Börse, an der klassisches Momentum kaum wirkt; das passt zur bestehenden Japan-Bremse (9. Dezember).
- **Gegenbelege:** Die Grösse des Effekts in Prozent steht nur im Volltext (nicht geöffnet). Der Effekt ist bei wenig gehandelten Aktien am grössten, wo die Kosten (Spanne) auch am grössten sind. Bei den liquiden Aktien, die A&T kauft, bleibt vermutlich nur ein kleiner Teil.
- **Gewinn und Risiko:** eigene vorsichtige Schätzung **+0,1 bis 0,4 % pro Umkehr-Kauf mehr** als bei der heutigen Regel, vor allem weil die schlechten Fälle (Absturz über Nacht mit Nachricht) wegfallen. Kein zusätzliches Risiko; eher weniger, weil weniger „fallende Messer“ gekauft werden.
- **Automatisierung:** voll. Braucht nur die Eröffnungskurse aus Yahoo (im Tagesverlauf vorhanden).
- **Bauplan für A&T:**
  - KI-Gehirn, Route `/abo/verlauf`: zusätzlich das Feld `o` (Eröffnungskurse) ausliefern (gleiche Arbeit wie beim Bauplan „Tauziehen über Nacht“ vom 13. Dezember, nur einmal bauen).
  - `js/labor.js`, `trendDaten(symbol)`: `tag5 = Σ (c[i] / o[i] − 1)` und `nacht5 = Σ (o[i] / c[i−1] − 1)` über die letzten 5 Tage zurückgeben.
  - `setupErfassen(symbol)`: beide Werte speichern; `SETUP_GRUPPEN`: Gruppe „Umkehr-Art“ mit „Verlust am Tag“, „Verlust über Nacht“, „kein Verlust“.
  - `kandidaten()` in `js/depot.js`: erst nach 3 Monaten Labor und nur bei Vorteil nach Kosten: Umkehr-Pluspunkt nur, wenn `tag5` im untersten Fünftel der eigenen Börse liegt **und** `nacht5 > tag5` (der grössere Teil des Verlusts kam am Tag).

### 2. Japan: tiefes Kurs-Buchwert-Verhältnis mit hoher Eigenkapital-Rendite (nur Labor)

- **Was:** Seit März 2023 verlangt die Börse Tokio (TSE) von Firmen, die unter ihrem Buchwert gehandelt werden (KBV unter 1, englisch „price-to-book below 1“), einen Plan zur Verbesserung. Die TSE veröffentlicht jeden Monat eine Liste, welche Firmen einen Plan offengelegt haben. A&T bevorzugt im Labor japanische Halal-Aktien mit **KBV unter 1,2** und **Eigenkapital-Rendite (ROE, englisch „return on equity“) über 8 %**, die auf der TSE-Liste stehen.
- **Warum halal:** normale Käufe; nur Aktien, die die Halal-Liste schon erlaubt. **Achtung:** Viele billige Japan-Firmen haben sehr viel Bargeld und Wertpapiere; dann fallen sie oft aus den Scharia-Regeln (Bargeld und zinstragende Anlagen höchstens etwa 33 % des Börsenwerts). Nur Aktien von der bestehenden Liste nehmen, nichts neu aufnehmen.
- **Belege:**
  - D’Ercole, Wagner & Yamada, Journal of Corporate Finance (Band 99), auch als CEPR-Arbeitspapier: Anleger bevorzugten nach den TSE-Schritten 2023/24 Firmen mit tiefem KBV, **besonders solche mit hoher ROE**; ausgelöst durch die gesammelte TSE-Liste, obwohl die Pläne schon öffentlich waren; aber **keine** schnelle Verbesserung der Gewinne ([IDEAS](https://ideas.repec.org/p/cpr/ceprdp/19971.html), [ECGI](https://www.ecgi.global/publications/paper-publications/investor-repricing-of-chronic-undervaluation-evidence-from-the)).
  - DLRI (April 2025): Firmen mit offengelegtem Plan stiegen bis September 2024 stärker als Firmen ohne Plan ([DLRI](https://www.dlri.co.jp/english/report_en/202504YK.html)).
  - Fortschritt: Anteil der Prime-Firmen unter KBV 1 auf **27 %** gesunken (−23 Prozentpunkte), Standard-Markt **49 %** (−15) (JPX, April 2026, [JPX](https://www.jpx.co.jp/english/equities/follow-up/b5b4pj000004yqcc-att/vk0khi00000151mi.pdf)); Liste der Offenlegungen: [JPX Follow-up](https://www.jpx.co.jp/english/equities/follow-up/02.html).
  - Korea macht dasselbe („Value-up“): Firmen mit Plan laut Korea Exchange im Jahr +4,5 % gegen −16,9 % ohne Plan; am Tag der Offenlegung etwa +1,5 % über dem Markt ([Asia Economy](https://view.asiae.co.kr/en/article/2026040715183305571), [Seoul Economic Daily](https://en.sedaily.com/finance/2026/05/27/koreas-value-up-program-marks-2nd-anniversary-calls-grow)). Das sind **Rohzahlen ohne Risiko-Bereinigung**.
- **Gegenbelege:** Der grösste Teil der Neubewertung lief schon 2023/24 (MSCI Japan +29 % im Jahr 2023, [MSCI](https://www.msci.com/research-and-insights/blog-post/have-corporate-reforms-in-japan-unlocked-shareholder-value)); was heute noch bleibt, ist unklar. Die TSE selbst sagt, der Nutzen zeige sich vor allem bei Firmen, die ihre Pläne **aktiv** umsetzen ([JPX, Oktober 2026](https://www.jpx.co.jp/english/corporate/news/news-releases/1020/20261027-01.html)). DLRI warnt: Firmen aus der TSE-Beispielsammlung wären auch ohne Plan gestiegen.
- **Gewinn und Risiko:** eigene Schätzung höchstens **+1 bis 2 % pro Jahr** auf den Japan-Teil, und nur, wenn der Effekt noch läuft. Monats-Topf, kein Kurzfrist-Handel. Risiko: Werte-Falle (billig bleibt billig), Yen-Schwankung.
- **Automatisierung:** voll. KBV und ROE liefert Yahoo (Kennzahlen „priceToBook“ und „returnOnEquity“); die TSE-Liste ist eine monatliche Excel-Datei.
- **Bauplan für A&T:** neue Route im KI-Gehirn `/abo/kennzahlen?symbol=` → `{ kbv, roe }` aus Yahoo, einmal pro Woche zwischenspeichern; nächtlicher Abruf der JPX-Liste → `/abo/tse-plan` → `{ code, offengelegt: true, datum }`. In `js/labor.js` Labor-Gruppe „Japan-Reform“ (nur Endung `.T`: KBV < 1,2 und ROE > 8 % und Plan offen). Erst nach 6 Monaten Labor als Pluspunkt für den Monats-Topf, nie für den Tageshandel.

### 3. Japan-Bremse vor den Stichtagen für Aktionärsgeschenke und Dividenden (Ende März und September)

- **Was:** Rund 1'649 japanische Firmen (etwa 4 von 10) geben ihren Aktionären Geschenke (japanisch „kabunushi yūtai“: Gutscheine, Waren, Rabatte), wenn sie am Stichtag Aktien besitzen; die meisten Stichtage liegen am **Monatsende März und September**, zusammen mit der Dividende. Kleinanleger kaufen kurz vorher, am Tag danach („Ex-Tag“) fällt der Kurs. Regel: an der Börse Tokio in den **5 Börsentagen vor dem Monatsende März und September keine neuen Käufe** von Aktien mit Aktionärsgeschenk; Kauf frühestens am Ex-Tag.
- **Warum halal:** nur ein Kauf-Verzicht. Geschenke selbst sind erlaubt, wenn die Ware halal ist (bei Gutscheinen für Alkohol oder Ähnliches das Geschenk nicht annehmen oder verschenken).
- **Belege:** Suzuki & Yasutake, Journal of Banking and Finance 2022: deutlicher **Kursrückgang am Ex-Tag** bei Aktien mit Aktionärsgeschenk ([IDEAS](https://ideas.repec.org/a/eee/jbfina/v143y2022ics0378426622001716.html)). Daiwa Institute: Abschaffung eines Geschenks kostet am Tag nach der Meldung im Schnitt **5 bis 6 Prozentpunkte** ([DIR](https://www.dir.co.jp/english/research/report/others/20230123_023579.html)). Zahl der Firmen: Nikkei, März 2026 (zitiert bei [Wikipedia](https://wikipedia.com/wiki/Shareholder_benefit)). Langfristige Geschenke (für Aktionäre ab 1 Jahr Haltedauer) wirken positiv auf den Kurs ([Gao & Nose, PLOS ONE 2024](https://ideas.repec.org/a/plo/pone00/0300284.html)).
- **Gegenbelege:** Keine Studie gefunden, die einen Anstieg **vor** dem Stichtag und die Erholung **danach** sauber misst. Der Rückgang am Ex-Tag kann einfach dem Wert von Dividende und Geschenk entsprechen (dann kein Vorteil, nur keine Falle).
- **Gewinn und Risiko:** als Bremse klein, eigene Schätzung **+0,1 bis 0,3 % pro Jahr** auf den Japan-Teil. Zusatz-Bremse: Meldung „Abschaffung des Geschenks“ in `/abo/news` → 30 Tage kein Kauf.
- **Automatisierung:** fast voll. Welche Firma ein Geschenk hat, gibt es nicht über Yahoo; einfacher Weg: die Bremse für **alle** `.T`-Aktien in diesen 5 Tagen (verliert wenig, weil nur 10 Börsentage im Jahr).
- **Bauplan für A&T:** `js/welt.js`: Konstante `JP_STICHTAG_SPERRE = ["03", "09"]`; neue Funktion `jpStichtagSperre(datum)` gibt `true` in den letzten 5 Börsentagen dieser Monate (Feiertage in Japan beachten). In `kandidaten()` (`js/depot.js`) Endung `.T` und `jpStichtagSperre(heute)` → nicht kaufen. In `nachrichtenText(symbol)` Warnwörter „shareholder benefit abolish“, „優待廃止“.

### 4. Ramadan-Effekt: nur Papier-Test im Februar 2027

- **Was:** Vom ersten bis zum letzten Ramadan-Tag 2027 (voraussichtlich **Montag, 8. Februar bis 8. oder 9. März**, Eid am 9. oder 10. März, je nach Mondsichtung) misst A&T im Labor, wie sich die Halal-Aktien in Saudi-Arabien, Malaysia, Indonesien und der Türkei gegen ihre Börse und gegen die Monate davor schlagen. Kein Echtgeld-Signal.
- **Warum halal:** nur messen.
- **Belege:** Bialkowski, Etebari & Wisniewski, Journal of Banking and Finance 2012: 14 muslimische Länder 1989 bis 2007, Renditen in Ramadan höher und weniger schwankend, erklärt mit guter Stimmung ([Open University](https://oro.open.ac.uk/55385), [UNH](https://www.unh.edu/unhtoday/node/5497)). Ereignis-Studie 2026 über 78 Länder 2006 bis 2025: in muslimischen Ländern stärker, aber die **Richtung hängt von der Marktlage ab** (IMEFM 2026, nur Zusammenfassung).
- **Gegenbelege:** Eine Studie mit Scharia-Indizes findet für Indonesien, Malaysia und Saudi-Arabien **negative** Ramadan-Renditen; Hasbullah & Masih (2016): äussere Einflüsse (Ölpreis, Euro-Krise) wiegen viel schwerer als die Saison ([MPRA](https://mpra.ub.uni-muenchen.de/72149/)); Southampton: frühere Studien verwechseln den Effekt mit Dezember- und Januar-Effekten, weil Ramadan damals in diese Monate fiel ([Southampton](https://eprints.soton.ac.uk/415866/1/BAR_Submission_Nov_2017.pdf)). In Indonesien vor allem mehr Schwankung, nicht mehr Rendite ([IDEAS, Lai & Windawati 2017](https://ideas.repec.org/a/eee/riibaf/v42y2017icp233-241.html)).
- **Gewinn und Risiko:** keiner (nur Messung). Ehrliche Einschätzung: als Signal **nicht** brauchbar; als Bremse gilt weiter die Eid-Bremse (11. Dezember) für die Schliesstage nach Ramadan.
- **Bauplan für A&T:** `js/welt.js`: `RAMADAN = { 2027: { von: "2027-02-08", bis: "2027-03-09" } }` (nach Mondsichtung korrigieren); `js/labor.js`: Labor-Gruppe „Ramadan ja/nein“ für Endungen `.SR`, `.KL`, `.JK`, `.IS`. Auswertung nach Eid in der Abendprüfung (`pilotPruefung()`), ohne Folgen für Käufe.

### Korrektur: Australien, Juli-Erholung (Bericht vom 15. Dezember)

- Das Gesetz „Treasury Laws Amendment (Tax Reform No. 1) Bill 2026“ hat am **26. Juni 2026** die Zustimmung erhalten: Ab **1. Juli 2027** gilt der 50-%-Rabatt auf Kapitalgewinne nicht mehr; stattdessen Anpassung an die Teuerung und mindestens 30 % Steuer auf Gewinne ([KPMG](https://kpmg.com/us/en/taxnewsflash/news/2026/06/tnf-australia-legislation-amending-capital-gains-tax-and-introduce-new-tax-reform-measures-passes-parliament-with-amendments.html), [Accountants Daily](https://accountantsdaily.com.au/tax-compliance/22595-controversial-cgt-changes-clear-both-houses-of-parliament-2)). Ein zweites Paket ist laut Property Council ebenfalls durch ([Property Council](https://www.propertycouncil.com.au/national/federal-tax-changes-pass-parliament-as-canberra-turns-a-tin-ear-to-housing-warnings)).
- **Folge für A&T:** Im Juni 2027 verkaufen viele Australier wohl eher ihre **Gewinner**, solange der Rabatt gilt. Die Verlierer-Erholung im Juli ist damit unsicherer, und nach 2027 ändern sich die Steuer-Anreize ganz. Bauplan vom 15. Dezember bleibt als Papier-Test; im Feld `depot().saison` zusätzlich `sonderjahr: 2027` setzen, damit die Auswertung 2027 nicht als Beleg zählt.

### Nachtrag: Lazy Prices (Bericht vom 15. Dezember)

- Eine freie Nachprüfung mit S&P-500-Berichten **1993 bis 2024** stützt die Idee im Grundsatz (Firmen mit fast gleichem Text am besten), findet aber keinen einfachen Zusammenhang für die kurze Frist ([Projekt-Seite](https://akankshagavade.github.io/project)). Eine QuantConnect-Strategie (nur Kauf, 100 liquideste US-Aktien) lag Januar 2020 bis Juni 2026 vor SPY, ist aber nicht begutachtet und nutzt einen gekauften Datensatz ([QuantConnect-Forum](https://www.quantconnect.com/forum/discussion/20966)). Bleibt **knapp ausserhalb**, nur Labor.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Kauf nach Aktien-Splits:** Das Weiterlaufen nach der Ankündigung gab es 1975 bis 1999, **nicht mehr 2000 bis 2011**, und nur bei kleinen Aktien ([IDEAS, Finance Research Letters 2021](https://ideas.repec.org/a/eee/finana/v78y2021ics1057521921002660.html), [Boehme & Danielsen, Financial Review 2007](https://ideas.repec.org/a/bla/finrev/v42y2007i4p485-506.html)). Neuere Arbeit: nach Splits sogar schwächere Reaktionen auf Quartalszahlen ([SSRN, „Evading the Torpedo“](https://papers.ssrn.com/abstract=3853047)).
- **Kauf nach neuer Analysten-Abdeckung:** Der Kurssprung passiert in den 1 bis 2 Tagen um die Meldung (etwa +3 bis 4 %, [Aalto-Masterarbeit](https://epub.lib.aalto.fi/en/ethesis/id/14046)); für A&T zu spät. Nur **Wieder-Aufnahmen** der Abdeckung bringen nach Kosten über 3 bis 6 Monate etwas ([Journal of Banking and Finance 2018](https://ideas.repec.org/a/eee/jbfina/v94y2018icp208-220.html)), dafür braucht es aber kostenpflichtige Analysten-Daten. Zurückgestellt.
- **Abbau von Kreuzbeteiligungen in Japan** (Firmen verkaufen gegenseitige Aktienpakete): keine Studie zu Kursen nach der Ankündigung gefunden, nur Kommentare ([T. Rowe Price](https://www.troweprice.com/financial-intermediary/ch/en/thinking/articles/2025/q1/how-investors-are-tracking-progress-on-japans-efforts-to-unwind-.html)).

### Konkurrenz: was neu ist

- **IBKR Autonomous Trading** (KI-Programme dürfen selbst Aufträge geben, in einem abgetrennten Teil des Kontos, englisch „AI Partition“): laut IBKR nur für **Einzelkonten ohne Margin** (gut für Halal: kein Kredit möglich), nur über IBKR LLC (USA), Australien, Irland und Singapur. Für IBKR U.K. (dort sind Schweizer Kunden) steht weiterhin „nicht offen für neue Anmeldungen“ ([FinTech Times](https://thefintechtimes.com/interactive-brokers-launches-autonomous-ai-trading-capability), [Good Money Guide](https://goodmoneyguide.com/trading/interactive-brokers-launches-autonomous-ai-trading/)). Die IBKR-Seite liess sich nicht öffnen, also nicht neu geprüft. Weiter gilt: Saxo OpenAPI oder IBKR „Entwurf + Freigabe“ (Platz 3).
- **Robinhood:** etwa **150'000 Konten** für KI-Agenten seit Mai 2026, nur Aktien ([Finance Magnates](https://www.financemagnates.com/forex/robinhood-launches-ai-agent-accounts-for-automated-trading-and-payments/)); in der Schweiz nicht verfügbar. **Questrade** (Kanada): Strategie in Alltagssprache beschreiben, die Plattform baut und führt sie aus ([fintech.ca](https://www.fintech.ca/2026/07/29/questrade-pushes-into-agentic-finance/)). Das ist genau, was A&T mit Autopilot und Labor schon macht; der Vorsprung von A&T bleibt die Halal-Prüfung im Programm.
- **Musaffa, Zoya, Islamicly:** nichts Neues mit Bezug zu Gewinn; Islamicly meldet automatisch, wenn sich der Halal-Status einer Aktie ändert ([App Store](https://apps.apple.com/app/id1484332448)). A&T hat das mit der „Halal am Rand“-Bremse (5. Dezember) schon im Plan.
- **Gemini** (Krypto): KI-Handel über MCP; für A&T nicht relevant (Krypto vorerst nicht).

---

### Ausserhalb der Börse

#### 5. Fitnessgeräte: Kauf- und Verkaufsmonate korrigieren (Ergänzung zu Concept2, Platz 10)

- **Was:** Bisher galt „Januar verkaufen“. Neu: Concept2-Rudergeräte und ähnliche Markengeräte im **Oktober und November** kaufen, im **Januar** oder im **Mai und Juni** verkaufen.
- **Warum halal:** echte Ware, Meterstand und Mängel offen angeben.
- **Belege:** Gumtree (Grossbritannien), eigene Daten Januar 2025 bis Januar 2026: Preise für Gewichte und Heimfitness am höchsten im **späten Frühling und Frühsommer**, die besten Schnäppchen im **Herbst und November**; kleine Spitzen im Januar ([Gumtree](https://www.gumtree.com/info/life/p/sports-leisure/fitness-gym-equipment/second-hand-gym-equipment-prices-gumtree/)). Neugeräte: Januar ist der stärkste Verkaufsmonat ([Consumer Reports](https://www.consumerreports.org/cro/news/2015/11/best-places-to-buy-exercise-equipment/index.htm)). **Gegenbeleg:** keine Daten für Rudergeräte und keine für die Schweiz; ein Ratgeber sieht im Februar/März viele billige Geräte nach aufgegebenen Neujahrs-Vorsätzen ([Garage Gym Reviews](https://garagegymreviews.com/how-to-sell-a-used-treadmill)), das wäre ein zweites Kauf-Fenster.
- **Gewinn und Risiko:** unverändert grob **CHF 100 bis 170 pro Gerät**; die Korrektur vermeidet vor allem Käufe zu Spitzenpreisen.
- **Bauplan für A&T:** `js/occasion.js` (geplant), Eintrag Concept2 in `EINKAUF_LIMITEN`: `kaufMonate: [2,3,10,11]`, `verkaufMonate: [1,5,6]`.

#### 6. Motorräder: Gebühren und Prüfpflicht (Ergänzung zu Nummer 5 vom 15. Dezember)

- **Inserat Motoscout24.ch** (über Comparis): **CHF 39 für 14 Tage, CHF 59 für 30 Tage, CHF 99 für 60 Tage**, fester Preis statt Provision ([Comparis](https://en.comparis.ch/motorrad/inserieren/default)).
- **Ricardo:** seit 12. Januar 2026 eine **rückerstattbare Inserat-Gebühr** für Fahrzeuge ab CHF 3'000 ([Ricardo-Hilfe](https://help.ricardo.ch/hc/en-ch/articles/21355925904284)); Erfolgsprovision je nach Warenart 8 bis 12 % ([Blick](https://www.blick.ch/wirtschaft/neues-gebuehrenmodell-bei-ricardo-was-gut-laeuft-kostet-mehr-provision-id18502634.html)); nach einer Abmachung mit dem Preisüberwacher 10 % Rabatt auf verschiedene Formate spätestens ab 1. April 2026 ([Netzwoche](https://www.netzwoche.ch/news/2026-01-07/preisueberwacher-regelt-tarife-grosser-anzeigenplattformen)). Genauen Satz für Fahrzeuge vor dem ersten Verkauf nachsehen.
- **MFK Basel-Stadt:** Bei der Einlösung eines Occasions-Fahrzeugs muss es **amtlich geprüft** werden, wenn die erste Zulassung mehr als 10 Jahre zurückliegt **und** die letzte Prüfung nicht mehr im Prüf-Abstand ist ([bs.ch](https://www.bs.ch/ls/node/29729)). Darum lieber Maschinen jünger als 10 Jahre oder mit frischer Prüfung kaufen. Fahrzeugausweis kostet CHF 30. Ob das auch beim reinen Halterwechsel gilt, steht nicht sicher da: bei der MFK nachfragen (fahrzeuge@jsd.bs.ch).
- **Bauplan für A&T:** in `EINKAUF_LIMITEN` beim Motorrad `gebuehr: 0` und neues Feld `fixkostenCHF: 59 + 30` (Inserat + Ausweis), dazu `pruefungNoetig: jahrgang <= heute − 10 && !pruefungFrisch` → dann `maxEinkaufCHF` um CHF 300 senken (Prüfung plus kleine Reparaturen, eigene Schätzung).

#### 7. Glatz-Sonnenschirme im Winter kaufen, im Frühling verkaufen (schwach belegt)

- **Was:** Grosse Sonnenschirme der Schweizer Firma Glatz (Frauenfeld; Modelle Fortello, Palazzo, Sombrano) aus Wohnungs-Räumungen, Umzügen und Gastro-Konkursen von Oktober bis Februar kaufen, im April bis Juni verkaufen. Nur mit Sockel und intakter Bespannung.
- **Warum halal:** echte Ware; Schweizer Hersteller, kein Eintrag auf Boykott-Listen gefunden (in der Boycat-App prüfen). Ausbleichen und Flecken offen zeigen.
- **Belege:** Ricardo, **Angebote**: Fortello 350 × 350 cm CHF 1'100 (Gebot) bzw. CHF 1'200 (sofort), Palazzo Noblesse 400 × 500 cm ab CHF 1'790 ([Ricardo](https://www.ricardo.ch/de/b/glatz/)); eBay.de Angebote EUR 60 bis 2'100 ([eBay.de](https://www.ebay.de/b/Glatz-Sonnenschirme-fur-Garten-Terrasse/180998/bn_81914560)). **Keine verkauften Preise und kein Beleg** für einen Saison-Unterschied gefunden.
- **Gewinn und Risiko:** eigene grobe Schätzung CHF 150 bis 400 pro Schirm, falls der Einkauf deutlich unter CHF 700 gelingt. Sperrig (Sockel bis 100 kg und mehr), nur mit Anhänger; Bespannung neu ist teuer.
- **Automatisierung:** gespeicherte Suchen („Glatz“, „Sonnenschirm Gastro“, „Glaz“); Rest Handarbeit.
- **Bauplan für A&T:** nur Beobachtung: `EINKAUF_LIMITEN` `{ kategorie: "Garten", modell: "Glatz Fortello 350", verkauftCHF: null, kaufMonate: [10,11,12,1,2], verkaufMonate: [4,5,6], status: "beobachten" }`. Erst wenn eigene Notizen zu **verkauften** Preisen da sind, ein Einkaufs-Limit setzen.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Dachzelte | Ein Händler verkauft wegen Geschäftsaufgabe **580 neue Zelte zum halben Preis** ([promobil](https://www.promobil.de/zubehoer/50-rabatt-auf-dachzelte-580-marken-zelte-zum-halben-preis/)); gebraucht nur **Angebote** EUR 895 bis 1'650 ([Kleinanzeigen](https://www.kleinanzeigen.de/dachzelt/k0)), keine verkauften Preise. Neuware drückt den Markt. |
| Lastenvelos | fast alle mit Elektro-Antrieb: gleiche Gründe wie beim E-Bike-Handel (Akku-Risiko, grosser Wertverlust, Bericht vom 3. Dezember). |
| Gebrauchte Laufbänder | kein Beleg für Preise; schwer, Transport teuer; Ratgeber widersprechen sich beim Zeitpunkt. |

### Für die nächste Nacht offen

- Miwa 2019: Grösse der Umkehr nach Tagesverlusten (Volltext, SSRN 3174484); ob es eine Nachprüfung nach 2019 gibt.
- Japan-Reform: ob die Kurs-Wirkung nach 2024 noch messbar ist (D’Ercole et al. im Volltext); Bargeld-Anteil der billigen Japan-Firmen gegen die Scharia-Grenze prüfen.
- Ramadan-Studie 2026 (78 Länder, IMEFM): in welchen Marktlagen positiv, in welchen negativ.
- Ricardo: genauer Provisions-Satz für Fahrzeuge nach dem Rabatt des Preisüberwachers; MFK Basel-Stadt: Prüfpflicht beim Halterwechsel.
- Weiterhin offen: Gelehrten-Fragen (Musik bei HiFi, Ihtikar bei Klimageräten, Sukuk), schriftliche Fragen an Saxo, `/abo/verlauf` mit `o` und auf 1 bis 2 Jahre verlängern, Netzwerk-Freigabe für arxiv.org, nber.org, econpapers.repec.org, cepr.org, interactivebrokers.co.uk, catawiki.com, ricardo.ch.

---

## Nacht vom 15. Dezember 2026 (vierzehnte Suche)

Rund 45 Suchen, diesmal mit dem Schwerpunkt **Börsen ausserhalb der USA** (Malaysia, Indonesien, Saudi-Arabien, Australien) und **Saisonware mit hohem Stückpreis**:
- **Börse:** Emerald (IMEFM), Journal of Finance, Journal of Financial Economics, EconPapers, NBER, arXiv, AQR, CFA Institute, Stanford GSB, ASX/AMP, Sharecafe, MDPI, CXO Advisory, Quantpedia, GitHub-Nachprüfungen.
- **Ausserhalb der Börse:** Comparis, Swiss Marketplace Group (Motoscout24), RevZilla, Kanton Basel-Stadt, Tesla Schweiz, eBay, Fred Miranda, Aucfan, Leica, Kamerastore, tutti, MediaMarkt, Decathlon, FINN.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk **keine Seite** zum Öffnen zu (unter anderem arxiv.org, nber.org). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei Preisen steht, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Umrechnung: Euro 0,94, Dollar 0,80, Yen 0,0053, Norwegische Krone 0,079 Franken.

**App-Code:** Diese Nacht wurde kein App-Code geändert. Die Baupläne beziehen sich auf den Stand von `claude/epic-hypatia-7apja5` (`trendDaten()` in `js/labor.js` liefert heute `tage5`, `tage20`, `tage60`, `ueber20`, `ueber50`, `abstandHoch`; `BOERSEN_ZEIT` in `js/welt.js` kennt KL, JK, SR und AX).

### Wichtigste Erkenntnis zuerst

**Erstens:** Eine neue Studie (2026) prüft genau die Märkte, in denen A&T viele Halal-Aktien hat: **Malaysia, Indonesien, Saudi-Arabien und Pakistan**, und zwar mit **Scharia-konformen Aktien**. Nach einem **grossen Kurssprung nach oben** steigt der Kurs in den nächsten 10 Tagen im Schnitt **weiter** (der Markt reagiert zu schwach). Nach einem **grossen Absturz** erholt er sich eher (der Markt reagiert zu stark). Das passt zum Platz 7 („Kurssprung mit Grund“), der bisher nur für die USA belegt war, und gibt eine einfache Regel für die Börsen KL, JK und SR.

**Zweitens (jetzt handeln, ausserhalb der Börse):** **Motorräder** sind im Winter im Schnitt günstiger als im Frühling (Händler- und Versicherer-Angaben: grob 6 bis 15 %). Die Einkaufs-Zeit ist **jetzt bis Februar**, der Verkauf März bis Mai. Hoher Stückpreis (Schnitt auf Motoscout24 etwa CHF 10'500), aber auch hohes Kapital und Handarbeit.

**Drittens:** Zwei Ideen mit grossem Namen sind für A&T **nicht** mehr brauchbar: das „Kunden-Momentum“ (Kurs des Grosskunden zeigt den Kurs des Lieferanten an) hat nach der Veröffentlichung von 2008 **verloren**, und der „Gewinn-Überhang“ (Capital Gains Overhang) ist nicht stabil.

---

### 1. Kurs-Schocks bei Halal-Aktien in Malaysia, Indonesien und Saudi-Arabien (nur Labor)

- **Was:** Ein „Schock“ ist ein Tag, an dem die Rendite einer Aktie mehr als **2 Standardabweichungen** (2-mal die übliche Schwankung) vom Durchschnitt der letzten 50 Tage abweicht. Regel für die Börsen KL (Malaysia), JK (Indonesien) und SR (Saudi-Arabien):
  - **Schock nach oben:** Die Aktie bekommt für die nächsten 10 Börsentage einen Pluspunkt (der Anstieg setzt sich laut Studie fort).
  - **Schock nach unten:** Die Aktie kommt auf eine Merkliste für einen **Erholungs-Kauf** am Tag danach, aber nur, wenn es **keine schlechte Nachricht** gibt (Gewinnwarnung, Betrug, Streichung von der Scharia-Liste). Das deckt sich mit der Kurzfrist-Umkehr auf Platz 5.
- **Warum halal:** normale Käufe erlaubter Aktien mit eigenem Geld, keine Leerverkäufe. Die Studie selbst untersucht Scharia-konforme Aktien.
- **Belege:**
  - Carvalho, Pacheco & Lobão, „Short-term predictability of Islamic stocks following price shocks: evidence from four emerging markets“, International Journal of Islamic and Middle Eastern Finance and Management (IMEFM) 2026, Indonesien, Malaysia, Pakistan, Saudi-Arabien 2015 bis 2024: deutlich **zu schwache Reaktion auf positive Schocks** und **zu starke Reaktion auf negative Schocks**, gemessen über 10 Tage; Islam- und normale Aktien verhalten sich kaum verschieden ([EconPapers](https://econpapers.repec.org/RePEc:eme:imefmp:imefm-07-2025-0545), [Repositório UPT](https://repositorio.upt.pt/entities/publication/cc64115c-7f8a-452c-b9d7-a048a6d9a61c)).
  - Saudi-Arabien, Quartalszahlen ohne Analysten: zu schwache Reaktion auf gute Zahlen, zu starke auf schlechte, danach Aufwärts-Drift ([Alzahrani & Skerratt 2010](https://ideas.repec.org/a/ids/ijmefi/v3y2010i4p338-358.html), [Brunel](https://bura.brunel.ac.uk/bitstream/2438/5110/1/0940%5b1%5d.pdf)).
  - Indonesien: Drift nach Quartalszahlen bis etwa 30 Tage, deutlich in der ersten Woche (International Journal of Economics and Financial Issues 2024, [DOAJ](https://doaj.org/article/21f879ef99da445aa1673f308b5c9783)).
- **Gegenbelege:** Die Grösse des Effekts (Prozent pro Schock) steht nur im gesperrten Volltext. Gemessen vor Kosten; in Indonesien und Malaysia sind kleine Aktien teuer zu handeln (grosse Spanne). Pakistan (KA) liefert Yahoo nicht, dort also nicht nutzbar.
- **Gewinn und Risiko:** eigene vorsichtige Schätzung **+0,3 bis 1 % pro Schock-Kauf** vor Kosten, nach Kosten bei liquiden Aktien vielleicht die Hälfte. Wenige Fälle pro Monat. Risiko: Absturz mit echtem Grund (dann keine Erholung), darum die Nachrichten-Prüfung.
- **Automatisierung:** voll. Braucht nur die Schlusskurse aus `/abo/verlauf` und die Nachrichten aus `/abo/news`.
- **Bauplan für A&T:**
  - `js/labor.js`, `trendDaten(symbol)`: aus den letzten 51 Schlusskursen die Tagesrenditen `r`, dann `mittel` und `sd` der 50 Renditen vor heute; Feld `schockZ = (r[heute] - mittel) / sd` zurückgeben.
  - `setupErfassen(symbol)`: `schockZ` speichern; `SETUP_GRUPPEN`: Gruppe „Schock (nur KL, JK, SR)“ mit „über +2“, „unter −2“, „normal“.
  - `kandidaten()` in `js/depot.js`: erst nach 3 Monaten Labor und nur bei Vorteil nach Kosten: Endung `.KL`, `.JK`, `.SR` mit `schockZ > 2` in den letzten 10 Tagen `punkte += 1`. Negativer Schock: nur wenn `nachrichtenText(symbol)` keine Warnwörter enthält (z. B. „Gewinnwarnung“, „Untersuchung“, „Shariah non-compliant“).
  - In `kaufCheckliste()` (`js/strategie.js`) Hinweis: „Schock ohne Nachricht ≠ Schock mit Nachricht“.

### 2. Text-Änderungen im Quartals- und Jahresbericht als Bremse („Lazy Prices“, nur USA, nur Labor)

- **Was:** Das KI-Gehirn vergleicht den neuen 10-Q oder 10-K (Quartals- bzw. Jahresbericht an die SEC) mit dem Bericht ein Jahr zuvor. Ändert eine Firma ihren Text **stark** (unterstes Fünftel der Ähnlichkeit), kauft A&T 3 Monate lang keine neuen Aktien dieser Firma. Firmen mit fast gleichem Text dürfen normal gekauft werden.
- **Warum halal:** öffentliche Pflichtberichte lesen; nur ein Kauf-Verzicht.
- **Belege:**
  - Cohen, Malloy & Nguyen, „Lazy Prices“, Journal of Finance 2020, Berichte 1995 bis 2014: Firmen, die ihren Text stark ändern, haben danach schlechtere Gewinne, mehr schlechte Nachrichten und sogar mehr Konkurse. Kauf der „Nicht-Änderer“ minus Verkauf der „Änderer“ bis **1,88 % pro Monat**, der Abstand wächst bis 18 Monate; keine Reaktion am Tag der Veröffentlichung, weil kaum jemand die Berichte liest ([EconPapers](https://econpapers.repec.org/RePEc:bla:jfinan:v:75:y:2020:i:3:p:1371-1415), [NBER](https://www.nber.org/papers/w25084)).
- **Gegenbelege:** Keine begutachtete Nachprüfung nach 2014 gefunden. Freie Nachprüfungen auf GitHub sind uneinig: bei den S&P-500-Firmen nur ein schwacher Effekt im Kapitel „Risiken“ (etwa 0,21 % pro Monat), andere Messarten ohne Effekt ([GitHub, Shardul-Pandit](https://github.com/Shardul-Pandit/Lazy-Prices), [GitHub, iqueipopg](https://github.com/iqueipopg/lazy-prices)). Werbe-Seiten mit „22 % Gewinn“ nicht beachten. Die Änderung nur im Risiko-Kapitel wurde am 14. Dezember schon verworfen; hier geht es um den **ganzen** Bericht.
- **Gewinn und Risiko:** als Bremse eigene Schätzung **+0,2 bis 0,6 % pro Jahr** auf den US-Teil der Einzelaktien. Kein eigenes Risiko.
- **Automatisierung:** voll und gratis (SEC EDGAR, Volltext der Berichte). Rechenaufwand im KI-Gehirn: pro Bericht ein Wort-Zähl-Vergleich (Kosinus-Ähnlichkeit, ein einfaches Mass, wie gleich zwei Texte sind).
- **Bauplan für A&T:** im KI-Gehirn ein nächtliches Skript: für jede US-Halal-Aktie mit neuem 10-Q/10-K (`data.sec.gov/submissions/CIK##########.json`) den Bericht und den vom Vorjahr laden, Kosinus-Ähnlichkeit der Wort-Häufigkeiten rechnen, Fünftel über alle Firmen des Quartals bestimmen. Route `/abo/textwechsel` → `{ symbol, aehnlichkeit, fuenftel, datum }`. In `js/labor.js` Labor-Gruppe „Text-Änderung“; in `kaufCheckliste()` erst nach 6 Monaten Labor Punkt „Bericht nicht stark umgeschrieben (unterstes Fünftel)“. Absender bei EDGAR neutral, ohne persönliche Daten.

### 3. Australien: Steuer-Verkäufe im Juni, Erholung im Juli (nur Papier-Test, Juni 2027)

- **Was:** Das Steuerjahr in Australien endet am **30. Juni**. Viele Anleger verkaufen im Juni ihre Verlierer, um Steuern zu sparen. Ende Juni kauft A&T im Übungs-Depot die Halal-Aktien an der ASX (Endung `.AX`), die im australischen Steuerjahr (1. Juli bis Ende Juni) am meisten verloren haben, und verkauft sie Mitte Juli. Gleiche Idee wie der Jahreswechsel vom 7. Dezember, nur ein halbes Jahr versetzt.
- **Warum halal:** normale Käufe mit eigenem Geld; keine Leerverkäufe (Hedgefonds nutzen die Verkaufs-Seite, A&T nur die Kauf-Seite).
- **Belege:**
  - Brown, Keim, Kleidon & Marsh, Journal of Financial Economics 1983: in Australien Saison-Effekte im Juli und August, passend zum Steuerjahr ([Stanford GSB](https://www.gsb.stanford.edu/faculty-research/working-papers/stock-return-seasonalities-tax-loss-selling-hypothesis-analysis)).
  - Brown, Ferguson & Sherry, Accounting & Finance 2010, 1994 bis 2007: deutlich mehr Verkäufe der Verlierer im Juni und eine **Erholung im Juli**, besonders bei kleinen Bergbau-Aktien ([EconPapers](https://econpapers.repec.org/RePEc:bla:acctfi:v:50:y:2010:i:4:p:783-808)).
  - Händler-Auswertungen: kleine Kandidaten im Juni etwa −5 %, im Juli etwa +2 % zurück (Baillieu Holst, älter); laut MST Marquee hat das Muster seit 2000 in **72 %** der Jahre gewirkt ([Sharecafe 2026](https://www.sharecafe.com.au/2026/06/17/tax-loss-selling-strategy-disrupted-by-rebound/)).
- **Gegenbelege:** 2026 hat es **nicht** gewirkt: Ein Korb von Goldman Sachs mit Steuer-Verlierern lag im Juni 6 % **vor** dem Markt (geplante Änderung der Kapitalgewinn-Steuer). AMP (ASX-Blog 2024): der Juli-Vorteil ist in den letzten Jahren kleiner geworden ([ASX](https://asx.com.au/blog/investor-update/2024/the--best--and-the--worst--months-for-shares)). Keine neue begutachtete Studie nach 2010. Bergbau-Aktien sind oft nicht halal oder sehr spekulativ.
- **Gewinn und Risiko:** grob **+1 bis 2 % auf den eingesetzten Teil in 2 bis 3 Wochen**, aber nur in etwa 7 von 10 Jahren. Klein halten (höchstens 5 % des Depots).
- **Automatisierung:** voll.
- **Bauplan für A&T:** `js/autopilot.js`, `pilotPruefung()`: vom 20. bis 28. Juni in der Abendprüfung die Liste „ASX-Verlierer des Steuerjahres“ mitgeben (aus `/abo/verlauf` mit `range=1y`, Rendite seit 1. Juli des Vorjahres, nur Aktien mit genug Umsatz). Neues Feld `depot().saison = { name: "AX-Juli", kaufBis: "06-28", verkaufAb: "07-12", maxAnteil: 0.05 }`. Im Labor eigene Gruppe „Saison AX-Juli“. Erst nach dem Papier-Test 2027 mit echtem Geld.

### 4. Ungewöhnlich hohes Handelsvolumen ohne grosse Kursbewegung (High-Volume Return Premium, nur Labor)

- **Was:** Wird eine Aktie an einem Tag oder in einer Woche **viel mehr gehandelt als sonst** (oberstes Zehntel der letzten 50 Tage), **ohne** dass der Kurs stark springt, steigt sie danach im Schnitt etwas besser als andere. Erklärung: Die Aktie wird von mehr Anlegern bemerkt (englisch „Visibility“, Sichtbarkeit).
- **Warum halal:** nur eine Auswahl, normaler Kauf.
- **Belege:** Gervais, Kaniel & Mingelgrin, Journal of Finance 2001 (USA, Wirkung über etwa 50 Tage, [EconPapers](https://econpapers.repec.org/RePEc:bla:jfinan:v:56:y:2001:i:3:p:877-919)); Kaniel, Ozoguz & Starks, Journal of Financial Economics 2012: in **41 Ländern**, Industrie- und Schwellenländer, nicht durch Risiko oder Liquidität erklärt ([EconPapers](https://econpapers.repec.org/RePEc:eee:jfinec:v:103:y:2012:i:2:p:255-279)); Korea 2020 bis 2024 vorhanden, aber vermischt mit Kleinanleger-Effekten ([Kang, arXiv 2025](https://arxiv.org/abs/2512.14134)).
- **Gegenbelege:** Viel Volumen durch **neue Kleinanleger** sagt schlechtere Renditen voraus (Barber et al. 2022, zitiert bei Kang). A&T hat dafür schon die Rummel-Bremse (6. Dezember); beides muss zusammen geprüft werden. Keine Nachprüfung nach 2012 für viele Länder gefunden.
- **Gewinn und Risiko:** eigene Schätzung höchstens **+0,3 bis 0,8 % pro Jahr** als Zusatzpunkt; kein eigenes Risiko.
- **Automatisierung:** voll; `/abo/verlauf` liefert das Volumen `v` schon (siehe Bauplan „Kurssprung mit Grund“, 6. Dezember).
- **Bauplan für A&T:** `trendDaten()`: `volZehntel` = Rang des heutigen Volumens unter den letzten 50 Tagen; `setupErfassen()` speichert `hohesVolumenOhneSprung = volZehntel >= 9 && Math.abs(tagesAenderung) < 1.5 * schwankung(symbol)`. Labor-Gruppe „Volumen-Schub ohne Sprung“. Nur bei Vorteil nach 3 Monaten `punkte += 0.5` in `kandidaten()`, und nie bei Aktien, die die Rummel-Bremse auslöst.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Kunden-Momentum (Customer Momentum):** Steigt der Kurs eines Grosskunden, steigt später der des Lieferanten (Cohen & Frazzini 2008, [AQR](https://www.aqr.com/insights/research/journal-article/economic-links-and-predictable-returns); 22 Länder auf Branchen-Ebene, [Shahrur et al., FAJ 2010](https://rpc.cfainstitute.org/research/financial-analysts-journal/2010/return-predictability-along-the-supply-chain-the-international-evidence)). Nach der Veröffentlichung 2005 bis 2018 **negativ**, nach Börsenwert gewichtet nicht von null verschieden ([Pinchuk, arXiv](https://ideas.repec.org/p/arx/papers/2301.11394.html)). Dazu müssten Kunden-Listen aus den 10-K von Hand zugeordnet werden.
- **Gewinn-Überhang (Capital Gains Overhang):** sagt Renditen voraus, verschwindet aber, sobald man die Verkaufs-Neigung genauer misst ([Tsinghua-Arbeitspapier](https://www.pbcsf.tsinghua.edu.cn/__local/7/F2/46/2791B196CF976B77FC540000D33_75631A61_77521.pdf?e=.pdf)).
- **Verlust aller Analysten (Coverage Termination):** Kurs fällt am Tag der Meldung um 0,5 bis 1,1 %, danach kein belegtes Weiterlaufen; für A&T zu spät ([NYU](https://archive.nyu.edu/bitstream/2451/26341/2/07-25.pdf)).
- **Generalversammlung weit weg vom Firmensitz als Warnzeichen:** belegt (schlechtere Kurse in den 6 Monaten danach, 9'616 Versammlungen 2006 bis 2010, [Li & Yermack, Journal of Corporate Finance 2016](https://ideas.repec.org/a/eee/corfin/v38y2016icp318-334.html)), aber Ort und Datum stehen nur im Text der Einladung (DEF 14A), alte Daten, Grösse des Effekts nicht gefunden. Zurückgestellt.
- **Kurs-Anstieg vor der Generalversammlung:** vor der Versammlung gute Nachrichten, danach Umkehr ([Dimitrov & Jain 2011, zitiert bei NBER](https://www.nber.org/papers/w19991.pdf)); keine handelbare Regel nach Kosten gefunden.
- **Steuer-Verkäufe in Grossbritannien (April) und Indien (März):** keine Studie gefunden.
- **Saudi-Arabien, Wochentag- und Hijri-Monats-Effekte:** nur vor der Umstellung des Wochenendes 2013 belegt ([Alsayari & Wickremasinghe 2022](https://vuir.vu.edu.au/46257/)). Der Vor-Feiertags-Effekt vor religiösen Feiertagen am Golf ist belegt ([MDPI 2022](https://mdpi.com/2227-7072/10/4/103)), bleibt aber wegen der Stop-Lücke bei der Eid-Bremse (11. Dezember).
- **Neue Arbeitspapiere 2026** („Reviving Anomalies“ mit 153 Firmen-Merkmalen und Lern-Modell, „Disclosure Drift“): nur Zusammenfassungen hinter Bezahlschranke, Lern-Modelle mit Überanpassungs-Gefahr ([CXO](https://www.cxoadvisory.com/?p=47878), [SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6444659)). Beobachten, nicht bauen.

### Konkurrenz: was neu ist

- **Trade Republic** handelt seit dem 2. Juli 2026 an **30 Börsen** (auch Xetra, Euronext, Nasdaq, NYSE) für **EUR 1 pro Auftrag** („Best Price“) oder EUR 2 an einer selbst gewählten Börse, als Folge des EU-Verbots von Zahlungen für Auftragsfluss (Payment for Order Flow) ([justETF](https://www.justetf.com/de/academy/trade-republic-news-market-maker.html), [t3n](https://t3n.de/news/trade-republic-jetzt-mit-30-boersenplaetzen-wird-der-handel-jetzt-guenstiger-1751396/)). Für A&T trotzdem **nicht** nutzbar: keine offene Schnittstelle für eigene Programme, und Trade Republic ist nach eigener Kenntnis nicht für Kunden mit Wohnsitz in der Schweiz offen (nicht neu geprüft). Als Kosten-Vergleich für IBKR und Saxo merken.
- **Wahed:** plant mit SEDCO Capital Scharia-konforme Immobilien-Anlagen in Mekka und Medina (September 2026, erst angekündigt) und hat in Malaysia Bruchteils-Immobilien ab RM 500 gestartet (Juli 2026) ([Wahed](https://www.wahed.com/news/wahed-opens-property-investment-in-malaysia-from-rm500)). Kein kurzfristiger Handel, für das Ziel von A&T nicht wichtig.
- **Zoya:** Zakat-Rechner, der Depots von Brokern einliest ([Zoya-Blog](https://blog.zoya.finance/de/eine-neue-methode-um-zakat-mit-zoya-zu-berechnen-und-zu-spenden/)); kein Gewinn-Thema.
- **Composer (SoFi), Alpaca, eToro, Musaffa, Islamicly:** nichts Neues über das hinaus, was im Bericht schon steht.

---

### Ausserhalb der Börse

#### 5. Motorräder im Winter kaufen, im Frühling verkaufen (Einkauf jetzt bis Februar)

- **Was:** Gut gepflegte, beliebte Occasions-Motorräder (z. B. mittlere Reise- und Naked-Bikes, wenige Vorbesitzer, Service-Heft) von **Dezember bis Februar** von Privaten kaufen, die vor dem Winter nicht mehr zahlen wollen (Versicherung, Steuer, Platz), und von **März bis Mai** wieder verkaufen. Keine Umbauten, keine Unfall-Maschinen.
- **Warum halal:** echte Ware, eigener Besitz vor dem Verkauf, Preis offen. Mängel **immer** nennen; einen bekannten Mangel zu verschweigen wäre Täuschung (und macht einen Ausschluss der Gewährleistung ungültig). Kein Kredit, kein Leasing.
- **Belege:**
  - Comparis: Occasionen sind im Herbst und Winter tendenziell günstiger, weil die Nachfrage im Frühling anzieht ([Comparis](https://www.comparis.ch/motorradversicherung/motorrad-fahren/motorrad-kauf)).
  - Saison-Unterschied: RevZilla (US-Händler) etwa **15 %** vom Frühlings-Hoch bis in den Winter ([RevZilla](https://www.revzilla.com/common-tread/used-motorcycle-pricing-trend)); ein Händler-Blog nennt nur **6 bis 8 %** ([Viking Bags](https://www.vikingbags.com/blogs/news/motorcycles-are-cheaper-in-the-winter)). **Gegenstimme:** beliebte Modelle halten ihren Preis auch im Winter ([vergleich.org](https://www.vergleich.org/motorrad-winterkauf-schnaeppchen-mythos/)). Keine Studie mit Schweizer Inseraten gefunden.
  - Durchschnittspreis auf Motoscout24 etwa **CHF 10'500** (Angebote, Swiss Marketplace Group 2025, [Medienmitteilung](https://swissmarketplace.group/wp-content/uploads/2025/06/Press-release_MotoScout24.docx.pdf)).
  - Basel-Stadt: Kontrollschilder bis 12 Monate hinterlegen für CHF 40 (beide Schilder), die Versicherung wird automatisch benachrichtigt ([bs.ch](https://www.bs.ch/themen/mobilitaet/kontrollschilder/deponierung-von-kontrollschildern)).
  - Gewährleistung: ohne andere Abmachung 2 Jahre (Art. 197 und 210 OR, [AXA](https://www.axa.ch/de/privatkunden/blog/unterwegs/reisen-und-freizeit/kaufvertrag-motorrad.html)); im schriftlichen Kaufvertrag „wie besichtigt und probegefahren, unter Ausschluss der Gewährleistung“ vereinbaren, bekannte Mängel aber hineinschreiben.
- **Gewinn und Risiko:** Beispiel (eigene Schätzung): Maschine für CHF 7'000 im Januar, Verkauf im April für CHF 7'700 bis 8'000; minus Inserat, Prüfung in einer Werkstatt vor dem Kauf (grob CHF 100 bis 150), kleiner Service, eventuell Fahrzeugprüfung (MFK): grob **CHF 200 bis 700 pro Maschine** bei 6 bis 10 Stunden Arbeit, also CHF 30 bis 80 pro Stunde. Kapital **CHF 5'000 bis 10'000 pro Maschine**, Geld erst nach 3 bis 5 Monaten. Risiken: versteckter Motor- oder Rahmenschaden, Diebesgut (Fahrzeugausweis und Rahmennummer vergleichen, Hehlerei Art. 160 StGB), ein nasser Frühling mit wenig Käufern, Platz zum Abstellen. Mehr als ein paar Maschinen pro Jahr gilt schnell als Gewerbe (Bericht vom 4. Dezember).
- **Automatisierung:** gespeicherte Such-Abos von Motoscout24 und Ricardo (offizielle E-Mail-Alarme, kein Auslesen der Seiten); A&T rechnet aus Modell, Jahrgang und Kilometern den Höchstpreis. Besichtigen, Probefahrt, Abholen, Fotos und Verkauf: Handarbeit, Führerausweis Kategorie A nötig.
- **Bauplan für A&T:** `js/occasion.js` (geplant), `EINKAUF_LIMITEN`: neue Kategorie `{ kategorie: "Motorrad", modell: "<Modell, Jahrgang>", verkauftCHF: <Frühlings-Preis>, maxEinkaufCHF: verkauftCHF * 0.88 - 400, gebuehr: 0.03, kaufMonate: [12,1,2], verkaufMonate: [3,4,5], pruefung: "Werkstatt-Check vor Kauf, Rahmennummer = Ausweis, Service-Heft" }`. Den Frühlings-Preis nur aus eigenen Notizen zu Verkäufen setzen, nie aus Wunschpreisen; Inserat-Gebühr auf Motoscout24 vor dem Start nachsehen (nicht gefunden), `gebuehr` dann anpassen.

#### 6. Leica-M-Messsucher-Kameras aus Nachlässen (M3, M6), nicht aus Japan

- **Was:** Ergänzung zu den Mittelformat-Kameras (14. Dezember): Leica M3, M4 und M6 mit Objektiven aus Nachlässen in der Region Basel kaufen, prüfen, einzeln verkaufen. **Neu belegt:** In Japan sind diese Kameras **teurer** als im Westen; der Einkauf über Buyee lohnt sich hier also nicht.
- **Warum halal:** echte Ware, ehrlich beschrieben; Altgeräte (Leica verdient am Weiterverkauf nichts). In der Boycat-App prüfen.
- **Belege:**
  - Leica M6 (klassisch), **verkauft** USD 2'400 bis 3'300 (etwa CHF 1'920 bis 2'640), März bis September 2026 (Forum, [Fred Miranda](https://www.fredmiranda.com/forum/topic/1955878), [Fred Miranda](https://www.fredmiranda.com/forum/topic/1941399/0)).
  - Japan (Yahoo Auctions, **verkauft**): M6 TTL ¥585'600 (etwa CHF 3'100), M3 mit Summicron 50 mm ¥247'511 (etwa CHF 1'310) ([Aucfan](https://aucfan.com/search1/s-ya/c-2084204379), [Yahoo Auctions](https://auctions.yahoo.co.jp/jp/auction/v1237394489)). Ein Forum klagt über Spekulation bei den Preisen in Japan ([Photrio](https://www.photrio.com/forum/threads/leica-m6.184068/post-2433124)).
  - Leica Stores Schweiz kaufen gebrauchte Ware nur so an: Preis abmachen, Geld **erst nach dem Weiterverkauf** ([Leica](https://leica-camera.com/de-CH/ankauf-von-secondhand-produkten)). Das ist keine feste Untergrenze wie Revendo bei Macs, aber ein sicherer Weg zu verkaufen.
- **Gewinn und Risiko:** eigene Schätzung **CHF 200 bis 500 pro Kamera**, nur bei Einkauf bis etwa CHF 1'500 für eine M6. Seltene Funde. Risiko: Belichtungsmesser oder Verschluss defekt, Überholung (CLA) teuer und lange Wartezeit; Fälschungen und umlackierte Gehäuse bei teuren Sondermodellen.
- **Automatisierung:** gespeicherte Suchen („Leica M3“, „Leica M6“, „Leica Nachlass“, Tippfehler „Laica“, „Leika“); Rest Handarbeit.
- **Bauplan für A&T:** `EINKAUF_LIMITEN`: `{ kategorie: "Kamera Messsucher", modell: "Leica M6 (klassisch, Gehäuse)", verkauftCHF: 2200, maxEinkaufCHF: 1500, gebuehr: 0.14, quelleJapan: false }` (Monate wie bei Hasselblad). Feld `quelleJapan: false` sperrt den Japan-Rechner vom 14. Dezember für dieses Modell.

#### 7. Winter-Kompletträder für beliebte Elektroautos (schwach belegt)

- **Was:** Original-Winterräder (z. B. Tesla Model Y 19 Zoll) im Frühling und Sommer von Leuten kaufen, die ihr Auto verkauft haben, und im Oktober und November verkaufen.
- **Warum halal:** echte Ware; Reifen-Alter (DOT-Nummer) und Profiltiefe offen angeben.
- **Belege:** neu bei Tesla Schweiz CHF 1'690 (Gemini 19 Zoll, Paket 2020 bis 2024) und CHF 1'900 (18 Zoll ab 2025) ([Tesla](https://shop.tesla.com/de_ch/product/2020-2024-_-model-y-19-zoll-gemini-felgen--und-pirelli-winterreifenpaket)); gebraucht in Deutschland **Angebote** EUR 990 bis 1'200, ein Satz als **verkauft** markiert zu EUR 999 VB ([TFF-Forum](https://tff-forum.de/t/verkauft-winter-komplettraeder-model-y-original-tesla-gemini-sottozero/442779.md), [eBay.de](https://www.ebay.de/itm/298536635931)). **Kein Beleg** für einen Saison-Unterschied bei den Preisen gefunden.
- **Gewinn und Risiko:** eigene Schätzung CHF 100 bis 250 pro Satz; schwer (rund 100 kg), nur Abholung; Modell-Wechsel bei Tesla (neue Radgrössen) kann alte Sätze entwerten.
- **Bauplan für A&T:** nur als Beobachtung: `EINKAUF_LIMITEN` mit `kaufMonate: [3,4,5,6,7,8]`, `verkaufMonate: [10,11]`, `status: "beobachten"`; im Herbst 2027 prüfen, ob die eigenen Notizen einen Abstand von mindestens 20 % zeigen.

#### Kleine Ergänzung: Grafikrechner für das Gymnasium (Juni kaufen, August verkaufen)

- TI-Nspire CX II-T CAS: neu CHF 169.95 bis 199.90 ([MediaMarkt](https://www.mediamarkt.ch/de/product/_texas-instruments-ti-nspire-cx-ii-t-cas-d-i-e-2017865.html), [Post](https://shop.post.ch/en/stationery/workplace/office-equipment/texas-instruments-grafikrechner-ti-nspire-cxii-t-cas-d-f-i-e/p/807918)); gebraucht auf tutti **Angebote** CHF 90 bis 100 ([tutti](https://www.tutti.ch/de/vi/calcolatrice-grafica-ti-nspire-cx-ii-t-cas/81350696)). Idee: im Juni nach der Matur kaufen, im August vor Schulbeginn verkaufen, grob CHF 20 bis 35 pro Stück. **Offen:** welches Modell die Basler Gymnasien verlangen (für die Aufnahmeprüfung sind nur einfache TI-30 erlaubt, [bs.ch](https://media.bs.ch/original_file/e09f7fad37141a101841a241fd384fe26e64038e/bk-anforderungsprofil-mathe-2024.pdf)). Nur als Beifang.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Ooni-Pizzaöfen (Koda 16) | gebraucht **verkauft** NOK 3'500 bis 3'700 (etwa CHF 275 bis 290) gegen neu ab EUR 419 (etwa CHF 395): zu kleiner Abstand nach Gebühren ([FINN](https://www.finn.no/444292490), [billiger.de](https://www.billiger.de/baseproducts/117382-ooni-koda-16-pizzaofen)). |
| Golfschläger | keine verkauften Preise für die Schweiz gefunden; Decathlon Schweiz kauft nur gegen **Gutschein** an, keine Bargeld-Untergrenze ([Decathlon](https://www.decathlon.ch/de/c/legal/bedingungen-fuer-rueckkauf-buyback-decathlon-schweiz_0315aff4-ffc6-48d6-99d3-859c689b508a)). |
| Reitsättel (Passier, Stübben) | Preise streuen stark (Angebote EUR 170 bis 900, ein Stübben **verkauft** EUR 211); der Sattel muss zum Pferd passen, ohne Fachwissen nicht einzuschätzen ([eBay.de](https://www.ebay.de/b/Passier-Springsattel/47281/bn_77675038)). |
| Leica aus Japan | in Japan teurer als im Westen (siehe Nummer 6). |

### Für die nächste Nacht offen

- Kurs-Schocks: Grösse des Effekts in Prozent und getrennt nach Ländern im Volltext (Emerald) nachlesen; ob die Regel mit der Kurzfrist-Umkehr (Platz 5) doppelt zählt.
- Lazy Prices: begutachtete Nachprüfung nach 2014 suchen.
- Australien: ob die geplante Änderung der Kapitalgewinn-Steuer in Australien beschlossen wurde (dann wirkt der Juli-Effekt vielleicht nicht mehr).
- Motorräder: Inserat-Gebühren von Motoscout24 und Ricardo für Private; ob der Kanton Basel-Stadt für Occasions-Motorräder eine MFK verlangt, wenn die letzte Prüfung älter ist.
- Weiterhin offen: Gelehrten-Fragen (Musik bei HiFi, Ihtikar bei Klimageräten, Sukuk), schriftliche Fragen an Saxo, `/abo/verlauf` auf 1 bis 2 Jahre verlängern, Netzwerk-Freigabe für arxiv.org, nber.org, catawiki.com, ricardo.ch.

---

## Nacht vom 14. Dezember 2026 (dreizehnte Suche)

Rund 115 Suchen in zwei getrennten Durchgängen und eigenen Nachprüfungen:
- **Börse:** JFQA, Journal of Corporate Finance, Journal of Finance, Review of Accounting Studies, SSRN, arXiv, NBER, MIT DSpace, Harvard Law Forum (ISS), CLS Blue Sky, CXO Advisory, Alpha Architect, Man Group, NY Fed, SEC, Zerodha Varsity, EconPapers.
- **Ausserhalb der Börse:** Catawiki, eBay, Ricardo, Kamerastore, Fred Miranda, Photrio, Aucfan, Buyee, SECO, Post, Hifishark, Revox, Ethical Consumer, Meta, itreseller, Weka, Galaxus, Revendo, Back Market.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk **keine Seite** zum Öffnen zu (unter anderem jfqa.org, papers.ssrn.com, ideas.repec.org, alphaarchitect.com, catawiki.com, kamerastore.com). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei eBay, Catawiki und Ricardo steht bei jedem Preis, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Umrechnung: Euro 0,94, Dollar 0,80, Yen 0,0053 Franken.

**App-Code:** Diese Nacht wurde kein App-Code geändert. Die Baupläne beziehen sich auf den Stand von `claude/epic-hypatia-7apja5`.

### Wichtigste Erkenntnis zuerst

**Das beste neue Börsen-Signal ist die Krümmung des Kursverlaufs** (englisch „Price-Path Convexity“, Kurven-Krümmung). Aktien, deren Kurs sich in den letzten Wochen **immer schneller** nach oben gebogen hat, laufen danach im Schnitt **schlechter** als Aktien mit einem flacher werdenden Verlauf. Die Studie ist 2026 in einer der führenden Zeitschriften erschienen (JFQA) und wirkt auch ausserhalb der USA. A&T hat die Tageskurse dafür schon. Ob die Kauf-Seite allein wirkt, steht nur im vollen Text (nicht geöffnet). Darum zuerst als **Bremse** ins Labor.

**Zweite Erkenntnis (Warnung für bestehende Plätze):** Eine neue Studie (Kurth, Eisler, Rej & Bouchaud, Juli 2026) zeigt: **Kurzfristige Trends über Tage bis Wochen bringen seit etwa 2009 keinen verlässlichen Gewinn mehr**, langsame Trends schon. Getestet wurde mit Terminkontrakten, nicht mit Aktien. Trotzdem sollten Platz 6 (Kurzfrist-Momentum) und der Rauschband-Ausbruch (2. Dezember) im Labor besonders streng gegen langsamere Signale geprüft werden.

**Dritte Erkenntnis:** Neue, billige Bremsen aus den Pflichtmeldungen an die SEC: **Verkaufs-Serien von Insidern** und **gemeldete Hacker-Angriffe** (8-K Punkt 1.05).

**Vierte Erkenntnis (ausserhalb):** **Mittelformat-Kameras** (Hasselblad 500, Rolleiflex, Pentax 67) haben höhere Stückpreise als die Kompaktkameras von gestern. Seit 2024 gibt es **keinen Zoll mehr auf Industriegüter**; damit kann sich bei einzelnen Modellen (Pentax 67) der Einkauf in Japan lohnen, bei anderen (Mamiya 7) nicht.

**Antwort auf eine offene Frage von gestern:** Die App selbst nennt den höchsten Kurs aus `/abo/verlauf` „3-Monats-Hoch“ (`trendText()` in `js/labor.js`). Die Route liefert also vermutlich nur etwa 3 Monate. Für die MAD-Regel (13. Dezember) braucht es **mindestens 200 Börsentage**: Im KI-Gehirn die Abfrage auf ein Jahr verlängern (bei Yahoo `range=1y`, besser `range=2y`). Das ist eine Ableitung aus dem Code, im KI-Gehirn selbst nachprüfen (die Datei `server.ps1` liegt nicht im Repo).

---

### 1. Kurven-Krümmung (Price-Path Convexity) als Kauf-Bremse (nur Labor)

- **Was:** Für jede Halal-Aktie über die letzten 21 Schlusskurse: Mittelpunkt aus erstem und letztem Kurs, geteilt durch den Durchschnitt aller 21 Kurse, minus 1. Ist das Ergebnis positiv, ist der Verlauf **gebogen nach oben** (konvex: erst langsam, dann schnell gestiegen, oder erst schnell gefallen, dann wieder schnell gestiegen). Ist es negativ, ist er **gebogen nach unten** (konkav). Die Forscher erklären es so: Anleger schreiben den letzten steilen Anstieg zu stark in die Zukunft fort (englisch „Extrapolation“, Fortschreiben), danach kommt die Enttäuschung.
- **Warum halal:** nur eine Auswahl unter erlaubten Aktien, normaler Kauf mit eigenem Geld.
- **Belege:**
  - Gulen & Woeppel, „Price-Path Convexity and Short-Horizon Return Predictability“, Journal of Financial and Quantitative Analysis (JFQA) 2026: deutlich negative Beziehung zwischen Krümmung und den Renditen der folgenden Wochen, für einzelne Aktien und den Gesamtmarkt. Am wenigsten gekrümmt minus am stärksten gekrümmt etwa **0,84 bis 1,07 % pro Monat** (frühere Fassung 1,34 bis 1,53 %). Nicht dasselbe wie die Kurzfrist-Umkehr, nicht nur kleine Firmen, auch in den übrigen G7-Ländern ([Cambridge](https://www.cambridge.org/core/journals/journal-of-financial-and-quantitative-analysis/article/pricepath-convexity-and-shorthorizon-return-predictability/02CDE05B2C35A6D8E7581851B690F35D), [SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3800419), [JFQA-PDF, gesperrt](https://jfqa.org/wp-content/uploads/2025/05/25822_Price-path-convexity.pdf)).
  - Nachprüfung in 23 Ländern ausserhalb der USA: wirkt laut Zusammenfassung in 18 davon, Median 0,79 % pro Monat ([Atilgan et al., SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7718798)); **ein zweites Mal nicht bestätigt**, darum nur als Hinweis.
- **Gegenbelege:** Wie viel davon auf der Kauf-Seite liegt, ist in den Zusammenfassungen nicht angegeben. Die Formel ist aus der Zusammenfassung („Abstand von Mittelpunkt und Durchschnitt der Tageskurse“) abgeleitet, Fenster und Skalierung im PDF prüfen. Überschneidet sich wohl teilweise mit dem MAX-Filter (4. Dezember) und dem glatten Momentum (5. Dezember). Erst 2026 veröffentlicht: Abschlag nach der Veröffentlichung einrechnen.
- **Gewinn und Risiko:** eigene vorsichtige Schätzung **+0,5 bis 1,5 % pro Jahr** auf den Teil der Einzelaktien, als Bremse (keine zusätzlichen Käufe, eher weniger). Kein eigenes Risiko, ausser dass gute Kandidaten verpasst werden.
- **Automatisierung:** voll. Braucht nur 21 Schlusskurse, die `/abo/verlauf` schon liefert.
- **Bauplan für A&T:**
  - `js/labor.js`, in `trendDaten(symbol)`: `var k = c.slice(-21); konvex = ((k[0] + k[20]) / 2) / (k.reduce(function (a, b) { return a + b; }, 0) / 21) - 1;` als Feld `konvex` zurückgeben.
  - `setupErfassen(symbol)` speichert `konvex` aus dem Scanner im Setup; `SETUP_GRUPPEN`: neue Gruppe „Krümmung“ mit den Fächern „stark nach oben gebogen (oberstes Fünftel)“, „mittel“, „nach unten gebogen“. Das Fünftel wird pro Börse aus allen gescannten Aktien bestimmt.
  - `kandidaten()` in `js/depot.js`: erst nach 3 Monaten im Labor und nur, wenn das oberste Fünftel **nach Kosten** schlechter ist: Aktien im obersten Fünftel bekommen `punkte -= 1`.

### 2. Ein Gesamtwert aus den letzten 21 Tagesrenditen (DRIF, nur Papier-Test)

- **Was:** Statt viele einzelne Kurzfrist-Filter (Umkehr, MAX, Lotterie) einzeln zu prüfen, rechnet ein einfaches Lern-Modell (englisch „Elastic Net“, eine Regression, die unwichtige Eingaben von selbst auf null setzt) aus den letzten 21 Tagesrenditen jeder Aktie einen einzigen Wert. Eingaben: die 21 Renditen in zeitlicher Reihenfolge und noch einmal nach Grösse sortiert.
- **Warum halal:** nur eine Auswahl, normaler Kauf.
- **Belege:** Cakici, Fieberg, Neszveda, Bianchi & Zaremba, „A Unified Framework for Anomalies Based on Daily Returns“, SSRN Januar 2026: Kauf minus Verkauf **1,57 % pro Monat** nach Börsenwert gewichtet (Sharpe 1,23; Sharpe = Gewinn im Verhältnis zur Schwankung), Mehrertrag 1,60 % über sechs Faktoren. Laut CXO und Alpha Architect auch mit einem Tag Verzögerung noch wirksam; reine Kauf-Varianten sollen günstigere Kosten haben ([SSRN](https://dx.doi.org/10.2139/ssrn.6005614), [CXO](https://www.cxoadvisory.com/technical-trading/applying-machine-learning-to-recent-daily-returns/)).
- **Gegenbelege:** noch nicht begutachtet (Arbeitspapier), Lern-Modell mit grosser Gefahr der Überanpassung (englisch „Overfitting“: das Modell lernt Zufall). Breite KI-Signale wurden früher schon verworfen (KI-Aktien-Noten, 2. Dezember).
- **Gewinn und Risiko:** unklar; falls die Kauf-Seite hält, eigene Schätzung 1 bis 3 % pro Jahr. Könnte mehrere A&T-Filter ersetzen, aber nur, wenn es ausserhalb der Lern-Daten hält.
- **Automatisierung:** voll, aber rechenintensiv (alle gescannten Aktien jeden Monat).
- **Bauplan für A&T:** nicht im Browser. Im KI-Gehirn ein Monats-Skript, das mit den Daten bis Ende Vorjahr lernt und ab Januar nur noch vorhersagt (getrennte Test-Zeit); Ergebnis als `/abo/drif` mit `{ symbol, wert, fuenftel }`. In `js/labor.js` nur als Labor-Gruppe „DRIF-Fünftel“ erfassen, **nie** für echte Käufe, bevor 6 Monate Papier-Test vorliegen.

### 3. Bremse nach Verkaufs-Serien von Insidern (nur USA)

- **Was:** Verkaufen mindestens 3 Chefs oder Verwaltungsräte (englisch „Officers“ und „Directors“) innert 10 Tagen Aktien ihrer Firma, und zwar **nicht** im Rahmen eines vorher festgelegten Plans (englisch „10b5-1-Plan“, seit 2023 als Kästchen im Formular 4), kauft A&T 30 Tage lang keine neuen Aktien dieser Firma. Bestehende Positionen bleiben (kein Zwangsverkauf). Ergänzt die Insider-**Käufe** vom 3. Dezember.
- **Warum halal:** öffentliche Pflichtmeldungen lesen ist erlaubt; nur ein Kauf-Verzicht.
- **Belege:**
  - Biggerstaff, Cicero & Wintoki, „Insider trading patterns“, Journal of Corporate Finance 2020: nach Verkaufs-Serien im Folgemonat **−1,26 bis −1,36 %** Mehrertrag, nach einzelnen Verkäufen nur −0,59 bis −0,66 % ([PDF](https://mbwintoki.github.io/files/21_JCF_2020_Wintoki.pdf)).
  - Zusatz: Wer einen geplanten Verkauf meldet (Formular 144, seit April 2023 elektronisch auf EDGAR, [SEC](https://www.sec.gov/oit/announcement/form-144-electronic-filing-compliance-date)) und dann doch nicht verkauft, sendet ein leicht gutes Zeichen: etwa +4 % pro Jahr gegenüber ausgeführten Verkäufen, nur bei Führungsleuten ([Voelcker, MIT 2024](https://dspace.mit.edu/handle/1721.1/155852), [CLS Blue Sky](https://clsbluesky.law.columbia.edu/2025/11/18/how-insiders-decision-to-retain-shares-offers-valuable-information/)).
- **Gegenbelege:** Ältere Studien finden Insider-Verkäufe meist bedeutungslos; die Reform der 10b5-1-Pläne 2023 hat das Verhalten verändert ([Kim, Kim & Rajgopal 2025](https://accounting.wharton.upenn.edu/wp-content/uploads/2025/10/KimKimRajgopal.pdf)); eine Studie von 2026 findet abgebrochene und ausgeführte Verkäufe „nicht unterscheidbar“ ([Neupane, arXiv](https://arxiv.org/abs/2602.17890)). Darum nur die Bremse bauen, den Formular-144-Zusatz nicht.
- **Gewinn und Risiko:** klein, eigene Schätzung **+0,2 bis 0,5 % pro Jahr** durch wenige vermiedene Verlierer.
- **Automatisierung:** voll und gratis über SEC EDGAR (Formular 4).
- **Bauplan für A&T:** die geplante Route `/abo/insider` (3. Dezember) zusätzlich mit Verkäufen ausliefern: `{ symbol, verkaeufer10Tage, ohnePlan }`. In `kaufCheckliste()` (`js/strategie.js`) Punkt „Keine Verkaufs-Serie von Insidern (3+ in 10 Tagen, ohne Plan) in den letzten 30 Tagen“; in `kandidaten()` (`js/depot.js`) solche Aktien überspringen. Labor-Gruppe „Insider-Verkäufe ja/nein“.

### 4. Gegenbeleg zum Kurzfrist-Trend: Platz 6 und den Rauschband-Ausbruch neu prüfen

- **Was:** Kein neues Signal, sondern eine Prüfung bestehender Regeln. Die Studie zeigt, dass schnelle Trends (Tage bis wenige Wochen) seit etwa 2008/2009 in den meisten Märkten keinen verlässlichen Gewinn mehr bringen; langsame Trends (Monate) sind kaum betroffen. Die Autoren erklären es mit der Grösse der kleinsten Preisschritte (englisch „Tick Size“): Wo die Schritte klein sind, ist der Effekt verschwunden.
- **Belege:** Kurth, Eisler, Rej & Bouchaud, „Is Trend Still Your Friend? A Microstructural Account of the Demise of Short-Term Trend-Following“, arXiv Juli 2026, rund 100 Terminkontrakte 1995 bis 2025 ([arXiv](https://arxiv.org/abs/2607.01550), [Alpha Architect](https://alphaarchitect.com/short-term-trend-following/)); ähnlich Man Group ([Man](https://www.man.com/insights/trend-following-cash-is-king)). **Vorbehalt:** zwei Autoren arbeiten bei einem Hedgefonds (Capital Fund Management), getestet mit Terminkontrakten, nicht mit Aktien; Aktien haben eigene Muster (Umkehr nach 1 Woche, Momentum über Monate).
- **Gewinn und Risiko:** kein eigener Gewinn; schützt davor, Geld in einer Regel zu lassen, die nicht mehr wirkt.
- **Bauplan für A&T:** in `js/labor.js` eine Labor-Gruppe „Trend-Tempo“: Kauf mit Signal nur aus 5 bis 20 Tagen (`tage5`, `tage20` aus `trendDaten()`) gegen Kauf mit Signal aus 3 bis 12 Monaten (braucht die längere Kursreihe, siehe Antwort oben). Nach 3 Monaten den schwächeren Teil herunterstufen. In der Abendprüfung (`pilotPruefung()` in `js/autopilot.js`) der KI das Ergebnis dieser Gruppe zeigen.

### 5. Gleicher-Wochentag-Momentum als Zeitpunkt-Hilfe (nur Labor)

- **Was:** Für jede Aktie die durchschnittliche Rendite pro Wochentag im letzten Jahr. Ein ohnehin geplanter Kauf wird **auf den Tag vor einem starken Wochentag** gelegt und vor einem schwachen um einen Tag verschoben. Keine zusätzlichen Käufe. Nicht zu verwechseln mit dem verworfenen Montags-Effekt (der gilt für den ganzen Markt, das hier für jede Aktie einzeln).
- **Belege:** Da & Zhang, „Same-Weekday Momentum“, SSRN 2024, überarbeitet April 2025, USA 1963 bis 2021: etwa 70 % des Momentums setzt sich am **gleichen Wochentag** fort; Kauf minus Verkauf 2,05 % pro Monat vor Kosten bei täglichem Umschichten ([SSRN](https://papers.ssrn.com/abstract=4806275), [CXO](https://www.cxoadvisory.com/calendar-effects/momentum-based-on-day-of-week)).
- **Gegenbelege:** nur vor Kosten, sehr viel Umschlag ([Zerodha Varsity](https://zerodha.com/z-connect/varsity/same-weekday-momentum)); keine Nachprüfung ausserhalb der USA; Kauf-Seite nicht getrennt angegeben. Als eigene Strategie darum ungeeignet.
- **Gewinn und Risiko:** eigene Schätzung höchstens 0,05 bis 0,1 % pro Kauf; kein Risiko, nur leicht verschobene Käufe.
- **Bauplan für A&T:** `js/labor.js`: `wochentagSchnitt(symbol)` aus 250 Schlusskursen (braucht die längere Kursreihe). `setupErfassen()` speichert `wtStark: true/false` (morgen ist für diese Aktie ein starker Tag). Labor-Gruppe „Wochentag“. Nur bei klarem Vorteil nach 3 Monaten in `kandidaten()` als Gleichstand-Entscheid (bei gleichen Punkten zuerst die Aktie mit starkem nächstem Wochentag).

### 6. Hacker-Bremse: 90 Tage kein Kauf nach einem gemeldeten Cyber-Angriff (nur USA)

- **Was:** Seit Dezember 2023 müssen US-Firmen einen wesentlichen Hacker-Angriff im Formular 8-K unter **Punkt 1.05** melden. A&T kauft danach 90 Tage lang keine Aktien dieser Firma.
- **Warum halal:** nur ein Kauf-Verzicht.
- **Belege:** Block (Johns Hopkins), arXiv 2025, 54 Meldungen: negative Reaktion in den ersten 7 Tagen, stärker bei Firmen unter 2 Milliarden Dollar Börsenwert ([arXiv](https://arxiv.org/abs/2512.06144)). ISS, Russell 3000 2022 bis 2024: nach 103 Tagen etwa **−3 %** gegenüber dem Index, mit wachsendem Abstand ([Harvard Law Forum](https://corpgov.law.harvard.edu/wp-content/uploads/2026/04/discerning-cyber-risk-the-sustained-negative-impacts-of-cyber-incidents-on-shareholder-value.pdf)).
- **Gegenbelege:** wenige Fälle (etwa 50 pro Jahr), keine begutachtete Studie zum Weiterlaufen; ISS zählt Angriffe anders als die SEC-Meldungen.
- **Gewinn und Risiko:** sehr klein, aber fast gratis zu bauen.
- **Bauplan für A&T:** dieselbe EDGAR-Abfrage wie die SEC-Bremse vom 12. Dezember (`data.sec.gov/submissions/CIK##########.json`, Feld `items` der 8-K). Route `/abo/sec` liefert zusätzlich `cyber: "2026-11-03"` (Datum der letzten Meldung mit Punkt 1.05). In `kaufCheckliste()` (`js/strategie.js`) Punkt „Kein gemeldeter Hacker-Angriff in den letzten 90 Tagen“.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Patent-Erteilungen mit wenig Aufmerksamkeit:** belegt ([Chemmanur et al., JFQA 2025](https://jfqa.org/2025/04/13/measuring-the-economic-value-of-an-innovation-when-some-investors-are-inattentive)), aber bei grossen Firmen im Rauschen verloren, und die Zuordnung der Patent-Inhaber zu Börsen-Kürzeln ist viel Handarbeit. Zurückgestellt.
- **Ölpreis über das Wochenende für Golf-Börsen (Sonntag):** keine Studie gefunden; die Ölpreis-Verzögerung steht schon im Bericht (8. Dezember).
- **Asien-Schluss als Signal für die Europa-Eröffnung:** nur für ganze Märkte und nur bis etwa 2018 belegt ([NY Fed SR917](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr917.pdf)).
- **ETF-Umkehr nach Extrem-Tagen:** nur nach Bewegungen ausserhalb der Handelszeit, Daten 2007 bis 2014 ([Lobão & Costa](https://scielo.br/j/rcf/a/dN4R3PXxcJcC7B9fvSV58kC/?lang=en)).
- **Rücknahme der Gewinn-Prognose als Bremse:** in der Pandemie ohne Kursfolgen, sonst nur 3 Tage Wirkung ([CLS Blue Sky](https://clsbluesky.law.columbia.edu/2021/10/19/is-silence-golden-management-guidance-withdrawals-during-the-pandemic/)).
- **Dividenden-Kürzungen:** das Weiterlaufen erklärt sich durch die Drift nach Quartalszahlen, die A&T schon nutzt ([Liu et al., JF 2008](https://econpapers.repec.org/RePEc:bla:jfinan:v:63:y:2008:i:2:p:987-1020)).
- **Staatsaufträge (USAspending):** meist Rüstungsfirmen, die nicht halal oder auf Boykott-Listen sind; nur über lange Zeit belegt ([Pyun 2025](https://ideas.repec.org/a/eee/ecolet/v252y2025ics0165176525001727.html)).
- **Briefe der SEC an Firmen (Comment Letters):** im Schnitt keine Kursreaktion ([LBS](https://lbsresearch.london.edu/id/eprint/1268/1/comment_letter_text_20191102.pdf)).
- **Änderungen im Risiko-Text des Jahresberichts:** kein Beleg für die Kauf-Seite ([Columbia 2024](https://business.columbia.edu/sites/default/files-efs/imce-uploads/ADP/Huang%20Ma%20You%202024.pdf)).
- **FDA-Termine und Produkt-Rückrufe:** schnelle Reaktion, kein Weiterlaufen ([JEB 2017](https://econpapers.repec.org/RePEc:eee:jebusi:v:93:y:2017:i:c:p:62-79)).
- **Diwali-Handel (Muhurat) in Indien:** nur Zeitungs-Zählungen, eine Stunde Handel, religiöses Ritual ([Business Insider](https://businessinsider.in/stock-market/news/markets-and-muhurat-trading-how-have-sensex-and-nifty-celebrated-diwali/articleshow/114542292.cms)).
- **Ende des Geschäftsjahres in Japan (März):** nur Kommentare, keine Studie.
- **Ramadan-Effekt (neue Studie 2026):** die Richtung wechselt je nach Marktlage; bestätigt die frühere Ablehnung ([EconPapers](https://econpapers.repec.org/RePEc:eme:imefmp:imefm-02-2026-0160)).
- **Aktien ohne Medienberichte:** keine Prämie, vor allem kleine Werte ([CXO](https://www.cxoadvisory.com/animal-spirits/the-ignored-by-the-msm-information-risk-premium/)).
- **Ganzes Depot bei Verlust-Serie abschalten (Drawdown-Schalter):** hilft nur, wenn Renditen sich selbst fortsetzen; keine Prüfung ausserhalb der Lern-Daten ([Kaminski & Lo](https://dspace.mit.edu/handle/1721.1/114876)).
- **Yahoo `esgScores` (offene Frage):** Yahoo zeigt die Skandal-Stufe 1 bis 5 von Sustainalytics nur noch mit Stand **September 2023** ([Yahoo](https://finance.yahoo.com/quote/CVS/sustainability)); ein Projekt von 2025 las die Werte von der Webseite statt über die Schnittstelle ([Beispiel](https://marcusjabari.github.io/ESG_Project.html)). Die Skandal-Bremse vom 13. Dezember ist damit **mit Yahoo nicht sinnvoll**: Punkt in `kaufCheckliste()` ausgeblendet lassen.

### Konkurrenz: was neu ist

- Seit dem 2. Dezember 2026 gibt es an der Bursa Malaysia einen Scharia-Bitcoin-ETF (Halogen); Krypto ist für A&T vorerst ausgeschlossen ([Crypto Briefing](https://cryptobriefing.com/halogen-shariah-bitcoin-etf-bursa-malaysia/)).
- Wahed, Zoya, Musaffa, Islamicly, Composer, Public, eToro und Robinhood: nichts Neues mit Bezug zum Gewinn über das hinaus, was im Bericht schon steht. Kein neuer Halal-Aktien-ETF.

---

### Ausserhalb der Börse

**Zuerst, neu belegt:** Seit dem 1. Januar 2024 gibt es in der Schweiz **keinen Zoll mehr auf Industriegüter**, aus jedem Land ([SECO](https://www.seco.admin.ch/de/aufhebung-industriezoelle)). Beim Einkauf im Ausland fallen also nur die Einfuhr-MWST (8,1 % auf Ware plus Versand) und die Gebühr fürs Verzollen an (Post: CHF 16 plus 3 % des Warenwerts, [Post](https://www.post.ch/de/empfangen/importverzollung)). Catawiki nimmt von Verkäufern 12,5 % plus einen festen Betrag plus MWST ([Catawiki](https://auction.catawiki.com/en/help/seller-success-fee-vat/what-is-the-seller-success-fee)); für Ricardo weiter mit 12 % rechnen.

#### 7. Mittelformat-Kameras aus Nachlässen (Hasselblad 500, Rolleiflex, Pentax 67, Mamiya)

- **Was:** Ganze Foto-Ausrüstungen aus Nachlässen und Wohnungsräumungen in der Region Basel kaufen, mit einem Testfilm prüfen und **einzeln** verkaufen (Gehäuse, Objektive und Film-Magazine getrennt). Neu gegenüber den Kompaktkameras (13. Dezember) und den Objektiven (3. Dezember): höhere Stückpreise.
- **Warum halal:** echte Ware, Mängel offen nennen. Altgeräte: der Hersteller verdient am Weiterverkauf nichts. Ethical Consumer meldet keinen Boykott gegen Ricoh/Pentax ([Ethical Consumer](https://www.ethicalconsumer.org/company-profile/ricoh-imaging-company)); Hasselblad gehört heute mehrheitlich DJI, betrifft aber nur neue Modelle (alte 500er sind Altware). In der Boycat-App selbst prüfen.
- **Belege (verkaufte Preise):**
  - Hasselblad 500C mit Planar 80 mm: **verkauft** EUR 1'000, etwa CHF 940 ([Catawiki](https://www.catawiki.com/el/l/99262428-hasselblad-500c-planar-80-2-8-t)); 503CW mit 2 Magazinen: **verkauft** EUR 2'300, etwa CHF 2'160 ([Catawiki](https://catawiki.com/en/l/85812575-hasselblad-503cw-carl-zeiss-planar-2-8-80-t-2x-hasselblad-a12-medium-format-camera)); 500 C/M: **verkauft** EUR 829, etwa CHF 780 ([eBay.de](https://www.ebay.de/itm/205542532717)).
  - Rolleiflex 2.8F: **verkauft** EUR 900, etwa CHF 846 ([Catawiki](https://www.catawiki.com/pt/l/104742618-rollei-2-8f-camera-reflex-de-lente-dupla-tlr)).
  - Mamiya 7 mit 80 mm: **verkauft** EUR 2'050, etwa CHF 1'930 ([Catawiki](https://www.catawiki.com/en/l/100704675-mamiya-7-sekor-80mm-f-4-cla-d-120-medium-format-camera)); Mamiya RB67 mit 127 mm: **verkauft** EUR 511, etwa CHF 480 ([Catawiki](https://www.catawiki.com/en/l/98971080-mamiya-rb67-professional-mamiya-sekor-127mm-f-3-8-lens-fully-working-analogue-camera)).
  - Pentax 67 MLU, nur Gehäuse: **verkauft** USD 1'000, etwa CHF 800 (Forum, 2026, [Fred Miranda](https://www.fredmiranda.com/forum/topic/1953655/)).
  - Zum Vergleich, **Angebote**: Kamerastore Schweiz Hasselblad 500C/M mit Magazin CHF 1'699 ([Kamerastore](https://kamerastore.com/en-ch/products/hasselblad-500c-m-silver-10026-hasselblad-v-t138132)). Günstige **Einkaufspreise** wurden nicht als Abschluss gefunden: Gewinn gibt es nur bei Funden unter dem Marktwert.
- **Gewinn und Risiko:** Hasselblad-Set für CHF 940 verkauft bringt nach Catawiki-Gebühr etwa CHF 810; lohnend nur bei Einkauf bis etwa CHF 600. Eigene Schätzung **CHF 100 bis 300 pro Stück** bei 3 bis 4 Stunden, also CHF 30 bis 80 pro Stunde. Kapital CHF 500 bis 2'000 pro Stück; Geld nach 2 bis 4 Wochen (Catawiki zahlt erst nach der Lieferung). Risiken: Lichtlecks, zu langsame Verschlüsse; beim Mamiya 7 ist die Elektronik nach Wasserschaden oft nicht zu retten, Reparaturen dauern bis 3 Monate ([Photrio](https://www.photrio.com/forum/threads/mamiya-7-ii-stuck.120617)). Seriennummer notieren und Herkunft kennen (Hehlerei, Art. 160 StGB).
- **Automatisierung:** gespeicherte Suchen auf Ricardo und Tutti („Hasselblad“, „Rolleiflex“, „Mittelformat Nachlass“, „Pentax 67“, mit Tippfehler-Varianten vom 13. Dezember); Preis-Vergleich voll; Prüfen, Fotos, Versand Handarbeit.
- **Bauplan für A&T:** `js/occasion.js` (geplant), `EINKAUF_LIMITEN`:
  - `{ kategorie: "Kamera Mittelformat", modell: "Hasselblad 500C/500CM mit Planar 80", verkauftCHF: 860, maxEinkaufCHF: 600, gebuehr: 0.14, kaufMonate: [1,2,3,4,5,6,7,8,9,10,11,12], verkaufMonate: [1,2,3,4,5,6,7,8,9,10,11,12] }`
  - `{ kategorie: "Kamera Mittelformat", modell: "Rolleiflex 2.8F", verkauftCHF: 846, maxEinkaufCHF: 550, gebuehr: 0.14 }` (Monate wie bei Hasselblad)
  - `{ kategorie: "Kamera Mittelformat", modell: "Pentax 67 / 67 II", verkauftCHF: 700, maxEinkaufCHF: 420, gebuehr: 0.12 }` (Monate wie bei Hasselblad)
  - `gebuehr: 0.14` für Catawiki (12,5 % plus fester Betrag und MWST, gerundet). Prüfliste: „Testfilm entwickelt, Verschluss bei 1 s und 1/500 s gehört, Magazin ohne Lichtleck, Seriennummer notiert“.

#### 8. Methode: einzelne Modelle in Japan kaufen (Buyee und Yahoo Auctions)

- **Was:** Für Modelle, die in Japan **klar billiger verkauft** werden als im Westen, über einen Vermittler (Buyee) bei Yahoo Auctions Japan bieten und in der Schweiz verkaufen. Vorher pro Modell prüfen, ob der Abstand nach allen Kosten reicht.
- **Warum halal:** eigene Ware, offener Preis. Nur einzelne, beschriebene Stücke kaufen, **keine Wühl-Kisten** (englisch „Junk Lots“, zu viel Ungewissheit, arabisch „Gharar“).
- **Belege:**
  - Pentax 67 TTL, nur Gehäuse: in Japan **verkauft** ¥22'611 (etwa CHF 120, August 2026), überholtes Spitzenstück ¥124'000 (etwa CHF 657) ([Aucfan](https://aucfan.com/search1/q-pentax.206x7.20TTL.20.2d.a5.ec.a5.f3.a5.ba/s-ya)); im Westen **verkauft** etwa CHF 650 bis 800 (siehe Nummer 7).
  - Mamiya RB67 Pro SD: in Japan ¥58'000 bis ¥121'000 (etwa CHF 307 bis 641) gegen etwa CHF 480 im Westen: **kein Abstand** ([Aucfan](https://aucfan.com/search1/q-MAMIYA.20rb67.20pro/s-mix)).
  - Mamiya 7 II: in Japan **teurer** als im Westen; nicht aus Japan kaufen.
  - Buyee-Gebühr ¥300 pro Kauf laut Buyee, eine Drittquelle nennt ¥500 seit April 2026 ([Buyee](https://bc.help.buyee.jp/en/fee/)).
- **Gewinn und Risiko:** Beispiel (eigene Schätzung): Pentax 67 für ¥60'000 (CHF 318) plus Versand etwa CHF 45, MWST CHF 29, Post-Verzollung CHF 27, zusammen etwa CHF 420; Verkauf CHF 650 bis 800 minus 12 %: grob **CHF 150 bis 280 pro Stück**. Geld nach 4 bis 8 Wochen. Grösstes Risiko: Händler in Japan beschreiben den Zustand oft zu gut, eine Rücksendung ist praktisch unmöglich ([Kamerastore-Bericht](https://kamerastore.com/en-ca/blogs/posts/is-your-ebay-camera-actually-mint-a-kamerastore-condition-report)). Nur bei Händlern mit vielen guten Bewertungen kaufen und mit einem Verlust bei 1 von 5 Käufen rechnen. In der Schweiz verkaufen (Käufer in der EU zahlen sonst selbst Einfuhr-MWST).
- **Automatisierung:** gespeicherte Suchen bei Buyee; Preise bei Aucfan von Hand prüfen. Keine öffentliche Schnittstelle gefunden. Bieten von Hand.
- **Bauplan für A&T:** in `EINKAUF_LIMITEN` ein Feld `importKosten(warenCHF) = (warenCHF + versandCHF) * 0.081 + 16 + warenCHF * 0.03` und `quelle: "Japan"`; `maxEinkaufCHF` für Japan = `verkauftCHF * 0.88 - versandCHF - importKosten - 120` (CHF 120 Mindestgewinn als Polster). Ein Modell bekommt `quelle: "Japan"` nur, wenn mindestens 5 **verkaufte** Preise aus Aucfan und 3 aus Catawiki oder eBay vorliegen.

#### 9. Schweizer HiFi-Klassiker: defekte Revox-Verstärker und Thorens-Plattenspieler revidieren lassen (mit Halal-Vorbehalt)

- **Was:** Revox B750, B780 und A700/A722 sowie Thorens TD 124 und TD 160 defekt oder ungeprüft kaufen, von einer Fachwerkstatt überholen lassen und mit Beleg der Revision verkaufen. Neu gegenüber den Revox-**Tonbandgeräten** (6. Dezember).
- **Warum halal, mit Vorbehalt:** echte Ware, ehrlich beschrieben. Ein HiFi-Gerät ist kein Musikinstrument, wird aber vor allem für Musik gebraucht; Musik ist unter Gelehrten umstritten. **Gelehrten fragen** (offen seit 4. Dezember). Boykott: kein Eintrag für Revox, Studer oder Thorens gefunden.
- **Belege:**
  - Defekter Revox B750 MK I: **verkauft** CHF 231 auf Ricardo ([Ricardo](https://www.ricardo.ch/de/a/revox-b-750-mk-i-verstaerker-1322044710/)); revidierter B750 MK II: **Angebot** CHF 1'450; revidierter B780: **verkauft** EUR 779, etwa CHF 732 ([eBay.de](https://www.ebay.de/itm/156777881199)).
  - Thorens TD 124 II: **verkauft** EUR 2'252, etwa CHF 2'117 ([Catawiki](https://www.catawiki.com/en/l/98987519-thorens-td-124-ii-turntable)); Thorens TD 160: **verkauft** EUR 460, etwa CHF 432 ([Catawiki](https://www.catawiki.com/de/l/100132145-thorens-td-160-denon-dl300)), restauriert auf Ricardo **Angebote** ab CHF 275.
  - Revox bietet selbst Revisionen an ([Revox eTrends 2025](https://revox.com/media/pdf/a3/4d/48/2025-1_eTrends_Revox-Nachhaltigkeit.pdf)); **kein Preis** für eine Revision gefunden.
- **Gewinn und Risiko:** eigene Schätzung **CHF 100 bis 400 pro Gerät**, nur wenn die Revision höchstens etwa CHF 300 kostet (Offerte einholen). Kapital CHF 200 bis 1'000 pro Gerät, Geld nach 1 bis 3 Monaten (Werkstatt). Schwer (10 bis 15 kg) und empfindlich im Versand; nicht revidierte Geräte nur als „defekt, für Bastler“ verkaufen (elektrische Sicherheit).
- **Automatisierung:** Suche über Hifishark (Nummer 10) und gespeicherte Suchen; Rest Handarbeit.
- **Bauplan für A&T:** `EINKAUF_LIMITEN`: `{ kategorie: "HiFi", modell: "Revox B750/B780", verkauftCHF: 730, maxEinkaufCHF: 250, revisionCHF: 300, gebuehr: 0.12, halalVorbehalt: "Musik – Gelehrten fragen" }` (Monate wie bei Hasselblad). Neues Feld `revisionCHF` wird in der Gewinn-Rechnung abgezogen. Erst einschalten, wenn eine Werkstatt-Offerte vorliegt und der Gelehrte zugestimmt hat.

#### 10. Methode: Hifishark als erlaubter Preis-Alarm über mehrere Marktplätze

- **Was:** Hifishark (Firma in Dänemark) sammelt Inserate von vielen Marktplätzen, auch von **Tutti und Ricardo**, Kleinanzeigen und willhaben, und schickt bei gespeicherten Suchen eine E-Mail ([Hifishark](https://hifishark.com/about); Beispiel Revox A700 auf Tutti für CHF 1'400, Januar 2026, [Hifishark](https://www.hifishark.com/model/revox-a-700)). So bekommt A&T einen Alarm, **ohne selbst** Tutti oder Ricardo auszulesen (das ist verboten).
- **Grenzen:** nur Angebote, keine verkauften Preise; nur HiFi und Musik-Ausrüstung, keine Kameras; Nutzungsbedingungen von Hifishark noch nicht geprüft.
- **Bauplan für A&T:** in `js/occasion.js` pro HiFi-Modell ein Link „Hifishark-Alarm anlegen“ (`https://www.hifishark.com/model/<modell>`), den der Nutzer einmal von Hand öffnet. Die Alarm-Mails liest A&T nicht automatisch.

#### Kleine Ergänzungen zu Plattformen

- **Facebook Marketplace:** Automatisches Sammeln von Daten ist laut Meta auch ohne Anmeldung verboten; erlaubt sind nur die offiziellen Schnittstellen ([Meta](https://developers.facebook.com/docs/development/terms-and-policies/automated-data-collection/)). Nur von Hand nutzen.
- **Anibis** gibt es noch (gehört zu SMG, seit 2023 teils kostenpflichtig, [itreseller](https://www.itreseller.ch/unternehmen/5338/Anibis.html)). Ein Ratgeber nennt CHF 1 plus 1,9 % ab CHF 100 Verkaufspreis ([The Poor Swiss](https://thepoorswiss.com/de/sachen-verkaufen-online-schweiz/)). Das wäre viel günstiger als Ricardo (12 %), ist aber **nicht bestätigt**: AGB von Anibis prüfen, bevor A&T mit diesem Satz rechnet.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Thule EasyFold XT 2 (Velo-Träger) | neu CHF 651, gebraucht CHF 435 bis 550: zu kleiner Abstand ([Galaxus](https://www.galaxus.ch/en/s3/questionandanswer/what-is-the-big-difference-between-the-thule-easyfold-xt-f-2-and-the-thule-easyfold-xt-2-802155)). |
| Mamiya 7 aus Japan | in Japan teurer als im Westen ([Aucfan](https://aucfan.com/search1/q-~4d414d4959412020727a3637202d494920202d6d6d202da5eca5f3a5ba202da5ada5c3a5c8202da5bba5c3a5c8/s-ya/t-202405)). |
| Japanische HiFi-Geräte aus Japan | für 100 Volt gebaut, brauchen Trafo oder Umbau ([Stereonet](https://www.stereonet.com/forums/topic/254307-100v-to-230v-japanese-vintage-amps)). |
| Tamiya-Modellautos | Neuauflagen drücken die Preise der Originale ([RC Toy Memories](https://rctoymemories.com/2013/05/15/a-quick-guide-to-vintage-vs-remake-tamiya-rc-kits/)). |
| Japanische Küchenmesser | gebraucht USD 70 gegen neu USD 90 ([eBay](https://www.ebay.com/t/Shun-Fuji/177005/bn_7023352659)). |
| Moccamaster | gebraucht EUR 169 gegen neu EUR 232 bis 259 ([eBay.de](https://www.ebay.de/itm/187676446813)). |
| Schleich-Figuren | wenige Euro pro Figur ([Heidelberg24](https://www.heidelberg24.de/verbraucher/verkaufen-auktion-geld-preis-schleich-tiere-handel-wertvoll-spielzeug-kinder-figur-kostbar-online-pferd-92141921.html)). |
| iPads | Revendo verkauft für CHF 720, Back Market kauft für bis EUR 680 an: kleiner Abstand ([Revendo](https://revendo.ch/products/apple-ipad-pro-6-gen-2022-12-9-1-tb-wi-fi-silber)). |
| Balkonkraftwerke | 800-Watt-Geräte aus Deutschland dürfen in der Schweiz nicht einfach an die Steckdose, Meldepflicht ([Weka](https://www.weka.ch/themen/bau-immobilien/bau/baurecht/article/balkonkraftwerk-was-beim-einbau-in-der-schweiz-gilt/)). |
| Elektrische Stehpulte | sperrig, wenig Abstand ([Ricardo](https://www.ricardo.ch/de/c/82167/)). |
| Synthesizer | Musikinstrumente (Halal-Frage offen), Reverb schon behandelt. |
| Bernina 1008 | nur Angebote, kaum verkaufte Preise ([eBay](https://www.ebay.com/p/93842862)). |

### Für die nächste Nacht offen

- Kurven-Krümmung: genaue Formel und Ergebnis der Kauf-Seite im JFQA-PDF (jfqa.org im Netzwerk freigeben); Nachprüfung in 23 Ländern bestätigen.
- KI-Gehirn: `/abo/verlauf` auf 1 bis 2 Jahre verlängern (für MAD, Trend-Tempo, Wochentag) und prüfen.
- DRIF: ob das Arbeitspapier eine Kauf-Seite allein ausweist.
- Ausserhalb: Preis einer Revox-Revision bei Revox Schweiz; Gebühren von Anibis in den AGB; Buyee-Versand für 2 kg in die Schweiz; ob Kamerastore aus der Schweiz ankauft (wäre eine Untergrenze wie Revendo bei Macs); Nutzungsbedingungen von Hifishark.
- Weiterhin offen: Gelehrten-Fragen (Musik bei HiFi, Ihtikar bei Klimageräten, Sukuk), schriftliche Fragen an Saxo, Feiertage 2027 von Bursa, Borsa Istanbul und Golf-Börsen, Netzwerk-Freigabe für catawiki.com, kamerastore.com, ricardo.ch.

---

## Nacht vom 13. Dezember 2026 (zwölfte Suche)

Rund 95 Suchen in zwei getrennten Durchgängen und eigenen Nachprüfungen:
- **Börse:** Review of Financial Economics, Journal of Financial Economics (JFE), Journal of International Financial Markets (JIFMIM), Quarterly Review of Economics and Finance, International Review of Finance, Financial Analysts Journal, SSRN, Alpha Architect, CXO Advisory, Quantpedia, PRI, CLS Blue Sky, AAII, IWH Halle, TWSE OpenAPI, Invesco, justETF, stockanalysis.
- **Ausserhalb der Börse:** eBay, Catawiki, Kamerastore, Galaxus, Ricardo, bluewin, Blick, TCS beider Basel, Terapeak-Auswertungen, INFORMS, Weka, RUAG, Islamweb.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk **keine Seite** zum Öffnen zu (unter anderem openapi.twse.com.tw, ricardo.ch, blick.ch). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei eBay, Catawiki und Ricardo steht bei jedem Preis, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Euro mit 0,94 und Dollar grob mit 0,80 in Franken umgerechnet.

**App-Code:** Diese Nacht wurde kein App-Code geändert. Die Baupläne beziehen sich auf den Stand von `claude/epic-hypatia-7apja5`.

### Wichtigste Erkenntnis zuerst

**Das beste neue Börsen-Signal ist billig: der Abstand zwischen dem 21-Tage- und dem 200-Tage-Durchschnitt** (englisch „Moving Average Distance“, MAD). Laut Studie wirkt es **vor allem auf der Kauf-Seite** und hält nach den Kosten von Profis. A&T hat die Kurse dafür schon. Aber: Daten nur bis 2018, keine Nachprüfung danach. Darum zuerst ins Labor.

**Zweite Erkenntnis:** Ein seltenes, aber starkes Ereignis-Signal: **Der Chef geht, und die Firma nennt noch keinen Nachfolger** (englisch „Lame-Duck CEO“, Chef auf Abruf). Laut Arbeitspapier 9,6 % Mehrertrag pro Jahr (neueste Fassung 2023; frühere Fassung 11 %). Nur ein Arbeitspapier, darum nur Labor.

**Dritte Erkenntnis:** Kein neuer Halal-ETF, nichts Neues bei der Konkurrenz mit Bezug zum Gewinn. Offene Fragen von gestern: **IGDA handelt an der SIX in USD unter dem Kürzel IGDA** ([stockanalysis](https://stockanalysis.com/quote/swx/IGDA/), [justETF](https://www.justetf.com/en/etf-profile.html?isin=IE000UOXRAM8)); das Yahoo-Kürzel `IGDA.SW` ist weiter ungeprüft. Der Pfad für die Monatsumsätze in Taiwan ist laut einer Drittquelle `/opendata/t187ap05_L` ([TWSE-MCP-Doku](https://glama.ai/mcp/servers/@pyang2045/twsemcp/blob/2821db0ecc49678527d8504628432c9982f19b38/docs/FINANCIAL_REPORTS_DOCUMENTATION.md)); die offizielle Beschreibung liegt unter `openapi.twse.com.tw/v1/swagger.json` (gesperrt, nicht geprüft).

**Vierte Erkenntnis (ausserhalb):** Neu und am besten pro Stunde: **analoge Kompaktkameras** (Contax T2, Olympus mju II), klein, gut zu versenden, viele **verkaufte** Preise. Dazu eine Such-Methode, die alle Nischen billiger macht: **Alarm für Tippfehler in Inseraten**.

---

### 1. Abstand der Durchschnitte (Moving Average Distance, MAD) als Kauf-Filter (nur Labor)

- **Was:** Für jede Halal-Aktie: Durchschnitt der letzten 21 Schlusskurse geteilt durch den Durchschnitt der letzten 200 Schlusskurse. Je höher dieses Verhältnis, desto besser lief die Aktie im Schnitt im folgenden Monat. Die Erklärung der Forscher: Anleger halten sich an der 200-Tage-Linie fest (englisch „Anchoring“, Verankerung) und passen ihre Meinung zu langsam an.
- **Warum halal:** normaler Kauf mit eigenem Geld, kein Hebel, kein Leerverkauf. Halal- und Boykott-Prüfung wie bisher.
- **Belege:**
  - Avramov, Kaplanski & Subrahmanyam, Review of Financial Economics 2021, USA 1977 bis 2018: Mehrertrag (englisch „Alpha“, Ertrag über dem Risiko-Modell) etwa **9 % pro Jahr**, nach Börsenwert gewichtet, als Kauf-minus-Verkauf-Portfolio. Laut Zusammenfassung **hält es nach realistischen Kosten für Institutionen** und ist **auf der Kauf-Seite stärker** als auf der Verkaufs-Seite; kein späterer Rückfall; nicht dasselbe wie Momentum oder 52-Wochen-Hoch ([IDEAS](https://ideas.repec.org/a/wly/revfec/v39y2021i2p127-145.html), [SSRN-Fassung](https://anderson-review.ucla.edu/wp-content/uploads/2021/03/Avramov-Kaplanski-Subra_2018_SSRN-id3111334.pdf), [Alpha Architect](https://alphaarchitect.com/moving-average-distance/)).
- **Gegenbelege:** Daten enden 2018; eine Nachprüfung danach wurde nicht gefunden. Wie gross der Teil der Kauf-Seite allein ist, steht nur im vollen Text (nicht geöffnet). Überschneidet sich teilweise mit dem Momentum, das A&T schon nutzt (Platz 6).
- **Gewinn und Risiko:** eigene vorsichtige Schätzung **1 bis 4 % pro Jahr** mehr als Filter auf die ohnehin geprüften Kandidaten, nach dem üblichen Abschlag für veröffentlichte Effekte. Risiko: Momentum-Crashs (schnelle Umkehr nach Krisen); darum zusammen mit der Markt-Ampel verwenden (Nummer 4 unten).
- **Automatisierung:** voll. A&T hat die Schlusskurse über `/abo/verlauf`; es braucht mindestens 200 Börsentage pro Aktie (prüfen, ob die Route ein volles Jahr liefert).
- **Bauplan für A&T:**
  - `js/labor.js`, in `trendDaten(symbol)`: `mad = schnitt(c, 21) / schnitt(c, 200)`; dazu `madZ` = Abstand zum Mittel aller gescannten Aktien derselben Börse, geteilt durch deren Schwankung.
  - `SETUP_GRUPPEN` in `js/labor.js`: neue Gruppe „MAD“ mit den Fächern „über 1,05“, „0,95 bis 1,05“, „unter 0,95“. Jeder selbstständige Kauf speichert `o.setup.mad` (wie heute die Tagesänderung).
  - `kandidaten()` in `js/depot.js`: erst nach 3 Monaten im Labor und nur, wenn das oberste Fach **nach Kosten** besser ist: `punkte += 1` bei `madZ > 1`; kein Kauf bei `mad < 0,95`.

### 2. Chef geht, Nachfolger noch offen (Lame-Duck CEO, nur Labor)

- **Was:** Eine US-Halal-Firma meldet, dass der Chef (CEO) geht, nennt aber noch keinen Nachfolger. A&T kauft eine kleine Position und verkauft, wenn der Nachfolger bekannt ist (im Schnitt nach etwa 5 bis 6 Monaten). Der Markt reagiert zuerst negativ, unterschätzt aber, wie stark sich die internen Kandidaten im Wettbewerb um den Posten anstrengen.
- **Warum halal:** normaler Kauf mit eigenem Geld.
- **Belege:** Gabarro, Gryglewicz & Xia, Erasmus-Universität Rotterdam, S&P 1500, 2005 bis 2014, rund 1'700 Chef-Wechsel: Firmen mit Chef auf Abruf bringen **9,6 % Mehrertrag pro Jahr** (Vier-Faktoren-Modell, neueste Fassung August 2023) und positive Renditen um die Quartalszahlen; in der Fassung 2018 waren es 11 %. Stärker, wenn es mehrere interne Kandidaten gibt ([PDF](https://personal.eur.nl/gabarro/GabarroGryglewiczXia_LameDuckCEOs.pdf), [IWH Halle](https://www.iwh-halle.de/en/publications/detail/lame-duck-ceos), [CLS Blue Sky](https://clsbluesky.law.columbia.edu/2018/10/17/lame-duck-ceos/), [AAII](https://www.aaii.com/journal/article/protracted-ceo-successions-linked-to-higher-stock-returns)).
- **Gegenbelege:** nur ein Arbeitspapier, Erscheinen in einer Zeitschrift nicht bestätigt; kein Test nach 2014; AAII nennt für Kauf minus Verkauf 8,5 %. Wenige Fälle (etwa ein Drittel aller Chef-Wechsel), also wenig Streuung.
- **Gewinn und Risiko:** pro Fall unsicher; eigene Schätzung im Schnitt 2 bis 4 % mehr über die Haltedauer, mit grosser Streuung. Höchstens 3 % des Depots pro Fall. Ein Chef-Abgang wegen Skandal ist ausgeschlossen (siehe Nummer 5).
- **Automatisierung:** voll und gratis über SEC EDGAR (Form 8-K, Punkt 5.02 = Abgang oder Ernennung von Führungsleuten). Ob ein Nachfolger genannt ist, liest die KI aus dem Text (kurze Prüfung, Antwort nur „ja“ oder „nein“).
- **Bauplan für A&T:**
  - KI-Gehirn: neue Route `/abo/chefwechsel` liefert `[{ symbol, datum, nachfolgerGenannt, grund }]`; gleiche EDGAR-Abfrage wie die SEC-Bremse vom 12. Dezember (Kennung im User-Agent trägt der Nutzer ein).
  - `js/labor.js`: Labor-Gruppe „Chef auf Abruf“, Verkaufsregel „Nachfolger gemeldet“ oder spätestens nach 250 Tagen.
  - `orderAufgeben()` in `js/depot.js` mit `quelle: "chefwechsel"`, damit die Fälle getrennt gezählt werden. Nur im Monats-Topf, nicht im Kurzfrist-Handel. Stop wie sonst (Platz 2).

### 3. Tauziehen über Nacht, Variante nach Akbas (nur USA und Kanada, nur Labor)

- **Was:** Für jede Aktie zählen, an wie vielen Tagen im letzten Monat der Kurs **über Nacht stieg und tagsüber fiel**. Gibt es viel mehr solche Tage als in den 12 Monaten davor, lief die Aktie im Folgemonat im Schnitt besser. Die Forscher deuten es als „Tauziehen“ zwischen Kleinanlegern (über Nacht) und Profis (tagsüber). Neu gegenüber früheren Nächten: Es geht um die **Zahl** solcher Tage, nicht um die Höhe der Über-Nacht-Rendite.
- **Warum halal:** normaler Kauf.
- **Belege:** Akbas, Boehmer, Jiang & Koch, JFE 2022, USA 1993 bis 2017: oberstes minus unterstes Zehntel etwa **0,92 % pro Monat** ([IDEAS](https://ideas.repec.org/a/eee/jfinec/v145y2022i3p850-875.html), [CXO](https://www.cxoadvisory.com/calendar-effects/tug-of-war-risk-and-future-stock-returns/)). Nachprüfung in den G7-Ländern 2024: **bestätigt für die USA und Kanada, nicht für Deutschland, Frankreich, Italien, Grossbritannien und Japan** ([Hajiyev, Keiber & Luczak 2024](https://ideas.repec.org/a/eee/quaeco/v95y2024icp234-243.html)).
- **Gegenbelege:** in China kein Effekt ([Cheema et al. 2022](https://ideas.repec.org/a/eee/pacfin/v74y2022ics0927538x22001044.html)); Anteil der Kauf-Seite unbekannt.
- **Gewinn und Risiko:** eigene Schätzung 0 bis 3 % pro Jahr als Zusatzpunkt; monatlicher Wechsel.
- **Automatisierung:** voll, braucht aber Eröffnungskurse.
- **Bauplan für A&T:** `/abo/verlauf` zusätzlich mit Eröffnungskursen `o` ausliefern. `js/labor.js`: `tauziehen(symbol)` zählt Tage mit `o[i] > c[i-1]` und `c[i] < o[i]` (letzte 21 Tage gegen Schnitt der 12 Monate davor). Nur für Aktien der Börsen USA und Kanada (`BOERSEN_ZEIT` in `js/welt.js`) als Gruppe in `SETUP_GRUPPEN`.

### 4. Momentum-Wendepunkte für die Markt-Ampel (Bremse)

- **Was:** Für den Kern-ETF SPUS zwei Trends vergleichen: 12 Monate und 2 Monate. Zeigen beide in verschiedene Richtungen, steht der Markt oft an einem Wendepunkt (englisch „Momentum Turning Point“). Dann geht die Markt-Ampel (2. Dezember) auf **Gelb**: halbe Positionsgrösse für neue Einzelkäufe, Kern-ETFs bleiben.
- **Warum halal:** nur eine Bremse, kein Verkauf auf Kredit.
- **Belege:** Goulding, Harvey & Mazzoleni, JFE 2023: Wendepunkte gibt es oft (laut Entwurf etwa 35 % der Zeit); eine Mischung aus langsamem und schnellem Trend schneidet besser ab als jeder allein ([EconPapers](https://econpapers.repec.org/RePEc:eee:jfinec:v:149:y:2023:i:3:p:378-406), [FAJ-Fassung](https://people.duke.edu/~charvey/Research/Published_Papers/P167_Breaking_bad_trends.pdf)). Dazu: Ein Trend-Signal aus mehreren Durchschnitten wirkt in 39 von 49 Ländern, lässt aber rasch nach ([Lin, Liu & Zhang 2023](https://econpapers.repec.org/RePEc:bla:irvfin:v:23:y:2023:i:2:p:317-358)).
- **Gegenbelege:** getestet mit Kauf **und** Leerverkauf am Gesamtmarkt; genaue Zahlen für eine reine Kauf-Bremse nicht gefunden.
- **Gewinn und Risiko:** kein eigener Gewinn, aber kleinere Verluste in Umkehr-Phasen. Kosten: in Erholungen etwas weniger Gewinn.
- **Automatisierung und Bauplan:** voll. In der geplanten `marktAmpel()` (`js/autopilot.js` bzw. `js/labor.js`): `gelb`, wenn `Math.sign(r12m) !== Math.sign(r2m)` für SPUS; dann in `pilotPruefung()` `anzahlNachRisiko × 0,5`. Labor-Gruppe „Ampel gelb“ gegen „grün“.

### 5. MAD für Länder: mehr Budget für Börsen mit starkem Abstand (nur Labor)

- **Was:** Dasselbe Verhältnis wie in Nummer 1, aber für ganze Börsen: Durchschnitt der letzten 30 gegen die letzten 300 Kalendertage des Halal-ETFs oder Leit-Index eines Landes. Börsen mit hohem Wert bekommen im Autopilot etwas mehr Budget.
- **Belege:** Abudy, Kaplanski & Mugerman, JIFMIM 2024, 92 Länder-Indizes: Mehrertrag **nach Kosten**, kein späterer Rückfall, auch in Industrieländern ([IDEAS](https://ideas.repec.org/a/eee/intfin/v97y2024ics1042443124001318.html), [CXO](https://cxoadvisory.com/technical-trading/distance-between-fast-and-slow-price-smas-and-country-stock-index-returns)).
- **Gegenbelege:** getestet mit Indizes, nicht mit Halal-ETFs; überschneidet sich mit dem Länder-Momentum (9. Dezember).
- **Gewinn und Risiko:** klein, grob 0 bis 2 % pro Jahr auf den Auslands-Teil (Schätzung).
- **Bauplan:** `js/welt.js`: pro Börse `madLand` aus dem Leit-Index (z. B. `^N225`, `^KLSE`, `^TASI.SR`). `pilotPruefung()`: Budget pro Börse um höchstens ±20 % verschieben. Im Labor gegen das Länder-Momentum vergleichen; nur das bessere behalten.

### 6. Skandal-Bremse (ESG-Vorfälle, nur wenn Yahoo die Daten liefert)

- **Was:** A&T kauft keine Firma mit frischen, schweren Skandal-Meldungen (Umwelt, Arbeitsrecht, Betrug, Korruption).
- **Warum halal:** nur ein Ausschluss; passt zum Verbot, Unrecht zu unterstützen.
- **Belege:** Glossner, Daten von RepRisk 2007 bis 2017: Firmen mit vielen Vorfällen liegen danach etwa **3,5 % pro Jahr** (USA) und **2,5 %** (Europa) hinter dem Markt, vor allem um die Quartalszahlen ([PRI](https://www.unpri.org/pri-blog/esg-incidents-and-shareholder-value/7937.article), [Quantpedia](https://quantpedia.com/esg-incidents-and-shareholder-value/)). **Gegenbeleg:** andere Studien uneinheitlich ([Mukit](https://shura.shu.ac.uk/37773/1/Mukit-SignallingESGMisconduct%28VoR%29.pdf)).
- **Daten-Problem:** RepRisk kostet Geld. Yahoo zeigt eine Skandal-Stufe 1 bis 5 von Sustainalytics, auf manchen Seiten aber mit Stand 2023 ([Yahoo](https://finance.yahoo.com/quote/CVS/sustainability)). Ob das Modul `esgScores` das Feld `highestControversy` noch liefert, ist **ungeprüft**.
- **Bauplan:** Route `/abo/kennzahlen` um `esgScores` erweitern; in `kaufCheckliste()` (`js/strategie.js`) Punkt „Keine Skandal-Stufe 4 oder 5“, nur wenn das Datum jünger als 12 Monate ist. Sonst Punkt ausblenden.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Pleite-Risiko-Bremse (Distress):** wirkt vor allem bei kleinen Firmen; die Halal-Schuldengrenze filtert das meiste schon ([Eisdorfer et al. 2018](https://ideas.repec.org/a/bla/finmgt/v47y2018i3p553-581.html)).
- **Eigene Schwankung (IVOL):** weitgehend durch den MAX-Filter (4. Dezember) abgedeckt ([Bali, Cakici & Whitelaw](https://www.nber.org/papers/w13739)).
- **RSI(2) nach Connors auf ETFs:** ausserhalb der Testdaten gemischt, wenige Trades ([CXO](https://www.cxoadvisory.com/technical-trading/out-of-sample-tests-of-bullish-regime-2-day-rsi-signals)).
- **Kauf nach 13D-Meldung von Aktivisten:** Belege vor 2015; Aktivisten drängen oft auf Schulden für Rückkäufe, Gefahr für den Halal-Status ([Brav et al.](https://law.duke.edu/sites/default/files/centers/gfmc/session_3/2_brav_et_al-hedge_fund_activism-2008.pdf)).
- **Faktor-Momentum:** Gewinne meist auf der Kauf-Seite ([Ehsani & Linnainmaa](https://www.nber.org/papers/w25551)), aber kaum Halal-Faktor-ETFs.
- **Gratisaktien am Golf (Bonus-Aktien):** nur in 2 von 8 Schwellenländern Weiterlaufen ([Isiker & Tas 2022](https://emerald.com/insight/content/doi/10.1108/RBF-05-2020-0092/full/pdf)).
- **Abgang des Finanzchefs (CFO):** nur die Reaktion am Meldetag belegt ([FIU](https://digitalcommons.fiu.edu/record/14192/files/FIDC011156.pdf)).
- **Gesamtmarkt auf Rekordhoch:** danach eher **schlechtere** Renditen ([Li & Yu, JFE 2012](https://econpapers.repec.org/RePEc:eee:jfinec:v:104:y:2012:i:2:p:401-419)).

### Konkurrenz: was neu ist

Seit dem 12. Dezember nichts Neues mit Bezug zum Gewinn bei Wahed, Zoya, Musaffa, Islamicly, Composer, Robinhood, eToro, Pionex, Surmount, QuantConnect und Alpaca (keine Meldungen aus November oder Dezember 2026 gefunden). Kein neuer Halal-ETF.

---

### Ausserhalb der Börse

**Zuerst:** Ricardo-Gebühr weiter mit 12 % rechnen; die eBay Browse API zeigt nur **laufende** Angebote. Ricardo hat eine Schnittstelle nur für Partner (Partner-ID und Schlüssel nötig, [Ricardo-Hilfe](https://help.ricardo.ch/hc/fr/articles/115002970529-Technical-documentation)); Tutti hat keine öffentliche Schnittstelle. **MWST:** Pflicht erst ab CHF 100'000 **Umsatz** pro Jahr; danach bei Gebrauchtware Margenbesteuerung (Steuer nur auf die Differenz, Art. 24a MWSTG, [Weka](https://www.weka.ch/themen/finanzen-controlling/mehrwertsteuer/vorsteuerabzug/article/margenbesteuerung-auswirkungen-fuer-die-praxis-im-teilrevidierten-mwstg/)).

#### 7. Analoge Kompaktkameras (Contax T2, Olympus mju II, Yashica T4)

- **Was:** Alte Kleinbild-Kameras aus Nachlässen, Brockenhäusern und schlecht beschriebenen Inseraten kaufen, mit einem Probefilm prüfen, ehrlich beschrieben verkaufen. Klein, leicht, gut zu versenden.
- **Warum halal:** echte Ware, Mängel offen nennen. Contax gehörte zu Kyocera, Olympus-Kameras heute zu OM Digital; kein Boykott-Eintrag gefunden, in der Boycat-App selbst prüfen. Gebrauchte Altgeräte bringen dem Hersteller kein Geld.
- **Belege:**
  - Contax T2 **verkauft** auf eBay für USD 750 (mässiger Zustand) bis USD 1'300 (etwa CHF 600 bis 1'040; Jahr nicht sicher) ([eBay](https://www.ebay.de/itm/388916897306), [eBay](https://ebay.com/itm/375534636412)); **verkauft** auf Catawiki EUR 600 bis 710 (etwa CHF 565 bis 670) ([Catawiki](https://www.catawiki.com/de/l/102939293-contax-t2)); **Angebote** beim Händler Kamerastore CHF 930 bis 1'344 ([Kamerastore](https://kamerastore.com/en-ch/products/contax-t2-t161073)).
  - Olympus mju II **verkauft** bei Kamerastore im Januar 2026 für EUR 494 und 558 (Ende 2024 noch EUR 380 bis 510) ([Kamerastore](https://kamerastore.com/product/olympus-mju-ii-86)).
- **Gewinn und Risiko:** Contax: Einkauf bis CHF 400, Verkauf CHF 650, minus 12 % und Versand: grob **CHF 150 bis 200 pro Stück** bei etwa 2 Stunden, also CHF 75 bis 100 pro Stunde (eigene Schätzung; so günstige Funde sind **selten**). Kapital CHF 200 bis 1'000, Geld in 1 bis 3 Wochen. Risiken: Elektronik fällt oft aus (Objektiv, Anzeige), Reparatur kaum möglich; Mode-Ware, Preise können fallen.
- **Automatisierung:** gespeicherte Suchen auf Ricardo und Tutti („Contax“, „mju“, „Yashica T4“, „Analogkamera Nachlass“); Vergleich laufender Angebote über die eBay Browse API; Rechnen voll; Prüfen und Versand Handarbeit.
- **Bauplan für A&T:** `js/occasion.js`, `EINKAUF_LIMITEN`:
  - `{ kategorie: "Kamera analog", modell: "Contax T2", verkauftCHF: 650, maxEinkaufCHF: 400, gebuehr: 0.12, kaufMonate: [1,2,3,4,5,6,7,8,9,10,11,12], verkaufMonate: [1,2,3,4,5,6,7,8,9,10,11,12] }`
  - `{ kategorie: "Kamera analog", modell: "Olympus mju II", verkauftCHF: 400, maxEinkaufCHF: 180, gebuehr: 0.12, kaufMonate: [1,2,3,4,5,6,7,8,9,10,11,12], verkaufMonate: [3,4,5,6,7,8,11,12] }`
  - Prüfliste: „Probefilm belichtet und entwickelt, Objektiv fährt aus, Anzeige ganz, Batteriefach ohne Rost“.

#### 8. Alarm für Tippfehler in Inseraten (Methode für alle Nischen)

- **Was:** Für jedes Modell in `EINKAUF_LIMITEN` sucht A&T auch nach falsch geschriebenen Namen („Termomix“, „Hileberg“, „Contaks“, „Concept 2 Ruder“). Solche Inserate finden weniger Käufer und enden oft tiefer. **Der Mensch bietet oder kauft selbst** (Kauf-Bots sind verboten).
- **Warum halal:** Der Verkäufer setzt seinen Preis selbst. Fragt er, ehrlich sagen, dass man weiterverkauft. Bei einem krassen Unterpreis gegenüber einer unerfahrenen Person (arabisch „Ghabn“, Übervorteilung) einen Gelehrten fragen oder fair nachzahlen.
- **Belege:** Auswertung mit Terapeak (eBay-Werkzeug mit **verkauften** Preisen): Dr. Martens mit richtigem Namen im Schnitt £60, mit Tippfehler £36; bei Fred Perry nur 20 Pence Unterschied, „Lacost“ sogar teurer; nur 0,15 % der Timberland-Inserate mit Tippfehler ([Wholesale Clearance](https://www.wholesaleclearance.co.uk/blog/?p=3737), [Staffordshire Live](https://www.staffordshire-live.co.uk/whats-on/shopping/simple-ebay-trick-can-you-7227232)). Also: **selten und je nach Marke sehr verschieden**. Studien: Längere Auktionen bringen etwa 11 % mehr ([INFORMS](https://pubsonline.informs.org/doi/10.1287/deca.1090.0149)); für Auktionen, die nachts enden, gibt es keinen klaren Effekt ([Penn](https://repository.upenn.edu/server/api/core/bitstreams/35d70b89-f6ed-487a-8b2c-7fc768a9e62b/content)).
- **Gewinn und Risiko:** kein eigener Gewinn, aber ein tieferer Einkauf für alle Nischen der Top-10 (Platz 10). Kein Risiko ausser Zeit.
- **Automatisierung:** bei eBay voll über die Browse API; bei Ricardo und Tutti nur gespeicherte Suchen, die A&T als Liste zum Anlegen erzeugt (Auslesen ist verboten).
- **Bauplan für A&T:** `js/occasion.js`: Funktion `tippfehlerVarianten(modell)` (Buchstabe fehlt, doppelt, vertauscht, „ph/f“, „c/k“, Leerzeichen), höchstens 10 Varianten pro Modell; Feld `alarmGrund: "Tippfehler" | "kurze Auktion, wenige Gebote"`.

#### 9. Mobile Klimageräte (kaufen Oktober bis März, verkaufen Juni bis August), mit Halal-Vorbehalt

- **Was:** Gebrauchte Markengeräte (De'Longhi Pinguino) im Winter günstig kaufen, reinigen, prüfen und im Sommer zum **normalen** Gebrauchtpreis verkaufen.
- **Warum halal, mit Vorbehalt:** Ware zurückhalten, um in einer Not die Preise zu treiben (arabisch „Ihtikar“, Hortung), ist verboten. Die meisten Gelehrten beziehen das auf Lebensmittel, manche auf alle nötigen Güter ([Islamweb](https://www.islamweb.net/en/fatwa/30462/ihtikaar-definition-ruling-and-conditions)). Darum: nur wenige Geräte, **nie über dem normalen Gebrauchtpreis**, und einen Gelehrten fragen. Boykott: kein Eintrag für De'Longhi gefunden, Boycat selbst prüfen.
- **Belege:** Im Juni 2026 verkaufte Galaxus 38 % mehr Klimageräte als im Rekordmonat Juni 2025 ([bluewin](https://www.bluewin.ch/de/news/wirtschaft/fuer-klimageraete-und-ventilatoren-wird-der-juni-2026-zum-rekordmonat-li.3514351)); Geräte waren fast überall ausverkauft ([Blick](https://www.blick.ch/wirtschaft/naechste-hitzewelle-rollt-an-noch-keine-klimaanlage-pech-gehabt-nachschub-kommt-erst-im-herbst-id22139150.html)). Galaxus **Angebot** PAC N82 gebraucht CHF 352.80, neu CHF 439 ([Galaxus](https://www.galaxus.ch/en/s2/product/delonghi-penguino-pac-n82-eco-33-m-9400-btuh-air-conditioners-10630120)); eBay.de **verkauft** EUR 270 ([eBay](https://www.ebay.de/itm/235967261793)).
- **Gewinn und Risiko:** CHF 280 minus 12 %, minus Einkauf CHF 120 und Transport: grob **CHF 80 bis 100 pro Gerät** bei 1,5 Stunden (eigene Schätzung). Geld erst nach 6 bis 9 Monaten. Risiken: kühler Sommer, Lagerplatz, Schaden am Kompressor.
- **Bauplan:** `EINKAUF_LIMITEN`: `{ kategorie: "Haushaltgerät", modell: "De'Longhi Pinguino PAC N82/N90", verkauftCHF: 280, maxEinkaufCHF: 120, gebuehr: 0.12, kaufMonate: [10,11,12,1,2,3], verkaufMonate: [6,7,8] }`; dazu eine Regel `preisDeckel = normalerGebrauchtpreis`, die A&T nie überschreitet (Schutz gegen Wucher).

#### 10. Thule-Dachboxen (kaufen April bis September, verkaufen November bis Februar), nur schwach belegt

- **Was:** Dachboxen (Thule Motion XT L und XL) im Sommerhalbjahr kaufen und vor den Skiferien verkaufen.
- **Belege:** nur **Angebote** auf Ricardo (Motion XT XL CHF 400 bis 499; eine Motion XT L bei CHF 450 nach 68 Geboten, Auktion noch offen, [Ricardo](https://www.ricardo.ch/de/c/dachboxen-74925/)); neu etwa CHF 699 ([Galaxus](https://www.galaxus.ch/de/s4/product/thule-motion-xt-l-450-l-dachbox-8220586)). **Verkaufte** Preise nicht gefunden.
- **Gewinn und Risiko:** grob CHF 80 bis 120 pro Box (Schätzung), Kapital etwa CHF 250, Geld nach 3 bis 8 Monaten. 2 Meter lang: nur Abholung, Lagerplatz nötig; fehlende Schlüssel und Halterungen.
- **Bauplan:** `EINKAUF_LIMITEN`: `{ kategorie: "Auto-Zubehör", modell: "Thule Motion XT L/XL", verkauftCHF: 420, maxEinkaufCHF: 250, gebuehr: 0.12, kaufMonate: [4,5,6,7,8,9], verkaufMonate: [11,12,1,2] }`. `verkauftCHF` ist eine **Annahme**: erst nach 3 echten Endpreisen einschalten. Prüfliste: Schlüssel, Schloss, Halterung, Risse.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Dachbox vermieten | Der TCS beider Basel vermietet ab CHF 45 pro Woche ([TCS](https://www.tcs.ch/de/der-tcs/sektionen/beider-basel/news/dachboxen_vermietung.php)). |
| Stihl-Akkugeräte | oft von Baustellen gestohlen, Hehlerei-Gefahr wie beim Profi-Werkzeug ([DHZ](https://www.deutsche-handwerks-zeitung.de/diebstahl-von-der-baustelle-darum-ist-eine-sicherheitsanalyse-wichtig-380827/)). |
| Kindle | Amazon steht auf der BDS-Liste. |
| Hasselblad (neue Modelle) | gehört mehrheitlich DJI ([TechCrunch](https://techcrunch.com/2017/01/05/dji-acquires-hasselblad-the-iconic-swedish-camera-company)); alte 500C/M höchstens als Beifang zu Nummer 7. |
| Bose QC Ultra | gebraucht EUR 120 bis 190 (Angebote), neu CHF 205 bis 211: kein Abstand ([eBay](https://www.ebay.de/p/3064509178)). |
| Fritz-Hansen-Egg-Chair | viel Kapital, viele Nachbauten, keine verkauften Preise ([eBay](https://www.ebay.de/b/Egg-Chair/38208/bn_7005340907)). |
| Bernina 770 QE (Inland) | nur Angebote (EUR 3'999), viel Kapital ([eBay](https://www.ebay.de/p/3008790953)). |
| Cybex, Peak Design, Lamy, Ortlieb | Kinderwagen schon verworfen, sonst kleine Marge (nicht vertieft geprüft). |

### Für die nächste Nacht offen

- MAD: prüfen, ob `/abo/verlauf` 200 Börsentage liefert; Nachprüfungen nach 2018 suchen.
- Chef auf Abruf: ob das Arbeitspapier in einer Zeitschrift erschienen ist; Zahl der Fälle pro Jahr bei US-Halal-Aktien.
- Yahoo `esgScores`: liefert es `highestControversy` noch und mit welchem Datum?
- TWSE: `openapi.twse.com.tw` im Netzwerk freigeben und den Pfad `/opendata/t187ap05_L` prüfen; `IGDA.SW` bei Yahoo testen.
- Ausserhalb: verkaufte Ricardo-Preise für Contax T2, Thule Motion XT und Pinguino von Hand nachsehen; Boycat für Kyocera, OM Digital, De'Longhi; Gelehrten-Frage zu Ihtikar bei Klimageräten.
- Weiterhin offen von gestern: schriftliche Fragen an Saxo, Trading 212 für die Schweiz, Feiertage 2027 von Bursa, Borsa Istanbul und Golf-Börsen.

---

## Nacht vom 12. Dezember 2026 (elfte Suche)

Rund 160 Suchen in drei getrennten Durchgängen:
- **Börse:** Review of Financial Studies, Journal of Finance, JFE, JFQA, Review of Finance, Accounting Horizons, Management Science, NBER, SSRN, Fed, Alpha Architect, Quantpedia, Man Group, Hochschul-Archive in Taiwan (NTU, NCU), TWSE OpenAPI, SEC EDGAR.
- **Broker, Konkurrenz und Bot-Belege:** Saxo (Developer-Portal, Hilfe-Seiten), Trading 212 (Doku, Forum), Invesco, iShares, MSCI, BIL, SIX, IDX/BEI, Bursa Malaysia, Borsa Istanbul, DFM, QSE, Robinhood, StashAway, eToro, Trade Republic, Tickeron, Trade Ideas, TrendSpider, arXiv, moneyland.
- **Ausserhalb der Börse:** Ricardo, Tutti, eBay, Kleinanzeigen, Concept2, Transa, Mountain Project, Revendo, Back Market, Sharely, Troostwijk, BAZG, Post, IHK Freiburg, Ethical Consumer, BDS.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk fast **keine Seite** zum Öffnen zu (unter anderem home.saxo, saxobank.zendesk.com, docs.trading212.com, help.ricardo.ch, revendo.ch, core.ac.uk). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei Ricardo, Tutti und eBay steht bei jedem Preis, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Euro sind mit 0,94 in Franken umgerechnet, Dollar grob mit 0,80, Pfund mit 1,07.

**App-Code:** Diese Nacht wurde kein App-Code geändert. Die Baupläne beziehen sich auf den Stand von `claude/epic-hypatia-7apja5` (dort gibt es `js/strategie.js` mit `kaufCheckliste()`; auf diesem Branch fehlt die Datei).

### Wichtigste Erkenntnis zuerst

**Saxo erlaubt privaten Kunden den Handel mit eigenen Programmen, aber nicht ganz ohne Menschen, und es gibt eine Zins-Falle.** Saxo schreibt selbst, dass Privatkunden die OpenAPI „für den persönlichen Gebrauch“ nutzen und sich ein eigenes Handelsprogramm bauen dürfen. Aber: Die Anmeldung muss ein Mensch machen (Anmeldung per Zertifikat ist für Private verboten), Saxo verlangt gelegentlich eine Bestätigung von Pflicht-Hinweisen direkt in der Saxo-Plattform, und **Saxo verlangt Zins auf jedes Währungs-Unterkonto, das ins Minus geht**, auch wenn das Gesamtkonto im Plus ist. Ein US-Kauf ohne Dollar-Guthaben erzeugt also Riba (Zins). Das muss A&T fest im Programm verhindern.

**Zweite Erkenntnis:** Wieder **kein starkes neues Kauf-Signal mit Beleg nach Kosten**. Am interessantesten ist ein Signal nur für Taiwan (monatliche Umsatz-Meldungen), aber nur fürs Labor. Sicher und billig umsetzbar sind zwei kleine Regeln: eine **SEC-Bremse bei verspäteten Berichten** und **Käufe von Kern-ETFs vor US-Wirtschaftszahlen**.

**Dritte Erkenntnis:** Die iShares-Linie **ISWD an der SIX (USD) fällt um den 15. Dezember 2026 weg**. A&T verwendet `ISWD.SW` heute nirgends im Code (geprüft), aber im Echthandel muss man auf `ISWD.L` oder den neuen Kandidaten **IGDA an der SIX** (mit benanntem Scharia-Gremium) ausweichen.

**Vierte Erkenntnis (ausserhalb):** Die beste neue Nische ist **Concept2-Rudergeräte** (Ricardo **verkauft** CHF 850): im Frühling bis Herbst kaufen, im Dezember und Januar verkaufen. Die Gewinn-Schätzung für Miele-Waschmaschinen vom 11. Dezember ist eher **zu hoch**, weil neue Miele W1 in Deutschland schon ab EUR 499 zu haben sind.

---

### 1. Echthandel: Antworten zu Saxo und Trading 212, Riba-Schutz im Programm

- **Was:** Die offenen Fragen vom 11. Dezember beantworten und den Bauplan für `js/broker-saxo.js` anpassen.
- **Warum halal:** Es geht darum, Zins (Riba) und Margin (Handel auf Kredit) im Echthandel sicher auszuschliessen.
- **Belege und Ergebnisse:**
  - **Privater API-Handel bei Saxo erlaubt:** „OpenAPI for personal use“, auch mit eigenem Handelsprogramm ([Saxo-Hilfe](https://saxobank.zendesk.com/hc/en-us/articles/4416505486481-Can-I-use-OpenAPI-for-personal-use)). Für den Echtgeld-Schlüssel (LIVE) braucht es ein einbezahltes Konto und vorher eine Übungs-App (SIM). Saxo kann die App prüfen; LIVE-Apps werden überwacht, viele fehlerhafte Aufträge führen zu einer Prüfung ([Saxo Developer](https://www.developer.saxo/openapi/learn/direct-clients-request-for-openapi-application-credentials-for-the-live-environ)). Im Formular fragt Saxo, ob ein Mensch jeden Auftrag freigibt und ob das System unbeaufsichtigt läuft: **ehrlich beantworten**.
  - **Anmeldung:** Die Anmeldung per Zertifikat (englisch „Certificate Based Authentication“, Server meldet sich selbst an) ist für Privatkunden **verboten**. Es bleibt OAuth (das übliche „mit Saxo anmelden“). Der Zugangs-Schlüssel gilt etwa 20 Minuten und wird mit einem Erneuerungs-Schlüssel (englisch „Refresh Token“) verlängert; wie lange dieser gilt, ist widersprüchlich angegeben ([Security](https://www.developer.saxo/openapi/learn/security), [CBA](https://www.developer.saxo/openapi/learn/oauth-certificate-based-authentication)). Folge: Der Nutzer muss sich ab und zu neu anmelden.
  - **Pflicht-Hinweise:** Seit Mai 2025 muss jede App Saxos Hinweise vor dem Handel anzeigen (englisch „Pre-trade Disclaimers“); manche muss man in der Saxo-Plattform selbst bestätigen, bevor die App wieder handeln darf ([Saxo](https://developer.saxobank.com/openapi/learn/breaking-change-pre-trade-disclaimers-on-openapi)).
  - **Zins-Falle:** Saxo verlangt Zins auf **jedes** Unterkonto mit negativem Saldo ([Saxo Lombard](https://www.home.saxo/en-ch/accounts/lombard-loan)). Zins auf Guthaben gibt es in der Schweiz erst ab „Level A“ (Classic ab CHF 20'000) und lässt sich über den Support abwählen ([Saxo CH](https://www.home.saxo/en-ch/campaigns/interest-rates-cal), [Saxo](https://home.saxo/en-mena/campaigns/interest-rates)). Ein reines Kassa-Konto ohne Margin wurde **nicht** schriftlich gefunden: bei Saxo fragen.
  - **Börsen:** Tadawul, Bursa Malaysia, Dubai, Indonesien und Istanbul sind bei Saxo für Schweizer **nicht bestätigt**; Saxo schreibt, „aus Lizenzgründen“ würden einige Börsen nicht gezeigt ([Saxo MENA](https://www.home.saxo/en-mena/markets/stocks/overview/q)). Für den Golf bleibt IBKR der einzige belegte Weg ([IBKR](https://interactivebrokers.ie/en/trading/saudi-exchange.php)).
  - **Kosten:** Gebühren je nach Kontostufe, genaue Sätze nur in der Plattform ([Saxo CH](https://www.home.saxo/de-ch/rates-and-conditions/stocks/commissions)). Geldwechsel etwa 0,25 % (Drittquelle, [Finanzdepot](https://finanzdepot.ch/saxo-bank-erfahrungen-2026-schweiz-gebuehren-autoinvest-esteuerauszug/)). Wer bis 31. Dezember 2026 eröffnet, bekommt bis CHF 200 Handelsgebühren in 90 Tagen zurück (mit Bedingungen).
  - **Korrektur zu Trading 212:** Seit dem **29. Januar 2026** gehen Limit-, Stop- und Stop-Limit-Aufträge über die API auch im Echtgeld ([Forum #147](https://community.trading212.com/t/trading-212-api-update/87988/147)). Grenzen: 1 Limit-Auftrag pro 2 Sekunden, höchstens 50 offene Aufträge pro Titel, nur Kontowährung, doppelt gesendete Aufträge können doppelt ausgeführt werden ([API-Grenzen](https://docs.trading212.com/api/section/general-information/api-limitations)). Ob Schweizer ein Konto eröffnen dürfen, ist weiter **nicht offiziell** bestätigt; im Anmeldeformular „Schweiz“ wählen und schauen ([Community](https://community.trading212.com/t/in-which-countries-t212-is-available-and-what-if-moved-abroad/6040)).
  - **SIX ohne Börsengebühr:** Vom 1. Juli 2026 bis 30. Juni 2027 erlässt die SIX die Börsengebühren für sofort ausgeführte Kleinanleger-Aufträge ([SIX](https://www.six-group.com/dam/download/the-swiss-stock-exchange/trading/trading-provisions/regulation/fee-promotion-retail-flow-en.pdf)). Ob der Broker das weitergibt, zeigt erst die Abrechnung.
  - **Konkurrenz:** Robinhood Agents (seit 29. September 2026, über 150'000 Konten) gibt der KI nur ein **eigenes, getrenntes Konto**, jeder Auftrag braucht standardmässig Freigabe ([Robinhood](https://robinhood.com/newsroom/hood-summit-2026/)). Gute Idee für A&T als Schutz.
- **Gewinn und Risiko:** kein eigener Gewinn, aber verhindert Zins (haram) und Sperren durch Saxo. Ohne diesen Schutz kann ein einziger Kauf ohne Dollar-Guthaben Zins auslösen.
- **Automatisierung:** voll, ausser Neuanmeldung und Bestätigung von Hinweisen (Nutzer).
- **Bauplan für A&T:**
  - `orderAufgeben()` in `js/depot.js`, bei `d.echtBroker === "saxo"`: vor jedem Kauf prüfen, dass das Guthaben **in der Handelswährung** mindestens Betrag + Gebühr deckt. Sonst zuerst Geld wechseln (eigener Auftrag) oder den Kauf auslassen; nie ins Minus.
  - Eigener **Autopilot-Topf** (Idee von Robinhood): `d.autopilotTopf` = höchstens 20 % des Echtgeld-Depots; `orderAufgeben()` lehnt Käufe ab, die ihn überschreiten.
  - Lehnt Saxo einen Auftrag wegen eines Pflicht-Hinweises ab: **keine Wiederholung**, sondern Meldung „Bitte in SaxoTrader bestätigen“. In `pilotPruefung()` (`js/autopilot.js`) ein Fehlerzähler: ab 5 abgelehnten Aufträgen am Tag Not-Aus.
  - Läuft der Erneuerungs-Schlüssel bald ab: Abendprüfung pausieren, Nutzer um neue Anmeldung bitten.
  - Für Trading 212 (falls genutzt): Warteschlange mit mindestens 2,1 Sekunden Abstand, vor jedem Senden offene Aufträge abfragen.
  - **Vom Nutzer nötig:** schriftliche Fragen an Saxo (Kassa-Konto ohne Margin, Börsen, Gültigkeit des Erneuerungs-Schlüssels, Zins abwählen).

### 2. Taiwan: Kauf nach positiver Umsatz-Überraschung (nur Labor)

- **Was:** Firmen an der Börse Taiwan melden **bis zum 10. jedes Monats** den Umsatz des Vormonats. A&T kauft Halal-Aktien aus Taiwan mit der grössten positiven Umsatz-Überraschung (Wachstum gegenüber dem Vorjahresmonat, verglichen mit dem üblichen Wachstum der Firma) und hält sie bis zu den nächsten Quartalszahlen (englisch „Revenue Surprise Drift“, Weiterlaufen nach Umsatz-Überraschung).
- **Warum halal:** normaler Kauf mit eigenem Geld. Halal- und Boykott-Prüfung wie bisher pro Aktie.
- **Belege:**
  - Chen & Yu, Review of Quantitative Finance and Accounting 2022: Kurse reagieren auf Umsatz-Überraschungen und **laufen danach weiter** bis zu den Quartalszahlen; die Überraschungen sagen spätere Gewinn-Überraschungen besser voraus als die Analysten ([IDEAS](https://ideas.repec.org/a/kap/rqfnac/v58y2022i1d10.1007_s11156-021-00994-1.html)). Zahlen für ein reines Kauf-Portfolio nach Kosten wurden **nicht** gefunden.
  - Masterarbeit (nicht begutachtet), 2013 bis 2024, Top 15 nach Umsatz-Wachstum: Sharpe-Kennzahl 1,5 (Gewinn im Verhältnis zur Schwankung), 57 % gewinnende Monate; ob nach Kosten, unklar ([NCU](https://ir.lib.ncu.edu.tw/handle/987654321/97899)).
  - **Gegenbelege:** eine Arbeit der NTU fand für 2013/2014 nichts ([NTU](https://tdr.lib.ntu.edu.tw/jspui/bitstream/123456789/4740/1/ntu-104-1.pdf)); in Japan laufen Kurse nach Nachrichten kaum weiter ([Man Group](https://www.man.com/maninstitute/whispers-of-now-how)). Darum nur Taiwan.
- **Gewinn und Risiko:** unbekannt nach Kosten; eigene grobe Schätzung 0 bis 0,5 % pro Monat mehr für die Top-Gruppe. Kosten hoch: Taiwan verlangt 0,3 % Steuer beim Verkauf, hin und zurück etwa 0,6 % plus Courtage. Risiken: Klumpen bei Halbleitern, Taiwan-Dollar, Handel nachts nach Schweizer Zeit (etwa 02.00 bis 06.30 Uhr).
- **Automatisierung:** voll, Daten gratis über die TWSE OpenAPI, Datensatz „Monthly Summary of Operating Income“ ([data.gov.tw](https://data.gov.tw/en/datasets/18420), Pfad vermutlich `t187ap05_L`, **ungeprüft**). Kurse von Yahoo mit `.TW` und `.TWO`.
- **Bauplan für A&T:**
  - KI-Gehirn: neue Route `/abo/umsatzTW`, holt am 11. jedes Monats die Monatsumsätze, speichert 36 Monate pro Firma.
  - `js/labor.js`: `umsatzUeberraschungTW(symbol)` = (Wachstum zum Vorjahresmonat − Mittel der letzten 12 Werte) ÷ Schwankung dieser 12 Werte; solange weniger als 36 Monate vorliegen, nur das Wachstum zum Vorjahresmonat. Labor-Gruppe „TW-Umsatz Top 10 %“ gegen „TW-Halal alle“.
  - `js/welt.js`: Taiwan in `BOERSEN_ZEIT` prüfen bzw. ergänzen (mit Feiertagen).
  - `js/autopilot.js`, Abendprüfung: Limit-Kauf für die nächste Sitzung in Taiwan; Verkauf am Tag nach den Quartalszahlen. Erst nach mindestens 6 Monaten im Labor und nur, wenn die Gruppe **nach Kosten** besser ist.

### 3. SEC-Bremse: keine Käufe nach verspäteten Berichten

- **Was:** A&T kauft keine US-Aktie, die in den letzten 90 Tagen eine Fristverlängerung für den Jahres- oder Quartalsbericht eingereicht hat (Form NT 10-K bzw. NT 10-Q), oder die gemeldet hat, dass alte Abschlüsse nicht mehr gelten (Form 8-K, Punkt 4.02). Gehaltene Aktien bekommen in der Abendprüfung eine Warnung.
- **Warum halal:** nur eine Bremse, kein Leerverkauf.
- **Belege:** Bartov & Konchitchki, Accounting Horizons 2017, 2'115 Firmen: −2,93 % bei NT 10-Q und −1,96 % bei NT 10-K um die Meldung, danach **fällt der Kurs monatelang weiter**, auch wenn die Firma die neue Frist einhält ([PDF](https://faculty.haas.berkeley.edu/yaniv/files/Papers_Publications/SEC-Filings-Regulatory-Deadlines-Capital-Market-Consequences_Bartov-Konchitchki_AH.pdf), [NYU](https://stern.nyu.edu/experience-stern/faculty-research/late-financial-filings-come-at-a-cost)). Bei Berichtigungen negative Renditen 20 bis 30 Tage danach (nur Blog-Zusammenfassung, [Audit Analytics](https://blog.auditanalytics.com/long-term-capital-market-consequences-of-financial-restatements/?amp=1)). Eine Nachprüfung nach Kosten fehlt.
- **Gewinn und Risiko:** klein, weil selten und meist kleine Firmen; pro vermiedenem Fall grob 2 bis 5 % Verlust erspart. Fehlalarme kosten höchstens einen entgangenen Kauf.
- **Automatisierung:** voll und gratis über SEC EDGAR (`data.sec.gov/submissions/CIK##########.json`, Formulartypen und 8-K-Punkte). Die Kennung im User-Agent (Absender-Angabe, die die SEC verlangt) trägt der Nutzer selbst ein, wie bei der Insider-Route.
- **Bauplan für A&T:** KI-Gehirn-Route `/abo/sec-warnung?symbol=` gibt `{ ntDatum, nichtVerlaesslichDatum }` zurück. `kaufCheckliste()` in `js/strategie.js`: neuer Punkt „Keine verspätete SEC-Meldung (90 Tage)“. `js/autopilot.js`: Warnung für gehaltene Aktien, aber kein automatischer Verkauf (Steuer-Schutz, Platz 1).

### 4. Kern-ETFs vor wichtigen US-Wirtschaftszahlen kaufen (Zeitpunkt-Regel)

- **Was:** Vor den US-Arbeitsmarktzahlen (Nonfarm Payrolls), dem ISM-Index (Einkaufsmanager-Umfrage), dem BIP, der Teuerung (CPI) und den Zinsentscheiden der US-Notenbank verschiebt A&T **ohnehin geplante** Käufe von Kern-ETFs auf den Vortag. Geplante Verkäufe ohne Stop schiebt A&T auf die Zeit nach der Zahl. Kein zusätzlicher Handel. Neu gegenüber der verworfenen Pre-FOMC-Drift (3. Dezember): Es geht um **alle** grossen Termine.
- **Warum halal:** nur eine Zeit-Regel für normale Käufe. Termine von Zinsentscheiden werden nur gelesen; es gibt kein Zins-Geschäft.
- **Belege:**
  - Savor & Wilson, JFQA 2013: 1958 bis 2009 an Ankündigungstagen 11,4 Basispunkte Überrendite (1 Basispunkt = 0,01 %), an anderen Tagen 1,1 ([IDEAS](https://ideas.repec.org/a/cup/jfinqa/v48y2013i02p343-375_00.html)). Nachprüfung 1961 bis 2023: 10,7 gegen 0,9; 2020 bis August 2023 sogar 16,3 pro Termin, also **nach der Veröffentlichung noch da** ([NBER w31923](https://www.nber.org/system/files/working_papers/w31923/w31923.pdf)).
  - Hu, Pan, Wang & Zhu, JFE 2022: vor Payrolls, ISM und BIP 10,1, 9,1 und 7,5 Basispunkte, vor allem **über Nacht** vor der Zahl ([NBER](https://www.nber.org/papers/w25817)).
  - Brusa, Savor & Wilson, Review of Finance 2020: Börsen **weltweit** steigen um die US-Zinsentscheide, nicht um die von Europa, Japan oder Grossbritannien ([IDEAS](https://ideas.repec.org/a/oup/revfin/v24y2020i2p263-304..html)).
  - **Gegenbelege:** Teil davon ist Stichproben-Auswahl ([AEA 2022](https://aeaweb.org/conference/2022/preliminary/paper/ktNibY2Y)); 2016 bis 2019 schwach; mit Optionspreisen gerechnet kleiner ([Fed 2026](https://www.federalreserve.gov/econres/feds/files/2026023pap.pdf)).
- **Gewinn und Risiko:** sehr klein, grob 0,1 bis 0,3 % pro Jahr auf das bewegte Geld, ohne Mehrkosten. Risiko: ein einzelner schlechter Termin. Nicht anwenden, wenn sich ein Kauf dadurch mit der Zahltag-Regel (11. Dezember, Nummer 2) widerspricht; dann gilt der frühere Termin.
- **Automatisierung:** voll. Die Termine trägt man einmal im Jahr ein (Kalender von BLS, BEA und Fed; ISM immer am 1. Geschäftstag des Monats).
- **Bauplan für A&T:** `js/welt.js`: `MAKRO_TERMINE = { "2027-01-08": "NFP", … }`. `pilotPruefung()` in `js/autopilot.js`: Ist morgen ein Termin, zieht A&T den geplanten Kern-Kauf auf heute vor (US vor 15.00 Uhr Ortszeit, also vor der gesperrten letzten Stunde). `js/labor.js`: Labor-Gruppe „Kauf vor Termin“ gegen „Kauf danach“.

### 5. Nachbarn am gleichen Firmensitz (nur Labor)

- **Was:** Einmal im Monat schaut A&T auf Firmen mit Hauptsitz in derselben Stadt, aber aus **anderen** Branchen. War deren Rendite im letzten Monat hoch, bekommt die Aktie Pluspunkte (englisch „Geographic Lead-Lag“, Vorlauf zwischen Firmen derselben Stadt).
- **Warum halal:** normale Käufe.
- **Belege:** Parsons, Sabbatucci & Titman, Review of Financial Studies 2020: 5 bis 6 % pro Jahr risikobereinigt, aber als Kauf-minus-Verkauf-Portfolio; der Effekt hängt **nicht** von Firmengrösse ab, passt also zu grossen Halal-Aktien ([IDEAS](https://ideas.repec.org/a/oup/rfinst/v33y2020i10p4721-4770..html)). **Gegenbeleg:** Ali & Hirshleifer finden ihn nicht mehr, wenn man die gemeinsame Analysten-Abdeckung herausrechnet ([NBER w25201](https://www.nber.org/papers/w25201)); nur USA getestet.
- **Gewinn und Risiko:** nur Kauf-Seite, eigene Schätzung 1 bis 2 % pro Jahr vor Kosten; monatlicher Wechsel.
- **Automatisierung:** voll. Yahoo `quoteSummary`, Modul `assetProfile` liefert `city`, `state`, `country`.
- **Bauplan für A&T:** `js/labor.js`: `standortSignal(symbol)` = Mittel der 21-Tage-Rendite aller geprüften US-Halal-Aktien derselben Stadt mit anderer Branche (aus `js/branchen.js`), mindestens 3 Nachbarn. Im Labor `punkte + 0,5` für das oberste Fünftel in `kandidaten()` (`js/depot.js`). Labor-Gruppe „Standort Top 20 %“.

### 6. Bilanz-Wachstum als Filter (nur Labor)

- **Was:** A&T meidet Halal-Aktien, deren Bilanzsumme im letzten Jahr am stärksten gewachsen ist (oberstes Zehntel innerhalb derselben Börse; englisch „Asset Growth“). Firmen, die stark wachsen durch Zukäufe und neue Aktien, schneiden danach im Schnitt schlechter ab.
- **Warum halal:** nur ein Filter; passt zu langen Haltedauern und damit zum Steuer-Schutz (Platz 1).
- **Belege:** Cooper, Gulen & Schill, Journal of Finance 2008, wirkt auch bei grossen Firmen ([EconPapers](https://econpapers.repec.org/RePEc:bla:jfinan:v:63:y:2008:i:4:p:1609-1651)); Watanabe et al., JFE 2013, 42 Länder, stärker in Industrieländern ([IDEAS](https://ideas.repec.org:443/a/eee/jfinec/v108y2013i2p529-563.html)); Hou, Xue & Zhang 2020: Investitions-Anomalien halten den Nachprüfungen am besten stand ([NBER](https://nber.org/papers/w23394)). **Gegenbeleg:** Bei Jensen, Kelly & Pedersen gehört Investition zu den schwächeren Themen ([Alpha Architect](https://alphaarchitect.com/2024/11/factors-are-global-respectable-and-repeatable/)).
- **Gewinn und Risiko:** klein, 0 bis 1 % pro Jahr; Daten nur einmal im Jahr.
- **Automatisierung:** voll, falls Yahoo die Jahres-Bilanzsumme liefert (`balanceSheetHistory`, prüfen).
- **Bauplan für A&T:** Route `/abo/kennzahlen` um `bilanzWachstum` erweitern; `kaufCheckliste()`: Punkt „Bilanz nicht im obersten Zehntel beim Wachstum“, zuerst nur anzeigen; Labor-Gruppe.

### 7. Halal-ETFs, Feiertage 2027 und Dividenden-Daten (Ergänzungen)

- **ISWD:** Die **USD-Linie an der SIX** (und an der Euronext Amsterdam) fällt um den **15. Dezember 2026** weg ([BIL](https://www.bil.com/Documents/corporateaction/DELIST.ISHARES.pdf), [Investing.com](https://www.investing.com/news/company-news/ishares-delists-trading-lines-for-11-etfs-across-exchanges-93CH-4903116)). Weiter an LSE, Xetra und Borsa Italiana. Im Code verwendet A&T `ISWD.SW` nicht; im Echthandel `ISWD.L` nehmen.
- **Neuer Kandidat IGDA:** Invesco Dow Jones Islamic Global Developed Markets UCITS ETF, ISIN IE000UOXRAM8, Kosten 0,40 %, etwa USD 1 Mrd., **SIX-Linie in USD** ([justETF](https://www.justetf.com/en/etf-profile.html?isin=IE000UOXRAM8), [Invesco CH](https://www.invesco.com/ch/en/financial-products/etfs/invesco-dow-jones-islamic-global-developed-markets-ucits-etf-acc.html)), mit **benanntem Scharia-Gremium** (Amanie Advisors, Zertifikat von 2022, [Zertifikat](https://etf.invesco.com/sites/default/files/documents/invesco-dow-jones-islamic-global-developed-markets-ucits-etf_ssb-certficate_en_2022.pdf)). Nur Industrieländer. **Bauplan:** in `HALAL_ETF_UNIVERSUM` (`js/labor.js`) `IGDA.SW` eintragen (Yahoo-Kürzel ungeprüft); neueres Zertifikat suchen.
- **MWIM:** weiterhin kein eigenes Scharia-Gremium; nur die MSCI-Index-Methode wurde von ungenannten Gelehrten genehmigt ([MSCI](https://www.msci.com/indexes/documents/methodology/2_MSCI_Islamic_Index_Series_Methodology_20241030.pdf)). Bleibt Kandidat.
- **Feiertage 2027:**

| Börse | Stand | Daten ohne Handel |
| --- | --- | --- |
| **Indonesien (IDX)** | **offiziell** (Börse BEI, 17. September 2026) | 6. bis 15. März (Nyepi, Idul Fitri, Brückentage), 17. bis 20. Mai (Idul Adha, Brückentage, Waisak), dazu 1.1., 5.1., 26.3., 6.5., 1.6., 17.8., 24.12., 31.12.; chinesisches Neujahr unklar ([CNBC Indonesia](https://www.cnbcindonesia.com/market/20260917164143-17-768788/bei-tetapkan-kalender-libur-bursa-2027-ini-daftar-lengkapnya)) |
| Bursa Malaysia | nicht veröffentlicht | staatlich voraussichtlich 10./11. März und 17. Mai ([ecentral](https://ecentral.my/cuti-umum-2027/)) |
| Borsa Istanbul | nicht veröffentlicht | staatlich 9. bis 11. März (8. März halber Tag), 16. bis 19. Mai; Verlängerung durch die Regierung möglich ([CNN Türk](https://www.cnnturk.com/turkiye/2027-resmi-tatiller-takvimi-dini-bayramlar-resmi-tatil-gunler-ne-zaman-2027-ramazan-ve-kurban-bayrami-tarihleri-3447415)) |
| Dubai, Abu Dhabi, Katar | nicht veröffentlicht | wird jeweils kurz vorher bekannt gegeben |

  **Bauplan:** `BOERSEN_FEIERTAGE` in `js/welt.js` mit Feld `sicher: true/false`; Indonesien `sicher: true`, Malaysia und Istanbul mit den Staatsdaten `sicher: false`; Golf vorläufig mit geschätztem Fenster (8. bis 15. März, 14. bis 22. Mai) `sicher: false`. Unsichere Einträge lösen im Januar eine Erinnerung an den Nutzer aus.
- **Yahoo-Auszahlungstag ausserhalb der USA:** kein direkter Forenbericht; Hinweise sprechen gegen blindes Vertrauen (Datenanbieter schätzen Daten, bei Yahoo oft 1 Tag daneben, in Saudi-Arabien lange „TBD“) ([stocks.cafe](https://forum.stocks.cafe/t/wrong-pay-dates/111757), [yfinance](https://ranaroussi.github.io/yfinance/advanced/price_repair.html), [Argaam](https://www.argaam.com/en/reports/company-dividend/57775)). **Bauplan:** `zahltagDruck()` vorerst **nur mit US-Grossfirmen**; für andere Börsen 3 Monate vorhergesagtes gegen tatsächliches Datum mitschreiben, erst ab 90 % Treffern freischalten.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Zakat-Saison:** keine Studie; fällt meist in den Ramadan, der schon behandelt ist ([UEA-Übersicht](https://ueaeprints.uea.ac.uk/95278/1/uscm_2023_182.pdf)).
- **Yahoo „People also watch“ als Peer-Signal:** wirkt nur bei **wenig** gemeinsamer Aufmerksamkeit; gemeinsam angesehene Aktien sind schon eingepreist ([Agarwal et al. 2017](https://econpapers.repec.org/RePEc:inm:orisre:v:28:y:2017:i:2:p:265-288)).
- **Text-basierte Branchen-Peers (Hoberg-Phillips):** belegt, aber nur als Kauf minus Verkauf, und ohne Zuordnung zu Börsenkürzeln ([JFQA 2018](https://ideas.repec.org/a/cup/jfinqa/v53y2018i06p2355-2388_00.html)).
- **„Gerade Wochen“ im Zinsentscheid-Zyklus:** nur 1994 bis 2016 belegt ([Cieslak et al. 2019](https://econpapers.repec.org/RePEc:bla:jfinan:v:74:y:2019:i:5:p:2201-2248)).
- **Aktien mit hohem Beta an Makro-Tagen:** nur Folge der hohen Markt-Rendite, viel Umschlag ([AEA 2022](https://aeaweb.org/conference/2022/preliminary/paper/ktNibY2Y)).
- **US-Monatsrendite sagt andere Länder voraus:** instabil ([Rapach et al. 2013](https://econpapers.repec.org/RePEc:bla:jfinan:v:68:y:2013:i:4:p:1633-1662)).
- **Zu- und Abflüsse von ETFs:** nur Kauf minus Verkauf belegt, Halal-ETFs zu klein ([Brown et al. 2021](https://ideas.repec.org/a/oup/revfin/v25y2021i4p937-972..html)).
- **Gemeldete Leerverkaufs-Positionen in Europa:** der starke Effekt liegt bei den geheimen Positionen ([Jank et al. 2021](https://econpapers.repec.org/RePEc:eee:jfinec:v:139:y:2021:i:1:p:209-233)).
- **Rating-Herabstufungen:** alte Daten, Ratings nicht gratis ([Dichev & Piotroski 2001](https://ideas.repec.org/a/bla/jfinan/v56y2001i1p173-203.html)).
- **Dividenden-Erhöhungen:** Reaktion schrumpft seit Jahrzehnten, kein Weiterlaufen belegt ([NYU](https://archive.nyu.edu/bitstream/2451/26716/2/S-CG-02-12.pdf)).
- **Währungs-Verzögerung (FOREXS):** nur Kauf minus Verkauf, braucht kostenpflichtige Umsatz-Daten pro Land ([Bae, Da & Zurita 2024](https://ideas.repec.org/a/inm/ormnsc/v70y2024i3p1943-1969.html)).
- **Kursgrenzen an der Saudi-Börse, Ausländer-Käufe in Taiwan, Monatsumsätze in Japan:** keine oder nur schwache Belege.

### Konkurrenz und Belege zu Bots: was neu ist

1. **Weitere Studien gegen KI-Agenten:** arXiv 2609.34510 (September 2026): keine Methode schlug den Markt im Echtgeld dauerhaft; Übungshandel lag näher am echten Ergebnis als der Rückblick-Test ([arXiv](https://arxiv.org/pdf/2609.34510)). StockBench: in Abschwung-Phasen schlug **kein** KI-Agent das einfache Halten ([arXiv](https://arxiv.org/pdf/2510.02209)). **Für A&T:** In `pilotPruefung()` die KI-Einzelkäufe drosseln, wenn SPUS unter der 200-Tage-Linie liegt, und den ETF-Anteil erhöhen (passt zur Markt-Ampel vom 2. Dezember).
2. **StashAway Shariah Global** (Aktien, Sukuk, Gold, geprüft von Masryef Advisory): 3. Quartal 2026 +1,5 % in USD ([StashAway](https://www.stashaway.my/r/q3-2026-returns)). Als zweiter Vergleichswert in `testAuswertung()` brauchbar.
3. **Ohne Nutzen für A&T:** Trade Republic (neue Ausführung, nicht für die Schweiz), eToro-Agenten (nicht bestätigt, Copy-Trading ausgeschlossen), 3Commas QuantPilot (nur Krypto), Tickeron („120 bis 212 % pro Jahr“, nur eigene Rückblicke), Trade Ideas („68 % Treffer“, eigene Simulation). Nichts Neues bei Surmount, QuantConnect, Musaffa, Zoya, Sarwa, Islamicly, Wahed. **Kein neuer Halal-ETF** im Oktober bis Dezember 2026 gefunden.
4. **Kosten:** Laut moneyland 2026 ist Revolut bei kleinen Depots am günstigsten, Saxo bei grossen ([moneyland](https://www.moneyland.ch/en/neobank-investment-cost-analysis-2026)).

---

### Ausserhalb der Börse

**Zuerst, für alles hier:**
- **Ricardo-Gebühr:** hängt vom Produkttyp ab, 8 bis 12 %, höchstens CHF 290 ([Ricardo-Hilfe](https://help.ricardo.ch/hc/de/articles/360000171809-Wie-hoch-ist-die-Erfolgsprovision-beim-Verkauf-auf-Ricardo)). „Einrichtung, Haus & Garten“ und Freizeit 12 %, PC 11 %, Smartphones 9 % ([SRF](https://www.srf.ch/sendungen/kassensturz-espresso/espresso/neues-gebuehrenmodell-bei-beliebten-waren-kassiert-ricardo-noch-mehr-ab)). Für Haushaltgeräte **mit 12 % rechnen**.
- **eBay-Preise:** Die eBay Browse API (Schnittstelle für Angebotsdaten) zeigt nur **laufende** Angebote. Verkaufte Preise gibt es nur über die Marketplace Insights API, die eBay nur ausgewählten Firmen gibt ([eBay](https://developer.ebay.com/api-docs/buy/marketplace-insights/overview.html)). Verkaufte Preise trägt der Nutzer also **von Hand** ein.
- **Tutti:** Ein Verbot, gekaufte Ware weiterzuverkaufen, wurde nicht gefunden. Tutti darf Inserate in Kategorien kostenpflichtig machen; Vielverkäufer nutzen laut Drittquelle ein **tuttiPRO**-Konto (ab etwa 50 Inseraten, Preise nicht gefunden) ([Tutti-Nutzungsbedingungen](https://www.tutti.help/hc/de/articles/115003331547-Nutzungsbedingungen), [blitzfa.st](https://automation.blitzfa.st/tutti)).
- **Boykott-Prüfung:** Für V-Zug, Schulthess, Le Creuset, Rational, Fujifilm, Husqvarna, Vorwerk, Concept2, Vitamix und Kärcher **kein Eintrag** bei BDS und Ethical Consumer ([Ethical Consumer](https://ethicalconsumer.org/ethical-campaigns-boycotts/palestine-boycott-list), [BDS](https://www.bdsmovement.net/whattoboycott)). **V-Zug** hat einen Importeur und ein Studio in Tel Aviv ([V-ZUG](https://www.vzug.com/il/en/consultation/v-zug-studio-tel-aviv)); das ist normaler Export, aber der Nutzer entscheidet selbst. Die Boycat-App muss der Nutzer selbst öffnen.
- **Revendo-Ankauf:** laut Revendo z. B. iPhone 16 Pro Max CHF 698, iPhone 14 CHF 247 ([Revendo](https://revendo.ch/pages/warum-bei-revendo-verkaufen)); wahrscheinlich Höchstwerte, Spitzenpreise teils als Gutschein ([Blick](https://www.blick.ch/digital/grosse-unterschiede-bei-den-anbietern-hier-gibts-am-meisten-geld-fuer-ihr-altes-handy-id15614643.html)). **Back Market** kauft aus der Schweiz nicht an.
- **Korrektur Miele (11. Dezember, Nummer 6):** Verkaufte Ricardo-Preise wurden wieder nicht gefunden. Auf eBay.de ging eine Miele W151 mit 12 Monaten Gewährleistung für EUR 349 (etwa CHF 328, **verkauft**); eine neue W1 „Serie 120“ steht für EUR 499 (**Angebot**) ([eBay](https://www.ebay.de/b/Miele-Waschmaschine-Gebraucht/71256/bn_7013608257)). Die Spanne CHF 150 bis 500 Gewinn pro Gerät ist darum **eher zu hoch**; mit CHF 100 bis 300 rechnen.

#### 8. Concept2-Rudergeräte (Saisonware: kaufen Februar bis Oktober, verkaufen Dezember und Januar)

- **Was:** Gebrauchte Concept2-Rudergeräte (RowErg, Model D/E mit Monitor PM5) im Frühling bis Herbst günstig kaufen, reinigen, prüfen (Kette, Sitzrollen, Monitor) und im Dezember und Januar verkaufen, wenn viele mit Sport-Vorsätzen suchen.
- **Warum halal:** echte Ware, eigene Arbeit, ehrliche Angaben zu Meterstand und Mängeln. Concept2 gehört seit 2025 einer Stiftung ([Concept2](https://concept2.com/about/perpetual-purpose-trust)); kein Boykott-Eintrag. Eine Gruppe in Vermont führt eine Liste von Firmen gegen Waffenlieferungen; ob Concept2 darauf steht, ist **nicht geklärt** ([VTDigger](https://vtdigger.org/2026/10/13/opinion-an-arms-embargo-organization-could-cost-vermont-dearly/)).
- **Belege:**
  - Ricardo: RowErg PM5 **verkauft** für CHF 850 ([Ricardo](https://www.ricardo.ch/it/a/concept2-rudergeraet-rowerg-pm5-motor-standardhoehe-1321962700/)); Model D PM3 Sofortkauf CHF 799 (**Angebot**, [Ricardo](https://www.ricardo.ch/de/a/rudergeraet-concept-2-model-d-pm-3-1314010226/)).
  - Neu CHF 1'195 ([Concept2 CH](https://shop-ch.concept2.com/gb/home/299-model-d-indoor-rower-with-pm5.html)).
  - Deutschland (**Angebote**): EUR 620 bis 1'000 ([eBay](https://www.ebay.de/itm/166367959990), [Kleinanzeigen](https://www.kleinanzeigen.de/s-sport-camping/concept-2/k0c230)).
  - Saison: In den ersten 3 Januarwochen gab es 107 % mehr Inserate für Fitnessgeräte, die Kauf-Suchen sind im Januar am höchsten ([Der Standard](https://www.derstandard.at/story/2000072914941/die-ersten-neujahrsvorsaetze-sind-schon-gescheitert), Daten 2018); ein Zürcher Studio hat im Januar 2- bis 3-mal mehr Kunden ([Blick](https://www.blick.ch/wirtschaft/das-geschaeft-mit-den-neujahrsvorsaetzen-dreimal-mehr-kundschaft-im-fitnessstudio-id19310849.html)).
- **Gewinn und Risiko:** CHF 850 − 12 % = CHF 748 netto. Bei Einkauf bis CHF 550 und CHF 30 Transport bleiben grob **CHF 100 bis 170 pro Gerät** bei 3 bis 4 Stunden, also etwa CHF 30 bis 50 pro Stunde (eigene Schätzung; Einkaufspreise unter CHF 550 sind **nicht belegt**). Kapital CHF 550 bis 1'100 pro Gerät. Geld in 1 bis 3 Wochen im Dezember und Januar. Risiken: Ende Januar kommen viele Geräte zurück auf den Markt („Vorsatz gescheitert“), dann fallen die Preise; sperrig (etwa 26 kg, teilbar). **Jetzt (Dezember) nur Preise beobachten, nicht teuer einkaufen.** Einkauf in Deutschland lohnt kaum: EUR 686 × 0,94 + 8,1 % MWST = etwa CHF 698 plus Fahrt.
- **Automatisierung:** gespeicherte Suchen auf Ricardo und Tutti („Concept2“, „RowErg“, „Rudergerät Concept“) mit Preisgrenze; Rechnen voll; Rest Handarbeit.
- **Bauplan für A&T:** `js/occasion.js`: Eintrag in `EINKAUF_LIMITEN` `{ kategorie: "Fitness", modell: "Concept2 RowErg / Model D PM5", verkauftCHF: 850, maxEinkaufCHF: 550, gebuehr: 0.12, kaufMonate: [2,3,4,5,6,7,8,9,10], verkaufMonate: [12,1] }`; im `SAISON_KALENDER` (wie bei den Mährobotern) ergänzen; Prüfliste: Seriennummer, Meterstand im PM5, Kette, Sitzrollen.

#### 9. Hilleberg-Zelte (verkaufen März bis Juni)

- **Was:** Gebrauchte schwedische Profi-Zelte (Akto, Soulo, Nallo, Allak, Helags) aus Nachlässen und aus Ricardo-Auktionen mit wenigen Geboten kaufen, aufbauen, prüfen, im Frühling verkaufen. Klein und gut zu versenden.
- **Warum halal:** echte Ware, Mängel offen nennen. Familienbetrieb, kein Boykott-Eintrag gefunden.
- **Belege:** Neu Akto CHF 859.90, Helags 2 CHF 1'359, Allak 2 CHF 1'539 ([Transa](https://www.transa.ch/en/p/hilleberg-akto-035682-009001)). **Verkauft:** Akto £575 (etwa CHF 615) und USD 420 (etwa CHF 335) auf eBay; Nallo 2 USD 425 (etwa CHF 340) in einem Kletterforum ([Mountain Project](https://www.mountainproject.com/forum/message/113719237)). **Angebote** in Deutschland: Nallo 2 GT EUR 690 bis 695 ([eBay](https://www.ebay.de/t/Hilleberg-Nallo-2/179010/bn_7005381539)). Auf Ricardo stand ein Nallo 2 bei CHF 175 nach 3 Geboten (laufend, kein Endpreis, [Ricardo](https://www.ricardo.ch/de/c/41894/)).
- **Gewinn und Risiko:** Einkauf CHF 200 bis 350, Verkauf CHF 450 bis 600, minus 12 %: grob **CHF 80 bis 180 pro Zelt** bei 2 bis 3 Stunden, also etwa CHF 40 bis 60 pro Stunde (eigene Schätzung). Kapital unter CHF 1'000. Risiken: Schimmel, UV-Schäden, Löcher im Boden, fehlende Stangen; nur wenige Stücke pro Monat.
- **Automatisierung:** gespeicherte Suche „Hilleberg“ auf Ricardo und Tutti, Vergleich über die eBay Browse API; Rest Handarbeit.
- **Bauplan für A&T:** `EINKAUF_LIMITEN`: `{ kategorie: "Outdoor", modell: "Hilleberg Akto", neuCHF: 859.90, verkauftCHF: 600, maxEinkaufCHF: 350, gebuehr: 0.12, verkaufMonate: [3,4,5,6] }`, dazu Nallo, Soulo, Allak; Prüfliste: aufbauen, Nähte, Boden gegen Licht, Stangen zählen, Geruch.

#### 10. Vorwerk Kobold (auch defekte)

- **Was:** Ältere Kobold-Staubsauger (VK140/150/200, VB100, VK7) aus Haushaltsauflösungen kaufen, reinigen, Verschleissteile tauschen (Ersatzteile bei Vorwerk erhältlich), mit Zubehör verkaufen.
- **Warum halal:** wie oben; Boykott-Eintrag nicht gefunden, Boycat selbst prüfen.
- **Belege:** VK200 mit Zubehör **verkauft** EUR 315.99 (etwa CHF 297); **Angebote** VK200 EUR 208 bis 321, VB100 EUR 365 bis 499, VK7 EUR 500 bis 1'100 ([eBay](https://www.ebay.de/p/1875331751)). Ersatz-Akku VK7/VB100 **verkauft** EUR 125. Es gibt spezialisierte Händler, also Konkurrenz. Schweizer Verkaufspreise **nicht gefunden**.
- **Gewinn und Risiko:** grob CHF 50 bis 120 pro Gerät bei 1,5 bis 2,5 Stunden, etwa CHF 30 bis 50 pro Stunde (Schätzung). Risiken: Akku, Motor, Hygiene-Eindruck.
- **Automatisierung und Bauplan:** gespeicherte Suchen („Kobold“, „Kobold defekt“), `EINKAUF_LIMITEN` pro Modell (VK200 bis CHF 150), Prüfpunkt Akku.

#### Kleine Ergänzungen

- **Gastro-Spülmaschinen von Winterhalter** (zu den Rational-Kombidämpfern vom 10. Dezember): gleiche Quellen (Konkurs-Auktionen, Troostwijk, Surplex, eGant), gleiche Käufer. Nur **Angebote** gefunden: Ricardo UC-L CHF 4'800, UC-XL CHF 2'700 ([Ricardo](https://www.ricardo.ch/fr/c/39763/)), eBay.de UC-M EUR 1'950 bis 3'699 ([eBay](https://www.ebay.de/b/Winterhalter-Uc-M/53230/bn_7005520502)). Grob CHF 300 bis 1'000 pro Gerät (Schätzung ohne verkaufte Preise). Anschluss an Wasser und oft 400 Volt **nur durch Fachleute**; bei Troostwijk 25 % Strafe, wer nicht abholt. Erst nach verkauften Preisen einsteigen.
- **Vitamix-Mixer:** **verkauft** in den USA A3500 für USD 270 bis 425 (etwa CHF 215 bis 340, [eBay](https://www.ebay.de/itm/317328052356)), neu in der Schweiz CHF 910 bis 1'099 ([Galaxus](https://www.galaxus.ch/en/s2/product/vitamix-ascent-a3500i-1400-w-blenders-6861537)). Schweizer Gebrauchtmarkt dünn, lange Standzeit möglich. Geräte mit EU-Stecker als Mangel nennen. Nur als Beifang.
- **Popcornmaschine vermieten (Ijara):** Tutti-Angebote CHF 20 bis 80 pro Tag ([Tutti](https://www.tutti.ch/fr/vi/popcorn-maschine-mieten/77149349)); Sharely behält 20 % inklusive Versicherung ([Sharely](https://www.sharely.ch/faq/)), aber ein Vermieter berichtet, die Versicherung sei ohne Mitteilung gestrichen worden ([Trustpilot](https://nl-be.trustpilot.com/review/sharely.ch)). Rechnung: 20 Tage × CHF 50 × 0,8 = CHF 800 im Jahr, minus Reinigung. Vermietung an Anlässe mit Alkohol mit einem Gelehrten klären, im Zweifel ablehnen. Bauplan: `mietRechner(kaufpreis, tagesmiete, tageProJahr, plattformAnteil = 0.20, reinigungProMiete, kaution)`.
- **Einkauf in Deutschland (Lörrach, Weil, Freiburg), Verkauf in der Schweiz:** Ware zum Wiederverkauf ist Handelsware: Die Wertfreigrenze von CHF 150 gilt **nicht**, 8,1 % MWST auf den ganzen Wert ([BAZG](https://www.bazg.admin.ch/de/wertfreigrenze-mehrwertsteuer-einreise-150-franken)); selbst anmelden (App QuickZoll). Postsendungen: CHF 13 plus 3 % des Warenwerts, höchstens CHF 70 ([Post](https://www.post.ch/de/empfangen/importverzollung)). Der Ausfuhrkassenzettel (Rückerstattung der deutschen MWST) ist eine freiwillige Leistung des Händlers und gilt nur im Reiseverkehr ([IHK Freiburg](https://www.ihk.de/freiburg/unternehmen-beraten/recht-steuern/steuerrecht/steuern-international/umsatzsteuerbefreiung-im-reiseverkehr-6799572)); ob er für Ware zum Weiterverkauf gilt, beim Hauptzollamt Lörrach fragen. **Ergebnis:** lohnt nur bei echten Privat-Schnäppchen. Bauplan: im `ausstiegsRechner` ein Feld `mwstImport` (0,081 bei Einkauf im Ausland).
- **Herkunft:** Im geplanten `js/occasion.js` ein Pflichtfeld „Kaufbeleg oder Seriennummer geprüft“ vor jedem Einkauf (Schutz vor Hehlerei, Art. 160 StGB).

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Sonos | gebraucht **verkauft** nur USD 130 bis 135, Sonos verkauft selbst aufbereitete Geräte für EUR 159 bis 179 ([Sonos](https://www.sonos.com/de-de/shop/era-100-b-stock)). |
| Bang & Olufsen | fast nur hohe Angebote, B&O verkauft selbst aufbereitete Ware („Reloved“), viel Kapital pro Stück ([T3](https://www.t3.com/tech/audio/theres-a-cheaper-way-to-get-the-best-bang-and-olufsen-products-with-a-new-official-reloved-service)). |
| Festbänke vermieten | Gemeinden vermieten für CHF 5 pro Tag ([Däniken](https://daeniken.ch/_doc/3858244)). |
| Teppichreiniger vermieten | OBI ab CHF 27.20 für 4 Stunden, Rossmann in Deutschland die ersten Tage gratis ([Rossmann](https://www.rossmann.de/de/service-und-hilfe/teppichreiniger-verleih)). |
| Hüpfburg vermieten | ab CHF 30 pro Tag, Haftung bei Unfällen mit Kindern, sperrig. |
| zoll-auktion.de | kleines Angebot, Abbruch jederzeit möglich, Abholung in Deutschland plus Einfuhr-MWST ([yopi](https://www.yopi.de/testbericht/zoll_auktion_de/282828)). |
| Notion- und Canva-Vorlagen | Markt übersättigt; Notion nimmt 8 % + USD 0.40 ([Notion](https://www.notion.com/help/selling-on-marketplace)). |
| Winter-Restposten (Kleider) | Geld erst nach 9 bis 10 Monaten, Lager nötig. |
| Back Market als Ausstieg | kein Ankauf aus der Schweiz ([Back Market](https://www.backmarket.de/de-de/c/content/everything-you-can-trade-in-at-back-market)). |
| Kärcher Puzzi, Schulthek (Funki, Ergobag) | keine verkauften Gebrauchtpreise gefunden. |

### Für die nächste Nacht offen

- **Saxo schriftlich fragen:** Kassa-Konto ohne Margin, Börsen am Golf und in Asien, Gültigkeit des Erneuerungs-Schlüssels, Zins abwählen.
- Trading 212: Schweiz im Anmeldeformular prüfen.
- IGDA: neueres Scharia-Zertifikat, Yahoo-Kürzel `IGDA.SW` testen; wechselt ISWD auf die BX Swiss?
- TWSE OpenAPI: genauer Pfad für Monatsumsätze; Taiwan in `BOERSEN_ZEIT` prüfen.
- Feiertage 2027 von Bursa, Borsa Istanbul, DFM, ADX und QSE eintragen, sobald sie erscheinen.
- Ausserhalb: verkaufte Ricardo-Endpreise für Concept2, Hilleberg, Kobold, Winterhalter, Miele W1 von Hand nachsehen; Boycat-App für V-Zug, Vorwerk, Concept2, Hilleberg, Winterhalter, Vitamix; Preise von tuttiPRO; Hauptzollamt Lörrach zum Ausfuhrkassenzettel.
- Weiterhin offen: Netzwerk-Freigabe für home.saxo, saxobank.zendesk.com, docs.trading212.com, help.ricardo.ch, revendo.ch, ricardo.ch, tutti.ch, six-group.com, sec.gov.

---

## Nacht vom 11. Dezember 2026 (zehnte Suche)

Rund 170 Suchen in drei getrennten Durchgängen und einigen eigenen Nachprüfungen:
- **Börse:** Journal of Finance, JFE, American Economic Review, Review of Finance, The Accounting Review, Management Science, NBER, SSRN, Quantpedia, CXO Advisory, Alpha Architect, Daiwa, NLI Research, ECGI, Bursa Malaysia, Saudi Exchange, Borsa Istanbul.
- **Broker, Konkurrenz und Bot-Belege:** Saxo Schweiz, Trading 212, Freedom24, Moomoo, Tiger, Webull, Lynx, DEGIRO, Lightyear, Swissquote, IBKR UK, eToro, Robinhood, Public, Alpaca, Wahed, Zoya, Musaffa, Islamicly, arXiv, Finance Magnates, SEC.
- **Ausserhalb der Börse:** Tutti, Ricardo, eBay, Fust, Digitec, Galaxus, Catawiki, MyCamper, bs.ch, Ethical Consumer, Revendo, Kamerastore, swisswaffen.com.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk **keine Seite** zum Öffnen zu (unter anderem six-group.com, interactivebrokers.co.uk, etoro.com, arxiv.org, alphaarchitect.com, bs.ch). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse und sind vor dem Bauen im Original nachzuprüfen. Bei Ricardo, Tutti und eBay steht bei jedem Preis, ob es ein **Angebot** oder ein **verkauftes** Stück ist. Euro sind mit 0,94 in Franken umgerechnet.

**App-Code:** Diese Nacht wurde kein App-Code geändert. Die Baupläne beziehen sich auf den Stand von `claude/epic-hypatia-7apja5` (dort gibt es `js/strategie.js` mit `kaufCheckliste()`).

### Wichtigste Erkenntnis zuerst

**Es gibt einen zweiten, offiziell erlaubten Weg zum vollautomatischen Echthandel aus der Schweiz: die Saxo OpenAPI** (offene Programmier-Schnittstelle der Saxo Bank Schweiz). Bei IBKR ist der selbstständige KI-Handel für Schweizer Kunden gesperrt (10. Dezember). Saxo ist eine Schweizer Bank, gibt den Schlüssel für Echtgeld (LIVE) selbst über das Entwickler-Portal heraus und erlaubt Aufträge aufgeben, ändern und löschen. Saxo ist teurer als IBKR. Ob Saxo privaten Kunden den Handel mit eigenen Programmen ausdrücklich erlaubt, ist **nicht** schriftlich gefunden und muss bei Saxo erfragt werden.

**Zweite Erkenntnis:** Diese Nacht hat **kein starkes neues Kauf-Signal** gefunden. Fast alle neuen Ideen (Daten zu Mitarbeiter-Bewertungen, App-Downloads, Web-Besuchen, Zeichnung von Börsengängen) sind entweder nur mit Leerverkäufen belegt, kostenpflichtig, durch Nutzungsbedingungen verboten oder aus der Schweiz nicht zugänglich. Zwei neue grosse Auswertungen zu Bots bestätigen: **Rückblick-Tests (Backtests) sagen wenig über den echten Handel**, und KI-Agenten mit echtem Geld zeigten keinen Vorteil. Der Gewinn von A&T liegt weiter bei **Kosten, Ausstieg und Bremsen** (Plätze 1 bis 3 und 8).

**Dritte Erkenntnis:** Gebrauchte Macs bringen weniger als am 10. Dezember geschätzt: Revendo verkauft einen geprüften Mac mini M4 (16 GB, 256 GB) schon für CHF 514. Das ist die Obergrenze für einen privaten Verkauf. Neue beste Nische ausserhalb der Börse: **Miele-Waschmaschinen und -Tumbler**, auch defekte.

---

### 1. Echthandel vollautomatisch: Saxo OpenAPI als zweiter Weg neben IBKR

- **Was:** Die Abendprüfung von A&T erzeugt Aufträge und schickt sie über die Saxo OpenAPI direkt an ein Konto bei Saxo Schweiz. Für IBKR bleibt der Weg „KI macht Entwurf, Nutzer gibt frei“.
- **Warum halal:** Nur Kassa-Konto (eigenes Geld), kein Margin (Handel auf Kredit), keine CFDs (Differenzkontrakte, also Wetten auf Kurse mit Hebel). Bei Saxo muss man das Konto ausdrücklich ohne Margin führen; Zins auf Bargeld abwählen oder spenden.
- **Belege:**
  - Saxo OpenAPI: REST-Schnittstelle (Abruf über normale Web-Adressen) mit Übungs-Umgebung (SIM) und Echtgeld-Umgebung (LIVE), Aufträge aufgeben, ändern, löschen ([Saxo CH API](https://www.home.saxo/de-ch/platforms/api)). Am 4. November 2026 zeigte Saxo in einem Webinar, wie man KI mit der OpenAPI verbindet. Es gibt **keinen offiziellen** MCP-Server (Verbindungs-Stecker für KI-Programme) von Saxo, nur einen von der Gemeinschaft, bei dem Echthandel abgeschaltet ist ([glama.ai](https://glama.ai/mcp/servers/borgels/mcp-server-saxo/tools/saxo_place_order)).
  - Kosten laut Schweizer Kampagnen-Seite (Stand 1. Juni 2026): US-Aktien USD 4 pro Auftrag, Minimum USD 1; allgemeine Preisliste 0,03 bis 0,08 %, Minimum USD 1 ([Saxo CH Preise](https://www.home.saxo/de-ch/campaigns/watson)). Saxo gehört jetzt ganz J. Safra Sarasin.
  - Börsen: über 23'000 Aktien, SIX ja. **Tadawul, Bursa Malaysia und Dubai sind für Schweizer Kunden nicht bestätigt.**
  - **IBKR UK:** Die UK-Seite sagt: „Mit der KI-Verbindung prüfen und senden Sie jeden Auftrag selbst“; ausgeschlossen sind nur Indien und Japan. Der Entwurfs-Weg funktioniert also sehr wahrscheinlich auch für Schweizer Kunden; nur der selbstständige Handel ist zu ([IBKR UK AI Hub](https://www.interactivebrokers.co.uk/en/trading/ai-hub.php)).
- **Andere Broker geprüft:**

| Broker | Ergebnis |
| --- | --- |
| Trading 212 | 0 Courtage, 0,15 % Geldwechsel. Schnittstelle (API) noch im Test (Beta), Echtgeld offiziell nur Markt-Aufträge, nur in Kontowährung, ein doppelt gesendeter Auftrag kann doppelt ausgeführt werden ([Doku](https://docs.trading212.com/api), [Forum](https://community.trading212.com/t/trading-212-api-update/87988?page=8)). US, Europa, SIX, kein Golf, kein Malaysia. Ob Schweizer ein Konto eröffnen dürfen, ist nur von Dritten bestätigt. Höchstens für einen günstigen US- und Europa-Topf. |
| Freedom24 | **Ausschliessen.** Am 4. Dezember 2026 klagte die US-Börsenaufsicht SEC die Mutterfirma Freedom Holding und ihren Chef wegen Betrugs an (etwa USD 4 Mrd. Aktien, die Kunden geschuldet sind) ([SEC LR-26699](https://sec.gov/enforcement-litigation/litigation-releases/lr-26699), [Finance Magnates](https://financemagnates.com/forex/sec-sues-freedom-holding-and-ceo-timur-turlov-over-alleged-4-billion-stock-execution-scheme-shares-plunge-45/)). |
| Moomoo, Tiger, Webull | nicht für Schweizer Kunden ([Moomoo](https://www.fow.com/insights/moomoo-launches-api-skills-tool-to-support-agentic-trading), [Webull CH](https://investingintheweb.com/investment-apps/webull-switzerland)). |
| Lynx | nutzt die IBKR-Technik, kein Vorteil. |
| DEGIRO | keine offizielle API; inoffizielle Programme verletzen eventuell die Nutzungsbedingungen ([BrokerChooser](https://brokerchooser.com/broker-reviews/degiro-review/automated-trading-systems)). |
| Swissquote | API nur für Devisen und CFDs (FIX), für Aktien nur für Firmenkunden ([Swissquote](https://www.swissquote.com/private/trade/platforms/forex-cfds/fix-api)). |
| Lightyear | keine öffentliche API für Privatkunden. |

- **Gewinn und Risiko:** Kein eigener Gewinn, aber die **Voraussetzung**, dass der Autopilot im Echtgeld überhaupt selbst handeln darf. Saxo kostet pro US-Auftrag etwa USD 4 statt etwa USD 1 bei IBKR; bei 200 Aufträgen im Jahr sind das rund USD 600 mehr. Risiko: Fehler im Programm handeln sofort mit echtem Geld.
- **Automatisierung:** voll (nach Konto-Eröffnung und Schlüssel).
- **Bauplan für A&T:**
  - Neue Datei `js/broker-saxo.js` mit `saxoVerbinden()` (Anmeldung über OAuth, das übliche Verfahren „mit Saxo anmelden“, Schlüssel nur im Browser des Nutzers speichern), `saxoAuftrag(symbol, seite, anzahl, limit)` und `saxoBestand()`.
  - In `orderAufgeben()` (`js/depot.js`) einen Schalter `d.echtBroker` = „uebung“ | „ibkr-entwurf“ | „saxo“. Bei „saxo“ zuerst immer SIM (Übungs-Umgebung) 4 Wochen lang, erst dann LIVE.
  - Schutz: nur Limit-Aufträge, Tages-Obergrenze für Anzahl und Betrag, jeder Auftrag mit eigener Kennung (damit nichts doppelt ausgeführt wird), Not-Aus-Knopf.
  - **Vom Nutzer nötig:** Konto bei Saxo Schweiz ohne Margin, schriftliche Frage an Saxo, ob privater Handel per API erlaubt ist.

### 2. Neues Geld an Tagen mit grossen Dividenden-Zahlungen anlegen (nur Labor)

- **Was:** An Tagen, an denen viele grosse Firmen ihre Dividende **auszahlen** (nicht der Tag, an dem die Dividende abgezogen wird), steigt der Gesamtmarkt im Schnitt stärker, weil Fonds das ausgezahlte Geld sofort wieder anlegen müssen. A&T legt Geld, das ohnehin investiert werden soll (Kern-ETFs, Monats-Topf), bevorzugt an diesen Tagen oder kurz davor an. Das ist **kein** zusätzlicher Handel.
- **Warum halal:** normaler Kauf mit eigenem Geld, nur der Zeitpunkt ändert sich.
- **Belege:** Hartzmark & Solomon, „Market-Wide Predictable Price Pressure“, American Economic Review 2025 (Band 115, Heft 9): Marktrendite etwa 0,08 % an Tagen mit hohen Auszahlungen gegen 0,02 % an Tagen mit tiefen, in der stärksten Woche über 0,17 % pro Tag; gilt im Schnitt in 58 Ländern, ohne Rückgang innerhalb eines Monats, am stärksten im ersten Quartal ([AER](https://www.aeaweb.org/doi/10.1257/aer.20231725), [NBER w30688](https://nber.org/system/files/working_papers/w30688/w30688.pdf), [Chicago Booth Review](https://www.chicagobooth.edu/review/dividend-payouts-lead-stock-price-bumps)). Nach Kosten bleibt als eigene Strategie nur etwa 0,03 % pro Top-Tag (Diskussion von Vayanos). Darum nur als **Zeitpunkt-Wahl ohne Mehrkosten**.
- **Gewinn und Risiko:** sehr klein, grob 0,05 bis 0,1 % mehr auf das neu angelegte Geld. Risiko praktisch null, weil das Geld sonst an einem zufälligen Tag angelegt würde. Nicht anwenden, wenn der Kauf dadurch mehr als 5 Börsentage warten müsste.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/labor.js`: neue Funktion `zahltagDruck(tage = 10)`. Für die 50 grössten Firmen jeder Kern-Börse liefert Yahoo im Modul `calendarEvents` das Feld `dividendDate` (Auszahlungstag der nächsten Dividende). Betrag = letzte Dividende × Aktienzahl. Ergebnis: Liste der nächsten 10 Börsentage mit Summe in Dollar.
  - `planStarten()` und `fondsKaufen()` in `js/depot.js`: Wenn der heutige Tag nicht unter den obersten 30 % liegt, aber einer der nächsten 3 Börsentage, Kauf dorthin verschieben.
  - Im Labor mitschreiben: Rendite der Kern-ETFs an Top-Tagen gegen übrige Tage.

### 3. Übernahme-Angebote in bar: Ziel-Aktie kaufen und das Angebot annehmen (nur Labor, als Bargeld-Parkplatz)

- **Was:** Eine Firma kündigt an, alle Aktien einer anderen Firma **in bar** zu einem festen Preis zu kaufen. Die Ziel-Aktie handelt meist etwas unter diesem Preis, weil die Übernahme scheitern kann. A&T kauft die Ziel-Aktie und bekommt am Ende den Angebotspreis (englisch „Merger Arbitrage“, Fusions-Ausgleich). Ohne Leerverkauf, weil das Angebot in bar ist.
- **Warum halal:** Kauf einer Aktie mit eigenem Geld, Verkauf an den Übernehmer zum öffentlich bekannten Preis. Keine Täuschung, kein Zins. Die Ziel-Firma muss selbst auf der Halal-Liste stehen und darf nicht in `BOYKOTT` sein. Eine eigene Fatwa (Rechtsgutachten) zum Thema wurde nicht gefunden; den Gelehrten fragen.
- **Belege:**
  - Mitchell & Pulvino, Journal of Finance 2001: 4'750 Übernahmen 1963 bis 1998, etwa 4 % pro Jahr über dem risikolosen Ertrag nach Kosten; Verluste vor allem in Börsen-Crashs ([RePEc](https://ideas.repec.org/a/bla/jfinan/v56y2001i6p2135-2175.html)).
  - Der Abstand zum Angebotspreis ist seit 2002 um über 4 Prozentpunkte geschrumpft ([FAJ 2010](https://rpc.cfainstitute.org/en/research/financial-analysts-journal/2010/the-shrinking-merger-arbitrage-spread-reasons-and-implications)). Der Fusions-ETF MNA brachte über 10 Jahre nur etwa 2,8 % pro Jahr ([AAII](https://www.aaii.com/etfs/summary?ticker=MNA)).
  - Einfache Regeln: freundliche Übernahmen gelingen zu etwa 82 %, feindliche zu etwa 38 % ([Zusammenfassung](https://en.wikipedia.org/wiki/Risk_arbitrage)); Abstände von 5 bis 7,5 % brachten bei 835 Übernahmen 2000 bis 2020 etwa 4 % pro Fall ([Alpha Architect/Verdad](https://alphaarchitect.com/merger-spread/)); bis zu 1 von 5 Übernahmen scheitert ([NY Fed SR761](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr761.pdf)).
  - Schweiz: Ein Angebot muss in bar sein oder eine Bar-Wahl enthalten, es gilt die Bestpreis-Regel ([Chambers 2026](https://chambers.com/practice-guides/guides/corporate-ma-2026/switzerland/law-and-practice)). Beispiel aus diesen Tagen: Jungfraubahn Holding bietet CHF 1'800 pro Aktie der Schilthornbahn, Frist bis 9. Dezember 2026 mit Nachfrist von 6,5 Handelstagen, Verwaltungsrat empfiehlt Annahme ([Jungfraubahnen](https://www.jungfrau.ch/de-ch/unternehmen/medien/good-to-know/kaufangebot-fuer-aktien-der-schilthornbahn-ag/)). Ob die Schilthornbahn an der SIX kotiert ist, wurde nicht geprüft; das ist nur ein Beispiel für den Ablauf.
- **Gewinn und Risiko:** Ehrlich: etwa wie ein Bargeld-Ertrag plus eine kleine Prämie, also grob 3 bis 6 % pro Jahr auf das eingesetzte Geld, mit seltenen grossen Verlusten (bei geplatzter Übernahme fällt die Aktie oft 20 bis 40 %). Darum nur kleine Beträge pro Fall und nur als Alternative zum Sukuk-Parkplatz (Platz 4) für Bargeld, das ohnehin wartet.
- **Automatisierung:** teilweise. Erkennen und Rechnen voll; den Angebotspreis bestätigt der Nutzer einmal von Hand. Das Andienen (Annahme des Angebots) läuft bei IBKR und UBS **von Hand** (Standard ist „keine Aktion“, [IBKR](https://ibkb.interactivebrokers.com/node/1070)). Oft geht es auch ohne: Nach der Übernahme werden die Rest-Aktien meist zum selben Preis abgefunden.
- **Bauplan für A&T:**
  - `js/neuigkeiten.js`: Schlagzeilen mit „tender offer“, „to acquire … per share in cash“, „öffentliches Kaufangebot“, „Barangebot“ erkennen und als Kandidat melden.
  - `js/labor.js`: neue Funktion `uebernahmeRechner(symbol, angebot, abschlussDatum)`: Abstand = (Angebot − Kurs) ÷ Kurs; Jahres-Abstand = Abstand × 365 ÷ Tage bis Abschluss.
  - Kauf-Regeln: nur Bar-Angebot, freundlich, Verwaltungsrat empfiehlt, Abstand 3 bis 8 %, Jahres-Abstand mindestens 2 Prozentpunkte über dem Sukuk-ETF, Ziel auf Halal-Liste, höchstens 3 % des Depots pro Fall, höchstens 3 Fälle gleichzeitig. Kein Stop-Loss für diese Positionen (sie springen nur bei Nachrichten), aber sofort verkaufen, wenn das Angebot zurückgezogen wird.

### 4. Bremse: kurz vor einem Investorentag nicht kaufen (nur Labor)

- **Was:** Viele Firmen kündigen einen „Investor Day“ oder „Capital Markets Day“ (Tag, an dem die Firma Anlegern ihre Pläne vorstellt) Wochen vorher an. Davor steigt der Kurs oft, danach fällt er zurück, vor allem bei viel Rummel.
- **Warum halal:** nur eine Bremse.
- **Belege:** Arbeitspapier an der FoFI-Konferenz 2026, über 1'000 Anlässe 2011 bis 2022: positive Reaktion auf die Ankündigung, Anstieg davor, Umkehr danach ([FoFI 2026](https://wp.lancs.ac.uk/fofi2026/files/2026/03/FoFI-2026-079-Olga-Kolokolova.pdf)). Nur ein Arbeitspapier, noch nicht begutachtet.
- **Gewinn und Risiko:** vermeidet einzelne schlechte Käufe; Grösse unbekannt.
- **Automatisierung:** voll, wenn das Datum in den Nachrichten steht.
- **Bauplan für A&T:** `js/strategie.js`, `kaufCheckliste()`: Punkt „kein Investorentag in den nächsten 5 Börsentagen“. Datum aus den Schlagzeilen (`nachrichtenText()` in `js/labor.js`, Suchwörter „investor day“, „capital markets day“) in `d.ereignisse[symbol]` speichern. Bestehende Positionen am Vortag nicht verkaufen (wegen Umschlag und Steuer-Schutz), nur keine Neukäufe.

### 5. Eid-Bremse: Feiertage 2027 eintragen

- **Was:** Die Bremse aus der letzten Nacht braucht Daten. Gefunden:
  - **Tadawul (Saudi-Börse), vorläufiger offizieller Kalender:** Eid al-Fitr geschlossen 7. bis 11. März 2027 (letzter Handelstag 4. März, wieder offen 14. März); Eid al-Adha geschlossen 16. bis 20. Mai 2027 (letzter Handelstag 13. Mai, wieder offen 23. Mai); dazu Gründungstag 22. Februar und Nationalfeiertag 23. September ([Saudi Exchange](https://www.saudiexchange.sa/wps/portal/saudiexchange/about-saudi-exchange/exchange-media-centre/saudi-exchange-holiday-calendar?locale=en)). Eine Drittseite nennt andere Daten; der offizielle Kalender gilt.
  - **Indonesien (IDX):** nur eine Drittseite: Eid al-Fitr 10. bis 12. März 2027 ([CalendarLabs](https://www.calendarlabs.com/idx-market-holidays-2027/)).
  - **Bursa Malaysia und Borsa Istanbul:** 2027 noch nicht veröffentlicht. Bursa gibt Schliessungen 1 bis 3 Monate vorher bekannt.
- **Bauplan für A&T:** In `js/welt.js` eine Liste `BOERSEN_FEIERTAGE = { SR: [["2027-03-05","2027-03-13"], ["2027-05-14","2027-05-22"]], … }` (Tage ohne Handel inklusive Wochenende). `boerseOffenCode()` nutzt sie, und `kaufCheckliste()` sperrt Käufe 2 Börsentage vor einer Lücke von 3 oder mehr Tagen. Die übrigen Börsen trägt **der Nutzer** ein, sobald sie veröffentlicht sind.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Kleinstposten bei Rückkauf-Angeboten** (Odd-Lot Tender: Besitzer von weniger als 100 Aktien werden bevorzugt): Prämie oft nur etwa 1 %, also wenige Dollar pro Fall, selten, und das Andienen geht nur von Hand ([SEC](https://www.sec.gov/rules/1996/12/odd-lot-tender-offers-issuers), [IBKR](https://ibkb.interactivebrokers.com/node/1070)).
- **Zweite Handelslinie bei Schweizer Aktienrückkäufen:** 35 % Verrechnungssteuer auf den Teil über dem Nennwert, für Private unattraktiv ([ABB](https://www.abb.com/global/en/company/investors/equity-info/share-buybacks/2025)).
- **Vor-Feiertags-Effekt ausserhalb der USA:** in Europa und vor dem chinesischen Neujahr belegt, aber nur bis 2012; neuere Tests: etwa 1,5 % pro Jahr mit sehr hoher Schwankung, „Rauschen überwiegt“ ([Quantpedia](https://quantpedia.com/strategies/pre-holiday-effect), [CXO](https://www.cxoadvisory.com/calendar-effects/stock-returns-around-thanksgiving)).
- **Mitarbeiter-Bewertungen (Glassdoor):** Effekt in neueren Daten verschwunden ([Replikation](https://economics.appstate.edu/sites/default/files/zachary_mcgurk_-_paper.pdf)), und die Nutzungsbedingungen verbieten das Auslesen ([Glassdoor](https://glassdoor.com/about/terms.htm)).
- **Stellen-Inserate, App-Downloads, Web-Besuche:** nur mit Leerverkauf belegt, Daten kostenpflichtig (Sensor Tower, Similarweb, LinkUp); die Gratis-Ranglisten (Apple-Charts, Tranco) sind nicht belegt ([AEA 2025](https://www.aeaweb.org/conference/2025/program/paper/tsKtGb3z), [Haas](https://newsroom.haas.berkeley.edu/companies-website-traffic-proves-powerful-predictor-of-financial-performance-and-stock-returns/)).
- **Rückkauf-Ankündigungen in Japan:** etwa +4,7 Prozentpunkte im Schnitt ([Daiwa 2026](https://www.dir.co.jp/report/research/capital-mkt/securities/20260831_026024.pdf)), aber der Sprung passiert bei der Eröffnung am nächsten Morgen. Nur mit J-Quants TDnet in Echtzeit (¥11'000 im Monat) und Kauf vor der Eröffnung; bleibt zurückgestellt.
- **Zeichnung von Halal-Börsengängen in Malaysia und am Golf:** Malaysia im Schnitt etwa +36 % am ersten Tag (2024), aber nur für Malaysier ([MIH](https://mih.com.my/reference/FAQ)); Saudi: nur 7 von 37 Börsengängen 2025 lagen im August 2026 über dem Ausgabepreis ([Argaam](https://www.argaam.com/en/article/articledetail/id/1933864)). Aus der Schweiz praktisch nicht zugänglich.
- **Käufer-Aktie bei Übernahmen mit Aktientausch:** Daten nur 1994 bis 2000 ([AQR](https://www.aqr.com/Insights/Research/Journal-Article/Price-Pressure-Around-Mergers)).
- **ETF nach grossen Zuflüssen meiden:** Belege gemischt ([ETF Stream](https://www.etfstream.com/news/popular-etfs-suffer-economically-significant-performance-drag-research-finds)).
- **Tag nach dem Dividenden-Abzug:** nur alte Studien (1984, 1986).

### Konkurrenz und Belege zu Bots: was neu ist

1. **Zwei neue Auswertungen gegen Rückblick-Tests:**
   - Liu, arXiv 2604.18821 (April 2026): 1'726 verkaufte Strategien von 10 Anbietern, 2009 bis 2025. Der Rückblick-Test sagt **wenig** über den echten Handel; Strategien, die nach einer starken Phase starten, verlieren am meisten ([RePEc](https://ideas.repec.org/p/arx/papers/2604.18821.html)).
   - arXiv 2609.05663 (September 2026): 6 Monate KI-Agenten mit echtem Geld (3'505 Konten, Krypto): **kein Vorteil**, die Gruppe lag hinter dem Vergleichswert ([Hugging Face](https://huggingface.co/papers/2609.05663)). LiveTradeBench: allgemeine Fähigkeit eines KI-Modells und Handelserfolg hängen kaum zusammen (etwa 0,05) ([arXiv](https://arxiv.org/abs/2511.03628)).
   - **Für A&T:** In `testAuswertung()` (`js/autopilot.js`) eine Regel aus dem Labor erst übernehmen, wenn sie **nach** ihrem Start (vorwärts, englisch „out of sample“) mindestens 3 Monate besser war als SPUS. Keine Regel nach einer besonders guten Börsen-Phase einschalten, ohne diese Prüfung.
2. **eToro „Sharia-AIGrowth“ (Arabesque AI):** bis 40 US-Aktien, Prüfung nach AAOIFI (Normen-Stelle für islamische Finanzen), alle 3 Monate neu gewichtet, seit 1. Februar 2024 live, 2026 bis jetzt etwa +12 bis 14 % laut eToro, **nicht geprüft** ([eToro](https://www.etoro.com/smartportfolios/sharia-aigrowth/stats)). Als Vergleich in `testAuswertung()` neben SPUS sinnvoll, falls der Wert regelmässig abrufbar ist.
3. **Public:** KI-Agenten für alle Kunden seit August 2026, aber **ohne einstellbare Obergrenze** ([Stockbrokers.com](https://www.stockbrokers.com/guides/ai-agent-brokers)). **Für A&T:** die eigenen Tages-Obergrenzen (Anzahl, Betrag) sind ein Vorteil; in der Saxo-Anbindung zwingend.
4. **Robinhood Strategies:** seit Start 6,4 % nach Gebühren, 0,5 Prozentpunkte hinter dem S&P 500 (Stand 31. März 2026). **Islamicly** bietet digitales Gold und Silber (gegen die Regeln des Nutzers). **Zoya** arbeitet mit Quantl (KI-Handel, Emirate) zusammen; keine Zahlen. Nichts Neues für den Gewinn bei Wahed, Musaffa, Composer, QuantConnect, Trade Republic. **Alpaca:** EU-Zulassung für 29 Länder, Schweiz nicht dabei.
5. **Offene Fragen vom 10. Dezember:**
   - **MWIM (Invesco MSCI ACWI Islamic):** weiterhin kein Scharia-Gremium gefunden; Kosten 0,35 %, Fonds etwa EUR 125 Mio. ([justETF](https://www.justetf.com/en/etf-profile.html?isin=IE000LFC57H7)). Weiter nur Kandidat.
   - **iShares MSCI World Islamic (ISWD):** BlackRock meldet für **eine** Handelslinie dieses Fonds die Streichung am 15. Dezember 2026; welche Börse, ist nicht bestätigt ([BlackRock](https://www.blackrock.com/uk/professionals/products/251394)). Die SIX-Linie ISWD (USD) ist möglich betroffen. Im Echthandel vorher prüfen.
   - **SIX-Schlussauktion:** keine Zahl gefunden (six-group.com gesperrt).
   - **Stop-Weiten:** Lo & Remorov (2015, mit Kosten) bestätigen: enge Stops senken die Rendite deutlich, vor allem wegen der Handelskosten ([CXO](https://www.cxoadvisory.com/equity-premium/stop-losses-on-stock-positions-in-depth)). Das stützt Platz 2.

---

### Ausserhalb der Börse

**Zuerst:** Die Anmeldung als Trödelgewerbe (8. Dezember) gilt für alles hier. **Neu bei Ricardo seit 1. April 2026:** Nach jedem 5. Verkauf gibt es 6 Monate lang 10 % Rabatt auf die Verkaufsgebühr, zusammen höchstens 30 % ([Ricardo-Hilfe](https://help.ricardo.ch/hc/en-ch/articles/26398881565084-Discounts-on-the-selling-fee)). Grundgebühr weiter 8 bis 12 %, höchstens CHF 290. Wer regelmässig verkauft, spart also bis zu knapp ein Drittel der Gebühr.

#### 6. Miele-Waschmaschinen und -Tumbler, auch defekte zum Reparieren

- **Was:** Frei stehende Miele-Waschmaschinen und -Tumbler (besonders die Reihe W1) günstig oder gratis abholen, einfache Fehler beheben (oft die Laugenpumpe), reinigen, prüfen und mit ehrlicher Beschreibung und eigener kurzer Garantie verkaufen.
- **Warum halal:** echte Ware, eigene Arbeit, offene Angaben zu Zustand und Reparatur. Miele gehört zwei Familien; Ethical Consumer meldet keinen aktiven Boykott ([Ethical Consumer](https://www.ethicalconsumer.org/company-profile/miele-family-zinkann-family)). **Siemens und Bosch (BSH) meiden:** BDS ruft seit 2022 zum Boykott auf ([Ethical Consumer](https://ethicalconsumer.org/home-garden/shopping-guide/fridges-freezers)). V-Zug und Schulthess vorher mit Boycat prüfen.
- **Belege:**
  - Einkauf (**Angebote**): auf Tutti CHF 350 bis 850, z. B. Profiline PW 5065 CHF 450 ([Tutti](https://www.tutti.ch/it/vi/waschmaschine-miele-profiline-pw5065-ch/80577881)); auf Ricardo stand eine W1 bei CHF 6 mit einem Gebot ([Ricardo](https://www.ricardo.ch/de/s/machine/)).
  - Obergrenze (**Angebote** eines Händlers mit 12 Monaten Garantie): Fust verkauft eine gebrauchte Miele WWE 300-80 für CHF 1'150 und einen Tumbler TEC 500-75 für CHF 950 ([Fust](https://www.fust.ch/haushalt/waschmaschinen-tumbler/waschmaschine-einfamilienhaus/waschmaschine-frontlader/miele-occasion-wwe-300-80ch-/p/IP549255OCC)).
  - Reparatur: Die Laugenpumpe der W1 ist laut Miele-Anleitung in etwa 30 Minuten mit einem T20-Schraubenzieher getauscht ([Miele](https://media.miele.com/downloads/e-/ch/FS_10908780_CHD_CH-de-CH.pdf)); Ersatzteil etwa EUR 23.
  - Achtung: Einbau-Geräte haben in der Schweiz 55 cm Breite, in der EU 60 cm ([Galaxus](https://www.galaxus.ch/en/page/find-the-right-dishwasher-for-your-place-setting-6409)). Darum nur frei stehende Geräte.
- **Gewinn und Risiko:** grob **CHF 150 bis 500 pro Gerät** bei 3 bis 5 Stunden (eigene Schätzung, keine verkauften Schweizer Preise gefunden), also etwa CHF 40 bis 100 pro Stunde. Kapital CHF 0 bis 600 pro Gerät plus Transporter-Miete. Geld in 1 bis 4 Wochen. Risiken: etwa 85 kg schwer, Lagerplatz nötig, Lagerschaden oder Elektronik-Fehler fressen den Gewinn. Käufer sind vor allem Hauseigentümer, weil viele Mieter eine gemeinsame Waschküche haben. **Arbeiten am Stromnetz** (fester Anschluss) nur durch Fachleute; Steckergeräte selbst prüfen.
- **Automatisierung:** gespeicherte Suchen („Miele W1 defekt“, „Miele Waschmaschine gratis“, „Miele Tumbler“), Rechnung voll. Abholen, Reparieren, Verkaufen von Hand.
- **Bauplan für A&T:** In der geplanten Datei `js/occasion.js` Kategorie „Haushaltgerät“ mit `EINKAUF_LIMITEN` pro Modell (W1, WWE, TEC, Profiline), Händler-Occasionspreis (Fust) als Obergrenze minus 25 %, und eine Funktion `reparaturRechner(einkauf, teile, stunden, transport)`. Prüfliste: Typenschild und Baujahr, Fehlerspeicher, Laugenpumpe, Lager (Trommel von Hand drehen: kein Rumpeln), Dichtungen, Gerüche, Breite (frei stehend).

#### 7. Le Creuset (Gusseisen-Töpfe mit Emaille)

- **Was:** Gebrauchte Töpfe und Bräter aus Brockenhäusern, Flohmärkten und Gratis-Inseraten kaufen und auf Ricardo verkaufen. Klein, robust, gut zu versenden.
- **Warum halal:** echte Ware, Schäden offen beschreiben. Kein Boykott-Eintrag gefunden; vor dem Start mit Boycat prüfen.
- **Belege:** Auf Ricardo ging ein 24-cm-Bräter nach 14 Geboten für CHF 111 weg (**verkauft**); eine 30-cm-Cocotte steht für CHF 150 (**Angebot**) ([Ricardo](https://www.ricardo.ch/de/s/cocotte/)). Auf eBay **verkauft:** 24 cm für £55.99 und USD 114.95. Auf Catawiki erzielte ein Topf aus den 1970er-Jahren EUR 111 ([Catawiki](https://www.catawiki.com/de/l/99757237-le-creuset)). Neu kostet ein 26-cm-Bräter etwa CHF 265. Ricardo verschickt gebrauchte Artikel ab CHF 50 gratis als B-Post-Paket.
- **Gewinn und Risiko:** grob CHF 30 bis 80 pro Topf bei 30 bis 45 Minuten (Einkaufspreis CHF 10 bis 40 ist eine Schätzung ohne Beleg), also etwa CHF 40 bis 80 pro Stunde, aber nur wenige Stücke pro Woche. Kapital unter CHF 500. Geld in 1 bis 2 Wochen. Risiken: abgeplatzte Emaille, Risse, Fälschungen kaum.
- **Automatisierung:** gespeicherte Suchen mit Preisgrenze („Le Creuset“, „Cocotte“, „Bräter Gusseisen“), Vergleichspreise über die eBay Browse API (Schnittstelle für Angebotsdaten), Rest von Hand.
- **Bauplan für A&T:** `js/occasion.js`: Einträge in `EINKAUF_LIMITEN` pro Durchmesser (20, 24, 26, 28, 30 cm), Prüfliste (Emaille innen, Boden plan, Deckelknopf).

#### 8. Gratis-Sachen abholen und weiterverkaufen (nur Markenware)

- **Was:** Auf Tutti verschenken viele Leute Möbel und Geräte, weil die Entsorgung kostet. Nur Markenware annehmen (Miele, Le Creuset, Designmöbel) und weiterverkaufen. Passt zu Nummer 6 und 7.
- **Warum halal:** Ein Geschenk (Hiba) wird Eigentum des Beschenkten; Weiterverkauf ist erlaubt. Ehrlich bleiben: sich nicht als bedürftig ausgeben, auf Nachfrage sagen, dass man weiterverkauft.
- **Belege:** In Basel kostet die Sperrgut-Marke ab 2026 CHF 5 pro 10 kg ([bs.ch](https://www.bs.ch/medienmitteilungen/2025-die-preise-fuer-bebbi-saecke-sowie-fuer-gruen-und-sperrgut-werden-ab-2026-erhoeht)). Der Kanton nennt Tutti selbst als Ort zum Verschenken ([bs.ch](https://www.bs.ch/themen/umwelt-und-bauen/abfall-und-sauberkeit/abfall-abc/brauchbare-gegenstaende)). **Sachen „zum Mitnehmen“ auf der Strasse sind in Basel verboten** (wilde Deponie); nur direkt beim Schenkenden abholen ([bs.ch Sperrgut](https://www.bs.ch/themen/umwelt-und-bauen/abfall-und-sauberkeit/abfall-abc/sperrgut)). Eine Tutti-Regel gegen Weiterverkauf wurde nicht gefunden; die AGB selbst lesen.
- **Gewinn und Risiko:** Gewinnzahlen gibt es nur aus den USA, von Firmen, die Apps dazu verkaufen. Realistisch in der Schweiz grob CHF 20 bis 40 pro Stunde (eigene Schätzung). Kapital fast null, nur Transport. Risiko: viel Ausschuss, Unverkauftes kostet selbst Entsorgung.
- **Automatisierung:** gespeicherte Tutti-Suche „gratis“ plus Markennamen; Schnelligkeit entscheidet. Kein Auslesen der Seite (verboten).
- **Bauplan für A&T:** `js/occasion.js`: Liste `GRATIS_MARKEN` (nur Marken, die nicht in `BOYKOTT` stehen) und im `ausstiegsRechner` ein Feld „Entsorgungskosten, falls unverkauft“.

#### Kleine Ergänzungen

- **Anhänger vermieten (Ijara) und später verkaufen:** Private Anhänger kosten auf Ricardo etwa CHF 25 pro Tag mit CHF 50 bis 100 Kaution (**Angebote**, [Ricardo](https://www.ricardo.ch/fr/a/tages-miete-anhaenger-mit-blache-humbaur-1287851776/)); neu kostet ein 750-kg-Anhänger in Deutschland EUR 949 bis 1'861. Grobe Rechnung: 40 Miettage × CHF 25 = CHF 1'000 im Jahr auf etwa CHF 1'500 Kapital, minus Steuer (Basel-Stadt CHF 25 bis 86 im Jahr, Angaben widersprechen sich) und Abstellplatz. Versicherung bei Vermietung beim Versicherer klären. Bauplan: den geplanten `mietRechner()` in `js/occasion.js` um Abstellplatz und Steuer ergänzen.
- **Haushaltsräumungen mit Weiterverkauf:** Lohn für die Arbeit (Ujrah) plus brauchbare Ware; Wert der Ware offen gegen den Preis verrechnen. Keine Schweizer Preise gefunden, viel Handarbeit, Fahrzeug nötig. Eher für später.
- **Verkaufte Ricardo-Preise für Victorinox-Sondermodelle:** swisswaffen.com sammelt Ricardo-Inserate mit Endpreisen, z. B. Damast 2019 Endpreis CHF 449.95 ([swisswaffen](https://www.swisswaffen.com/markt/ricardo/victorinox-damast-limited-edition-2019/m8jcf5wrxvoz)). Nützlich als Preis-Quelle, Nutzungsbedingungen noch nicht geprüft. Das Messer-Handel-Urteil vom 2. bis 4. Dezember bleibt.
- **Korrektur zu den Macs (Nummer 8 vom 10. Dezember):** Revendo **verkauft** einen geprüften Mac mini M4 (16 GB, 256 GB) für CHF 514 und einen MacBook Air M2 (8 GB, 256 GB) für CHF 631 ([Revendo](https://revendo.ch/en/products/apple-mac-mini-m4-10-core-cpu-und-10-core-gpu-256-gb-ssd-16-gb-ram-gigabit-ethernet-late-2024)); Apple verkauft den MacBook Air M2 geprüft für CHF 629. Privat lässt sich kaum mehr verlangen. Der Abstand ist also kleiner als geschätzt; Macs nur noch bei klar tiefem Einkauf. Revendos **Ankaufspreis** war weiterhin nicht sichtbar.
- **Kamerastore:** kauft europaweit an, Versand nach Finnland und Rückversand bei Ablehnung gratis, Zahlung in 2 bis 3 Tagen ([Kamerastore](https://trade.kamerastore.com/en-eu)). Ob das für Schweizer Verkäufer mit Zoll gilt, steht nirgends; vor dem ersten Versand im Formular auf der Schweizer Seite prüfen.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Grafikkarten | Intel ist ein BDS-Ziel ([BDS](https://bdsmovement.net/Press-Release-BDS-Launches-Boycott-Intel-Global-Campaign)), gegen Nvidia wird eine Kampagne besprochen (USD 500 Mio. in Israel). Viel Betrug, Ricardo-Gebühr 12 %. |
| KitchenAid | Neu schon günstig (CHF 389), gebraucht **verkauft** EUR 225; Whirlpool hatte eine Partnerschaft mit SodaStream (BDS-Ziel). |
| Wohnmobil vermieten | MyCamper nimmt 23 % + MWST ([MyCamper](https://help.mycamper.com/en/articles/322421-how-much-is-the-service-fee-on-mycamper)), Kapital CHF 40'000 bis 80'000, der Boom ist vorbei ([pressetext](https://www.pressetext.com/news/camper-boom-ist-vorbei-ist-jetzt-der-richtige-zeitpunkt-zum-verkauf-.html)). |
| Elektromobile und Hilfsmittel | Für den gewerbsmässigen Verkauf gilt eventuell die Medizinprodukte-Verordnung; Pflichten unklar. |
| Bonsai | Wert steigt nur bei seltenen Bäumen, lebende Ware ([Bilanz](https://www.bilanz.ch/enjoy/bonsai-als-geldanlage-klein-aber-oho/h79t2pc)). |
| Ladenauflösungen | kein offener Markt für Private gefunden, sonst wie Konkursamt und eGant. |
| Flexa-Kinderbetten | sperrig, kleiner Abstand. |

### Für die nächste Nacht offen

- **Saxo:** Erlaubt Saxo Schweiz privaten Kunden den Handel per API ohne Margin? Welche Börsen (Tadawul, Bursa, Dubai) und Gebühren pro Börse? Gibt es ein Kassa-Konto ohne Zins?
- Trading 212: Konto für Schweizer offiziell bestätigt? Limit-Aufträge im Echtgeld?
- Prospekt MWIM (Scharia-Gremium); welche ISWD-Linie fällt am 15. Dezember weg?
- Yahoo `calendarEvents.dividendDate` für Nicht-US-Aktien zuverlässig?
- Börsen-Feiertage 2027 für Bursa Malaysia und Borsa Istanbul (sobald veröffentlicht); IDX offiziell bestätigen.
- Ausserhalb: verkaufte Ricardo-Preise für Miele W1 und Le Creuset; Ricardo-Gebühr für Haushaltgeräte; Boycat-Prüfung für V-Zug, Schulthess, Le Creuset, Rational, Fujifilm, Husqvarna; Tutti-AGB zu gewerblichen Anbietern; Nutzungsbedingungen von swisswaffen.com; Revendo-Ankaufspreise.
- Weiterhin offen: Netzwerk-Freigabe für finance.yahoo.com, sec.gov, six-group.com, interactivebrokers.co.uk, ricardo.ch, tutti.ch, bs.ch.

---

## Nacht vom 10. Dezember 2026 (neunte Suche)

Rund 155 Suchen in drei getrennten Durchgängen, danach war das Such-Budget der Nacht aufgebraucht:
- **Ausstieg und Ausführung an der Börse:** Journal of Financial Markets, International Review of Finance, Journal of Finance, JFQA, JFE, RFS, Management Science, Journal of Asset Management, AQR, Dimensional, IESE, NYSE, Nasdaq, BMLL.
- **Konkurrenz und offene Fragen:** IBKR (UK, Irland), NBER, Alpaca, Scalable Capital, Dukascopy, Swissquote, Yuh, PostFinance, Sarwa, Musaffa, Robinhood, Invesco, BlackRock, JPX, Daiwa, J-Quants, OpenDART, Eulerpool, roic.ai, Alpha Vantage, Revendo, Refurbed.
- **Nischen ausserhalb der Börse:** machineseeker, resale.biz, Tutti, Ricardo, eBay, FredMiranda, GearFocus, Kamerastore, Revendo, Digitec, Husqvarna, Sharely, Konkursamt Basel-Stadt.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk **keine Seite** zum Öffnen zu (unter anderem jpx.co.jp, cxoadvisory.com, interactivebrokers.com). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse. Vor dem Bauen sind sie im Original nachzuprüfen. Bei Ricardo, Tutti und eBay steht bei jedem Preis, ob es ein **Angebot** ist oder ein **verkauftes** Stück. Euro sind mit 0,94 in Franken umgerechnet.

**App-Code:** Diese Nacht wurde kein App-Code geändert. Die Baupläne beziehen sich auf den Stand von `claude/epic-hypatia-7apja5` (dort gibt es `js/strategie.js` mit `kaufCheckliste()`).

### Wichtigste Erkenntnis zuerst

**Die Verkaufs-Regeln von A&T sind wahrscheinlich zu eng und kosten Gewinn.** Bisher hat diese Suche nur Kauf-Regeln geprüft. Diese Nacht ging es um den **Ausstieg**. Heute rechnet `schutzWerte()` in `js/depot.js` so:
- Start-Stop: 1,5 × übliche Tagesspanne, mindestens 2 %, höchstens die Einstellung `a.stop` (im Code Standard 5 %, im README steht 3 %).
- Nachziehender Stop: 1,2 × Tagesspanne, mindestens 1,5 %.
- Beim Gewinnziel (mindestens 8 %) wird die Hälfte verkauft, danach zieht der Stop mit dem **halben** Abstand nach.
- `regelnPruefen()` prüft alle 2 Minuten mit dem Live-Kurs.

Drei grosse Studien mit US-Aktien über Jahrzehnte sagen übereinstimmend: **Stops enger als etwa 10 % verlieren nach Kosten mehr, als sie schützen.** Ein Stop mit 1,5 bis 2 % Abstand liegt mitten im normalen Rauschen eines Tages. Er verkauft oft, kurz bevor sich der Kurs erholt, und jeder Verkauf erhöht den Umschlag, der in der Schweiz Steuern auslösen kann (Platz 1). Das ist vermutlich der **grösste Hebel für mehr Gewinn**, den diese Suche bisher gefunden hat, weil er jeden einzelnen Handel betrifft.

**Zweite Erkenntnis:** Der Echthandel mit selbstständiger KI bei IBKR geht aus der Schweiz **nicht**. Schweizer Kunden gehören zu IBKR U.K., und dort ist „Autonomous Trading“ für neue Kunden gesperrt. Realistisch ist der Weg „KI macht Entwurf, Nutzer gibt frei“.

**Dritte Erkenntnis:** Eine grosse Auswertung von 162 bekannten Börsen-Effekten zeigt: Der Gewinn kommt fast nur von der **Leerverkaufs-Seite**, also vom Meiden schlechter Aktien. Für A&T (nur Kauf) heisst das: **Bremsen bringen mehr als neue Kauf-Signale.** Das bestätigt die Richtung der letzten Nächte.

---

### 1. Ausstieg neu einstellen: weitere Stops, nur auf Schlusskurs, Grösse nach Risiko

- **Was:**
  - Der Stop-Abstand wird deutlich weiter: Start-Stop etwa 3 × Tagesspanne, Höchstverlust pro Aktie 8 bis 12 % statt 3 bis 5 %. Der nachziehende Stop liegt bei etwa 2,5 bis 3 × Tagesspanne.
  - Damit der mögliche Verlust in Franken gleich bleibt, kauft A&T **weniger Stück**: Stückzahl = Risiko-Budget (zum Beispiel 0,5 bis 1 % des Depots) ÷ Stop-Abstand. Weiter Stop heisst kleinere Position.
  - Der Stop wird nur noch am **Schlusskurs** geprüft (einmal am Tag, in der Abendprüfung). Nur ein Not-Stop bei −15 % greift sofort während des Handels.
- **Warum halal:** Es ändert nur, wann A&T eigene Aktien verkauft. Kein Kredit, kein Hebel.
- **Belege:**
  - Kaminski & Lo (Journal of Financial Markets 2014): Laufen Kurse zufällig, senkt **jeder** einfache Stop die erwartete Rendite. Ein Stop hilft nur, wenn Kurse Schwung haben oder zwischen ruhigen und unruhigen Phasen wechseln ([MIT](https://dspace.mit.edu/handle/1721.1/114876)).
  - Lo & Remorov (Journal of Financial Markets 2017), US-Aktien 1964 bis 2014, mit Kosten von 0,2 %: **Enge Stops schneiden wegen der Kosten schlechter ab als Kaufen und Halten.** Weite Stops, nur alle 10 Tage geprüft, senken das Verlustrisiko etwas ([MIT](https://dspace.mit.edu/handle/1721.1/107017)).
  - Dai, Marshall, Nguyen & Visaltanachoti (International Review of Finance 2021), 25'997 US-Aktien von 1926 bis 2016, nachziehende Stops von 1 bis 20 %: **Nach Kosten verschwindet der Schutz bei Stops enger als 10 %.** Stops von 10 bis 20 % senken das Verlustrisiko auch nach Kosten noch deutlich, bei etwas weniger Rendite ([IDEAS](https://ideas.repec.org/a/bla/irvfin/v21y2021i4p1334-1352.html), [AAII](https://www.aaii.com/journal/article/10482-trailing-stop-losses-effective-at-curtailing-downside-risk)).
  - Clare, Seaton, Smith & Thomas (Journal of Asset Management 2013), S&P 500: Entscheide einmal am Monatsende schlagen häufiges Handeln ([City](https://openaccess.city.ac.uk/id/eprint/17842)).
  - Han, Zhou & Zhu („Taming Momentum Crashes“, 1926 bis 2013): Ein 10-%-Stop pro Aktie senkte den schlechtesten Monat einer Momentum-Strategie von −49,8 % auf −11,4 % (vor Kosten). Eine Nachrechnung von Alpha Architect fand mit 10 % etwa gleiche Rendite wie ohne Stop, mit 15 % weniger ([Alpha Architect](https://alphaarchitect.com/2016/08/taming-the-momentum-roller-coaster-fact-or-fiction/)). **Fazit:** Wenn Stop, dann eher um 10 %, nicht 2 bis 5 %.
  - Für Stops nach der Tagesspanne (ATR, Average True Range = durchschnittliche Tagesschwankung) gibt es **keine** begutachtete Studie, nur einen unbegutachteten Vorabdruck von 2026.
- **Gewinn und Risiko:** Keine genaue Zahl möglich, weil A&T eine eigene Mischung handelt. Grobe eigene Schätzung: weniger Fehl-Verkäufe und deutlich weniger Umschlag; bei 0,5 % Gebühr pro Seite spart jeder vermiedene Fehl-Verkauf mit Wiederkauf etwa 1 % plus die halbe Spanne. Risiko: Einzelne Verluste werden grösser (bis −10 % statt −3 %), darum die kleinere Position. Kurslücken über Nacht können auch weite Stops überspringen.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/depot.js`, `autoEinstellungen()`: neue Einstellungen `stopArt: "eng" | "weit"` und `risikoProTrade` (Standard 0,75 % des Depots).
  - `schutzWerte(symbol)`: bei `"weit"` `abstand = begrenzt(3 * v, 6, 12)`, `nachziehen = begrenzt(2.5 * v, 5, abstand)`.
  - `maxKaufWert(symbol, geld, gesamt)`: zusätzlich höchstens `gesamt * risikoProTrade / (abstand / 100)`.
  - `regelnPruefen()`: bei `"weit"` den normalen Stop nur in der Abendprüfung (`pilotPruefung("abend")` in `js/autopilot.js`) gegen den Schlusskurs prüfen; während des Handels nur der Not-Stop bei −15 %.
  - `js/labor.js`, `SETUP_GRUPPEN`: neue Gruppe „Stop-Art“ (eng / weit). Im Übungs-Depot 3 Monate abwechselnd pro Kauf vergeben (gerade/ungerade Kauf-Nummer), dann vergleichen: Gewinn nach Gebühren, Umschlag, grösster Rückgang.

### 2. Gewinne nicht halbieren: Teilverkauf bei +8 % abschalten oder testen

- **Was:** Heute verkauft A&T beim Gewinnziel die Hälfte und zieht den Stop für den Rest mit **halbem** Abstand nach. Bei einer Aktie mit 3 % Tagesspanne ist der Stop danach nur noch etwa 1,8 % entfernt. Neu: Teilverkauf als Einstellung (Standard aus), und der Abstand wird nach einem Teilverkauf nie halbiert.
- **Warum halal:** Nur der Zeitpunkt des eigenen Verkaufs ändert sich.
- **Belege:**
  - Odean (Journal of Finance 1998), 10'000 Konten: Die verkauften Gewinner liefen danach besser als die behaltenen Verlierer ([Berkeley](https://faculty.haas.berkeley.edu/odean/papers/disposition/disposition.html)). Die Grösse (im Original etwa 3,4 % im Folgejahr) war in den Suchergebnissen nicht bestätigt.
  - Frazzini (Journal of Finance 2006): Weil viele Anleger Gewinner zu früh verkaufen, reagieren solche Aktien zu langsam auf gute Nachrichten und steigen danach weiter ([IDEAS](https://ideas.repec.org/a/bla/jfinan/v61y2006i4p2017-2046.html)). Grinblatt & Han (JFE 2005) zeigen dasselbe ([NBER](https://nber.org/papers/w8734)).
  - Akepanidtaworn, Di Mascio, Imas & Schmidt (Journal of Finance 2023), 783 Profi-Portfolios von 2000 bis 2016: Die Profis kaufen gut, **verkaufen aber schlecht**. Zufälliges Verkaufen wäre besser gewesen ([NBER](https://nber.org/papers/w29076)).
  - **Gegenbeleg (nur Praxis-Test, keine Studie):** Bei ETF-Momentum brachte ein Ziel bei +10 % 9,6 % statt 8,4 % pro Jahr ([StockCharts](https://stockcharts.com/articles/arthurhill/2023/05/do-profit-targets-add-value-to-746.html)). Ein anderer Test zur Trendfolge fand, dass jeder Teilverkauf die Rendite senkte ([Enlightened Stock Trading](https://enlightenedstocktrading.com/trend-following-profit-targets-do-they-work)).
- **Gewinn und Risiko:** A&T kauft vor allem auf Stärke. Gerade dort kostet ein früher Verkauf des Gewinners am meisten. Unsicher; im Labor messen. Weniger Teilverkäufe heisst auch weniger Umschlag.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/depot.js`, `autoEinstellungen()`: `teilverkauf: false` als neuer Standard.
  - `regelnPruefen()`: den Block „Gewinnziel erreicht“ nur ausführen, wenn `a.teilverkauf`.
  - `stopBerechnen()`: die Zeile `abstandNach = p.teilVerkauft ? w.nachziehen / 2 : w.nachziehen` ersetzen durch `abstandNach = w.nachziehen`.
  - `js/labor.js`: Gruppe „Ausstieg“ („Teilverkauf“ / „nur nachziehender Stop“), zusammen mit Punkt 1 auswerten.

### 3. Kaufen in der Schlussauktion (nur mit Limit)

- **Was:** Viele Börsen beenden den Tag mit einer **Schlussauktion** (alle Aufträge werden zu einem Preis zusammengeführt). Kern-ETFs und wenig gehandelte Aktien in Europa und Asien kauft A&T dort mit einem Limit („Limit-on-Close“, Auftrag nur für die Schlussauktion mit Höchstpreis) statt im laufenden Handel. Kein Widerspruch zur Regel „nicht in der letzten Stunde kaufen“: Die Auktion ist ein eigener Preis nach dem laufenden Handel.
- **Warum halal:** Normaler Kauf, nur eine andere Auftragsart.
- **Belege:**
  - Anteil der Schlussauktion am Tagesvolumen: USA etwa 9 bis 15 %, Nasdaq 18 %, entwickeltes Europa etwa **35 %** ([SSGA](https://www.ssga.com/us/en/institutional/insights/how-passive-investing-reshaping-microstructure), [BMLL](https://www.bmlltech.com/news/market-insight/into-the-close-unpacking-u-s-closing-auction-dynamics-and-the-impact-of-the-russell-reconstitution)).
  - Kleine Aufträge zahlen in der Auktion weniger als die Spanne im laufenden Handel (ältere Studie zu Xetra, [Uni Frankfurt](https://publikationen.ub.uni-frankfurt.de/opus4/files/55349/wp23.pdf)). Auktionen verbessern die Marktqualität vor allem bei kleinen Firmen ([CFR Köln](https://cfr-cologne.de/download/workingpaper/cfr-16-05.pdf)).
  - **Vorsicht:** Bogousslavsky & Muravyev (Journal of Financial Economics 2022): Wenn viel Kaufdruck in der Auktion ist, kehrt der Preis über Nacht um ([IDEAS](https://ideas.repec.org/a/eee/jfinec/v143y2022i3p1120-1139.html)). Darum **immer mit Limit** und nie an Tagen grosser Index-Umstellungen (Russell im Juni, MSCI und STOXX an ihren Stichtagen).
  - Für die SIX wurden keine eigenen Zahlen gefunden.
- **Gewinn und Risiko:** Ersparnis etwa die halbe Spanne pro Kauf, bei wenig gehandelten Aktien 0,1 bis 0,5 %, bei grossen US-ETFs fast nichts. Risiko: Der Auftrag wird bei zu tiefem Limit nicht ausgeführt.
- **Automatisierung:** voll, im Echthandel nur mit einem Broker, der diese Auftragsart anbietet (IBKR ja; Yuh und PostFinance nicht geprüft).
- **Bauplan für A&T:**
  - `js/depot.js`, `orderAufgeben(symbol, seite, anzahl, quelle, begruendung)`: neuer Parameter `ausfuehrung: "laufend" | "auktion"`. Im Übungs-Depot wird ein Auktions-Kauf zum Schlusskurs aus `/abo/verlauf` gebucht, wenn der Schlusskurs ≤ Limit (letzter Kurs + 0,2 %).
  - `js/welt.js`: pro Börse in `BOERSEN_ZEIT` ein Feld `schlussauktion: true/false`.
  - `js/labor.js`: Gruppe „Ausführung“ (Auktion / laufend), um die Ersparnis zu messen.

### 4. Kleine Kauf-Bremsen mit Beleg

Alle vier sind billig zu bauen und kosten keinen Umschlag. Wegen der Erkenntnis „Bremsen bringen mehr als Kauf-Signale“ (Muravyev, Pearson & Pollet, Journal of Finance 2025: 162 Effekte bringen als Kauf und Leerverkauf zusammen im Schnitt nur 0,14 % pro Monat, der Ertrag kommt von der Leerverkaufs-Seite, [AEA](https://www.aeaweb.org/conference/2025/program/paper/TihddefB)).

| Bremse | Beleg | Urteil |
| --- | --- | --- |
| **Vor langen Börsen-Schliessungen nicht kaufen** (Eid al-Fitr, Eid al-Adha, Neujahr in Asien): 2 Börsentage vor einer Schliessung von 3 oder mehr Tagen keine neuen Positionen an dieser Börse | Während die Börse zu ist, kann kein Stop greifen. Als **Kauf-Signal** ist Eid schwach: nur Eid al-Fitr positiv, Eid al-Adha ohne Effekt ([Ali, Akhter & Ashraf 2017](https://ideas.repec.org/a/taf/oaefxx/v5y2017i1p1311096.html)); Türkei und Indonesien ohne Effekt ([Marmara](https://openaccess.marmara.edu.tr/entities/publication/6764b8c2-976e-4bca-89a4-6823a7212b6e)) | übernehmen (Risiko-Bremse) |
| **Nach einer Kapitalerhöhung 5 Börsentage nicht kaufen** | Kurs fällt bei der Ankündigung im Schnitt um 0,98 % (199 Studien, [Veld et al. 2020](https://ideas.repec.org/a/bla/irvfin/v20y2020i1p77-131.html)), in Hongkong bei Bezugsrechten um 12,1 %. In den USA kommen 75 % über Nacht, der Rutsch ist also vorbei, bevor A&T reagiert; nicht über Nacht platzierte Ausgaben holen den Rückgang von 2,5 % in 7 Tagen auf ([Gustafson, JFQA 2018](https://ideas.repec.org/a/cup/jfinqa/v53y2018i02p837-866_00.html)) | nur Labor |
| **Am letzten Handelstag eines Quartals nicht kaufen** (besonders kleine Firmen) | Fonds treiben am Quartalsende die Kurse ihrer Bestände hoch, am Folgetag dreht es (Carhart et al., Journal of Finance 2002). In Grossbritannien 2024 noch deutlich, am Jahresende am stärksten ([Springer](https://link.springer.com/content/pdf/10.1057/s41260-024-00351-6.pdf)) | nur Labor |
| **Nicht kaufen, nur weil die Branche nach den Zahlen eines Konkurrenten stieg**, solange die eigenen Zahlen noch fehlen | Anleger überschätzen, was die Zahlen früher Firmen für späte Firmen bedeuten; es korrigiert sich bei deren eigenen Zahlen ([Thomas & Zhang, JAR 2008](https://ideas.repec.org/a/bla/joares/v46y2008i4p909-940.html)) | nur Labor |

- **Bauplan für A&T:**
  - `js/welt.js`: neue Tabelle `BOERSEN_FEIERTAGE = { SR: [...], KL: [...], JK: [...], IS: [...] }` mit den Schliesstagen 2027 (von Hand aus den Börsen-Kalendern, einmal im Jahr). Neue Funktion `langeSchliessungBald(endung, tage)`.
  - `js/strategie.js`, `kaufCheckliste()`: Punkt „keine lange Schliessung in 2 Tagen“.
  - Kapitalerhöhungen USA: KI-Gehirn holt einmal täglich die SEC-Formulare 424B2, 424B5 und S-3 (EDGAR, gratis, mit neutralem Absender ohne persönliche Daten). Für Japan ginge J-Quants mit TDnet (¥11'000 im Monat, siehe unten), für Korea OpenDART (gratis). Daraus `kapitalerhoehungVor(symbol)` in Tagen; im Labor als Gruppe „Kapitalerhöhung in den letzten 5 Tagen ja / nein“.
  - Quartalsende und Branchen-Ansteckung: je eine Gruppe in `SETUP_GRUPPEN`.

### 5. In Angst-Phasen den Kern halten, später nachkaufen (nur Labor)

- **Was:** (a) Solange der Angst-Index `^VIX` (misst die erwartete Schwankung der US-Börse; wird nur gelesen, nicht gehandelt) über 30 liegt, verkauft A&T keine Kern-ETFs und hält den Monatsplan nicht an. (b) Nur im Labor: Liegt `^VIX` über 30 **und** SPUS mindestens 10 % unter dem Jahreshoch, legt A&T ein Drittel des Bargeld-Sockels in Kern-ETFs.
- **Warum halal:** Kauf eigener Halal-ETFs mit eigenem Geld. Der VIX ist nur ein Messwert.
- **Belege:**
  - Nach einem Rückgang von 10 % lag der S&P 500 ein Jahr später im Median 15 % höher (33 Fälle seit 1950, Goldman Sachs, [Yahoo](https://news.yahoo.com/what-history-says-about-sp-500-s-performance-after-it-craters-181246154.html)); folgte eine Rezession, etwa ±0 ([BNY](https://www.bny.com/investments/master-copy/en/news-and-insights/chart-of-the-week/markets-after-10-percent-corrections.html)). Dimensional: im Schnitt +12,5 % ein Jahr nach −10 % ([Dimensional](https://www.dimensional.com/us-en/insights/stock-gains-can-add-up-after-big-declines)).
  - **Gegenbelege:** AQR „Hold the Dip“ (2025, 196 Varianten von 1965 bis 2025): Auf Rückgänge **warten** und dann kaufen schlägt Kaufen und Halten **nicht** ([AQR](https://www.aqr.com/insights/research/alternative-thinking/hold-the-dip)). Estrada (IESE 2026, 1871 bis 2025): ähnlich ([IESE](https://blog.iese.edu/jestrada/files/2026/06/BTD-USA.pdf)). Bei VIX über 30 verkaufen und später zurückkaufen war schlechter als Halten ([UT Austin](https://news.mccombs.utexas.edu/research/the-bold-place-bets-on-the-vix/)).
- **Gewinn und Risiko:** Teil (a) schützt vor dem teuersten Fehler (in der Panik verkaufen). Teil (b) bringt nur etwas, wenn das Geld ohnehin bar liegt; Bargeld absichtlich zurückhalten, um auf einen Rückgang zu warten, lohnt sich laut AQR nicht.
- **Automatisierung:** voll, `^VIX` und SPUS kommen von Yahoo.
- **Bauplan für A&T:** `js/depot.js`, `orderRegeln()`: Verkauf einer Kern-Position ablehnen, solange `^VIX` > 30 (Text: „Angst-Phase: Kern wird gehalten“). `js/autopilot.js`, `pilotPruefung()`: Teil (b) als Vorschlag im Labor mitschreiben, nicht ausführen.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Zwangsverkäufe von Fonds kaufen** (Coval & Stafford 2007): Die übliche Messung ist mechanisch verzerrt ([Wardlaw, JF 2020](https://ideas.repec.org/a/bla/jfinan/v75y2020i6p3221-3243.html)), Fonds-Bestände kommen 45 bis 60 Tage zu spät, und Flüsse pro Aktie lassen sich mit Yahoo nicht rechnen.
- **Google-Suchinteresse als eigenes Signal:** nach Kosten nicht profitabel ([Bijl et al. 2016](https://econpapers.repec.org/RePEc:eee:finana:v:45:y:2016:i:c:p:150-156)). 69 % der Suchen nach einem Kürzel haben nichts mit Geldanlage zu tun ([deHaan et al., Management Science 2025](https://ideas.repec.org/a/inm/ormnsc/v71y2025i7p6275-6297.html)). Falls die Rummel-Bremse (6. Dezember) Suchdaten nutzt: „Kürzel + stock“ statt nur das Kürzel.
- **Eid als Kauf-Signal:** siehe Punkt 4, nur als Risiko-Bremse.
- **Tage mit US-Wirtschaftsdaten:** schon am 9. Dezember verworfen; die Fortsetzung bis 2023 ändert daran nichts.

### Konkurrenz und offene Fragen: was neu ist

1. **IBKR „Autonomous Trading“ für die Schweiz: nein.** Schweizer Kunden laufen über Interactive Brokers (U.K.). Auf der UK-Seite steht: „AI autonomous trading is not currently open to new sign-ups from Interactive Brokers (U.K.) Limited clients“. Berechtigt sind nur IB LLC, Australien, Irland und Singapur ([IBKR UK](https://www.interactivebrokers.co.uk/en/trading/ai-integrations.php), [IBKR IE](https://www.interactivebrokers.ie/en/trading/ai-hub.php)).
   - Was geht: Der Claude-Connector, bei dem die KI **Entwürfe** macht und der Nutzer jeden Auftrag mit „Review & Submit“ freigibt ([Finance Magnates](https://www.financemagnates.com/forex/brokers/interactive-brokers-opens-accounts-to-claude-letting-ai-draft-trades-for-client-sign-off/)). Ob das für IB UK gilt, ist nicht ausdrücklich bestätigt.
   - **Für A&T übernehmen:** In `js/autopilot.js` für Echtgeld den Modus „Entwurf + Freigabe“ als Standard planen: Die Abendprüfung erzeugt eine Auftragsliste für den nächsten Tag, der Nutzer bestätigt sie morgens. Das passt gut zu Punkt 1 (Stops nur auf Schlusskurs) und zum Steuer-Schutz.
2. **Unabhängiger Beleg zu KI-Fonds:** Chen, Sialm & Xu (NBER Working Paper 35273, 2026): KI-Hedgefonds lagen bis 2017 etwa 0,5 % pro Monat vorn, danach ist der Vorsprung statistisch null ([NBER Digest](https://www.nber.org/digest/202609/artificial-intelligence-and-hedge-fund-investing)). **Für A&T:** In `testAuswertung()` (`js/autopilot.js`) immer gegen SPUS vergleichen (schon so) und Labor-Regeln nach 6 bis 12 Monaten neu prüfen, weil Vorteile zerfallen.
3. **Neuer Halal-ETF an der SIX in Franken:** Invesco MSCI ACWI Islamic M-Series UCITS ETF, ISIN IE000LFC57H7, Kosten **0,35 %**, aufgelegt am 10. Februar 2026, etwa EUR 125 Mio., **mit Schwellenländern**. An der SIX in CHF unter **MWIM** ([justETF](https://www.justetf.com/en/etf-profile.html?isin=IE000LFC57H7), [Invesco CH](https://www.invesco.com/ch/en/financial-products/etfs/invesco-msci-acwi-islamic-m-series-ucits-etf-acc.html)). **Ein Scharia-Gremium ist nicht gefunden.** Invesco IGDA (0,40 %) handelt auch an der SIX in Dollar.
   - **Für A&T:** In `HALAL_ETF_UNIVERSUM` (`js/labor.js`) als Kandidat `MWIM.SW` (Yahoo-Kürzel ungeprüft) vormerken, erst nach Prüfung des Prospekts aufnehmen. Für einen Kern in Franken spart er Geldwechsel.
   - BlackRock nimmt am **15. Dezember 2026** 49 ETF-Linien von der SIX, 14 wechseln an BX Swiss ([ETF Stream](https://www.etfstream.com/news/blackrock-to-drop-etfs-from-six-and-relist-on-retail-focused-swiss-exchange)). Ob iShares-Islamic-ETFs (ISWD) betroffen sind, ist offen. Die App nutzt ISWD heute nicht; im Echthandel vorher prüfen.
4. **TOPIX-Reform (Nachtrag zum 9. Dezember):** Das Gewicht von 683 Firmen wird in **8 Vierteljahres-Schritten zu je 12,5 %** gesenkt; die JPX-Tabelle nennt Oktober 2026 bis Oktober 2028, also lief der erste Schritt vermutlich schon ([JPX](https://www.jpx.co.jp/english/news/6030/vk0khi000002iub1-att/appendix_e.pdf)). Etwa ¥166 Billionen passives Geld folgen dem TOPIX ([Daiwa](https://www.dir.co.jp/report/research/capital-mkt/asset/20261127_026219.pdf)). Im Oktober 2027 wird neu bewertet. Die vollständige Liste war nicht abrufbar. **Für A&T:** Liste `TOPIX_ABBAU` in `js/welt.js` (CSV von JPX, vom Nutzer eingespielt); keine Neukäufe dieser Aktien in den Tagen vor den Stichtagen (letzter Handelstag im Januar, April, Juli, Oktober).
5. **Kleine Antworten auf offene Fragen:**
   - **SPSK kostet 0,50 %** (Yahoo, ETFdb und AAII übereinstimmend, [ETFdb](https://etfdb.com/etf/SPSK/)).
   - **Tadawul:** IBKR-eigene Gebühr weiterhin nicht gefunden; Gesamtkosten laut Drittquelle 0,12 bis 0,18 % pro Auftrag. In `gebuehrSatz()` für `.SR` vorsichtig 0,15 % pro Seite ansetzen.
   - **roic.ai:** Schlüssel sind persönlich; zusammengefasste Daten dürfen ohne schriftliche Erlaubnis nicht in ein Produkt ([roic.ai ToS](https://www.roic.ai/tos)). Für den Besitzer-Modus mit eigenem Schlüssel in Ordnung, nicht für Kunden. **Alpha Vantage:** gratis 25 Abrufe pro Tag (offizielles FAQ).
   - **Refurbed** kauft in der Schweiz weiterhin nicht nachweisbar an. Feste Untergrenze bleibt **Revendo**.
   - **J-Quants TDnet** (alle Firmenmeldungen aus Japan am selben Tag): **¥11'000 im Monat**, nur zusätzlich zu einem bezahlten Plan ([J-Quants](https://jpx-jquants.com/en/spec/data-spec)). Für A&T erst lohnend, wenn Japan im Labor Gewinn zeigt.
6. **Weitere Neuigkeiten:**
   - **Alpaca** handelt seit 2. Dezember 2026 London-Aktien und UCITS-ETFs für Partner-Apps, dazu Hongkong, Xetra, Amsterdam; in den Unterlagen steht auch die Saudi-Börse ([Alpaca](https://alpaca.markets/blog/alpaca-launches-uk-stocks-and-ucits-etfs/)). Direktkonten für Schweizer sind nicht bestätigt.
   - **PostFinance ab 2027:** neu eine Depotgebühr (Preisblatt: CHF 18 pro Quartal bis CHF 100'000; eine andere Fassung nennt 36), bis 30 Jahre gratis und Courtagen halbiert ([PostFinance](https://www.postfinance.ch/content/dam/pfch/doc/480_499/482_22_2027_de.pdf)).
   - **Nicht nutzbar oder nicht halal:** Scalable Capital (MCP-Handel, aber nicht in der Schweiz), Dukascopy (MCP-Handel nur mit CFDs, also Hebel), Sarwa (plant Margin und Optionen), Pionex (Aktien-Token). Ein „Claude-Portfolio“ auf einer US-Kopier-App mit angeblich +31 % ist **ungeprüfte Eigenwerbung**.
   - **Nichts Neues für den Gewinn:** Wahed, Zoya, Islamicly, Musaffa (nur Fertig-Portfolios ohne Renditen), Swissquote, Yuh, Neon, Selma, True Wealth, Trade Republic, 3Commas, Danelfin (nur eigene Rückblicke).

---

### Ausserhalb der Börse

**Zuerst:** Die Anmeldung als Trödelgewerbe (8. Dezember) gilt für alles hier.

#### 6. Gastro-Kombidämpfer (Rational) aus Restaurant-Schliessungen

- **Was:** Junge, gebrauchte Kombidämpfer von Rational (iCombi Pro, SelfCookingCenter) bei Konkursen in der Schweiz oder bei Händlern in Deutschland kaufen, prüfen lassen und an Restaurants verkaufen. Ein Gerät, viel Wert.
- **Warum halal:** Echte Ware, ehrliche Angaben zu Zustand und Betriebsstunden. Rational AG (Landsberg, Deutschland): kein Boykott-Bezug gefunden; vor dem Start mit Boycat prüfen.
- **Belege:**
  - **Angebote** Deutschland (netto): iCombi Pro 6-1/1 von 2025 mit 55 Betriebsstunden €5'874 ([machineseeker](https://www.machineseeker.ie/rational-icombi+pro+6-1%2F1/i-21689088)), SCC 61 €2'520 ([resale.biz](https://www.resale.biz/en/rational-scc-61-combi-steamers/No-168194281)).
  - **Verkauft** in der EU: iCombi Pro 6-1/1E von 2020 €5'000, SCC WE 61E von 2019 €4'874, iCombi Pro 10-1/1E von 2021 €11'299 ([resale.uk](https://www.resale.uk/en/rational-icombi-pro-6-11-elektro-combi-steamers/No-167601758)). Auf eBay **verkauft:** SCC 61 €4'507.
  - **Angebote** Schweiz: iCombi Pro von 2025 CHF 7'900 auf Tutti ([Tutti](https://www.tutti.ch/de/vi/rational-icombi-pro-kombidaempfer-2025/81119904)); auf Ricardo blieb ein CPC 101 für CHF 3'090 **unverkauft**.
  - Einkauf: 872 Gastro-Konkurse, Platz 2 nach dem Bau ([Blick](https://www.blick.ch/wirtschaft/immer-mehr-firmenkonkurse-jetzt-rollt-eine-pleitewelle-ueber-die-schweiz-id21285124.html)); Online-Versteigerungen des Konkursamts Basel-Stadt über eGant, ohne Gewähr, Abholung in 10 Arbeitstagen ([bs.ch](https://www.bs.ch/gerichte-judikative/betreibungs-und-konkursamt/versteigerung-und-verkauf)).
- **Gewinn und Risiko:** Beispiel Import: 5'874 × 1,081 (Einfuhr-Mehrwertsteuer) × 0,94 ≈ CHF 5'970, plus etwa CHF 300 Transport; Verkauf zu CHF 7'000 bis 7'900 ergibt **brutto CHF 700 bis 1'600 pro Gerät** (Schweizer Preise sind nur Angebote). 10 bis 20 Stunden pro Gerät, also grob **CHF 40 bis 100 pro Stunde**. Kapital CHF 2'000 bis 8'000. Geld in 2 bis 8 Wochen. Risiken: wenige Käufer (nur Firmen), Kalk und versteckte Schäden, Anschluss an 400 Volt und Wasser durch Fachleute, Gewicht um 100 kg.
- **Automatisierung:** Gespeicherte Suchen auf Tutti und Ricardo („Rational“, „Kombidämpfer“), eGant beobachten, Rechnung voll. Prüfen, Transport und Verkauf von Hand.
- **Bauplan für A&T:** In der geplanten Datei `js/occasion.js` eine Funktion `importRechner(preisEUR, kurs, transport, mwst = 0.081)` und Einträge in `EINKAUF_LIMITEN` pro Modell und Betriebsstunden, mit **verkauften** EU-Preisen als Obergrenze. Prüfliste: Betriebsstunden, Kalk, Pumpe, Fehlerspeicher, Typenschild.

#### 7. Fujifilm X100V (Kamera mit fest eingebautem Objektiv)

- **Was:** Gebrauchte X100V in der Schweiz unter dem Händlerpreis kaufen und weiterverkaufen. Bei der neueren X100VI gibt es kaum Abstand.
- **Warum halal:** Kaufen, besitzen, ehrlich beschreiben. Ethical Consumer meldet keinen aktiven Boykott von Fujifilm ([Ethical Consumer](https://www.ethicalconsumer.org/company-profile/fujifilm-holdings-corporation)); eine angebliche Landkarte ohne Israel war gefälscht ([Snopes](https://www.snopes.com/fact-check/fuji/)).
- **Belege:** Fujifilm hob am 1. September 2026 in Europa die Preise an (X100VI €1'799 → €1'999, [Photo Rumors](https://photorumors.com/2026/07/26/fuji-price-increase/)). X100V in den USA 2026 **verkauft** für $1'100 bis $1'400 ([FredMiranda](https://www.fredmiranda.com/forum/topic/1951869)). Schweiz: **Angebote** auf Tutti CHF 999 bis 1'300; der Schweizer Händler Kamerastore verkauft X100V für CHF 1'435 ([Kamerastore](https://kamerastore.com/en-ch/products/fujifilm-x100v-t154450)) und kauft online an (zahlt in 2 bis 3 Tagen; ob aus der Schweiz mit Gratis-Porto, ist offen).
- **Gewinn und Risiko:** X100V für höchstens CHF 950 kaufen, für CHF 1'150 bis 1'250 verkaufen: nach Gebühren und Versand **etwa CHF 100 bis 200**, also grob CHF 40 bis 80 pro Stunde. Kapital CHF 1'000 bis 3'000, Geld in 1 bis 3 Wochen. Risiken: Betrugs-Inserate mit KI-Fotos, Staub im Objektiv, sinkender Aufpreis, wenn Fujifilm mehr liefert.
- **Automatisierung:** gespeicherte Suchen, eBay Browse API für Vergleichspreise, Prüfen und Versand von Hand.
- **Bauplan für A&T:** `js/occasion.js`: Einträge in `EINKAUF_LIMITEN` für X100V (und X100VI nur bei Preis unter CHF 1'250). Ankaufsangebot von Kamerastore als Untergrenze im `ausstiegsRechner`. Prüfliste: Seriennummer, Auslösungen (EXIF), Sucher, Blende, Kaufbeleg.

#### 8. Macs mit dem Revendo-Ankaufspreis als Untergrenze

- **Was:** Wie bei den Handys (2. Dezember), aber für MacBook Air, MacBook Pro und Mac mini. Nur kaufen, wenn der Preis klar unter dem Sofort-Angebot von Revendo liegt; dann privat verkaufen, sonst an Revendo.
- **Warum halal (mit Vorbehalt):** Kaufen, besitzen, ehrlich beschreiben. Apple steht nicht auf der BDS-Liste und nicht in `BOYKOTT`; es gibt aber Aktivisten-Kampagnen gegen Apple ([openletter](https://openletter.earth/apple-must-end-direct-complicity-in-apartheid-and-genocide-a1c37c20)). Der Nutzer entscheidet selbst. Gebrauchtkauf bringt Apple kein Geld.
- **Belege:** Speicherpreise stiegen im ersten Quartal 2026 um etwa 90 % ([TNW](https://thenextweb.com/news/apple-mac-price-dram-ai-shortage)). Apple erhöhte am 26. Juni 2026 die Preise auch in der Schweiz ([itreseller](https://www.itreseller.ch/Artikel/105723/Apple_erhoeht_Preise_fuer_Macs_und_iPads.html)). Der Mac mini war im April ausverkauft, Gebrauchte gingen über dem Ladenpreis weg ([TechCrunch](https://techcrunch.com/2026/04/24/mac-mini-price-expensive-ebay-shortage-ai-memory/)). Revendo nennt sofort einen festen Ankaufspreis und zahlt in 2 bis 5 Tagen ([Revendo](https://revendo.ch/en/pages/sell-macbook)); ein konkreter Ankaufspreis war nicht sichtbar.
- **Gewinn und Risiko:** grob CHF 50 bis 200 pro Mac, CHF 30 bis 80 pro Stunde. Kapital CHF 500 bis 3'000, Geld in 1 bis 2 Wochen. Risiken: Aktivierungssperre oder Firmen-Verwaltung (MDM), Diebesgut (Hehlerei, Art. 160 StGB), Preisfall, wenn die Speicher-Knappheit endet (laut Micron frühestens 2027).
- **Automatisierung:** gespeicherte Suchen; den Revendo-Preis trägt der Nutzer von Hand ein (kein Auslesen der Seite).
- **Bauplan für A&T:** `js/occasion.js`: Kategorie „Mac“ im geplanten `ankaufRechner(modell, speicher, zustand)`. Prüfliste: Aktivierungssperre aus, keine MDM-Sperre, Seriennummer bei Apple prüfen, Akkuzyklen, Rechnung.

#### Kleine Ergänzungen

- **Husqvarna-Mähroboter (Automower) nach Saison:** jetzt im Winter kaufen, im März bis Mai verkaufen. **Angebote** auf Ricardo: Automower 310 CHF 429 bis 799, oft ohne Gebote ([Ricardo](https://www.ricardo.ch/de/c/39867/)); auf eBay.de ein 315X für €680 **verkauft**. Gewinn grob CHF 80 bis 200 pro Gerät, aber Geld erst nach 3 bis 5 Monaten, und neue Geräte gibt es am Black Friday mit bis zu 48 % Rabatt. Ohne PIN und Kaufbeleg nicht kaufen (Diebstahl-Sperre). Bauplan: `SAISON_KALENDER` in `js/occasion.js` mit Kauf- und Verkaufsmonaten pro Kategorie.
- **Vermieten zwischen Kauf und Verkauf (Ijara):** erlaubt, wenn der Vermieter Eigentümer bleibt und das Verlust-Risiko trägt. Sharely ist die grösste Schweizer Mietplattform (Versicherung über die Zurich, [Zurich](https://www.zurich.ch/de/services/wissen/wohnen-und-bauen/sharing-economy-teilen-statt-kaufen)); die bekannte Plattform Fat Llama wurde laut einer Zweitquelle 2025 eingestellt. Keine Zahlen zur Auslastung, darum nur ein Rechner `mietRechner(kaufpreis, tagesmiete, auslastung)`.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Firmen-IT ankaufen mit Datenlöschung | HP steht in `BOYKOTT`, Dell ist ein BDS-Ziel ([BDS](https://bdsmovement.net/es/ninguna-tecnolog%C3%ADa-para-la-opresi%C3%B3n-el-apartheid-o-el-genocidio)): das ist der Grossteil der Firmen-Geräte. Löschsoftware kostet etwa $18 pro Gerät. |
| Laptops ausschlachten (Ersatzteile) | Ein Händler mit über 100 ThinkPads machte nach eigenen Angaben nie Gewinn ([thinkpads.com](https://forum.thinkpads.com/viewtopic.php?p=881947)). |
| Mahlkönig EK43 | In den USA **verkauft** für $2'900, neu etwa €2'090 bis 2'490: kein Abstand. |
| Rimowa | gehört LVMH (Alkohol, Boykott-Aufrufe gegen LVMH-Marken); Rimowa verkauft Gebrauchtes selbst. |
| Arc'teryx | eigenes Rücknahme-Programm, viele Fälschungen. |
| Digitalpianos, Saxophone, Studio-Mikrofone | schwer oder viele Fälschungen; Musikinstrumente sind unter Gelehrten umstritten (seit 4. Dezember offen). |
| Velo-Rollentrainer (Wahoo KICKR) | gebraucht nur 40 bis 55 % des Neupreises, Neuware oft im Ausverkauf. |
| Weber-Grills | keine Preisdaten, gross und schwer zu versenden. |

### Für die nächste Nacht offen

- **Stop-Weiten im Detail:** die Tabelle pro Stop-Weite bei Dai et al. (2021) lesen (Netzwerk-Freigabe für cxoadvisory.com oder die AUT nötig); Odeans 3,4 % bestätigen.
- Zahlen zur Schlussauktion an der SIX; ob Yuh, PostFinance und Swissquote Aufträge nur für die Schlussauktion anbieten.
- Gilt der IBKR-Claude-Connector (Entwurf + Freigabe) für Kunden von IB UK?
- MWIM: Scharia-Gremium im Prospekt, Yahoo-Kürzel; betrifft die BlackRock-Umstellung vom 15. Dezember die iShares-Islamic-ETFs?
- Börsen-Feiertage 2027 für Tadawul, Bursa Malaysia, IDX und Borsa Istanbul (für die Eid-Bremse).
- Ausserhalb: Schweizer Neupreis eines iCombi Pro und Anschluss-Vorschriften; Revendo-Ankaufspreise für Mac mini M4 und MacBook Air M2/M3; ob Kamerastore aus der Schweiz ankauft; Provision von Sharely; Boycat-Prüfung für Rational, Fujifilm, Husqvarna; **verkaufte** Ricardo-Preise für alle neuen Nischen.
- Weiterhin offen: Netzwerk-Freigabe für finance.yahoo.com, sec.gov, jpx.co.jp, interactivebrokers.com, ricardo.ch, tutti.ch.

---

## Nacht vom 9. Dezember 2026 (achte Suche)

Rund 200 Suchen in drei getrennten Durchgängen:
- **Börsen-Strategien:** JFQA, Management Science, RFS, FAJ, JAR, Journal of Asset Management, NBER, CXO, Quantpedia, Dimensional, AQR, MSCI, JPX, LSEG.
- **Konkurrenz und offene Fragen:** IBKR, Robinhood, eToro, Public, Zoya, Musaffa, Wahed, Sarwa, CUSP, HANetf, PostFinance, Saxo, Yuh, Kraken, Revolut, Alpaca, Composer, SEC, HSBC, BlackRock, roic.ai, FMP, API Ninjas, Alpha Vantage, JPX.
- **Nischen ausserhalb der Börse:** eBay, Ricardo, Digitec, BirdForum, Rokslide, Herman Miller, Louis Poulsen, Refurbed.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk **keine Seite** zum Öffnen zu, unter anderem ricardo.ch, tutti.ch, financialmodelingprep.com, api-ninjas.com und epub.uni-regensburg.de. Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse. Vor dem Bauen sind sie im Original nachzuprüfen. Bei eBay und Ricardo steht bei jedem Preis, ob es ein **Angebot** ist oder ein **verkauftes** Stück.

**App-Code:** Seit dem 6. Dezember unverändert (A&T 5.31). Diese Nacht wurde kein App-Code geändert.

### Wichtigste Erkenntnis zuerst

**Die Kurzfrist-Umkehr (Platz 5) funktioniert besser, wenn man innerhalb der Branche vergleicht.** Gekauft wird eine Aktie, die im letzten Monat schwächer war als **ihre eigene Branche**, und zwar ohne Nachricht. Diese Form ist eine von nur zwei schnellen Regeln, die nach Kosten übrig blieben ([Novy-Marx & Velikov, RFS 2016](https://www.nber.org/papers/w20721)). Weil schneller Handel in der Schweiz Steuern auslösen kann (Platz 1), nutzt A&T sie nicht als eigenes Geschäft. Sie dient als **Kauf-Zeitpunkt** für Aktien, die A&T ohnehin länger halten will. Das kostet keinen zusätzlichen Umschlag.

**Zweite Erkenntnis:** Für den Echthandel mit KI gibt es jetzt einen realistischen Weg. IBKR erlaubt einer KI, über MCP (eine Schnittstelle, über die eine KI Programme bedienen kann) **selbst** Aufträge zu geben. Das geht nur in einem abgetrennten Teil des Kontos mit fester Obergrenze und nur ohne Kredit (kein Margin-Konto). Das passt zu den Halal-Regeln. Ob es in der Schweiz verfügbar ist, ist **noch nicht bestätigt**.

**Dritte Erkenntnis:** Ausserhalb der Börse sind **hochwertige Feldstecher** (Swarovski EL, Leica Noctivid) die beste neue Ware. Sie sind teuer, klein, leicht zu versenden, behalten ihren Wert, und es gibt **verkaufte** Preise als Beleg.

---

### 1. Branchen-Umkehr: Verlierer innerhalb der eigenen Branche als Kauf-Zeitpunkt

- **Was:** Einmal im Monat vergleicht A&T jede Aktie mit ihrer Branche: Wie viel hat sie im letzten Monat mehr oder weniger gemacht als der Durchschnitt der Branche? Aktien ohne Nachricht und ohne Quartalszahlen in diesem Monat, die im schwächsten Fünftel ihrer Branche liegen, gelten als „günstiger Moment“. Gekauft wird aber nur, was A&T sowieso kaufen will (Kern, Wunsch-Aktien, Monats-Topf).
- **Warum halal:** Normaler Kauf von Aktien der Halal-Liste mit eigenem Geld. Es wird nichts geliehen und nichts leerverkauft.
- **Belege:**
  - Hameed & Mian (JFQA 2015), US-Aktien von 1963 bis 2006: Die Umkehr **innerhalb der Branche** brachte 1,46 % pro Monat, die gewöhnliche Umkehr nur 1,05 %. Die Schwankung war kleiner (2,9 % statt 4,1 %). Der Effekt zeigt sich in allen Teil-Zeiträumen, auch bei grossen, viel gehandelten Aktien, und ist nach Markt-Rückgängen stärker. Gerechnet als Kauf **und** Leerverkauf, vor Kosten ([IDEAS](https://ideas.repec.org/a/cup/jfinqa/v50y2015i1-2p89-117_00.html), [CXO](https://www.cxoadvisory.com/momentum-investing/short-term-reversal-by-industry)).
  - Da, Liu & Schaumburg (Management Science 2014): Die Umkehr **ohne Nachrichten** brachte von 1982 bis 2009 dreimal so viel wie die gewöhnliche. Der Gewinn auf der **Kauf-Seite** kommt von Verkäufen ohne Grund: Jemand braucht Geld und verkauft, der Kurs erholt sich danach ([IDEAS](https://ideas.repec.org/a/inm/ormnsc/v60y2014i3p658-674.html)). Genau diese Seite kann A&T handeln.
  - Novy-Marx & Velikov (RFS 2016): Die Branchen-Umkehr bei Aktien mit wenig Schwankung überlebt die Handelskosten ([NBER](https://www.nber.org/papers/w20721)). Dai, Medhat, Novy-Marx & Rizova (FAJ 2024) bestätigen bessere Ergebnisse nach Kosten, wenn man Quartalszahlen und Branche herausrechnet ([IDEAS](https://ideas.repec.org/a/taf/ufajxx/v80y2024i2p122-151.html)).
- **Gewinn und Risiko:** Die Zahlen oben gelten für eine eigene Strategie mit fast 100 % Umschlag pro Monat. Als blosser Kauf-Zeitpunkt ist der Vorteil viel kleiner. Eine grobe eigene Schätzung: 0,5 bis 1,5 % besserer Einstieg pro Kauf. Wie viel davon auf die reine Kauf-Seite fällt, ist nicht getrennt veröffentlicht. Risiko: Eine Aktie fällt manchmal aus gutem Grund, auch ohne Nachricht.
- **Automatisierung:** voll. Tageskurse und Branche liefert Yahoo schon (`brancheGenau()`).
- **Bauplan für A&T:**
  - `js/labor.js`, neue Funktion `branchenUmkehr(symbol)`: Rendite der Aktie über 21 Handelstage minus Durchschnitt aller Aktien derselben Branche aus `brancheGenau()`. Ergebnis als Rang 0 bis 100 innerhalb der Branche.
  - Bedingung „ohne Nachricht“: `nachrichtenText(symbol)` der letzten 21 Tage leer, und keine Quartalszahlen im Zeitraum.
  - `SETUP_GRUPPEN`: neue Gruppe „Branchen-Rang letzter Monat“ (unterstes Fünftel / Mitte / oberstes Fünftel). Sechs Monate mitschreiben, dann im Labor mit Platz 5 vergleichen.
  - Erst danach in `kaufCheckliste()` (`js/strategie.js`) als **Vorzug**, nicht als Pflicht: Bei Kern- und Wunsch-Käufen werden Aktien im untersten Fünftel zuerst gekauft.

### 2. Quartalszahlen später als im Vorjahr: nicht kaufen (Bremse)

- **Was:** Firmen legen den Termin für ihre Quartalszahlen meist ähnlich wie im Vorjahr fest. Bringt eine Firma ihre Zahlen **mehr als etwa 5 Tage später** als im gleichen Quartal des Vorjahres, sind die Nachrichten im Schnitt schlechter. A&T kauft dann bis nach den Zahlen nicht neu. Ein **früherer** Termin ist ein leichtes Plus.
- **Warum halal:** Eine Bremse, kein eigenes Geschäft.
- **Belege:**
  - Johnson & So (JFQA 2018), 18'959 Termin-Meldungen von 2006 bis 2013: Firmen mit vorgezogenem Termin schlugen Firmen mit verschobenem Termin in der Woche vor den Zahlen um 0,62 bis 1,38 % **pro Woche** (Kauf und Leerverkauf gerechnet). Über 60 % davon kamen am Tag der Zahlen ([IDEAS](https://ideas.repec.org/a/cup/jfinqa/v53y2018i06p2431-2464_00.html), [MIT](https://dspace.mit.edu/handle/1721.1/122364)).
  - S&P Global (2019): Firmen, die einen bestätigten Termin verschieben, verloren in 3 Tagen im Schnitt 2,44 % ([S&P](https://www.spglobal.com/market-intelligence/en/news-insights/research/the-dating-game-decrypting-the-signals-in-earnings-report-dates)).
  - Chen et al. (2021): pro 5 Tage Verspätung etwa 0,21 bis 0,23 % weniger, bei gleicher Überraschung ([UMN](https://experts.umn.edu/en/publications/why-do-investors-discount-earnings-announced-late/)).
  - **Einschränkung:** Viele dieser Zahlen nutzen Daten von Wall Street Horizon, einem Anbieter von Termin-Daten, der am Ergebnis interessiert ist. Ein unabhängiger Test nach 2013 wurde nicht gefunden. Eine Auswertung von RavenPack für FactSet fand den Effekt nur auf der Leerverkaufs-Seite schwach ([FactSet](https://insight.factset.com/five-research-findings-on-earnings-date-timing-that-affect-trading)).
- **Gewinn und Risiko:** ein vermiedener Verlust von grob 1 bis 2 % pro betroffenem Kauf. Betrifft nur Käufe in den Wochen vor den Quartalszahlen. Kein zusätzlicher Umschlag.
- **Automatisierung:** teilweise. Yahoo liefert den nächsten Termin (`calendarEvents.earnings.earningsDate`) und ob er nur **geschätzt** ist (`isEarningsDateEstimate`). Geschätzte Termine nicht verwenden, sonst misst man nur die Schätzung von Yahoo. Den Termin des Vorjahres liefert yfinance (`earnings_dates`).
- **Bauplan für A&T:**
  - KI-Gehirn: die geplante Route `/abo/termine?symbol=` liefert `naechster`, `geschaetzt` (ja/nein) und `vorjahr`. Daraus `verspaetet = naechster − (vorjahr + 1 Jahr)` in Tagen.
  - `js/strategie.js`, `kaufCheckliste()`: neuer Punkt „Quartalszahlen nicht verspätet“. Gesperrt, wenn `geschaetzt` nein ist und `verspaetet > 5`. Fehlt der Termin, gilt der Punkt als erfüllt. Aus „20 Punkte“ werden 21 (bzw. 22 mit der Sperrfrist-Bremse vom 8. Dezember); den Text „20-Punkte-Prüfung“ dann anpassen.
  - `SETUP_GRUPPEN`: Gruppe „Termin früher / gleich / später als im Vorjahr“.

### 3. Japan: nicht allein auf Stärke kaufen (Bremse pro Börse)

- **Was:** Der Autopilot kauft an allen Börsen gerne Aktien, die heute stark steigen. In Japan funktioniert Momentum (Aktien, die gestiegen sind, steigen weiter) seit Jahrzehnten kaum. Für Aktien mit der Endung `.T` verlangt A&T darum zusätzlich ein zweites Argument: günstige Bewertung oder ein Rückgang innerhalb der Branche (Punkt 1).
- **Warum halal:** Eine Bremse, kein eigenes Geschäft.
- **Belege:**
  - Asness (Journal of Portfolio Management 2011), 1981 bis 2010: Momentum in Japan hatte eine Sharpe Ratio (Gewinn im Verhältnis zur Schwankung) von nur **0,03**, in anderen Regionen 0,22 bis 0,48. Zusammen mit günstiger Bewertung (Value) je zur Hälfte stieg sie auf 0,65 ([AQR](https://www.aqr.com/Insights/Research/Journal-Article/Momentum-in-Japan-The-Exception-that-Proves-the-Rule)).
  - Der Index MSCI Japan Momentum schlug den Markt über 20 Jahre nicht ([SuMi Trust](https://eu.sumitrust-am.com/news-insights/insights/factor-investments-regional-strategy-enhances-alpha)). **Gegenbeispiel:** 2024 brachte er +32,3 % gegen +21,2 % ([MSCI](https://www.msci.com/documents/10199/255599/msci-japan-momentum-index-jpy-gross.pdf)).
  - Ältere Daten aus Tokio (1975 bis 1997): starke Umkehr nach einem Monat, kein Momentum ([CARF Tokio](https://www.carf.e.u-tokyo.ac.jp/old/pdf/workingpaper/fseries/212.pdf)).
- **Gewinn und Risiko:** Weniger Käufe in Japan bedeutet weniger Kosten und weniger Fehlkäufe. Genaue Zahl unbekannt. Risiko: Jahre wie 2024 verpasst man teilweise.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/labor.js`, `SETUP_GRUPPEN`: neue Gruppe „Börse“ mit `boerseVon(symbol)` aus `js/welt.js`. So zeigt das Labor, an welchen Börsen der Autopilot wirklich verdient.
  - `js/strategie.js`, `kaufCheckliste()`: Wenn `boerseEndung(symbol) === ".T"` und der Kaufgrund nur „stark heute“ ist, dann nicht kaufen. Erst einbauen, wenn die Labor-Gruppe nach 3 Monaten das Bild bestätigt.

### 4. Qualitäts-Bremse: keine Käufe bei schwachem F-Score

- **Was:** Der F-Score von Piotroski vergibt 0 bis 9 Punkte für gesunde Zahlen: Gewinn, Geldfluss aus dem Geschäft, steigende Rentabilität, weniger Schulden, mehr Umsatz pro Vermögen und andere. A&T kauft keine neuen Aktien mit **3 Punkten oder weniger**.
- **Warum halal:** Eine Bremse. Die Schulden-Punkte passen gut zur Halal-Prüfung, die ohnehin wenig Schulden verlangt.
- **Belege:**
  - Walkshäusl (Journal of Asset Management 2020), Daten **nach** der Veröffentlichung (2000 bis 2018), 20 entwickelte Länder ausserhalb der USA und 15 Schwellenländer: Aktien mit hohem F-Score schlugen solche mit tiefem um etwa **10 % pro Jahr** (Kauf und Leerverkauf gerechnet). Laut Zusammenfassung gilt das bei kleinen, mittleren **und grossen** Firmen ([IDEAS](https://ideas.repec.org/a/pal/assmgt/v21y2020i2d10.1057_s41260-020-00157-2.html)). Die Zahl für grosse Firmen war nicht lesbar.
  - **Gegenbelege für die USA:** Eine Studie der Creighton-Universität findet, dass der F-Score bei günstigen US-Aktien die Gewinner nicht mehr unterscheidet ([Creighton](https://researchworks.creighton.edu/esploro/outputs/journalArticle/Value-Stocks-and-Accounting-Screens-Has/991006117468602656)). Neuere Arbeiten sehen den Effekt vor allem bei kleinen, wenig gehandelten Aktien.
- **Gewinn und Risiko:** als Bremse vielleicht 0,5 bis 2 % pro Jahr auf den betroffenen Teil, sehr unsicher. Überschneidet sich mit dem Bruttogewinn-Filter (4. Dezember). Wenig Umschlag, weil der Wert nur einmal im Jahr wechselt. Gut für den Steuer-Schutz.
- **Automatisierung:** voll. Yahoo liefert Erfolgsrechnung, Bilanz und Geldflussrechnung für 4 Jahre; damit lassen sich alle 9 Punkte rechnen. Bei Banken und Versicherungen passt der F-Score nicht (diese sind auf der Halal-Liste ohnehin selten).
- **Bauplan für A&T:**
  - KI-Gehirn: die geplante Route `/abo/kennzahlen?symbol=` um `fScore` ergänzen (9 Punkte aus den Jahreszahlen von yfinance). Einmal pro Woche pro Aktie zwischenspeichern.
  - `js/labor.js`, `SETUP_GRUPPEN`: Gruppe „F-Score 0–3 / 4–6 / 7–9“. Prüfen, ob sie dasselbe misst wie der Bruttogewinn-Filter.
  - Danach `js/strategie.js`, `kaufCheckliste()`: Punkt „F-Score über 3“.

### 5. Länder-Momentum: mehr Budget für starke Börsen (nur Labor)

- **Was:** Einmal im Monat vergleicht A&T die Leit-Indizes der Börsen (zum Beispiel `^GSPC`, `^N225`, `^TASI.SR`, `^KLSE`, `^STOXX`) über die letzten 11 Monate. Die stärksten Börsen bekommen etwas mehr vom Budget, die schwächsten etwas weniger. Einzelne Aktien wählt A&T wie bisher.
- **Warum halal:** Der Index wird nur gelesen. Gekauft werden nur Aktien der Halal-Liste.
- **Belege:** Muller & Ward (2010), 70 Länder von 1970 bis 2009: etwa **+10 % pro Jahr** gegenüber einer Gleich-Gewichtung ([IDEAS](https://ideas.repec.org/a/taf/rseexx/v34y2010i1p111-127.html)). Mit wirklich kaufbaren ETFs nur etwa +5 % pro Jahr, mit hoher Abhängigkeit vom Gesamtmarkt und Schwäche am Ende eines Aufschwungs ([Quantpedia](https://quantpedia.com/strategies/momentum-factor-effect-in-country-equity-indexes)). Tests ausserhalb der Testdaten (Cakici et al.) zählen das kurzfristige Länder-Momentum zu den wenigen robusten Signalen ([Birmingham](https://pure-oai.bham.ac.uk/ws/files/235170529/1-s2.0-S1042443124000404-main.pdf)).
- **Gewinn und Risiko:** unsicher, für A&T vielleicht 1 bis 3 % pro Jahr. Achtung: Länder-Wechsel kosten Geldwechsel (bei IBKR billig, sonst teuer). Wichtig: das „Branchen-Momentum über Monate“ (3. Dezember) bezieht sich auf Branchen, nicht auf Länder.
- **Automatisierung:** voll, mit Yahoo-Tageskursen der Indizes.
- **Bauplan für A&T:** `js/welt.js`, neue Funktion `laenderStaerke()`: 11-Monats-Rendite pro Börse aus `BOERSEN_ZEIT`. `js/labor.js`: Gruppe „Börse unter den stärksten drei / Mitte / schwächste drei“. Erst nach 6 Monaten im Labor das Budget pro Börse anpassen.

### 6. Kauf nach Streichung aus einem Index (nur Labor)

- **Was:** Fliegt eine Halal-Aktie aus einem gewöhnlichen Index (Russell, KLCI in Malaysia, TOPIX in Japan, FTSE), müssen Indexfonds verkaufen. Danach erholt sich der Kurs oft. A&T kauft am Tag **nach** dem Stichtag und hält mindestens 20 Handelstage. Das ist die Gegenseite der Index-Aufnahmen vom 7. und 8. Dezember.
- **Warum halal:** Normaler Kauf von Halal-Aktien.
- **Belege:**
  - Russell (Aktien, die zwischen Russell 1000 und 2000 wechseln, 2014 bis 2023): etwa −1,1 % in den 20 Tagen vor dem Stichtag, dann etwa **+2 %** in den 20 Tagen danach. Die Zahl gilt für alle wechselnden Aktien, nicht nur für Streichungen ([Dimensional](https://www.dimensional.com/us-en/insights/even-migrating-stocks-face-index-reconstitution-costs)).
  - KLCI Malaysia (2005 bis 2012): Die Preis-Effekte kehren vollständig um ([IDEAS](https://ideas.repec.org/a/eee/intfin/v28y2014icp20-35.html)). TOPIX: Nach dem Stichtag erholen sich die Kurse ([VSBF 2024](https://vsbf2024.sciencesconf.org/573421/document)). FTSE 100: teilweise Erholung in 5 Tagen ([Brunel](https://bura.brunel.ac.uk/bitstream/2438/912/1/02-25.pdf)).
  - **Gegenbeleg:** Beim S&P 500 ist der Effekt seit 2010 fast null ([Greenwood & Sammon, JF 2025](https://ideas.repec.org/a/bla/jfinan/v80y2025i2p657-698.html)). Dort nicht handeln.
- **Termine:** Die erste **Dezember-Überprüfung** der Russell-Indizes gilt nach Börsenschluss am **11. Dezember 2026** ([LSEG](https://www.lseg.com/en/media-centre/press-releases/ftse-russell/2026/ftse-russell-begins-december-2026-semi-annual-russell-us-indexes-reconstitution)). Ein Papier-Test kann am 14. Dezember beginnen. Der TOPIX streicht laut einem Nachrichtenbericht etwa 683 kleine Firmen in 8 Schritten von Januar 2027 bis Oktober 2028 ([investinglive](https://investinglive.com/stock-market-update/topix-explained-why-japan-s-biggest-ever-index-overhaul-will-cull-683-stocks-by-2028/), [JPX](https://www.jpx.co.jp/english/markets/indices/revisions-indices/02.html)).
- **Gewinn und Risiko:** unbekannt. Gestrichene Aktien sind klein und wenig gehandelt (höhere Kosten). 20 Tage Haltedauer passen schlecht zum Steuer-Schutz. Darum nur im Übungs-Depot.
- **Bauplan für A&T:** `js/labor.js`: neben der geplanten Liste `INDEX_EREIGNISSE` (8. Dezember) eine Liste `INDEX_STREICHUNGEN = [{ symbol, index, stichtag }]`, von Hand gepflegt. Auswertung über `SETUP_GRUPPEN`, Gruppe „gestrichen, unter 20 Tage“.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Verfallswoche der Optionen:** Belegt nur mit Daten von 1996 bis 2008 ([Stivers & Sun, JBF 2013](https://ideas.repec.org/a/eee/jbfina/v37y2013i11p4226-4240.html)). Seit es wöchentliche und tägliche Optionen gibt, ist der Effekt schwächer; für die Zeit nach 2010 gibt es nur einen Blog-Beitrag.
- **Accrual-Effekt** (Firmen mit viel buchhalterischem statt bar erhaltenem Gewinn): „nicht mehr zuverlässig positiv“ ([Green, Hand & Soliman 2011](https://ideas.repec.org/a/inm/ormnsc/v57y2011i5p797-816.html)).
- **Nachrichten von Branchen-Nachbarn** (eine Firma meldet Zahlen, die Nachbarn reagieren zu spät): Der Effekt ist verschwunden ([Aminer](https://aminer.org/pub/6217c5745aee126c0ff4335f/on-the-efficiency-of-intra-industry-information-transfers-the-demise-of-the)).
- **Erste Dividende einer Firma:** gewichtet nach Grösse nicht signifikant ([Boehme & Sorescu, JF 2002](https://econpapers.repec.org/RePEc:bla:jfinan:v:57:y:2002:i:2:p:871-900)), keine neueren Daten.
- **Kursziele der Analysten:** Die Kursziele zeigen eher auf die schlechten Aktien ([Engelberg, McLean & Pontiff](https://rady.ucsd.edu/faculty/directory/engelberg/pub/portfolios/ANOMALIES_ANALYSTS.pdf)).
- **Tage mit Wirtschafts-Meldungen:** Der Aufschlag verschwindet, wenn man den Tag im Monat berücksichtigt ([NBER](https://nber.org/papers/w31923)), und betrifft nur den ganzen Markt.
- **Zahltags-Effekt** (Mitte Monat): nur bei kleinen Firmen, schwächer werdend ([Quantpedia](https://quantpedia.com/strategies/payday-anomaly)).
- **Druck durch gehebelte ETFs am Schluss:** wirkt in der letzten Stunde, die A&T schon meidet ([Fed](https://www.federalreserve.gov/pubs/feds/2013/201348/)).
- **Uneinigkeit der Analysten, erste Analysten-Abdeckung:** nur bei kleinen Firmen, keine spätere Drift.
- **Generalversammlung** (Kurse steigen 40 Tage vorher und fallen danach, [Dimitrov & Jain, JAR 2011](https://ideas.repec.org/a/bla/joares/v49y2011i5p1193-1221.html)): Nur 4 von 23 Studien finden etwas ([Iowa](https://tippie.uiowa.edu/sites/tippie.uiowa.edu/files/2023-05/Do%20Shareholder%20Meetings%20Matter_2023%20holland-2.pdf)), und Yahoo liefert die Termine nicht zuverlässig.

### Konkurrenz und offene Fragen: was neu ist

1. **IBKR „Autonomous Trading“ mit KI-Teilbereich (AI Partition), 2026:** Eine KI darf über MCP Aufträge geben, **ohne** dass jeder einzeln bestätigt wird, aber nur in einem abgetrennten Teil des Kontos ([Finance Magnates](https://www.financemagnates.com/forex/interactive-brokers-gives-ai-tools-authority-to-trade-on-clients-behalf/), [FinTech Times](https://thefintechtimes.com/interactive-brokers-launches-autonomous-ai-trading-capability), [IBKR FAQ](https://www.interactivebrokers.com/support/faq/content/connecting-ibkr-account-ai-platform-1437187133)).
   - Nur Einzelkonten und **keine Margin-Konten** (Konten mit Kredit). Das passt zu den Halal-Regeln.
   - Laut einer IBKR-Seite braucht es zuerst **10 Aufträge in 2 Wochen**, die von Hand bestätigt werden.
   - Feste Obergrenze, zum Beispiel USD 1'000 bei einem Konto mit USD 2'000, höchstens USD 25'000 bei USD 2 Mio.
   - Verfügbar in den USA, Grossbritannien, Europa, Singapur und Australien. **Schweiz nicht bestätigt.**
   - **Für A&T übernehmen:** einen „KI-Budget-Topf“ mit harter Obergrenze in `js/depot.js` (neue Einstellung `kiBudgetMax`, in `maxKaufWert()` berücksichtigen) und eine Pflicht-Phase: Die ersten 10 Echtgeld-Käufe muss der Nutzer bestätigen. Das deckt sich mit Robinhood (8. Dezember).
2. **Halal-Bargeld als Vergleich für den Sukuk-Parkplatz (Platz 3):**
   - CUSP Wealth (Emirate) zahlt auf Bargeld **bis 2,50 %** (Richtwert), geprüft vom Scharia-Gremium nach AAOIFI-Norm 46 ([Zawya](https://www.zawya.com/en/press-release/companies-news/cusp-wealth-launches-halal-returns-on-cash-475578)). Sarwa „Save Halal“ nutzt den Emirates Islamic Money Market Fund mit etwa 4 % in Dollar (nur eine Vergleichsseite als Quelle).
   - Laut Zoya gibt es für US-Privatanleger **keinen** schariakonformen Geldmarktfonds ([Zoya](https://blog.zoya.finance/halal-money-market-fund-best-us-alternatives-in-2026/)). Ob Schweizer Kunden Zugang zu den Angeboten aus den Emiraten haben, ist unbekannt.
   - **Für A&T:** In der Anzeige des Parkplatzes eine Vergleichs-Latte zeigen. Ein Sukuk-ETF bringt etwa 4,5 bis 5 % Ausschüttung, schwankt aber wie eine Anleihe mit etwa 4 Jahren Laufzeit. Er lohnt sich nur, wenn er klar mehr bringt als 2,5 bis 4 % aus Halal-Bargeld ohne Kursrisiko.
3. **Sukuk-ETFs, offene Frage geklärt:**
   - **HSBC Global Sukuk UCITS ETF:** Der Prospekt-Nachtrag nennt das **HSBC Global Shariah Committee** (beratend), und laut Basisinformationsblatt gibt es ein **jährliches Scharia-Zertifikat** ([HSBC](https://mena.assetmanagement.hsbc.com/api/v1/download/document/ie000i865ow2/ae/en/supplement)). Das Factsheet vom August 2026 bestätigt das Kürzel **HBKU.L** (Dollar), Kosten 0,37 % ([HSBC Factsheet](https://www.assetmanagement.hsbc.co.uk/api/v1/download/document/ie000e8wzd37/gb/en/factsheet)). **Erste Wahl bleibt bestätigt.**
   - **SPSK:** Die SEC-Unterlagen nennen **Raqaba LLC** als Scharia-Prüfer mit jährlicher Prüfung ([SEC](https://www.sec.gov/Archives/edgar/data/1989916/000199937126004449/spfunds-485bpos_022626.htm)). Neu ist Tidal Investments der Verwalter, ShariaPortfolio berät. Zoya nennt 0,55 % Kosten; den Wert im Original prüfen.
   - **iShares SKUK (SIX):** an der SIX in Dollar seit 30. April 2024, Kürzel wohl `SKUK.SW`, Kosten 0,40 %. **Weiterhin kein Scharia-Gremium gefunden.** Darum nicht als erste Wahl.
4. **Quelle für Abschriften der Quartalsgespräche (für Platz 9):**

   | Quelle | Preis | Bedingungen |
   | --- | --- | --- |
   | roic.ai | gratis (letzte 2 Gespräche pro Firma, 5 Abrufe pro Minute), USD 29 bzw. 89 im Monat | Angaben des Anbieters, Bedingungen nicht gelesen ([roic.ai](https://www.roic.ai/api/docs/earnings-calls)) |
   | Alpha Vantage | gratis 25 Abrufe pro Tag (nur laut einem Blog), ab USD 49.99 im Monat | ([Alpha Vantage](https://alphavantage.co/premium)) |
   | Financial Modeling Prep | nur im Plan „Ultimate“, etwa USD 99 bis 139 im Monat | nur privat, nicht zum Weitergeben ([FMP](https://site.financialmodelingprep.com/terms-of-service)) |
   | API Ninjas | gratis 3'000 Abrufe im Monat, nicht kommerziell | ([API Ninjas](https://www.api-ninjas.com/pricing)) |
   | Seeking Alpha, Motley Fool | – | nicht automatisch abrufen (Regeln der Seiten) |

   **Vorschlag:** Mit dem Gratis-Plan von roic.ai oder Alpha Vantage beginnen. A&T braucht nur das jeweils **letzte** Gespräch. Fast alles ist auf Englisch und betrifft US-Firmen.
5. **IBKR-Gebühren:** Bursa Malaysia 0,08 % des Werts, mindestens MYR 12 pro Auftrag, plus Börsengebühren ([IBKR](https://www.interactivebrokers.com.sg/en/pricing/commissions-stocks-asia-pacific.php)). Tadawul: Börsen- und Aufsichtsgebühren zusammen etwa 0,055 %, die eigene Gebühr von IBKR war nicht zu sehen ([IBKR](https://www.interactivebrokers.com/en/index.php?f=66610)). Zum Vergleich EXANTE 0,25 %. Für A&T heisst das: Bei Malaysia lohnen sich Aufträge erst ab etwa MYR 15'000 (sonst wiegt das Minimum schwer). `gebuehrSatz()` in `js/depot.js` pro Börse mit Minimum rechnen.
6. **Steuer, Punkt 5 bestätigt:** „Die realisierten Kapitalgewinne machen weniger als 50 % des Reineinkommens in der Steuerperiode aus.“ Alle fünf Punkte zusammen ergeben den sicheren Bereich; wer einen verfehlt, ist nicht automatisch gewerbsmässig ([Kopie beim Kanton Basel-Landschaft](https://kanton.baselland.ch/finanz-und-kirchendirektion/steuerverwaltung-kurzmitteilungen/2012/476/downloads-1/476_beilage.pdf)).
7. **Aktienrückkäufe in Japan:** Die vorregistrierte Studie (Pacific-Basin Finance Journal 91) hat noch **keine Ergebnisse** veröffentlicht. Daten: Für Privatpersonen gibt es seit 18. Mai 2026 eine TDnet-Erweiterung zur J-Quants-Schnittstelle der Börse Japan ([JPX](https://www.jpx.co.jp/corporate/news/news-releases/6020/20260518-01.html)), Preis nicht gefunden. **Bleibt zurückgestellt.**
8. **Vergleichs-Massstäbe für den Autopiloten:**
   - eToro Sharia-AIGrowth 2026 pro Monat: Februar −0,03 %, März −5,35 %, April +10,06 %, Mai +4,90 %, Juni −0,33 %, Juli −0,69 %, August +4,66 %. Zusammen etwa +13 % (eigene Rechnung).
   - HANetf AMAL (aktiver weltweiter Scharia-ETF): bis 31. August 2026 seit Jahresbeginn +11,5 %, über 12 Monate +16,7 %, über 3 Jahre +59,2 % ([HANetf](https://hanetf.com/monthly-reports/active-global-equity-shariah-etf-report-september-2026/)).
   - Ein Zürcher Halal-Fonds, den eine KI vollständig führt (Smart Wealth), nennt 11 bis 13 % pro Jahr als **Ziel**, ohne geprüfte Zahlen ([IFN](https://ifninvestor.com/swiss-shariah-equity-fund-fully-run-by-ai-tool/)).
   - **Lehre:** Gute Jahre der Halal-KI-Fonds kamen meist von wenigen grossen Technologie-Aktien. A&T sollte in `testAuswertung()` (`js/autopilot.js`) neben dem Gewinn auch die **Konzentration** zeigen (Anteil der 5 grössten Positionen).
9. **Weitere Neuigkeiten:**
   - **Robinhood:** über 150'000 Konten mit KI-Agenten bis Ende September 2026 ([Fortune](https://fortune.com/2026/09/29/robinhood-trading-agents-hood-openai-anthropic/)).
   - **eToro:** Verbindung zu Claude und anderen KIs über MCP ohne Schlüssel seit 8. Oktober 2026 ([eToro](https://www.etoro.com/news-and-analysis/press-releases/your-ai-already-runs-your-day-now-it-knows-your-portfolio/)).
   - **Public:** KI-Agenten mit Protokoll und Pause-Knopf, aber seit September 2026 auch für Prognose-Märkte (Wetten auf Ereignisse über Kalshi). Das ist Glücksspiel und **nicht übernehmen** ([Fortune](https://fortune.com/2026/09/24/public-ai-trading-agents-prediction-markets-kalshi-tie-up/)).
   - **Zoya Direct:** baut einen Index ohne ausgeschlossene Aktien selbst nach, ohne Fonds-Gebühr ([Zoya](https://blog.zoya.finance/es/presentamos-zoya-direct/)). **Für A&T:** den Kern (SPUS, SPWO, HLAL) später als eigene Aktien nachbilden, **ohne** die Firmen der `BOYKOTT`-Liste. Das spart 0,4 bis 0,5 % Fonds-Gebühr pro Jahr, kostet aber viele kleine Käufe. Steuerverluste zu ernten (tax-loss harvesting) bringt in der Schweiz nichts, weil private Kursgewinne steuerfrei sind.
   - **PostFinance ab 1. Januar 2027:** Sparpläne 0,5 % statt 1 %, tiefere Courtagen ([PostFinance](https://www.postfinance.ch/de/privat/anlegen/loesungen/online-trading/e-trading/neue-preise-konditionen-ab-1-januar-2027.html)). Für viele Käufe an vielen Börsen bleibt IBKR billiger.
   - **Kraken** bietet echte US-Aktien nur im EWR an; Schweizer bekommen nur Aktien-Token (keine echten Aktien), also ausgeschlossen. **Composer** hat eine neue KI-Strategie mit Optionen: nicht halal. **Musaffa, Hejaz, Kestrl, Wahed, Islamicly, Alpaca, Trade Republic, QuantConnect:** nichts Neues für den Gewinn.

---

### Ausserhalb der Börse

**Zuerst:** Die Anmeldung als Trödelgewerbe (8. Dezember) gilt für alles hier.

#### 7. Hochwertige Feldstecher und Spektive (Swarovski, Leica)

- **Was:** Gebrauchte Spitzen-Feldstecher und Spektive (Fernrohre für Vogelbeobachtung) kaufen: Swarovski EL, NL Pure, ATX/STX und Leica Noctivid. Quellen sind Jäger und Vogelbeobachter, die auf ein neues Modell wechseln, Nachlässe und schlecht beschriebene Inserate. Prüfen, reinigen, gut fotografieren, auf Ricardo oder eBay.de verkaufen. Klein und leicht, der Versand ist billig.
- **Warum halal:** Kaufen, besitzen, ehrlich beschreiben. Swarovski Optik ist ein Familienunternehmen in Absam (Österreich), getrennt von Swarovski Kristall. Auf keiner Boykott-Liste gefunden. Vor dem Start mit der Boycat-App prüfen. **Ausgeschlossen:** Zielfernrohre, Nachtsicht- und Wärmebildgeräte. Sie sind Waffen-Zubehör, und die Rechtslage in der Schweiz ist unklar.
- **Belege:**
  - **Verkauft** auf eBay: EL 8.5x42 für 1'199 Euro plus Versand, EL 10x32 (frisch gewartet) für 1'100 Dollar, EL 10x42 für 949 Pfund ([eBay](https://www.ebay.de/itm/388155011917)).
  - **Angebot** auf Ricardo: EL 8x32 WB ab CHF 1'150, Sofortkauf CHF 1'250 (nur aus der Suchzusammenfassung).
  - Neupreis in der Schweiz: EL 8.5x42 CHF 1'950 ([Swarovski Optik](https://www.swarovskioptik.com/ch/en/hunting/products/binoculars/el/el-42/el-8p5x42)).
  - **Angebote:** Leica Noctivid 8x42 gebraucht 2'250 Euro im Leica-Shop ([Leica](https://classic.leica-camera.com/en/Leica-Noctivid-8x42-black/40384SH-2332989)), Spektive ATX 85/95 gebraucht etwa 3'000 bis 3'450 Euro.
  - In Fachforen gilt Swarovski als die Marke, die ihren Wert am besten hält ([BirdForum](https://www.birdforum.net/threads/do-you-consider-resale-value-opportunities-due-to-brand-recognition.453901)). Gebrauchte Spitzengläser kosten 20 bis 50 % weniger als neu ([Rokslide](https://rokslide.com/forums/threads/advice-on-fair-pricing-on-used-binoculars.274135/)).
  - **Garantie:** 10 Jahre beim EL (5 Jahre Garantie plus 5 Jahre Kulanz), aber **nur mit gestempeltem Kaufbeleg** des Händlers ([Anleitung](https://www.manualslib.de/manual/1062564/Swarovski-El-Range-10X42-Ta.html?page=123)). Stücke mit Beleg sind darum mehr wert. Der Service sitzt in Rothrist.
- **Gewinn und Risiko:** grobe Schätzung **CHF 100 bis 300 pro Stück**, 2 bis 3 Stunden, also etwa CHF 50 bis 100 pro Stunde. Kapital CHF 1'000 bis 2'500 pro Stück. Geld in 1 bis 3 Wochen. Risiken:
  - Fälschungen (umgeklebte Billig-Gläser); auch Seriennummern werden kopiert ([BirdForum](https://www.birdforum.net/threads/swaro-fake.371546/post-3801988)). Seriennummer vor dem Kauf beim Swarovski-Service erfragen.
  - Versteckte Schäden: verschobene Optik (Doppelbild), Pilz im Glas, Kratzer.
  - Das Angebot ist klein, es kommen nur wenige Stücke pro Monat.
- **Automatisierung:** Gespeicherte Suchen auf „Swarovski EL“, „Noctivid“, „ATX“ mit Preisgrenze. Mit der eBay-Schnittstelle Browse API (offizielle Suche) lassen sich neue Inserate aus der Schweiz (`itemLocationCountry:CH`, sortiert nach neusten) legal abfragen. Preis-Rechnung voll, Prüfen und Versand von Hand.
- **Bauplan für A&T:** In der geplanten Datei `js/occasion.js` Einträge in `EINKAUF_LIMITEN` für EL 8x32, EL 8.5x42, EL 10x42, NL Pure, Noctivid und ATX. Prüfliste: Doppelbild auf Distanz, Pilz, Seriennummer, Kaufbeleg ja/nein. Sperrwörter „Zielfernrohr“, „Nachtsicht“, „Wärmebild“.

#### 8. Bürostühle aus Büro-Auflösungen (Herman Miller, Steelcase, Giroflex)

- **Was:** Hochwertige Bürostühle (Herman Miller Aeron, Embody, Mirra 2; Steelcase Leap, Gesture; Giroflex 64) in Mengen bei Büro-Auflösungen, Konkursen oder Umzügen kaufen. Reinigen, Verschleissteile ersetzen, einzeln verkaufen. Passt zu Basel: Auflösungen in der Region und in Südbaden, Abholung mit einem Lieferwagen.
- **Warum halal:** Kaufen, besitzen, ehrlich beschreiben. Für MillerKnoll und Steelcase keine Boykott-Erwähnung gefunden, die Listen von BDS und Ethical Consumer wurden aber nicht direkt geprüft. Mit Boycat prüfen. Giroflex ist eine Schweizer Firma (Koblenz AG).
- **Belege:**
  - Aeron Grösse C für 740 Dollar mit „3 verkauft“ (Händler-Angebot). Voll ausgestattetes Aeron Grösse B 667 bis 805 Euro (Angebote, [eBay](https://www.ebay.de/itm/406005604276)).
  - Herman Miller verkauft selbst aufbereitete Aeron für 945 Dollar ([Herman Miller](https://store.hermanmiller.com/collection-aeron-refurbished)).
  - Giroflex 64 neu etwa CHF 1'258 bis 1'338 ([Digitec](https://www.digitec.ch/en/s1/product/giroflex-64-3578-office-chairs-23979572)).
  - Einkauf: Bei Büro-Auflösungen in Deutschland kosten gewöhnliche Stühle ab 15 bis 25 Euro ([mydealz](https://www.mydealz.de/deals/hamburg-buroauflosung-hammerbrook-eizo-monitor-15eur-hohenverstellbarer-tisch-180eur-stuhle-15eur-und-weitere-buromobel-2789507)). Spitzenmodelle sind dort seltener.
  - Eine Anleitung aus den USA schätzt Mirra 2 auf 150 bis 250 Dollar im Einkauf und 450 bis 600 Dollar im Verkauf. Sie stammt von einem App-Anbieter ohne Daten.
- **Gewinn und Risiko:** grob **CHF 150 bis 400 pro Spitzenstuhl**, wenn er aus einer Auflösung stammt. Bei 10 Stühlen an einem Tag vielleicht CHF 80 bis 150 pro Stunde. Kapital CHF 500 bis 3'000 pro Posten. Geld in 1 bis 4 Wochen. Risiken:
  - Sperrig: Lagerplatz und Lieferwagen nötig.
  - Nie „refurbished“ (aufbereitet) so schreiben, dass es nach einer Aufbereitung durch Herman Miller klingt. Ehrlich: „gereinigt, Armlehnen-Polster ersetzt“.
  - Ein Schweizer Händler für gebrauchte Büromöbel verkauft schon auf Ricardo („bis 90 % unter Neupreis“). Er drückt die Preise.
  - Wer in Deutschland einkauft, um in der Schweiz zu verkaufen, muss die Ware verzollen. Dazu kommen 8,1 % Einfuhr-Mehrwertsteuer.
- **Automatisierung:** Gespeicherte Suchen auf „Büroauflösung“, „Aeron“, „Leap“. Ersatzteil-Preise über die eBay Browse API. Rechnung voll, Abholung von Hand.
- **Bauplan für A&T:** `js/occasion.js`, neue Funktion `postenWert(liste)`: Der Nutzer gibt einen Posten ein (Modell und Anzahl). A&T rechnet den Verkaufswert minus Ricardo-Gebühr, Ersatzteile und Transport und zeigt den Höchstpreis für den ganzen Posten. Dazu Einträge in `EINKAUF_LIMITEN`.

#### 9. Astronomie-Zubehör aus Nachlässen, einzeln verkaufen

- **Was:** Teleskop-Sammlungen aus Nachlässen kaufen und Okulare (die Linsen zum Hineinschauen), Filter und kleine Linsen-Teleskope einzeln verkaufen.
- **Warum halal:** Kaufen, besitzen, ehrlich beschreiben. Für Celestron meldet Ethical Consumer „keine aktiven Boykotte“ ([Ethical Consumer](https://www.ethicalconsumer.org/company-profile/celestron-acquisitions-llc)). Tele Vue (USA) und Baader (Deutschland) ebenfalls mit Boycat prüfen.
- **Belege:** Okulare und Filter nutzen sich kaum ab und bringen gebraucht oft die Hälfte des Neupreises ([sterngucker](https://www.sterngucker.de/teleskop-kaufen/teleskop-gebraucht-kaufen/)). **Verkauft:** Tele Vue Nagler 12 mm für 160 Dollar, Radian 8 mm für 150 Dollar, Ortho 9 mm für 125 Euro ([eBay](https://www.ebay.de/b/Tele-Vue-Okulare-fur-Teleskope/29954/bn_13454555)). Einzeln verkauft bringt eine Sammlung mehr als am Stück ([ScopeTrader](https://scopetrader.com/how-to-sell-a-telescope/)).
- **Gewinn und Risiko:** grob CHF 100 bis 400 pro Sammlung, wenige Sammlungen im Jahr. Kapital CHF 200 bis 1'500. Billige Warenhaus-Teleskope sind wertlos.
- **Automatisierung:** gespeicherte Suchen („Teleskop Nachlass“, „Tele Vue“, „Baader“), Inserate über `inseratVorlage()` (8. Dezember) mit der Modellbezeichnung.

#### Kleine Ergänzung: Louis-Poulsen-Lampen (nur Originale)

PH-Lampen von Louis Poulsen: PH 3½-3 **verkauft** für 480 Euro ([eBay](https://www.ebay.de/b/Louis-Poulsen-PH/261713/bn_83268881)), PH5 neu CHF 1'039 ([Digitec](https://www.digitec.ch/en/s1/product/louis-poulsen-ph5-pendant-lamps-61241189)). Die PH5 wird sehr oft kopiert: Etikett innen und rote Reflektor-Scheibe prüfen ([Louis Poulsen](https://louispoulsen.com/en/reflections/how-to-spot-an-original)). Abplatzer im Lack senken den Wert stark. Nur als Beifang bei Nachlässen, CHF 100 bis 300 pro Lampe.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Nespresso-Maschinen | Nestlé besitzt 53,8 % von Osem (Israel) und ist ein BDS-Ziel ([Globes](https://en.globes.co.il/en/article-1000110805)). |
| Dyson Airwrap | Gebraucht 250 bis 375 Euro gegen CHF 420 auf Ricardo: kleiner Abstand. Warnung der britischen Behörden vor Fälschungen auf eBay ([Bromley](https://www.bromley.gov.uk/leaflet/331788/22/680/d)). |
| Montblanc-Füller (149) | nur ein einziger Verkauf gefunden (559 Dollar), viele Fälschungen ([fountainpen.de](https://www.fountainpen.de/faq-en/014c75-how-safe-is-buying-montblanc-writing-instruments-on-ebay.htm)). |
| Brompton-Faltvelos | Hersteller mit Verlust, Verkäufe auf dem tiefsten Stand seit 4 Jahren, starke Rabatte ([BikeRadar](https://www.bikeradar.com/news/brompton-2025-financial-report)). |
| Technics SL-1200 MK2 | **verkauft** 430 bis 650 Dollar, Angebote 570 bis 680 Euro: kleiner Abstand. |
| Playmobil | meist 1 bis 40 Euro pro Set, fehlende Teile zerstören den Wert. |
| Artemide-Lampen (Tolomeo, Tizio) | auf Ricardo nur CHF 61 bis 90 nach 16 bis 63 Geboten ([Ricardo](https://www.ricardo.ch/de/b/artemide/)). |
| Galaxus-Retouren | Galaxus verkauft Retouren selbst mit Rabatt; privat auf Galaxus nur Ware, die dort gekauft wurde ([Galaxus](https://www.galaxus.ch/en/page/95-per-cent-of-our-returns-live-on-30453)). |

**Werkzeuge (neu geprüft):** Mit der eBay Browse API lassen sich Inserate nach Standort Schweiz filtern und nach Datum sortieren. So entsteht ein legaler, eigener Preis-Alarm, ohne fremde Seiten auszulesen ([eBay](https://developer.ebay.com/api-docs/buy/ref-buy-browse-filters.html)). Refurbed (Händler für aufbereitete Elektronik) ist seit Ende April 2026 in der Schweiz ([onlinemarktplatz](https://onlinemarktplatz.de/266828/refurbed-schweiz-startet/)). Seit 20. Oktober 2026 kauft Refurbed in 15 Ländern auch Tablets, Konsolen, Laptops und Smartwatches an; die Schweiz wurde nicht genannt. Falls doch, wäre das eine zweite feste Untergrenze neben Revendo. Ricardo verschickt bei gespeicherten Suchen laut App-Store-Beschreibung E-Mails; Push-Meldungen sind nicht bestätigt.

### Für die nächste Nacht offen

- Ist der KI-Teilbereich von IBKR (Autonomous Trading) für Schweizer Kunden verfügbar? Eigene IBKR-Gebühr für Tadawul.
- Den Wert für Grossfirmen in der F-Score-Studie von Walkshäusl lesen (Netzwerk-Freigabe für epub.uni-regensburg.de nötig).
- Johnson & So: gibt es einen Test nach 2013, und wie genau ist „verspätet“ definiert?
- TOPIX-Streichungen: die Liste der 8 Schritte bei JPX, und wie viele davon auf der Halal-Liste von A&T stehen.
- Bedingungen von roic.ai und Alpha Vantage im Original; Kosten von SPSK (0,50 oder 0,55 %).
- Ausserhalb: **verkaufte** Preise für Swarovski EL und Aeron auf Ricardo und Tutti; Boycat-Prüfung für Swarovski Optik, MillerKnoll, Steelcase, Louis Poulsen; ob Refurbed in der Schweiz ankauft.
- Weiterhin offen: Netzwerk-Freigabe für finance.yahoo.com, sec.gov, arxiv.org, ricardo.ch, tutti.ch, interactivebrokers.com, financialmodelingprep.com, api-ninjas.com.

---

## Nacht vom 8. Dezember 2026 (siebte Suche)

Rund 145 Suchen in drei getrennten Durchgängen. Der erste Durchgang galt neuen Börsen-Strategien (Journal of Finance, JFE, JFQA, Financial Analysts Journal, Journal of Business Ethics, arXiv, SSRN, Fed, CXO, Quantpedia). Der zweite galt der Konkurrenz und den offenen Fragen von gestern (Sarwa, Hejaz, Kestrl, eToro, Musaffa, Composer, Public, Robinhood, QuantConnect, Alpaca, IBKR, Saxo, ESTV, AAOIFI). Der dritte galt neuen Nischen ausserhalb der Börse (Ricardo, Tutti, Digitec, eBay, Velocorner, BLV, BAZG, Basel-Stadt).

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk **keine Seite** zum Öffnen zu (unter anderem finance.yahoo.com, sec.gov, arxiv.org, interactivebrokers.com, home.saxo). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse. Vor dem Bauen sind sie im Original nachzuprüfen. Bei Ricardo, Tutti und eBay steht bei jedem Preis, ob es ein **Angebot** ist oder ein **verkauftes** Stück.

**App-Code:** Seit dem 6. Dezember unverändert (A&T 5.31). Diese Nacht wurde kein App-Code geändert.

### Wichtigste Erkenntnis zuerst

**Ausserhalb der Börse gibt es eine Pflicht, die in den bisherigen Nächten fehlte.** Wer in Basel-Stadt gewerbsmässig mit gebrauchten Waren handelt, muss sich beim Einwohneramt als **Trödelgewerbe** (Handel mit Gebrauchtwaren) anmelden. Die Anmeldung kostet CHF 50. Dazu kommen drei Pflichten:
- Jeden Kauf und Verkauf 5 Jahre lang schriftlich belegen.
- Bei Käufen über CHF 100 den Ausweis der verkaufenden Person prüfen.
- Ware, die gestohlen aussieht, der Polizei melden.

Quelle: [Basel-Stadt, Trödelgewerbe](https://www.bs.ch/jsd/bdm/bevoelkerungsamt/einwohneramt/troedelgewerbe). Das gilt für **alle** Wiederverkaufs-Ideen aus den bisherigen Nächten (Thermomix, Jura, Objektive, Velo-Teile usw.). Das geplante `occasionJournal` (4. Dezember) muss darum von Anfang an Ausweis-Prüfung und Herkunft speichern.

**Zweite Erkenntnis:** Die beste **neue** Börsen-Idee ist eine Verbesserung einer bestehenden. Die klassische Kurs-Drift nach Quartalszahlen ist in den USA fast verschwunden. Bewertet man aber den **Text** des Telefongesprächs zu den Quartalszahlen (gute oder schlechte Nachricht), bleibt die Drift auch in neueren Jahren deutlich ([Meursault et al., JFQA 2023](https://cambridge.org/core/journals/journal-of-financial-and-quantitative-analysis/article/peadtxt-postearningsannouncement-drift-using-text/5EB217BB68B5FB054FE38541BAAC4679)). Genau das kann eine KI wie Claude gut.

**Dritte Erkenntnis:** Es gibt jetzt einen echten Vergleichs-Massstab für A&T. Das Halal-KI-Portfolio „Sharia-AIGrowth“ von eToro hat eine öffentliche Monats-Bilanz seit Februar 2024. Laut eToro brachte es 2025 +18,9 % und 2026 bis etwa August +12 bis +14 %. Der grösste Rückgang über ein Jahr war −8,9 % ([eToro](https://www.etoro.com/smartportfolios/sharia-aigrowth/stats)). Die Zahl für 2024 ist teilweise zurückgerechnet und darum weniger verlässlich. Der Autopilot von A&T sollte sich daran messen und nicht nur an SPUS.

---

### 1. Ton des Gesprächs zu den Quartalszahlen bewerten (PEAD.txt)

- **Was:** Nach den Quartalszahlen hält die Firmenleitung ein Telefongespräch mit Analysten (Earnings Call). Die KI liest die Abschrift (Transcript) und bewertet: Klingen die Aussagen besser oder schlechter als erwartet? Nur Aktien mit **klar guter** Bewertung und gleichzeitig positiver Zahlen-Überraschung kommen auf die Merkliste. Gehalten wird einige Wochen. Aktien mit klar schlechtem Ton werden nicht gekauft.
- **Warum halal:** Nur Kauf von Aktien der Halal-Liste mit eigenem Geld. Das Lesen öffentlicher Firmen-Gespräche ist erlaubte Information.
- **Belege:**
  - Meursault, Liang, Routledge & Scanlon (JFQA 2023), Daten ab 2010: Die „Text-Überraschung“ sagt die Kurs-Drift über ein ganzes Jahr besser voraus als die klassische Zahlen-Überraschung. Sie bleibt auch in den letzten Jahren deutlich, in denen die klassische Drift fast null ist ([JFQA](https://cambridge.org/core/journals/journal-of-financial-and-quantitative-analysis/article/peadtxt-postearningsannouncement-drift-using-text/5EB217BB68B5FB054FE38541BAAC4679), [Arbeitspapier Fed Philadelphia](https://www.philadelphiafed.org/-/media/FRBP/Assets/working-papers/2021/wp21-07.pdf)). **Einschränkung:** Der Gewinn ist als Kauf **und** Leerverkauf gerechnet. Wie viel auf die reine Kauf-Seite fällt, war nicht nachprüfbar.
  - Eine Arbeit von 2026 bewertet die Aussagen je nach Sprecher (Chef, Finanzchef) und findet eine klare Vorhersagekraft beim S&P 500, vor Kosten ([arXiv 2604.13260](https://arxiv.org/pdf/2604.13260), nicht begutachtet). Eine Masterarbeit der HEC Montréal (2025) findet, dass die Stimmung im Gespräch **gerade bei reinen Käufen** gut funktioniert ([HEC](https://biblos.hec.ca/biblio/memoires/seguin_benjamin_m2025.pdf)).
- **Gewinn und Risiko:** Kein fester Wert belegt. Als Verbesserung der bestehenden Quartalszahlen-Regel (Platz 9) vielleicht 1 bis 3 % pro Jahr auf diesen Teil des Depots, sehr unsicher. **Gefahr beim Testen:** Eine KI kennt vergangene Kurse aus ihrem Training. Ein Rückblick-Test mit alten Gesprächen wäre darum zu schön („Vorwissen“, look-ahead bias). Nur ab heute vorwärts testen.
- **Automatisierung:** voll, wenn es eine Quelle für Abschriften gibt. Yahoo liefert keine. Möglich sind die Seiten der Firmen (Investor Relations, oft als PDF), kostenlose Zusammenfassungen in den Nachrichten oder ein bezahlter Datendienst. Kosten und Bedingungen vorher prüfen.
- **Bauplan für A&T:**
  - KI-Gehirn: neue Route `/abo/gespraech?symbol=` liefert den Text der letzten Abschrift (Quelle offen, siehe oben).
  - `js/labor.js`, neue Funktion `gespraechsTon(symbol)`: schickt den Text an die gewählte KI (lokal, wegen des Limits) mit der festen Frage „Bewerte von −2 bis +2: Waren die Aussagen besser oder schlechter als die Erwartungen? Antworte nur mit der Zahl und einem Satz Begründung.“ Ergebnis mit Datum speichern.
  - In `pilotPruefung()` (`js/autopilot.js`): Aktien mit Quartalszahlen in den letzten 3 Tagen und Ton ≥ +1 kommen in den Kontext der Morgenprüfung. Ton ≤ −1 ist eine Bremse.
  - `js/labor.js`, `SETUP_GRUPPEN`: neue Gruppe „Gesprächs-Ton“ (gut / neutral / schlecht / unbekannt). 6 Monate nur mitschreiben, dann entscheiden.

### 2. Sperrfrist nach dem Börsengang: kurz vorher nicht kaufen (Bremse)

- **Was:** Nach einem Börsengang (IPO) dürfen die alten Besitzer ihre Aktien meist 180 Tage lang nicht verkaufen (Sperrfrist, englisch Lock-up). Läuft die Frist ab, verkaufen viele, und der Kurs fällt oft. A&T kauft eine Aktie darum nicht in der Zeit von etwa 7 Handelstagen vor bis 2 Tage nach dem Ende der Sperrfrist.
- **Warum halal:** Eine Bremse, kein eigenes Geschäft.
- **Belege:** Field & Hanka (Journal of Finance 2001): −1,5 % in 3 Tagen und dauerhaft 40 % mehr Handel ([IDEAS](https://ideas.repec.org/a/bla/jfinan/v56y2001i2p471-500.html)). Eine Masterarbeit der Aalto-Universität mit 2'428 US-Börsengängen von 2003 bis 2022 findet den Effekt weiterhin, stärker bei Firmen mit Wagniskapital-Gebern ([Aalto](https://aaltodoc.aalto.fi/items/05aae052-991d-4947-8363-6b2a5df9fb89/full)). Erasmus-Arbeit (2000 bis 2020): −0,94 % in den 5 Tagen vorher ([Erasmus](https://thesis.eur.nl/pub/60187/Bachelor-Thesis-Final-Version-498076ll.pdf)).
- **Gewinn und Risiko:** Ein vermiedener Verlust von etwa 1 bis 1,5 % pro betroffenem Kauf. Betrifft nur junge Firmen, also wenige Käufe. Klein, aber fast gratis.
- **Automatisierung:** voll. Die Frist ist nicht immer genau 180 Tage; der erste Handelstag aus dem Kursverlauf ist eine Annäherung.
- **Bauplan für A&T:** `js/strategie.js`, `kaufCheckliste()`: neuer Punkt „Nicht kurz vor Ende der Sperrfrist“. Erster Handelstag = ältester Tag in `/abo/verlauf` (dazu die Route um `range=max` und Rückgabe `ersterTag` ergänzen). Gesperrt, wenn heute zwischen Tag 170 und Tag 185 nach dem ersten Handelstag liegt. Aus „20 Punkte“ werden 21; den Text „20-Punkte-Prüfung“ dann anpassen.

### 3. Neu auf der Scharia-Liste von Malaysia (nur Labor)

- **Was:** Die Börsenaufsicht von Malaysia (Securities Commission, SC) veröffentlicht zweimal im Jahr (Ende Mai und Ende November) die Liste der schariakonformen Aktien. Aktien, die **neu** auf die Liste kommen, können danach von islamischen Fonds gekauft werden. A&T kauft nur **viel gehandelte** Neuaufnahmen kurz nach der Veröffentlichung.
- **Warum halal:** Kauf von Aktien, die gerade als schariakonform bestätigt wurden.
- **Belege:**
  - Qadi, Sharma & Medda („The Price of Permission“, 2026, 25 Listen von November 2013 bis November 2025): In Malaysia hat die Aufnahme einen Preis, aber **nur bei genügend gehandelten Aktien**. In den USA gibt es keinen solchen Effekt, auch nicht nach der Regeländerung von S&P und Dow Jones im September 2023 ([arXiv 2608.12634](https://arxiv.org/pdf/2608.12634), nicht begutachtet).
  - Mazouz, Mohamed & Saadouni (Journal of Business Ethics 2019, 8'250 Aktien, 1999 bis 2012): Aufnahmen in den Dow Jones Islamic Market Index bringen Mehrertrag, Streichungen Minderertrag, stärker in Schwellenländern ([IDEAS](https://ideas.repec.org/a/kap/jbuset/v154y2019i3d10.1007_s10551-016-3389-y.html)). Die genauen Zahlen waren nicht lesbar.
  - Indonesien (ISSI-Index): kein Effekt ([Wahyono 2023](https://doi.org/10.1007/s40821-023-00249-0)).
  - Die S&P-Scharia-Indizes werden monatlich, die Dow-Jones-Islamic-Indizes vierteljährlich überprüft ([S&P DJI](https://www.spglobal.com/spdji/en/documents/additional-material/faq-shariah-indices-methodology.pdf)). **Diese US-Änderungen nicht handeln.**
- **Gewinn und Risiko:** unbekannt. Wenige Ereignisse (zweimal im Jahr), Malaysia-Aktien sind im Übungs-Depot über Yahoo handelbar (`.KL`), kosten aber mehr. Gestrichene Aktien verkauft A&T ohnehin (Halal-Liste).
- **Bauplan für A&T:** `js/halal-welt.js` wird erzeugt (nicht von Hand ändern). Beim nächsten Erzeugen pro malaysischer Aktie das Datum der ersten Aufnahme mitschreiben (`seit`). `js/labor.js`, `SETUP_GRUPPEN`: Gruppe „Neu auf der SC-Liste (unter 60 Tage) / schon länger“. Nur mitschreiben, frühestens nach der Liste von Mai 2027 auswerten. Mindest-Tagesumsatz z. B. USD 2 Mio.

### 4. Ölpreis als verzögertes Signal für Branchen (nur Labor)

- **Was:** Die Börse reagiert auf Ölpreis-Änderungen langsam. Fällt der Ölpreis zwei Wochen lang deutlich, steigen Branchen, die viel Öl verbrauchen (Detailhandel, Autos, Fluggesellschaften, Restaurants), oft erst in den Wochen danach. A&T **liest** den Ölpreis nur und handelt **kein** Öl und keine Futures.
- **Warum halal:** Der Ölpreis ist eine Information. Gekauft werden nur Halal-Aktien.
- **Belege:** Driesprong, Jacobsen & Maat (JFE 2008): Ölpreis-Änderungen sagen die Rendite in 12 von 18 Ländern voraus, mit einigen Tagen Verzögerung; steigt Öl, fallen später die Aktien ([RePEc](https://econpapers.repec.org/RePEc:eee:jfinec:v:89:y:2008:i:2:p:307-327)). Fan & Jahan-Parvar (2012): Etwa ein Fünftel der US-Branchen folgt dem Ölpreis nach 6 bis 10 Handelstagen, nach etwa einem Monat ist der Effekt weg ([CXO](https://www.cxoadvisory.com/fundamental-valuation/prediction-of-industry-level-returns-based-on-oil-price-changes/)). **Gegenbelege:** Seit dem Schiefer-Öl-Boom in den USA schadeten Öl-Schocks den US-Branchen nicht mehr gleich ([RIETI](https://www.rieti.go.jp/jp/publications/dp/19e003.pdf)). Eine Studie mit Daten bis 2015 findet keine Vorhersage mehr für die G7-Länder (nicht nachgeprüft). Für die Golf-Börsen fehlt eine Studie.
- **Gewinn und Risiko:** unsicher, vermutlich klein. Eine langsame Neigung (Gewichtung von Branchen), keine schnelle Strategie.
- **Ein günstiger eigener Test:** Die Golf-Börsen sind am Freitag zu, der Ölpreis bewegt sich aber. Sagt die Freitags-Bewegung den Sonntag in Saudi-Arabien voraus? Das ist mit Yahoo-Kursen schnell zu prüfen (`CL=F` nur lesen, Index `^TASI.SR`).
- **Bauplan für A&T:** KI-Gehirn: `/abo/verlauf?symbol=CL=F` muss funktionieren (Sonderzeichen `=` prüfen). `js/labor.js`, neue Funktion `oelSignal()`: Änderung der letzten 10 Handelstage. `SETUP_GRUPPEN`: Gruppe „Öl 10 Tage gefallen / gestiegen / ruhig“ mit der Branche aus `brancheGenau()`. Wichtig: Der Autopilot darf `CL=F` nie kaufen; `edelmetallDigital()` bzw. die Halal-Liste verhindern das schon, trotzdem in `kaufCheckliste()` keinen Sonderweg bauen.

### 5. Aufnahme in den MSCI-Schwellenländer-Index am Golf und in Asien (nur Labor)

- **Was:** MSCI kündigt Aufnahmen in den Schwellenländer-Index (Emerging Markets) etwa 2 Wochen vor dem Stichtag an. Viele Indexfonds müssen am Stichtag kaufen. A&T kauft angekündigte Halal-Aufnahmen aus Saudi-Arabien, den Emiraten, Malaysia oder Indonesien nach der Ankündigung und verkauft am Stichtag.
- **Belege:** Eine Studie mit 22 entwickelten und 16 Schwellenländern findet Mehrertrag von der Ankündigung bis zum Stichtag, der noch etwa 60 Tage anhält ([EFMA 2017](https://efmaefm.org/0EFMAMEETINGS/EFMA%20ANNUAL%20MEETINGS/2017-Athens/papers/EFMA2017_0077_fullpaper.pdf)). Einzelfälle: Bei Saudi-Arabien 2019 lief der Kurs vorher schon stark, bei Kuwait 2020 nicht. Keine saubere Studie für den Golf gefunden. Beim S&P 500 ist ein solcher Effekt seit 2010 fast weg (7. Dezember).
- **Gewinn und Risiko:** unbekannt. Kurze Haltedauer (2 Wochen) passt schlecht zum Steuer-Schutz (Platz 1). Darum nur im Übungs-Depot.
- **Bauplan für A&T:** MSCI veröffentlicht die Überprüfungen im Februar, Mai, August und November. Für den Anfang reicht eine von Hand gepflegte Liste `INDEX_EREIGNISSE = [{ symbol, angekuendigt, stichtag }]` in `js/labor.js`, Auswertung über `SETUP_GRUPPEN`.

### 6. Kleine Halal-ETFs nur bei kleiner Spanne kaufen (Kosten-Bremse)

- **Was:** Kleine ETFs wie SPWO, UMMA, SPSK oder MNZL werden wenig gehandelt. Die Spanne zwischen Kauf- und Verkaufspreis (Spread) und die Abweichung vom Inhaltswert (NAV) können dort grösser sein. A&T kauft sie nur mit Limit und nur, wenn die Spanne klein ist.
- **Belege:** Petajisto (Financial Analysts Journal 2017): Abweichungen vom Inhaltswert liegen meist innerhalb von 1 bis 2 %, am grössten bei internationalen und wenig gehandelten ETFs ([CFA Institute](https://rpc.cfainstitute.org/research/financial-analysts-journal/2017/inefficiencies-in-the-pricing-of-exchange-traded-funds)). Die Abweichung halbiert sich aber in weniger als einem halben Tag ([Fed 2020](https://www.federalreserve.gov/econres/feds/files/2020097pap.pdf)). **Darum keine eigene Strategie**, nur eine Bremse. SPUS und HLAL weichen meist nur etwa ±0,05 % ab; bei HLAL wurde einmal eine Spanne von etwa 0,34 % gesehen ([ETF Central](https://www.etfcentral.com/compare-etfs/SPUS-vs-HLAL), einzelne Momentaufnahme).
- **Gewinn und Risiko:** Gespart werden je Kauf etwa 0,1 bis 0,3 %. Bei Kern-Käufen und beim Sukuk-Parkplatz lohnt sich das.
- **Bauplan für A&T:** KI-Gehirn: `/abo/kurs` um Geld- und Briefkurs (`bid`, `ask`) ergänzen, falls Yahoo sie liefert. `js/depot.js`, `orderRegeln()`: Bei Symbolen aus `HALAL_ETF_UNIVERSUM` Kauf nur, wenn `(ask − bid) / kurs ≤ 0,2 %`; sonst Limit-Auftrag beim Mittelkurs vormerken und in der nächsten Runde erneut prüfen.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Analysten-Hochstufungen und -Herabstufungen:** Die Kurs-Drift danach war von 2003 bis 2010 nicht mehr von null verschieden ([Altınkılıç, Hansen & Ye, JFE 2016](https://econpapers.repec.org/RePEc:eee:jfinec:v:119:y:2016:i:2:p:371-398)). Die Reaktion kommt innerhalb von etwa 30 Minuten ([Bradley et al., JF 2014](https://ideas.repec.org/a/bla/jfinan/v69y2014i2p645-673.html)), zu schnell für A&T.
- **Quartalszahlen am Freitag** (Anleger sind abgelenkt): Der Effekt kommt vor allem davon, welche Firmen am Freitag berichten ([Michaely, Rubin & Vedrashko 2016](https://ideas.repec.org/a/eee/jaecon/v62y2016i1p24-45.html)). In Europa und Japan nach 2023 kein Wochentags-Effekt.
- **Aktienrückkäufe in den USA:** Die langsame Kurs-Drift nach der Ankündigung ist in neueren Daten weitgehend verschwunden ([Fu & Huang, JFQA](https://cambridge.org/core/services/aop-cambridge-core/content/view/3A0AA39EF30BB41483794352CDB40BAC/S0022109017000084a.pdf/timing_and_source_of_longrun_returns_following_repurchases.pdf)). In Japan und Asien ist er noch messbar (Masterarbeit Uni Zürich, [Merlin](https://www.merlin.uzh.ch/publication/show/23577)), die Daten (TDnet) liefert Yahoo aber nicht. Später prüfen.
- **Nordwärts-Geldflüsse nach China:** Die Börse Hongkong veröffentlicht die Flüsse seit dem 13. Mai 2024 nicht mehr laufend ([HKEX](https://www.hkex.com.hk/News/Market-Communications/2024/2404122news)).
- **52-Wochen-Tief:** Der Gewinn lag bei den kleinsten Firmen, die A&T nicht handeln kann; andere Studien finden das Gegenteil ([CXO](https://www.cxoadvisory.com/technical-trading/trading-after-52-week-highs-and-lows/)).
- **Reform der Börse Tokio** (Firmen mit tiefem Kurs-Buchwert-Verhältnis): Die Neubewertung kam 2023/24 und ist wohl vorbei ([ECGI](https://www.ecgi.global/publications/working-papers/investor-repricing-of-chronic-undervaluation-evidence-from-the-tokyo)).
- **Handelsunterbrüche und Investoren-Konferenzen:** danach eher fallende Kurse, nur als Bremse denkbar.

### Konkurrenz und offene Fragen: was neu ist

1. **eToro „Sharia-AIGrowth“** (KI von Arabesque, 34 Aktien, seit Februar 2024): der einzige Halal-KI-Topf mit öffentlicher Monats-Bilanz (Zahlen oben). **Für A&T:** in `js/autopilot.js`, `testAuswertung()`, einen zweiten Vergleich neben `VERGLEICH_ETF` anzeigen (Monatswerte von Hand eintragen, da eToro keine freie Schnittstelle hat).
2. **Robinhood „Agentic Trading“** (seit 27. Mai 2026): Fremde KI-Assistenten handeln über MCP, aber nur in einem **eigenen, getrennten Konto**, mit einer Meldung bei jedem Trade und einem Pause-Knopf ([Robinhood](https://robinhood.com/us/en/newsroom/robinhood-is-now-open-to-agents/)). Keine Gewinnzahlen. **Für A&T im Echthandel übernehmen:** ein eigenes „KI-Budget“, Meldung pro Trade, Pause-Knopf.
3. **Musaffa** hat seit Februar 2026 einen eigenen Broker (über Alpaca) für US-Aktien: Prüfung und Handel an einem Ort ([Business Wire](https://www.businesswire.com/news/home/20260226409179/en)). Für die Schweiz nicht bestätigt.
4. **Composer:** Eigene Strategie-Seiten widersprechen der Werbung. „Holy KMLM 2026“ steht 2026 bei −67,5 %, eine Strategie mit angeblich 189 % pro Jahr „ausserhalb der Testdaten“ steht 2026 bei −10 % ([Composer](https://www.composer.trade/trading-strategies/holy-kmlm-2026-edition-1Jp1y6yJyMox6MXtuzUs)). Ein klares Beispiel für **Überanpassung** (eine Regel passt perfekt auf die Vergangenheit und versagt danach). Lehre für das Labor: Regeln mit wenigen Stellschrauben, nur vorwärts bewerten.
5. **Copy-Trading:** Eine Studie (2025) zeigt, dass Leute nach Beliebtheit kopieren, und Beliebtheit hängt kaum mit Leistung zusammen ([arXiv 2507.01817](https://www.arxiv.org/pdf/2507.01817)). Bestätigt den Verzicht. Im Labor Regeln immer nach Gewinn **im Verhältnis zum Risiko** ordnen, nie nach Trefferquote allein.
6. **Public „Generated Assets“** (KI baut aus einem Satz einen eigenen Index, 0,49 % Gebühr pro Jahr): keine unabhängigen Echtgeld-Zahlen ([Public](https://public.com/get/generated-assets)).
7. **Sarwa** (Emirate): Halal-Portfolios aus iShares-Islamic-ETFs, 0,5 bis 0,85 % Gebühr pro Jahr; die angegebenen 9,8 % pro Jahr ohne Zeitraum. **Wahed UK** „Very Aggressive“: 10 % pro Jahr über 5 Jahre (Februar 2021 bis Januar 2026) ([Wahed](https://www.wahed.com/uk/investing/portfolio/very-aggressive)). **Hejaz** (Australien), **Kestrl** (UK): nichts Neues mit Belegen. **Islamicly** bietet „digitales Gold“ an, das verletzt die Regeln des Nutzers. **Pionex** handelt Aktien-Token (keine echten Aktien) und bietet Hebel an: nicht halal. **Trade Republic** ist in der Schweiz weiterhin nicht verfügbar. **Alpaca** für Nicht-US-Kunden weiter nur auf Einladung; die EU-Zulassung gilt nicht für die Schweiz.
8. **Offene Frage Sukuk-ETFs (Platz 3):**
   - Für **SPSK** nennt eine Drittseite Raqaba als Scharia-Berater mit jährlicher Prüfung nach AAOIFI ([HalalWallet](https://www.halalwallet.us/providers/spfunds/sp-funds-dow-jones-global-sukuk-etf)), nicht im Prospekt bestätigt.
   - Für **iShares SKUK** (SIX) nennt keine gefundene BlackRock-Seite ein Scharia-Gremium. Im Prospekt nachlesen ([Prospekt](https://blackrock.com/uk/literature/prospectus/ishares-ii-plc-prospectus-supplement-en.pdf)).
   - Der **HSBC Global Sukuk UCITS ETF** (London, `HBKU`, Kosten 0,37 bis 0,40 %) folgt dem FTSE IdealRatings Sukuk Index, die Prüfstelle ist also benannt ([justETF](https://www.justetf.com/uk/etf-profile.html?isin=IE000E8WZD37)). **Darum als erste Wahl für den Parkplatz vorschlagen**, sofern Yahoo Kurse liefert.
   - Die neue AAOIFI-Norm 62 (echtes Eigentum an den Vermögenswerten) ist weiterhin nur ein **Entwurf**; die Einführung wurde im November 2025 verschoben ([Enterprise](https://enterpriseam.com/uae/2025/11/20/aaoifi-delays-standard-62-rollout-amid-growing-concerns-over-its-appeal-to-markets/)). Die Frage bleibt also Ansichtssache der Gelehrten.
   - Yahoo-Kürzel: `SKUK.SW` sehr wahrscheinlich, `HBKU.L` gehört zum HSBC-Sukuk-ETF, `9403.SR` nicht bestätigt. Live in der App testen.
9. **Offene Frage IBKR gegen Saxo Schweiz** (Platz 2):

   | | IBKR | Saxo Schweiz |
   | --- | --- | --- |
   | Depotgebühr | keine | keine |
   | Geldwechsel | etwa 0,002 % (mindestens USD 2) | 0,25 % |
   | US-Aktien | ab USD 0,35 pro Auftrag (gestaffelt) | 0,08 %, mindestens USD 1 |
   | SIX-Aktien | 0,05 %, mindestens CHF 1,50, plus etwa CHF 1,38 Börsengebühren | 0,08 %, mindestens CHF 3 |
   | Umsatzabgabe (Schweizer Stempelsteuer) | keine (ausländischer Broker) | 0,075 % (Schweizer Titel) bzw. 0,15 % (ausländische) |
   | Saudi-Arabien | über SNB Capital möglich, Gebühr nicht gefunden | nicht bestätigt |
   | Indonesien | nicht bestätigt | keine neuen Kunden seit Juli 2024 |

   Quellen: [The Poor Swiss](https://thepoorswiss.com/saxo-vs-interactive-brokers/), [moneyland](https://www.moneyland.ch/en/saxo-bank/online-trading/online-trading), [IBKR Tadawul](https://www.interactivebrokers.com/support/faq/content/trade-stocks-saudi-exchange-tadawul-670251309). **Ergebnis:** Für einen Autopiloten mit vielen Käufen an vielen Börsen ist IBKR klar günstiger, vor allem wegen Geldwechsel und Stempelsteuer.
10. **Offene Frage Steuer (Platz 1):** Kreisschreiben Nr. 36 der ESTV (2012) gilt weiterhin. Kein gewerbsmässiger Handel liegt sicher vor, wenn **alle fünf** Punkte erfüllt sind: Haltedauer mindestens 6 Monate; Käufe und Verkäufe zusammen höchstens 5-mal das Vermögen am Jahresanfang; kein geliehenes Geld (oder Erträge höher als Schuldzinsen); Derivate nur zur Absicherung; Kursgewinne unter 50 % des Einkommens (der letzte Punkt diese Nacht nicht im Original bestätigt). Ein Bundesgerichts-Urteil vom 19. Mai 2026 (9C_325/2025, nur aus einem Beobachter-Bericht) lehnte den Antrag eines Ehepaars ab, als gewerbsmässig zu gelten, um Verluste abzuziehen ([Beobachter](https://www.beobachter.ch/geld/ehepaar-darf-millionen-borsenverluste-nicht-von-den-steuern-abziehen-955332)). Ein Urteil speziell zu Handels-Bots gibt es nicht. Der Kanton Thurgau führt seine Praxis seit September 2026 auch für Gold, Devisen und Krypto ([Steuerpraxis TG](https://steuerpraxis.tg.ch/steuerpraxis/2026-09/stp-20-nr-2-gewerbsmassiger-handel-mit-wertschriften-gold-devisen-oder-kryptowahrungen)).

---

### Ausserhalb der Börse

**Zuerst:** Die Anmeldung als Trödelgewerbe (siehe oben) gilt für alles hier. Ausserdem neu als Einkaufsquelle: **eGant**, die laufenden Online-Versteigerungen des Betreibungs- und Konkursamts Basel-Stadt, auch Elektronik und Haushaltsgeräte, ohne Garantie ([bs.ch](https://www.bs.ch/gerichte-judikative/betreibungs-und-konkursamt/versteigerung-und-verkauf)). Bei Einkäufen im Ausland gilt seit 1. Januar 2025: Ab CHF 150 Warenwert ist die Mehrwertsteuer auf dem ganzen Betrag fällig ([BAZG](https://www.bazg.admin.ch/de/wertfreigrenze-mehrwertsteuer-einreise-150-franken)).

**Boykott-Ergänzung:** Siemens steht auf der Liste der Konsum-Boykott-Prioritäten von BDS, zusammen mit HP, Dell, Intel, AXA, Carrefour, Chevron, Teva, SodaStream, Reebok, Disney+ und RE/MAX ([Outlook India](https://www.outlookindia.com/international/three-years-after-october-7-how-bds-and-israeli-product-boycott-reached-mainstream-consumers)). Gegen **Keysight** (Messgeräte) gibt es Aktionen wegen Lieferungen an die israelische Armee ([The Canary](https://www.thecanary.co/uk/news/2026/01/23/direct-action-targets-keysight-technologies-over-israeli-arms/)). Beide nicht handeln. Vor der nächsten Version mit der `BOYKOTT`-Liste in `js/depot.js` abgleichen (nur prüfen, diese Nacht kein App-Code).

#### 7. Siebträger-Espressomaschinen und Mühlen instand stellen

- **Was:** Hochwertige Siebträger-Maschinen (Rocket, ECM, Profitec, Lelit) und Mühlen (Eureka, Mahlkönig) kaufen, die verkalkt, defekt oder schlecht inseriert sind. Dichtung der Brühgruppe ersetzen, entkalken, reinigen, gut fotografieren, verkaufen. Ähnlich wie die Jura-Idee vom 6. Dezember, aber mit höheren Preisen und einfacherer Technik (weniger Elektronik).
- **Warum halal:** Kaufen, reparieren, ehrlich beschreiben (inklusive der Reparaturen). Für Rocket, ECM, Profitec, Lelit und Eureka keine Boykott-Erwähnung gefunden. La Marzocco gehört zu 88 % De'Longhi ([Daily Coffee News](https://dailycoffeenews.com/2026/10/23/delonghi-boosts-ownership-of-la-marzocco-and-eversys-business-to-88/)), auch dort nichts gefunden. Vor dem Start mit der Boycat-App prüfen.
- **Belege:**
  - Rocket Appartamento mit Faustino-Mühle und Zubehör: **verkauft** für CHF 999 auf Ricardo ([Ricardo](https://www.ricardo.ch/de/a/rocket-appartamento-faustino-muehle-barista-set-1312338674/)).
  - ECM Synchronika: Angebote CHF 1'950 (Tutti) und CHF 2'250 (Ricardo), neu CHF 3'290 ([Tutti](https://www.tutti.ch/de/vi/ecm-synchronika-with-flow-control/79375233), [Blaser](https://blasercafe.ch/en/espresso-machines/ecm-synchronika-espresso-machine)).
  - Digitec verkauft selbst gebrauchte Mühlen: Eureka Specialita CHF 499 statt 549, Silenzio CHF 288 statt 449 ([Digitec](https://www.digitec.ch/en/s1/product/eureka-mignon-specialita-eu-plug-coffee-grinders-11066564)).
  - **Gegenstimme:** Eine Fachperson im Forum Home-Barista hält das Instandstellen mit Gewinn für „ziemlich schwierig“ ([Home-Barista](https://www.home-barista.com/advice/how-much-should-i-pay-for-this-broken-rancilio-classe-8-one-group-t66443.html)). Die Ratgeber mit „40 bis 150 % Marge“ stammen von einem App-Anbieter ohne Daten.
- **Gewinn und Risiko:** Grobe Schätzung: **CHF 150 bis 500 pro Maschine**, 3 bis 6 Stunden Arbeit, Kapital CHF 500 bis 2'000 pro Stück, Geld in 1 bis 3 Wochen. Risiken: Kessel unter Druck und Strom. Nach der Niederspannungs-Verordnung (NEV) dürfen nur sichere Geräte verkauft werden ([ESTI](https://www.esti.admin.ch/en/topics/electrical-products/market-surveillance)). Wer das nicht sicher prüfen kann, lässt Kessel- und Elektroarbeiten von einem Fachgeschäft machen. Versteckte Schäden.
- **Automatisierung:** gespeicherte Suchen auf Modellnamen plus „defekt“ oder „entkalken“ (eBay offiziell mit E-Mail und Push; bei Ricardo und Tutti in der App prüfen). Rechnen voll. Rest Handarbeit.
- **Bauplan für A&T:** In der geplanten Datei `js/occasion.js` Einträge in `EINKAUF_LIMITEN` (7. Dezember) für Rocket Appartamento, ECM Synchronika, Profitec Pro 700, Eureka Specialita. Prüfliste: Druck am Manometer, Dichtung der Brühgruppe, Kalk im Kessel, Pumpe, Erdung, Kaufbeleg.

#### 8. Labor- und Messgeräte aus Auflösungen und Versteigerungen

- **Was:** Oszilloskope (Rohde & Schwarz, Tektronix) und Analysenwaagen (Mettler-Toledo) aus Firmen-Auflösungen und Konkurs-Versteigerungen kaufen und an Werkstätten, Schulen und Bastler verkaufen.
- **Warum halal:** Kaufen, besitzen, ehrlich beschreiben, besonders den Prüfzustand. **Keysight nicht handeln** (siehe Boykott-Ergänzung). Rohde & Schwarz hat eine Tochter in Israel, aber keine Kampagne gefunden; Mettler-Toledo hat nur ein Verkaufsbüro dort. Beide mit Boycat prüfen.
- **Belege:** Rohde & Schwarz RTB2004 mit Optionen **verkauft** für 2'750 Euro (eBay.de, ein einzelner Verkauf, [eBay](https://www.ebay.de/itm/297084857731)). Mettler-Waagen XS205 und XPE205 als Angebote 3'200 bis 3'500 Dollar. Tektronix TBS1052B gebraucht etwa 319 Dollar statt 777 neu (Angebot).
- **Gewinn und Risiko:** pro Stück oft mehrere hundert Franken, aber das Angebot ist unregelmässig. „Ungeprüft“ verkaufte Geräte verlieren stark an Wert; ohne Kalibrierung keine Zusage zur Genauigkeit machen ([Keysight-Ratgeber](https://www.keysight.com/used/fi/en/knowledge/guides/used-oscilloscope-buying-guide)). Kapital CHF 500 bis 3'000.
- **Automatisierung:** Suchabos auf Modellnummern bei Troostwijk, Surplex, eGant und Ricardo, Rest Handarbeit mit Fachwissen.
- **Bauplan für A&T:** nur Einträge in `EINKAUF_LIMITEN`, dazu in der Boykott-Prüfung von `js/occasion.js` die Marken Keysight und Siemens sperren.

#### 9. Thule-Chariot-Veloanhänger (Saisonhandel)

- **Was:** Kinder-Veloanhänger im Winter kaufen (November bis Februar) und im Frühling verkaufen (März bis Juni).
- **Warum halal:** Kaufen, besitzen, ehrlich beschreiben. Für Thule keine Boykott-Erwähnung gefunden.
- **Belege (meist Angebote):** Chariot Cross 2 auf Ricardo: Gebot CHF 519, Sofortkauf CHF 799 ([Ricardo](https://www.ricardo.ch/de/a/thule-chariot-cross-2-skis-accessories-1328457108/)). Chariot Sport 2 auf Tutti CHF 750 bis 999. Chariot CX1 auf eBay.de **verkauft** für 449 Euro. Eine Studie zu Saison-Preisen bei Gebrauchtem gibt es nicht, nur Erfahrungsberichte.
- **Gewinn und Risiko:** grob CHF 80 bis 200 pro Anhänger, etwa 2 Stunden, Kapital CHF 400 bis 800 pro Stück. Sperrig, Lagerplatz nötig, Versand teuer (Abholung bevorzugen). Unterschied zur verworfenen Saison-Arbitrage mit Velos und Ski (5. Dezember): kleinerer, einheitlicher Markt, wenige Modelle. Trotzdem: Wenn der Frühling keinen Aufpreis bringt, bleibt nur ein kleiner Gewinn.
- **Bauplan für A&T:** `EINKAUF_LIMITEN` mit Feld `saison: { kaufen: [11, 12, 1, 2], verkaufen: [3, 4, 5, 6] }`; `hoechstpreis()` zieht ausserhalb der Kauf-Monate nichts vor.

#### 10. Märklin-Sammlungen aus Nachlässen, einzeln verkaufen (nur mit Geduld)

- **Was:** Ganze Modellbahn-Sammlungen kaufen und Loks und Wagen einzeln verkaufen. Schweizer Modelle (SBB) erzielen höhere Preise.
- **Belege:** Märklin Ae 6/6 analog auf Ricardo CHF 89 bis 120, digital (mfx) CHF 255 bis 300 (Angebote und Gebote, [Ricardo](https://www.ricardo.ch/de/s/m%C3%A4rklin%20ae%206%2F6/)). Wie viel Händler für Sammlungen zahlen, war nicht zu finden. Der Umsatz von Märklin sank 2024/25 auf 119,2 Mio. Euro, die Käufer werden älter ([drweb](https://www.drweb.de/maerklin/)).
- **Gewinn und Risiko:** Gewinn pro Stunde tief bis mittel: viele billige Teile, jedes muss getestet und fotografiert werden. Schrumpfender Markt. Für Märklin und den Besitzer Simba Dickie keine Boykott-Erwähnung gefunden.
- **Automatisierung:** Dieser Fall eignet sich am besten für **automatisches Inserieren**: Jede Lok hat eine Artikelnummer, daraus lassen sich Titel und Beschreibung als Vorlage erzeugen. Das Hochladen bleibt Handarbeit, weil Ricardo eine Partner-ID für die Schnittstelle verlangt.
- **Bauplan für A&T:** `js/occasion.js`, Funktion `inseratVorlage(artikelnummer, zustand)`: erzeugt Titel und ehrliche Beschreibung (Zustand, getestet ja/nein, digital/analog) zum Kopieren.

#### Ramadan 2027: Saisonhandel nur als kleine Ergänzung

Der Ramadan beginnt voraussichtlich am **Montag, 8. Februar 2027** ([HalalTrip](https://www.halaltrip.com/prayer-tools/prayer-times/switzerland/zurich/ramadan)). Wer Ware verkaufen will, muss jetzt bestellen.
- **Datteln:** Etwa die Hälfte der Medjool-Datteln weltweit stammt aus Israel, oft mit Herkunft „Westjordanland“ oder „Jordantal“ beschriftet ([Ethical Consumer](https://www.ethicalconsumer.org/food-drink/Palestine-Israel-dates)). Nur mit belegter palästinensischer (z. B. Zaytoun) oder tunesischer Herkunft. Wer Lebensmittel einführt und verkauft, braucht eine eigene, schriftliche Selbstkontrolle ([BLV-Merkblatt Onlinehandel](https://www.blv.admin.ch/dam/blv/de/dokumente/lebensmittel-und-ernaehrung/lebensmittelsicherheit/verantwortlichkeiten/infoblatt-onlinehandel-lebensmittel.pdf.download.pdf/Informationsblatt%20f%C3%BCr%20den%20Onlinehandel%20mit%20Lebensmitteln.pdf)). Zoll pro Herkunft im Zolltarif (Tares) prüfen.
- **Gebetsteppiche und Dekoration:** Seit 2024 kein Industriezoll mehr, nur 8,1 % Einfuhr-Mehrwertsteuer ([SECO](https://www.seco.admin.ch/de/aufhebung-industriezoelle)). Einkauf 2 bis 12 Dollar, Angebote auf eBay.de 21 bis 35 Euro. Aber Aldi, Action und Kaufland verkaufen inzwischen günstige Ramadan-Ware ([echo24](https://www.echo24.de/welt/ramadan-halbmonde-neben-osterhasen-wie-der-handel-mit-muslimischer-deko-boomt-zr-94179884.html)).
- **Urteil:** eine Saison pro Jahr, wenig automatisierbar, nach Versand und Gebühren kleine Marge. Nur sinnvoll, wenn der Nutzer ohnehin in der Gemeinschaft verkauft (z. B. über eine Moschee, mit deren Erlaubnis).

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Industrie-Steuerungen (SPS-Module) | Einzelteile bringen wenig (Beckhoff EL1008 **verkauft** für 14 Euro, [eBay](https://www.ebay.de/itm/388432240320)), Fälschungen als „neu“ im Umlauf ([Rockwell](https://www.rockwellautomation.com/en-gb/sales/unauthorized-products.html)), Siemens ist Boykott-Ziel. Höchstens ganze Posten aus Auflösungen. |
| woom-Kindervelos | Behalten 70 bis 85 % des Neupreises ([velocorner](https://velocorner.ch/en/used-2024-woom-woom-4-626907)), woom kauft selbst zurück (70 % bar oder 100 % als Gutschein, [woom](https://woom.com/en_US/where-can-i-find-a-used-woom-bike)). Kein Abstand zum Verdienen. |
| Stokke Tripp Trapp | **verkauft** für 59 bis 150 Euro, sperrig, Marge sehr klein. |
| Garmin-Uhren | Verlieren schnell und vorhersehbar an Wert (etwa 64 % nach einem Jahr, [the5krunner](https://the5krunner.com/2026/09/01/garmin-resale-value/)). Gewinn nur bei Fehlpreisen. |
| Nintendo Switch 2 | Neu CHF 499 bei Digitec, gebraucht 350 bis 419 Euro (Angebote). Kein Abstand. |
| Tonies-Figuren | Mittlerer Angebotspreis etwa 12 Euro ([monsterdealz](https://www.monsterdealz.de/magazin/tonies-gebraucht)), nur seltene Figuren lohnen sich. |

**Werkzeuge der Plattformen (neu geprüft):** eBay hat gespeicherte Suchen mit E-Mail und Push ([eBay](https://www.ebay.de/help/buying/search-tips/saved-searches?id=4051)). Mit der Sell Inventory API (Schnittstelle zum Inserieren) kann man automatisch inserieren; dafür braucht man ein Entwickler-Konto und hinterlegte Regeln für Zahlung, Versand und Rückgabe, Privatkonten sind nicht ausdrücklich ausgeschlossen ([eBay](https://developer.ebay.com/api-docs/sell/inventory/static/overview.html)). Ricardo verlangt für die Schnittstelle eine Partner-ID ([Ricardo](https://help.ricardo.ch/hc/fr/articles/115002970729-How-to-start-quickly)); laut einem Anbieter nur mit einem bezahlten Pro-Shop und Handelsregister-Eintrag (nicht bestätigt). Seit 1. April 2026 gibt Ricardo bis zu 30 % Rabatt auf die Verkaufsgebühr ([Ricardo](https://help.ricardo.ch/hc/en-ch/articles/26398881565084-Discounts-on-the-selling-fee)); den Wert in `ausstiegsRechner` später anpassen.

### Für die nächste Nacht offen

- Eine bezahlbare, erlaubte Quelle für Abschriften der Quartalsgespräche finden (Kosten, Nutzungsbedingungen, Sprachen).
- Im Prospekt von iShares SKUK und SP Funds SPSK das Scharia-Gremium nachlesen; Yahoo-Kürzel `SKUK.SW`, `HBKU.L`, `9403.SR` live in der App testen.
- IBKR-Gebühren für Tadawul und Bursa Malaysia im Original.
- Kreisschreiben 36, Punkt 5 (50-%-Regel) im Original bestätigen.
- Aktienrückkäufe in Japan: Ergebnis der vorregistrierten Studie von 2025 ([Pacific-Basin Finance Journal 91](https://ideas.repec.org/a/eee/pacfin/v91y2025ics0927538x25000034.html)) und eine Datenquelle für TDnet.
- Ausserhalb: verkaufte Preise für Siebträger-Maschinen auf Ricardo selbst ansehen; ob Ricardo und Tutti Suchabos mit Push haben; Anmeldung als Trödelgewerbe beim Einwohneramt Basel-Stadt klären (ab welchem Umfang „gewerbsmässig“).
- Weiterhin offen: Netzwerk-Freigabe für finance.yahoo.com, sec.gov, arxiv.org, nber.org, interactivebrokers.com, estv.admin.ch.

---

## Nacht vom 7. Dezember 2026 (sechste Suche)

Rund 160 Suchen in drei getrennten Durchgängen: neue Börsen-Strategien (Journal of Finance, JFE, RFS, JFQA, NBER, SSRN, arXiv, CXO Advisory, Quantpedia), Konkurrenz (Musaffa, Zoya, Manzil, Wahed, Islamicly, Halvestor, StashAway, Robinhood, Trade Ideas, Tickeron, Collective2, IBKR, Saxo, Swissquote, Alpaca, Vanguard, Morningstar, SEC) und neue Nischen ausserhalb der Börse (Ricardo, Tutti, eBay, Vorwerk, Shimano, Sennheiser, Arc'teryx, Freitag, BAZL, Adobe Stock, Shutterstock).

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk fast **keine Seite** zum Öffnen zu (unter anderem alphaarchitect.com, cxoadvisory.com, robinhood.com, aaii.com). Alle Zahlen stammen aus den Zusammenfassungen der Suchergebnisse. Die Links führen zu den richtigen Seiten, die Zahlen sind **vor dem Bauen im Original nachzuprüfen**. Preise von Ricardo und eBay sind meist **Angebote, keine Verkäufe**, ausser wo „verkauft“ steht.

**App-Code:** Seit gestern unverändert (A&T 5.31).

### Wichtigste Erkenntnis zuerst

**Ungenutztes Bargeld ist heute verlorener Gewinn.** Das Übungs-Depot hält oft einen grossen Teil in Bargeld, weil die 20-Punkte-Prüfung zu Recht wenig Käufe erlaubt. Ein Sukuk-ETF bringt auf diesem Geld laut den Anbietern zurzeit etwa 4 bis 5 % Ausschüttung im Jahr, nach Kosten und Kursschwankung realistisch 3 bis 4 %. Das ist kein „Vorteil“ gegenüber dem Markt, aber der sicherste Gewinn, den diese Nacht gefunden hat. **Vorher muss der Nutzer mit einem Gelehrten klären, ob Sukuk für ihn erlaubt sind** (siehe Nummer 1).

Zweite Erkenntnis: **Kein Konkurrent belegt mit geprüften Echtgeld-Zahlen, dass sein Bot mehr Gewinn bringt.** Robinhood Strategies lag nach Kosten 0,5 Prozentpunkte **hinter** dem S&P 500. Belegt sind nur kleine Vorteile: weniger Panik-Handel, Rebalancing mit Schwelle, tiefe Kosten. Das bestätigt den Kurs der letzten Nächte.

Dritte Erkenntnis: Für den Handel ausserhalb der Börse gibt es **keine offene Schnittstelle für verkaufte Preise** (eBay nur für zugelassene Firmen, Ricardo nur für Partner, Tutti gar keine). Die Preis-Tabellen in A&T muss der Nutzer darum selbst aus „verkauft“-Suchen füllen.

---

### 1. Sukuk-Parkplatz: ungenutztes Bargeld in einen Sukuk-ETF legen

- **Was:** Bargeld, das der Autopilot voraussichtlich länger als 30 Tage nicht braucht, kauft einen Sukuk-ETF. Sukuk sind islamische Zertifikate: Der Anleger besitzt einen Anteil an einem Vermögen (z. B. Gebäude, Flugzeuge) und erhält einen Anteil an dessen Miete oder Gewinn, statt Zins auf ein Darlehen. Braucht der Autopilot Geld, verkauft er den ETF wieder.
- **Warum halal (mit Vorbehalt):** Die ETFs halten nur Sukuk und lassen sich von einem Scharia-Gremium nach den Regeln der AAOIFI (internationale Fachstelle für islamische Finanzen) prüfen. Kein Hebel, kein Kredit, Kauf mit eigenem Geld. **Aber:** Manche Sukuk sind wirtschaftlich fast wie eine Anleihe gebaut. Mufti Taqi Usmani kritisierte 2007/2008 öffentlich, ein grosser Teil der damaligen Sukuk sei nicht korrekt (aus eigenem Wissen, diese Nacht nicht nachgeprüft). Ein Hinweis der Finanz-Aufsicht von Hongkong warnt, dass nicht jeder Sukuk-ETF selbst zertifiziert ist ([IFEC](https://www.ifec.org.hk/web/en/blog/2025/05/sukuk-etf.page)). Darum: **Entscheid beim Nutzer und seinem Gelehrten.** A&T zeigt den Scharia-Status mit Quelle an und schaltet den Parkplatz nur auf Wunsch ein.
- **Belege (Anbieter-Angaben, Stand Ende November / Anfang Dezember 2026):**

  | ETF | Börse, Kürzel | Kosten pro Jahr | Rendite | Hinweis |
  | --- | --- | --- | --- | --- |
  | SP Funds Dow Jones Global Sukuk | NYSE Arca, `SPSK` (schon im `HALAL_ETF_UNIVERSUM`) | 0,50 % | 30-Tage-SEC-Rendite (Ertrag der letzten 30 Tage aufs Jahr gerechnet) etwa 4,4 bis 4,6 % | seit Jahresbeginn 2026 Gesamtrendite etwa −1,3 bis −1,8 %, weil die Kurse fielen ([Yahoo](https://finance.yahoo.com/quote/SPSK/performance/), [SoFi](https://www.sofi.com/invest/stock/SPSK/)) |
  | iShares $ Sukuk UCITS ETF | SIX und Euronext Amsterdam, `SKUK` (ISIN IE000929U2U9) | 0,40 % | Ausschüttung etwa 4,9 % | Duration 4,02 (Mass für die Zinsempfindlichkeit: steigen die Marktrenditen um 1 Prozentpunkt, fällt der Kurs um etwa 4 %) ([iShares Schweiz](https://www.ishares.com/ch/individual/en/products/333903/ishares-sukuk-ucits-etf)) |
  | HSBC Global Sukuk UCITS ETF | London, `HBKU.L` (USD) | 0,37 bis 0,50 % | keine Zahl gefunden | Kürzel in den Quellen widersprüchlich ([justETF](https://www.justetf.com/uk/etf-profile.html?isin=IE000E8WZD37), [ETF Stream](https://www.etfstream.com/articles/hsbc-am-launches-europe-s-first-sukuk-etf)) |
  | Albilad Saudi Sovereign Sukuk ETF | Tadawul `9403` | 0,07 % | etwa 3,5 % | nur Staats-Sukuk von Saudi-Arabien, in Rial ([stockanalysis](https://stockanalysis.com/quote/tadawul/9403/)) |

  Die Yahoo-Kürzel `SKUK.SW`, `SKUK.AS`, `HBKU.L` und `9403.SR` sind **nicht geprüft**.
- **Gewinn und Risiko:** Realistisch netto 3 bis 4 % pro Jahr auf das geparkte Geld, in einzelnen Jahren auch leicht im Minus (wie 2026 bisher beim Kurs). Beispiel (eigene Rechnung): Liegen im Schnitt USD 30'000 der 100'000 Übungsgeld als Bargeld herum, wären das etwa USD 900 bis 1'200 im Jahr. Ein Kauf und Verkauf kostet etwa 0,1 bis 0,3 %, also so viel wie 1 bis 3 Wochen Ertrag. Darum **mindestens 30 Tage parken**. Risiken: Kursverlust, wenn die Marktrenditen steigen; Ausfall einzelner Herausgeber (vor allem Golfstaaten, Indonesien, Malaysia, Türkei); für Franken-Anleger Dollar-Risiko. Für Kunden in der Schweiz sind US-ETFs wie SPSK bei manchen Brokern gesperrt (fehlendes Basisinformationsblatt), dann bleibt `SKUK` an der SIX.
- **Automatisierung:** voll.
- **Braucht vom Nutzer:** Scharia-Entscheid, im Echthandel einen Broker, der den ETF anbietet.
- **Bauplan für A&T:**
  - `js/depot.js`, `autoEinstellungen()`: neue Einstellung `parkplatz: { an: false, symbol: "SPSK", sockel: 0.15, minTage: 30 }`. Standard **aus**.
  - `js/depot.js`, neue Funktion `bargeldParken()`: läuft in der **Abendprüfung** (`pilotPruefung()` in `js/autopilot.js`). Behält einen Sockel in bar (15 % des Handelsgelds plus das Tageslimit `d.tageslimit` für morgen) und kauft mit dem Rest den Park-ETF. Die Position bekommt `park: true`: kein Stop-Loss in `regelnPruefen()`, zählt nicht zu `STRATEGIE.maxPositionen` und nicht zur Branchen-Grenze in `js/strategie.js`, zählt aber in `handelsKapital()` mit (anders als `kern`).
  - `js/depot.js`, neue Funktion `parkAufloesen(betrag)`: verkauft so viele Anteile wie nötig. **Wegen der Free-Riding-Regel (6. Dezember, Nummer 2)** nicht kurz vor einem Kauf, sondern schon am Vorabend, wenn die Merkliste vom Morgen Geld braucht. Verkauf vor `minTage` nur, wenn sonst kein Kauf möglich wäre.
  - **Ausschüttungen fehlen im Übungs-Depot:** `orderBuchen()` kennt keine Dividenden. Bei einem Sukuk-ETF ist die Ausschüttung fast der ganze Ertrag; ohne sie sähe der Parkplatz im Übungs-Depot wie ein Verlust aus. Neue Route im KI-Gehirn `/abo/ausschuettungen?symbol=` (Yahoo-Chart mit `events=div`), neue Funktion `ausschuettungenBuchen()` in `js/depot.js`, die einmal pro Tag Ausschüttungen der gehaltenen Positionen als Bargeld gutschreibt. Das hilft auch allen Aktien mit Dividende.
  - `js/labor.js`, `HALAL_ETF_UNIVERSUM`: `{ symbol: "SKUK.SW", name: "iShares $ Sukuk UCITS (SIX)", bereich: "Sukuk (UCITS, SIX)" }` ergänzen, sobald das Kürzel Kurse liefert.

### 2. 13F-Konsens: was viele langfristige Hedgefonds gross halten (nur Labor, später Monats-Topf)

- **Was:** Grosse US-Fondsverwalter müssen jedes Quartal ihre Aktien-Bestände bei der US-Börsenaufsicht melden (Formular 13F, spätestens 45 Tage nach Quartalsende). A&T liest diese Meldungen, nimmt nur Fonds mit **langer** Haltedauer, sucht die Aktien, die bei vielen dieser Fonds mindestens 7,5 % des Fonds ausmachen, filtert sie mit der Halal- und Boykott-Liste und kauft davon die besten 20 bis 30 gleich gewichtet. Neu zusammenstellen viermal im Jahr.
- **Warum halal:** Nur Kauf, nur Aktien der Halal-Liste. 13F enthält nur Käufe (keine Leerverkäufe).
- **Belege:**
  - Iqbal, Jivraj & Angelini (2019), 2004 bis 2019 **mit** 45 Tagen Verzug: 14,1 % pro Jahr gegen 10,3 % beim S&P 500, vor Kosten. Dieselbe Regel mit **kurzfristigen** Fonds brachte nichts. Grosse Einbrüche wurden nicht vermieden. CXO warnt, dass die Schwellen (7,5 %, Top 50) frei gewählt sind ([CXO](https://www.cxoadvisory.com/investing-expertise/exploiting-consensus-hedge-fund-conviction-stock-picks/), [Imperial College](https://spiral.imperial.ac.uk/entities/publication/59bae988-0303-450f-8b11-62ebe5d8cb03)).
  - Cohen, Polk & Silli („Best Ideas“): Die stärkste Position eines Fonds schlug den Markt um 2,8 bis 4,5 % pro Jahr ([LSE](https://personal.lse.ac.uk/polk/research/BestIdeas.pdf)). Andere Studien finden bei Hedgefonds keinen Mehrwert (Griffin & Xu 2009, [Hedgeweek](https://hedgeweek.com/news/hedge-funds-best-ideas-are-not-holy-grail-performance)).
  - Echter Test: Der ETF GVIP (50 beliebteste Hedgefonds-Aktien) lag seit 2016 etwa 2 % pro Jahr über dem Markt, bei mehr Schwankung (Beta 1,10, also 10 % stärkere Ausschläge als der Markt) und einem Einbruch von −37 % im Oktober 2022 ([PortfoliosLab](https://portfolioslab.com/symbol/GVIP)). **GVIP selbst ist nicht halal-geprüft** (enthält z. B. Banken).
- **Gewinn und Risiko:** Realistisch 0 bis 3 % pro Jahr über dem Markt, eher eine Neigung zu bestimmten Aktien als ein echter Vorteil. Nach dem Halal-Filter bleiben vor allem Technologie und Gesundheit übrig, das erhöht die Klumpen-Gefahr. Langsam: Geld kommt über Quartale, nicht Tage. Passt gut zum **Steuer-Modus „sicher“** (6. Dezember), weil kaum Umschlag entsteht.
- **Automatisierung:** voll. Daten kostenlos bei der SEC (EDGAR). Die SEC verlangt im Abruf einen Absender-Namen (User-Agent); dafür einen neutralen App-Namen verwenden, Kontaktangabe nur nach Entscheid des Nutzers.
- **Bauplan für A&T:**
  - KI-Gehirn: neue Route `/abo/13f-konsens` (einmal pro Quartal, Ergebnis zwischenspeichern). Liest für eine feste Liste von etwa 50 langfristigen Fonds die letzte 13F-Meldung (`https://data.sec.gov/submissions/CIK##########.json`, dann die „information table“), rechnet pro Aktie Anzahl Fonds mit Anteil ≥ 7,5 %.
  - `js/labor.js`, neue Funktion `konsensListe()`: Ergebnis gegen `aufHalalListe()`, `boykottGrund()` und `edelmetallDigital()` prüfen, Top 20 bis 30.
  - `js/labor.js`, `SETUP_GRUPPEN`: Gruppe „13F-Konsens / übrige“. Ein Jahr lang nur mitschreiben, dann entscheiden, ob es ein eigener Monats-Topf wird.

### 3. Jahreswechsel: Halal-Verlierer des Jahres Mitte Dezember kaufen (nur Papier-Test, jetzt)

- **Was:** In den USA verkaufen viele Anleger im Dezember ihre Verlierer, um Steuern zu sparen. Danach erholen sich diese Aktien im Januar oft. Test: am 15. bis 19. Dezember 2026 die 10 Halal-Aktien mit der schlechtesten Jahresrendite (nur grosse, viel gehandelte) kaufen und um den 15. Januar 2027 verkaufen.
- **Warum halal:** Normaler Kauf von Halal-Aktien.
- **Belege:**
  - Grinblatt & Moskowitz (2004): Langfristige Verlierer drehen im Januar nach oben ([FMG](https://www.fmg.ac.uk/sites/default/files/2020-08/DP671.pdf)). Chen & Singal (2003): Der Januar-Effekt hängt grösstenteils an Steuer-Verkäufen ([RePEc](https://econpapers.repec.org/RePEc:taf:ufajxx:v:59:y:2003:i:4:p:78-90)).
  - **Gegenbeleg:** Kleine US-Firmen (Russell 2000) brachten im Januar seit den 1980er-Jahren im Schnitt +1,7 %, **seit 2014 aber nur noch +0,1 %** ([Gulf Times](https://www.gulf-times.com/article/697970/business/is-us-stock-markets-january-effect-real)). Momentum-Strategien verlieren gerade im Januar ([Daniel & Moskowitz](https://www.nber.org/papers/w20439)), das betrifft die Kauf-Regeln von A&T.
  - „Santa-Claus-Rally“ (letzte 5 Handelstage im Dezember und erste 2 im Januar): S&P 500 seit 1950 im Schnitt +1,3 %, in 76 bis 80 % der Jahre positiv, 2024/25 aber −1,5 % ([LPL](https://www.lpl.com/research/blog/will-the-santa-claus-rally-spark-a-bullish-start-to-2026.html)).
- **Gewinn und Risiko:** 0 bis 1 % in etwa 4 Wochen, sehr unsicher. Der Effekt sitzt vor allem bei kleinen Aktien, die auf der Halal-Liste selten sind. Für Anleger in der Schweiz gibt es keinen eigenen Steuer-Grund, der Effekt kommt nur von US-Steuerzahlern. **Im Echthandel nicht,** weil 4 Wochen Haltedauer gegen den Steuer-Schutz (Platz 1) spricht.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/labor.js`, neue Funktion `jahresVerlierer(n)`: Jahresrendite seit dem letzten Börsentag des Vorjahres aus `/abo/verlauf` (falls der Verlauf kürzer als ein Jahr ist, die Route um `range=1y` ergänzen), nur Aktien mit mindestens USD 20 Mio. Tagesumsatz.
  - Diese Käufe widersprechen der 20-Punkte-Prüfung („über dem 50-Tage-Schnitt“, „3 Monate im Plus“). Darum wie beim „Kurssprung mit Grund“ eine eigene kurze Prüfliste in `js/strategie.js` (Halal, Boykott, Sanktionen, Börse offen, Branchen-Grenze, Stop-Loss 10 %), aber **nur im Übungs-Depot** und mit höchstens 10 % des Handelsgelds.
  - `SETUP_GRUPPEN`: „Jahreswechsel 2026/27“. Auswertung im Januar.

### 4. Kern-ETFs nur bei Abweichung neu gewichten (Rebalancing mit Schwelle)

- **Was:** Die Kern-ETFs (`HALAL_ETFS`: SPUS 50 %, SPWO 30 %, HLAL 20 %) driften mit der Zeit vom Ziel weg. Statt nach Kalender werden sie nur neu verteilt, wenn ein ETF mehr als 5 Prozentpunkte vom Ziel abweicht, und dann nicht ganz, sondern bis auf 2 Punkte ans Ziel.
- **Warum halal:** Nur Kauf und Verkauf eigener ETF-Anteile.
- **Belege:** Vanguard (2024): Rebalancing bei 2 Punkten Abweichung (zurück auf 1,75) brachte 0,05 bis 0,21 % pro Jahr mehr als feste Termine, vor allem durch tiefere Kosten ([Vanguard](https://corporate.vanguard.com/content/corporatesite/us/en/corp/articles/balancing-act-enhancing-target-date-fund-efficiency.html)). Zu oft (monatlich) und zu selten (alle 2 Jahre) waren beide schlechter. Bei Halal-Indizes brachte jährliches Rebalancing keinen klaren Vorteil ([Emerald](https://emerald.com/insight/content/doi/10.1108/IJIF-02-2021-0038/full/html)).
- **Gewinn und Risiko:** klein (0,05 bis 0,2 % pro Jahr auf den Kern), aber sicher. Wenig Umschlag, passt zum Steuer-Schutz.
- **Bauplan für A&T:** `js/depot.js`, neue Funktion `kernAbweichung()` aus `kernPositionen()` und `HALAL_ETFS[].anteil`. Prüfung einmal pro Woche in der Abendprüfung (`pilotPruefung()`); bei mehr als 5 Punkten Vorschlag „Kern neu verteilen“ mit genauen Stückzahlen. Ausführen erst nach Bestätigung des Nutzers, weil der Kern heute ausdrücklich nicht von der KI verkauft werden darf.

### 5. Optionsdaten ab heute sammeln, später als Bremse (nur Labor)

- **Was:** Die Preise von Optionen verraten, was Profis erwarten. Ist der Schutz gegen Kursverluste (Puts) bei einer Aktie ungewöhnlich teuer im Vergleich zu Calls („steiler Skew“), fiel die Aktie danach im Schnitt eher. A&T **liest** diese Daten nur und kauft solche Aktien nicht. **A&T handelt keine Optionen.**
- **Warum halal:** Optionsdaten sind nur eine Information, wie ein Zeitungsbericht. Kein Optionshandel.
- **Belege:**
  - Xing, Zhang & Zhao (JFQA 2010): steiler Skew 10,9 % pro Jahr schlechter als flacher (1996 bis 2005). Eine Nachprüfung fand 2015 bis 2017 noch etwa −4,9 %, nach 2020 nicht mehr signifikant (nicht begutachteter Entwurf, [arXiv](https://arxiv.org/pdf/2608.26115)).
  - Cremers & Weinbaum (JFQA 2010) und An, Ang, Bali & Cakici (Journal of Finance 2014, [NBER](https://www.nber.org/papers/w19590)): ähnliche Signale aus Call-Put-Unterschieden.
  - **Wichtigster Einwand:** Muravyev, Pearson & Pollet (JFE 2025): Die Signale zeigen vor allem, dass eine Aktie teuer zu leihen ist (Leihgebühr für Leerverkäufe). Ohne diese Aktien sinkt die Vorhersagekraft um mindestens zwei Drittel, der Gewinn liegt fast ganz auf der Leerverkaufs-Seite ([IDEAS](https://ideas.repec.org/a/eee/jfinec/v172y2025ics0304405x25001618.html)).
- **Gewinn und Risiko:** Als Bremse vielleicht etwas vermiedener Verlust, **nicht belegt**. Überschneidet sich mit „stark leerverkaufte Aktien meiden“ (4. Dezember).
- **Automatisierung:** voll, aber yfinance liefert mit `option_chain()` nur den **heutigen** Stand, keine Vergangenheit. Ein Test geht erst, wenn A&T ab heute täglich speichert. Nur US-Aktien.
- **Bauplan für A&T:** KI-Gehirn: täglicher Job nach US-Börsenschluss für die US-Aktien der Halal-Liste mit Optionen: nächster Verfall in 20 bis 45 Tagen, Skew = implizite Schwankung des Puts bei 95 % des Kurses minus die des Calls am Geld. Speichern als `/abo/skew?symbol=`. Nach 12 Monaten in `js/labor.js` als Gruppe „Skew oberstes Zehntel / übrige“ auswerten.

### 6. Aufnahme in Stoxx Europe 600 und SMI vorhersagen (nur Labor)

- **Was:** Index-Aufnahmen bringen Kursgewinne vor allem **vor** der Ankündigung. Wer aus den öffentlichen Regeln (Börsenwert, Umsatz) vorhersagt, wer aufgenommen wird, kann vorher kaufen.
- **Belege:** Stoxx Europe 600, 2007 bis 2022, 413 Aufnahmen: +5,4 % Mehrertrag **vor** der Ankündigung, danach keine Umkehr (Masterarbeit, [LUT](https://lutpub.lut.fi/handle/10024/165356)). Beim S&P 500 ist der Effekt seit 2010 unter 1 % (Greenwood & Sammon, Journal of Finance 2025). Beim Nasdaq-100 im Dezember liefen die **entfernten** Aktien seit 2010 besser als die aufgenommenen ([Schaeffers](https://www.schaeffersresearch.com/content/analysis/2025/12/17/nasdaq-100-rebalance-trade-that-no-one-talks-about)), darum Nasdaq-100 verwerfen.
- **Gewinn und Risiko:** unbekannt, schrumpfend. Eine Masterarbeit ist ein schwacher Beleg. Fehl-Vorhersagen kosten.
- **Bauplan für A&T:** Erst Labor: `js/labor.js`, neue Funktion `indexKandidaten("STOXX600")` mit Börsenwert aus `firmaHolen()` gegen die Rangliste. Vorher die genauen Regeln von Stoxx und SIX (SMI-Überprüfung im September) im Original lesen.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Politiker-Käufe kopieren** (Pelosi-Tracker, Autopilot-App, Quiver, ETFs NANC und KRUZ): Vor 2012 gab es Mehrertrag (Ziobrowski: Senat etwa +10 % pro Jahr), danach meist keinen: Eggers & Hainmueller 2013 schlechter als der Markt ([MIT](https://www.mit.edu/~jhainm/Paper/CL.pdf)), Belmont et al. 2022 kein Können ([NBER](https://www.nber.org/papers/w26975)), Chen & Sacerdote 2026 gleich oder schlechter ([NBER](https://www.nber.org/papers/w35041)). Nur 20 Fraktionsführer lagen stark vorn (Wei & Zhou 2025, sehr kleine Stichprobe). NANC schlug den Markt seit 2023 vor allem durch Technologie-Aktien, im letzten Jahr nur +5,85 %. Die Käufe werden erst etwa 2 Wochen später sichtbar, viele sind Banken oder Optionen.
- **„Sell in May“ mit Wechsel in Sukuk:** Der Effekt ist in 114 Ländern sichtbar ([Zhang & Jacobsen 2021](https://ideas.repec.org/a/eee/jimfin/v110y2021ics0261560620302242.html)), aber seit 2003 nach Kosten nicht besser als Halten ([CXO](https://www.cxoadvisory.com/calendar-effects/halloween-indicator-out-of-sample-test)). Auch im Sommer brachten Aktien im Schnitt etwa 0,7 % pro Monat, Sukuk nur etwa 0,35 %. Höchstens als freiwilliger Schalter für weniger Risiko.
- **ADR gegen Heimatbörse** (gleiche Firma an zwei Börsen): Preisabstand im Schnitt nur 0,049 % ([Gagnon & Karolyi 2010](https://econpapers.repec.org/RePEc:eee:jfinec:v:97:y:2010:i:1:p:53-80)), Ausnützen braucht Leerverkauf. Die long-only Form „US-Schluss → Asien“ ist schon abgedeckt.
- **Montags-Effekt:** seit Jahrzehnten verschwunden, beim S&P 500 2013 bis 2023 kein Wochentags-Muster ([MPRA](https://mpra.ub.uni-muenchen.de/117001/2/MPRA_paper_117001.pdf)).
- **Maschinelles Lernen** (Computer lernt Muster aus vielen Kennzahlen, Gu, Kelly & Xiu 2020): Nach Kosten deutlich schwächer, Gewinn vor allem bei kleinen, wenig gehandelten Aktien ([Avramov, Cheng & Metzker](https://papers.ssrn.com/abstract=3450322)). Mit nur Kursen und Volumen lernt das Modell Momentum und Umkehr, die A&T schon hat. Eine einfache Kombination der bestehenden Signale (logistische Regression) war in einer Studie ähnlich gut. Höchstens später im Labor.
- **Wikipedia-Seitenaufrufe als Signal:** Ergebnisse widersprechen sich im Vorzeichen, Daten leicht zu manipulieren, nur etwa 58 % der Firmen haben einen Artikel. Höchstens als Zusatz zum Rummel-Filter (6. Dezember, Nummer 4), Daten über die freie Wikimedia-Schnittstelle ([Doku](https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/examples/page-metrics.html)).

### Konkurrenz: was neu ist

1. **Musaffa** bietet fertige Halal-Portfolios (US Core, US Income, US Innovation) mit automatischem Rebalancing und einer **Mischform**: ein Teil selbst verwaltet, ein Teil automatisch ([Musaffa Academy](https://academy.musaffa.com/why-musaffa-is-launching-ready-made-halal-portfolios/), nur Suchzusammenfassung). Gewinnzahlen: keine. A&T hat mit Kern und Handelsgeld schon eine ähnliche Teilung, könnte sie aber für den Nutzer sichtbarer machen.
2. **Zoya** verkauft sein Halal-Screening jetzt an Broker: seit April 2026 an amana (Nahost, bietet vor allem CFDs an, das sind Wetten auf Kurse mit Hebel, also nicht halal), seit Juli 2026 an **Manzil Invest USA** (Aufträge über Alpaca). Manzil sperrt Käufe von nicht-halal Aktien und meldet sofort, wenn sich der Status einer gehaltenen Aktie ändert ([EIN Presswire](https://www.einpresswire.com/article/898995329), [Zoya](https://blog.zoya.finance/a-billion-dollar-milestone)). A&T hat die Sperre schon; die Status-Meldung steht seit dem 5. Dezember im Plan.
3. **Wahed** baut 2026 vor allem Immobilien-Angebote und mit einer Behörde in Katar ein KI-Werkzeug für die Scharia-Prüfung, das den **Verlauf des Halal-Status** pro Aktie zeigt ([PR Newswire](https://www.prnewswire.com/ae/news-releases/qatars-general-authority-of-endowments-partners-with-global-islamic-fintech-wahed-to-develop-ai-powered-shariah-equity-analysis-platform-302797329.html)). Für A&T billig nachzubauen: bei jedem Lauf der Halal-Liste Datum und Status speichern.
4. **Islamicly** und die kleine App **Halvestor** rechnen die Reinigung (Purification: der unerlaubte Anteil eines Gewinns wird gespendet) beim Verkauf automatisch aus; Halvestor legt den Betrag in ein **Spenden-Konto** im Übungs-Depot ([Halvestor](https://apps.apple.com/app/halvestor/id6745513799)). Bringt keinen Gewinn, ist aber eine Pflicht-Funktion für eine Halal-Plattform. Bauplan: `js/depot.js`, `orderBuchen()` schreibt bei jedem Gewinn-Verkauf einen Eintrag `d.spenden.push({ symbol, betrag })` mit einem Satz pro Aktie (Quelle: Screening-Anbieter), Anzeige im Depot.
5. **Robinhood:** Ein Strategies-Portfolio lag bis 31. März 2026 nach Kosten bei 6,4 %, **0,5 Punkte unter dem S&P 500** ([NerdWallet](https://www.nerdwallet.com/investing/reviews/robinhood-strategies)). Neu sind „Robinhood Agents“ (eigene KI-Agenten handeln automatisch) und Cortex (Filter in Worten: „melde, wenn …“). Robinhood bietet Futures und Prognose-Wetten an, also kein Vorbild für Produkte.
6. **Trade Ideas „Holly AI“** wirbt mit 68 % Gewinn-Trades aus Simulationen, nicht aus Echtgeld; handelt auch mit Leerverkäufen. **Tickeron** wirbt mit „127 bis 232 %“ pro Jahr ohne unabhängige Prüfung, oft mit gehebelten ETFs. **Collective2:** Die einzige unabhängige Prüfung (CXO, 193 Systeme) fand im Median −1,9 % in 30 Tagen gegen +3,4 % beim S&P 500 ([CXO](https://www.cxoadvisory.com/investing-expertise/collective2-a-marketplace-of-trading-systems/)). **StockBench** (2026): Die meisten KI-Modelle schlagen einfaches Kaufen und Halten nicht ([arXiv](https://arxiv.org/abs/2510.02209)).
7. **Verhalten schlägt Bot:** Laut Morningstar „Mind the Gap“ verloren Anleger in 10 Jahren bis Ende 2025 durch schlechtes Timing 1,2 Prozentpunkte pro Jahr, bei stark schwankenden Fonds 2,1 Punkte ([Advisor Perspectives](https://www.advisorperspectives.com/commentaries/2026/08/21/what-advisors-can-learn-from-the-investor-return-gap)). Vanguard: Einmal alles anlegen war in 68 % der Fälle besser als gestaffelt ([Vanguard](https://corporate.vanguard.com/content/dam/corp/research/pdf/lump_sum_vs_cost_averaging.pdf)). **Für A&T:** Vor einem Hand-Verkauf im Minus Haltedauer und Plan zeigen („Ruhe-Hinweis“), Vergleich mit dem Halal-ETF (`VERGLEICH_ETF`) gut sichtbar halten.
8. **Behörden:** Die SEC bestrafte 2024 zwei Firmen wegen falscher KI-Werbung („AI washing“) und eröffnete 2026 drei neue Fälle ([DLA Piper](https://www.dlapiper.com/en/insights/publications/2026/10/three-new-sec-cases-show-continued-scrutiny-of-ai-washing-claims)). Für A&T: jede Zahl mit „Übungs-Depot, Vergangenheit, keine Garantie“ beschriften.
9. **Broker mit Schnittstelle für Privatpersonen in der Schweiz:**
   - **IBKR:** seit 28. Juli 2026 eine offizielle MCP-Schnittstelle (Anschluss für KI-Assistenten wie Claude) ([IBKR](https://www.interactivebrokers.com/en/general/about/mediaRelations/7-28-26.php)). Seit 27. März 2026 nimmt die Web-Schnittstelle Aufträge in Geldbetrag an, rundet aber auf **ganze Aktien** ab ([Changelog](https://www.interactivebrokers.com/docs/web-api/changelog/2026/3/27)). „ForecastTrader“ von IBKR sind Ja/Nein-Wetten, also **Glücksspiel, sperren**.
   - **Saxo Schweiz:** OpenAPI für den eigenen Gebrauch erlaubt, mit Demo-Umgebung ([Saxo](https://saxobank.zendesk.com/hc/en-us/articles/4416505486481-Can-I-use-OpenAPI-for-personal-use)). Margin-Produkte im Konto sperren lassen. Eine zweite Möglichkeit neben IBKR, Kosten noch nicht verglichen.
   - **Swissquote:** keine Aktien-Schnittstelle für Private gefunden (FIX nur für Devisen und CFDs).
   - **Alpaca:** für Personen ausserhalb der USA nur auf Einladung; die neue EU-Lizenz gilt nicht für die Schweiz.

---

### Ausserhalb der Börse

**Zuerst eine wichtige Ergänzung zur Automatisierung:** Verkaufte Preise liefert eBay nur über die „Marketplace Insights API“, die nur zugelassene Firmen erhalten; Anfragen von Privatpersonen bleiben laut Forum unbeantwortet ([eBay](https://developer.ebay.com/api-docs/buy/marketplace-insights/resources/item_sales/methods/search), [Forum 2026](https://community.ebay.com/forum/ebay-developers-program-57950/topic/how-can-i-request-official-access-to-historical-sold-data-and-marketplace-insights-api-487119/?focus_post=1888157)). Die Ricardo-Schnittstelle gibt es nur mit Partner-Zugang ([Ricardo](https://help.ricardo.ch/hc/fr/articles/115002970529-Technical-documentation)), Tutti hat keine. Fremde Scraper verstossen gegen die Regeln. **Darum:** Die Browse API (laufende Angebote) bleibt die einzige freie Quelle; verkaufte Preise trägt der Nutzer selbst ein. Gilt für alle Nummern unten.

**AHV bei Nebenerwerb:** Bis CHF 2'500 Gewinn im Jahr aus selbstständigem Nebenerwerb sind AHV-Beiträge nur auf Wunsch fällig, darüber etwa 10 % (Art. 19 AHVV, Sekundärquelle [norman.finance](https://norman.finance/ch/blog/ahv-beitraege-selbstaendige)). Bei der Ausgleichskasse Basel-Stadt nachfragen.

#### 7. Gebrauchte Thermomix (TM5, TM6) vor der Preiserhöhung

- **Was:** Thermomix-Küchenmaschinen von Vorwerk aus Haushaltsauflösungen oder von Leuten, die auf das neue Modell TM7 wechseln, günstig kaufen, reinigen, prüfen und mit Zubehör (Varoma-Dampfaufsatz, zweiter Mixtopf) verkaufen.
- **Warum halal:** Kaufen, besitzen, ehrlich beschreiben. Vorwerk ist ein Familienunternehmen aus Wuppertal; auf keiner gefundenen Boykott-Liste (gezielt nicht mit der Boycat-App geprüft, vor dem Start nachholen).
- **Belege:**
  - Neupreis TM7 in der Schweiz CHF 1'699 ([Blick](https://www.blick.ch/wirtschaft/kuechengeraet-mit-fangemeinde-riesen-hype-um-neuen-thermomix-id20597121.html)). **Preiserhöhung in der Schweiz etwa ab 12. Januar 2027**, Höhe unbekannt ([inside-digital](https://www.inside-digital.de/news/thermomix-tm7-preiserhoehung-2027)). Das stützt die Gebrauchtpreise.
  - Ricardo: TM6 mit Zubehör, Start CHF 600, Sofortkauf CHF 700 (Angebot, [Ricardo](https://www.ricardo.ch/de/a/thermomix-tm6-accessories-1336373010/)). eBay.de: TM6 **verkauft** für 680 Euro, TM5 **verkauft** für 550 Euro ([eBay](https://www.ebay.de/p/219581270)). Vorwerk verkauft aufbereitete TM6 („ReNewed“) für 949 bis 1'099 Euro, das ist die Obergrenze.
- **Gewinn und Risiko:** Grobe eigene Schätzung: Einkauf TM6 CHF 450 bis 550, Verkauf CHF 700 bis 850, nach Gebühren etwa **CHF 150 bis 250 pro Gerät**. 2 bis 3 Geräte im Monat, etwa 8 bis 12 Stunden. Kapital CHF 1'000 bis 2'000. Geld in 1 bis 3 Wochen. Risiko: defekte Waage oder Motor, darum vor dem Kauf mit Wasser auf Stufe 10 und mit der Waage testen. Nach dem TM7-Start fallen die TM5-Preise weiter, darum eher TM6.
- **Automatisierung:** Gespeicherte Suchen auf Ricardo, Tutti und eBay mit Preisgrenze (z. B. „Thermomix TM6“ unter CHF 550). Rechnen voll. Abholen, Prüfen, Fotos, Versand Handarbeit.
- **Bauplan für A&T:** In der geplanten Datei `js/occasion.js` (seit 2. Dezember geplant, noch nicht gebaut) eine allgemeine Tabelle `EINKAUF_LIMITEN = [{ modell, verkauftPreise: [], pruefliste: [] }]`, die der Nutzer aus eigenen „verkauft“-Suchen füllt. Funktion `hoechstpreis(modell)`: Mittel der letzten verkauften Preise minus Ricardo-Provision minus Versand minus Wunsch-Gewinn. Erste Einträge: TM6 (Prüfliste: Waage, Motor Stufe 10, Deckel-Verriegelung, Firmware aktualisierbar, Cookidoo-Konto vom Vorbesitzer gelöst), TM5.

#### 8. Rennvelo-Gruppen und Carbon-Laufräder einzeln verkaufen

- **Was:** Gebrauchte Rennvelos mit guter Schaltgruppe (Shimano Ultegra oder Dura-Ace Di2, SRAM AXS) oder Carbon-Laufräder kaufen, zerlegen und Gruppe, Laufräder und Rahmen einzeln verkaufen. Laut mehreren Velo-Foren bringt das meist mehr als der Verkauf am Stück, kostet aber viel Zeit, und Kleinteile bleiben liegen ([Paceline](https://forums.thepaceline.net/archive/index.php/t-241292.html), [Bikeforums](https://www.bikeforums.net/road-cycling/133227-sell-complete-part-out.html)). Unterschied zum verworfenen E-Bike-Handel: keine Akkus, keine Motoren, gut versendbar.
- **Warum halal:** Kaufen, besitzen, ehrlich beschreiben. Shimano (Japan) und DT Swiss (Biel) auf keiner gefundenen Boykott-Liste; SRAM nicht gezielt geprüft.
- **Belege (meist Angebote):** Ultegra Di2 12-fach Gruppe auf Ricardo CHF 690 bis 990 ([Ricardo](https://www.ricardo.ch/de/s/di2/)), Dura-Ace Di2 9150 auf eBay **verkauft** für 1'099 Dollar, Carbon-Laufräder von DT Swiss gebraucht 840 bis 1'000 Euro ([bikemarkt](https://bikemarkt.mtb-news.de/en/article/1761092-dt-swiss-light-bicycle-wr45-carbon-laufradsatz)).
- **Gewinn und Risiko:** Grobe Schätzung: bei einem Velo für CHF 1'500 durch Zerlegen CHF 300 bis 600 Mehrwert. 12 bis 20 Stunden im Monat, Kapital CHF 1'500 bis 3'000. Risiken: **gestohlene Velos** (Kaufbeleg verlangen, Rahmennummer prüfen, sonst nicht kaufen), unsichtbare Carbon-Schäden (nie als „unfallfrei“ zusichern, was man nicht weiss), Lagerplatz. Im Winter wenig Nachfrage, gut zum günstigen Einkauf, Verkauf ab März.
- **Automatisierung:** gespeicherte Suchen, Rechnen voll, sonst Handarbeit mit Werkstatt-Wissen.
- **Bauplan für A&T:** `js/occasion.js`, Funktion `teileRechner(einkauf, teile)`: Summe der erwarteten Verkaufspreise der Teile (aus `EINKAUF_LIMITEN`, Nummer 7) minus 20 % „bleibt liegen“ minus Gebühren und Versand pro Teil, verglichen mit dem Verkauf am Stück. Prüfliste „Herkunft“: Kaufbeleg, Rahmennummer.

#### 9. Hochwertige Kopfhörer (Sennheiser)

- **Was:** Spitzen-Kopfhörer wie Sennheiser HD 800 S oder HD 660 S gebraucht kaufen und weiterverkaufen.
- **Warum halal:** Kaufen, besitzen, ehrlich beschreiben. Die Konsumsparte von Sennheiser gehört zu Sonova (Stäfa) (aus eigenem Wissen, nicht nachgeprüft); keine Boykott-Erwähnung gefunden, vor dem Start mit der Boycat-App prüfen.
- **Belege (Angebote):** HD 800 S neu etwa 1'799 Euro, gebraucht 900 bis 1'100 Euro ([audio-markt](https://audio-markt.de/market/sennheiser-hd-800s-2012504766)), HD 660 S gebraucht 220 bis 350 Dollar.
- **Gewinn und Risiko:** grob CHF 80 bis 200 pro Spitzenmodell, wenig Arbeit, klein und gut zu versenden, kaum Fälschungen. Kleiner Markt mit kundigen Käufern, darum wenig Fehlpreise. Kapital CHF 1'000 bis 2'500.
- **Bauplan für A&T:** nur Einträge in `EINKAUF_LIMITEN` (Nummer 7).

#### Kleine Ergänzungen (Beifang, kein eigenes Geschäft)

- **Outdoor-Jacken** von Patagonia und Mammut aus Brockenhäusern und Nachlässen: CHF 40 bis 150 Marge pro Stück. Patagonia wird von Ethical Consumer sogar als Alternative für Boykottierende empfohlen ([Ethical Consumer](https://www.ethicalconsumer.org/ethicalcampaigns/boycotts/alternative-ethical-brands-support-palestine)). Konkurrenz durch die Hersteller selbst (Arc'teryx ReBIRD, Ortovox 2nd Life, Transa Secondhand). Arc'teryx gehört zu Amer Sports (grösster Aktionär Anta, China), kein BDS-Bezug gefunden, aber viele Fälschungen: nichts als „original“ verkaufen, was man nicht sicher prüfen kann.
- **Defekte PlayStation 5 reparieren** (häufig: HDMI-Buchse, Lötarbeit, [iFixit](https://de.ifixit.com/Antworten/Ansehen/764061/HDMI+behind+the+ps5+is+damaged)): lohnt sich nur mit Lötstation und Können. Xbox weglassen (BDS-Ziel). Keine gesperrten Geräte: Bei zurückgegebenen MacBooks sind etwa 20 % mit Aktivierungssperre blockiert ([borncity](https://borncity.com/news/activation-lock-apple-sperre-blockiert-20-der-macbooks/)), ausserdem Verdacht auf Diebstahl.
- **GoPro-Kameras** nur als Beifang (CHF 30 bis 80 Marge, schneller Wertverlust).

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Briefmarken und Münz-Sammlungen aus Nachlässen | Markt schrumpft, Händler zahlen 5 bis 35 % des Katalogwerts, viele kaufen gar nicht mehr ([test.de](https://www.test.de/Briefmarken-So-finden-Sie-heraus-was-geerbte-Sammlungen-wert-sind-5128885-0/)). Gewinn nur mit Expertenwissen bei Seltenheiten. |
| Unbenutzte Druckerpatronen und Toner | Billige kompatible Patronen (6 bis 14 Euro statt 65) drücken den Preis, Ablaufdaten, in der Schweiz kein Ankäufer gefunden, HP ist Boykott-Ziel. Marge unter CHF 10. |
| 3D-Drucker als Handelsware | sehr schneller Preiszerfall (Bambu X1C mit „saftigem Verlust“, [hardwareluxx](https://www.hardwareluxx.de/community/posts/31276080/)). Druckaufträge sind Dienstleistung, kein Handel. |
| Stock-Fotos und -Videos | Shutterstock nimmt keine KI-Bilder an ([Shutterstock](https://submit.shutterstock.com/help/en/articles/10594676-ai-generated-content-on-shutterstock-contributor)), Erträge laut Mitwirkenden um zwei Drittel gefallen ([Adobe Community](https://community.adobe.com/questions-38/downloads-dropped-from-50-60-to-10-20-weekly-despite-6200-quality-assets-advice-needed-1547768)). Kein Kauf und Verkauf. |
| Gebrauchte Plugin-Lizenzen (Musik-Software) | teils übertragbar (Native Instruments, Ableton), aber kleiner Markt, Umschreibgebühren 20 bis 25 Dollar, neue Lizenzen oft stark reduziert. |
| DJI-Drohnen | Die US-Regierung setzte DJI 2021 wegen Drohnen für die Polizei in Xinjiang auf eine schwarze Liste ([US Treasury](https://home.treasury.gov/news/press-releases/jy0538)). Die Uiguren sind eine muslimische Minderheit. Darum nicht empfohlen. Rechtlich in der Schweiz erlaubt ([BAZL](https://www.bazl.admin.ch/de/faq-drohnen)). |
| Freitag-Taschen | Die Freitag-Tauschbörse S.W.A.P. ist ausdrücklich nicht für den Verkauf ([Freitag](https://freitag.ch/swap)). Aufpreis in Japan nur für seltene Sondermodelle, Versand und Zoll aufwendig, kleiner Ertrag. |
| Verkaufsautomaten | „Automatisch“ ist eine Täuschung: Nachfüllen, Störungen, Ablaufdaten ([Stuttgarter Zeitung](https://www.stuttgarter-zeitung.de/lokales/boeblingen/automaten-im-kreis-boeblingen-snackautomaten-betreiber-es-laeuft-eben-nicht-alles-von-selbst-78979654.html)). Gebrauchte Geräte CHF 2'000 bis 4'600, in den USA etwa 75 bis 300 Dollar Reingewinn pro Gerät und Monat, Standort-Anteil 15 bis 30 % ([The Hustle](https://thehustle.co/the-economics-of-vending-machines)). Ohne Nestlé und Coca-Cola stark eingeschränktes Sortiment, Lebensmittel-Selbstkontrolle nötig, in Basel starke Konkurrenz durch Migros, Coop und Kioske. Nur prüfen, wenn jemand einen guten Standort gratis anbietet. |
| Scraper für Tutti und Ricardo | verstossen gegen die Regeln der Plattformen (siehe oben). |

### Für die nächste Nacht offen

- Scharia-Status von SPSK und SKUK im Original (Scharia-Gremium, Prüfbericht) und Stand der Diskussion zu Sukuk bei AAOIFI.
- Yahoo-Kürzel prüfen: `SKUK.SW`, `HBKU.L`, `9403.SR`; liefert Yahoo für `SPSK` die Ausschüttungen (`events=div`)?
- Die Liste der etwa 50 langfristigen Fonds für den 13F-Konsens zusammenstellen (Haltedauer aus früheren Meldungen schätzen).
- Kosten und Börsen bei Saxo Schweiz gegen IBKR vergleichen.
- Ausserhalb: verkaufte Preise für Thermomix TM6 und Ultegra Di2 auf Ricardo selbst ansehen, Boykott-Prüfung von Vorwerk, Sonova, SRAM und Mammut mit der Boycat-App.
- Weiterhin offen von gestern: Netzwerk-Freigabe für estv.admin.ch, arxiv.org, nber.org, alphaarchitect.com und cxoadvisory.com; Kreisschreiben 36 im Original; Handelslinie von ISWD nach dem 15. Dezember.

---

## Nacht vom 6. Dezember 2026 (fünfte Suche)

Rund 155 Suchen in drei getrennten Durchgängen: neue Kurzfrist-Strategien (Journal of Finance, Journal of Financial Economics, Review of Financial Studies, JFQA, arXiv, SSRN), Steuern, Kosten und Konkurrenz (ESTV, Bundesgericht, IBKR-Dokumentation, FINRA, iShares, HSBC, eToro, Robinhood) und neue Nischen ausserhalb der Börse (Ricardo, Tutti, Troostwijk, Surplex, Foxway, Revendo, PriceCharting, Catawiki, Google AdSense, BAZG, armasuisse). Nach etwa 155 Suchen war das Such-Kontingent dieser Nacht aufgebraucht.

**Wichtig zu den Quellen:** Auch diese Nacht liess das Netzwerk **keine Seite** zum Öffnen zu (unter anderem estv.admin.ch, bger.ch, interactivebrokers.com, arxiv.org, nber.org, justetf.com, six-group.com, beobachter.ch). Alle Zahlen stammen aus den Zusammenfassungen in den Suchergebnissen. Die Links führen zu den richtigen Seiten, die Zahlen sind **vor dem Bauen im Original nachzuprüfen**.

**App-Code:** Seit gestern unverändert (A&T 5.31).

### Wichtigste Erkenntnis zuerst

**Im Echthandel entscheidet die Steuer mehr über den Gewinn als jedes Signal.** In der Schweiz sind Kursgewinne für Privatpersonen steuerfrei. Wer aber sehr oft und kurz handelt, kann als **„gewerbsmässiger Wertschriftenhändler“** gelten. Dann sind alle Gewinne Einkommen, und dazu kommen rund 10 % AHV-Beiträge. Ein Autopilot, der täglich kauft und nach wenigen Tagen verkauft, verletzt fast sicher zwei der fünf Regeln, die die Steuerverwaltung als „sicheren Hafen“ nennt. Das Bundesgericht sagt klar: Es spielt keine Rolle, ob man selbst handelt oder jemand anderes für einen. Für einen Bot gilt das sehr wahrscheinlich genauso. Grob gerechnet bleiben von CHF 10'000 Gewinn dann nur etwa CHF 5'500 bis 6'500 (eigene grobe Schätzung). Dafür wären Verluste abziehbar.

Zweite Erkenntnis: Beim geplanten IBKR-Kassa-Konto gilt die **US-Regel gegen „Free Riding“** (Verkauf vor der Bezahlung). Ein einziger Fehler sperrt das Konto 90 Tage lang für schnelle Käufe. Das muss das Übungs-Depot schon jetzt nachbilden.

Dritte Erkenntnis: Die stärkste **neue** Kauf-Regel ist „Kurssprung mit Grund“: Grosse Sprünge **mit** Nachricht laufen weiter, Sprünge **ohne** Nachricht drehen um.

---

### 1. Steuer-Schutz: Umschlag und Haltedauer messen und begrenzen

- **Was:** A&T misst für das Echtgeld-Depot laufend die fünf Merkmale der Steuerverwaltung und bremst den Autopiloten, bevor er die Grenzen reisst. Der Nutzer wählt einen von zwei Modi:
  - **„Steuer-sicher“:** Der Autopilot bleibt im sicheren Hafen. Das heisst: wenig Umschlag, Verkäufe meist erst nach 6 Monaten. Damit passen vor allem die Monats-Strategien (Branchen-Momentum, Kern-ETFs), kaum noch der Tageshandel.
  - **„Gewerbe bewusst“:** Der Nutzer akzeptiert, dass Gewinne als Einkommen versteuert werden, und A&T führt dafür ein sauberes Journal (Verluste und Kosten werden abziehbar).
- **Warum halal:** Ehrlich gegenüber dem Staat, nur Messen und Bremsen. Zwei der fünf Merkmale (kein Kredit, keine Derivate) erfüllt A&T durch die Halal-Regeln schon.
- **Belege:**
  - Die fünf Merkmale des sicheren Hafens nach dem **Kreisschreiben Nr. 36 der ESTV vom 27. Juli 2012** ([ESTV-PDF](https://www.estv2.admin.ch/dvs/kreisschreiben/dbst-ks-2012-1-036-d-de.pdf), [PwC-Interview NZZ](https://www.pwc.ch/de/press-room/interviews/pwc_press_20190826_nzz_wick.pdf), [moneyland](https://www.moneyland.ch/de/boersengewinne-steuern)):
    1. Haltedauer der verkauften Wertpapiere mindestens **6 Monate**.
    2. Umsatz (alle Käufe und Verkäufe) im Jahr höchstens **5-mal** so gross wie Depot und Bargeld am 1. Januar.
    3. Kursgewinne unter **50 % des Reineinkommens**.
    4. Kein Kauf mit geliehenem Geld (oder Erträge grösser als die Schuldzinsen).
    5. Derivate nur zur Absicherung.
  - Wer ein Merkmal verfehlt, ist nicht automatisch Gewerbe. Die Behörde schaut dann auf das Gesamtbild. Laut einem Fachmann führt das Verfehlen von zwei der ersten drei meist zur Umstufung ([Hectelion](https://www.hectelion.com/en-us/glossary/professional-securities-dealer-requalification-tax-circular-36)).
  - **Widerspruch:** Die Steuerpraxis des Kantons Thurgau (Stand 2026) nennt eine Haltedauer von **einem Jahr** ([Thurgau](https://steuerpraxis.tg.ch/steuerpraxis/2026-09/stp-20-nr-2-gewerbsmassiger-handel-mit-wertschriften-gold-devisen-oder-kryptowahrungen)). Das ist der Wert aus dem älteren Kreisschreiben von 2005. Für Basel-Stadt beim Amt nachfragen.
  - **Basel-Stadt** hat kein eigenes Merkblatt zu Wertschriften gefunden. Das Merkblatt zu Krypto (Januar 2026) wendet das Kreisschreiben 36 „sinngemäss“ an ([bs.ch](https://media.bs.ch/original_file/8c06838fade72c9930ac1c73967eca9ad0e70707/18023-mb-np-kryptowaehrungen-cd-bf.pdf)). Basel-Stadt gibt **verbindliche Vorab-Auskünfte** (Steuervorbescheid) ([Merkblatt](https://steuerverwaltung.bs.ch/dam/jcr:2da15997-e159-409e-bcff-d3305c0cd699/10002_mb_allg_steuervorbescheide_v2020_cd_bf.pdf)).
  - **Bundesgericht 2C_868/2008:** Es zählt nicht, ob man selbst handelt oder eine beauftragte Person ([Urteil](https://www.servat.unibe.ch/dfr/bger/2009/091023_2C_868-2008.html)). Ein Urteil speziell zu Bots fand ich nicht. Ratgeber nennen „organisiertes Vorgehen, z. B. Trading-Bots“ als Merkmal ([Blockpit](https://www.blockpit.io/de-ch/steuer-guides/gewerbliches-krypto-trading-vermeiden)).
  - AHV für Selbstständige 2026: **10,0 %** (AHV 8,1 % + IV 1,4 % + EO 0,5 %) plus Verwaltungskosten ([PwC Sozialversicherungen 2026](https://www.pwc.ch/de/publications/2026/Sozialversicherungen_DE_2026.pdf)). Kantonssteuer Basel-Stadt bis 21 % bzw. 27,25 % in höheren Stufen, dazu die Bundessteuer ([Tarife BS](https://media.bs.ch/original_file/d8cf2817b481307cd7943afa4f80b99a8878297a/einkommenssteuertarife-2019-2026.pdf)).
- **Gewinn und Risiko:** Kein neuer Gewinn, aber der grösste mögliche Verlust im Echthandel wird vermieden oder bewusst eingerechnet. In der Praxis werden laut Vermögenszentrum wenige Privatpersonen umgestuft. Bei einem täglich handelnden Bot ist das Risiko aber hoch. **Das gilt nur für Echtgeld, nicht für das Übungs-Depot.** Eine Fachperson (Treuhand oder Steuerverwaltung) muss das bestätigen.
- **Automatisierung:** voll. Alle Zahlen stehen schon in `d.orders`.
- **Braucht vom Nutzer:** Entscheid für einen Modus, vor dem Echthandel einen Steuervorbescheid bei der Steuerverwaltung Basel-Stadt.
- **Bauplan für A&T:**
  - `js/depot.js`, neue Funktion `steuerAmpel()`: rechnet aus `d.orders` des laufenden Jahres (a) Umsatz ÷ Depotwert am 1. Januar (neues Feld `d.wertJahresanfang`, gesetzt in `heuteAutomatisch()` beim ersten Lauf im Januar), (b) Anteil der Verkäufe mit Haltedauer unter 6 Monaten, (c) realisierte Gewinne im Jahr. Ergebnis: grün / gelb (ab 3-fachem Umsatz) / rot (ab 5-fachem Umsatz oder mehr als der Hälfte kurzer Verkäufe).
  - `js/depot.js`, `autoEinstellungen()`: neue Einstellung `steuerModus: "uebung" | "sicher" | "gewerbe"`. In `orderRegeln()`: bei `"sicher"` einen Kauf ablehnen, wenn der Umsatz danach über dem 4,5-Fachen läge (Puffer), und einen Verkauf vor 6 Monaten nur bei Stop-Loss erlauben.
  - `js/autopilot.js`, `pilotPruefung()`: Die Morgen- und Abendprüfung nennt die Steuer-Ampel.
  - `js/export.js`: Jahres-Journal (Kaufdatum, Verkaufsdatum, Haltedauer, Gewinn in CHF, Gebühren) für die Steuererklärung.

### 2. Kassa-Konto richtig nachbilden: keine Verkäufe vor der Bezahlung („Free Riding“)

- **Was:** Wenn A&T später über IBKR echt handelt, darf es eine Aktie nicht verkaufen, die mit noch **nicht gutgeschriebenem** Geld aus einem anderen Verkauf gekauft wurde. Das Übungs-Depot soll diese Regel schon jetzt einhalten, damit die Testphase ehrlich ist.
- **Warum halal:** Kassa-Konto ohne Kredit ist genau das, was der Nutzer will. Die Regel verhindert, dass der Broker im Hintergrund kurz Kredit gibt.
- **Belege:**
  - IBKR: Kassa-Konten bei Interactive Brokers U.K. unterliegen der US-Regel gegen Free Riding, weil die Konten von IB LLC in den USA geführt werden ([IBKR FAQ](https://www.interactivebrokers.com/support/faq/content/126537352)). Ein Verstoss führt zu **90 Tagen „Cash Up Front“** (nur noch Käufe mit gutgeschriebenem Geld). Jeder neue Verstoss startet die 90 Tage neu ([IBKR](https://www.interactivebrokers.com/support/faq/content/free-riding-violation-cash-account-699745149)).
  - Erlaubt ist: A verkaufen und mit dem Erlös am selben Tag B kaufen, **solange B gehalten wird, bis der Verkauf von A abgerechnet ist**.
  - Abrechnung (Settlement, Geld und Aktie wechseln wirklich den Besitzer): USA **1 Arbeitstag** (T+1) seit Mai 2024. Europa, Grossbritannien und SIX erst ab **11. Oktober 2027** T+1, bis dahin 2 Tage ([PwC](https://www.pwc.ch/en/insights/fs/T1-settlement-in-switzerland-and-liechtenstein.html)).
  - Nebenbei: Die US-Regel für Tageshändler mit 25'000 Dollar wird ab Juni 2026 schrittweise ersetzt, betrifft aber nur Margin-Konten ([FINRA 26-10](https://www.finra.org/rules-guidance/notices/26-10)). Für A&T ohne Bedeutung.
- **Gewinn und Risiko:** Kein Gewinn, aber ohne diese Regel könnte der Autopilot im Echthandel nach wenigen Tagen für 90 Tage halb gelähmt sein. Der Stop-Loss-Verkauf am Tag nach dem Kauf (heute möglich) wäre teilweise betroffen.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/depot.js`, `orderBuchen()`: Jeder Verkauf legt einen Eintrag in `d.unterwegs = [{ betrag, frei: datum }]` an (US: nächster Börsentag, andere Börsen: übernächster). `d.bargeld` bleibt wie heute, aber neu gibt es `freiesGeld()` = Bargeld minus Beträge, die noch unterwegs sind.
  - Jeder Kauf merkt sich `d.positionen[s].mitUnterwegs = true`, wenn er nicht ganz aus freiem Geld bezahlt wurde, und das Datum, an dem das Geld frei wird.
  - `orderRegeln()`: Verkauf ablehnen, wenn `mitUnterwegs` und das Datum noch nicht erreicht ist, mit dem Text „Kassa-Konto: erst ab … verkaufbar (Free-Riding-Regel)“. **Wichtig für den Stop-Loss:** `regelnPruefen()` muss solche Positionen am Kauftag mit einem engeren Abstand zum Stop behandeln oder nur mit freiem Geld kaufen. Einfachste Lösung: Der Autopilot kauft **nur mit freiem Geld**.
  - Echte Börsen-Feiertage für die Abrechnung: `js/welt.js` hat Öffnungszeiten, aber keine Feiertage. Für den Anfang reicht „nächster Wochentag“.

### 3. Kurssprung mit Grund: Sprünge mit Nachricht kaufen, Sprünge ohne Nachricht meiden

- **Was:** Eine Aktie springt an einem Tag um mehr als 5 bis 10 % mit viel Volumen. Gibt es dafür einen klaren Grund (Quartalszahlen, Erhöhung der Analysten-Empfehlung oder des Kursziels), steigt sie im Schnitt weiter. Gibt es **keinen** Grund, fällt sie im Schnitt zurück. A&T kauft am **nächsten** Tag nur die Sprünge mit Grund und hält 5 bis 20 Tage mit Stop-Loss.
- **Warum halal:** Normaler Kauf von Aktien der Halal-Liste.
- **Belege:**
  - Savor, Journal of Financial Economics 2012: Kurs-Schocks über ±10 % mit Analysten-Bericht laufen weiter, ohne Bericht kehren sie um. Gewinner minus Verlierer etwa 35 % pro Jahr ([Penn](https://repository.upenn.edu/fnce_papers/387), [CFA-Zusammenfassung](https://rpc.cfainstitute.org/research/cfa-digest/2013/02/stock-returns-after-major-price-shocks-the-impact-of-information-digest-summary)).
  - Govindaraj, Livnat, Savor & Zhao (1982 bis 2011): grosser Kursanstieg **plus** Erhöhung der Gewinn-Schätzung oder des Kursziels gegen das Spiegelbild: 1,31 % pro Monat ([Alpha Architect](https://alphaarchitect.com/2013/03/follow-the-trend-and-the-sell-side/)).
  - Jiang, Li & Wang, Journal of Financial Economics 2021 („Pervasive underreaction“, durchgehend zu schwache Reaktion): Nach Nachrichten läuft der Kurs noch mehrere Tage weiter, ohne Umkehr, und es lohnt sich nach Kosten ([SSRN](https://papers.ssrn.com/abstract=2679614)).
  - Chan, Journal of Financial Economics 2003: Drift nach Nachrichten, Umkehr nach Bewegungen ohne Nachricht, vor allem bei kleinen Aktien.
  - **Einschränkungen:** Alle Zahlen sind Gewinner **minus** Verlierer. Eine Zahl nur für die Kauf-Seite fand ich **nicht**. Der Effekt ist bei kleinen, wenig gehandelten Aktien am stärksten. Analysten-Erhöhungen **allein** bringen nach Kosten etwa nichts (Barber, Lehavy, McNichols & Trueman, Journal of Finance 2001), und der Kurs-Effekt einer Erhöhung hält nur etwa einen Monat ([Soucek & Wasserek](https://www.europa-uni.de/site-wiwi/de/forschung/publikationen-projekte/dp/_dokumente/358_Soucek_Wasserek.pdf)). Bei Kurszielen kehrt der Kurs nach der ersten Reaktion eher um ([Han, Kang & Kim](https://scholars.duke.edu/publication/762064)).
- **Gewinn und Risiko:** Mittel, **für A&T nicht belegt**. Risiko: Nach Quartalszahlen sind die Sprünge gross und schwankend. Darum kleine Positionsgrösse und Stop unter dem Tief des Sprung-Tages.
- **Wichtig:** Diese Regel widerspricht der heutigen 20-Punkte-Prüfung („heute 0 bis +4 %“, „5 Tage höchstens +10 %“). Sie ist darum ein **eigener Einstieg** mit eigener, kleiner Prüfliste, nicht ein Punkt der bestehenden.
- **Automatisierung:** voll. Yahoo liefert über das Python-Paket yfinance `earnings_dates` (Termine der Quartalszahlen) und `upgrades_downgrades` (Empfehlungs-Änderungen mit Datum, vor allem USA) ([yfinance](https://ranaroussi.github.io/yfinance/reference/api/yfinance.Ticker.html)).
- **Bauplan für A&T:**
  - KI-Gehirn: neue Route `/abo/ereignisse?symbol=` gibt die letzten Quartalszahlen-Termine und die Empfehlungs-Änderungen der letzten 5 Tage zurück.
  - `js/labor.js`, neue Funktion `sprungMitGrund(symbol)`: prüft im Verlauf (`/abo/verlauf`, mit Volumen `v`), ob gestern oder vorgestern ein Tagesgewinn über 5 % mit mehr als dem 2-fachen 20-Tage-Volumen war, und ob es am selben oder am Vortag ein Ereignis gab. Antwort `"mit Grund" | "ohne Grund" | null`.
  - `js/depot.js`, `kandidaten()`: zweite Quelle „Sprung mit Grund“ neben den heutigen Kandidaten. Kauf nur, wenn der Kurs heute **nicht unter die Mitte** des Sprung-Tages gefallen ist.
  - `js/strategie.js`: neue Funktion `sprungCheckliste()` mit den gleichen Halal-, Boykott-, Branchen- und Zeit-Punkten wie `kaufCheckliste()`, aber ohne „0 bis +4 %“.
  - `js/labor.js`, `SETUP_GRUPPEN`: Gruppe „Sprung mit Grund / ohne Grund / kein Sprung“. Erst nach 30 bis 50 Trades im Übungs-Depot entscheiden.

### 4. Rummel-Aktien meiden: kein Kauf nach einem Ansturm der Kleinanleger

- **Was:** Wenn eine kleinere Aktie auf den Listen der „Top-Gewinner“ steht und plötzlich ein Vielfaches des üblichen Volumens hat, kaufen viele Kleinanleger gleichzeitig. Danach fällt sie im Schnitt. A&T kauft solche Aktien in den folgenden 20 Tagen nicht, ausser es gab einen echten Grund (Nummer 3).
- **Warum halal:** Nur ein Filter. Er schützt ausserdem vor dem Herdentrieb, der dem Glücksspiel nahekommt.
- **Belege:**
  - Barber, Huang, Odean & Schwarz, Journal of Finance 2022 (Daten von Robinhood 2018 bis 2020): Die meistgekauften Aktien des Tages brachten in den 20 Tagen danach **−4,7 %** gegenüber dem Markt, bei extremem Ansturm etwa −9 %. Der Ansturm lässt sich aus grossen Kursbewegungen und hohem Volumen des Vortags vorhersagen ([RePEc](https://ideas.repec.org/a/bla/jfinan/v77y2022i6p3141-3190.html)).
  - Mehr Google-Suchen nach einer Aktie bringen 2 Wochen höhere Kurse, dann eine Umkehr, vor allem bei kleinen Aktien ([Da, Engelberg & Gao, Journal of Finance 2011](https://www3.nd.edu/~zda/)). Neuere Nachprüfungen sind gemischt.
  - Käufe nach Hinweisen in sozialen Medien brachten 1,6 bis 2,8 % weniger als andere Käufe am gleichen Tag ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9210333)).
- **Gewinn und Risiko:** Vermiedene Verluste. Passt zum MAX-Filter (Platz 7) und lässt sich mit ihm zu **einem** Prüfpunkt zusammenlegen.
- **Automatisierung:** voll, nur Kurs und Volumen.
- **Bauplan für A&T:** `js/strategie.js`, `kaufCheckliste()`: den geplanten MAX-Punkt (4. Dezember) erweitern zu „Kein Lotterie- oder Rummel-Sprung in den letzten 20 Tagen (Tag über +15 % mit mehr als 5-fachem Volumen, ohne Nachricht)“. Daten aus `trendDaten()` in `js/labor.js` mit der Volumen-Liste `v` (siehe 5. Dezember, Nummer 2).

### 5. Kosten im Detail: Limit-Aufträge, erste halbe Stunde an **allen** Börsen meiden

- **Was:** Zwei kleine Ergänzungen zu Platz 2. Erstens: Aufträge als Limit oder als „Mitte zwischen Kauf- und Verkaufspreis“ statt als Markt-Auftrag. Zweitens: Die Regel „nicht in der ersten Stunde“ gilt im Code heute **nur für US-Aktien** (`!us || …` in `kaufCheckliste()`). An Börsen wie London, Tokio oder Riad kann A&T direkt nach Börsenbeginn kaufen, wenn die Spannen am grössten sind.
- **Warum halal:** Nur Kosten sparen.
- **Belege:**
  - Die Spanne (Spread, Abstand zwischen Kauf- und Verkaufspreis) ist direkt nach Börsenbeginn am grössten und beruhigt sich nach etwa 30 Minuten. Bei europäischen ETFs hat sie eine „L-Form“ ([Dimensional](https://www.dimensional.com/ch-en/insights/overview-of-the-european-etf-market)), bei 744 US-ETFs ebenso ([Alpha Architect](https://alphaarchitect.com/best-times-etf-investors-trade/)).
  - Limit-Aufträge von Kleinanlegern kosteten gut 0,1 % weniger als Markt-Aufträge, auch wenn man die nicht ausgeführten mitrechnet. Etwa 60 bis 65 % wurden ausgeführt ([SSRN 4964266](https://papers.ssrn.com/ab_id=4964266)).
  - HLAL hat laut ETFRC eine mittlere Spanne von etwa **0,12 %** ([ETFRC](https://www.etfrc.com/HLAL)), SPUS deutlich weniger (Momentaufnahme etwa 0,02 %).
  - IBKR bietet die Auftragsarten **MIDPRICE** (Mitte der Spanne) und **Adaptive** (beginnt innerhalb der Spanne, „Patient“ = geduldig) über die Web-Schnittstelle ([IBKR Midprice](https://www.interactivebrokers.com/docs/web-api/order-types/algos/ib/midprice)). Die eigenen Zahlen von IBKR (0,021 % Kosten im August 2026) sind nicht unabhängig geprüft ([IBKR](https://www.interactivebrokers.com/en/trading/smart-routing.php)).
- **Gewinn und Risiko:** Bei 2 Käufen pro Tag zu 2'000 Dollar etwa 2 bis 4 Dollar pro Tag gespart. Klein, aber sicher.
- **Bauplan für A&T:**
  - `js/strategie.js`, `kaufCheckliste()`: den Punkt „Nicht in der ersten Stunde“ für alle Börsen gelten lassen. Neue Hilfsfunktion `minutenSeitBeginn(code)` in `js/welt.js` aus `BOERSEN_ZEIT` und `ortsZeit()` (Ortszeit minus `z[1]`). Für Nicht-US-Börsen reichen 30 Minuten.
  - `js/depot.js`, `orderBuchen()`: Im Übungs-Depot die halbe Spanne als Kosten abziehen, wenn Yahoo Geld- und Briefkurs (`bid`, `ask`) liefert. So misst das Labor ehrlicher.
  - Später, Route `/broker/order` im KI-Gehirn: `orderType: "MIDPRICE"` oder `strategy: "Adaptive"` mit `adaptivePriority: "Patient"`, nie Markt-Auftrag. Nur Tages-Aufträge.

### 6. Halal-ETFs nach europäischem Recht, die an der SIX handeln

- **Was:** Ergänzung zur offenen Frage vom 5. Dezember. Neben den Wahed-ETFs in London gibt es Scharia-ETFs **direkt an der Schweizer Börse SIX**:

  | ETF | ISIN | Kosten pro Jahr | Kürzel | Hinweis |
  | --- | --- | --- | --- | --- |
  | iShares MSCI World Islamic | IE00B27YCN58 | 0,30 % | SIX: ISWD (USD), wohl `ISWD.SW` | BlackRock streicht am **15. Dezember 2026** eine Handelslinie, welche ist offen |
  | HSBC MSCI World Islamic Screened | IE000X9FTI22 | 0,30 % | SIX: HIWO | HSBC hat seine Islamic-Reihe an der SIX gelistet |
  | iShares MSCI USA Islamic | IE00B296QM64 | 0,30 % | London: ISDU (USD) | |
  | Invesco Dow Jones Islamic Global Developed | IE000UOXRAM8 | 0,40 % | London: IGDA | |

  Quellen: [iShares](https://www.ishares.com/ch/individual/en/products/251394/), [ETF Strategy](https://www.etfstrategy.com/hsbc-rolls-out-islamic-esg-etfs-on-six), [justETF](https://www.justetf.com/en-ch/how-to/invest-islamic.html). Die Yahoo-Kürzel sind **nicht geprüft**.
- **Neu zu US-ETFs:** Die Schweiz gehört nicht zum EWR. Berichte bis 2024 sagen, dass IBKR Kunden aus der Schweiz US-ETFs wie SPUS wieder kaufen lässt ([The Poor Swiss](https://thepoorswiss.com/swiss-investors-lose-access-us-domiciled-etfs/), [Mustachian-Post-Forum](https://forum.mustachianpost.com/t/i-can-not-invest-in-us-domiciled-etf-anymore-with-ib-please-help/10208/134)). Eine Bestätigung für 2026 fand ich nicht. Der Nutzer kann das im IBKR-Übungskonto mit einem Testkauf von SPUS prüfen.
- **Warum wichtig:** Ein ETF an der SIX wird in Franken oder Dollar ohne Auslandsbörse gehandelt. Bei IBKR U.K. fällt keine Stempelsteuer an. Ein Vergleich der Indizes: MSCI World Islamic 2025 +17,9 % gegen MSCI World +21,1 %, im Krisenjahr 2022 aber −13,7 % gegen −19,5 % (Faktenblätter von MSCI). Halal kostet in Tech-Jahren also Rendite, schützt in Krisen.
- **Bauplan für A&T:** `js/labor.js`, `HALAL_ETF_UNIVERSUM`: `{ symbol: "ISWD.SW", name: "iShares MSCI World Islamic (SIX)", bereich: "Welt (UCITS, SIX)" }` und `{ symbol: "HIWO.SW", name: "HSBC MSCI World Islamic Screened (SIX)", bereich: "Welt (UCITS, SIX)" }`. Nach dem 15. Dezember prüfen, ob die Linie noch Kurse liefert. `etfUniversumAufnehmen()` meldet fehlende Kurse schon heute. Wichtig: Die Boykott-Prüfung von A&T gilt für Einzelaktien. Ein Welt-ETF enthält auch Firmen, die auf der Boykott-Liste stehen können. Nur die Wahed-ETFs prüfen zusätzlich Menschenrechte. Das muss der Nutzer selbst abwägen.

### 7. Gewinn-Saisonalität bei Quartalszahlen (nur im Labor)

- **Was:** Manche Firmen haben jedes Jahr im gleichen Quartal ihre besten Zahlen (z. B. Spielwaren im vierten Quartal). Vor den Zahlen ihres „starken“ Quartals steigen diese Aktien im Schnitt mehr. Ähnlich: Aktien, die an früheren Zahlen-Tagen stark stiegen, tun das oft wieder.
- **Belege:** Oberstes Fünftel der Saisonalität 0,65 % pro Monat Mehrertrag, auch die Kauf-Seite allein ist positiv. Der Effekt liegt vor allem um den Tag der Zahlen ([Chang, Hartzmark, Solomon & Soltes, Review of Financial Studies 2017](https://corpgov.law.harvard.edu/2016/09/22/being-surprised-by-the-unsurprising-earnings-seasonality-and-stock-returns), [Chicago Booth](https://www.chicagobooth.edu/review/cbr-briefing-41)). Frühere Zahlen-Tage: 0,40 % im untersten bis 0,79 % im obersten Fünftel ([Wharton-Entwurf](https://faculty.wharton.upenn.edu/wp-content/uploads/2012/04/Draft20111215p_edited.pdf)). Keine Prüfung nach Kosten und ausserhalb der USA gefunden.
- **Automatisierung:** voll. Yahoo liefert aber nur 4 bis 8 Quartale. Für 20 Quartale braucht es die kostenlose SEC-Schnittstelle (`https://data.sec.gov/api/xbrl/companyfacts/CIK##########.json`, nur US-Firmen).
- **Bauplan für A&T:** Ergänzt Platz 8. `js/labor.js`, neue Funktion `zahlenTagRendite(symbol)`: aus Tageskursen und `earnings_dates` (Route `/abo/ereignisse`, Nummer 3) die mittlere Rendite der letzten 4 bis 8 Zahlen-Tage. Bei mehreren Kandidaten mit Zahlen in der nächsten Woche den mit der höheren Rendite vorziehen. Labor-Gruppe „Zahlen-Tag-Geschichte hoch / tief“.

### Geprüft und für die Börse verworfen (diese Nacht)

- **KI-Stimmung aus Schlagzeilen** (ChatGPT liest Nachrichten und sagt den nächsten Tag voraus): Gewinner minus Verlierer etwa 0,34 bis 0,38 % pro Tag vor Kosten, aber die **Kauf-Seite allein nur etwa 0,09 % pro Tag**. Drei Viertel des Gewinns kommen aus Leerverkäufen. Bei 0,25 % Kosten pro Trade bleibt wenig, und der Effekt sinkt, je mehr Anleger KI nutzen ([Lopez-Lira & Tang, arXiv](https://arxiv.org/html/2304.07619v6), [Kirtac & Germano 2024](https://arxiv.org/html/2412.19245v1)). Yahoo liefert keine alten Schlagzeilen für einen Rückblick-Test. **Höchstens als Bremse:** kein Kauf bei klar schlechter Nachricht über Nacht. Das tut die KI über `nachrichtenText()` schon.
- **SEC-Meldungen (8-K) und „Lazy Prices“** (Firmen, die ihren Jahresbericht kaum ändern): Gewinn vor allem auf der Leerverkaufs-Seite oder über Monate, Daten nicht bei Yahoo ([Cohen, Malloy & Nguyen 2020](https://www.nber.org/papers/w25084)).
- **Technologie- und Analysten-Verbindungen zwischen Firmen:** stark in Studien, aber Daten (Patente, Analysten-Abdeckung) nicht verfügbar ([Ali & Hirshleifer 2020](https://www.nber.org/papers/w25201)).
- **Aufnahme in den S&P 500:** Der Effekt sank von 7,4 % in den 1990er-Jahren auf 0,8 % (2010 bis 2020, nicht signifikant) ([Greenwood & Sammon, Journal of Finance 2025](https://www.nber.org/papers/w30748)). Neu aufgenommene Russell-Aktien drehen nach der Umstellung im Juni um etwa 2 % zurück ([Dimensional](https://www.dimensional.com/us-en/insights/even-migrating-stocks-face-index-reconstitution-costs)). Höchstens: keine frischen Russell-Aufnahmen Ende Juni und im Juli kaufen.
- **Abspaltungen (Spin-offs):** wirken über 1 bis 3 Jahre und waren in späteren Tests „wackelig“ ([McConnell et al. 2001](https://business.purdue.edu/faculty/mcconnell/publications/spinoffs-ex-ante-2001-vol74.pdf)).
- **Kurslücken (Gaps) als eigene Strategie:** überschneidet sich mit dem Über-Nacht-Effekt und der Tages-Umkehr. Übrig bleibt nur: nach einer grossen Lücke nach oben nicht zur Eröffnung kaufen.
- **Gleiche Halbstunde wie an den Vortagen** (Heston, Korajczyk & Sadka 2010): zu klein für Kleinanleger, höchstens für den Zeitpunkt von Aufträgen.
- **Zum Labor notiert, aber nicht priorisiert:** IBS-Regel bei ETFs (Kauf, wenn der Schluss im untersten Fünftel der Tagesspanne liegt; seit 2015 deutlich schwächer, [Kinlay](https://jonathankinlay.com/?p=2199)), Woche des Options-Verfalls (Kalender-Effekt, keine Optionen nötig, [Stivers & Sun 2013](https://ideas.repec.org/a/eee/jbfina/v37y2013i11p4226-4240.html)), Tage mit wichtigen US-Wirtschaftsdaten ([Savor & Wilson 2013](https://ideas.repec.org/a/cup/jfinqa/v48y2013i02p343-375_00.html)).

### Konkurrenz und Belege zu Bots: was neu ist

1. **Rückblick-Tests sagen fast nichts über die Zukunft.** Bei 888 Algorithmen auf Quantopian erklärte die Sharpe-Kennzahl (Gewinn im Verhältnis zur Schwankung) im Rückblick nur **1 bis 2 %** der späteren echten Ergebnisse. Je mehr getestet wurde, desto grösser die Lücke. Gut vorhersagbar waren dagegen Schwankung und grösster Einbruch ([Quantpedia](https://quantpedia.com/quantopians-academic-paper-about-in-vs-out-of-sample-performance-of-trading-alg/)). **Für A&T:** Der geplante Rückblick-Test soll vor allem **Risiko** (Einbruch, Schwankung) zeigen, nicht ein Gewinn-Versprechen. Wenige Regeln, wenig Herumprobieren.
2. **KI-Händler im Wettbewerb:** Im „Alpha Arena“-Turnier mit US-Aktien gewann ein Modell +12 %, laut einem nicht geprüften Bericht lagen aber nur 6 von 32 Teilnehmern im Plus ([Forklog](https://forklog.com/en/ai-model-grok-4-2-triumphs-in-trading-tournament/)). Fachleute sagen, kein KI-Bot habe bisher einen dauerhaften Vorteil gezeigt ([ThinkAdvisor, Mai 2026](https://www.thinkadvisor.com/2026/05/06/why-ai-bots-arent-ready-to-replace-your-fund-manager/)).
3. **Tageshändler verlieren fast immer:** In Taiwan erzielten weniger als 1 % verlässlich Gewinn nach Kosten (Barber, Lee, Liu & Odean 2014), in Brasilien verloren 97 % derer, die über 300 Tage handelten (Chague et al.). Die aktivsten Haushalte in den USA verdienten 11,4 % pro Jahr gegen 17,9 % des Marktes (Barber & Odean 2000). Das spricht zusammen mit der Steuer (Nummer 1) für **weniger** Handel.
4. **eToro, drittes Quartal 2026:** Nutzer können eigene KI-Agenten (Claude, ChatGPT, Grok) anschliessen. Die Zahl der Schnittstellen-Nutzer stieg um 250 % in einem Quartal. **Zahlen zum Ergebnis der Agent Portfolios gibt es keine** ([Finviz](https://finviz.com/news/419848/etoro-reports-third-quarter-2026-results)).
5. **Musaffa** bietet inzwischen auch Optionen an, **Pionex** handelt 280 „tokenisierte“ Aktien über Krypto-Stablecoins ohne Aktionärsrechte. Beides ist für A&T ausgeschlossen. **Trade Republic** ist weiterhin nicht in der Schweiz. Bei True Wealth, finpension, VIAC und Selma gibt es keine Scharia-Produkte, nur Nachhaltigkeit. PostFinance hat seinen Anteil an Yuh an Swissquote verkauft.
6. **IBKR für Einzelpersonen:** OAuth 2.0 (automatische Anmeldung) ist ausdrücklich **nicht** für Einzelkonten ([IBKR](https://www.interactivebrokers.com/docs/web-api/authentication/oauth-2/register)). Laut der Gemeinschaft hinter dem Python-Paket ibind haben sich aber viele Einzelpersonen für **OAuth 1.0a** registriert ([ibind-Wiki](https://github.com/Voyz/ibind/wiki/OAuth-1.0a)). Das könnte die tägliche Handanmeldung ersparen. Nicht offiziell, beim IBKR-Support nachfragen. Eine eigene Schweizer IBKR-Firma für Kundenkonten gibt es weiterhin nicht, Konten laufen über IBKR U.K.

---

### Ausserhalb der Börse

#### 8. Defekte Jura-Kaffeemaschinen kaufen, instand stellen, verkaufen

- **Was:** Defekte Kaffeevollautomaten von Jura (Schweizer Marke, sehr gefragt) auf Ricardo und Tutti günstig kaufen, mit Dichtungen und Brüheinheit instand stellen, entkalken und mit eigener Garantie verkaufen.
- **Warum halal:** Zuerst kaufen und besitzen, echte Arbeit, die den Wert schafft. Im Inserat offen schreiben: „Defekt gekauft, von mir revidiert, 6 Monate Garantie von mir“. Jura und De'Longhi fand ich auf keiner Boykott-Liste ([BDS](https://www.bdsmovement.net/whattoboycott)).
- **Belege (Angebotspreise, keine Verkaufspreise):**
  - Einkauf auf Ricardo: defekte Impressa Z8 bei CHF 27, Z5 und E75 je CHF 30 ([Ricardo Jura](https://www.ricardo.ch/de/b/jura/)).
  - Teile: Dichtungs-Set mit Ablassventil etwa 12 Euro, revidierte Brüheinheit etwa 50 Euro ([eBay](https://www.ebay.de/itm/176921535580), [eBay](https://www.ebay.de/itm/154938507274)). Anleitungen gibt es bei iFixit.
  - Verkauf: revidierte S8 mit 6 Monaten Garantie CHF 550 auf Tutti ([tutti](https://www.tutti.ch/de/vi/jura-s808-ab-service-6-monate-garantie/80887876)), ENA 7 CHF 200, E600 CHF 340. Fust verkauft offizielle Occasionen der W-Reihe ab CHF 1'130 ([Fust](https://www.fust.ch/kuechengeraete/jura-kaffeewelt/jura-kaffeevollautomaten-professional/jura-occasion-w4-dark-inox-sa-/p/IP551124OCC)).
- **Gewinn und Risiko:** Grobe eigene Schätzung CHF 150 bis 350 brutto pro Maschine bei 3 bis 6 Stunden Arbeit. 4 bis 8 Maschinen im Monat ergäben etwa CHF 600 bis 2'000. Risiko: Elektronik-Schäden, die sich nicht lohnen (Platine), Garantiefälle. Kapital CHF 500 bis 1'500. Geld kommt in 1 bis 4 Wochen. Wer gewerblich verkauft, haftet mindestens 1 Jahr für Mängel (siehe 2. Dezember).
- **Automatisierung:** Suche mit gespeicherten Ricardo- und Tutti-Suchen (E-Mail-Alarm), Rechnen voll. Reparatur, Fotos und Versand sind Handarbeit. **Das ist kein passives Geschäft.**
- **Bauplan für A&T:** In `js/occasion.js` eine Tabelle `JURA_MODELLE` (Modell, typischer Verkaufspreis revidiert, typische Teile und Kosten), die der Nutzer aus eigenen Verkäufen nachführt. Funktion `reparaturRechner(modell, angebot, teile)`: Höchstgebot = Verkaufspreis − Ricardo-Provision (Haushalt, aus `RICARDO_PROVISION`, 5. Dezember) − Teile − Versand − gewünschter Stundenlohn × Stunden. Dazu die Prüfliste „Vor dem Kauf fragen: Fehlermeldung? Pumpe läuft? Mahlwerk dreht?“.

#### 9. Alte Schweizer Qualitätsware für Käufer im Ausland

- **Was:** Gebrauchte Schweizer Qualitätsgeräte, die im Ausland gesucht sind, in der Schweiz günstig kaufen (Brockenhaus, Ricardo, Haushaltsauflösungen), prüfen oder warten und auf eBay oder Reverb international verkaufen. Beispiele: Revox-Tonbandgeräte, Bernina-Nähmaschinen, ausgemusterte Schweizer Armee-Rucksäcke, alte SBB- und Tourismus-Plakate.
- **Warum halal:** Kaufen, besitzen, ehrlich beschreiben. Revox-Geräte sind Tonbandgeräte, keine Musikinstrumente. Ob Bernina und Revox auf einer Boykott-Liste stehen, ist **nicht geprüft** (vor dem Start prüfen).
- **Belege (verkaufte Stücke 2025):** gewartete Revox B77 MKII 1'049 Euro, A77 355 bis 475 Euro ([eBay](https://www.ebay.de/itm/127420567926), [Reverb](https://reverb.com/item/98857801-revox-b77-tape-deck-2-track-vari-speed-3-75-7-5-ips-pro-tested-100-functional)). Bernina 930 Record 202 Euro bis etwa 830 Dollar ([eBay](https://www.ebay.de/itm/205736692531)). „Salz-und-Pfeffer“-Rucksäcke 88 bis 116 Dollar ([eBay](https://www.ebay.com/itm/226449274470)). Schweizer Einkaufspreise und Margen fand ich **nicht**.
- **Wichtige Warnung:** „Swiss Army“ ist eine geschützte Marke der armasuisse. Ein Laden in Thun musste die Bezeichnung entfernen, eine Strafe von CHF 5'000 drohte ([Blick](https://www.blick.ch/wirtschaft/wirbel-um-thuner-armee-shop-diese-produkte-duerfen-nicht-swiss-army-heissen-id15220184.html), [armasuisse](https://www.ar.admin.ch/en/brand-protection)). Neutral schreiben, z. B. „ehemaliges Material der Schweizer Armee“, und rechtlich prüfen lassen. Der Armee-Shop von RUAG (ArmyLiqShop) wollte laut RUAG Ende 2025 schliessen ([RUAG](https://ruag.ch/en/news/16-07-24/army-liq-shop-will-no-longer-be-operated)), ob er 2026 noch läuft, ist offen.
- **Gewinn und Risiko:** grob CHF 50 bis 500 pro Stück (eigene Schätzung). Käufer in der EU zahlen Einfuhr-Mehrwertsteuer und seit Juli 2026 3 Euro Zoll pro Warenart (5. Dezember). Schwere Geräte (Revox, Nähmaschinen) sind teuer im Versand und gehen leicht kaputt.
- **Automatisierung:** Suche über gespeicherte Suchen, Preis-Vergleich über die eBay Browse API (5'000 Abfragen pro Tag, [eBay](https://developer.ebay.com/develop/get-started/api-call-limits)), Inserate auf Reverb über die API. Kaufen, Prüfen, Verpacken ist Handarbeit.
- **Bauplan für A&T:** In `js/occasion.js` eine Funktion `auslandPreis(suchwort)`: holt über das KI-Gehirn laufende eBay-Angebote in Deutschland, Frankreich und den USA und rechnet mit dem `ausstiegsRechner` Versand, Gebühren und den EU-Zoll ein. Eine Liste `SCHWEIZER_KLASSIKER` mit Suchwörtern (Revox B77, Revox A77, Bernina 930, SBB-Plakat), die der Nutzer erweitert.

#### 10. Konkurs- und Firmen-Auktionen, nur für kleine Markenware

- **Was:** Bei Online-Versteigerungen von Konkursen und Firmen-Auflösungen kleine, gut versendbare Markenware kaufen (Gastro-Geräte, Messwerkzeug, Büro-Technik) und einzeln auf Ricardo verkaufen.
- **Warum halal:** Kauf mit klarer Beschreibung und Besichtigung. Keine gemischten Posten ohne Inhaltsliste (Gharar, siehe 2. Dezember).
- **Belege:** Beispiel Accell Suisse AG (Alpnach), 317 Lose, Zuschlag am 16. November 2026: Käufer zahlen **8 % Aufgeld plus 8,1 % Mehrwertsteuer**, Abholung vor Ort ([Bericht](https://pedelec-elektro-fahrrad.de/?p=671603)). Troostwijk verkauft „wie besehen“, wer nicht abholt, zahlt 25 % Strafe ([Troostwijk](https://service.troostwijkauctions.com/hc/en-us/articles/12095181500316-What-happens-if-I-do-not-pay-and-or-collect-my-lot-s-in-an-auction)). Bei Surplex (jetzt mit Karner & Dechow) ist das Aufgeld je Los verschieden ([Surplex](https://help.surplex.com/hc/en-gb/articles/32290390771857-What-costs-do-I-need-to-take-into-account)). Typisch sind laut BAZG 10 bis 20 % Aufgeld ([BAZG](https://www.bazg.admin.ch/dam/de/sd-web/V-gKIrkqkyXH/52_04_einfuhr_einesimauslandersteigertenoderzumverkaufaneinerauk.pdf)). Bei Losen aus der EU kommen Einfuhr-Mehrwertsteuer und Transport dazu.
- **Gewinn und Risiko:** Faustregel (eigene Rechnung): Zuschlag höchstens 50 % des realistischen Ricardo-Verkaufspreises. Bewertungen auf Trustpilot berichten von fehlenden Teilen und unbrauchbaren Maschinen. Nur Schweizer Auktionen in Abholdistanz.
- **Automatisierung:** Stichwort-Alarme der Auktions-Seiten, Bieten von Hand.
- **Bauplan für A&T:** `js/occasion.js`, `ausstiegsRechner()` um die Felder `aufgeld` (Prozent) und `mwstAufAufgeld` erweitern, damit das Höchstgebot das Aufgeld richtig abzieht: Höchstgebot = (Ziel-Einkaufspreis) ÷ (1 + Aufgeld) ÷ 1,081.

#### Kleine Ergänzung: Retro-Spiele und alte Computer nur als Preis-Prüfung

PriceCharting bietet eine bezahlte Schnittstelle mit Preisen verkaufter Stücke (laut Suchergebnis etwa 6 bis 99 Dollar pro Monat, [PriceCharting](https://www.pricecharting.com/price-guide)). Die Preise für häufige NES- und PS1-Spiele sinken inflationsbereinigt seit Ende 2021 ([wackoid](https://wackoid.com/game/the-retro-gaming-bubble-has-popped-heres-the-data/)), nur seltene Titel steigen. Verkaufte Amiga 1200 brachten etwa 900 Dollar. Für A&T höchstens als Preis-Prüfung bei Brockenhaus-Funden, kein eigenes Geschäft. Xbox- und Microsoft-Titel meiden (BDS nennt Microsoft und Xbox als vorrangiges Ziel, [BDS](https://bdsmovement.net/news/boycott-microsofts-xbox)).

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Gebrauchte Software-Lizenzen | In der Schweiz erlaubt für gekaufte Dauer-Lizenzen (Art. 12 Abs. 2 URG), aber Abos wie Microsoft 365 nicht, Microsoft verlangt Zustimmung bei Volumen-Lizenzen. Der Markt ist fast nur Microsoft, und BDS nennt Microsoft als vorrangiges Ziel ([itreseller](https://www.itreseller.ch/Artikel/103081/Gebrauchtlizenzen_Vielversprechend_aber_endlich.html), [BDS](https://bdsmovement.net/news/boycott-microsofts-xbox)). |
| Laptop-Posten aus Leasing-Rückläufern | Mindestmengen ab etwa 2'000 Euro oder 50 gleiche Geräte (Foxway), Revendo B2B ab 10 Geräten ([Foxway](https://resellers.foxway.com/used-computers-and-laptops), [Revendo](https://revendo.ch/en/pages/corporate-clients)). Die Grosshändler verkaufen selbst auf Galaxus. HP ist Boykott-Ziel, Windows ist Microsoft. Marge klein. |
| Bücher-Arbitrage | Kein Schweizer Online-Ankauf gefunden. AbeBooks und ZVAB gehören Amazon (Boykott). Versand und Zoll nach Deutschland fressen die kleine Marge. |
| Werbe-Arbitrage (AdSense, Besucher einkaufen und Werbung zeigen) | Google bestraft gekaufte Besucher aus unzulässigen Quellen ([Google](https://support.google.com/adsense/answer/16262554)). Kein Besitz einer Ware, Werbung für Zinsprodukte, Glücksspiel oder Alkohol nicht ausschliessbar. |
| Preisfehler ausnützen | Digitec und Galaxus stornieren offensichtliche Preisfehler, auch nach der Lieferung, und lehnen „nicht haushaltsübliche Mengen“ ab ([preispirat](https://www.preispirat.ch/preisfehler-belkin-soundform-immerse-in-ear-kopfhoerer-bei-digitec-und-galaxus/), [Galaxus-AGB](https://www.galaxus.at/wiki/6031)). Rechtlich ist ein Irrtum anfechtbar (Art. 24 OR). Einen erkannten Fehler des Verkäufers auszunützen, ist ethisch zweifelhaft. |
| Eigene Marke aus China (Private Label) | Möglich, aber ein Firmenaufbau, kein automatischer Handel: Produktsicherheit als Importeur (PrSG), für die EU ein Importeur mit EU-Adresse (GPSR), CHF 3'000 bis 10'000 Kapital, erste Verkäufe nach 3 bis 6 Monaten ([SECO](https://www.seco.admin.ch/de/online-handel)). |
| Modelleisenbahnen und Victorinox-Sondermodelle | Nische mit viel Fachwissen. Händler zahlen oft nur einen Bruchteil, viele Sets gehen auf Ricardo für wenige Franken weg. Die neuen Sondermodelle haben zu hohe Auflagen (15'000 Stück 2026, [Victorinox](https://www.victorinox.com/de-CH/Winter-Magic-Limited-Edition-2026/press/press-sak-winter-magic-2026/)). Höchstens Damast-Modelle älterer Jahre. |

**Automatisierung allgemein (bestätigt):** eBay verbietet seit 20. Februar 2026 Kauf-Agenten und KI-Bots, die ohne menschliche Prüfung bestellen ([The Register](https://www.theregister.com/2026/01/22/ebay_updates_legalese_to_ban/)). Für Tutti gibt es keine offizielle Schnittstelle, nur gespeicherte Suchen. Fremde Scraper sind nicht erlaubt. Die sichere Form bleibt: Alarme und Preis-Rechnung automatisch, **Kaufen immer durch den Menschen**.

### Für die nächste Nacht offen

- Netzwerk-Freigabe nötig für estv.admin.ch, bger.ch, interactivebrokers.com, arxiv.org, nber.org, justetf.com und six-group.com. Ohne Freigabe bleiben alle Zahlen aus zweiter Hand.
- Kreisschreiben 36 im Original lesen: 6 Monate oder 1 Jahr Haltedauer? Wie rechnet man den Umsatz bei einem Depot, das im Jahr aufgebaut wird? Gibt es Urteile zu automatischem Handel?
- Prüfen, welche Handelslinie von ISWD am 15. Dezember gestrichen wird, und die Yahoo-Kürzel `ISWD.SW` und `HIWO.SW`.
- Eine Zahl nur für die Kauf-Seite bei „Kurssprung mit Grund“ suchen (Nachprüfungen von Savor 2012 und Jiang, Li & Wang 2021).
- Ausserhalb: Schweizer Preise für Jura-Service, Boykott-Prüfung von Bernina und Revox, ob ArmyLiqShop 2026 noch verkauft, Galaxus-Bedingungen für Verkäufer.

---

## Nacht vom 5. Dezember 2026 (vierte Suche)

Rund 135 Suchen in drei getrennten Durchgängen: neue Börsen-Strategien (Studien aus Journal of Finance, Review of Financial Studies, Journal of Financial Economics, SSRN, arXiv), Konkurrenz und offene Fragen (Wahed, Zoya, Musaffa, IBKR, eToro, Robinhood, Composer, Public, QuantConnect, Alpaca, Trade Republic, Swissquote, Yuh), und neue Nischen ausserhalb der Börse (Ricardo, Reverb, Galaxus, Fundbüros, Sammelkarten, PC-Teile).

**Wichtig zu den Quellen:** Diese Nacht liess das Netzwerk **keine einzige Seite** zum Öffnen zu (unter anderem nber.org, arxiv.org, ideas.repec.org, interactivebrokers.com, zoya.finance, help.ricardo.ch, trackinsight.com). Alle Zahlen stammen aus den Zusammenfassungen in den Suchergebnissen. Die Links unten führen zu den richtigen Seiten, aber die Zahlen sind **vor dem Bauen im Original nachzuprüfen**.

**Neu im App-Code (A&T 5.31):** Neustart des Übungs-Depots mit 100'000 und eine feste 20-Punkte-Prüfung vor jedem Kauf (Trend über Wochen, heute 0 bis +4 %, Branchen-Grenze, nicht in der ersten und letzten Stunde, höchstens 8 Positionen, höchstens 2 Käufe pro Tag). Die Vorschläge unten bauen darauf auf und fügen höchstens **einen oder zwei** neue Prüfpunkte dazu.

### Wichtigste Erkenntnis zuerst

**Der grösste belegte Hebel für den Gewinn sind die Kosten, nicht ein neues Signal.** Neue Übersichts-Studien zeigen: Bei grossen, viel gehandelten Aktien bringt eine typische veröffentlichte Börsen-Regel nach 2005 nur noch etwa **0,04 bis 0,10 % pro Monat** ([Chen & Velikov, JFQA 2023](https://www.cambridge.org/core/journals/journal-of-financial-and-quantitative-analysis/article/zeroing-in-on-the-expected-returns-of-anomalies/945133D5A3ECEEAF466AEE91551FD225); [Chen & Welch, arXiv Juli 2026, noch nicht begutachtet](https://arxiv.org/abs/2607.06502)). Ein Kauf und Verkauf über eine Schweizer Bank kostet dagegen schnell **3 % hin und zurück** (Courtage, Währungswechsel, Stempelsteuer). Wer zwei Mal am Tag handelt, verliert so jede kleine Kante. Darum steht der günstige Broker diese Nacht auf Platz 1.

Zweite Erkenntnis: **Die Konkurrenz hat keinen belegten Vorsprung beim Gewinn.** eToro, Robinhood, Public und Composer bauen KI-Agenten und Strategie-Baukästen, aber keine dieser Firmen zeigt unabhängig geprüfte Zahlen, dass ihre Agenten einen günstigen Index schlagen. Der Vorteil von A&T bleibt: Halal-Prüfung, feste Regeln im Programm, ehrliche Auswertung im Labor.

---

### 1. Kosten senken: günstiger Broker, Dollar auf Vorrat, weniger Umschlag

- **Was:** Für den späteren Echthandel einen Broker wählen, der pro Kauf etwa 0,05 bis 0,15 % kostet statt 1,5 %. Dazu Franken nur selten und in grossen Beträgen in Dollar wechseln, und den Autopiloten so bauen, dass er weniger hin und her handelt.
- **Warum halal:** Nur Kosten sparen. Wichtig: Beim Auslands-Broker **kein Margin-Konto** eröffnen, sondern ein **Kassa-Konto** (Cash Account, nur eigenes Geld, kein Kredit). Auf Bargeld im Konto darf kein Zins gutgeschrieben werden, oder ein trotzdem gezahlter Zins wird gespendet.
- **Belege:**
  - Geschätzte Kosten für einen Kauf von 2'000 Dollar, bezahlt aus Franken (eigene Rechnung aus den Preislisten, keine Offerte der Broker):

    | Broker | Courtage | Wechsel CHF → USD | Stempelsteuer 0,15 % | Etwa total |
    | --- | --- | --- | --- | --- |
    | IBKR (über Interactive Brokers U.K.) | 0,35 bis 1 Dollar | 0,002 %, mindestens 2 Dollar pro Wechsel | keine (Auslands-Broker) | **1 bis 3 Dollar (0,05–0,15 %)** |
    | Saxo Schweiz | etwa 1,60 Dollar | bis 0,25 % | etwa 3 Dollar | etwa 9 bis 10 Dollar (0,5 %) |
    | Swissquote | etwa 10 Dollar | etwa 0,95 % | etwa 3 Dollar | etwa 33 Dollar (1,6 %) |
    | Yuh | 0,5 % | 0,95 % | wohl etwa 3 Dollar | über 30 Dollar (1,5 %) |

    Quellen: [IBKR Courtage](https://www.interactivebrokers.com/en/pricing/commissions-stocks.php), [IBKR Devisen](https://www.interactivebrokers.com/en/pricing/commissions-spot-currencies.php), [Stempelsteuer (The Poor Swiss)](https://thepoorswiss.com/swiss-stamp-tax-duty/), [Moneyland zu Saxo](https://www.moneyland.ch/en/saxo-bank/online-trading/online-trading), [Yuh-Test](https://thepoorswiss.com/yuh-review/), [BrokerChooser Schweiz](https://brokerchooser.com/switzerland).
  - Die Umsatzabgabe (Stempelsteuer) von 0,15 % pro Seite auf ausländische Wertpapiere fällt nur an, wenn ein Schweizer Effektenhändler beteiligt ist. Ob Saxo Schweiz sie verlangt, ist **nicht geprüft**.
  - Nur Strategien mit weniger als etwa 50 % Umschlag pro Monat behielten nach Kosten einen Gewinn. Am besten wirkt eine **Halte-Spanne** (strenge Regel zum Kaufen, lockere Regel zum Halten) ([Novy-Marx & Velikov, Review of Financial Studies 2016](https://www.nber.org/papers/w20721)).
- **Gewinn und Risiko:** Bei 2 Käufen pro Tag zu je 2'000 Dollar und Verkauf nach einigen Tagen spart IBKR gegenüber einer Schweizer Bank grob 1'000 Franken pro Monat. Das ist **kein Gewinn aus dem Markt, sondern weniger Verlust**, aber sicherer als jedes Signal. Risiko: Auslands-Broker, Konto in Grossbritannien, Einlagensicherung dort. Steuerlich muss der Nutzer die Abrechnungen selbst für die Steuererklärung aufbereiten.
- **Automatisierung:** voll, aber mit einer Hürde: Bei IBKR gibt es für **Einzelpersonen kein OAuth** (automatische Anmeldung). Man muss ein kleines Java-Programm, das „Client Portal Gateway“, auf dem eigenen Computer laufen lassen und sich **jeden Tag einmal von Hand** anmelden ([IBKR Gateway Grenzen](https://www.interactivebrokers.com/docs/web-api/authentication/cpgw/limitations-of-the-client-portal-gateway), [Handel für Einzelpersonen](https://www.interactivebrokers.com/docs/web-api/trading/getting-started/trading-access-for-individuals)). Jedes IBKR-Konto hat ein **Übungskonto** mit gleichen Rechten ([IBKR Paper](https://www.interactivebrokers.com/docs/web-api/authentication/paper)).
- **Braucht vom Nutzer:** Konto-Eröffnung bei IBKR (Pro, Kassa-Konto), einmal Franken in Dollar wechseln, tägliche Anmeldung.
- **Bauplan für A&T:**
  - `js/depot.js`, `leeresDepot()` und `gebuehrSatz()`: Statt einem festen Satz von 0,5 % ein **Broker-Profil** wählen lassen (`d.broker = "ibkr" | "swissquote" | "yuh" | "saxo"`). Neue Funktion `gebuehrFuer(wert, waehrung)` rechnet Courtage mit Mindestbetrag, Wechselkosten nur bei Bedarf und Stempelsteuer. `orderBuchen()` ruft sie statt `gebuehrSatz()` auf. So zeigt das Übungs-Depot echte Kosten, und die Testphase misst ehrlich.
  - `js/strategie.js`, `kaufCheckliste()`: neuer Prüfpunkt „Erwarteter Gewinn mindestens 3-mal die Kosten“ (Kosten hin und zurück aus `gebuehrFuer`, Gewinn-Ziel aus den Auto-Einstellungen).
  - Halte-Spanne: in `regelnPruefen()` (`js/depot.js`) eine Position nicht schon verkaufen, weil sie nicht mehr unter den besten 10 Kandidaten ist, sondern erst, wenn der Stop greift oder der Trend bricht (unter dem 20-Tage-Schnitt).
  - Echthandel später: Das KI-Gehirn (lokales Programm) leitet Aufträge an das IBKR-Gateway auf `https://localhost:5000/v1/api` weiter. Neue Route `/broker/order`. Eine reine Web-Seite kann IBKR nicht direkt erreichen. Zuerst nur mit dem IBKR-Übungskonto.

### 2. Kurzfrist-Momentum nur bei viel gehandelten Aktien

- **Was:** Bei Aktien, die im letzten Monat **sehr viel gehandelt** wurden (hoher Umschlag, Turnover, gehandelte Aktien geteilt durch alle Aktien), laufen die Gewinner des Monats weiter. Bei wenig gehandelten Aktien drehen die Gewinner dagegen um. A&T kauft Monats-Gewinner darum **nur**, wenn ihr Umschlag hoch ist.
- **Warum halal:** Nur eine Auswahl-Regel für normale Käufe.
- **Belege:**
  - Unter den Aktien mit dem höchsten Umschlag liefen die Gewinner des letzten Monats weiter: etwa 1,37 % pro Monat (Gewinner minus Verlierer, 1963 bis 2018, t-Wert 4,7). Der Effekt fand sich in 22 weiteren Ländern, überstand die Kosten, war **bei den grössten und liquidesten Aktien am stärksten** und hatte weniger Einbrüche als normales Momentum ([Medhat & Schmeling, Review of Financial Studies 2022](https://econpapers.repec.org/RePEc:oup:rfinst:v:35:y:2022:i:3:p:1480-1526.), [Alpha Architect Zusammenfassung](https://alphaarchitect.com/short-term-momentum/)).
  - **Einschränkungen:** Die Zahl ist für Gewinner **minus** Verlierer. Die Verlierer-Seite (Leerverkauf) ist für A&T verboten, der Gewinn nur mit Käufen ist also kleiner. Eine Prüfung mit Daten nach 2018 fand ich nicht.
  - Passt gut zu Platz 3 (Kurzfrist-Umkehr): Die Studie zeigt, dass Umkehr bei **wenig** gehandelten Aktien stattfindet. Beide Regeln zusammen teilen die Aktien sauber auf.
- **Gewinn und Risiko:** Nur Kauf-Seite, nach Kosten vielleicht 0,3 bis 0,6 % pro Monat auf dem Momentum-Topf, **nicht für A&T belegt**. Risiko: Viel gehandelte Aktien sind oft „heisse“ Aktien. Darum zusammen mit dem MAX-Filter (Platz 5) prüfen.
- **Automatisierung:** voll. Yahoo liefert das Handelsvolumen pro Tag und die heutige Zahl der Aktien (`sharesOutstanding`). Mit der heutigen Aktienzahl ist der Umschlag nur eine Näherung, das reicht für einen Filter.
- **Bauplan für A&T:**
  - KI-Gehirn, Route `/abo/verlauf`: zusätzlich die Liste `v` (Tagesvolumen) zurückgeben, falls noch nicht vorhanden.
  - `js/labor.js`, `trendDaten()`: `umschlag21` = Summe der Volumen der letzten 21 Tage ÷ Aktienzahl. Dazu `umschlagRang` = Rang innerhalb der geprüften Halal-Aktien derselben Börse (0 bis 1).
  - `js/strategie.js`, `kaufCheckliste()`: Prüfpunkt „Viel gehandelt (Umschlag im oberen Drittel seiner Börse)“, aber **nur** wenn die Aktie wegen ihres Monats-Gewinns gekauft werden soll.
  - `js/labor.js`, `SETUP_GRUPPEN`: Gruppe „Umschlag tief / mittel / hoch“, damit das Labor nach 50 Trades zeigt, ob die Regel in A&T wirkt.

### 3. Glattes Momentum („Frosch im Topf“)

- **Was:** Zwei Aktien sind in 3 Monaten je 20 % gestiegen. Die eine in vielen kleinen Schritten, die andere in zwei grossen Sprüngen. Die **glatte** Aktie steigt danach im Schnitt weiter, die sprunghafte kaum. Der Name kommt vom Bild eines Froschs, der langsames Erwärmen nicht bemerkt: Anleger reagieren zu spät auf viele kleine gute Nachrichten.
- **Warum halal:** Nur eine Auswahl-Regel.
- **Belege:**
  - Bei gleichem Kursgewinn brachte Momentum mit glattem Verlauf etwa 5,9 %, mit sprunghaftem Verlauf etwa −2,1 % in den folgenden Monaten (USA, 1927 bis 2007). Der Gewinn kehrte später nicht um ([Da, Gurun & Warachka, Review of Financial Studies 2014](https://econpapers.repec.org/RePEc:oup:rfinst:v:27:y:2014:i:7:p:2171-2218.), [PDF](https://www3.nd.edu/~zda/Frog.pdf)).
  - In anderen Industrie- und Schwellenländern bestätigt ([Goyal, Jegadeesh & Subrahmanyam 2022](https://www.bwl.uni-mannheim.de/media/Lehrstuehle/bwl/Area_Finance/Finance_Area_Seminar/FSS_2022/Goyal_Paper.pdf)).
  - **Einschränkungen:** Bei grossen Firmen mit viel Medien-Aufmerksamkeit ist der Effekt kleiner. Eine Prüfung nach Kosten und nach 2014 fand ich nicht.
- **Gewinn und Risiko:** Klein bis mittel. Der grösste Nutzen für A&T: Sprunghafte Aktien haben auch grössere Kurslücken, die den Stop-Loss überspringen. Der Filter senkt also auch das Risiko.
- **Automatisierung:** voll, nur Tagesschlusskurse.
- **Bauplan für A&T:**
  - `js/labor.js`, `trendDaten()`: `glatt60` berechnen. Über die letzten 60 Tage: Anteil der Tage im Minus minus Anteil der Tage im Plus, mal Vorzeichen des 60-Tage-Gewinns. **Negativ = glatt** (gut), positiv = sprunghaft. Die Studie misst über 12 Monate. 60 Tage sind eine Anpassung an A&T und im Labor zu prüfen.
  - `js/labor.js`, `trendText()`: „Verlauf: glatt (−0,12)“ oder „sprunghaft (+0,05)“ für die KI.
  - `js/strategie.js`: **kein harter Prüfpunkt**, sondern bei mehreren Kandidaten den glatteren vorziehen. So bleibt die 20-Punkte-Prüfung schlank.

### 4. Halal-Status am Rand: Aktien meiden, die bald von der Liste fallen könnten

- **Was:** Wenn eine Aktie aus einem Scharia-Index fällt, müssen Halal-Fonds sie verkaufen. In Malaysia und weltweit (Dow Jones Islamic) fielen solche Aktien kurzfristig. Aufnahmen stiegen. A&T meidet darum Aktien, deren Schulden- oder Bargeld-Quote **knapp unter der Grenze** von 30 % liegt.
- **Warum halal:** Passt genau zum Ziel: Die Aktie soll auch morgen noch halal sein. Kein Verkaufszwang mitten im Trade.
- **Belege:**
  - Malaysia, Liste der Wertpapier-Kommission 2000 bis 2016: 370 Aufnahmen, 284 Streichungen. Aufnahmen brachten dauerhaft höhere Renditen, Streichungen kurzfristig tiefere ([HBKU](https://elmi.hbku.edu.qa/en/publications/religious-investor-sentiment-shariah-compliance-impact-and-theolo/)).
  - Dow Jones Islamic World, 1999 bis 2012, 8'250 Aktien: Aufnahme positiv, Streichung negativ, stärker in Schwellenländern ([Mazouz et al., Journal of Business Ethics 2019](https://orca.cardiff.ac.uk/id/eprint/96344/2/JBE-ORCA%5B1%5D.pdf)).
  - **Gegenstimmen:** In Indonesien kein Effekt. In den USA nach der Regeländerung 2023 keine klare Kursreaktion ([arXiv 2026, nicht begutachtet](https://arxiv.org/pdf/2608.12634)). Kleine Stichproben, keine Kosten eingerechnet.
- **Gewinn und Risiko:** Kein eigener Gewinn, aber weniger erzwungene Verkäufe mit Verlust. Am meisten wert bei Aktien aus Malaysia und vom Golf.
- **Automatisierung:** voll. Yahoo liefert Schulden (`totalDebt`), Bargeld (`totalCash`) und Börsenwert (`marketCap`).
- **Bauplan für A&T:**
  - KI-Gehirn: Die geplante Route `/abo/kennzahlen` (Nacht vom 4. Dezember) gibt zusätzlich `schuldenQuote` (Schulden ÷ Börsenwert) und `bargeldQuote` zurück.
  - `js/strategie.js`, `kaufCheckliste()`: Prüfpunkt „Halal mit Abstand: Schulden- und Bargeld-Quote unter 25 %“ (Grenze 30 % nach AAOIFI, Puffer 5 Punkte, Startwert für das Labor).
  - `js/depot.js`, `halalListeErgaenzen()` oder neue Funktion `halalRandPruefen()`: einmal pro Woche die gehaltenen Aktien prüfen und eine Notiz schreiben, wenn eine über 28 % steigt. Das ist auch der Konkurrenz-Baustein „Warnung bei Änderung des Halal-Status“ (Nacht vom 2. Dezember).
  - Malaysia veröffentlicht die Liste zweimal im Jahr (Mai und November). Die Termine gehören in `js/neuigkeiten.js` als Kalender-Eintrag.

### 5. Wahed-ETFs nach europäischem Recht ins ETF-Universum

- **Was:** Die offene Frage vom 4. Dezember ist beantwortet. Wahed hat im Januar 2026 zwei Scharia-ETFs nach europäischem Recht (UCITS) gestartet: **Wahed S&P 500 Shariah UCITS ETF, Kürzel SPWI, ISIN IE000QF8TEK7, Kosten 0,49 % pro Jahr**, und **Wahed Dow Jones Islamic World UCITS ETF, Kürzel DJIW, ISIN IE00073MUWT4, Kosten 0,49 % oder 0,65 %** (die Quellen widersprechen sich). Beide sind bisher nur an der **Londoner Börse** gefunden, nicht an der SIX oder in Frankfurt ([finanzfluss](https://www.finanzfluss.de/informer/etf/ie000qf8tek7/), [justETF](https://www.justetf.com/en-ch/etf-profile.html?isin=IE00073MUWT4), [Waystone](https://www.waystone.com/wahed-launches-worlds-first-ucits-etfs-that-combine-shariah-compliance-with-humanitarian-criteria/)). Beide prüfen zusätzlich Menschenrechte.
- **Warum wichtig für den Gewinn:** A&T hält 60 % in Halal-ETFs wie SPUS und HLAL. Das sind **US-Fonds**. Privatkunden in Europa und oft auch in der Schweiz können US-Fonds bei vielen Brokern **nicht kaufen**, weil ein Basisinformationsblatt (KID) fehlt. Das gilt sehr wahrscheinlich auch bei IBKR U.K. Das ist **nicht geprüft**, aber wenn es stimmt, kann der Echthandel den Kern des Übungs-Depots gar nicht nachbauen. SPWI wäre dann der Ersatz für SPUS.
- **Bauplan für A&T:** `js/labor.js`, `HALAL_ETF_UNIVERSUM`: Einträge `{ symbol: "SPWI.L", name: "Wahed S&P 500 Shariah UCITS ETF", bereich: "USA gross (UCITS)" }` und `{ symbol: "DJIW.L", … bereich: "Welt (UCITS)" }`. Das Yahoo-Kürzel mit `.L` ist **nicht geprüft**; `etfUniversumAufnehmen()` meldet es, falls Yahoo keinen Kurs liefert. Die Londoner Börse steht schon in `BOERSEN_ZEIT` (`L`). Neue Einstellung „Nur UCITS-ETFs (für Echthandel aus der Schweiz)“.

### 6. Rest-Momentum (Residual Momentum): nur für den Monats-Topf

- **Was:** Statt dem reinen Kursgewinn misst man den Teil, der **nicht** vom Gesamtmarkt kommt. Aktien, die besser liefen, als der Markt erklärt, werden gekauft.
- **Belege:** Etwa doppelt so gutes Verhältnis von Gewinn zu Schwankung wie normales Momentum, auch bei den grössten 10 % der Aktien (Sharpe-Kennzahl etwa 0,60 gegen 0,36, vor Kosten) ([Blitz, Huij & Martens 2011](https://econpapers.repec.org/RePEc:eee:empfin:v:18:y:2011:i:3:p:506-521), [Blitz et al. 2020](https://econpapers.repec.org/RePEc:eee:reveco:v:69:y:2020:i:c:p:932-957), [Quantpedia](https://quantpedia.com/strategies/residual-momentum-factor)). Ein Teil des Vorteils kommt einfach von ruhigeren Aktien (tiefes Beta).
- **Gewinn und Risiko:** Wirkt über Monate, nicht über Tage. Für den Tageshandel des Autopiloten wenig, für einen späteren Monats-Topf (Halal-Momentum Malaysia und Golf, Nacht vom 3. Dezember) gut.
- **Bauplan für A&T:** Erst, wenn es den Monats-Topf gibt. Dann in `js/labor.js` eine Funktion `restMomentum(symbol)`: Monatsrenditen der letzten 36 Monate gegen den Halal-ETF der eigenen Region (SPUS, SPWO) rechnen, Rest der letzten 12 Monate ohne den letzten Monat.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Gleicher Kalendermonat wie in den Vorjahren** (Saisonalität im Querschnitt, Heston & Sadka 2008): In den anderen Monaten dreht der Effekt um, über das Jahr hebt er sich auf ([Keloharju, Linnainmaa & Nyberg, JFE 2021](https://econpapers.repec.org/RePEc:eee:jfinec:v:139:y:2021:i:1:p:138-161)). Die grosse Nachprüfung in 93 Ländern bestätigt dieses Thema nicht ([Jensen, Kelly & Pedersen, Journal of Finance 2023](https://research.cbs.dk/en/publications/is-there-a-replication-crisis-in-finance/)).
- **Grosse Firmen laufen den kleinen derselben Branche voraus** (Hou 2007): Der Gewinn liegt bei kleinen Firmen und bei schlechten Nachrichten, also auf der Leerverkaufs-Seite ([Hou](https://econpapers.repec.org/RePEc:oup:rfinst:v:20:y:2007:i:4:p:1113-1138)).
- **Prämie für ungewöhnlich hohes Volumen** (Gervais, Kaniel & Mingelgrin 2001): In Tests mit grossen Firmen fallen fast alle Volumen- und Schwankungs-Signale durch (96 % der Gruppe) ([Hou, Xue & Zhang 2020](https://econpapers.repec.org/RePEc:oup:rfinst:v:33:y:2020:i:5:p:2019-2133.)). Höchstens als Labor-Gruppe.
- **Sinkende Aktienzahl** (Netto-Ausgabe von Aktien): Robust, aber wirkt über ein Jahr, und Yahoo liefert die Aktienzahl früherer Jahre nur lückenhaft ([Pontiff & Woodgate 2008](https://econpapers.repec.org/RePEc:bla:jfinan:v:63:y:2008:i:2:p:921-945)). Für den Tageshandel zu langsam.
- **Ruhige Aktien kaufen** (Low Volatility, nur Kauf): Bringt etwa Markt-Rendite mit kleineren Einbrüchen, keinen Mehrgewinn ([Blitz, Baltussen & van Vliet 2020](https://repub.eur.nl/pub/131601)). Höchstens für die Kern-ETFs, nicht für den Autopiloten.

### Konkurrenz: was neu ist

1. **Composer gehört jetzt SoFi** (Juni 2026, „Composer by SoFi“). Strategien in normaler Sprache, Rückblick-Test, eine Schnittstelle für Claude (MCP) ([BNN Bloomberg](https://www.bnnbloomberg.ca/business/artificial-intelligence/2026/06/23/sofi-deepens-ai-powered-trading-ambitions-with-composer-deal/)).
2. **Public.com „Generated Assets“:** Man beschreibt einen eigenen Index in Worten, Public testet ihn rückblickend und kauft ihn (0,49 % pro Jahr). Seit März 2026 dazu KI-Agenten und ein Agenten-Marktplatz, auch mit Optionen und Krypto ([IT Brief](https://itbrief.news/story/public-rolls-out-ai-agents-to-automate-trading-strategies)). **Für A&T:** Ein „eigener Halal-Index in Worten“ wäre ein guter Baustein, aber nur zusammen mit dem Rückblick-Test mit Kosten (Konkurrenz-Lücke Nr. 1 vom 2. Dezember).
3. **QuantConnect „Mia V2“:** KI-Agent, der Strategien vorschlägt, programmiert und testet ([QuantConnect](https://www.quantconnect.com/docs/v2/ai-assistance/predefined-agents/mia)). Die „75 % Erfolg“ sind ein eigener Test der Firma.
4. **eToro Smart Portfolios jetzt auch in den USA** (10. November 2026, ab 500 Dollar). Agent Portfolios gibt es seit April 2026 ([eToro](https://www.etoro.com/news-and-analysis/insights-from-the-ceo/introducing-agent-portfolios/)).
5. **Robinhood:** über 150'000 Agenten-Konten gemeldet. Robinhood schreibt selbst, dass es fremde Agenten **nicht überwacht** ([Robinhood](https://robinhood.com/us/en/newsroom/robinhood-is-now-open-to-agents/)). **Für A&T:** Genau hier ist das eigene Regel-Programm (20-Punkte-Prüfung, Stop-Loss) ein Vorteil.
6. **Zoya:** Die Zoya-Schnittstelle liefert das Halal-Zeichen in der Broker-App amana (April 2026). Preise laut Suchergebnis: **39 Dollar pro Monat für private Nutzung, 1'399 Dollar pro Monat für Firmen**, mit Gratis-Testumgebung ([Zoya API](https://zoya.finance/api), nicht geöffnet). Musaffa nennt keine Preise ([Musaffa](https://musaffa.com/for-business/)). Günstige Alternativen: [Halal Terminal](https://www.halalterminal.com/blog/posts/best-islamic-finance-apis-2026) (Gratis-Stufe, Angaben aus eigenem Blog) und das freie Python-Paket [sharia-screener](https://pypi.org/project/sharia-screener/) (nur US-Aktien, AAOIFI-Kennzahlen aus SEC-Daten). **Für A&T:** Für die eigene Nutzung reicht die private Zoya-Stufe als **zweite Meinung** zur Halal-Liste. Sobald A&T an andere verteilt wird, gilt wohl die Firmen-Stufe.
7. **Saudi-Börse, Malaysia und Emirate über IBKR:** IBKR bietet Tadawul seit Oktober 2024 an (über SNB Capital), Bursa Malaysia seit August 2024 und dazu Dubai und Abu Dhabi ([IBKR Tadawul](https://www.interactivebrokers.com/support/faq/content/trade-stocks-saudi-exchange-tadawul-670251309), [Business Wire Malaysia](https://www.businesswire.com/news/home/20240827374147/en)). Ausgeschlossen sind unter anderem Bürger der Golfstaaten. Ob Kunden aus der Schweiz (über IBKR U.K.) Tadawul handeln dürfen, steht nirgends. **Der Nutzer kann das im Konto unter „Settings → Trading Permissions“ selbst prüfen.** Swissquote hat nur Dubai.
8. **Trade Republic, Pionex, 3Commas, Yuh, Swissquote:** nichts Neues, das für Halal-Gewinn zählt (Trade Republic nicht in der Schweiz, Pionex und 3Commas setzen auf Krypto).

---

### Ausserhalb der Börse

#### Antworten auf die offenen Fragen von gestern

- **Reverb für Schweizer Verkäufer:** Die Schweiz steht jetzt auf der Liste von Reverb Payments, Auszahlung in Franken oder Euro ([Reverb-Hilfe](https://help.reverb.com/hc/en-us/articles/41988432190363-Where-is-Reverb-Payments-available)). Zahlungs-Gebühr etwa 3,3 % + CHF 0,50, Verkaufs-Gebühr 5 % ([Gebühren](https://help.reverb.com/hc/en-us/articles/41988473838491-Availability-and-processing-fees-for-Reverb-Payments)). Bei Versand in die EU bis 150 Euro zieht Reverb die Einfuhr-Mehrwertsteuer ein. Der Verkäufer muss dafür die IOSS-Nummer von Reverb **elektronisch** an den Paketdienst geben ([Reverb EU](https://help.reverb.com/hc/en-us/articles/41988383702555-New-requirements-for-orders-shipped-to-the-EU)). **Neu seit 1. Juli 2026:** Die EU verlangt 3 Euro Zoll pro Warenart auf kleine Pakete aus Nicht-EU-Ländern, auch aus der Schweiz ([EU-Kommission](https://commission.europa.eu/news-and-media/news/ensuring-fairness-and-safety-eur3-customs-duty-low-value-parcels-2026-06-29_en)). Das senkt den Preis, den EU-Käufer zahlen wollen. Fazit: Nummer 5 vom 4. Dezember ist machbar, am besten zuerst für Käufer **in der Schweiz** über Reverb. Die Frage zu Musikinstrumenten bleibt beim Gelehrten.
- **Fester Ankaufspreis für Spielkonsolen:** In der Schweiz gibt es **keinen** Händler mit festen Online-Preisen wie Revendo bei Handys. Läden wie gamesandmore.ch, gameparadise.ch und nerdworld.ch machen nur Offerten auf Anfrage. Back Market Deutschland zeigt Preise („Switch bis 95 Euro“), ob es aus der Schweiz ankauft, ist offen ([Back Market](https://www.backmarket.de/de-de/buyback/consoles)). Konsolen gehören darum **nicht** zu Platz 10.
- **Ricardo-Gebühren 2026 (Korrektur zum 4. Dezember):** Die Erfolgsprovision liegt je nach Kategorie bei **8 bis 12 %** (Bücher 9 %, Handys 10 %, PC und Gaming 12 %), mindestens CHF 0,10, höchstens CHF 290. Seit 1. April 2026 gibt es drei Rabatte zu je 10 %, zusammen bis 30 %: Auktion ab CHF 1, jeder 5. Verkauf, Verkauf mit Käuferschutz (nur mit Wohnsitz in der Schweiz) ([Ricardo](https://communication.ricardo.ch/news/produkt-news/spare-bis-zu-30-prozent-bei-der-erfolgsprovision/), [Ricardo-Hilfe](https://help.ricardo.ch/hc/de/articles/8238144523036-Detaillierte-%C3%9Cbersicht-der-Erfolgsprovisionen-nach-Produkttypen)). Eine Schnittstelle für Private gibt es weiter nicht. Erlaubt sind gespeicherte Suchen mit E-Mail-Alarm.
  - **Bauplan:** Der `ausstiegsRechner` in `js/occasion.js` braucht eine Tabelle `RICARDO_PROVISION` nach Kategorie und die drei Rabatte als Häkchen. Mit Auktion ab CHF 1 und Käuferschutz sinkt die Gebühr z. B. bei Handys von 10 % auf 8,1 %.

#### 8. Arbeitsspeicher (RAM) und PC-Teile in der Speicher-Knappheit

- **Was:** Wegen der KI-Rechenzentren ist Arbeitsspeicher seit Ende 2025 knapp. Gebrauchte RAM-Riegel, ganze ältere PCs und Laptops mit viel Speicher sind deutlich mehr wert als vor einem Jahr. Wer ältere PCs aus Haushalten oder Firmen-Auflösungen günstig kauft, kann die Teile einzeln (RAM, Grafikkarte, Prozessor) verkaufen.
- **Warum halal:** Zuerst kaufen und besitzen, ehrliche Beschreibung, jeder Riegel wird getestet.
- **Belege:**
  - Gebrauchte 32-GB-DDR4-Sets stiegen von etwa 60 bis 90 Dollar (Oktober 2025) auf 150 bis 180 Dollar (Januar 2026), im September 2026 lagen sie auf eBay bei etwa 139 Dollar ([Engadget](https://engadget.com/2300341/how-much-ram-cost-2020-vs-2026), [TechPowerUp](https://www.techpowerup.com/345717/ddr4-prices-skyrocketing-amid-dram-shortage-crunch)).
  - Das Marktforschungs-Institut TrendForce erwartet laut Suchergebnis weitere +10 bis 15 % im vierten Quartal 2026. Aufbereitete PCs verkaufen sich in Europa deshalb stark ([TechSpot](https://www.techspot.com/news/111361-refurbished-pc-sales-surge-europe-memory-shortages-drive.html)).
  - RAM ist klein, leicht zu versenden und mit einem Testprogramm (z. B. MemTest86) schnell zu prüfen. Fälschungen sind selten.
  - Belastbare Margen für die Schweiz fand ich **nicht**.
- **Gewinn und Risiko:** Pro PC grob CHF 30 bis 150, wenn der Einkauf stimmt. Geld kommt in 1 bis 3 Wochen. **Hauptrisiko:** Wenn die Knappheit endet, fallen die Preise schnell. Die Chance ist also **zeitlich begrenzt**. Darum nur kleine Mengen und schnell weiterverkaufen, kein Lager aufbauen. Gelöschte Daten auf Festplatten: Festplatten immer sicher löschen oder entfernen (Datenschutz der Vorbesitzer).
- **Automatisierung:** Suche über gespeicherte Ricardo- und Tutti-Suchen mit E-Mail-Alarm. Aktuelle Angebotspreise über die offizielle **eBay Browse API** (nur laufende Angebote; Preise verkaufter Artikel gibt es nur für zugelassene Partner, [eBay](https://developer.ebay.com/api-docs/buy/marketplace-insights/overview.html)). Zerlegen, Testen und Versand sind Handarbeit.
- **Braucht vom Nutzer:** CHF 500 bis 2'000, Werkzeug, etwas PC-Wissen, Zeit.
- **Bauplan für A&T:** In `js/occasion.js` eine Funktion `teileWert(liste)`. Der Nutzer tippt die Teile eines angebotenen PCs ein (z. B. „2×16 GB DDR4-3200, GTX 1660, i5-9400“). A&T holt über das KI-Gehirn Vergleichspreise (eBay Browse API, Schlüssel des Nutzers) und rechnet mit dem `ausstiegsRechner` das Höchstgebot aus. Dazu eine Warnung, wenn der RAM-Preis-Index (Mittel der eBay-Angebote) in 4 Wochen um mehr als 10 % fällt: „Knappheit lässt nach, keine neuen Einkäufe“.

#### 9. Designmöbel aus der Region Basel (Vitra und andere)

- **Was:** Gebrauchte Designklassiker (Vitra, USM, Wogg, Horgenglarus) aus privaten Inseraten unter dem üblichen Gebrauchtpreis kaufen, abholen, reinigen und weiterverkaufen.
- **Warum halal:** Zuerst kaufen und besitzen. **Echtheit prüfen**, denn Nachbauten zu verkaufen wäre Täuschung. Vitra ist eine Schweizer Familienfirma mit Sitz in Birsfelden. In den Boykott-Listen von BDS und Ethical Consumer fand ich sie nicht, und Vitra hat keine Tochterfirma in Israel ([Vitra](https://vitra.com/en-us/about-vitra/facts), [Ethical Consumer](https://ethicalconsumer.org/ethical-campaigns-boycotts/palestine-boycott-list)). Nicht verwechseln mit der türkischen Marke VitrA (Keramik).
- **Belege:** Klassiker verkaufen sich gebraucht für etwa 40 bis 60 % des Neupreises, laut einem Gebrauchtmöbel-Marktplatz, der selbst davon lebt ([Whoppah](https://next.whoppah.com/blog/case-against-new-when-designer-furniture-should-never-be-bought-brand-new)). Bei Auktionen sind die Preise für alte Eames-Stühle zuletzt **gesunken** ([Invaluable](https://www.invaluable.com/blog/vitra/)). Keine belegten Margen.
- **Gewinn und Risiko:** CHF 50 bis 300 pro Stück, wenn ein Privatverkäufer zu billig inseriert. Risiko: Fälschungen, Transport, Platz. Geld kommt in Wochen.
- **Automatisierung:** gespeicherte Suchen mit E-Mail-Alarm. Alles andere Handarbeit.
- **Bauplan für A&T:** In `js/occasion.js` eine Prüfliste `echtheitVitra(modell)` (Prägung, Etikett, Seriennummer, Kaufbeleg), die die KI vor jedem Kauf abfragt. Die Preisspanne trägt der Nutzer aus eigenen Beobachtungen ein.

#### Nischen-Quelle zum Beobachten

- **Fundbüro Basel-Landschaft:** Der Verwertungsdienst versteigert Fundsachen, auch Velos ab CHF 5, ohne Garantie ([baselland.ch](https://www.baselland.ch/politik-und-behorden/direktionen/sicherheitsdirektion/generalsekretariat/fundburo-verwertungsdienst/versteigerungen/steigerungsbedingungen)). Das Fundbüro Basel-Stadt darf laut Verordnung ebenfalls versteigern, einen Termin für 2026 fand ich nicht ([bs.ch](https://www.bs.ch/themen/sicherheit-und-demokratie/gefunden-verloren-vermisst/fundbuero)). Erlaubter Einkauf, aber Handarbeit vor Ort.
- **Galaxus Second Hand:** Dort darf man **nur Ware weiterverkaufen, die man selbst bei Digitec oder Galaxus gekauft hat**, frühestens 30 Tage nach der Lieferung, Neupreis mindestens CHF 20. Provision von CHF 5 (bis CHF 35) bis 4 % (ab CHF 2'500), z. B. 12 % bei CHF 100 bis 250 ([Galaxus-Wiki](https://www.galaxus.ch/de/wiki/6232)). Das ist ein günstiger Ausstieg für eigene Galaxus-Käufe, aber keine Quelle für Einkauf. Belege, dass sich Black-Friday-Käufe mit Gewinn weiterverkaufen lassen, fand ich nicht.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Saison-Arbitrage (Ski im Frühling, Velos im Herbst kaufen) | Keine Schweizer Preisdaten. Bei Velos zeigen Daten verkaufter Mountainbikes 2017 bis 2023 das **Gegenteil**: August bis Oktober ist die beste Zeit zum **Verkaufen** ([Suspension Traveler](https://suspension-traveler.com/best-time-to-sell-a-mountain-bike/)). Geld ist 6 bis 8 Monate gebunden, Lagerplatz in Basel teuer, Skibindungen brauchen eine Prüfung im Fachgeschäft. |
| Sammelkarten zum Bewerten einschicken (PSA-Grading) | Günstigste Stufe 39,99 Dollar pro Karte, 90 bis 100 Arbeitstage Wartezeit ([PSA](https://www.psacard.com/info/submission-updates)). Dazu Versand und Einfuhr-Mehrwertsteuer. Lohnt sich laut Händlern nur bei fast fehlerlosen Karten über 50 Dollar ([Misprint](https://www.misprint.com/posts/is-it-worth-grading-modern-pokemon-cards)). Die Note ist ungewiss, das kommt einem Glücksspiel nahe. |
| Kinderwagen und Baby-Ausrüstung | Hoher Wiederverkaufswert, aber auch hoher Einkaufspreis, sperrig, Bugaboo verkauft selbst aufbereitete Ware ([Bugaboo](https://www.bugaboo.com/de-de/refurbished/)). **Kindersitze nie:** Unfälle sind nicht erkennbar, das wäre Täuschung und gefährlich. |
| Profi-Werkzeug (Festool, Hilti, Makita) | Nur Forenberichte zum Werterhalt. Werkzeug wird oft gestohlen. Wer Diebesgut kauft, macht sich der Hehlerei schuldig (Art. 160 StGB). Höchstens Festool mit Kaufbeleg. |
| Zoll-Versteigerungen (BAZG) und Post-Fundsachen | Der Zoll versteigert nichts, Fälschungen werden vernichtet ([BAZG](https://www.bazg.admin.ch/de/faelschung-piraterie-hilfe)). Die Post hat keine öffentliche Versteigerung gefunden. |

### Für die nächste Nacht offen

- Netzwerk-Freigabe nötig: Diese Nacht war **keine** Seite direkt lesbar. Ohne Freigabe für nber.org, arxiv.org, ideas.repec.org, interactivebrokers.com, zoya.finance, help.ricardo.ch und justetf.com bleiben alle Zahlen aus zweiter Hand.
- Prüfen, ob Privatkunden aus der Schweiz bei IBKR U.K. US-ETFs (SPUS, HLAL) kaufen dürfen, und das richtige Yahoo-Kürzel für SPWI und DJIW.
- Prüfen, ob Saxo Schweiz die Stempelsteuer verlangt, und ob es Schweizer Broker mit Tadawul gibt.
- Neue Börsen-Themen: Kurzfrist-Momentum mit Daten nach 2018 (Nachprüfungen von Medhat & Schmeling), Kosten-Grenzen für Tageshandel mit 8 Positionen, Halal-Index-Änderungen bei S&P Shariah (Termine der Überprüfung).
- Ausserhalb: Schweizer Preisdaten für gebrauchten Arbeitsspeicher sammeln (eigene Beobachtung über 4 Wochen), Firmen-Auflösungen in der Region Basel als Einkaufs-Quelle für PCs.

---

## Nacht vom 4. Dezember 2026 (dritte Suche)

Rund 80 Suchen in zwei getrennten Durchgängen: Studien (Journal of Financial Economics, NBER, SSRN), Quantpedia, Anbieter-Dokumentationen (BrickLink, Galaxus-Partner-Wiki, Reverb, eBay, Ricardo, Revendo, Swisscom, MPB, Swissmint), Fachpresse (Beobachter, cash.ch, Netzwoche) sowie Foren und Abschlussarbeiten. **Nicht erreichbar** waren diese Nacht: cxoadvisory.com, quantconnect.com, alphaarchitect.com, alexandria.unisg.ch, msci.com, bricklink.com, help.ricardo.ch, pricecharting.com und das Galaxus-Partner-Wiki. Was von dort stammt, beruht auf Suchergebnissen und ist entsprechend vorsichtig formuliert.

**Neu im App-Code (A&T 5.29 und 5.30):** Die Verlust-Bremse zählt Aufräum-Verkäufe und Cent-Verluste nicht mehr. Und der Autopilot kauft in der letzten Stunde vor Börsenschluss in New York nichts mehr. Damit ist der erste Teil von Platz 1 umgesetzt. Offen bleibt der zweite Teil: die „Tagesend-Umkehr“ im Labor testen.

### Wichtigste Erkenntnis zuerst

Der Autopilot kauft Aktien, die **heute** stark steigen (bis +12 %) und nahe am Tageshoch stehen (`kandidaten()` in `js/depot.js`). Er schaut aber nicht, ob die Aktie im **letzten Monat** schon einmal einen extremen Tagessprung hatte. Genau solche Aktien („Lotterie-Aktien“) bringen danach im Schnitt deutlich weniger Rendite, in vielen Ländern belegt (Nummer 1 unten). Ein einfacher Filter darauf ist billig: Die nötigen Tageskurse lädt `trendDaten()` schon heute.

Zweite wichtige Erkenntnis: Die Konkurrenz (Robinhood, eToro, Alpaca) lässt seit 2026 **KI-Agenten** selbstständig handeln, jeweils in einem eigenen Unterkonto mit festen Grenzen. A&T macht das im Übungs-Depot schon. Der Abstand liegt beim **Echthandel**, nicht bei der KI.

---

### 1. Lotterie-Aktien meiden (MAX-Filter)

- **Was:** A&T kauft keine Aktie, die in den letzten 21 Handelstagen (etwa ein Monat) einen sehr grossen Tagesgewinn hatte. „MAX“ heisst in der Forschung: der grösste Tagesgewinn im letzten Monat. Hat eine Aktie einen sehr hohen MAX-Wert, verhält sie sich wie ein Lotterie-Los: Viele kaufen sie in der Hoffnung auf einen neuen Sprung, und danach bringt sie im Schnitt weniger.
- **Warum halal:** Nur ein Filter, der Käufe **verhindert**. Er passt sogar besonders gut zu den Halal-Regeln, weil er spekulative Käufe mit Glücksspiel-Charakter meidet (Maysir, Glücksspiel).
- **Belege:**
  - Die 10 % Aktien mit dem höchsten MAX-Wert brachten im Folgemonat über 1 % **weniger** Rendite als die 10 % mit dem tiefsten. Das Ergebnis hielt auch in Korea, Europa und Australien ([Bali, Cakici & Whitelaw, Journal of Financial Economics 2011](https://econpapers.repec.org/RePEc:eee:jfinec:v:99:y:2011:i:2:p:427-446)).
  - Eine neue Arbeit findet den Effekt auch **ohne Kleinstfirmen** (Microcaps, sehr kleine Firmen), ausser im Januar ([Kim & Min 2025](https://www.econometricsociety.org/regional-activities/conference-papers/view/282/731)).
  - **Gegenstimmen:** Laut Hou, Xue und Zhang wird der Effekt ohne Kleinstfirmen viel schwächer (nur aus zweiter Hand zitiert). Eine andere Arbeit erklärt ihn mit Überreaktion statt mit Lotterie-Lust ([Critical Finance Review](https://cfr.ivo-welch.info/published/papers/gorman2021could.pdf)). Für A&T ist das egal, weil beides zum selben Filter führt.
  - Die Zahlen sind ohne Kosten. Weil der Filter aber nur Käufe **weglässt**, entstehen keine zusätzlichen Kosten.
- **Gewinn und Risiko:** Kein eigener Gewinn, aber weniger schlechte Käufe. Wenn A&T heute oft „heisse“ Aktien kauft, kann das spürbar helfen. Schätzung: vielleicht 1 bis 3 % pro Jahr auf dem Momentum-Topf, **nicht belegt für A&T**. Risiko: Der Filter lässt ab und zu einen echten Gewinner aus.
- **Automatisierung:** voll. Die Tagesschlusskurse holt `trendDaten()` schon. Gilt für alle Börsen.
- **Bauplan für A&T:**
  - `js/labor.js`, `trendDaten(symbol)`: zusätzlich `max21` berechnen, also den grössten Tagesgewinn in Prozent der letzten 21 Tage: `Math.max` über `(c[i] / c[i-1] − 1) × 100`.
  - `js/labor.js`, `trendText()`: den Wert für die KI nennen, zum Beispiel „Grösster Tagessprung im letzten Monat: +14,2 % (Lotterie-Aktie, meiden)“.
  - `js/depot.js`, `kandidaten()`: Kandidaten mit `max21` über einer Schwelle aussortieren. **Startwert 10 %** für grosse Firmen. Die Schwelle ist nicht aus der Studie übernommen, sie muss im Labor bestimmt werden. Weil `trendDaten` pro Aktie eine Abfrage braucht, nur für die 10 besten Kandidaten prüfen und das Ergebnis einen Tag lang im Speicher halten.
  - `js/labor.js`, `SETUP_GRUPPEN`: neue Gruppe „Grösster Sprung im Monat“ (unter 5 %, 5 bis 10 %, über 10 %). In `setupErfassen` den Wert `max21` speichern. So zeigt das Labor nach einigen Wochen, ob der Filter in A&T wirkt.

### 2. Bruttogewinn-Filter: profitable Firmen bevorzugen

- **Was:** Unter den Halal-Aktien bekommen Firmen mit hohem **Bruttogewinn im Verhältnis zum Firmenvermögen** (Gross Profitability, Umsatz minus Herstellkosten, geteilt durch die Bilanzsumme) Zusatzpunkte. Das wird mit dem Momentum kombiniert: stark steigend **und** profitabel.
- **Warum halal:** Nur eine Auswahl-Regel. Die Halal-Prüfung bevorzugt schon Firmen mit wenig Schulden. Der Filter verstärkt diese Richtung.
- **Belege:**
  - Profitable Firmen brachten in den USA etwa 4,4 % pro Jahr mehr, in Europa etwa 3,6 % (1990 bis 2009). In vielen von 33 Ländern gefunden, aber abhängig davon, wie man den Gewinn misst ([Novy-Marx 2013, internationale Prüfung PolyU](https://ira.lib.polyu.edu.hk/bitstream/10397/90102/1/a0801-n16_EFM_Intl%20GP_PolyU.pdf)).
  - Scharia-konforme Firmen sind im Schnitt profitabler ([HBKU-Studie](https://ibir-api.hbku.edu.qa/sites/default/files/2019-10/Bhatt-et-al-perfomance-of-values-driven-and-profit-seeking-investment-strategies.pdf)). Der Ausschluss stark verschuldeter Firmen bringt eine eingebaute „Qualitäts-Neigung“ ([MSCI](https://www.msci.com/research-and-insights/blog-post/a-factor-and-sector-lens-for-islamic-investing)).
  - **Einschränkung:** Weil die Halal-Liste schon profitabler ist, ist der **Zusatz-Nutzen** wohl kleiner als in den Studien. Eine direkte Prüfung nur mit Halal-Aktien und neuen Daten fand ich nicht. Solche Vorteile werden nach der Veröffentlichung kleiner ([Linnainmaa & Roberts, NBER](https://www.nber.org/papers/w22894.pdf)).
- **Gewinn und Risiko:** Klein, vielleicht 0,5 bis 2 % pro Jahr. Der Vorteil wirkt über Monate, nicht über Tage. Er passt daher eher zu Nummer 3 vom 3. Dezember (Branchen-Momentum über Monate) und zu den Halal-Momentum-Töpfen.
- **Automatisierung:** voll, Bilanzdaten ändern sich nur einmal im Quartal.
- **Bauplan für A&T:**
  - KI-Gehirn: neue Route `/abo/kennzahlen?symbol=…`. Sie liest bei Yahoo den Bruttogewinn und die Bilanzsumme des letzten Jahres und gibt `bruttoRendite` (Bruttogewinn ÷ Bilanzsumme) zurück. Welche Yahoo-Schnittstelle diese Zahlen heute noch liefert (z. B. die Zeitreihen der Finanzberichte), muss beim Bau geprüft werden. Ergebnis eine Woche lang speichern.
  - `js/depot.js`, `kandidaten()`: `punkte` + 1, wenn die Firma zum besseren Drittel ihrer Branche gehört. Für Banken und Versicherungen gibt es keinen Bruttogewinn. Diese sind aber wegen Zins meist ohnehin nicht auf der Halal-Liste.

### 3. Dividenden-Monat: Zahler im Monat ihrer Ausschüttung bevorzugen

- **Was:** Viele Firmen zahlen ihre Dividende (Gewinnanteil an die Aktionäre) jedes Jahr im gleichen Monat. In diesem Monat steigen ihre Aktien im Schnitt etwas stärker. A&T gibt einer Halal-Aktie Zusatzpunkte, wenn sie vor 12 Monaten im gleichen Monat eine Dividende bezahlt hat.
- **Warum halal:** Normale Käufe. Eine Dividende ist ein Gewinnanteil, kein Zins. Den unreinen Anteil reinigt der Nutzer wie gewohnt durch Spende (Purification, Reinigung).
- **Belege:**
  - Aktien im erwarteten Dividenden-Monat brachten etwa 0,53 % pro Monat mehr als andere Aktien. Der Teil, der nur aus Käufen besteht, lag bei etwa 0,41 %. Ohne Kosten ([Hartzmark & Solomon, Journal of Financial Economics 2013](https://econpapers.repec.org/RePEc:eee:jfinec:v:109:y:2013:i:3:p:640-660)).
  - Der Effekt hielt in Deutschland auch **nach** der Veröffentlichung (2003 bis 2017): etwa 1,8 % Mehrertrag in den 45 Tagen vor dem Dividenden-Termin ([Journal of Asset Management 2021](https://link.springer.com/article/10.1057/s41260-021-00215-3)).
  - **Was nicht funktioniert:** Kurz vor dem Dividenden-Termin kaufen und gleich danach verkaufen (Dividend Capture, Dividenden mitnehmen). Nach Spanne und Steuer bleibt nichts ([Wharton, Journal of Finance 2003](https://finance.wharton.upenn.edu/~mrrobert/resources/Publications/ExDayStockReturnsJF2003.pdf)). In der Schweiz wird die Dividende ausserdem als Einkommen besteuert, der Kursgewinn nicht.
- **Gewinn und Risiko:** Klein, etwa 0,4 % im betroffenen Monat vor Kosten. Als Zusatzpunkt nützlich, nicht als eigene Strategie.
- **Automatisierung:** voll. Die Yahoo-Kursabfrage liefert mit dem Zusatz `events=div` auch die Dividenden der Vergangenheit.
- **Bauplan für A&T:**
  - KI-Gehirn: Die Route `/abo/verlauf` gibt zusätzlich eine Liste `div` mit Datum und Betrag der Dividenden der letzten 2 Jahre zurück.
  - `js/labor.js`: neue Funktion `dividendenMonat(symbol)`. Sie gibt `true` zurück, wenn vor 12 Monaten (± 15 Tage) eine Dividende bezahlt wurde und der Termin in den nächsten 45 Tagen wiederkommt.
  - `js/depot.js`, `kandidaten()`: `punkte` + 0,5 bei `dividendenMonat`. Dazu im Labor eine Gruppe „Dividenden-Monat ja/nein“.

### 4. Stark leerverkaufte US-Aktien meiden

- **Was:** Wenn viele Profis auf fallende Kurse einer Aktie wetten (hoher Leerverkaufs-Anteil, Short Interest), kauft A&T diese Aktie nicht. A&T macht selbst **keine** Leerverkäufe. Es liest nur die öffentliche Zahl als Warnzeichen.
- **Warum halal:** Nur das Lesen einer öffentlichen Zahl, um einen Kauf zu vermeiden.
- **Belege:**
  - Stark leerverkaufte Aktien mit wenig Fonds-Besitz brachten etwa 2,15 % pro Monat weniger (1988 bis 2002) ([Asquith, Pathak & Ritter 2005](https://site.warrington.ufl.edu/ritter/files/2015/04/Short-interest-institutional-ownership-and-stock-returns-2005-08.pdf)).
  - Aktien mit **wenig** Leerverkäufen brachten Mehrertrag ([Boehmer, Huszar & Jordan, Journal of Financial Economics 2010](https://ideas.repec.org/a/eee/jfinec/v96y2010i1p80-97.html)).
  - **Gegenbeispiel:** 2021 stiegen stark leerverkaufte Aktien stark (Short Squeeze, erzwungenes Eindecken der Leerverkäufer) ([Nasdaq](https://www.nasdaq.com/articles/the-predictiveness-of-short-interest-2021-06-01)). Ein Filter verpasst solche Sprünge. Das ist aber Spekulation, die A&T ohnehin meiden soll.
- **Gewinn und Risiko:** Als Bremse sinnvoll, Zusatz-Gewinn klein. Die Zahlen sind alt.
- **Automatisierung:** voll, aber **nur für US-Aktien**. Yahoo liefert `shortPercentOfFloat` (Anteil der leerverkauften Aktien an den frei handelbaren). Die Zahl kommt zweimal pro Monat und ist etwa 7 Arbeitstage alt ([QuoteMedia zu FINRA](https://support.quotemedia.com/support/solutions/articles/13000053834-short-interest-data)). Für andere Börsen fehlt sie meist.
- **Bauplan für A&T:**
  - KI-Gehirn: Die geplante Route `/abo/termine?symbol=…` liest zusätzlich das Yahoo-Modul `defaultKeyStatistics` und gibt `leerverkauft` (in %) zurück.
  - `js/depot.js`, `kandidaten()`: US-Aktien mit `leerverkauft > 20` aussortieren. Die Schwelle ist **nicht belegt**, sie ist ein vorsichtiger Startwert für das Labor.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Tages-Momentum des Gesamtmarkts** (Market Intraday Momentum: steigt der Markt in der ersten halben Stunde, steigt er oft auch in der letzten): Belegt für 1993 bis 2013 ([Gao, Han, Li & Zhou, Journal of Financial Economics 2018](https://www.sciencedirect.com/science/article/abs/pii/S0304405X18301351)). Die Autoren sagen selbst, dass der Effekt schwächer wurde. Eine Nachprüfung findet ihn von 2013 bis 2019 nicht mehr ([Temperance Capital](https://temperancecapital.substack.com/p/market-intraday-momentum-replicates)). Ein Test von 2015 bis 2020 verlor Geld (Sharpe-Kennzahl −0,63, Verhältnis von Gewinn zu Schwankung) ([QuantConnect](https://www.quantconnect.com/learning/articles/investment-strategy-library/intraday-etf-momentum)). Für den dünn gehandelten SPUS fressen die Spannen den Rest. Ausserdem kauft A&T in der letzten Stunde bewusst nicht mehr.
- **Eröffnungs-Ausbruch bei „Aktien im Spiel“** (Opening Range Breakout, Kauf, wenn der Kurs die Spanne der ersten 5 Minuten verlässt): Die Studie meldet 41,6 % pro Jahr ([Zarattini, Barbon & Aziz 2024](https://ideas.repec.org/p/chf/rpseri/rp2498.html)). Sie handelt aber **auch mit Leerverkäufen** und mit **bis zu 4-fachem Hebel** ([Studie als PDF](https://tradewithpat.com/wp-content/uploads/2025/09/ssrn-4729284.pdf)). Spannen und Schlupf (Slippage, Preisabweichung bei der Ausführung) sind nicht eingerechnet. Ein Nachbau auf Index-Kontrakte ergab nach Kosten etwa null ([MQL5](https://www.mql5.com/en/blogs/post/776235)). Dazu braucht es Minutenkurse und in den USA mindestens 25'000 Dollar Konto (Regel für Tageshändler). Nicht halal umsetzbar.
- **Dividenden mitnehmen** (siehe Nummer 3): verworfen.
- **Wochentags-Muster an den Golf-Börsen:** Die Saudi-Börse handelt weiter Sonntag bis Donnerstag ([Saudi Exchange](https://www.saudiexchange.sa/wps/portal/saudiexchange/rules-guidance/capital-market-overview?locale=en)), Dubai und Abu Dhabi seit Januar 2022 Montag bis Freitag ([Al Jazeera](https://www.aljazeera.com/amp/economy/2021/12/8/uae-stock-markets-to-shift-to-monday-friday-trading-week)). In den Emiraten verschwand der Wochentags-Effekt, wenn man den dünnen Handel berücksichtigt ([Al-Khazali 2008](https://www.doi.org/10.1108/14757700810898258)). Nach 2022 fand ich keine Studie. **Geprüft in A&T:** `BOERSEN_ZEIT` in `js/welt.js` stimmt: Riad Sonntag bis Donnerstag, Dubai Montag bis Freitag, je 10 bis 15 Uhr Ortszeit.
- **Saudi-Neuemissionen** (IPO, erster Börsengang einer Firma): Am ersten Tag stiegen sie im Schnitt stark, 2025 waren aber am Jahresende nur 4 Neuemissionen im Plus ([Argaam](https://www.argaam.com/en/article/articledetail/id/1869491)). Zeichnen dürfen nur Einwohner Saudi-Arabiens und Bürger der Golfstaaten. Für A&T nicht möglich.

### Konkurrenz: was neu ist

1. **KI-Agenten handeln echtes Geld, mit Grenzen.** Robinhood erlaubt seit Mai 2026, dass KI-Agenten das Konto führen ([CoinDesk](https://www.coindesk.com/markets/2026/05/27/robinhood-is-letting-ai-trade-for-you-so-you-don-t-have-to-keep-checking-the-markets)), seit September 2026 in einem eigenen Agenten-Konto mit Handelsgrenzen ([Fortune](https://fortune.com/2026/09/29/robinhood-trading-agents-hood-openai-anthropic/)). eToro bietet „Agent Portfolios“, ein Unterkonto mit eigenem, eingeschränktem Schlüssel, und lässt Nutzer KI-Agenten bauen oder kopieren ([eToro](https://www.etoro.com/news-and-analysis/press-releases/etoro-launches-new-app-ai-first-smart-and-social/)). **Für A&T:** Das Prinzip „eigenes Unterkonto mit festen Grenzen“ ist richtig. Beim geplanten Echthandel über IBKR (Nacht vom 3. Dezember) sollte A&T ein **eigenes Kassa-Konto nur für den Autopiloten** verlangen, mit einer Obergrenze in CHF, die der Nutzer selbst setzt. Weder Robinhood noch eToro haben eine Halal-Prüfung. Das bleibt der Vorteil von A&T.
2. **Copy-Trading** (Kopieren anderer Händler, z. B. eToro CopyTrader): Studien finden **keinen** dauerhaften Vorteil gegenüber dem S&P 500. Kopierer gehen mehr Risiko ein, Ranglisten verleiten zu riskanten Händlern ([Apesteguia et al., BSE](https://bse.eu/node/9553), [CHI 2024](https://www.andrew.cmu.edu/user/nicolasc/publications/Kawai-CHI24.pdf)). A&T sollte das nicht nachbauen.
3. **Alpaca** hat eine KI-Schnittstelle (MCP-Server V2, Model Context Protocol, Standard für KI-Werkzeuge) und eine Rückblick-Test-Funktion für KI-Agenten ([Alpaca](https://alpaca.markets/blog/alpaca-launches-mcp-server-v2/)). Für die Schweiz bleibt ungeklärt, ob Alpaca Konten eröffnet (siehe 3. Dezember).
4. **Composer** macht aus einem Satz in normaler Sprache in etwa 60 Sekunden eine getestete Strategie, mit über 3'000 Strategien aus der Gemeinschaft ([Business Wire](https://www.businesswire.com/news/home/20251021050436/en)). Composer bietet inzwischen auch Options-Verkauf an, das ist für A&T verboten. **Für A&T:** Der Rückblick-Test (`js/rueckblick.js`, Nacht vom 2. Dezember) bleibt die wichtigste fehlende Funktion.
5. **Wahed** hat im Januar 2026 Scharia-ETFs nach europäischem Recht (UCITS, EU-Fondsregeln) gestartet: S&P 500 Shariah und Dow Jones Islamic World ([ETF Express](https://etfexpress.com/2026/01/19/wahed-launches-shariah-ucits-etfs/)). **Für A&T:** Prüfen, ob diese ETFs an einer europäischen Börse oder an der SIX gehandelt werden. Dann gehören sie in `HALAL_ETF_UNIVERSUM` in `js/labor.js`, als Ersatz für die abgemeldete ISWD-Linie (Nacht vom 2. Dezember). Börsenkürzel habe ich nicht gefunden.
6. **Musaffa** handelt seit Februar 2026 über Alpaca und plant Handel an 5 Tagen rund um die Uhr ([Alpaca](https://alpaca.markets/blog/musaffa-expands-faith-aligned-investing-with-their-global-halal-investment-platform-for-us-markets/)). **Zoya** hat Aktien-Körbe (Baskets) und eine Entwickler-Schnittstelle ([Zoya](https://blog.zoya.finance/introducing-stock-baskets)). Die Zoya-Schnittstelle könnte die Halal-Prüfung von A&T ergänzen. Kosten und Bedingungen habe ich nicht geprüft.
7. **Saudi-Börse für alle Ausländer offen:** Seit dem 1. Februar 2026 braucht es den Status „qualifizierter ausländischer Investor“ (QFI) nicht mehr. Alle Ausländer können über Saudi-Broker am Hauptmarkt handeln, mit Obergrenzen für den Besitz ([Greenberg Traurig](https://www.gtlaw.com/en/insights/2026/1/saudi-arabia-abolishes-qfi-status-and-opens-the-market-to-all-foreign-investors)). Das macht Platz 8 (Halal-Momentum am Golf) für echten Handel realistischer. Ob IBKR Tadawul für Kunden in der Schweiz anbietet, bleibt offen.

---

### Ausserhalb der Börse

#### Antwort auf die offenen Fragen von gestern

- **Ankaufspreis als Untergrenze in der Schweiz:**
  - Für **Handys, Tablets und Macs** gibt es feste Sofort-Preise online: **Revendo** (Modell und Zustand eingeben, Gratis-Versand, Geld 2 bis 5 Arbeitstage nach der Prüfung) ([Revendo](https://revendo.ch/en/pages/sell)) und den **Swisscom-Rückkauf**, offen für alle in der Schweiz, Angebot 30 Tage gültig, abgewickelt von Recommerce in Freiburg ([Swisscom](https://www.swisscom.ch/en/residential/mobile-subscription/sell-mobile-phone.html)). Sunrise und Salt haben ähnliche Angebote. Damit ist Platz 10 für Handys in der Schweiz machbar.
  - Für **Kameras und Objektive** gibt es keinen Schweizer Händler mit festen Sofort-Preisen. **MPB** bedient die Schweiz über die EU-Seite mit Sofort-Angebot. Schweizer Verkäufer brauchen aber eine Zollrechnung mit Inhalt und Wert. Ob es Gratis-Abholung und Zahlung in Franken gibt, ist **nicht geklärt** ([MPB](https://www.mpb.com/en-eu/selling-to-mpb)). Der Leica Store Schweiz nimmt nur in Zahlung gegen einen Neukauf ([Leica](https://leica-camera.com/de-CH/ankauf-von-secondhand-produkten)).
  - Keiner dieser Händler hat eine öffentliche Schnittstelle für Preise. Den Ankaufspreis trägt der Nutzer weiter **von Hand** ein. Automatisches Auslesen ihrer Seiten kann gegen ihre Regeln verstossen.
- **BrickLink-Gebühren:** 3 % auf die ersten 500 Dollar einer Bestellmenge, 2 % von 500 bis 1'000 Dollar, 1 % darüber, nur auf den Warenwert ([BrickLink-Hilfe](https://www.bricklink.com/help.asp?helpID=38)). BrickLink hat seinen Marktplatz Ende Januar 2026 in 35 Ländern geschlossen ([Brick Fanatics](https://www.brickfanatics.com/lego-bricklink-marketplace-35-countries)). Die Schweiz wird in keiner Quelle genannt. Bitte trotzdem im eigenen Konto prüfen.
- **Galaxus-Anschluss:** Es gibt keine offene Web-Schnittstelle. Produkte, Preise und Bestand gehen als CSV-Dateien, Bestellungen als XML-Dateien (Format openTRANS) über einen gesicherten Datei-Server (SFTP). Die Einrichtung macht Galaxus zusammen mit dem Händler. Fertige Verbindungen gibt es z. B. über ChannelEngine oder Odoo ([ChannelEngine](https://support.channelengine.com/hc/en-us/articles/10405248654237), [Odoo-Modul](https://apps.odoo.com/apps/modules/19.0/merchant_galaxus)). Das ist für A&T machbar, aber erst mit eigener Firma.

#### 5. Gitarren-Effektgeräte und Musik-Ausrüstung über Reverb

- **Was:** Gebrauchte Effektgeräte (Pedale), Verstärker und kleine Studio-Geräte in der Schweiz günstig kaufen (Ricardo, Tutti, Musik-Läden mit Ausverkauf) und auf **Reverb**, dem grössten Marktplatz für Musik-Ausrüstung, an Käufer in Europa verkaufen.
- **Warum halal:** Kauf und Verkauf eigener Ware mit ehrlicher Beschreibung. Musikinstrumente sind unter Gelehrten umstritten. **Der Nutzer muss das selbst mit einem Gelehrten klären**, bevor er damit anfängt.
- **Belege:**
  - Reverb hat eine vollständige, offizielle Schnittstelle für Inserate, Preise und Bestellungen, mit Test-Umgebung ([Reverb API](https://reverb.com/page/api), [Dokumentation](https://reverb.readme.io/docs/create-listings)). Das ist die am besten automatisierbare Nische dieser Nacht.
  - Gebühren: 5 % Verkaufsgebühr (höchstens 500), plus 3,19 % + 0,49 für die Zahlung, plus 1 % bei Verkauf ins Ausland ([Reverb-Hilfe](https://help.reverb.com/hc/en/articles/40917652290843)). Zusammen etwa 8 bis 9 %, deutlich weniger als bei eBay (etwa 14 %).
  - Reverb meldete selbst, dass 20 % der gebrauchten Pedale weiterverkauft werden ([Reverb, 2016](https://reverb.com/page/reverb-dot-com-reports-20-percent-of-used-pedal-sales-are-flips)). Händler in Foren berichten von **dünnen Margen**. Belastbare Margen-Zahlen fand ich nicht.
  - Ob Reverb Schweizer Verkäufer voll unterstützt und wie der Zoll beim Versand in die EU läuft, ist **nicht geprüft**.
- **Gewinn und Risiko:** Pro Gerät eher CHF 20 bis 80. Kapital klein (CHF 500 bis 3'000). Geld kommt in Tagen bis Wochen. Risiko: defekte Geräte, Fälschungen bei teuren Pedalen, Zoll und Versand in die EU.
- **Automatisierung:** Inserieren, Preise anpassen und Bestellungen abrufen voll über die API. Einkauf, Prüfen und Versand Handarbeit.
- **Bauplan für A&T:** In der geplanten Datei `js/occasion.js` eine Funktion `reverbPreis(modell)` (Preise verkaufter Geräte über die Reverb-API) und `reverbInserat(artikel)`. Den Schlüssel speichert der Nutzer selbst, die Abfragen laufen über das KI-Gehirn. Der `ausstiegsRechner` aus der Nacht vom 3. Dezember rechnet die Reverb-Gebühren und den Versand ein.

#### 6. Ricardo: zur Hauptzeit einkaufen, ohne Bots

- **Was:** Auf Ricardo Auktionen bevorzugen, die zu Zeiten enden, an denen **sehr viele** Auktionen gleichzeitig enden (Sonntagabend). Dort ist die Konkurrenz der Verkäufer gross, und die Preise sind im Schnitt etwas tiefer. Gekauft wird von Hand oder mit einem eigenen Höchstgebot, **nicht** mit einem Bot.
- **Warum halal:** Normale Gebote, keine Täuschung. Kein Bot, also kein Verstoss gegen Plattform-Regeln.
- **Belege:**
  - Auf eBay enden zu viele Auktionen am Abend. Diese verkaufen seltener und zu tieferen Preisen ([Simonsohn, „eBay's crowded evenings“](https://repository.upenn.edu/server/api/core/bitstreams/35d70b89-f6ed-487a-8b2c-7fc768a9e62b/content)). Der Vorteil liegt also beim Käufer zur Hauptzeit. Dass Auktionen mitten in der Nacht günstiger enden, wurde **nicht** gezeigt.
  - Bei Ricardo verlängert jedes Gebot in den letzten Minuten die Auktion um 5 Minuten ([Beobachter](https://www.beobachter.ch/konsum/kauf-leasing/auktionen-3-2-1-deins-meins)). Last-Sekunden-Gebote (Sniping) bringen darum nichts ([Ockenfels & Roth](https://www.cs.princeton.edu/courses/archive/spr08/cos444/papers/ockenfels_roth06.pdf)).
  - Ricardo-Verkaufsgebühr: 10 % des Preises, höchstens CHF 290 (seit September 2024). Seit 1. April 2026 ist jeder 5. Verkauf 10 % günstiger ([Swiss Marketplace Group](https://swissmarketplace.group/media-release/ricardo-strengthens-secondhand-trading-with-new-fee-discounts/), [Netzwoche](https://www.netzwoche.ch/news/2026-01-07/preisueberwacher-regelt-tarife-grosser-anzeigenplattformen)). Ob die Obergrenze 2026 noch gilt, ist **nicht geprüft**.
  - Ricardo hat eine Schnittstelle nur für Geschäfts-Verkäufer (über die Kundenbetreuung). Eine Schnittstelle für Käufer fand ich nicht. Schwester-Plattformen derselben Firma werten automatische Abfragen als Missbrauch.
- **Gewinn und Risiko:** Ein paar Prozent tieferer Einkaufspreis. Für sich allein kein Geschäft, aber es verbessert Platz 10 und Nummer 5.
- **Automatisierung:** Nur Rechnen und Erinnern. Suchen und Bieten macht der Nutzer.
- **Bauplan für A&T:** In `js/occasion.js` eine Funktion `bietPlan(kategorie)`. Sie erinnert den Nutzer Sonntagabend an seine gespeicherten Suchen und rechnet mit dem `ausstiegsRechner` das **Höchstgebot** aus: Ankaufspreis bzw. Wiederverkaufspreis minus Gebühren, Versand und gewünschter Gewinn. Der Nutzer gibt das Gebot selbst ein.

#### 7. Rechtliches in der Schweiz: ab wann ist Weiterverkauf ein Gewerbe?

Das ist keine Gewinn-Möglichkeit, aber es entscheidet, was am Ende übrig bleibt. Alles hier ist eine Zusammenfassung, keine Rechtsberatung.

- **Einkommenssteuer:** Gewinne aus dem Verkauf von privatem Hausrat sind steuerfrei ([Art. 16 Abs. 3 DBG](https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/de#art_16); Basel-Stadt § 25 StG). Wer aber **planmässig kauft, um wieder zu verkaufen**, gilt als selbstständig erwerbend. Dann ist der Gewinn Einkommen, dafür sind Verluste und Kosten abziehbar. Merkmale sind: Häufigkeit, eigenes Risiko, Organisation, Gewinnabsicht ([law.ch](https://law.ch/lawinfo/besteuerung-selbstaendigerwerbende/abgrenzungen)). Ein automatisiertes An- und Verkaufs-System erfüllt das **fast sicher**. Basel-Stadt nennt keine eigene Schwelle. Auskunft gibt die Steuerverwaltung Basel-Stadt.
- **AHV:** Bei selbstständigem Nebeneinkommen bis CHF 2'300 im Jahr werden Beiträge nur auf Wunsch erhoben. Ob jemand selbstständig ist, entscheidet die Ausgleichskasse ([AHV-IV Merkblatt 2.02](https://www.ahv-iv.ch/p/2.02.d)).
- **Handelsregister:** Eintrag als Einzelfirma Pflicht ab CHF 100'000 Umsatz im Jahr ([KMU-Portal](https://www.kmu.admin.ch/de/rechtsform-einzelunternehmen)). Galaxus verlangt den Eintrag schon vorher (Nacht vom 3. Dezember).
- **Mehrwertsteuer:** Pflicht ab CHF 100'000 Umsatz. Bei Gebrauchtwaren gibt es die Margenbesteuerung (Steuer nur auf die Differenz zwischen Ein- und Verkauf) ([ESTV](https://www.estv.admin.ch/de/fragen-und-antworten-mwst)). Wie sie genau auf die Schwelle angerechnet wird, ist **nicht geprüft**.
- **Bauplan für A&T:** In `js/occasion.js` ein einfaches Journal `occasionJournal` (Kaufdatum, Preis, Verkaufsdatum, Erlös, Gebühren). Am Jahresende als Tabelle für die Steuererklärung exportieren (`js/export.js` hat schon Export-Funktionen). Ab CHF 80'000 Umsatz eine Warnung „Handelsregister und Mehrwertsteuer prüfen“.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Swissmint-Goldmünzen weiterverkaufen | Kleine Ausgaben waren in Minuten ausverkauft und wurden teuer weiterverkauft, z. B. das 100-Franken-Goldvreneli 2025 für bis zu CHF 14'000 statt 3'500 ([cash.ch](https://www.cash.ch/news/top-news/neues-goldvreneli-fur-fast-10000-franken-wiederverkauft-838842)). Aber: Wer eine Münze bekommt, ist Glückssache, Swissmint begrenzt auf 1 Stück pro Person und prüft eine Verlosung. Kauf-Bots verstossen sehr wahrscheinlich gegen die Shop-Regeln. Nicht planbar, nicht automatisierbar. |
| Swissmint-Silbermünzen | Bleiben lange im Verkauf, kein Beleg für Preise über dem Ausgabepreis ([Swissmint-Shop](https://www.swissmintshop.admin.ch/en/product/000000000510000881/lake-lugano-proof)). |
| Retro-Videospiele (Nintendo) | Viele Fälschungen, vor allem Pokémon-Spiele für GBA und DS ([GameSpot](https://www.gamespot.com/articles/meet-the-game-verifiers-guiding-retro-collectors-through-a-world-of-fakes/1100-6508301/)). Die Preis-Datenbank PriceCharting kostet ein Abo, die Daten müssen nach Abo-Ende gelöscht werden. Keine belegten Margen gefunden. Hohe Gefahr, ungewollt Fälschungen weiterzuverkaufen (Täuschung). |
| Bücher an Momox oder Rebuy | Kein Beleg, dass sie aus der Schweiz ankaufen. |
| Gebrauchte Firmen-Laptops | Grosse Firmen (ALSO, Bechtle, Ingram Micro) kontrollieren den Nachschub. Schweizer Firmen fragen kaum gebrauchte Geräte nach ([IT Reseller](https://www.itreseller.ch/Artikel/88688/Firmen_wollen_keine_gebrauchte_Hardware.html)). Einkauf in Deutschland ist schon verworfen. |
| Brettspiele | Nur Einzelberichte, keine Schnittstelle zum Handeln. Versand frisst die Marge. |

### Für die nächste Nacht offen

- Netzwerk-Freigabe nötig für alexandria.unisg.ch, bdsmovement.net, fuqua.duke.edu, cxoadvisory.com, alphaarchitect.com, quantconnect.com, bricklink.com, help.ricardo.ch und pricecharting.com. Ohne Freigabe bleiben die Volltexte unlesbar.
- Börsenkürzel der Wahed-UCITS-ETFs suchen und prüfen, ob sie in Europa oder an der SIX handelbar sind.
- Prüfen, ob IBKR für Kunden in der Schweiz Tadawul und Bursa Malaysia anbietet (seit der Öffnung im Februar 2026).
- Zoya-Entwickler-Schnittstelle: Kosten und Bedingungen.
- Neue Börsen-Themen: Firmen mit sinkender Aktienzahl (Netto-Ausgabe von Aktien), Spannen und Kosten der Halal-ETFs im Tagesverlauf, Effekte rund um Index-Neugewichtungen der Scharia-Indizes (Aufnahme und Streichung bei S&P Shariah und Dow Jones Islamic).
- Ausserhalb: Reverb für Schweizer Verkäufer (Zoll in die EU), Musik-Ausrüstung bei Gelehrten klären, Schweizer Ankäufer mit festen Preisen für Spielkonsolen.

---

## Nacht vom 3. Dezember 2026 (zweite Suche)

Rund 35 Suchen in Studien (NBER, Journal of Finance, Review of Financial Economics, SSRN), bei Quantpedia, Quiver Quantitative, CFA Institute, in Anbieter-Dokumentationen (IBKR, Alpaca, SEC, BrickLink, Galaxus, MPB) und in Händlerforen (BrickLink-Forum). **Nicht erreichbar** waren diese Nacht: alexandria.unisg.ch (Zarattini-PDF), bdsmovement.net und fuqua.duke.edu. Diese Seiten müssen in den Netzwerk-Einstellungen der Sitzung erlaubt werden, sonst bleiben die offenen Punkte offen. Was von dort stammt, beruht auf Suchergebnissen.

Der App-Code hat sich seit gestern nicht geändert (gleicher Stand wie A&T 5.28).

### Wichtigste Erkenntnis zuerst

Das **Branchen-Radar** in `js/welt.js` sortiert die Branchen nach der Kursänderung **von heute** (`x.aenderung`) und sagt der KI: „Kaufe die Führenden in den stärksten Branchen“. Für Branchen-Momentum gibt es gute Belege, aber **über 1 bis 12 Monate**, nicht über einen Tag ([Moskowitz & Grinblatt 1999, via Quantpedia](https://quantpedia.com/strategies/sector-momentum-rotational-system)). Über einen Tag zeigen die Studien eher das Gegenteil: Einzelne Aktien, die tagsüber stark gestiegen sind, drehen oft zum Schluss nach unten (siehe Nacht vom 2. Dezember, Nummer 1). Der Satz im Radar treibt den Autopiloten also in genau die Käufe ohne belegten Vorteil. Das ist billig zu ändern (siehe Nummer 3 unten).

---

### 1. Gewinn-Schätzungen der Analysten: Erhöhungen als Kauf-Signal

- **Was:** A&T bevorzugt Halal-Aktien, bei denen die Analysten in den letzten 30 Tagen ihre Gewinn-Schätzung (EPS-Schätzung, Gewinn pro Aktie) **erhöht** haben. Aktien mit vielen Senkungen bekommen Minuspunkte. Das ergänzt Nummer 4 vom 2. Dezember (Quartalszahlen).
- **Warum halal:** Nur eine Auswahl-Regel für normale Käufe mit eigenem Geld.
- **Belege:**
  - Gewinn-Momentum (Earnings Momentum, Firmen mit steigenden Gewinnen und Schätzungen) bringt grosse Mehrerträge, **auch bei grossen Firmen**, und hat ein besseres Verhältnis von Gewinn zu Schwankung als Kurs-Momentum ([Novy-Marx, „Fundamentally, Momentum is Fundamental“](https://mysimon.rochester.edu/novy-marx/research/FMFM.pdf)).
  - **Erhöhungen** der Schätzungen sagen mehr voraus als Senkungen ([Studie der Universität Hongkong](https://hub.hku.hk/bitstream/10722/182132/1/Content.pdf)). Das passt zu A&T, weil A&T nur kaufen und nicht leer verkaufen darf.
  - Ein einfacher Filter nach Schätzungs-Änderungen brachte im Rückblick 23,6 % pro Jahr, aber **vor Kosten** ([FAU-Studie 2015](https://www.iwf.rw.fau.de/files/2016/03/12-2015.pdf)).
  - Nach grossen Kurssprüngen gilt: Kommen gleich danach Schätzungs-Erhöhungen, läuft der Kurs eher weiter ([Alpha Architect](https://alphaarchitect.com/follow-the-trend-and-the-sell-side/)).
  - **Einschränkung:** Die meisten Studien enden vor 2015. Neue Tests nach 2020 bei grossen Firmen fand ich nicht.
- **Gewinn und Risiko:** Als Filter vielleicht 1 bis 3 % pro Jahr mehr auf dem eingesetzten Geld. Kein eigenes neues Risiko, weil die Zahl der Trades gleich bleibt.
- **Automatisierung:** voll. Yahoo liefert im Modul `earningsTrend` die Schätzung von heute, vor 7, 30, 60 und 90 Tagen sowie die Zahl der Erhöhungen und Senkungen. Das ist dieselbe Schnittstelle (`quoteSummary`) wie für die Termine aus Nummer 4 vom 2. Dezember.
- **Bauplan für A&T:**
  - KI-Gehirn: Die geplante Route `/abo/termine?symbol=…` liest zusätzlich das Modul `earningsTrend` und gibt `schaetzungAenderung30` (Änderung der Schätzung in % über 30 Tage) sowie `erhoehungen30` und `senkungen30` zurück.
  - `js/labor.js`: `termineText(symbol)` nennt die Werte für die KI, zum Beispiel „Analysten: 4 Erhöhungen, 0 Senkungen in 30 Tagen, Schätzung +3,1 %“.
  - `js/depot.js`, `kandidaten()`: `punkte` + 1, wenn `erhoehungen30 > senkungen30` und die Schätzung mindestens 1 % gestiegen ist. `punkte` − 1 bei mehr Senkungen als Erhöhungen.
  - `js/labor.js`, `SETUP_GRUPPEN`: neue Gruppe „Analysten“ (hoch, gleich, runter), damit das Labor misst, ob der Filter in A&T hilft.

### 2. Monatsende: Wann die Pensionskassen Aktien verkaufen müssen

- **Was:** Grosse Pensionskassen und Fonds halten zum Beispiel 60 % Aktien und 40 % Anleihen. Steigen die Aktien im Monat viel stärker als die Anleihen, müssen sie am Monatsende **Aktien verkaufen**, um wieder auf 60 % zu kommen. Dieser Verkaufsdruck drückt die Kurse kurz nach unten. Fallen die Aktien stärker als die Anleihen, kaufen die Kassen am Monatsende Aktien nach.
  - **Regel für A&T:** In den letzten 3 Handelstagen des Monats vergleicht A&T die Monatsrendite eines Aktien-ETFs mit der eines Anleihen-ETFs (nur als **Messgrösse**, A&T kauft keine Anleihen).
  - Waren die Aktien deutlich stärker: keine neuen Momentum-Käufe in den letzten Tagen des Monats. Das Geld lieber in den ersten Tagen des neuen Monats einsetzen.
  - Waren die Aktien deutlich schwächer: Positionen über das Monatsende halten. Das passt zum Monatswechsel-Effekt aus Nummer 5 vom 2. Dezember.
- **Warum halal:** Nur eine Zeit-Regel für normale Käufe. Der Anleihen-ETF dient nur als Vergleichszahl, er wird nie gekauft.
- **Belege:**
  - Das Umschichten (Rebalancing, Zurückführen auf feste Anteile) senkt die Aktienrendite am nächsten Tag um etwa 16 bis 17 Basispunkte (0,16 bis 0,17 %). Getestet mit Tagesdaten von 1997 bis 2023. Der Druck ist vorübergehend und verschwindet fast ganz innerhalb von zwei Wochen ([Harvey, Mazzoleni & Melone, NBER w33554](https://www.nber.org/papers/w33554), [AFA](https://afajof.org/management/viewp.php?n=144452), [CFA Institute](https://rpc.cfainstitute.org/blogs/enterprising-investor/2025/rebalancings-hidden-cost-how-predictable-trades-cost-pension-funds-billions)).
  - Die Wirkung lässt sich laut den Autoren nicht durch Momentum oder Umkehr erklären. Es ist also ein eigener Effekt.
  - Eine zweite Arbeit findet: Was in den letzten Wochen eines Monats passiert, dreht im Folgemonat eher um. Sie erklärt das mit den Zahlungen der Pensionskassen an die Rentner ([Graziani 2024](https://csef.it/wp-content/uploads/JMP_GG_02Nov2024.pdf)).
  - **Gegenstimme:** Ein Vermögensverwalter hält den Schaden für die Kassen für klein ([L&G](https://am.landg.us.com/insights/insights-blog/a-rebuttal-of-rebalancing-downsides)). Das betrifft die Kosten der Kassen, nicht die Frage, ob der Effekt existiert.
- **Gewinn und Risiko:** 0,17 % an wenigen Tagen pro Jahr ist für sich allein wenig. Der Nutzen liegt darin, **schlechte Kaufzeitpunkte zu meiden** und gute zu wählen. Realistisch: vielleicht 0,5 bis 1,5 % pro Jahr auf dem Momentum-Topf. Die Studie ist neu und viel beachtet. Der Effekt kann deshalb kleiner werden.
- **Automatisierung:** voll, Tageskurse reichen.
- **Bauplan für A&T:**
  - `js/labor.js`: neue Funktion `umschichtSignal()`. Sie holt über `aboJson("/abo/verlauf?symbol=SPUS")` und `aboJson("/abo/verlauf?symbol=AGG")` die Kurse seit Monatsbeginn und gibt `aktienMinusAnleihen` in Prozentpunkten zurück. Der Anleihen-ETF bekommt einen Vermerk „nur Messgrösse, nie kaufen“ und kommt nicht auf die Halal-Liste.
  - Die Funktion `marktAmpel()` (Nummer 5 vom 2. Dezember) nutzt das Signal: In den letzten 3 Handelstagen eines Monats gilt bei `aktienMinusAnleihen > +3` die Farbe „gelb“ für neue Momentum-Käufe.
  - `js/autopilot.js`, `pilotPruefung("abend")`: Am drittletzten Handelstag den Satz „Monatsende: Pensionskassen verkaufen wahrscheinlich Aktien“ oder „… kaufen wahrscheinlich Aktien“ in `pilotKontextText()` aufnehmen.
  - `js/labor.js`: In `setupErfassen` die Angabe `monatsende: true/false` speichern, damit das Labor den Effekt in A&T misst.

### 3. Branchen-Momentum über Monate statt über einen Tag

- **Was:** Das Branchen-Radar bewertet Branchen nach ihrem Ergebnis der **letzten 3 bis 6 Monate** (ohne den letzten Monat). Der Autopilot kauft vorzugsweise in den 3 stärksten Branchen. Die Tagesbewegung dient nur noch als Information, nicht als Kauf-Empfehlung.
- **Warum halal:** Nur Auswahl unter Halal-Aktien.
- **Belege:**
  - Gewinner-Branchen der Vergangenheit laufen weiter, auch nach Bereinigung um Risiken ([Moskowitz & Grinblatt 1999, via Quantpedia](https://quantpedia.com/strategies/sector-momentum-rotational-system)). Mit Branchen-ETFs liess sich der Effekt nachbauen ([Andreu, Swinkels & Tjong-A-Tjoe, via Quantpedia](https://quantpedia.com/Screener/Details/3)).
  - **Was nicht funktioniert:** Branchen nach der Konjunktur-Phase auswählen („in der Erholung Industrie kaufen“). Ausserhalb der Testdaten brachte das keinen Mehrertrag ([Massey-Universität](https://mro.massey.ac.nz/server/api/core/bitstreams/b9e4b96c-4955-403f-b05a-28c5d2c358d2/content)).
- **Gewinn und Risiko:** Vielleicht 2 bis 4 % pro Jahr mehr als der Markt, mit grossen Rückschlägen bei Trendwechseln (Momentum-Crash). Darum gehört Nummer 4 dazu.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/welt.js`, `branchenRadar()`: zusätzlich `schnitt6m` je Branche aus `trendDaten(symbol)` berechnen (dafür muss `/abo/verlauf` mindestens 6 Monate liefern, siehe Nummer 5 vom 2. Dezember). Das Ergebnis eine Stunde lang im Speicher halten, damit nicht jede Runde neu geladen wird.
  - `js/welt.js`, `branchenRadarText()`: den Schlusssatz „Kaufe die Führenden in den stärksten Branchen“ ersetzen durch „Bevorzuge Branchen, die über 6 Monate führen. Die Tagesbewegung allein ist kein Kaufgrund.“
  - `js/depot.js`, `kandidaten()`: `punkte` + 1 für Aktien aus den 3 stärksten 6-Monats-Branchen.

### 4. Momentum-Topf nach Schwankung steuern

- **Was:** Wenn der Momentum-Teil des Depots in den letzten Wochen stark geschwankt hat, kauft A&T dort kleinere Positionen. In ruhigen Phasen grössere, aber **nie über 100 % des eigenen Geldes**, also ohne Hebel.
- **Warum halal:** Nur die Grösse der Käufe ändert sich. Kein Kredit.
- **Belege:**
  - Die Steuerung nach Schwankung hilft vor allem bei Momentum. Bei anderen Strategien ist der Nutzen unklar ([Übersicht der Universität Lehigh](https://www.lehigh.edu/~xuy219/research/COWY.pdf), [Bianchi et al. 2022](https://strathprints.strath.ac.uk/90217/1/Bianchi-etal-SSRN-2022-Taming-momentum-crashes.pdf)).
  - **Kritik:** Ausserhalb der Testdaten ist der Vorteil kleiner ([Cederburg et al. 2020](https://alphaarchitect.com/does-portfolio-timing-based-on-volatility-signals-outperform-buy-and-hold/)). Kosten können den Gewinn auffressen, ausser beim Gesamtmarkt ([Barroso & Detzel 2021](https://www.lehigh.edu/~xuy219/research/Downside.pdf)). Wer nur auf Schwankungen **nach unten** schaut, schneidet besser ab.
- **Gewinn und Risiko:** Kaum mehr Gewinn, aber **deutlich kleinere Einbrüche** in Crash-Phasen. Für A&T wichtig, weil die Testphase bei mehr als 8 % Rückgang scheitert.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/labor.js`: neue Funktion `topfSchwankung("momentum")`. Sie berechnet aus den Tageswerten der Momentum-Trades im Labor die Abwärts-Schwankung der letzten 20 Handelstage.
  - `js/depot.js`, `anzahlNachRisiko`: Faktor `begrenzt(ziel / topfSchwankung, 0.3, 1)`. Die Obergrenze 1 verhindert Hebel. `begrenzt()` gibt es schon in `js/depot.js`.

### 5. Halal-Momentum über Monate in Malaysia und am Golf

- **Was:** Für Halal-Aktien in Malaysia und Saudi-Arabien eine Monats-Strategie: einmal pro Monat die Aktien mit dem besten Ergebnis der letzten 6 bis 12 Monate kaufen und einen Monat halten. **Kein** Kauf nach kurzer Formationszeit (wenige Wochen) bei sehr viel gehandelten Saudi-Aktien, dort drehen die Kurse eher.
- **Warum halal:** Kauf geprüfter Halal-Aktien mit eigenem Geld.
- **Belege:**
  - In Malaysia gab es Momentum-Gewinne **bei Scharia-konformen Aktien, aber nicht bei den übrigen**. Die Gewinne hielten lange an und kamen nicht nur von kleinen Firmen ([Li, Ee & Rashid 2016, Review of Financial Economics](https://econpapers.repec.org/RePEc:eee:revfin:v:31:y:2016:i:c:p:56-63)). Auch für Pakistan wurde starkes Momentum gefunden, bei grösseren Halal-Aktien auch umsetzbar ([„The Last Alibi“](https://emerald.com/insight/content/doi/10.1108/978-1-78635-899-820161001)).
  - Technische Regeln funktionierten in Malaysia bei 8 von 10 Varianten für Scharia-Aktien, aber nur bei 3 von 10 für die übrigen ([Ling et al. 2020](https://emerald.com/insight/content/doi/10.1108/IJIF-08-2018-0092/full/html)).
  - Saudi-Arabien: starkes Momentum bei 194 Firmen von 2010 bis 2019. Bei sehr viel gehandelten Aktien bringt eine kurze Formationszeit aber Verluste (laut Suchergebnis zu einer Studie über Tadawul, [Fundstelle](https://core.ac.uk/download/268105169.pdf), Zuordnung noch genau prüfen).
  - **Einschränkungen:** Die Daten enden vor 2020. Für eine weltweite Halal-Auswahl gab es keine Momentum-Gewinne, wegen Umkehr bei kleinen Firmen.
- **Gewinn und Risiko:** Ehrlich unbekannt für heute. Monatliche Wechsel bedeuten wenige Trades, also wenig Kosten. Risiken: Währung (Ringgit, Riyal), lokale Schocks, dünner Handel.
- **Automatisierung:** voll für Auswahl und Übungs-Depot. Yahoo liefert Kurse mit `.KL` (Malaysia) und `.SR` (Saudi-Arabien). Echter Handel braucht einen Broker mit Zugang zu Bursa Malaysia oder Tadawul. Ob IBKR das für Kunden in der Schweiz anbietet, ist **nicht geprüft**.
- **Bauplan für A&T:**
  - `js/welt.js`: neue Funktion `monatsMomentum(code)` für eine Börse (`"KL"`, `"SR"`). Sie nimmt die Halal-Aktien dieser Börse aus `depot().halalListe`, holt `trendDaten` (6 bis 12 Monate) und sortiert.
  - `js/autopilot.js`, `pilotPruefung("morgen")`: am ersten Handelstag des Monats die 5 besten pro Börse vorschlagen, eigener Topf `toepfe.weltMonat` (z. B. höchstens 15 % des Depots).
  - `js/labor.js`: In `setupErfassen` die Börse speichern, damit das Labor Malaysia, Golf und USA getrennt auswertet.

### 6. Insider-Käufe als Zusatz-Signal (nur kleinere US-Firmen)

- **Was:** Wenn mehrere Chefs oder Verwaltungsräte einer Firma innert weniger Tage **mit eigenem Geld** Aktien kaufen (Cluster-Kauf), bekommt die Aktie Zusatzpunkte. Nur bei kleineren und mittleren Halal-Firmen, nicht bei den Riesen.
- **Warum halal:** Öffentliche Pflichtmeldungen lesen ist erlaubt (kein Insider-Wissen). Normale Käufe.
- **Belege:**
  - Käufe, bei denen innert zwei Tagen ein weiterer Insider kauft, brachten im Folgemonat etwa 2,1 % Mehrertrag, rund 0,9 Prozentpunkte mehr als einzelne Käufe ([IBKR Campus mit Studienübersicht](https://www.interactivebrokers.com/campus/traders-insight/securities/stocks/what-corporate-insider-buying-can-tell-investors-evidence-from-academic-research/)). Der Effekt ist bei kleinen Firmen am stärksten, bei grossen schwach ([Lakonishok & Lee, ebenda](https://www.interactivebrokers.com/campus/?p=256270)). Routine-Käufe (jedes Jahr zur selben Zeit) haben keinen Vorhersagewert.
  - **Gegenprobe:** Ein Test mit den 10 grössten Cluster-Käufen im S&P 500 brachte nur 7,1 % gegenüber 57,3 % beim einfachen Halten ([Quiver Quantitative](https://www.quiverquant.com/tutorial/insiderbuyingstrategy/)). Bei grossen Firmen funktioniert es also nicht.
  - Kein Test, den ich fand, rechnet die Kosten ein. Bei kleinen Firmen sind die Spannen gross.
- **Gewinn und Risiko:** Klein, nur als Zusatzpunkt. Bei Kleinfirmen grössere Spannen und mehr Schwankung.
- **Automatisierung:** voll. Die SEC-Datenbank EDGAR ist kostenlos, ohne Schlüssel, höchstens 10 Abfragen pro Sekunde, mit Pflicht-Kennung im Abruf (User-Agent mit Name und Kontakt des Nutzers) ([SEC](https://www.sec.gov/os/accessing-edgar-data)). Die Form-4-Meldungen kommen als XML und müssen ausgelesen werden. Achtung: Korrekturen (4/A) nicht doppelt zählen ([Entwickler-Erfahrungen](https://dev.to/itsraxzey/parsing-sec-edgars-form-4-feed-the-edge-cases-nobody-warns-you-about-1gm0)).
- **Bauplan für A&T:**
  - KI-Gehirn: neue Route `/abo/insider?symbol=…`. Sie liest die Form-4-Meldungen der letzten 30 Tage aus EDGAR und zählt Käufe mit Code „P“ (Kauf am Markt), ohne Optionen und ohne Geschenke. Die Kennung (Name, Kontakt) trägt der Nutzer selbst in den Einstellungen ein. Sie steht nicht im Code.
  - `js/depot.js`, `kandidaten()`: `punkte` + 1, wenn mindestens 2 Insider in 10 Tagen gekauft haben und die Firma kleiner ist als etwa 10 Milliarden Dollar Börsenwert.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Kurs-Drift vor Zinsentscheiden der US-Notenbank** (Pre-FOMC-Drift): Seit 2016 stark abgeschwächt, ohne Pressekonferenz ganz verschwunden ([Kurov, Wolfe & Gilbert](https://www.skidmore.edu/economics/documents/KurovWolfeGilbert-TheDisappearingPre-FOMC-Announce-Drift-200914.pdf), [New York Fed](https://libertystreeteconomics.newyorkfed.org/2018/11/the-pre-fomc-announcement-drift-more-recent-evidence.html)).
- **Tag vor Feiertagen:** Bei grossen US-Firmen seit 1990 nicht mehr messbar ([Critical Finance Review 2024](https://nowpublishers.com/article/Details/CFR-0111)). In den Golfstaaten noch gefunden ([2022](https://doaj.org/article/3b22c835f3194425859888ded9ec85d8)). Höchstens als Notiz für Golf-Börsen.
- **Aktiensplits:** Keine Drift nach der Ankündigung von 2000 bis 2011 ([AUT-Studie](https://acfr.aut.ac.nz/__data/assets/pdf_file/0005/105476/89582-Splits-Longrun-2017.pdf)).
- **Aktienrückkäufe:** Mehrertrag nur bei kleineren und günstigen Firmen und erst **nach** Ende des Programms ([JFQA](https://cambridge.org/core/services/aop-cambridge-core/content/view/3A0AA39EF30BB41483794352CDB40BAC/S0022109017000084a.pdf/timing_and_source_of_longrun_returns_following_repurchases.pdf)). Zu langsam und zu unsicher.
- **Kunden-Lieferanten-Momentum** (Lieferant steigt nach dem Kunden): Seit 2004 nicht mehr signifikant ([Ji 2023](https://arxiv.org/abs/2301.11394v1)).
- **ETF unter dem inneren Wert kaufen** (Abschlag zum NAV, Net Asset Value): Gewinne in Studien vor Kosten, bei Aktien-ETFs aus den USA nur sehr klein ([Financial Analysts Journal 2017](https://rpc.cfainstitute.org/research/financial-analysts-journal/2017/inefficiencies-in-the-pricing-of-exchange-traded-funds)). Für die wenigen Halal-ETFs lohnt sich das nicht.
- **US-Schlusskurs als Signal für Asien am nächsten Morgen:** Die US-Bewegung sagt die Asien-Rendite voraus, aber vor allem die **Eröffnung**. Der Kurs springt also schon vor dem ersten möglichen Kauf. Seit Corona ist der Zusammenhang schwächer, und am Montag ist er schwach ([Wen et al. 2023](https://econpapers.repec.org/RePEc:taf:applec:v:55:y:2023:i:45:p:5251-5266), [Koreshi & Liu, SFU](https://summit.sfu.ca/item/19589)). Lokale Schocks wie die MSCI-Warnung für Indonesien im Herbst 2026 überdecken ihn ([The Star](https://www.thestar.com.my/business/business-news/2026/11/03/indonesia-shares-slide-on-msci-worries-singapore-banks-drag-index-lower)). **Folgerung:** Nicht als Kauf-Signal, höchstens als Bremse („Wall Street ist gestern stark gefallen, in Asien heute keine neuen Käufe in der ersten Stunde“).
- **KI-Aktien-Noten von Anbietern** (z. B. Danelfin): Die Zahlen sind selbst veröffentlicht und rückblickend berechnet. Eine unabhängige Prüfung fand ich nicht ([Danelfin](https://danelfin.com/ai-stock-forecast-accuracy), [Pineify-Test](https://pineify.app/danelfin/danelfin-review)).
- **Offener Punkt Rauschband (Nummer 3 vom 2. Dezember):** Das PDF war wieder nicht erreichbar. Die 19,6 % pro Jahr beruhen auf einer Positionsgrösse nach Schwankung ([CXO](https://www.cxoadvisory.com/momentum-investing/complex-intraday-time-series-momentum-strategy-applied-to-spy/)). Ob dabei mehr als 100 % des Geldes eingesetzt wird, bleibt **unbestätigt**. Bis zur Klärung bleibt die Strategie auf Platz 6.

### Konkurrenz: was neu ist

1. **Musaffa handelt jetzt selbst.** Seit Februar 2026 können Musaffa-Nutzer US-Aktien direkt in der App kaufen. Musaffa nutzt dafür die Broker-Schnittstelle von Alpaca ([Business Wire / Alpaca](https://alpaca.markets/blog/musaffa-expands-faith-aligned-investing-with-their-global-halal-investment-platform-for-us-markets/)). Für A&T heisst das: Die Halal-Konkurrenz verbindet Prüfung und echten Handel. A&T hat bisher nur das Übungs-Depot.
2. **Alpaca und die Schweiz:** Alpaca hat im Juli 2026 eine Zulassung für 29 Länder im Europäischen Wirtschaftsraum erhalten ([Alpaca](https://alpaca.markets/blog/alpaca-completes-eea-passporting-to-29-countries-expanding-access-to-regulated-investment-services-across-europe/)). Die Schweiz gehört **nicht** dazu. Eine App, die Konten über Alpaca eröffnet, führt die Schweiz als unterstütztes Land ([Streetbeat](https://intercom.help/streetbeat/en/articles/5797270-which-countries-do-we-support)). Das ist ein Hinweis, aber keine Bestätigung. **Nächster Schritt für den Nutzer:** beim Alpaca-Support nachfragen.
3. **IBKR passt gut zum KI-Gehirn.** Privatkunden nutzen die Web-Schnittstelle über das „Client Portal Gateway“, ein kleines Java-Programm auf dem eigenen PC. Anmeldung mit Benutzername und Passwort. Die Schnittstelle ist für alle IBKR-Kunden kostenlos ([IBKR Web API](https://www.interactivebrokers.com/campus/ibkr-api-page/web-api-trading/), [IBKR](https://investors.interactivebrokers.com/en/trading/ib-api.php)). Das bequemere OAuth (Anmeldung ohne Zusatzprogramm) gibt es nur für Firmen und Vermögensverwalter ([IBKR OAuth](https://www.interactivebrokers.com/docs/web-api/authentication/oauth-2/introduction)).
   - **Bauplan:** Das KI-Gehirn läuft schon auf dem PC des Nutzers. Es kann das Gateway starten und Aufträge weiterleiten: neue Routen `/broker/konto`, `/broker/positionen`, `/broker/auftrag`. In `js/depot.js` bekommt `orderAufgeben` einen Modus „echt“, der **vor jedem Auftrag** dieselben Prüfungen macht wie heute (`orderRegeln`, `boykottGrund`, `edelmetallDigital`, Halal-Liste). Nur Kassa-Konto (Cash Account), kein Margin-Konto, damit kein Hebel möglich ist. Nach unserer Kenntnis verlangt das Gateway regelmässig eine neue Anmeldung. Das muss der Nutzer von Hand machen.
   - **Braucht vom Nutzer:** ein eigenes IBKR-Konto (Kassa-Konto), eigene Anmeldung, eigene Verantwortung. Zuerst monatelang im Übungs-Depot testen.
4. **Halal-ETFs als Massstab:** SPUS brachte 2024 etwa 26,5 %, HLAL 16,7 % ([Zoya](https://blog.zoya.finance/spus-vs-hlal), [Halal Terminal](https://www.halalterminal.com/research/halal-etf-analysis)). Studien zu Scharia-Fonds finden insgesamt weder klar mehr noch klar weniger Rendite als normale Fonds ([MDPI 2025](https://www.mdpi.com/1911-8074/18/11/651)). **Folgerung:** Der Autopilot muss sich am einfachen Halten von SPUS messen. Schlägt er SPUS nach Kosten nicht, ist ein Sparplan in SPUS die bessere Wahl. `testAuswertung` in `js/autopilot.js` sollte diesen Vergleich anzeigen.
5. **Boykott-Liste:** bdsmovement.net war wieder nicht erreichbar. Laut Ethical Consumer und Medienberichten sind Barclays und AXA vorrangige Ziele, McDonald's, Burger King, Papa John's, Pizza Hut und Domino's Ziele von Basis-Boykotten, Elbit, Chevron und Caterpillar Ziele des Rückzugs von Geldanlagen ([Ethical Consumer](https://ethicalconsumer.org/ethical-campaigns-boycotts/palestine-boycott-list), [Daily Sabah](https://www.dailysabah.com/business/economy/economic-hits-global-isolation-how-bds-movement-confronts-israel)). **Geprüft:** Die Sperrliste `BOYKOTT` in `js/depot.js` enthält AXA (AXAHY), Chevron, Caterpillar, Elbit, McDonald's, Domino's, Yum (Pizza Hut), Restaurant Brands (Burger King) und Papa John's schon. Barclays (BCS) fehlt. Als Bank ist Barclays wegen Zins ohnehin nicht halal, sollte aber zur Sicherheit auf die Liste.

---

### Ausserhalb der Börse

#### Ein Grundsatz, der viel Risiko spart: „zuerst den Ausstieg kennen“

Beim Handel mit Gebrauchtware ist das grösste Risiko, dass die Ware liegen bleibt. Es gibt Händler, die **jederzeit zu einem festen, online abrufbaren Preis ankaufen** (Sofortangebot). Kauft man nur unter diesem Preis ein, ist der Verlust fast ausgeschlossen. Der Gewinn kommt, wenn man privat teurer verkaufen kann. Dieser Grundsatz gilt für Nummer 7 unten und für die Handys vom 2. Dezember.

#### 7. Kamera-Objektive mit Ankaufspreis als Untergrenze

- **Was:** Gebrauchte Objektive (und Kameras) auf Ricardo oder Tutti nur kaufen, wenn der Preis klar unter dem Sofortangebot eines Ankaufshändlers liegt. Danach privat oder an den Händler weiterverkaufen.
- **Warum halal:** Zuerst kaufen und besitzen, ehrliche Zustandsbeschreibung.
- **Belege:**
  - Händler wie MPB zahlen beim Ankauf meist 13 bis 25 % weniger als den Preis, der privat auf eBay erzielt wird. Beispiel: Canon 70–200 mm f/2.8: rund 1'500 Dollar auf eBay, MPB-Angebot 1'300 Dollar ([PhotographyLife](https://photographylife.com/how-to-sell-used-camera-equipment), [underpriced.app](https://www.underpriced.app/blog/where-to-sell-used-cameras)).
  - MPB nennt ein Sofortangebot online, holt kostenlos ab und verlangt keine Verkaufsgebühr. Für den vollen Preis braucht es das Original-Zubehör ([MPB-Hilfe](https://intercom.help/mpbcom-de/de/articles/12646243-verkauf-und-inzahlunggabe-bei-mpb)).
  - Objektive verlieren langsamer an Wert als Kamera-Gehäuse ([underpriced.app](https://www.underpriced.app/blog/cameras-flipping-guide)).
  - **Offen:** Ob MPB aus der Schweiz ankauft, fand ich nicht. Ein Verkauf nach Deutschland ist ein Export (Formular, Zeitaufwand). In der Schweiz muss ein anderer Ankaufshändler mit festen Preisen gefunden werden.
- **Gewinn und Risiko:** CHF 50 bis 200 pro Objektiv, wenn der Einkauf gut ist. Risiko: Pilz oder Staub im Glas, Fälschungen, Diebesgut. Darum Kaufbeleg verlangen.
- **Automatisierung:** Suchaufträge mit E-Mail-Alarm sind erlaubt, Rechnen voll automatisch. Prüfen, Abholen und Versenden sind Handarbeit.
- **Braucht vom Nutzer:** CHF 1'000 bis 5'000 Kapital, etwas Fachwissen oder Prüfliste, Zeit für Versand.
- **Bauplan für A&T:** In der geplanten Datei `js/occasion.js` (Nummer 8 vom 2. Dezember) eine allgemeine Funktion `ausstiegsRechner(kategorie, modell, angebotPreis, ankaufPreis, privatPreis)`. Der Nutzer trägt Ankaufs- und Privatpreis selbst ein. Die Funktion rechnet Gebühren und Versand und sagt „Kaufen bis höchstens CHF X“, wobei X immer unter dem Ankaufspreis liegt. Dazu eine Prüfliste für Objektive (Pilz, Staub, Blende, Autofokus, Seriennummer).

#### 8. LEGO-Teile einzeln verkaufen (BrickLink)

- **Was:** Gebrauchte LEGO-Kisten oder günstige Sets kaufen, zerlegen und die Teile und Figuren einzeln auf BrickLink verkaufen. Die Summe der Einzelteile ist oft viel höher als der Set-Preis.
- **Warum halal:** Zuerst kaufen und besitzen. Die Teile werden genau beschrieben, kein Zufallsinhalt beim Verkauf.
- **Belege:**
  - Beispiele aus Preis-Werkzeugen: Set 10294 versiegelt etwa 739 Dollar, einzeln etwa 1'206 Dollar. Set 10307 etwa 652 Dollar gegenüber 1'180 Dollar ([Brickfact](https://brickfact.com/en-au/tools/lego-value-checker?set=10294)). Das sind Schätzungen, keine erzielten Preise.
  - Erfahrene Verkäufer kaufen nur, wenn der Einzelteil-Wert mindestens das **2,75-Fache** des Kaufpreises ist, weil viele Teile lange liegen bleiben ([BrickLink-Forum](https://bricklink.com/messageThread.asp?ID=359809)). Bei neuen Sets fällt der Einzelteil-Wert rasch ([BrickLink-Forum](https://www.bricklink.com/messageThread.asp?ID=370122)).
  - BrickLink hat eine offizielle Schnittstelle für das eigene Lager, Preise und Bestellungen (OAuth 1.0 mit eigenem Schlüssel) ([BrickLink API](https://www.bricklink.com/v2/api/welcome.page)). Die Gebühren für Verkäufer habe ich nicht bestätigt gefunden.
- **Gewinn und Risiko:** Gute Marge, aber **sehr viel Handarbeit** (sortieren, zählen, lagern, einzeln verpacken). Geld kommt über Monate, nicht über Tage. Startkapital CHF 300 bis 2'000.
- **Automatisierung:** Preise, Inserate und Bestellungen voll über die API. Sortieren und Versand Handarbeit.
- **Bauplan für A&T:** In `js/occasion.js` eine Funktion `legoTeileWert(setNummer)` über die BrickLink-API (Preis-Übersicht der letzten 6 Monate). Empfehlung „Kaufen bis höchstens Einzelteil-Wert ÷ 2,75“. Schlüssel speichert der Nutzer selbst, Abfragen laufen über das KI-Gehirn.

#### 9. Galaxus als zweiter Verkaufskanal

- **Was:** Wer ohnehin Ware verkauft (Druck auf Bestellung, Occasionen, eigene Produkte), kann sie zusätzlich auf dem Galaxus-Marktplatz anbieten. Galaxus ist eine Schweizer Firma mit grosser Reichweite.
- **Warum halal:** Ehrlicher Verkauf eigener Ware. Galaxus steht nach meiner Suche auf keiner der genannten Boykott-Listen.
- **Belege:** Keine Grundgebühr, Provision pro Verkauf etwa 5 bis 15 % je nach Kategorie ([Händlerbund](https://ohn.haendlerbund.de/themen/marktplaetze/140162-welcher-marktplatz-fuer-mein-business), [ETL](https://www.etl.de/aktuelles/galaxus-das-neue-amazon-alles-was-du-zum-verkauf-auf-der-schweizer-plattform-wissen-musst/)). Für Händler gibt es eine Schnittstelle für Produkte, Bestand, Preise und Bestellungen ([Zunapro](https://www.zunapro.com/switzerland/de/blog/verkaufen-digitec-galaxus-haendler-guide), noch nicht bei Galaxus selbst bestätigt). Für Schweizer Händler ist ein **Handelsregister-Eintrag** nötig, die Freigabe dauert einige Wochen. Privatpersonen dürfen auf Galaxus nur Artikel weiterverkaufen, die sie dort gekauft haben ([Galaxus-Hilfe](https://helpcenter.galaxus.ch/hc/en-us/articles/360010437119-How-can-I-resell-products-I-bought-from-Galaxus)).
- **Gewinn und Risiko:** Kein eigener Gewinn, aber mehr Käufer für bestehende Ware. Risiko klein.
- **Braucht vom Nutzer:** eine eingetragene Firma (z. B. Einzelfirma), Versand innert 24 Stunden mit Sendungsnummer.
- **Bauplan für A&T:** Erst sinnvoll, wenn Nummer 7 oder Print-on-Demand läuft. Dann in `js/druck.js` oder `js/occasion.js` eine Funktion `galaxusInserat(produkt)` über die Händler-Schnittstelle.

#### Nischen-Quellen zum Beobachten (Handarbeit)

- **Fundsachen der SBB:** Nicht abgeholte Fundsachen gehen an die Firma fundsachenverkauf.ch und werden öffentlich versteigert ([SBB](https://www.sbb.ch/de/hilfe-und-kontakt/fundbuero/fragen-antworten-fundservice.html)). Halal nur, wenn man einzelne, besichtigte Gegenstände ersteigert, keine verschlossenen „Überraschungs-Taschen“ (Gharar, zu grosse Ungewissheit).
- **USM-Haller-Möbel:** Gebrauchte Sideboards werden für 1'590 bis 2'100 Euro angeboten, Rollcontainer um 1'000 Euro ([eBay-Angebote](https://www.ebay.de/b/USM-Haller-Lowboards/bn_7000881831)). Quellen für den Einkauf: Büro-Räumungen, Konkursamt. Schwer, sperrig, viel Handarbeit. Belastbare Daten zu erzielten Preisen fand ich nicht.

#### Geprüft und verworfen (ausserhalb der Börse, diese Nacht)

| Möglichkeit | Warum nicht |
| --- | --- |
| Autos aus Deutschland einführen | Automobilsteuer und 8,1 % Einfuhr-Mehrwertsteuer auf den Kaufpreis, Prüfung beim Strassenverkehrsamt, viel Kapital. Belastbare Zahlen zu Preisunterschieden fand ich nicht, nur Einzelberichte ([Comparis](https://www.comparis.ch/carfinder/kauf-leasing/information/auto-import)). |
| E-Bikes gebraucht handeln | Starker Wertverlust, sehr grosses Angebot, Akku-Risiko nach 5 bis 6 Jahren, Betrug auf Plattformen ([TCS](https://www.tcs.ch/de/testberichte-ratgeber/ratgeber/velo-e-bike/occasions-e-bike.php)). |
| Retourenware und Restposten aus der Schweiz | Kein offener Schweizer Markt gefunden, Zustand oft ungewiss (Gharar). Händler verlangen eine Firma ([MonsterDealz](https://www.monsterdealz.de/magazin/restposten-kaufen)). |

### Für die nächste Nacht offen

- Netzwerk-Freigabe nötig für alexandria.unisg.ch (Rauschband ohne Hebel), bdsmovement.net (Boykott-Liste) und fuqua.duke.edu (Details zum Monatsende-Effekt).
- Klären, ob IBKR Kunden in der Schweiz den Handel an Bursa Malaysia und Tadawul erlaubt, und welche Gebühren dort gelten.
- Einen Schweizer Ankaufshändler mit festen Online-Preisen für Kameras und Objektive suchen.
- BrickLink-Gebühren für Verkäufer und Galaxus-Schnittstelle direkt bei den Anbietern prüfen.
- Neue Börsen-Themen: Effekte rund um Dividenden-Termine, Wochentags-Muster an den Golf-Börsen (Handel Sonntag bis Donnerstag), Strategien für die erste Handelsstunde in Asien.

---

## Nacht vom 2. Dezember 2026 (erste Suche)

Rund 95 Suchen in Studien (Journal of Finance, Journal of Financial Economics, SSRN, NBER), bei Quantpedia, Alpha Architect, CXO Advisory, QuantConnect, in Anbieter-Dokumentationen, Händlerforen (NamePros, Reddit) und Schweizer Quellen (ESTV, BAZG, KMU-Portal). Die Seiten bdsmovement.net, blick.ch, arxiv.org und anderson-review.ucla.edu waren in dieser Nacht nicht erreichbar. Was von dort stammt, beruht auf Suchergebnissen.

### Wichtigste Erkenntnis zuerst

Der Autopilot kauft heute Aktien, die **im Tagesverlauf schon gestiegen** sind und **nahe am Tageshoch** stehen (`kandidaten()` in `js/depot.js`). Neue Forschung zeigt: **Bei einzelnen Aktien drehen gerade diese Gewinner oft in der letzten halben Stunde nach unten.** Die Verlierer des Tages erholen sich dagegen ([Baltussen, Da & Soebhag 2025, „End-of-Day Reversal“](https://www3.nd.edu/~zda/EOD.pdf), 2. Platz beim [Quantpedia-Preis 2025](https://www.eur.nl/en/news/end-day-reversal-pattern-second-place-quantpedia-awards-2025)). Den Schwung im Tagesverlauf (Intraday-Momentum) gibt es vor allem beim **ganzen Markt**, nicht bei einzelnen Aktien ([Gao, Han, Li & Zhou 2018](https://econpapers.repec.org/RePEc:eee:jfinec:v:129:y:2018:i:2:p:394-414)). Kauf-Ausbrüche einzelner Aktien kurz nach Börsenbeginn bringen nach Kosten meist nichts ([unabhängiger Nachtest](https://www.mql5.com/en/blogs/post/776235), [QuantConnect-Forum](https://www.quantconnect.com/research/18444/opening-range-breakout-for-stocks-in-play/)).

Das heisst nicht, dass die heutige Regel sicher Geld verliert. Aber sie hat **keinen belegten Vorteil**. Das Trading-Labor (`js/labor.js`) misst das schon: Die Gruppe „Uhrzeit“ in `SETUP_GRUPPEN` zeigt, ob Käufe am späten Nachmittag schlechter laufen.

---

### 1. Kaufzeit korrigieren und „Tagesend-Umkehr“ testen

- **Was:**
  - Teil 1: Keine neuen Momentum-Käufe mehr in den letzten 60 Minuten. Heute gilt die Sperre nur für die letzten 30 Minuten.
  - Teil 2 (neue Strategie, zuerst nur im Übungs-Depot): In den letzten 30 Minuten liquide Halal-Aktien kaufen, die heute **deutlich schwächer** als der Markt waren, aber keine schlechte Nachricht haben. Am nächsten Tag zur Börseneröffnung oder spätestens am Abend wieder verkaufen.
- **Warum halal:** Normaler Kauf mit eigenem Geld, kein Leerverkauf, kein Hebel.
- **Belege:**
  - Gewinner fallen in der letzten halben Stunde, Verlierer steigen, am stärksten bei Verlierern ([Baltussen, Da & Soebhag 2025](https://www3.nd.edu/~zda/EOD.pdf)). Der Grund laut den Forschern: Privatanleger kaufen tagsüber, was in den Schlagzeilen ist. Profis bauen vor Börsenschluss Risiko ab.
  - Gewinne aus Schwung (Momentum) entstehen fast nur **über Nacht**, Umkehr-Gewinne **tagsüber** ([Lou, Polk & Skouras 2019](https://personal.lse.ac.uk/polk/research/TugOfWar.pdf)). Für A&T heisst das: gute Momentum-Positionen über Nacht halten statt am selben Tag verkaufen.
  - **Einschränkung:** Für eine reine Kauf-Variante nach Kosten gibt es noch keinen Test. Das Ergebnis der Studie gilt für US-Aktien mit Minuten-Daten.
- **Gewinn und Risiko:** Ehrlich unbekannt, bis das Labor 50 bis 100 Trades hat. Teil 1 kostet nichts und vermeidet wahrscheinlich schlechte Käufe. Das Risiko von Teil 2: Die Aktie fällt wegen einer Nachricht weiter. Deshalb braucht es den Nachrichten-Filter.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/depot.js`, Funktion `autoRunde`: Die Sperre `boerseMinutenBisSchluss() < 30` für Momentum-Käufe auf 60 erhöhen. Für Positionen aus der Umkehr-Strategie gilt sie nicht.
  - `js/depot.js`: Eine neue Funktion `umkehrKandidaten(n)` neben `kandidaten()` einbauen. Sie nutzt dieselben Daten aus `SCANNER.daten` und sucht `aenderung <= AUTO.markt - 2` und `lage <= 0.3`. Boykott-Sperre und `edelmetallDigital` bleiben. Nur Aktien mit genug Handel aufnehmen (z. B. Halal-Aktien aus dem S&P 500).
  - `js/labor.js`: Für jeden Kauf `o.setup.strategie = "umkehr"` oder `"momentum"` speichern und in `SETUP_GRUPPEN` eine neue Gruppe „Strategie“ anlegen. So zeigt die Statistik jede Strategie getrennt.
  - Nachrichten-Filter: Vor dem Kauf `nachrichtenText(symbol)` aus `js/labor.js` (KI-Gehirn `/abo/news`) abfragen. Die KI antwortet nur „Nachricht“ oder „keine Nachricht“. Bei harten Nachrichten (Zahlen, Prognose, Übernahme, Klage) wird nicht gekauft.
  - Schnittstelle: Yahoo über das KI-Gehirn wie bisher, keine neue nötig.

### 2. Kurzfrist-Umkehr: Verlierer der Woche kaufen

- **Was:** Einmal pro Woche die 5 bis 10 Halal-Aktien mit dem **schlechtesten Ergebnis der letzten 5 Tage im Vergleich zu ihrer Branche** auswählen (nur grosse, viel gehandelte Firmen, ohne Firmen mit Quartalszahlen oder grossen Nachrichten). Gleich gewichtet kaufen und 5 Handelstage halten.
- **Warum halal:** Kauf mit eigenem Geld, Verkauf nach 5 Tagen, keine Zinsen.
- **Belege:**
  - Die Umkehr bezogen auf den Branchen- und Marktanteil („Residual Reversal“, also Umkehr des Teils, der nicht vom Markt kommt) bleibt **auch nach Kosten und auch bei grossen Firmen nach 1990** bestehen ([Blitz, Huij, Lansdorp & Verbeek 2013](https://ideas.repec.org/a/eee/finmar/v16y2013i3p477-504.html), [Robeco](https://www.robeco.com/en-uk/insights/2011/11/short-term-residual-reversal)).
  - Wenn man Bewegungen nach Nachrichten weglässt, funktioniert die Strategie wieder besser ([Robeco 2023](https://www.robeco.com/en-us/insights/2023/10/reversing-the-trend-of-short-term-reversal)).
  - Sie verdient am meisten, wenn die Börse nervös ist, also bei hohem VIX (Angst-Index) ([Nagel 2012](https://www.nber.org/papers/w17653)).
  - Quantpedia nennt rund 16 % pro Jahr, aber **vor Kosten** und mit Leerverkauf ([Quantpedia](https://quantpedia.com/strategies/short-term-reversal-in-stocks)).
- **Gewinn und Risiko:** Etwa die Hälfte dieses Gewinns stammt aus der Leerverkaufs-Seite, die für A&T verboten ist. Realistisch sind vielleicht **3 bis 6 % pro Jahr mehr als der Markt** auf dem eingesetzten Geld, bei vielen Trades. Das Risiko: In Crash-Wochen fallen Verlierer weiter. Deshalb sollen Stop-Loss und Tageslimit gelten.
- **Bonus:** Diese Strategie verdient oft dann, wenn Momentum verliert. Zusammen schwankt das Depot weniger.
- **Automatisierung:** voll, Tagesdaten reichen.
- **Bauplan für A&T:**
  - `js/labor.js`: `trendDaten(symbol)` liefert schon `tage5`. Eine neue Funktion `wochenVerlierer()` rechnet für jede Aktie mit Kurs `tage5` minus den Branchenschnitt aus `branchenRadar()` (`js/welt.js`) und sortiert.
  - `js/autopilot.js`: In `pilotPruefung("morgen")` am Montag die Liste an die KI geben. Die KI prüft Nachrichten und streicht Aktien mit Zahlen in den nächsten 5 Tagen.
  - `js/depot.js`: Ein eigener Risikotopf (z. B. höchstens 20 % des Depots), gespeichert als `autoEinstellungen().toepfe.umkehr`. Eine Haltedauer-Regel in `regelnPruefen` verkauft am 5. Handelstag.
  - Schnittstelle: KI-Gehirn `/abo/verlauf` (schon vorhanden).

### 3. Ausbruch aus dem „Rauschband“ bei Halal-ETFs

- **Was:** Die App berechnet für SPUS oder HLAL ein „Rauschband“ (Noise Area, normaler Schwankungsbereich). Es ergibt sich aus der durchschnittlichen Bewegung zur gleichen Uhrzeit in den letzten 14 Tagen. Steigt der Kurs über das Band, kauft A&T. Verkauft wird, wenn der Kurs unter den Tages-Durchschnittspreis (VWAP, mit Menge gewichteter Durchschnittspreis) oder die Bandgrenze fällt, spätestens bei Börsenschluss. Nur die Kauf-Seite.
- **Warum halal:** Halal-ETF, eigenes Geld, kein Hebel, keine Futures.
- **Belege:**
  - Studie des Swiss Finance Institute für den SPY-ETF von 2007 bis 2024: 19,6 % pro Jahr nach Kosten, Sharpe 1,33 (Sharpe = Gewinn im Verhältnis zur Schwankung) ([Zarattini, Aziz & Barbon, SFI 24-97](https://www.sfi.ch/de/publications/n-24-97-beat-the-market-an-effective-intraday-momentum-strategy-for-s-p500-etf-spy), [CXO](https://www.cxoadvisory.com/?p=45565)).
  - Den Grundeffekt gibt es in über 60 Märkten seit 1974 ([Baltussen et al. 2021](https://econpapers.repec.org/RePEc:eee:jfinec:v:142:y:2021:i:1:p:377-403)).
  - **Wichtige Einschränkung:** Die 19,6 % gelten für die Version mit **Hebel** (nach unserer Erinnerung bis etwa 4-fach; das muss im [PDF](https://alexandria.unisg.ch/server/api/core/bitstreams/a99aba00-f967-49b3-aceb-f544dc386e0b/content) noch geprüft werden). Ohne Hebel ist der Gewinn deutlich kleiner. Ausserdem haben SPUS und HLAL grössere Spannen zwischen Kauf- und Verkaufspreis als SPY.
- **Gewinn und Risiko:** Ohne Hebel und nur mit der Kauf-Seite vielleicht ein kleiner Mehrertrag. An vielen Tagen wird gar nicht gehandelt, und das Geld liegt bar. Fehlausbrüche kosten jedes Mal etwas.
- **Automatisierung:** voll. Yahoo liefert 1-Minuten-Kurse nur für etwa 7 bis 30 Tage zurück ([yfinance](https://github.com/ranaroussi/yfinance/issues/2451)). Das reicht für den Live-Betrieb, aber nicht für einen langen Rückblick.
- **Bauplan für A&T:**
  - KI-Gehirn: neue Route `/abo/minuten?symbol=SPUS&tage=15` mit 5-Minuten-Kursen von Yahoo (`interval=5m&range=15d`).
  - `js/labor.js`: Eine neue Funktion `rauschband(symbol)` berechnet Band und VWAP.
  - `js/depot.js`, `autoRunde`: Eine neue, feste Regel im Programm, ohne KI-Entscheid: Ausbruch → Kauf mit `RISIKO_PRO_TRADE`. Unter VWAP → Verkauf. 10 Minuten vor Börsenschluss → alles aus diesem Topf verkaufen. Die Kern-ETFs aus `kernPositionen` bleiben unberührt, darum einen eigenen Topf `toepfe.ausbruch` führen.

### 4. Quartalszahlen: Ankündigungsprämie und Drift nach der Überraschung

- **Was:**
  - (a) 5 bis 10 Tage **vor** der Bekanntgabe der Quartalszahlen kaufen und kurz danach verkaufen. Aktien steigen rund um diesen Termin im Schnitt.
  - (b) Nach einer **positiven Überraschung** (Gewinn pro Aktie über der Schätzung), einem Plus am ersten Tag und einem Schluss nahe am Tageshoch 5 bis 20 Tage halten. Das nennt man PEAD (Post-Earnings-Announcement Drift, Weiterlaufen nach den Zahlen).
- **Warum halal:** Normale Aktienkäufe mit Halal-Liste.
- **Belege:**
  - Ankündigungsprämie: etwa 7 bis 18 % pro Jahr in den Portfolios der Studie ([Frazzini & Lamont, NBER](https://www.nber.org/papers/w13090)).
  - PEAD ist **umstritten**: Bei grossen Firmen gibt es seit etwa 2006 keine Drift mehr ([Martineau 2022](https://ideas.repec.org/a/now/jnlcfr/104.00000122.html)). Neuere Arbeiten finden sie noch, aber kleiner ([Wharton 2026](https://accounting.wharton.upenn.edu/wp-content/uploads/2026/04/Presidential_PEAD-Mar-2026.pdf)).
  - In den liquidesten Aktien sind es nur 0,04 % pro Monat, in illiquiden 2,43 %, aber dort fressen die Kosten 70 bis 100 % ([Chordia et al. 2009](https://rpc.cfainstitute.org/research/financial-analysts-journal/2009/liquidity-and-the-post-earnings-announcement-drift)).
- **Gewinn und Risiko:** Vielleicht 0 bis 4 % pro Jahr Mehrertrag auf dem eingesetzten Geld. Am besten als **Filter**: Kauf-Kandidaten mit frischer guter Überraschung bevorzugen, Käufe kurz vor unsicheren Zahlen in schwachen Aktien vermeiden. Das Risiko: Zahlen können einen Kurssprung nach unten bringen (Lücke unter dem Stop-Loss).
- **Automatisierung:** voll. Yahoo liefert Termine, Schätzung, Ergebnis und Überraschung (`earnings_dates`), dazu Analysten-Hoch- und -Herabstufungen (`upgrades_downgrades`) ([yfinance-Doku](https://ranaroussi.github.io/yfinance/reference/api/yfinance.Ticker.html)). Hochstufungen bringen nach alten Studien etwa 0,5 bis 0,9 % im Folgemonat ([Mikhail et al.](https://deepblue.lib.umich.edu/bitstream/handle/2027.42/79054/j.1755-053X.2010.01083.x.pdf)). Das taugt nur als Bestätigung.
- **Bauplan für A&T:**
  - KI-Gehirn: neue Route `/abo/termine?symbol=…`. Sie liest Yahoo `quoteSummary` mit den Modulen `calendarEvents`, `earningsHistory` und `upgradeDowngradeHistory` und gibt das nächste Datum, die letzte Überraschung in % und die letzten Hochstufungen zurück.
  - `js/labor.js`: Eine neue Funktion `termineText(symbol)`. Der Text geht wie `trendText` an die KI.
  - `js/depot.js`, `kandidaten()`: `punkte` erhöhen, wenn die Überraschung in den letzten 10 Tagen über +5 % lag. Aktien mit Zahlen in den nächsten 2 Tagen nur mit halber Grösse kaufen (`anzahlNachRisiko`).
  - `js/autopilot.js`: In der Morgenprüfung eine Liste „Zahlen diese Woche“ auf die Merkliste setzen.

### 5. Markt-Ampel: 200-Tage-Linie, Monatswechsel, 52-Wochen-Hoch

- **Was:** Drei einfache Filter, die bestimmen, wie mutig der Autopilot handelt:
  - **200-Tage-Linie:** Liegt SPUS unter seinem Durchschnitt der letzten 200 Tage, halbiert A&T das Risiko pro Trade und pausiert Momentum-Käufe. Die Umkehr-Strategie (Nummer 2) bekommt dann **mehr** Geld.
  - **Monatswechsel:** Vom letzten Handelstag des Monats bis zum 3. Handelstag des neuen Monats steigen Aktien im Schnitt besser, in 31 von 35 Ländern ([McConnell & Xu 2008](https://rpc.cfainstitute.org/research/financial-analysts-journal/2008/equity-returns-at-the-turn-of-the-month)). Der Effekt ist noch vorhanden, aber vor allem bei kleineren Aktien ([Choi, Hong & Lou](https://aeaweb.org/conference/2022/preliminary/paper/iQikdBKZ)). In diesem Fenster wenig Bargeld halten.
  - **52-Wochen-Hoch:** Aktien nahe ihrem Jahreshoch laufen besser weiter als andere ([George & Hwang 2004](https://www.bauer.uh.edu/tgeorge/papers/gh5-paper.pdf)). Nach Crashs funktioniert das nicht ([Barroso & Wang](https://acfr.aut.ac.nz/__data/assets/pdf_file/0005/576995/Haoxu-Wang-paper_NZFM.pdf)).
- **Warum halal:** Nur Filter. Wer aussteigt, hält Bargeld ohne Zins.
- **Belege zur 200-Tage-Linie:** Sie senkt grosse Verluste, bringt aber auf lange Sicht **nicht mehr** Gewinn als einfaches Halten, und es gibt viele Fehlsignale ([CFA Institute 2022](https://blogs.cfainstitute.org/investor/2022/02/08/technical-analysis-revisited-moving-averages-above-average-returns), [StockCharts](https://my.stockcharts.com/articles/arthurhill/2019/02/just-how-effective-is-the-200-day-moving-average.html)). Das Ausrichten nach Schwankung wirkt in Tests ausserhalb der Stichprobe meist nicht ([Cederburg et al. 2020, via Alpha Architect](https://alphaarchitect.com/does-portfolio-timing-based-on-volatility-signals-outperform-buy-and-hold/)).
- **Gewinn und Risiko:** Mehr Gewinn ist nicht garantiert. Der Hauptnutzen: Die Testphase in `testAuswertung` scheitert seltener an der Regel „weniger als 8 % Rückgang“.
- **Automatisierung:** voll.
- **Bauplan für A&T:**
  - `js/labor.js`: `trendDaten` um `ueber200` erweitern. Dafür muss `/abo/verlauf` mindestens 1 Jahr liefern (`range=1y`), sonst `range` anpassen.
  - Eine neue Funktion `marktAmpel()` gibt `"gruen"`, `"gelb"` oder `"rot"` zurück. Sie berücksichtigt SPUS über oder unter der 200-Tage-Linie, `marktBreite()` und den Monatswechsel.
  - `js/depot.js`: `anzahlNachRisiko` mal 0,5 bei Rot. `kandidaten()` bekommt Zusatzpunkte, wenn der Kurs mindestens 95 % des 52-Wochen-Hochs erreicht (Yahoo-Feld `fiftyTwoWeekHigh`, in `kursUeberKiGehirn` mitliefern).
  - `js/labor.js`: Eine neue `SETUP_GRUPPEN`-Gruppe „Ampel“, damit das Labor misst, ob die Ampel hilft.

### Geprüft und für die Börse verworfen (diese Nacht)

- **Über-Nacht-Effekt** (am Abend kaufen, am Morgen verkaufen): Nach Kosten verschwindet er ([Alpha Architect](https://alphaarchitect.com/trading-costs-wipe-out-the-overnight-return-anomaly/), [Elm Wealth 2025](https://elmwealth.com/night-shift/)). Die Drift zur Eröffnung in Europa war von 2021 bis 2025 flach ([New York Fed 2026](https://libertystreeteconomics.newyorkfed.org/2026/07/the-disappearing-overnight-drift/)).
- **Kurslücken** (Gap, Sprung zwischen Schluss- und Eröffnungskurs): Beim SPY folgt auf eine Lücke weder ein Weiterlaufen noch ein Schliessen der Lücke (Korrelation etwa 0,01) ([CXO](https://www.cxoadvisory.com/?p=46627)).
- **Aufnahme in einen Index:** Der Effekt ist von 7,6 % auf 0,8 % geschrumpft ([Greenwood & Sammon 2025](https://ideas.repec.org/a/bla/jfinan/v80y2025i2p657-698.html)).
- **Ramadan-Effekt:** Eine Studie fand 38 % pro Jahr im Ramadan ([Bialkowski et al. 2012](https://ideas.repec.org/a/eee/jbfina/v36y2012i3p835-845.html)), aber spätere Arbeiten fanden ihn nicht stabil ([2016](https://doaj.org/article/d4dd34bb29d84243b1046bf5bf4e0d37)). Er eignet sich als Thema für die App, aber nicht als Strategie.
- **Doppel-Momentum mit ETFs** (Dual Momentum nach Antonacci): Seit 2009 deutlich schlechter als der S&P 500 ([A Wealth of Common Sense](https://awealthofcommonsense.com/?p=9726)). Der sichere Hafen der Originalstrategie sind Anleihen mit Zins, also nicht halal. Mit SPSK (Sukuk-ETF) oder Bargeld höchstens als ruhiges Kern-Angebot geeignet. Achtung: Eine Börsenlinie des ISWD wird am 15.12.2026 abgemeldet ([BlackRock](https://blackrock.com/ch/individual/en/products/251394/ishares-msci-world-islamic-ucits-etf)). Bitte prüfen, ob A&T diese Linie nutzt.
- **KI liest Nachrichten und sagt Kurse voraus:** Starke Ergebnisse gab es nur im Rückblick ([Lopez-Lira & Tang](https://arxiv.org/abs/2304.07619)). Der Vorteil liegt bei kleinen Firmen und **schlechten** Nachrichten, die A&T ohne Leerverkauf nicht nutzen kann. Ein Teil des Erfolgs kommt daher, dass die KI die Zukunft schon „auswendig kennt“ ([Gao, Jiang & Yan 2026](https://arxiv.org/pdf/2512.23847v1)). In Live-Tests schlagen die meisten KI-Händler das einfache Halten nicht ([StockBench](https://arxiv.org/html/2510.02209v1), [AI-Trader](https://www.arxiv.org/pdf/2512.10971)). **Folgerung:** Die KI in A&T eignet sich am besten als **Prüfer und Bremse** („Gibt es eine harte Nachricht?“, „Ist der Anstieg Lärm oder echt?“), nicht als Kurs-Orakel.
- **Grid-Bot** (Gitter-Bot wie bei Pionex: viele Kauf- und Verkaufsaufträge in festen Abständen): Nur mit Kauf möglich, auf einem Halal-ETF in Seitwärtsphasen. Pionex sagt selbst, dass er im steigenden Markt schlechter ist als einfaches Halten ([Pionex-Hilfe](https://intercom.help/pionex/en/articles/14616349-grid-trading-bot)). Für Aktien gibt es keine Studie, die ihn belegt. Vorerst nicht bauen.

### Was die Konkurrenz hat und A&T noch fehlt (geordnet nach Nutzen für den Gewinn)

1. **Rückblick-Test mit Kosten** (Backtester, Prüfung einer Regel an alten Kursen mit Gebühren und Spannen), wie bei [QuantConnect](https://www.quantconnect.com/docs/v2/lean-engine.md) und [Composer](https://help.composer.trade/article/216-creating-and-editing-algorithmic-trading-strategies-with-composer). **Wichtig:** 21 Tage mit wenigen Trades pro Tag sind statistisch zu kurz, um Können von Glück zu unterscheiden. Vorschlag: neue Datei `js/rueckblick.js` mit Tageskursen aus `/abo/verlauf`. Damit lassen sich die Strategien 2, 4 und 5 über 2 Jahre testen.
2. **Mehrere Strategie-Töpfe** mit eigenem Risiko (Momentum, Umkehr, ETF-Ausbruch, Kern-ETFs). Momentum und Umkehr verlaufen gegenläufig, darum schwankt das Depot zusammen weniger.
3. **Termin-Kalender** für Quartalszahlen und Analysten, als Signal und als Bremse (siehe Nummer 4).
4. **Warnung bei Änderung des Halal-Status** einer gehaltenen Aktie, wie bei [Islamicly](https://apps.apple.com/us/app/-/id1484332448) und [Musaffa](https://www.musaffa.com/halal-investing-platform). Dazu ein Rechner für die Reinigung (Purification, Spende des unreinen Gewinnanteils).
5. **Sparplan** (DCA, Dollar-Cost-Averaging, regelmässiger Kauf mit festem Betrag) in Halal-ETFs, wie bei [Trade Republic](https://www.finanztip.de/wertpapierdepot/trade-republic/) und [Wahed](https://www.halalwallet.us/providers/wahed-invest).
6. **Echter Broker-Anschluss:** [Alpaca](https://alpaca.markets/learn/live-trading-account-non-us) bietet Übungshandel für alle, echte Konten für Personen ausserhalb der USA nur auf Einladung. Ob das für die Schweiz gilt, ist **nicht bestätigt**. Interactive Brokers (IBKR) bleibt der naheliegende Weg. Das braucht ein Konto des Nutzers.

---

### Ausserhalb der Börse

#### Grundsätzliches (gilt für alles unten)

- **Vollautomatisches Kaufen ist auf den grossen Plattformen meist verboten.** eBay verbietet seit 2026 ausdrücklich Kauf-Bots und KI-Agenten, die ohne menschliche Prüfung bestellen ([The Register](https://www.theregister.com/2026/01/22/ebay_updates_legalese_to_ban/), [eBay-Nutzungsvertrag](https://www.ebay.com/help/policies/member-behaviour-policies/user-agreement?id=5414)). StockX, Vinted und Etsy verbieten Bots oder Scraper (automatisches Auslesen von Webseiten) ohne Erlaubnis. Erlaubt ist meistens: **eigene Inserate, Preise und Bestellungen über die offizielle Schnittstelle (API) verwalten.**
  - **Bauregel für A&T:** Die KI sucht, bewertet, schreibt ehrliche Inserate und passt Preise an. **Kaufen und Versenden bestätigt immer der Mensch.** Das passt auch zur Halal-Regel: zuerst besitzen, dann verkaufen.
- **Boykott:** Amazon ist auf der BDS-Liste der Druckziele, HP und Carrefour sind vorrangige Boykott-Ziele, Siemens und AXA werden ebenfalls genannt ([Ethical Consumer](https://www.ethicalconsumer.org/boycotts/boycottslist.aspx), [USCPR](https://uscpr.org/activist-resource/boycott-divestment-and-sanctions/)). Damit fallen Amazon FBA, Amazon-Arbitrage und Keepa (beruht auf Amazon-Daten) weg. Produkte dieser Marken gehören auf die Sperrliste. Die offizielle BDS-Seite war nicht erreichbar und muss noch geprüft werden.
- **Schweizer Regeln:**
  - Mehrwertsteuer-Pflicht ab CHF 100'000 Umsatz.
  - AHV-frei ist ein Nebenerwerb nur bis CHF 2'300 Reingewinn pro Jahr, und nur auf Antrag ([BSV](https://faq.bsv.admin.ch/de/alters-und-hinterlassenenversicherung-ahv/ahv-beitragspflicht/muss-ich-auch-auf-geringfuegigen)).
  - Industriezölle gibt es seit 2024 nicht mehr. Die Einfuhr-Mehrwertsteuer von 8,1 % bleibt ([BAZG](https://www.bazg.admin.ch/de/aufhebung-industriezolle-januar-2024)).
  - Ware zum Weiterverkauf ist immer eine **gewerbliche Einfuhr** und muss angemeldet werden. Die Freigrenze von CHF 150 gilt dafür nicht ([BAZG](https://www.bazg.admin.ch/en/value-added-tax-vat-chf-150-tax-free-limit)). Die deutsche Mehrwertsteuer-Rückerstattung mit dem Ausfuhrkassenzettel gilt nur für private Reisen.
  - Gewährleistung (Garantie nach Gesetz): 2 Jahre. Bei Gebrauchtware kann sie auf 1 Jahr gekürzt oder klar ausgeschlossen werden, aber nie bei verschwiegenen Mängeln ([KMU-Portal](https://www.kmu.admin.ch/kmu/de/home/aktuell/gesetzesaenderungen/neues-gewaehrleistungsrecht-1-1-2013.html)).
- **Halal beim Verkauf von Ware, die man noch nicht hat:**
  - Klassisches Dropshipping gilt bei vielen Gelehrten als unzulässig ([IslamQA](https://islamqa.info/en/answers/334744)).
  - Erlaubte Formen: **Wakala** (offen als Vermittler gegen Gebühr auftreten), **Salam** (Vorauszahlung, die wirklich beim Verkäufer ankommt, und genaue Beschreibung) oder **zuerst kaufen** (Murabaha-Art).
  - Druck auf Bestellung passt am ehesten als Auftragsfertigung (Istisna'). Das ist eine Einschätzung, bitte von einem Gelehrten bestätigen lassen.

#### 6. Kleine Online-Firma kaufen

- **Was:** Eine bestehende kleine Website, einen Newsletter oder eine kleine Software (SaaS, Software als Abo) mit nachweisbarem Gewinn kaufen und weiterführen.
- **Warum halal:** Kauf eines echten Geschäfts. Nur Firmen ohne verbotene Inhalte und ohne Werbung für Casino oder Alkohol. Eine Ratenzahlung an den Verkäufer nur ohne Zins, zum Beispiel als gewinnabhängige Nachzahlung (Earn-out).
- **Belege:**
  - Flippa: kleine Software für im Schnitt das 2,47-Fache des Jahresgewinns, im ersten Halbjahr 2026 ([Flippa](https://flippa.com/lps/insights-report-h12026?buy_sell=blog)). Geschäfte zwischen 10'000 und 100'000 Dollar im Median für das 1,68-Fache ([Flippa](https://flippa.com/blog/digital-business-valuation-multiples/)).
  - Empire Flippers: Inhalts-Websites für etwa das 24-Fache des **Monats**gewinns, also rund 2 Jahresgewinne ([Empire Flippers](https://empireflippers.com/you-can-sell-your-business-for-life-changing-money-in-2025-heres-the-secret/)).
- **Gewinn und Risiko:** Rechnerisch bringt der Kaufpreis 25 bis 60 % pro Jahr ein, **wenn** der Gewinn bleibt. Das grösste Risiko: Besucher von Google brechen ein, zum Beispiel durch KI-Suchantworten. Ausserdem gibt es Betrug mit geschönten Zahlen.
- **Automatisierung:** Nach dem Kauf oft hoch. Die Prüfung vor dem Kauf ist Handarbeit.
- **Braucht vom Nutzer:** Kapital ab etwa CHF 5'000, eigene Prüfung (Zugang zu Analytics und Zahlungsdaten), Vertrag.
- **Bauplan für A&T:** Neue Rolle „Firmen-Prüfer“ in `js/rat.js` oder `js/wissen.js`. Sie bewertet ein Inserat (Gewinn-Vielfaches, Herkunft der Besucher, Halal-Prüfung der Einnahmen, Boykott-Check der Werbepartner) und erstellt eine Liste von Fragen an den Verkäufer. Keine automatische Kauf-Schnittstelle, Kaufen bleibt Handarbeit.

#### 7. Print-on-Demand mit Gelato (Druck in der Schweiz)

- **Was:** Eigene Designs (Poster, Tassen, Kleider) werden auf Etsy oder im eigenen Shop verkauft. Erst nach der Bestellung druckt und verschickt Gelato.
- **Warum halal:** Auftragsfertigung (Istisna'). Im Inserat offen schreiben: „Wird für dich von unserem Druckpartner hergestellt.“ Keine Motive mit Alkohol, Schweinefleisch oder Glücksspiel, keine „Überraschungsboxen“.
- **Belege:**
  - Gelato druckt in der Schweiz, also ohne Zoll für Schweizer Kunden ([Gelato](https://www.gelato.com/print-on-demand/switzerland)). Offene Schnittstelle ([Gelato API](https://developers.gelato.com/docs/get-started)).
  - Etsy verlangt eigene Designs ([Etsy](https://help.etsy.com/hc/articles/360024112614)).
  - Realistische Marge nach Werbung und Rücksendungen: 25 bis 40 % ([Craftybase](https://craftybase.com/blog/print-on-demand-etsy-cogs)). Etsy leidet unter vielen KI-Bildern und sinkenden Verkäufen ([Digital Trends](https://www.digitaltrends.com/computing/etsy-sellers-are-quitting-as-ai-slop-floods-the-handmade-marketplace/)).
- **Gewinn und Risiko:** CHF 3 bis 15 pro verkauftem Stück. Startkapital unter CHF 500. Die ersten Verkäufe kommen nach 2 bis 8 Wochen, wenn überhaupt. Das Risiko ist klein (kein Lager), aber viele Designs verkaufen nie etwas.
- **Automatisierung:** Fast voll. Etsy- oder Shopify-Bestellung → Gelato-API → Versand mit Sendungsnummer zurück. Die Designs entstehen in Handarbeit.
- **Bauplan für A&T:** Neue Datei `js/druck.js`. Funktionen: `gelatoProdukte()` (Katalog und Preise), `margeRechnen(produkt, verkaufspreis)` (Gebühren von Etsy und Gelato, Mehrwertsteuer), `inseratEntwurf(design)` (die KI schreibt einen ehrlichen Text mit Hinweis auf Druck auf Bestellung). Die Gelato- und Etsy-Schlüssel (persönliche App) speichert der Nutzer selbst, wie den Finnhub-Schlüssel in `js/depot.js`. Bestellungen leitet das KI-Gehirn auf dem PC weiter, nicht der Browser, damit die Schlüssel geschützt bleiben.

#### 8. Gebrauchte Handys in der Region Basel

- **Was:** Gebrauchte iPhones und andere Handys von Privatpersonen auf Ricardo oder Tutti unter dem Preis kaufen, den Ankaufsdienste (z. B. Revendo) oder Käufer auf Ricardo zahlen. Nach Prüfung und Löschung der Daten weiterverkaufen.
- **Warum halal:** Zuerst kaufen und besitzen, dann ehrlich mit Zustandsbeschreibung verkaufen.
- **Belege:**
  - Für dasselbe Handy lagen die Ankaufspreise verschiedener Dienste bis zu 60 % auseinander ([PC-Welt-Test](https://www.pcwelt.de/article/1202922/ankaufsboersen-im-test-wir-haben-die-preise-verglichen.html)).
  - Selbst grosse Aufbereiter wie Swappie haben nur etwa 20 % Bruttomarge ([Sacra](https://sacra.com/research/swappie-at-213m-revenue)).
  - Ricardo-Gebühren: 10 % (höchstens CHF 290), seit April 2026 mit Rabatten bis 30 % ([Swiss Marketplace Group](https://swissmarketplace.group/media-release/ricardo-strengthens-secondhand-trading-with-new-fee-discounts/)).
- **Gewinn und Risiko:** Etwa CHF 20 bis 80 pro Handy (10 bis 20 %). Das Risiko: versteckte Mängel, gestohlene oder gesperrte Geräte (iCloud-Sperre). Wer als Händler verkauft, muss mindestens 1 Jahr Gewährleistung geben oder sie klar ausschliessen.
- **Automatisierung:** Suchaufträge auf Ricardo und Tutti mit E-Mail-Alarm sind erlaubt, Scraper nicht. Die Ricardo-Schnittstelle gibt es nur für Partner ([Ricardo-Hilfe](https://help.ricardo.ch/hc/fr/articles/115002974805-Authentication)). Prüfen, Abholen und Versenden sind Handarbeit.
- **Bauplan für A&T:** Neue Datei `js/occasion.js` mit `ankaufRechner(modell, speicher, zustand)`. Der Nutzer trägt den Ankaufspreis selbst ein oder fügt ihn ein. Die KI rechnet Gebühren, Versand und Gewinn aus und gibt eine Empfehlung: „Kaufen bis höchstens CHF X“. Dazu eine Prüfliste (iCloud-Sperre, Akku, IMEI). Kein Auslesen von Ricardo.

#### 9. Eigene digitale Produkte

- **Was:** Selbst erstellte Vorlagen (z. B. Excel-Budget halal, Zakat-Rechner, Lernblätter), Fotos und Schriften verkaufen. Die Auslieferung läuft voll automatisch.
- **Warum halal:** Eigenes Werk, kein Lager, keine Täuschung.
- **Belege:** Typische Preise liegen bei 5 bis 10 Dollar. Der Markt ist mit KI-Inseraten übersättigt, Pakete (Bundles) laufen besser ([Deadline Funnel](https://www.deadlinefunnel.com/blog/etsy-digital-products)). Fremde Produkte mit Weiterverkaufsrecht (PLR, Private Label Rights) verletzen die Etsy-Regeln, wenn man sie nicht stark überarbeitet ([Etsy](https://help.etsy.com/hc/articles/360024112614)).
- **Gewinn und Risiko:** Startkapital fast null. Der Gewinn ist sehr unsicher, oft klein. Eine Nische mit Vorteil: Halal-Finanzvorlagen auf Deutsch, passend zum Wissen in A&T.
- **Automatisierung:** Verkauf voll, Erstellen Handarbeit mit KI-Hilfe.
- **Bauplan für A&T:** In `js/export.js` gibt es schon Exporte. Ein Modus „Vorlage erstellen“ könnte daraus verkaufsfertige Dateien machen. Der Verkauf läuft über den eigenen Etsy-Shop (persönliche Etsy-App).

#### 10. Schallplatten (Discogs) und ausgelaufene LEGO-Sets

- **Was:** Schallplatten-Pakete (Flohmarkt, Ricardo) oder ausgelaufene LEGO-Sets günstig kaufen und einzeln teurer verkaufen.
- **Warum halal:** Zuerst kaufen und besitzen, ehrliche Beschreibung.
- **Belege:**
  - Discogs hat eine offizielle Schnittstelle für das eigene Lager und eigene Inserate ([Discogs](https://support.discogs.com/hc/en-us/articles/360009334593)).
  - LEGO-Sets brachten von 1987 bis 2015 etwa 11 % pro Jahr (8 % nach Teuerung), aber erst nach 3 oder mehr Jahren Haltedauer und mit Lagerkosten ([Dobrynskaya & Kishilova](https://wp.hse.ru/data/2020/09/16/1583081489/80FE2020.pdf)).
- **Gewinn und Risiko:** Bei LEGO langsam, also kein schnelles Geld. Bei Schallplatten hängt alles vom Einkauf ab. Das Risiko: Ware bleibt liegen.
- **Automatisierung:** Preise und Inserate voll über die API. Einkauf und Versand Handarbeit.
- **Bauplan für A&T:** In `js/occasion.js` eine Funktion `discogsPreis(release_id)` über die Discogs-API mit persönlichem Schlüssel einbauen (etwa 60 Abfragen pro Minute). Die KI schlägt einen Verkaufspreis vor, der Mensch bestätigt.

#### Geprüft und verworfen (ausserhalb der Börse)

| Möglichkeit | Warum nicht |
| --- | --- |
| Tickets mit Aufpreis | Veranstalter dürfen weiterverkaufte Tickets sperren ([Beobachter](https://www.beobachter.ch/magazin/gesellschaft/weiterverkaufte-tickets-sind-eventuell-ungultig-790610)). Der offizielle Weiterverkauf über fanSALE geht nur zum Originalpreis ([Pollstar](https://news.pollstar.com/2019/04/24/cts-eventim-launches-face-value-resale-platform-fansale-in-switzerland/)). Also kein Gewinn auf erlaubtem Weg. |
| Geschenkkarten mit Rabatt | Viele Gelehrte sehen das Guthaben als Forderung, ein Rabatt wäre dann Riba ([IslamQA.org](https://islamqa.org/hanafi/darulfiqh/156618/is-it-permissible-to-buy-pre-loaded-gift-cards-with-discount-on-ebay/)). Ausserdem verbieten es viele Herausgeber, und es gibt viel Betrug. |
| Booster-Packungen bei Sammelkarten | Zufälliger Inhalt funktioniert wie eine Lootbox (Glücksspiel-Element). Wenn überhaupt, nur Einzelkarten handeln. Die Cardmarket-Schnittstelle gibt es nur für Profi-Verkäufer ([Cardmarket](https://help.cardmarket.com/en/cardmarket-api)). |
| Restposten-Paletten | Ohne Inhaltsliste zu viel Gharar (Ungewissheit). Händler berichten, dass sie mehr Auktionen verlieren als gewinnen ([B-Stock](https://bstock.com/blog/how-to-buy-liquidation-pallets)). Dazu kommen Fracht, Einfuhrsteuer und Entsorgung. |
| Domains | Pro Jahr verkauft sich nur etwa 1 % des Bestands, die Verlängerungsgebühren fressen den Gewinn ([Namecheap](https://www.namecheap.com/blog/domain-name-sell-through-rate/), [NamePros](https://www.namepros.com/threads/sell-through-rates.1193687/)). Vielleicht später als Langfrist-Nische. |
| Turnschuhe | 59,5 % von 3'538 Modellen wurden zuletzt unter dem Ladenpreis verkauft ([Resell Calendar](https://resellcalendar.com/news/reselling-101/sneaker-resell-2025-market-changes/)). |
| Uhren | Die Preise für gebrauchte Rolex fallen ([WatchCharts](https://watchcharts.com/articles/p/8720)). Viel Kapital, Risiko von Fälschungen. |
| Gold und Silber handeln | Die Spanne zwischen Kauf- und Verkaufspreis frisst jede „Arbitrage“. Silber kostet 8,1 % Mehrwertsteuer. Physisches Gold bleibt ein Wertspeicher, kein Handelsgeschäft ([AAOIFI-Standard 57](https://www.gold.org/gold-standards/shariah-gold)). |
| Amazon-Arbitrage, gebrauchte Bücher über Amazon FBA | Amazon steht auf der BDS-Liste der Druckziele. Kauf-Bots sind verboten. |
| Vinted-Bots | Bots sind verboten, Vinted ist in der Schweiz nicht bestätigt ([Vinted](https://www.vinted.com/old-terms-and-conditions)). |
| Einkauf in Deutschland, Verkauf in der Schweiz | Möglich, aber nur als angemeldetes Gewerbe mit Einfuhr-Mehrwertsteuer. Die Preisdifferenz bei Elektronik ist kleiner, als man denkt ([cash.ch](https://www.cash.ch/news/top-news/schweizer-preisniveau-auch-2024-weit-uber-dem-eu-durchschnitt-892317)). Vorerst nicht empfohlen. |

**Nischen-Quelle zum Beobachten:** Das Betreibungs- und Konkursamt Basel-Stadt versteigert online („eGant“) Autos, Uhren, Elektronik und Möbel, ohne Garantie ([bs.ch](https://www.bs.ch/gerichte-judikative/betreibungs-und-konkursamt/versteigerung-und-verkauf)). Ausserdem verkauft die Armee Material über armyliqshop.ch ([admin.ch](https://ar.admin.ch/en/liquidation-equipment)). Beides ist erlaubter Einkauf, aber Handarbeit. A&T könnte nur dann neue Angebote melden, wenn die Nutzungsbedingungen der Seite das erlauben.

### Für die nächste Nacht offen

- Im Zarattini-PDF prüfen, wie viel Gewinn die Rauschband-Strategie **ohne** Hebel bringt.
- Die BDS-Liste direkt auf bdsmovement.net prüfen, sobald die Seite erreichbar ist.
- Klären, ob Alpaca Konten für Personen mit Wohnsitz in der Schweiz eröffnet. Die IBKR-Schnittstelle (Client Portal API) für Echthandel aus A&T anschauen.
- Asien- und Europa-Börsen: Studien suchen, ob die Bewegung der US-Börse am Vortag die Eröffnung in Asien oder Europa voraussagt, als Kauf-Signal für Halal-Aktien in Malaysia, Indonesien und den Golfstaaten.
- Strategien von Halal-Fonds (SP Funds, Wahed) mit belegten Ergebnissen anschauen.
