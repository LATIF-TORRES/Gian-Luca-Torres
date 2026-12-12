/* A&T 5.31: Strategie statt Impulskäufe.
   Auswertung des ersten Tests (1. bis 4.12.2026): Verluste kamen von
   - Käufen nach +8 % am Tageshoch (VRT, FLEX, AMD), also dem Hinterherlaufen,
   - drei Käufen in derselben Branche (Rechenzentren),
   - 29 Kleinstpositionen zu je 3 $, die nur Gebühren kosteten.
   Darum muss jetzt jeder selbstständige Kauf eine feste 20-Punkte-Prüfung bestehen. Das Programm prüft sie, nicht die KI. */

var STRATEGIE = { version: "5.31", maxPositionen: 8, brancheMax: 0.2, sektorMax: 0.4 };

// Wunsch-Aktien des Besitzers (6.12.2026, Thema Wasser). Geprüft: halal (in Scharia-Fonds SPUS bzw. iShares MSCI Islamic),
// nicht auf der Boykott-Liste. Die KI schaut sie bei jeder Prüfung an und kauft sie nur, wenn die 20-Punkte-Prüfung besteht.
// Abgelehnt (nicht halal oder zweifelhaft, darum nicht auf der Halal-Liste): IQQQ und LYM8 (Wasser-ETFs ohne Scharia-Prüfung,
// IQQQ verleiht Wertpapiere gegen Gebühr), Veolia (nicht halal), Essential Utilities WTRG (Schulden 74 % des Börsenwerts),
// Energy Recovery ERII (11 % verbotene Zinserträge), Consolidated Water CWCO (zweifelhaft, auf keiner Scharia-Liste).
var BESITZER_FAVORITEN = [
  { symbol: "XYL", name: "Xylem", grund: "Wasser-Technik: Pumpen, Aufbereitung, Messgeräte" },
  { symbol: "ECL", name: "Ecolab", grund: "Wasser-Aufbereitung und Hygiene" }
];
function favoritenText() {
  var f = BESITZER_FAVORITEN.filter(function (x) { return aufHalalListe(x.symbol) && !boykottGrund(x.symbol); });
  if (!f.length) return "";
  return "Wunsch-Aktien des Besitzers (Thema Wasser, halal geprüft): " + f.map(function (x) { return x.symbol + " (" + x.name + ", " + x.grund + ")"; }).join(", ") +
    ". Prüfe sie bei jeder Prüfung mit trend_abfragen und nachrichten_abfragen. Steht eine im Aufwärtstrend, nimm sie auf die Merkliste und kauf sie, sobald sie die 20-Punkte-Prüfung besteht. Kein Kauf um jeden Preis: Die Regeln gelten auch hier.";
}

function handelsKapital() {
  var d = depot(), summe = d.bargeld;
  Object.keys(d.positionen).forEach(function (s) {
    var p = d.positionen[s]; if (p.kern) return;
    var c = typeof _kursCache !== "undefined" && _kursCache[s];
    summe += (c ? c.kurs : p.einstand) * p.anzahl;
  });
  return summe;
}

function brancheGenau(symbol) {
  var b = typeof BRANCHEN !== "undefined" && BRANCHEN[symbolSauber(symbol)];
  return b ? { sektor: b[0], industrie: b[1] } : { sektor: typeof brancheVon === "function" ? brancheVon(symbol) : null, industrie: null };
}

// Anteil einer Branche am Handelsgeld nach dem Kauf (wert = geplanter Kaufbetrag)
function brancheAnteilNach(symbol, wert) {
  var d = depot(), ziel = brancheGenau(symbol), sek = 0, ind = 0, kap = handelsKapital();
  Object.keys(d.positionen).forEach(function (s) {
    var p = d.positionen[s]; if (p.kern) return;
    var c = typeof _kursCache !== "undefined" && _kursCache[s], w = (c ? c.kurs : p.einstand) * p.anzahl, b = brancheGenau(s);
    if (ziel.sektor && b.sektor === ziel.sektor) sek += w;
    if (ziel.industrie && b.industrie === ziel.industrie) ind += w;
  });
  return { sektor: ziel.sektor ? (sek + wert) / kap : 0, industrie: ziel.industrie ? (ind + wert) / kap : 0, namen: ziel };
}

// Die 20 Punkte. k = Ergebnis von kursHolen, wert = geplanter Kaufbetrag in USD.
async function kaufCheckliste(symbol, k, wert) {
  symbol = symbolSauber(symbol);
  var punkte = [], pr = function (name, ok, info) { punkte.push({ name: name, ok: !!ok, info: info || "" }); };
  var us = boerseVon(symbol) === "US";
  var x = typeof SCANNER !== "undefined" && SCANNER.daten[symbol];
  var ae = Number(k.aenderung); if (!isFinite(ae)) ae = x ? x.aenderung : 0;
  var lage = k.hoch > k.tief ? (k.kurs - k.tief) / (k.hoch - k.tief) : (x && x.lage !== undefined ? x.lage : 0.5);
  var markt = AUTO.markt, breite = typeof marktBreite === "function" ? marktBreite() : null;
  var t = null; try { t = await trendDaten(symbol); } catch (e) {}
  var anteil = brancheAnteilNach(symbol, wert);
  var d = depot(), offenePos = Object.keys(d.positionen).filter(function (s) { return !d.positionen[s].kern; }).length;
  var proz = function (v) { return (v >= 0 ? "+" : "") + v.toFixed(1) + " %"; };

  pr("Auf der Halal-Liste", aufHalalListe(symbol));
  pr("Nicht auf der Boykott-Liste", !boykottGrund(symbol), boykottGrund(symbol) || "");
  pr("Kein digitales Gold oder Silber", !edelmetallDigital(symbol));
  pr("Nicht gesperrt (Sanktionen)", !istGesperrt(symbol));
  pr("Börse offen", us ? boerseOffen() : (typeof boerseOffenFuer !== "function" || boerseOffenFuer(symbol)));
  pr("Nicht in der ersten Stunde nach Börsenbeginn", !us || 390 - boerseMinutenBisSchluss() >= 60, "die Kurse springen da noch");
  pr("Nicht in der letzten Stunde vor Schluss", !us || boerseMinutenBisSchluss() >= 60);
  pr("Markt breit genug (mindestens 40 % der Aktien im Plus)", breite === null || breite >= 0.4, breite === null ? "noch keine Daten" : Math.round(breite * 100) + " %");
  pr("Gesamtmarkt nicht schwach (Halal-ETF " + VERGLEICH_ETF + " mindestens −0,5 %)", markt === undefined || markt >= -0.5, markt === undefined ? "" : proz(markt));
  pr("Heute ruhig im Plus (0 bis +4 %, kein Hinterherlaufen)", ae >= 0 && ae <= 4, proz(ae));
  pr("Stärker als der Markt", markt === undefined || ae >= markt + 0.3, markt === undefined ? "" : (ae - markt).toFixed(1) + " Punkte");
  pr("Mitte bis oberer Tagesbereich, nicht an der Spitze (40–90 %)", lage >= 0.4 && lage <= 0.9, Math.round(lage * 100) + " %");
  pr("Kurs über dem 20-Tage-Schnitt", t && t.ueber20, t ? "" : "kein Verlauf");
  pr("Kurs über dem 50-Tage-Schnitt", t && t.ueber50 === true);
  pr("20 Tage im Plus", t && t.tage20 !== null && t.tage20 > 0, t && t.tage20 !== null ? proz(t.tage20) : "");
  pr("3 Monate im Plus", t && (t.tage60 === null || t.tage60 > 0), t && t.tage60 !== null ? proz(t.tage60) : "");
  pr("Nicht überhitzt (5 Tage höchstens +10 %)", t && t.tage5 !== null && t.tage5 <= 10, t && t.tage5 !== null ? proz(t.tage5) : "");
  pr("Nahe am 3-Monats-Hoch (höchstens 15 % darunter)", t && t.abstandHoch >= -15, t ? proz(t.abstandHoch) : "");
  pr("Branche danach höchstens 20 % des Handelsgelds, Sektor höchstens 40 %", anteil.industrie <= STRATEGIE.brancheMax && anteil.sektor <= STRATEGIE.sektorMax,
    (anteil.namen.industrie || anteil.namen.sektor || "unbekannt") + ": " + Math.round(anteil.industrie * 100) + " % / " + Math.round(anteil.sektor * 100) + " %");
  pr("Höchstens " + STRATEGIE.maxPositionen + " Handelspositionen", offenePos < STRATEGIE.maxPositionen || d.positionen[symbol], offenePos + " offen");

  var fehler = punkte.filter(function (p) { return !p.ok; });
  return {
    ok: !fehler.length, punkte: punkte,
    text: fehler.length
      ? "20-Punkte-Prüfung: " + (20 - fehler.length) + " von 20 bestanden. Kein Kauf von " + symbol + ", nicht erfüllt: " + fehler.map(function (p) { return p.name + (p.info ? " (" + p.info + ")" : ""); }).join("; ") + "."
      : "20-Punkte-Prüfung: alle 20 bestanden."
  };
}

// Einmaliger Neustart mit 100'000 Übungsgeld (Wunsch des Besitzers am 4.12.2026). Lehren bleiben erhalten.
async function neustartPruefen() {
  var d = depot();
  if (d.neustart531 || !istBesitzer()) return false;
  // Nur das Depot aus dem ersten Test (Käufe vor dem 4.12.2026) wird neu gestartet, kein frisches Depot.
  if (!(d.orders || []).some(function (o) { return o.zeit < "2026-12-04"; })) { d.neustart531 = "nicht nötig"; speichern(); return false; }
  d.neustart531 = new Date().toISOString();
  startkapitalSetzen(100000, true);
  delete d.plan;
  var a = autoEinstellungen();
  a.an = false; a.ausGewollt = false; a.letzte = 0;
  a.zuversicht = 7; a.maxTrades = 2; a.intervall = 30; a.stop = 5; a.ziel = 8;
  a.protokoll = [];
  if (typeof pilot === "function") {
    var p = pilot(), heute = heuteISO();
    [
      "Keine Impulskäufe: Am 1.12. kauften wir VRT, FLEX und AMD nach +8 % am Tageshoch, und alle drei kamen aus der Rechenzentrums-Branche. Jetzt kaufen wir nur noch mit 0 bis +4 % am Tag, im Aufwärtstrend über Wochen, und höchstens 20 % des Handelsgelds pro Branche.",
      "Keine Kleinstpositionen: 29 Mini-Käufe zu je 3 $ brachten nur Gebühren und Verluste. Jede Position mindestens 1 % des Depots.",
      "Lieber kein Trade als ein schlechter: Nur kaufen, wenn alle 20 Punkte der Prüfung bestehen und die Aktie auf der Merkliste vom Morgen steht oder einen klaren Grund hat."
    ].forEach(function (t) { if (!p.lehren.some(function (l) { return l.text === t; })) p.lehren.push({ datum: heute, text: t }); });
    if (p.lehren.length > 8) p.lehren.splice(0, p.lehren.length - 8);
  }
  speichern();
  autoNotiz("Neustart mit 100'000 $ Übungsgeld (Version 5.31): Jeder Kauf muss jetzt eine 20-Punkte-Prüfung bestehen. Höchstens 2 Käufe pro Tag, Mindest-Zuversicht 7/10, höchstens 20 % des Handelsgelds pro Branche.");
  if (d.finnhubSchluessel && hatSchluessel()) {
    try { var t = await planStarten(60); autoNotiz("Plan nach dem Neustart: " + t); } catch (x) { autoNotiz("Plan-Start nach dem Neustart fehlgeschlagen: " + (x && x.message ? x.message : x)); }
  }
  return true;
}
