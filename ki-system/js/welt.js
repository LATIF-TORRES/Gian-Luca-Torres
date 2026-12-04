/* Welt-Handel (5.28): Das Geld arbeitet rund um die Uhr. Wenn New York schläft, sind Tokio, Hongkong,
   Riad, Kuala Lumpur, Jakarta, Istanbul und Europa offen. Kurse kommen über das KI-Gehirn (Yahoo Finance)
   und werden in US-Dollar umgerechnet; das Übungs-Depot rechnet weiter in USD. */

// Handelszeiten: Zeitzone, Beginn und Schluss in Minuten nach Mitternacht (Ortszeit), Handelstage (0 = Sonntag)
var BOERSEN_ZEIT = {
  US: ["America/New_York", 570, 960, "12345"],
  T: ["Asia/Tokyo", 540, 930, "12345"], HK: ["Asia/Hong_Kong", 570, 960, "12345"],
  SS: ["Asia/Shanghai", 570, 900, "12345"], SZ: ["Asia/Shanghai", 570, 900, "12345"],
  KS: ["Asia/Seoul", 540, 930, "12345"], KQ: ["Asia/Seoul", 540, 930, "12345"],
  TW: ["Asia/Taipei", 540, 810, "12345"], TWO: ["Asia/Taipei", 540, 810, "12345"],
  NS: ["Asia/Kolkata", 555, 930, "12345"], KL: ["Asia/Kuala_Lumpur", 540, 1020, "12345"],
  JK: ["Asia/Jakarta", 540, 960, "12345"], SI: ["Asia/Singapore", 540, 1020, "12345"],
  BK: ["Asia/Bangkok", 600, 990, "12345"], PS: ["Asia/Manila", 570, 900, "12345"],
  SR: ["Asia/Riyadh", 600, 900, "01234"], AE: ["Asia/Dubai", 600, 900, "12345"],
  QA: ["Asia/Qatar", 570, 780, "01234"], KW: ["Asia/Kuwait", 540, 760, "01234"],
  IS: ["Europe/Istanbul", 600, 1080, "12345"],
  L: ["Europe/London", 480, 990, "12345"], IR: ["Europe/Dublin", 480, 990, "12345"],
  DE: ["Europe/Berlin", 540, 1050, "12345"], PA: ["Europe/Paris", 540, 1050, "12345"], AS: ["Europe/Amsterdam", 540, 1050, "12345"],
  BR: ["Europe/Brussels", 540, 1050, "12345"], MI: ["Europe/Rome", 540, 1050, "12345"], MC: ["Europe/Madrid", 540, 1050, "12345"],
  LS: ["Europe/Lisbon", 480, 990, "12345"], VI: ["Europe/Vienna", 540, 1050, "12345"], SW: ["Europe/Zurich", 540, 1050, "12345"],
  ST: ["Europe/Stockholm", 540, 1050, "12345"], HE: ["Europe/Helsinki", 600, 1110, "12345"], CO: ["Europe/Copenhagen", 540, 1020, "12345"],
  OL: ["Europe/Oslo", 540, 980, "12345"], WA: ["Europe/Warsaw", 540, 1020, "12345"], PR: ["Europe/Prague", 540, 980, "12345"],
  BD: ["Europe/Budapest", 540, 1020, "12345"], AT: ["Europe/Athens", 600, 1020, "12345"],
  JO: ["Africa/Johannesburg", 540, 1020, "12345"], AX: ["Australia/Sydney", 600, 960, "12345"], NZ: ["Pacific/Auckland", 600, 1065, "12345"],
  TO: ["America/Toronto", 570, 960, "12345"], MX: ["America/Mexico_City", 510, 900, "12345"],
  SA: ["America/Sao_Paulo", 600, 1020, "12345"], SN: ["America/Santiago", 570, 960, "12345"]
};
// Pakistan (KA), Kairo (CA), Dhaka (DH) und Lagos (LG): Yahoo liefert keine aktuellen Kurse. Moskau (ME): Sanktionen.

var _zeitTeile = {};
function ortsZeit(tz, jetzt) {
  var f = _zeitTeile[tz] || (_zeitTeile[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }));
  var t = {};
  f.formatToParts(jetzt || new Date()).forEach(function (x) { t[x.type] = x.value; });
  return { tag: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(t.weekday), min: (Number(t.hour) % 24) * 60 + Number(t.minute) };
}
function boerseVon(symbol) { return boerseEndung(symbol) || "US"; }
function boerseOffenCode(code, jetzt) {
  var z = BOERSEN_ZEIT[code];
  if (!z) return false;
  var o = ortsZeit(z[0], jetzt);
  return z[3].indexOf(String(o.tag)) >= 0 && o.min >= z[1] && o.min < z[2];
}
function boerseOffenFuer(symbol, jetzt) { return boerseOffenCode(boerseVon(symbol), jetzt); }
var _boersenMitAktien = null;
function boersenMitAktien() {
  if (_boersenMitAktien) return _boersenMitAktien;
  var s = {};
  depot().halalListe.forEach(function (h) { var b = boerseVon(h.symbol); if (BOERSEN_ZEIT[b]) s[b] = (s[b] || 0) + 1; });
  return (_boersenMitAktien = s);
}
function offeneBoersen(jetzt) {
  var s = boersenMitAktien();
  return Object.keys(s).filter(function (b) { return boerseOffenCode(b, jetzt); });
}
function weltBoerseOffen(jetzt) { return depot().finnhubSchluessel === KURSE_KI_GEHIRN ? offeneBoersen(jetzt).length > 0 : boerseOffen(jetzt); }
function boersenName(code) { return code === "US" ? "New York" : (BOERSEN[code] ? BOERSEN[code][0] : code); }
function offeneBoersenText(jetzt) {
  var o = offeneBoersen(jetzt), s = boersenMitAktien();
  return o.length ? o.map(function (b) { return boersenName(b) + " (" + s[b] + " Halal-Aktien)"; }).join(", ") : "keine";
}

// Kurse für alle Börsen mit Handelszeiten, sobald die Kurse über das KI-Gehirn kommen (Finnhub gratis: nur USA)
kursMoeglich = function (symbol) {
  var e = boerseEndung(symbol);
  if (!e) return true;
  return typeof depot === "function" && depot().finnhubSchluessel === KURSE_KI_GEHIRN && !!BOERSEN_ZEIT[e] && (BOERSEN[e] || [])[1] !== "gesperrt";
};

// Wechselkurse (10 Minuten gültig). GBp = britische Pence, ZAc = südafrikanische Cent.
var _fxCache = {};
async function zuUsdFaktor(w) {
  if (!w || w === "USD") return 1;
  var teiler = 1;
  if (w === "GBp" || w === "GBX") { w = "GBP"; teiler = 100; }
  if (w === "ZAc") { w = "ZAR"; teiler = 100; }
  if (w === "ILA") { w = "ILS"; teiler = 100; }
  var c = _fxCache[w];
  if (c && Date.now() - c.zeit < 600000) return c.f / teiler;
  var q = await finnhub("quote?symbol=" + encodeURIComponent(w + "USD=X"));
  if (!q || !(q.c > 0)) throw new Error("Kein Wechselkurs für " + w + ".");
  _fxCache[w] = { f: q.c, zeit: Date.now() };
  return q.c / teiler;
}

kursHolen = async function (symbol, frisch) {
  symbol = symbolSauber(symbol);
  if (!kursMoeglich(symbol)) throw new Error(keinKursText(symbol));
  var c = _kursCache[symbol];
  if (!frisch && c && Date.now() - c.zeit < 15000) return c;
  var q = await finnhub("quote?symbol=" + encodeURIComponent(symbol));
  if (!q || !(q.c > 0)) { var e0 = new Error("Kein Kurs für „" + symbol + "“ gefunden."); e0.art = "zugriff"; throw e0; }
  var f = await zuUsdFaktor(q.w);
  if (f !== 1) q = { c: q.c * f, d: q.d * f, dp: q.dp, h: q.h * f, l: q.l * f, o: q.o * f, pc: q.pc * f, t: q.t, w: q.w };
  FINNHUB_STATUS.fehler = null; FINNHUB_STATUS.ok = Date.now();
  c = { symbol: symbol, kurs: q.c, aenderung: q.dp, hoch: q.h, tief: q.l, vortag: q.pc, zeit: Date.now(), stand: q.t ? q.t * 1000 : 0, waehrung: q.w || "USD", boerse: boerseVon(symbol) };
  schwankungMerken(symbol, q);
  _kursCache[symbol] = c;
  return c;
};

/* ---------- Branchen-Radar: welche Branchen sind heute stark? ---------- */

function brancheVon(symbol) {
  var b = typeof BRANCHEN !== "undefined" && BRANCHEN[symbolSauber(symbol)];
  if (b) return b[0];
  var h = aufHalalListe(symbol);
  if (h && h.branche && /ETF/.test(h.branche)) return "Halal-ETF";
  return boerseVon(symbol) === "US" ? null : "Börse " + boersenName(boerseVon(symbol));
}
var SEKTOR_DEUTSCH = { "Technology": "Technologie", "Healthcare": "Gesundheit", "Industrials": "Industrie", "Consumer Cyclical": "Konsum (zyklisch)",
  "Consumer Defensive": "Basiskonsum", "Energy": "Energie", "Basic Materials": "Rohstoffe und Material", "Real Estate": "Immobilien",
  "Communication Services": "Kommunikation", "Utilities": "Versorger", "Financial Services": "Finanzdienste (ohne Banken)" };
function branchenRadar() {
  var gruppen = {};
  scannerFrisch().forEach(function (s) {
    var b = brancheVon(s); if (!b) return;
    var x = SCANNER.daten[s];
    (gruppen[b] = gruppen[b] || []).push({ s: s, ae: x.aenderung });
  });
  return Object.keys(gruppen).filter(function (b) { return gruppen[b].length >= 3; }).map(function (b) {
    var l = gruppen[b].sort(function (x, y) { return y.ae - x.ae; });
    return { branche: SEKTOR_DEUTSCH[b] || b, n: l.length, schnitt: l.reduce(function (a, x) { return a + x.ae; }, 0) / l.length, plus: l.filter(function (x) { return x.ae > 0; }).length / l.length, beste: l.slice(0, 3) };
  }).sort(function (a, b) { return b.schnitt - a.schnitt; });
}
function branchenRadarText() {
  var r = branchenRadar();
  if (!r.length) return "Branchen-Radar: noch zu wenige gescannte Aktien. Offene Börsen: " + offeneBoersenText() + ".";
  var z = function (x) { return x.branche + " Ø " + (x.schnitt >= 0 ? "+" : "") + x.schnitt.toFixed(2) + " % (" + Math.round(x.plus * 100) + " % im Plus, " + x.n + " Aktien; vorne: " + x.beste.map(function (b) { return b.s + " " + (b.ae >= 0 ? "+" : "") + b.ae.toFixed(1) + " %"; }).join(", ") + ")"; };
  return "Branchen-Radar (stärkste zuerst): " + r.slice(0, 5).map(z).join("; ") + (r.length > 5 ? ". Schwächste: " + r.slice(-2).map(z).join("; ") : "") +
    ". Offene Börsen: " + offeneBoersenText() + ". Kaufe die Führenden in den stärksten Branchen; meide schwache Branchen.";
}
DEPOT_WERKZEUGE.push({ name: "branchen_radar", description: "Welche Branchen und Börsen sind gerade am stärksten (Technologie, Industrie, Energie, Gesundheit, Asien, Naher Osten …) und welche Halal-Aktien führen dort? Dazu: welche Börsen der Welt jetzt offen sind.",
  input_schema: { type: "object", properties: {}, additionalProperties: false } });
var _depotWerkzeugVorWelt = depotWerkzeug;
depotWerkzeug = async function (name, input) {
  if (name !== "branchen_radar") return _depotWerkzeugVorWelt(name, input);
  if (!istBesitzer()) return null;
  return { text: branchenRadarText() };
};
