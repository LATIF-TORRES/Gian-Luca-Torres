/* Trading-Labor und Cockpit (5.25): A&T lernt aus den eigenen Zahlen.
   Bei jedem selbstständigen Kauf wird festgehalten, wie die Lage war (Stärke der Aktie, Lage im Tagesbereich,
   Markt, Uhrzeit). Nach dem Verkauf zeigt die Statistik, welche Lagen wirklich Gewinn bringen. Die KI bekommt
   diese Zahlen in jeder Runde und bei jeder Prüfung: Sie wiederholt, was funktioniert, und meidet, was Geld kostet. */

function r1(x) { return Math.round(x * 10) / 10; }
function setupErfassen(symbol) {
  var x = (typeof SCANNER !== "undefined" && SCANNER.daten[symbol]) || null, c = _kursCache[symbol], br = marktBreite();
  var ae = x ? x.aenderung : (c ? Number(c.aenderung) || 0 : null);
  var lage = x ? x.lage : (c && c.hoch > c.tief ? (c.kurs - c.tief) / (c.hoch - c.tief) : null);
  return { ae: ae === null ? null : r1(ae), lage: lage === null ? null : Math.round(lage * 100), markt: AUTO.markt === undefined ? null : r1(AUTO.markt),
    breite: br === null ? null : Math.round(br * 100), min: nyZeit().min - 570 };
}
var SETUP_GRUPPEN = [
  { name: "Uhrzeit", f: function (s) { return s.min === undefined || s.min === null ? null : s.min < 60 ? "erste Stunde" : s.min < 270 ? "Mitte des Tages" : "letzte 2 Stunden"; } },
  { name: "Stärke der Aktie", f: function (s) { return s.ae === null ? null : s.ae < 2 ? "bis +2 %" : s.ae < 5 ? "+2 bis +5 %" : "über +5 %"; } },
  { name: "Lage im Tagesbereich", f: function (s) { return s.lage === null ? null : s.lage >= 80 ? "nahe Tageshoch" : "Mitte oder tiefer"; } },
  { name: "Stärker als der Markt", f: function (s) { return s.ae === null || s.markt === null ? null : s.ae - s.markt >= 2 ? "deutlich stärker (2+ Punkte)" : "nur wenig stärker"; } },
  { name: "Markt", f: function (s) { return s.markt === null ? null : s.markt >= 0 ? "Markt im Plus" : "Markt im Minus"; } }
];
function setupStatistik() {
  var trades = handelsBilanz().alle.filter(function (t) { return t.auto && t.setup; }), erg = [];
  SETUP_GRUPPEN.forEach(function (g) {
    var fach = {};
    trades.forEach(function (t) { var k = g.f(t.setup); if (!k) return; (fach[k] = fach[k] || []).push(t); });
    Object.keys(fach).forEach(function (k) {
      var l = fach[k], gew = l.filter(function (t) { return t.gewinn > 0; }).length;
      erg.push({ gruppe: g.name, fach: k, n: l.length, quote: gew / l.length * 100,
        schnitt: l.reduce(function (s, t) { return s + t.prozent; }, 0) / l.length,
        summe: l.reduce(function (s, t) { return s + t.gewinn; }, 0) });
    });
  });
  return { trades: trades.length, faecher: erg };
}
function statistikText() {
  var st = setupStatistik();
  if (st.trades < 3) return "Trading-Labor: noch zu wenige ausgewertete Trades (" + st.trades + "), es sammelt Daten.";
  var gut = st.faecher.filter(function (f) { return f.n >= 2 && f.summe > 0; }).sort(function (a, b) { return b.schnitt - a.schnitt; }).slice(0, 3);
  var schlecht = st.faecher.filter(function (f) { return f.n >= 2 && f.summe < 0; }).sort(function (a, b) { return a.schnitt - b.schnitt; }).slice(0, 3);
  var t = function (f) { return f.gruppe + " „" + f.fach + "“: " + f.n + " Trades, " + f.quote.toFixed(0) + " % Treffer, Ø " + (f.schnitt >= 0 ? "+" : "") + f.schnitt.toFixed(1) + " %"; };
  return "Trading-Labor (" + st.trades + " ausgewertete Trades). Bringt Gewinn: " + (gut.map(t).join("; ") || "noch nichts eindeutig") +
    ". Kostet Geld, meiden: " + (schlecht.map(t).join("; ") || "noch nichts eindeutig") + ".";
}

/* ---------- Cockpit: alles Wichtige auf einen Blick ---------- */

function ckEsc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function vz(x) { return (x >= 0 ? "+" : "−") + Math.abs(x).toFixed(2) + " %"; }

function cockpitZeigen(gesamt) {
  var el = document.getElementById("cockpit");
  if (!el) return;
  var d = depot(), a = autoEinstellungen(), p = pilot(), t = d.test, $ = function (id) { return document.getElementById(id); };
  var basis = t ? t.wert : d.start, erg = gesamt - basis, proz = basis ? erg / basis * 100 : 0;
  $("ck-wert").textContent = usd(gesamt);
  var etfJetzt = _kursCache[VERGLEICH_ETF] ? _kursCache[VERGLEICH_ETF].kurs : null;
  var etfProz = t && t.etf && etfJetzt ? (etfJetzt / t.etf - 1) * 100 : null;
  $("ck-veraenderung").innerHTML = "<span class='" + (erg >= 0 ? "plus" : "minus") + "'>" + (erg >= 0 ? "+" : "−") + usd(Math.abs(erg)) + " (" + vz(proz) + ")</span> seit " +
    (t ? "Beginn der Testphase" : "Start") + (etfProz !== null ? "<br><span class='leise'>Zum Vergleich, einfach den Halal-ETF halten: " + vz(etfProz) + "</span>" : "");
  var offen = typeof weltBoerseOffen === "function" ? weltBoerseOffen() : boerseOffen();
  $("ck-pilot").className = "ck-pille " + (a.an ? (offen ? "an" : "wartet") : "aus");
  $("ck-pilot").textContent = a.an ? (AUTO.laeuft ? "KI arbeitet …" : offen ? "Autopilot handelt" : "Autopilot bereit") : "Autopilot aus";

  // Verlauf: Depot und ETF in Prozent seit Beginn der Testphase
  var pkt = [];
  if (t) {
    pkt.push({ d: 0, e: 0 });
    t.tage.forEach(function (x) { pkt.push({ d: (x.wert / t.wert - 1) * 100, e: x.etf && t.etf ? (x.etf / t.etf - 1) * 100 : null }); });
    if (!t.tage.length || t.tage[t.tage.length - 1].datum !== heuteISO()) pkt.push({ d: proz, e: etfProz });
  }
  var svg = $("ck-chart");
  if (pkt.length < 2) {
    svg.innerHTML = ""; $("ck-hi").textContent = ""; $("ck-lo").textContent = "";
    $("ck-leer").textContent = "Der Verlauf erscheint ab dem ersten Börsentag.";
  } else {
    $("ck-leer").textContent = "";
    var werte = [];
    pkt.forEach(function (x) { werte.push(x.d); if (x.e !== null) werte.push(x.e); });
    var hi = Math.max(0.5, Math.max.apply(null, werte)), lo = Math.min(-0.5, Math.min.apply(null, werte)), W = 600, H = 160, pad = 14;
    var X = function (i) { return pad + i * (W - 2 * pad) / (pkt.length - 1); };
    var Y = function (v) { return pad + (hi - v) * (H - 2 * pad) / (hi - lo); };
    var punkte = function (key) { return pkt.map(function (x, i) { return x[key] === null ? null : X(i).toFixed(1) + "," + Y(x[key]).toFixed(1); }).filter(Boolean); };
    var dp = punkte("d"), ep = punkte("e");
    var flaeche = "M" + X(0).toFixed(1) + "," + Y(0).toFixed(1) + " L" + dp.join(" L") + " L" + X(pkt.length - 1).toFixed(1) + "," + Y(0).toFixed(1) + " Z";
    var letzter = dp[dp.length - 1].split(",");
    svg.innerHTML = "<line x1='0' x2='600' y1='" + Y(0).toFixed(1) + "' y2='" + Y(0).toFixed(1) + "' class='ck-null'/>" +
      "<path d='" + flaeche + "' class='ck-flaeche " + (proz >= 0 ? "plus" : "minus") + "'/>" +
      (ep.length > 1 ? "<polyline points='" + ep.join(" ") + "' class='ck-etf'/>" : "") +
      "<polyline points='" + dp.join(" ") + "' class='ck-depot'/>" +
      "<line x1='" + letzter[0] + "' x2='" + letzter[0] + "' y1='" + letzter[1] + "' y2='" + letzter[1] + "' class='ck-punkt'/>";
    $("ck-hi").textContent = "+" + hi.toFixed(1) + " %"; $("ck-lo").textContent = lo.toFixed(1).replace("-", "−") + " %";
  }

  var ta = testAuswertung();
  $("ck-test-text").textContent = ta ? (ta.fertig ? (ta.bereit ? "Testphase bestanden: bereit für echtes Geld (mit kleinem Betrag beginnen)." : "Testphase fertig, aber noch nicht bereit. Der Test läuft weiter.")
    : "Testphase: Tag " + ta.tag + " von " + TESTPHASE_TAGE + " · " + ta.trades + " abgeschlossene Trades" + (ta.trades ? " · Profit-Faktor " + faktorText(ta.faktor) + " (über 1 = Gewinn)" : ""))
    : "Die Testphase beginnt, sobald der Plan läuft.";
  $("ck-test-balken").style.width = (ta ? Math.round(ta.tag / TESTPHASE_TAGE * 100) : 0) + "%";
  $("ck-merkliste").innerHTML = p.merkliste.length ? p.merkliste.map(function (s) { return "<span class='ck-chip'>" + ckEsc(s) + "</span>"; }).join("")
    : "<span class='leise klein-text'>Noch leer. Die nächste Prüfung füllt sie.</span>";
  var st = setupStatistik(), beste = st.faecher.filter(function (f) { return f.n >= 2; }).sort(function (x, y) { return y.schnitt - x.schnitt; });
  var lehren = p.lehren.slice(-3).reverse().map(function (l) { return "<li>" + ckEsc(l.text) + "</li>"; });
  if (beste.length) lehren.unshift("<li><strong>Aus den Zahlen:</strong> " + ckEsc(beste[0].gruppe + " „" + beste[0].fach + "“ bringt im Schnitt " + (beste[0].schnitt >= 0 ? "+" : "") + beste[0].schnitt.toFixed(1) + " % (" + beste[0].n + " Trades)") + "</li>");
  $("ck-lehren").innerHTML = lehren.join("") || "<li class='leise'>Noch nichts. Nach jedem Abend kommt eine Lehre dazu.</li>";
  $("ck-zuletzt").innerHTML = a.protokoll.slice(-3).reverse().map(function (x) {
    return "<li><span class='leise'>" + new Date(x.zeit).toLocaleString("de-CH", { weekday: "short", hour: "2-digit", minute: "2-digit" }) + "</span> " +
      ckEsc(x.text.length > 170 ? x.text.slice(0, 167) + " …" : x.text) + "</li>";
  }).join("") || "<li class='leise'>Noch keine Einträge.</li>";
}

/* ---------- Mehr Wissen für die KI (5.27): Nachrichten, Trends über mehrere Tage, Marktbild ----------
   Läuft über das KI-Gehirn (Yahoo Finance). Halal-ETFs aus allen Bereichen kommen auf die Halal-Liste:
   weltweit, Immobilien (REIT), Technologie, Sukuk (zinsfreie Anleihen). */

var HALAL_ETF_UNIVERSUM = [
  { symbol: "SPUS", name: "SP Funds S&P 500 Shariah ETF", bereich: "USA gross" },
  { symbol: "HLAL", name: "Wahed FTSE USA Shariah ETF", bereich: "USA breit" },
  { symbol: "MNZL", name: "Manzil Russell Halal USA Broad Market ETF", bereich: "USA ganzer Markt" },
  { symbol: "SPWO", name: "SP Funds S&P World (ohne USA) Shariah ETF", bereich: "Welt ohne USA" },
  { symbol: "UMMA", name: "Wahed Dow Jones Islamic World ETF", bereich: "Welt" },
  { symbol: "SPTE", name: "SP Funds S&P Global Technology Shariah ETF", bereich: "Technologie weltweit" },
  { symbol: "SPRE", name: "SP Funds S&P Global REIT Shariah ETF", bereich: "Immobilien weltweit" },
  { symbol: "SPSK", name: "SP Funds Dow Jones Global Sukuk ETF", bereich: "Sukuk (zinsfreie Anleihen)" }
];

async function etfUniversumAufnehmen() {
  var d = depot();
  if (d.etfUniversum >= 1 || !d.finnhubSchluessel) return;
  var fehlen = HALAL_ETF_UNIVERSUM.filter(function (e) { return !aufHalalListe(e.symbol); }).map(function (e) { return e.symbol; });
  try { if (fehlen.length) await halalMehrereAufnehmen(fehlen, "Halal-ETF", null, true); } catch (e) { return; }
  HALAL_ETF_UNIVERSUM.forEach(function (e) { var h = aufHalalListe(e.symbol); if (h) { h.name = e.name; h.branche = "Halal-ETF: " + e.bereich; } });
  d.etfUniversum = 1; speichern();
}

async function aboJson(pfad) {
  var st = new AbortController(), uhr = setTimeout(function () { st.abort(); }, 12000);
  try { var r = await fetch(ABO_URL + pfad, { signal: st.signal }); return await r.json(); } finally { clearTimeout(uhr); }
}

async function nachrichtenText(suchwort) {
  var j = await aboJson("/abo/news?q=" + encodeURIComponent(suchwort));
  var liste = (j && j.news) || [];
  if (!liste.length) return "Keine aktuellen Nachrichten zu „" + suchwort + "“ gefunden.";
  var jetzt = Date.now() / 1000;
  return "Nachrichten zu „" + suchwort + "“ (neueste zuerst):\n" + liste.slice(0, 8).map(function (n) {
    var h = Math.max(0, Math.round((jetzt - n.zeit) / 3600));
    return "• " + n.titel + " (" + n.quelle + ", vor " + (h < 48 ? h + " Std." : Math.round(h / 24) + " Tagen") + ")";
  }).join("\n") + "\nAchtung: Alte oder schon bekannte Nachrichten sind meist schon im Kurs. Nur frische, klare Nachrichten zählen.";
}

// Trend über Tage und Wochen aus den Tagesschlusskursen
async function trendDaten(symbol) {
  var j = await aboJson("/abo/verlauf?symbol=" + encodeURIComponent(symbolSauber(symbol)));
  var c = ((j && j.c) || []).filter(function (x) { return typeof x === "number" && x > 0; });
  if (c.length < 25) return null;
  var n = c.length, jetzt = c[n - 1];
  var schnitt = function (k) { var s = c.slice(-k); return s.reduce(function (a, b) { return a + b; }, 0) / s.length; };
  var veraend = function (k) { return n > k ? (jetzt / c[n - 1 - k] - 1) * 100 : null; };
  var hoch = Math.max.apply(null, c);
  return { tage5: veraend(5), tage20: veraend(20), tage60: veraend(60), ueber20: jetzt > schnitt(20), ueber50: n >= 50 ? jetzt > schnitt(50) : null,
    abstandHoch: (jetzt / hoch - 1) * 100 };
}
function trendText(symbol, t) {
  if (!t) return symbol + ": zu wenig Kursverlauf für einen Trend.";
  var p = function (x) { return x === null ? "–" : (x >= 0 ? "+" : "") + x.toFixed(1) + " %"; };
  var urteil = t.ueber20 && t.ueber50 !== false && t.tage20 > 0 ? "Aufwärtstrend (über dem 20- und 50-Tage-Schnitt)" :
    !t.ueber20 && t.tage20 < 0 ? "Abwärtstrend (unter dem 20-Tage-Schnitt): kein Kauf" : "kein klarer Trend";
  return symbol + ": 5 Tage " + p(t.tage5) + ", 20 Tage " + p(t.tage20) + ", 3 Monate " + p(t.tage60) + ", " + p(t.abstandHoch) + " unter dem 3-Monats-Hoch. Urteil: " + urteil + ".";
}

// Marktbild: Wie laufen die Halal-Bereiche heute? Zeigt, wo das Geld hinfliesst.
async function marktBildText() {
  var zeilen = [];
  for (var i = 0; i < HALAL_ETF_UNIVERSUM.length; i++) {
    var e = HALAL_ETF_UNIVERSUM[i];
    try { var k = await kursHolen(e.symbol); zeilen.push({ e: e, ae: Number(k.aenderung) || 0 }); } catch (x) {}
  }
  if (!zeilen.length) return "Marktbild nicht verfügbar.";
  zeilen.sort(function (a, b) { return b.ae - a.ae; });
  return "Marktbild heute (Halal-Bereiche, stärkster zuerst): " + zeilen.map(function (z) { return z.e.bereich + " " + (z.ae >= 0 ? "+" : "") + z.ae.toFixed(2) + " % (" + z.e.symbol + ")"; }).join(", ") +
    ". Kaufe bevorzugt in starken Bereichen; ist alles schwach, lieber abwarten.";
}

DEPOT_WERKZEUGE.push(
  { name: "nachrichten_abfragen", description: "Aktuelle Nachrichten zu einer Aktie (Kürzel) oder einem Thema (z. B. „Fed“, „Halbleiter“, „Ölpreis“) aus Yahoo Finance: Titel, Quelle, wie alt. Vor einem Kauf prüfen: Gibt es frische gute oder schlechte Nachrichten?",
    input_schema: { type: "object", properties: { suchwort: { type: "string", description: "Kürzel oder Thema" } }, required: ["suchwort"], additionalProperties: false } },
  { name: "trend_abfragen", description: "Trend einer Aktie oder eines ETFs über 5 Tage, 20 Tage und 3 Monate, Lage zum 20- und 50-Tage-Schnitt und Abstand zum 3-Monats-Hoch. Vor einem Kauf prüfen: Nur kaufen, was auch über Wochen steigt.",
    input_schema: { type: "object", properties: { symbol: { type: "string", description: "Börsenkürzel" } }, required: ["symbol"], additionalProperties: false } },
  { name: "marktbild", description: "Wie laufen heute die Halal-Bereiche (USA, Welt, Technologie, Immobilien, Sukuk)? Zeigt, wohin das Geld fliesst.",
    input_schema: { type: "object", properties: {}, additionalProperties: false } }
);
var _depotWerkzeugBasis = depotWerkzeug;
depotWerkzeug = async function (name, input) {
  if (name !== "nachrichten_abfragen" && name !== "trend_abfragen" && name !== "marktbild") return _depotWerkzeugBasis(name, input);
  if (!istBesitzer()) return null;
  if (depot().finnhubSchluessel !== KURSE_KI_GEHIRN) return { fehler: true, text: "Dafür braucht es das KI-Gehirn (Kurse über das KI-Gehirn)." };
  try {
    if (name === "nachrichten_abfragen") return { text: await nachrichtenText(String(input.suchwort || "").slice(0, 60)) };
    if (name === "trend_abfragen") { var s = symbolSauber(input.symbol); return { text: trendText(s, await trendDaten(s)) }; }
    return { text: await marktBildText() };
  } catch (e) { return { fehler: true, text: "Nicht erreichbar: " + (e && e.message ? e.message : e) }; }
};
