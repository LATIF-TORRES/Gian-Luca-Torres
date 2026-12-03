# Gewinn-Suche für A&T

Jede Nacht sucht die KI neue Wege, mit vollautomatischem An- und Verkauf halal Gewinn zu machen. Neue Nächte kommen oben dazu, mit Datum. Ganz oben steht die laufende Top-10 über alle Nächte.

**Ehrlich vorweg:** Nichts hier ist ein Gewinnversprechen. Die Zahlen stammen aus Studien und Tests der Vergangenheit. Solche Vorteile werden nach der Veröffentlichung im Schnitt um mindestens ein Drittel kleiner ([McLean & Pontiff, Journal of Finance 2016](https://econpapers.repec.org/RePEc:bla:jfinan:v:71:y:2016:i:1:p:5-32)). Alles ist zuerst im Übungs-Depot zu prüfen. Für Rechts-, Steuer- und Scharia-Fragen braucht es eine Fachperson (Treuhand, ESTV, Gelehrter).

---

## Laufende Top-10 (Stand: 3. Dezember 2026)

Sortiert nach erwartetem Gewinn pro Zeit, für A&T mit eigenem Geld, ohne Hebel.

| Platz | Möglichkeit | Bereich | Seit | Automatisierung | Braucht vom Nutzer |
| --- | --- | --- | --- | --- | --- |
| 1 | Kaufzeit korrigieren: keine neuen Momentum-Käufe in der letzten Stunde, dafür „Tagesend-Umkehr“ testen | Börse | 2.12.2026 | voll | nichts (nur Übungs-Depot) |
| 2 | Kurzfrist-Umkehr: liquide Verlierer der Woche kaufen, 5 Tage halten | Börse | 2.12.2026 | voll | nichts |
| 3 | Quartalszahlen und **Erhöhungen der Gewinn-Schätzungen** durch Analysten als Kauf-Signal und Bremse | Börse | 2.12. / 3.12.2026 | voll (neue Datenquelle) | nichts |
| 4 | **Monatsende mit Blick auf die Pensionskassen** plus Markt-Ampel (200-Tage-Linie, 52-Wochen-Hoch) | Börse | 2.12. / 3.12.2026 | voll | nichts |
| 5 | **Branchen-Momentum über Monate** statt über einen Tag; **Momentum-Topf nach Schwankung steuern** | Börse | 3.12.2026 | voll | nichts |
| 6 | Ausbruch aus dem „Rauschband“ bei Halal-ETFs (SPUS, HLAL), nur Kauf, ohne Hebel | Börse | 2.12.2026 | voll | nichts |
| 7 | **Halal-Momentum über Monate in Malaysia und am Golf** | Börse | 3.12.2026 | voll (Kurse), Echthandel nur mit Broker | später ein Broker-Konto mit Zugang zu diesen Börsen |
| 8 | Kleine Online-Firma kaufen (Website, Newsletter, kleine Software) | ausserhalb | 2.12.2026 | hoch nach dem Kauf | Kapital (CHF 5'000–100'000), Prüfung, Vertrag |
| 9 | Gebrauchtes mit **festem Ankaufspreis als Untergrenze**: Handys, **Kamera-Objektive** | ausserhalb | 2.12. / 3.12.2026 | Suche und Rechnung voll, Rest Handarbeit | Kapital CHF 2'000–10'000, Prüfen, Versand |
| 10 | Print-on-Demand (Druck auf Bestellung) mit Gelato (druckt in der Schweiz) | ausserhalb | 2.12.2026 | fast voll | eigene Designs, Etsy- oder Shopify-Konto |

Aus der Top-10 gefallen (bleiben gültig, siehe 2. Dezember): eigene digitale Produkte, Schallplatten und LEGO-Sets. Neu knapp ausserhalb: LEGO-Teile einzeln verkaufen (BrickLink), Insider-Käufe als Zusatz-Signal.

**Nicht empfohlen oder nicht erlaubt** (Details unten): Tickets mit Aufpreis, Geschenkkarten mit Rabatt, Booster-Packungen bei Sammelkarten, Restposten-Paletten und Retourenware ohne Inhaltsliste, klassisches Dropshipping ohne Offenlegung, Kauf-Bots auf eBay, Amazon-Arbitrage (Amazon steht auf der BDS-Liste der Druckziele), Gold- oder Silber-„Arbitrage“, Turnschuhe, Uhren, Auto-Import aus Deutschland, E-Bike-Handel, KI-Aktien-Noten von Anbietern wie Danelfin als alleiniges Signal.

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
