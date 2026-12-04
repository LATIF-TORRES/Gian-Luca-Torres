/*
 * Übungs-Depot (Spielgeld, echte Kurse von Finnhub) und vorbereitete Überweisungen.
 * Die Halal-Regeln für den Handel stehen hier im Programm, nicht nur im Auftrag an die KI:
 *  - nur Aktien von der Halal-Liste, die die Person selbst bestätigt hat
 *  - nur eigenes Geld (kein Hebel, kein Kredit), keine Leerverkäufe
 *  - Branchen wie Banken, Versicherungen, Alkohol, Tabak, Glücksspiel werden blockiert
 * Die KI handelt automatisch bis zum Tageslimit; darüber wartet die Order auf Freigabe.
 */

// SHA-256 der Besitzer-Codes. Die Codes selbst stehen nirgends im Programm.
// Gültig: der aktuelle Code (Datei A-und-T-Besitzer-Code.txt, 01.12.2026) und zwei ältere Codes.
// Auf dem PC mit laufendem KI-Gehirn braucht es keinen Code (siehe besitzerUeberKiGehirn).
var BESITZER_HASHES = [
  "3078573d29e6044f84c10b969da7aca06a8e310ad8310b762c8e54e3d43bc57d",
  "72acf43a27d0f64cbf9c7bf286b0a151b9598137b2aae71174e0918bb83c671b",
  "e7a696b3e80bd0a8ff4bba16effc02a9b2e62ae20032528d200ef698e9720bb7"
];

// Kleine SHA-256-Funktion (funktioniert auch, wenn crypto.subtle fehlt, z. B. bei file://).
function sha256(text) {
  var K = [], H = [], i, j, isPrime = function (n) { for (var f = 2; f * f <= n; f++) if (n % f === 0) return false; return true; };
  for (var n = 2, c = 0; c < 64; n++) if (isPrime(n)) { if (c < 8) H[c] = (Math.pow(n, 1 / 2) * 4294967296) | 0; K[c++] = (Math.pow(n, 1 / 3) * 4294967296) | 0; }
  var bytes = unescape(encodeURIComponent(text)), w = [], l = bytes.length * 8;
  for (i = 0; i < bytes.length; i++) w[i >> 2] |= bytes.charCodeAt(i) << ((3 - i) % 4) * 8;
  w[l >> 5] |= 0x80 << (24 - l % 32);
  w[((l + 64 >> 9) << 4) + 15] = l;
  for (j = 0; j < w.length; j += 16) {
    var a = H.slice(0), W = [];
    for (i = 0; i < 64; i++) {
      if (i < 16) W[i] = w[j + i] | 0;
      else {
        var x = W[i - 15], y = W[i - 2];
        W[i] = (((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ (x >>> 3)) + W[i - 7] + ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ (y >>> 10)) + W[i - 16]) | 0;
      }
      var e = a[4], t1 = a[7] + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + ((e & a[5]) ^ (~e & a[6])) + K[i] + W[i];
      var b = a[0], t2 = ((b >>> 2 | b << 30) ^ (b >>> 13 | b << 19) ^ (b >>> 22 | b << 10)) + ((b & a[1]) ^ (b & a[2]) ^ (a[1] & a[2]));
      a = [(t1 + t2) | 0].concat(a.slice(0, 7));
      a[4] = (a[4] + t1) | 0;
    }
    for (i = 0; i < 8; i++) H[i] = (H[i] + a[i]) | 0;
  }
  return H.map(function (v) { return ("00000000" + (v >>> 0).toString(16)).slice(-8); }).join("");
}
// Toleriert Leerzeichen, fehlende Bindestriche und Kleinbuchstaben (Handy-Tastatur): "at abcd efgh ijkl" = "AT-ABCD-EFGH-IJKL"
function besitzerCodeNormal(code) {
  var z = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  return /^AT[A-Z0-9]{12}$/.test(z) ? "AT-" + z.slice(2, 6) + "-" + z.slice(6, 10) + "-" + z.slice(10, 14) : String(code || "").trim().toUpperCase();
}
function besitzerCodePruefen(code) {
  return BESITZER_HASHES.indexOf(sha256(besitzerCodeNormal(code))) !== -1;
}

var FINNHUB_URL = "https://finnhub.io/api/v1/";
var BRANCHE_VERBOTEN = /bank|insurance|tobacco|casino|gambling|brewer|distill|wine|spirit|alcohol|financial services|mortgage|lending|consumer finance|capital markets|adult/i;
var BRANCHE_PRUEFEN = /beverage|media|hotel|restaurant|leisure|entertainment|food|real estate|reit|diversified/i;

function leeresDepot() {
  return { start: 10000, bargeld: 10000, positionen: {}, orders: [], halalListe: [], offen: [],
    tageslimit: 2000, finnhubSchluessel: "", hinweisGesehen: false, gebuehr: 0.5 };
}
function depot() {
  if (!Z.depot || typeof Z.depot !== "object") Z.depot = leeresDepot();
  var d = Z.depot, leer = leeresDepot();
  Object.keys(leer).forEach(function (k) { if (d[k] === undefined) d[k] = leer[k]; });
  return d;
}
// Gebühr pro Order in % (wie bei einer echten Bank; im Depot unter Einstellungen anpassbar)
function gebuehrSatz() { var g = Number(depot().gebuehr); return (isFinite(g) && g >= 0 ? g : 0.5) / 100; }
function usd(n) {
  var x = Number(n) || 0;
  return (x < -0.004 ? "−" : "") + "$" + Math.abs(x).toLocaleString("de-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function anzahlText(n) { return (Math.round(n * 10000) / 10000).toLocaleString("de-CH", { maximumFractionDigits: 4 }); }
function symbolSauber(s) { return String(s || "").trim().toUpperCase().replace(/[^A-Z0-9.\-]/g, ""); }

// Auf Wunsch des Besitzers: Die geprüfte Startliste wird automatisch übernommen und bei neuen Versionen ergänzt.
// Aktien, die die Person selbst entfernt hat, kommen nicht zurück.
function startlisteAutomatisch(fertig) {
  var d = depot();
  if (istBesitzer()) halalListeErgaenzen();
  if (!istBesitzer() || (d.startlisteVersion || 0) >= HALAL_STARTLISTE.version) return;
  if (d.startlisteGeladen && !d.startlisteVersion && !d.halalListe.length) { d.startlisteVersion = HALAL_STARTLISTE.version; speichern(); return; } // Liste bewusst geleert
  d.startlisteVersion = HALAL_STARTLISTE.version;
  d.startlisteGeladen = true;
  var entfernt = d.halalEntfernt || [];
  var fehlend = HALAL_STARTLISTE.symbole.filter(function (s) { return !aufHalalListe(s) && entfernt.indexOf(s) === -1; });
  speichern();
  halalMehrereAufnehmen(fehlend, HALAL_STARTLISTE.quelle, null, true).then(function (r) {
    if (fertig && r.neu.length) fertig(r);
  });
}

/* ---------- Kurse und Firmendaten (Finnhub) ---------- */

var _kursCache = {};
var FINNHUB_STATUS = { fehler: null, art: null, zeit: 0, ok: 0 };
function finnhubFehler(art, text) {
  var e = new Error(text); e.art = art;
  if (art !== "zugriff") { FINNHUB_STATUS.fehler = text; FINNHUB_STATUS.art = art; FINNHUB_STATUS.zeit = Date.now(); }
  return e;
}
// Schlüssel säubern: Leerzeichen, Zeilenumbrüche, Anführungszeichen und unsichtbare Zeichen vom Kopieren entfernen
function finnhubSchluesselSauber(s) { return String(s || "").replace(/[\s"'`\u200B-\u200D\uFEFF]/g, ""); }
async function finnhubTesten() {
  var q = await finnhub("quote?symbol=AAPL");
  if (!q || !(q.c > 0)) throw new Error("Finnhub antwortet, liefert aber keinen Kurs. Versuch es in einer Minute nochmal.");
  FINNHUB_STATUS.fehler = null; FINNHUB_STATUS.ok = Date.now();
  FINNHUB_STATUS.stand = q.t ? q.t * 1000 : 0; // Zeit des letzten Kurses: zeigt, ob die Börse wirklich handelt
  return (depot().finnhubSchluessel === KURSE_KI_GEHIRN ? "Kurse über das KI-Gehirn funktionieren" : "Schlüssel funktioniert") + ": Apple kostet gerade " + usd(q.c) + ".";
}
// Statt eines Finnhub-Schlüssels: Kurse über das KI-Gehirn auf diesem PC (ohne Konto). Gleiche Antwortform wie Finnhub.
var KURSE_KI_GEHIRN = "KI-GEHIRN";
async function kursUeberKiGehirn(pfad) {
  var m = /^(quote|stock\/profile2)\?symbol=([^&]+)/.exec(pfad);
  if (!m) throw finnhubFehler("server", "Diese Abfrage geht über das KI-Gehirn nicht.");
  var r;
  try { r = await fetch((typeof ABO_URL !== "undefined" ? ABO_URL : "http://localhost:8765") + "/abo/" + (m[1] === "quote" ? "kurs" : "firma") + "?symbol=" + m[2]); }
  catch (e) { throw finnhubFehler("netz", "Keine Kurse: Das KI-Gehirn läuft nicht. Starte es mit Doppelklick auf „KI-Gehirn“ auf dem Desktop."); }
  if (!r.ok) throw finnhubFehler("server", "Das KI-Gehirn liefert keine Kurse (" + r.status + ").");
  return r.json();
}
async function finnhub(pfad) {
  var k = depot().finnhubSchluessel;
  if (!k) throw new Error("Für echte Kurse fehlt der kostenlose Finnhub-Schlüssel (Depot → Einstellungen).");
  if (k === KURSE_KI_GEHIRN) return kursUeberKiGehirn(pfad);
  var r;
  try { r = await fetch(FINNHUB_URL + pfad + (pfad.indexOf("?") === -1 ? "?" : "&") + "token=" + encodeURIComponent(k)); }
  catch (e) { throw finnhubFehler("netz", "Keine Verbindung zu Finnhub. Ist das Internet an? (Manche Werbeblocker oder Firmen-Netze sperren finnhub.io.)"); }
  if (r.status === 401) throw finnhubFehler("schluessel", "Finnhub lehnt den Schlüssel ab (401). Kopiere ihn auf finnhub.io unter „Dashboard“ neu und trag ihn im Depot unter Einstellungen ein. Hast du einen neuen Schlüssel erzeugt, gilt der alte nicht mehr.");
  if (r.status === 403) throw finnhubFehler("zugriff", "Diese Aktie gibt es mit dem Gratis-Schlüssel von Finnhub nicht (403).");
  if (r.status === 429) throw finnhubFehler("limit", "Finnhub-Limit kurz erreicht (60 Abfragen pro Minute). In einer Minute geht es wieder.");
  if (!r.ok) throw finnhubFehler("server", "Finnhub antwortet nicht (" + r.status + ").");
  return r.json();
}
function keinKursText(symbol) {
  var e = boerseEndung(symbol), b = BOERSEN[e] || ["?", "?"];
  return "„" + symbol + "“ ist an der Börse " + b[0] + " (" + landName(landVon(symbol)) + "). Dafür gibt es im Übungs-Depot noch keine Kurse: Der Gratis-Finnhub-Schlüssel liefert nur US-Börsen. " +
    (b[1] === "ja" ? "Mit der IBKR-Verbindung wird sie handelbar." : b[1] === "prüfen" ? "Ob IBKR sie anbietet, muss noch geprüft werden." : b[1] === "gesperrt" ? "Russische Aktien sind wegen Sanktionen gesperrt." : "IBKR bietet diese Börse voraussichtlich nicht an.") +
    " Tipp: Viele ausländische Firmen gibt es auch an der US-Börse (z. B. TSM für Taiwan Semiconductor, BABA für Alibaba).";
}
async function kursHolen(symbol, frisch) {
  symbol = symbolSauber(symbol);
  if (!kursMoeglich(symbol)) throw new Error(keinKursText(symbol));
  var c = _kursCache[symbol];
  if (!frisch && c && Date.now() - c.zeit < 15000) return c;
  var q = await finnhub("quote?symbol=" + encodeURIComponent(symbol));
  if (!q || !(q.c > 0)) { var e0 = new Error("Kein Kurs für „" + symbol + "“ gefunden (Finnhub liefert für dieses Kürzel nichts)."); e0.art = "zugriff"; throw e0; }
  FINNHUB_STATUS.fehler = null; FINNHUB_STATUS.ok = Date.now();
  c = { symbol: symbol, kurs: q.c, aenderung: q.dp, hoch: q.h, tief: q.l, vortag: q.pc, zeit: Date.now(), stand: q.t ? q.t * 1000 : 0 };
  schwankungMerken(symbol, q);
  _kursCache[symbol] = c;
  return c;
}
async function firmaHolen(symbol) {
  var p = await finnhub("stock/profile2?symbol=" + encodeURIComponent(symbolSauber(symbol)));
  if (!p || !p.name) throw new Error("Keine Firma zum Kürzel „" + symbolSauber(symbol) + "“ gefunden.");
  var branche = p.finnhubIndustry || "";
  return { name: p.name, branche: branche, land: p.country || "",
    verboten: BRANCHE_VERBOTEN.test(branche), pruefen: BRANCHE_PRUEFEN.test(branche) };
}

/* ---------- Schwankung pro Aktie (für den individuellen Stop) ---------- */

// Tagesspanne in % = (Hoch − Tief) / Vortagesschluss. Pro Tag der grösste Wert, die letzten 15 Tage.
function schwankungMerken(symbol, q) {
  if (!(q.h > 0 && q.l > 0 && q.pc > 0)) return;
  var d = depot();
  if (!d.schwankung) d.schwankung = {};
  var tage = d.schwankung[symbol] || (d.schwankung[symbol] = {});
  var heute = heuteISO(), spanne = Math.round((q.h - q.l) / q.pc * 10000) / 100;
  if (!(tage[heute] >= spanne)) tage[heute] = spanne;
  var daten = Object.keys(tage).sort();
  while (daten.length > 15) delete tage[daten.shift()];
}
// Übliche Tagesschwankung in %: Schnitt der letzten bis zu 10 Tage, mindestens die heutige Spanne.
function schwankung(symbol) {
  var tage = (depot().schwankung || {})[symbolSauber(symbol)] || {}, heute = heuteISO();
  var frueher = Object.keys(tage).filter(function (t) { return t !== heute; }).sort().slice(-10).map(function (t) { return tage[t]; });
  var schnitt = frueher.length ? frueher.reduce(function (a, b) { return a + b; }, 0) / frueher.length : 0;
  var v = Math.max(schnitt, tage[heute] || 0);
  return v > 0 ? v : 2; // ohne Daten: 2 % als vorsichtige Annahme
}
function begrenzt(x, min, max) { return Math.min(max, Math.max(min, x)); }
// Individuelle Schutzwerte einer Aktie (alles in %).
function schutzWerte(symbol) {
  var a = autoEinstellungen(), v = schwankung(symbol);
  var abstand = begrenzt(1.5 * v, 2, Math.max(2, a.stop));       // Start-Stop unter dem Kaufkurs: ausserhalb des üblichen Tagesrauschens
  var nachziehen = begrenzt(1.2 * v, 1.5, abstand);              // Abstand zum Höchstkurs
  var ziel = Math.max(a.ziel, 2.5 * abstand);                    // Gewinnziel: Hälfte sichern
  return { schwankung: v, abstand: abstand, nachziehen: nachziehen, ziel: ziel };
}

/* ---------- Halal-Liste: weltweit ---------- */

// Die geprüfte Weltliste steht in halal-welt.js (schariakonforme Fonds und offizielle Scharia-Listen).
// Börsen-Endungen wie bei Yahoo: 7203.T = Tokio, 0700.HK = Hongkong, 600519.SS = Shanghai usw.
var BOERSEN = {
  T: ["Tokio", "ja"], TO: ["Toronto", "ja"], ST: ["Stockholm", "ja"], L: ["London", "ja"], DE: ["Xetra", "ja"],
  PA: ["Paris", "ja"], SW: ["SIX Schweiz", "ja"], AX: ["Sydney", "ja"], HK: ["Hongkong", "ja"], HE: ["Helsinki", "ja"],
  MI: ["Mailand", "ja"], OL: ["Oslo", "ja"], AS: ["Amsterdam", "ja"], CO: ["Kopenhagen", "ja"], MC: ["Madrid", "ja"],
  BR: ["Brüssel", "ja"], SI: ["Singapur", "ja"], IR: ["Dublin", "ja"], NZ: ["Neuseeland", "ja"], VI: ["Wien", "ja"],
  LS: ["Lissabon", "ja"], WA: ["Warschau", "ja"], PR: ["Prag", "ja"], BD: ["Budapest", "ja"], MX: ["Mexiko", "ja"],
  SS: ["Shanghai", "prüfen"], SZ: ["Shenzhen", "prüfen"], JO: ["Johannesburg", "prüfen"], SR: ["Riad (Tadawul)", "prüfen"],
  AE: ["Dubai/Abu Dhabi", "prüfen"], IS: ["Istanbul", "prüfen"], AT: ["Athen", "prüfen"],
  NS: ["Indien (NSE)", "nein"], KS: ["Seoul", "nein"], KQ: ["Seoul (Kosdaq)", "nein"], TW: ["Taipeh", "nein"],
  TWO: ["Taipeh (OTC)", "nein"], KL: ["Kuala Lumpur", "nein"], SA: ["São Paulo", "nein"], BK: ["Bangkok", "nein"],
  QA: ["Katar", "nein"], KW: ["Kuwait", "nein"], JK: ["Jakarta", "nein"], SN: ["Santiago", "nein"], PS: ["Manila", "nein"],
  KA: ["Karachi", "nein"], DH: ["Dhaka", "nein"], CA: ["Kairo", "nein"], LG: ["Lagos", "nein"], ME: ["Moskau", "gesperrt"]
};
var REGIONEN = {
  "Amerika": ["US", "CA", "MX", "BR", "CL", "PE", "CO", "AR", "UY"],
  "Europa": ["GB", "CH", "DE", "FR", "NL", "BE", "IT", "ES", "PT", "AT", "IE", "LU", "SE", "FI", "NO", "DK", "PL", "CZ", "HU", "GR"],
  "Russland": ["RU"],
  "Naher Osten": ["SA", "AE", "QA", "KW", "IL", "TR"],
  "Afrika": ["EG", "NG", "ZA"],
  "Asien": ["IN", "PK", "BD", "CN", "HK", "MO", "TW", "KR", "JP", "MY", "ID", "TH", "PH", "SG"],
  "Ozeanien": ["AU", "NZ"]
};
var _welt = null;
function welt() {
  if (_welt) return _welt;
  _welt = {};
  if (typeof HALAL_WELT === "undefined") return _welt;
  HALAL_WELT.daten.forEach(function (d) { _welt[d[0]] = d; });
  return _welt;
}
function boerseEndung(symbol) {
  var t = symbolSauber(symbol).split(".");
  return t.length > 1 && BOERSEN[t[t.length - 1]] ? t[t.length - 1] : "";
}
// Kurse gibt es (mit dem Gratis-Finnhub-Schlüssel) nur für Aktien an US-Börsen, auch für ausländische Firmen (ADR).
function kursMoeglich(symbol) { return !boerseEndung(symbol); }
// Land der Börse (für Kürzel, die nicht in der Weltliste stehen)
var BOERSE_LAND = { T: "JP", TO: "CA", ST: "SE", L: "GB", DE: "DE", PA: "FR", SW: "CH", AX: "AU", HK: "HK", HE: "FI", MI: "IT",
  OL: "NO", AS: "NL", CO: "DK", MC: "ES", BR: "BE", SI: "SG", IR: "IE", NZ: "NZ", VI: "AT", LS: "PT", WA: "PL", PR: "CZ", BD: "HU",
  MX: "MX", SS: "CN", SZ: "CN", JO: "ZA", SR: "SA", AE: "AE", IS: "TR", AT: "GR", NS: "IN", KS: "KR", KQ: "KR", TW: "TW", TWO: "TW",
  KL: "MY", SA: "BR", BK: "TH", QA: "QA", KW: "KW", JK: "ID", SN: "CL", PS: "PH", KA: "PK", DH: "BD", CA: "EG", LG: "NG", ME: "RU" };
function landVon(symbol, h) {
  var w = welt()[symbolSauber(symbol)];
  return (w && w[2]) || (h && h.land) || BOERSE_LAND[boerseEndung(symbol)] || "US";
}
function landName(code) { return (typeof HALAL_WELT !== "undefined" && HALAL_WELT.laender[code]) || code; }
function regionVon(land) {
  for (var r in REGIONEN) if (REGIONEN[r].indexOf(land) !== -1) return r;
  return "Welt";
}
// Bei Interactive Brokers handelbar? ja / prüfen / nein / gesperrt (Einschätzung, vor Echthandel in IBKR prüfen)
function ibkrStatus(symbol) {
  var e = boerseEndung(symbol);
  return e ? BOERSEN[e][1] : "ja";
}
function istGesperrt(symbol) {
  var w = welt()[symbolSauber(symbol)];
  return !!(w && w[5]) || boerseEndung(symbol) === "ME";
}
function quellenText(bits) {
  if (typeof HALAL_WELT === "undefined") return "";
  return (HALAL_WELT.kurz || HALAL_WELT.quellen).filter(function (q, i) { return bits & (1 << i); }).join(" · ");
}

// Startliste = ganze Weltliste. Neue Versionen werden automatisch ergänzt; selbst entfernte Aktien kommen nicht zurück.
var HALAL_STARTLISTE = {
  version: typeof HALAL_WELT !== "undefined" ? HALAL_WELT.version : 2,
  quelle: "Weltliste " + (typeof HALAL_WELT !== "undefined" ? HALAL_WELT.stand : ""),
  symbole: typeof HALAL_WELT !== "undefined" ? HALAL_WELT.daten.map(function (d) { return d[0]; }) : []
};

// Kompakt gespeicherte Halal-Liste wieder aufbauen (siehe speicherText in speicher.js).
(function () {
  var d = Z.depot;
  if (!d || !d.halalKompakt) return;
  var w = welt(), k = d.halalKompakt;
  d.halalListe = (k.e || []).map(function (x) {
    var e = { symbol: x[0], name: "", branche: "", datum: x[1], quelle: (k.q || [])[x[2]] || "" }, ww = w[x[0]];
    if (ww) { e.name = ww[1]; e.land = ww[2]; e.q = ww[3]; }
    if (x[3]) Object.keys(x[3]).forEach(function (f) { e[f] = x[3][f]; });
    return e;
  });
  delete d.halalKompakt;
})();

// Ergänzt Name und Land bei Einträgen, die schon auf der Liste stehen (z. B. aus älteren Versionen).
function halalListeErgaenzen() {
  var w = welt(), geaendert = false;
  depot().halalListe.forEach(function (h) {
    var x = w[h.symbol];
    if (!x) return;
    if (!h.name) { h.name = x[1]; geaendert = true; }
    if (!h.land) { h.land = x[2]; geaendert = true; }
    if (h.q === undefined) { h.q = x[3]; geaendert = true; }
  });
  if (geaendert) speichern();
}

// Überblick: Anzahl Aktien pro Region und Land
function halalUeberblick(liste) {
  var regionen = {}, laender = {};
  (liste || depot().halalListe).forEach(function (h) {
    var l = landVon(h.symbol, h), r = regionVon(l);
    regionen[r] = (regionen[r] || 0) + 1;
    laender[l] = (laender[l] || 0) + 1;
  });
  return { regionen: regionen, laender: laender };
}

// Suche in der Halal-Liste: Region, Land (Code oder Name), Suchwort (Kürzel oder Name)
function halalSuchen(filter) {
  filter = filter || {};
  var wort = String(filter.suche || "").trim().toLowerCase(), land = String(filter.land || "").trim().toLowerCase(), region = filter.region || "";
  var nurKurs = !!filter.nurMitKurs;
  return depot().halalListe.filter(function (h) {
    var l = landVon(h.symbol, h);
    if (region && regionVon(l) !== region) return false;
    if (land && l.toLowerCase() !== land && landName(l).toLowerCase().indexOf(land) !== 0) return false;
    if (nurKurs && !kursMoeglich(h.symbol)) return false;
    if (wort && h.symbol.toLowerCase().indexOf(wort) !== 0 && String(h.name || "").toLowerCase().indexOf(wort) === -1) return false;
    return true;
  });
}

/* ---------- Eigener Fonds: A&T Welt-Halal-Fonds ---------- */
// Verteilt einen Betrag auf Aktien aus allen Regionen. Nur Aktien mit Kurs (US-Börse, auch ausländische Firmen als ADR),
// damit der Fonds im Übungs-Depot gekauft werden kann. Grösste Fondsgewichte zuerst.
// Naher Osten: Saudi-Arabien, Emirate, Katar und Kuwait haben keine Aktien an der US-Börse, sie kommen mit der IBKR-Verbindung dazu.
var FONDS_ZIEL = { "Amerika": 30, "Asien": 35, "Europa": 20, "Afrika": 10, "Ozeanien": 5 };
function fondsZusammenstellen(anzahl) {
  anzahl = Math.max(5, Math.min(40, anzahl || 20));
  var w = welt(), proRegion = {};
  depot().halalListe.forEach(function (h) {
    if (!kursMoeglich(h.symbol) || istGesperrt(h.symbol)) return;
    var r = regionVon(landVon(h.symbol, h));
    (proRegion[r] = proRegion[r] || []).push({ symbol: h.symbol, name: h.name || "", land: landVon(h.symbol, h), g: (w[h.symbol] || [])[4] || 0 });
  });
  Object.keys(proRegion).forEach(function (r) { proRegion[r].sort(function (a, b) { return b.g - a.g; }); });
  // Ziel-Anteile nur für Regionen mit Aktien; Rest wird verteilt
  var regionen = Object.keys(FONDS_ZIEL).filter(function (r) { return FONDS_ZIEL[r] > 0 && proRegion[r] && proRegion[r].length; });
  var summe = regionen.reduce(function (s, r) { return s + FONDS_ZIEL[r]; }, 0) || 1;
  var teile = [];
  regionen.forEach(function (r) {
    var anteil = FONDS_ZIEL[r] / summe * 100;
    var n = Math.max(1, Math.min(proRegion[r].length, Math.round(anzahl * anteil / 100)));
    proRegion[r].slice(0, n).forEach(function (a) { teile.push({ symbol: a.symbol, name: a.name, land: a.land, region: r, gewicht: anteil / n }); });
  });
  return teile;
}
async function fondsKaufen(betrag, anzahl, fortschritt) {
  var teile = fondsZusammenstellen(anzahl), d = depot(), ok = [], fehler = [];
  betrag = Math.round(Number(betrag) * 100) / 100;
  if (!(betrag >= teile.length)) return { fehler: true, text: "Für " + teile.length + " Aktien braucht der Fonds mindestens " + usd(teile.length) + " (1 $ pro Aktie)." };
  if (betrag > d.bargeld) return { fehler: true, text: "Nicht genug Bargeld: " + usd(betrag) + " nötig, " + usd(d.bargeld) + " vorhanden." };
  for (var i = 0; i < teile.length; i++) {
    var t = teile[i];
    try {
      var k = await kursHolen(t.symbol);
      var stueck = Math.floor(betrag * t.gewicht / 100 / k.kurs * 10000) / 10000;
      var r = await orderAufgeben(t.symbol, "kauf", stueck, "ich", "A&T Welt-Halal-Fonds (" + t.region + ", " + landName(t.land) + ")");
      (r.fehler ? fehler : ok).push(t.symbol + (r.fehler ? ": " + r.text : ""));
    } catch (e) { fehler.push(t.symbol + ": " + e.message); }
    if (fortschritt) fortschritt(i + 1, teile.length);
    await new Promise(function (res) { setTimeout(res, 250); });
  }
  return { text: "Fonds gekauft: " + ok.length + " von " + teile.length + " Aktien." + (fehler.length ? " Nicht gekauft: " + fehler.join("; ") : ""), ok: ok, fehler: fehler };
}

// Nimmt mehrere Aktien auf. Verbotene Branchen werden übersprungen (Prüfung über Finnhub, falls Schlüssel da).
async function halalMehrereAufnehmen(symbole, quelle, fortschritt, ohneEinzelpruefung) {
  var d = depot(), neu = [], verboten = [], schon = [], ohneDaten = [];
  for (var i = 0; i < symbole.length; i++) {
    var s = symbolSauber(symbole[i]);
    if (!s) continue;
    if (aufHalalListe(s)) { schon.push(s); continue; }
    var eintrag = { symbol: s, name: "", branche: "", datum: heuteISO(), quelle: quelle || "" };
    var w = welt()[s];
    if (w) { eintrag.name = w[1]; eintrag.land = w[2]; eintrag.q = w[3]; }
    if (d.finnhubSchluessel && !ohneEinzelpruefung && kursMoeglich(s)) {
      try {
        var f = await firmaHolen(s);
        if (f.verboten) { verboten.push(s + " (" + f.branche + ")"); continue; }
        eintrag.name = f.name; eintrag.branche = f.branche;
      } catch (e) { ohneDaten.push(s); }
    } else if (!w) {
      ohneDaten.push(s);
    }
    d.halalListe.push(eintrag);
    if (_halalIndex.liste === d.halalListe) { _halalIndex.map[s] = eintrag; _halalIndex.laenge++; _halalIndex.letzter = eintrag; if (!_halalIndex.erster) _halalIndex.erster = eintrag; }
    neu.push(s);
    if (fortschritt) fortschritt(i + 1, symbole.length);
  }
  speichern();
  return { neu: neu, verboten: verboten, schon: schon, ohneDaten: ohneDaten };
}

// Schneller Zugriff auch bei Tausenden Einträgen (Index wird neu gebaut, wenn sich die Liste ändert)
var _halalIndex = { liste: null, laenge: -1, erster: null, letzter: null, map: {} };
function aufHalalListe(symbol) {
  symbol = symbolSauber(symbol);
  var l = depot().halalListe, ix = _halalIndex;
  if (ix.liste !== l || ix.laenge !== l.length || ix.erster !== l[0] || ix.letzter !== l[l.length - 1]) {
    ix.map = {}; l.forEach(function (h) { ix.map[h.symbol] = h; });
    ix.liste = l; ix.laenge = l.length; ix.erster = l[0]; ix.letzter = l[l.length - 1];
  }
  var h = ix.map[symbol];
  return h || null;
}

/* ---------- Orders ---------- */

function heuteAutomatisch() {
  var heute = heuteISO();
  return depot().orders.filter(function (o) { return (o.quelle === "ki" || o.quelle === "auto") && o.zeit.slice(0, 10) === heute; })
    .reduce(function (s, o) { return s + o.wert; }, 0);
}

/* ---------- Risiko: Positionsgrösse, Verlust-Bremse ---------- */

var RISIKO_PRO_TRADE = 0.01;
// Halal-ETFs als langfristige Basis („Kern“): kein Stop-Loss, die KI darf sie nicht verkaufen.
var HALAL_ETFS = [
  { symbol: "SPUS", anteil: 50, name: "SP Funds S&P 500 Sharia ETF", text: "die grössten Halal-Firmen der USA" },
  { symbol: "SPWO", anteil: 30, name: "SP Funds S&P World Sharia ETF", text: "Halal-Firmen der Welt ohne USA" },
  { symbol: "HLAL", anteil: 20, name: "Wahed FTSE USA Shariah ETF", text: "breite Auswahl Halal-Firmen der USA" }
];
function kernPositionen() { var d = depot(); return Object.keys(d.positionen).filter(function (k) { return d.positionen[k].kern; }); }
var VERGLEICH_ETF = "SPUS"; // SP Funds S&P 500 Sharia Industry Exclusions ETF: Massstab „einfach halten“ // höchstens 1 % des Depots darf bei einem Trade bis zum Stop verloren gehen
// Depotwert ohne neue Kursabfragen (letzter bekannter Kurs, sonst Einstand)
function depotWertSchaetzung() {
  var d = depot();
  return d.bargeld + Object.keys(d.positionen).reduce(function (s, k) {
    var p = d.positionen[k], c = _kursCache[k];
    return s + (c ? c.kurs : p.einstand) * p.anzahl;
  }, 0);
}
// Grösster sinnvoller Kauf: höchstens 20 % des Geldes und so, dass ein Stop höchstens 1 % des Depots kostet.
// Bewegte Aktien bekommen damit einen weiteren Stop, aber eine kleinere Position.
function maxKaufWert(symbol, geld, gesamt) {
  var w = schutzWerte(symbol);
  return Math.max(0, Math.min(geld * 0.2, gesamt * RISIKO_PRO_TRADE / (w.abstand / 100)) / (1 + gebuehrSatz()));
}
// Passt die Anzahl an die Grenze an (statt die Order abzulehnen). Gibt {anzahl, angepasst, text} zurück.
function anzahlNachRisiko(symbol, kurs, anzahl, geld, gesamt) {
  var max = maxKaufWert(symbol, geld, gesamt);
  if (kurs * anzahl <= max + 0.01) return { anzahl: anzahl, angepasst: false };
  var neu = Math.floor(max / kurs * 10000) / 10000;
  return { anzahl: neu, angepasst: true, text: "Anzahl an die Risiko-Grenze angepasst: " + anzahlText(neu) + " statt " + anzahlText(anzahl) + " Stück (höchstens " + usd(max) + ", Stop etwa " + schutzWerte(symbol).abstand.toFixed(1) + " % unter dem Kauf, Risiko höchstens 1 % des Depots)." };
}
// Verlust-Bremse: nach 2 Verlust-Trades oder −2 % an einem Tag keine neuen selbstständigen Käufe mehr.
function verlustBremse() {
  // Aufräumen (Kleinstpositionen, Boykott-Liste) ist kein Handelsfehler und zählt nicht für die Bremse
  var heute = heuteISO(), b = handelsBilanz(), tag = b.alle.filter(function (t) { return t.zeit.slice(0, 10) === heute && !/^(Aufräumen|Boykott-Liste)/.test(t.grund || ""); });
  // Nur spürbare Verluste zählen (ab 0.1 % des Startkapitals, mindestens 5 $): Cent-Beträge aus Kleinstpositionen stoppen den Handel nicht.
  var spuerbar = Math.max(5, 0.001 * Math.max(depot().start, 1));
  var verluste = tag.filter(function (t) { return t.gewinn < -spuerbar; }).length, summe = tag.reduce(function (s, t) { return s + t.gewinn; }, 0);
  if (verluste >= 2) return "Verlust-Bremse: heute schon " + verluste + " Trades mit Verlust. Für heute keine neuen Käufe, nur Schutz der Positionen.";
  if (summe < -0.02 * Math.max(depot().start, 1)) return "Verlust-Bremse: heute " + usd(summe) + " (mehr als 2 % des Startkapitals). Für heute keine neuen Käufe.";
  return null;
}

/* ---------- Bilanz: was haben die Trades wirklich gebracht? ---------- */

// Rechnet alle Orders der Reihe nach nach (auch alte Verkäufe ohne gespeichertes Ergebnis).
function handelsBilanz() {
  var pos = {}, alle = [], gebuehren = 0;
  depot().orders.forEach(function (o) {
    var p = pos[o.symbol] || (pos[o.symbol] = { anzahl: 0, einstand: 0, quelle: null, seit: null });
    gebuehren += o.gebuehr || 0;
    if (o.seite === "kauf") {
      p.einstand = (p.einstand * p.anzahl + o.wert + (o.gebuehr || 0)) / (p.anzahl + o.anzahl);
      p.anzahl += o.anzahl; p.quelle = p.quelle || o.quelle; p.seit = p.seit || o.zeit; p.setup = p.setup || o.setup;
    } else {
      var g = o.gewinn !== undefined ? o.gewinn : (p.anzahl > 0 ? Math.round(((o.kurs - p.einstand) * o.anzahl - (o.gebuehr || 0)) * 100) / 100 : null);
      if (g !== null) alle.push({ symbol: o.symbol, gewinn: g, zeit: o.zeit, seit: p.seit, auto: p.quelle === "auto" || p.quelle === "ki", grund: o.begruendung || "", setup: p.setup || null,
        prozent: p.einstand > 0 ? (o.kurs / p.einstand - 1) * 100 : 0 });
      p.anzahl -= o.anzahl;
      if (p.anzahl <= 0.00005) pos[o.symbol] = { anzahl: 0, einstand: 0, quelle: null, seit: null };
    }
  });
  function werte(liste) {
    var gew = liste.filter(function (t) { return t.gewinn > 0; }), verl = liste.filter(function (t) { return t.gewinn <= 0; });
    var sg = gew.reduce(function (s, t) { return s + t.gewinn; }, 0), sv = verl.reduce(function (s, t) { return s + t.gewinn; }, 0);
    return { anzahl: liste.length, gewinner: gew.length, verlierer: verl.length, quote: liste.length ? gew.length / liste.length * 100 : 0,
      summe: sg + sv, schnittGewinn: gew.length ? sg / gew.length : 0, schnittVerlust: verl.length ? sv / verl.length : 0,
      faktor: sv < 0 ? sg / -sv : (sg > 0 ? Infinity : 0) };
  }
  return { alle: alle, gesamt: werte(alle), auto: werte(alle.filter(function (t) { return t.auto; })), gebuehren: gebuehren };
}
function faktorText(f) { return f === Infinity ? "∞" : f.toFixed(2); }
// Kurz für die KI: so lernt sie aus den eigenen Trades
function bilanzFuerKi() {
  var b = handelsBilanz(), a = b.auto;
  if (!a.anzahl) return "Deine Bilanz: noch keine abgeschlossenen selbstständigen Trades.";
  var letzte = b.alle.filter(function (t) { return t.auto; }).slice(-6).map(function (t) {
    return t.symbol + " " + (t.gewinn >= 0 ? "+" : "") + usd(t.gewinn) + " (" + (t.prozent >= 0 ? "+" : "") + t.prozent.toFixed(1) + " %, " + (t.grund || "").slice(0, 40) + ")";
  }).join("; ");
  return "Deine Bilanz bei selbstständigen Trades: " + a.anzahl + " abgeschlossen, Trefferquote " + a.quote.toFixed(0) + " %, Summe " + usd(a.summe) +
    ", Ø Gewinn " + usd(a.schnittGewinn) + ", Ø Verlust " + usd(a.schnittVerlust) + ", Profit-Faktor " + faktorText(a.faktor) + " (über 1 = Gewinn). Letzte: " + letzte +
    ". Lerne daraus: Wiederhole, was funktioniert hat, und meide Muster, die Verlust gebracht haben.";
}

// Boykott-Sperre (Wunsch des Besitzers): Firmen auf Boykott-Listen werden nie gekauft, auch wenn sie halal-geprüft sind.
// Quellen: Boykott-Aufrufe der BDS-Bewegung (Konsum-, Druck- und Tech-Ziele) und breite Konsum-Boykotte seit 2023, dazu Firmen mit Sitz in Israel.
// Einzelne Kürzel kann der Besitzer mit depot().boykottErlaubt = ["KÜRZEL"] wieder freigeben.
var BOYKOTT = {
  "BDS-Boykott": ["HPQ", "HPE", "CVX", "CAT", "ABNB", "BKNG", "EXPE", "MSI", "SIEGY", "SIEGF", "CRRFY", "AXAHY", "MSFT", "PLTR", "ESLT"],
  "BDS-Druckziel (Tech für das Militär)": ["GOOGL", "GOOG", "AMZN"],
  "Konsum-Boykott": ["MCD", "SBUX", "DPZ", "YUM", "QSR", "KO", "PEP", "DIS", "NSRGY", "PZZA", "WEN"],
  "Firma aus Israel": ["TEVA", "CHKP", "WIX", "NICE", "CYBR", "MNDY", "SEDG", "GLBE", "INMD", "ICL", "TSEM", "NVMI", "CAMT", "FVRR", "ORA", "SPNS", "CLBT", "OPRX", "KRNT", "SSYS", "NNOX"]
};
// Gold und Silber nur physisch (Wunsch des Besitzers): keine Gold- oder Silberfonds, keine digitalen Edelmetall-Produkte.
var EDELMETALL_DIGITAL = ["GLD", "IAU", "IAUM", "AAAU", "GLDM", "SGOL", "PHYS", "BAR", "OUNZ", "SLV", "SIVR", "PSLV", "PSLV", "SPPP", "GLTR", "PPLT", "PALL", "UGL", "DGP", "GDX", "GDXJ", "RING", "SGDM", "GOAU", "SIL", "SILJ", "SLVP"];
function edelmetallDigital(symbol) {
  var s = symbolSauber(symbol), h = aufHalalListe(s), text = ((h && (h.name || "") + " " + (h.branche || "")) || "").toLowerCase();
  return EDELMETALL_DIGITAL.indexOf(s) >= 0 || /gold|silver|silber|precious metal|edelmetall/.test(text) && /etf|trust|fund|fonds/.test(text);
}
function boykottGrund(symbol) {
  var s = symbolSauber(symbol), d = depot();
  if ((d.boykottErlaubt || []).indexOf(s) >= 0) return null;
  for (var k in BOYKOTT) if (BOYKOTT[k].indexOf(s) >= 0) return k;
  if (typeof landVon === "function" && landVon(s) === "IL") return "Firma aus Israel";
  return null;
}

// Prüft alle festen Regeln. Gibt einen Fehlertext zurück oder null.
function orderRegeln(symbol, seite, anzahl, kurs) {
  var d = depot();
  if (istGesperrt(symbol)) return "„" + symbol + "“ ist wegen Sanktionen gesperrt (russische Aktien können nicht gehandelt werden).";
  // Kaufen nur von der Halal-Liste. Verkaufen (aussteigen) geht immer, auch wenn eine Aktie von der Liste entfernt wurde.
  if (seite === "kauf" && edelmetallDigital(symbol)) return "„" + symbol + "“ ist ein Gold- oder Silberfonds. Gold und Silber nur physisch, nicht digital: Wird nicht gekauft.";
  if (seite === "kauf" && boykottGrund(symbol)) return "„" + symbol + "“ steht auf der Boykott-Liste (" + boykottGrund(symbol) + "). Wird nicht gekauft.";
  if (seite === "kauf" && !aufHalalListe(symbol)) return "„" + symbol + "“ ist nicht auf deiner Halal-Liste. Nur geprüfte Aktien dürfen gekauft werden.";
  if (seite !== "kauf" && seite !== "verkauf") return "Seite muss kauf oder verkauf sein.";
  if (!(anzahl > 0)) return "Anzahl muss grösser als 0 sein (Bruchteile wie 0.25 sind erlaubt).";
  if (kurs * anzahl < 1) return "Eine Order muss mindestens 1 $ wert sein.";
  var wert = kurs * anzahl;
  if (seite === "kauf" && wert * (1 + gebuehrSatz()) > d.bargeld + 0.005) return "Nicht genug Geld: " + usd(wert * (1 + gebuehrSatz())) + " nötig (mit Gebühr), " + usd(d.bargeld) + " vorhanden. Kauf auf Kredit (Hebel) ist nicht erlaubt.";
  var pos = d.positionen[symbol];
  if (seite === "verkauf" && (!pos || pos.anzahl < anzahl)) return "Du besitzt nur " + (pos ? pos.anzahl : 0) + " " + symbol + ". Leerverkäufe sind nicht erlaubt.";
  return null;
}

function orderBuchen(symbol, seite, anzahl, kurs, quelle, begruendung) {
  var d = depot(), wert = Math.round(kurs * anzahl * 100) / 100, gebuehr = Math.round(wert * gebuehrSatz() * 100) / 100, gewinn;
  var pos = d.positionen[symbol] || { anzahl: 0, einstand: 0 };
  if (seite === "kauf") {
    // Einstand mit Gebühr: so zeigt das Ergebnis, was wirklich übrig bleibt
    pos.einstand = (pos.einstand * pos.anzahl + wert + gebuehr) / (pos.anzahl + anzahl);
    pos.anzahl = Math.round((pos.anzahl + anzahl) * 10000) / 10000;
    // Höchstkurs beim (Nach-)Kauf neu setzen. Sonst liegt der nachziehende Stop über dem Kurs
    // (alter Höchstkurs) und die Position wird sofort mit Verlust verkauft.
    pos.hoch = kurs;
    // Start-Stop vom tieferen Wert aus: Wer im Minus nachkauft, hat einen Einstand über dem Kurs.
    // Vom Einstand aus läge der Stop dann über dem Kurs und würde sofort verkaufen.
    pos.stopBasis = Math.min(pos.einstand, kurs);
    pos.seit = pos.seit || new Date().toISOString();
    pos.teilVerkauft = false;
    delete pos.stopKurs;
    d.bargeld -= wert + gebuehr;
  } else {
    gewinn = Math.round(((kurs - pos.einstand) * anzahl - gebuehr) * 100) / 100;
    pos.anzahl = Math.round((pos.anzahl - anzahl) * 10000) / 10000;
    d.bargeld += wert - gebuehr;
  }
  d.bargeld = Math.round(d.bargeld * 100) / 100;
  if (pos.anzahl > 0.00005) d.positionen[symbol] = pos; else delete d.positionen[symbol];
  var o = { id: neueId(), zeit: new Date().toISOString(), symbol: symbol, seite: seite, anzahl: anzahl, kurs: kurs, wert: wert, gebuehr: gebuehr, quelle: quelle, begruendung: begruendung || "" };
  if (gewinn !== undefined) { o.gewinn = gewinn; o.einstand = Math.round(pos.einstand * 10000) / 10000; }
  if (seite === "kauf" && (quelle === "auto" || quelle === "ki") && typeof setupErfassen === "function") { try { o.setup = setupErfassen(symbol); } catch (e) {} }
  d.orders.push(o);
  if (d.orders.length > 500) d.orders.shift();
  speichern();
  return o;
}

// quelle: "ki" (zählt zum Tageslimit) oder "ich" (vom Menschen ausgelöst oder freigegeben)
async function orderAufgeben(symbol, seite, anzahl, quelle, begruendung) {
  symbol = symbolSauber(symbol);
  anzahl = Math.floor(Number(anzahl) * 10000) / 10000; // Bruchteile bis 4 Nachkommastellen
  if (istGesperrt(symbol)) return { fehler: true, text: "„" + symbol + "“ ist wegen Sanktionen gesperrt (russische Aktien können nicht gehandelt werden)." };
  if (!kursMoeglich(symbol)) return { fehler: true, text: keinKursText(symbol) };
  // Ausländische Börse geschlossen: Der Kurs ist alt. Die KI kauft und verkauft dort nur während der Handelszeit.
  if ((quelle === "ki" || quelle === "auto") && typeof boerseOffenFuer === "function" && boerseVon(symbol) !== "US" && !boerseOffenFuer(symbol))
    return { fehler: true, text: "Die Börse " + boersenName(boerseVon(symbol)) + " ist gerade geschlossen. Gehandelt wird dort nur während der Handelszeit." };
  var k = await kursHolen(symbol);
  var fehler = orderRegeln(symbol, seite, anzahl, k.kurs);
  if (fehler) return { fehler: true, text: fehler };
  var d = depot(), wert = k.kurs * anzahl;
  if (seite === "verkauf" && (quelle === "ki" || quelle === "auto") && d.positionen[symbol] && d.positionen[symbol].kern)
    return { fehler: true, text: symbol + " ist ein langfristiger Halal-ETF (Kern des Depots). Den verkauft nur die Person selbst, nicht die KI." };
  if ((quelle === "ki" || quelle === "auto") && heuteAutomatisch() + wert > d.tageslimit) {
    d.offen.push({ id: neueId(), zeit: new Date().toISOString(), symbol: symbol, seite: seite, anzahl: anzahl, kurs: k.kurs, begruendung: begruendung || "" });
    speichern();
    return { text: "Order über dem Tageslimit (" + usd(d.tageslimit) + "): " + seite + " " + anzahl + " " + symbol + " zu etwa " + usd(k.kurs) + " wartet im Depot auf die Freigabe der Person. Nicht ausgeführt." };
  }
  var o = orderBuchen(symbol, seite, anzahl, k.kurs, quelle, begruendung);
  return { text: "Übungs-Depot: " + (seite === "kauf" ? "Gekauft " : "Verkauft ") + anzahlText(anzahl) + " " + symbol + " zu " + usd(o.kurs) + " = " + usd(o.wert) +
    (o.gebuehr ? " (Gebühr " + usd(o.gebuehr) + ")" : "") + (o.gewinn !== undefined ? ", Ergebnis " + (o.gewinn >= 0 ? "+" : "") + usd(o.gewinn) : "") + ". Bargeld jetzt " + usd(depot().bargeld) + "." };
}

async function depotText() {
  var d = depot(), zeilen = [], gesamt = d.bargeld;
  var syms = Object.keys(d.positionen);
  for (var i = 0; i < syms.length; i++) {
    var p = d.positionen[syms[i]], kurs = p.einstand;
    try { kurs = (await kursHolen(syms[i])).kurs; } catch (e) {}
    var wert = kurs * p.anzahl;
    gesamt += wert;
    var sb = stopBerechnen(syms[i], p);
    zeilen.push(syms[i] + ": " + p.anzahl + " Stück, Einstand " + usd(p.einstand) + ", Kurs " + usd(kurs) + ", Wert " + usd(wert) + ", Ergebnis " + usd(wert - p.einstand * p.anzahl) +
      ", Stop " + usd(p.stopKurs || sb.stop) + " (Tagesschwankung ca. " + sb.werte.schwankung.toFixed(1) + " %" + (p.teilVerkauft ? ", Hälfte schon gesichert" : "") + ")");
  }
  return "Übungs-Depot (Spielgeld, USD). Bargeld " + usd(d.bargeld) + ". Gesamtwert " + usd(gesamt) + " (Start " + usd(d.start) + ", Ergebnis " + usd(gesamt - d.start) + ").\n" +
    (zeilen.length ? zeilen.join("\n") : "Keine Positionen.") +
    "\nHalal-Liste: " + halalListeKurz() +
    ". Heute automatisch gehandelt: " + usd(heuteAutomatisch()) + " von " + usd(d.tageslimit) + " Tageslimit.";
}

function halalListeKurz() {
  var l = depot().halalListe;
  if (!l.length) return "leer";
  if (l.length <= 30) return l.map(function (h) { return h.symbol; }).join(", ");
  var u = halalUeberblick(l), mitKurs = l.filter(function (h) { return kursMoeglich(h.symbol); }).length;
  return l.length + " Aktien aus " + Object.keys(u.laender).length + " Ländern (" +
    Object.keys(u.regionen).sort(function (a, b) { return u.regionen[b] - u.regionen[a]; }).map(function (r) { return r + " " + u.regionen[r]; }).join(", ") +
    "), davon " + mitKurs + " mit Kurs an der US-Börse und im Übungs-Depot handelbar. Suchen: halal_liste_suchen; Bewegung: kandidaten_scannen";
}
function depotKurzFuerKi() {
  var d = depot();
  return "Übungs-Depot (Spielgeld, USD): Bargeld " + usd(d.bargeld) + ", Positionen: " +
    (Object.keys(d.positionen).map(function (s) { return d.positionen[s].anzahl + " " + s; }).join(", ") || "keine") +
    ". Halal-Liste: " + halalListeKurz() +
    ". Tageslimit automatisch: " + usd(d.tageslimit) + ", heute schon: " + usd(heuteAutomatisch()) + "." +
    (d.offen.length ? " Wartet auf Freigabe: " + d.offen.length + " Order(s)." : "") +
    (d.finnhubSchluessel ? "" : " Für echte Kurse fehlt noch der Finnhub-Schlüssel.") +
    (typeof yuhKurzFuerKi === "function" ? yuhKurzFuerKi() : "");
}

/* ---------- Überweisungen (Revolut privat: keine Schnittstelle, darum vorbereiten) ---------- */

function ibanSauber(s) { return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
function ibanGueltig(iban) {
  iban = ibanSauber(iban);
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(iban)) return false;
  var umgestellt = iban.slice(4) + iban.slice(0, 4), rest = 0;
  for (var i = 0; i < umgestellt.length; i++) {
    var c = umgestellt[i], ziffern = /[A-Z]/.test(c) ? String(c.charCodeAt(0) - 55) : c;
    for (var j = 0; j < ziffern.length; j++) rest = (rest * 10 + Number(ziffern[j])) % 97;
  }
  return rest === 1;
}
function ibanSchoen(iban) { return ibanSauber(iban).replace(/(.{4})/g, "$1 ").trim(); }

function ueberweisungVorbereiten(empfaenger, iban, betrag, waehrung, zweck) {
  empfaenger = String(empfaenger || "").trim();
  betrag = Math.round(Number(betrag) * 100) / 100;
  waehrung = String(waehrung || "CHF").toUpperCase();
  if (!empfaenger) return { fehler: true, text: "Empfänger fehlt." };
  if (!ibanGueltig(iban)) return { fehler: true, text: "Die IBAN „" + iban + "“ ist ungültig (Prüfziffer stimmt nicht). Bitte nochmal genau prüfen." };
  if (!(betrag > 0)) return { fehler: true, text: "Betrag fehlt oder ist ungültig." };
  if (!/^[A-Z]{3}$/.test(waehrung)) return { fehler: true, text: "Währung muss ein Code wie CHF oder EUR sein." };
  Z.ueberweisungen = Z.ueberweisungen || [];
  Z.ueberweisungen.push({ id: neueId(), datum: heuteISO(), empfaenger: empfaenger, iban: ibanSauber(iban), betrag: betrag,
    waehrung: waehrung, zweck: String(zweck || "").trim(), status: "vorbereitet" });
  speichern();
  return { text: "Überweisung vorbereitet (nicht ausgeführt): " + betrag.toFixed(2) + " " + waehrung + " an " + empfaenger + ", IBAN " + ibanSchoen(iban) +
    ". Revolut hat für Privatkonten keine Schnittstelle: Die Person muss sie in der Revolut-App selbst senden. Die Daten stehen unter Geld → Überweisungen zum Kopieren bereit." };
}

/* ---------- Werkzeuge für die KI ---------- */

var DEPOT_WERKZEUGE = [
  {
    name: "kurs_abfragen",
    description: "Holt den aktuellen Kurs einer US-Aktie (Kürzel wie AAPL) in USD.",
    input_schema: { type: "object", properties: { symbol: { type: "string", description: "Börsenkürzel, z. B. AAPL" } }, required: ["symbol"], additionalProperties: false },
    eager_input_streaming: true
  },
  {
    name: "halal_pruefen",
    description: "Prüft eine Aktie: Steht sie auf der Halal-Liste der Person? Welche Branche hat die Firma, ist die Branche verboten? Nur die Person kann Aktien zur Halal-Liste hinzufügen (im Depot).",
    input_schema: { type: "object", properties: { symbol: { type: "string", description: "Börsenkürzel" } }, required: ["symbol"], additionalProperties: false },
    eager_input_streaming: true
  },
  {
    name: "halal_liste_suchen",
    description: "Sucht in der weltweiten Halal-Liste der Person (über 3600 geprüfte Aktien aus 51 Ländern): nach Region, Land oder Suchwort. Zeigt Kürzel, Name, Land, Börse, ob es im Übungs-Depot Kurse gibt und ob IBKR die Börse anbietet.",
    input_schema: { type: "object", properties: {
      region: { type: "string", enum: ["alle", "Amerika", "Europa", "Asien", "Naher Osten", "Afrika", "Ozeanien", "Russland"], description: "Region, oder alle" },
      land: { type: "string", description: "Land als Code (CN, JP, IN, MY, EG ...) oder deutscher Name, oder leer" },
      suche: { type: "string", description: "Kürzel oder Teil des Firmennamens, oder leer" },
      nur_mit_kurs: { type: "boolean", description: "true = nur Aktien, die jetzt im Übungs-Depot handelbar sind (US-Börse)" }
    }, required: ["region", "land", "suche", "nur_mit_kurs"], additionalProperties: false },
    eager_input_streaming: true
  },
  {
    name: "kandidaten_scannen",
    description: "Liefert Kauf-Kandidaten der Halal-Liste mit Kraft: heute im Plus und nahe am Tageshoch (mit Tagesänderung, Spanne, Lage im Tagesbereich und dem Stop, den das Programm setzen würde) sowie die Marktbreite. Nutze das, um Handelschancen zu finden, statt alle Aktien einzeln abzufragen.",
    input_schema: { type: "object", properties: { anzahl: { type: "integer", description: "Wie viele Kandidaten (3 bis 20)" } }, required: ["anzahl"], additionalProperties: false },
    eager_input_streaming: true
  },
  {
    name: "depot_anzeigen",
    description: "Zeigt das Übungs-Depot: Bargeld, Positionen mit aktuellen Kursen, Ergebnis, Halal-Liste, Tageslimit.",
    input_schema: { type: "object", properties: { mit_kursen: { type: "boolean", description: "true = aktuelle Kurse holen" } }, required: ["mit_kursen"], additionalProperties: false },
    eager_input_streaming: true
  },
  {
    name: "order_aufgeben",
    description: "Kauft oder verkauft Aktien im Übungs-Depot (Spielgeld) zum aktuellen Kurs. Nur Aktien von der Halal-Liste, nur mit vorhandenem Geld, keine Leerverkäufe. Bis zum Tageslimit wird sofort ausgeführt, darüber wartet die Order auf die Freigabe der Person. Nur handeln, wenn die Person das will.",
    input_schema: { type: "object", properties: {
      symbol: { type: "string", description: "Börsenkürzel" },
      seite: { type: "string", enum: ["kauf", "verkauf"] },
      anzahl: { type: "number", description: "Anzahl Aktien. Bruchteile erlaubt, z. B. 0.25. Für einen Betrag: Betrag ÷ Kurs (z. B. 20 $ ÷ 400 $ = 0.05)" },
      zuversicht: { type: "integer", description: "Wie sicher bist du, dass sich die Order lohnt? 1 bis 10" },
      begruendung: { type: "string", description: "Kurze Begründung der Order" }
    }, required: ["symbol", "seite", "anzahl", "zuversicht", "begruendung"], additionalProperties: false },
    eager_input_streaming: true
  },
  {
    name: "ueberweisung_vorbereiten",
    description: "Bereitet eine Überweisung vor (Revolut). Führt sie NICHT aus: Die Person sendet sie selbst in der Revolut-App. Die IBAN wird geprüft.",
    input_schema: { type: "object", properties: {
      empfaenger: { type: "string", description: "Name des Empfängers" },
      iban: { type: "string", description: "IBAN des Empfängers" },
      betrag: { type: "number", description: "Betrag, positiv" },
      waehrung: { type: "string", description: "Währungscode, z. B. CHF oder EUR" },
      zweck: { type: "string", description: "Zahlungszweck / Mitteilung" }
    }, required: ["empfaenger", "iban", "betrag", "waehrung", "zweck"], additionalProperties: false },
    eager_input_streaming: true
  }
];

async function depotWerkzeug(name, input) {
  if (!istBesitzer()) return null; // Kunden: diese Werkzeuge gibt es nicht
  try {
    if (name === "kurs_abfragen") {
      var k = await kursHolen(input.symbol);
      return { text: k.symbol + ": " + usd(k.kurs) + " (heute " + (k.aenderung >= 0 ? "+" : "") + (Math.round(k.aenderung * 100) / 100) + " %, Hoch " + usd(k.hoch) + ", Tief " + usd(k.tief) + ")" };
    }
    if (name === "halal_pruefen") {
      var s = symbolSauber(input.symbol), eintrag = aufHalalListe(s), text = s + ": ";
      text += eintrag ? "steht auf der Halal-Liste (bestätigt am " + eintrag.datum + (eintrag.q ? ", Quelle: " + quellenText(eintrag.q) : "") + "). " : "steht NICHT auf der Halal-Liste, darf also nicht gehandelt werden. ";
      if (!kursMoeglich(s)) return { text: text + "Land: " + landName(landVon(s)) + ". " + keinKursText(s) };
      try {
        var f = await firmaHolen(s);
        text += "Firma: " + f.name + ", Branche: " + (f.branche || "unbekannt") + ". " +
          (f.verboten ? "Diese Branche ist nicht halal." : f.pruefen ? "Branche genau prüfen (Produkte, Einnahmen)." : "Branche an sich unproblematisch; Schulden- und Zinsquote trotzdem prüfen (z. B. mit Zoya oder Musaffa).");
      } catch (e) { text += "Firmendaten nicht verfügbar: " + e.message; }
      return { text: text };
    }
    if (name === "halal_liste_suchen") {
      var treffer = halalSuchen({ region: input.region === "alle" ? "" : input.region, land: /^(alle)?$/i.test(input.land || "") ? "" : input.land, suche: input.suche, nurMitKurs: input.nur_mit_kurs });
      if (!treffer.length) return { text: "Keine Treffer in der Halal-Liste (" + depot().halalListe.length + " Aktien)." };
      var ww = welt();
      treffer.sort(function (a, b) { return ((ww[b.symbol] || [])[4] || 0) - ((ww[a.symbol] || [])[4] || 0); });
      return { text: treffer.length + " Treffer" + (treffer.length > 30 ? ", die 30 grössten" : "") + ":\n" + treffer.slice(0, 30).map(function (h) {
        var l = landVon(h.symbol, h), e = boerseEndung(h.symbol);
        return h.symbol + " · " + (h.name || "") + " · " + landName(l) + " · Börse " + (e ? BOERSEN[e][0] : "USA") +
          (istGesperrt(h.symbol) ? " · gesperrt (Sanktionen)" : kursMoeglich(h.symbol) ? " · im Übungs-Depot handelbar" : " · noch keine Kurse, IBKR: " + ibkrStatus(h.symbol));
      }).join("\n") };
    }
    if (name === "kandidaten_scannen") {
      var n = Math.min(20, Math.max(3, parseInt(input.anzahl, 10) || 10));
      // Läuft der Scanner gerade (im Hintergrund), auf ihn warten statt leer zurückzugeben
      for (var w = 0; w < 60 && SCANNER.laeuft; w++) await new Promise(function (r) { setTimeout(r, 500); });
      if (scannerFrisch().length < 30) await scannerSchritt(35);
      var liste = kandidaten(n);
      if (!liste.length) {
        if (!depot().finnhubSchluessel) return { fehler: true, text: "Kein Finnhub-Schlüssel eingetragen (Depot → Einstellungen). Ohne ihn gibt es keine Kurse." };
        if (scannerFrisch().length) return { text: "Gerade keine Aktie mit Kraft (im Plus und nahe am Tageshoch) unter " + scannerFrisch().length + " geprüften. Keine gute Kaufgelegenheit: abwarten." };
        return { fehler: true, text: "Keine Kursdaten. Grund: " + (FINNHUB_STATUS.fehler || "unbekannt (Finnhub hat keine Kurse geliefert)") };
      }
      var br = marktBreite();
      return { text: "Kauf-Kandidaten mit Kraft (im Plus, nahe am Tageshoch; " + scannerFrisch().length + " von " + mitKursAnzahl() + " Aktien mit Kurs geprüft" +
        (br !== null ? "; Markt: " + Math.round(br * 100) + " % der Aktien im Plus" : "") + "):\n" + kandidatenText(liste) };
    }
    if (name === "depot_anzeigen") return { text: input.mit_kursen === false ? depotKurzFuerKi() : await depotText() };
    if (name === "order_aufgeben") {
      if (typeof AUTOPILOT !== "undefined" && AUTOPILOT.pruefung) return { fehler: true, text: "Bei der Morgen- und Abendprüfung wird nicht gehandelt. Schreib die Aktie auf die Merkliste, gekauft wird in einer Handelsrunde bei offener Börse." };
      // Echtgeld-Modus (Yuh): nie selbst ausführen, sondern der Person vorschlagen
      if (typeof yuhAn === "function" && yuhAn()) {
        var zvY = parseInt(input.zuversicht, 10);
        if (AUTO.laeuft) {
          var aY = autoEinstellungen();
          if (AUTO.orders >= 1) return { fehler: true, text: "Pro selbstständiger Runde ist nur ein Vorschlag erlaubt." };
          if (input.seite === "kauf" && yuhVorschlaegeHeute("auto") >= aY.maxTrades) return { fehler: true, text: "Höchstzahl Kaufvorschläge für heute (" + aY.maxTrades + ") erreicht." };
          if (input.seite === "kauf" && zvY > 0 && zvY < aY.zuversicht) return { fehler: true, text: "Zuversicht " + zvY + "/10 liegt unter der eingestellten Mindest-Zuversicht von " + aY.zuversicht + "/10. Kein Vorschlag." };
        }
        var anzahlY = Number(input.anzahl), hinweisY = "";
        if (input.seite === "kauf") {
          if (AUTO.laeuft) { var bremseY = verlustBremse(); if (bremseY) return { fehler: true, text: bremseY }; }
          var yy = yuh(), kY = await kursHolen(input.symbol);
          var gesamtY = yy.bargeld + Object.keys(yy.positionen).reduce(function (s, k) { var q = yy.positionen[k]; return s + (q.letzterKurs || q.einstand) * q.anzahl; }, 0);
          var arY = anzahlNachRisiko(symbolSauber(input.symbol), kY.kurs, anzahlY, yy.bargeld, gesamtY);
          if (arY.angepasst) { if (arY.anzahl * kY.kurs < 1) return { fehler: true, text: "Zu wenig Yuh-Geld für eine sinnvolle Position mit Stop." }; anzahlY = arY.anzahl; hinweisY = arY.text + " "; }
        }
        var rY = await yuhVorschlag(input.symbol, input.seite, anzahlY, input.begruendung, zvY || null, AUTO.laeuft ? "auto" : "ki");
        if (!rY.fehler && AUTO.laeuft) AUTO.orders++;
        if (!rY.fehler) rY.text = hinweisY + rY.text;
        return rY;
      }
      if (!AUTO.laeuft) return await orderAufgeben(input.symbol, input.seite, Number(input.anzahl), "ki", input.begruendung);
      // Selbstständige Runde: feste Grenzen im Programm
      var a = autoEinstellungen();
      if (AUTO.orders >= 1) return { fehler: true, text: "Pro selbstständiger Runde ist nur eine Order erlaubt." };
      if (autoTradesHeute() >= a.maxTrades) return { fehler: true, text: "Höchstzahl selbstständiger Trades für heute (" + a.maxTrades + ") erreicht." };
      var zv = parseInt(input.zuversicht, 10);
      if (input.seite === "kauf" && zv > 0 && zv < a.zuversicht) return { fehler: true, text: "Zuversicht " + zv + "/10 liegt unter der eingestellten Mindest-Zuversicht von " + a.zuversicht + "/10. Keine Order." };
      var anzahlAuto = Number(input.anzahl), hinweis = "";
      if (input.seite === "kauf") {
        var bremse = verlustBremse();
        if (bremse) return { fehler: true, text: bremse };
        var symA = symbolSauber(input.symbol), heuteA = heuteISO();
        if (depot().orders.some(function (o) { return o.symbol === symA && o.seite === "kauf" && o.quelle === "auto" && o.zeit.slice(0, 10) === heuteA; }))
          return { fehler: true, text: symA + " wurde heute schon selbstständig gekauft. Nicht zweimal dieselbe Aktie am selben Tag." };
        var kk = await kursHolen(input.symbol);
        var vorhanden = depot().positionen[symA];
        if (vorhanden && kk.kurs < vorhanden.einstand) return { fehler: true, text: symA + " liegt im Depot im Minus (Einstand " + usd(vorhanden.einstand) + ", Kurs " + usd(kk.kurs) + "). Verluste werden nicht verbilligt." };
        var ar = anzahlNachRisiko(symbolSauber(input.symbol), kk.kurs, anzahlAuto, depot().bargeld, depotWertSchaetzung());
        if (ar.angepasst) {
          if (ar.anzahl * kk.kurs < 1) return { fehler: true, text: "Zu wenig Geld für eine sinnvolle Position mit Stop." };
          anzahlAuto = ar.anzahl; hinweis = ar.text + " ";
        }
        // Rest des Tageslimits: selbstständig nur so viel, dass die Order wirklich ausgeführt wird (statt auf Freigabe zu warten)
        var rest = depot().tageslimit - heuteAutomatisch();
        if (rest < 1) return { fehler: true, text: "Tageslimit für automatische Orders (" + usd(depot().tageslimit) + ") ist heute ausgeschöpft." };
        var mindest = Math.max(50, depotWertSchaetzung() * 0.01);
        if (Math.min(kk.kurs * anzahlAuto, rest) < mindest) return { fehler: true, text: "Zu kleine Position (unter " + usd(mindest) + "): Sie lohnt sich nach Gebühren nicht. Keine Order." };
        if (kk.kurs * anzahlAuto > rest) {
          var neuT = Math.floor(rest / kk.kurs * 10000) / 10000;
          if (neuT * kk.kurs < 1) return { fehler: true, text: "Tageslimit fast ausgeschöpft: zu wenig für eine Order." };
          hinweis += "An das verbleibende Tageslimit angepasst: " + anzahlText(neuT) + " Stück (" + usd(neuT * kk.kurs) + " von " + usd(rest) + " übrig). ";
          anzahlAuto = neuT;
        }
        // Strategie statt Impuls: feste 20-Punkte-Prüfung vor jedem selbstständigen Kauf
        if (typeof kaufCheckliste === "function" && !window.A_UND_T_OHNE_CHECKLISTE) { // Tests älterer Regeln schalten die Prüfung ab
          var ck = await kaufCheckliste(symA, kk, kk.kurs * anzahlAuto);
          if (!ck.ok) return { fehler: true, text: ck.text };
          hinweis += ck.text + " ";
        }
      }
      var r = await orderAufgeben(input.symbol, input.seite, anzahlAuto, "auto", "[Auto, Zuversicht " + (zv || "?") + "/10] " + (input.begruendung || ""));
      if (!r.fehler) { AUTO.orders++; r.text = hinweis + r.text; }
      return r;
    }
    if (name === "ueberweisung_vorbereiten") return ueberweisungVorbereiten(input.empfaenger, input.iban, input.betrag, input.waehrung, input.zweck);
  } catch (e) {
    return { fehler: true, text: e.message };
  }
  return null;
}

/* ---------- Scanner: findet Aktien mit Bewegung auf der Halal-Liste ---------- */
// Prüft die Liste nach und nach (Finnhub erlaubt etwa 60 Abfragen pro Minute) und merkt sich
// Kurs, Tagesänderung und Tagesspanne. Die KI bekommt daraus nur die besten Kandidaten.
var SCANNER = { daten: {}, pos: 0, laeuft: false, letzte: 0, ohneKurs: {} };

async function scannerSchritt(anzahl) {
  var d = depot();
  if (SCANNER.laeuft || !d.finnhubSchluessel || !d.halalListe.length) return;
  if (!d.halalListe.some(function (h) { return kursMoeglich(h.symbol); })) return;
  SCANNER.laeuft = true;
  try {
    var liste = d.halalListe.map(function (h) { return h.symbol; }).filter(function (s) { return kursMoeglich(s) && !istGesperrt(s) && !SCANNER.ohneKurs[s] && (typeof boerseOffenFuer !== "function" || boerseOffenFuer(s)); });
    for (var i = 0; i < Math.min(anzahl, liste.length); i++) {
      if (SCANNER.pos >= liste.length) SCANNER.pos = 0;
      var s = liste[SCANNER.pos++];
      try {
        var k = await kursHolen(s, true);
        SCANNER.daten[s] = { kurs: k.kurs, aenderung: Number(k.aenderung) || 0,
          spanne: k.vortag > 0 ? (k.hoch - k.tief) / k.vortag * 100 : 0,
          lage: k.hoch > k.tief ? (k.kurs - k.tief) / (k.hoch - k.tief) : 0.5, // 1 = am Tageshoch, 0 = am Tagestief
          zeit: Date.now() };
      } catch (e) {
        if (e.art === "zugriff") { SCANNER.ohneKurs[s] = true; continue; } // z. B. ausserbörsliche ADRs: künftig überspringen
        if (e.art === "limit") break;
        if (e.art === "schluessel" || e.art === "netz") break; // ganzer Lauf sinnlos
      }
      await new Promise(function (r) { setTimeout(r, 250); });
    }
    SCANNER.letzte = Date.now();
  } finally {
    SCANNER.laeuft = false;
  }
}
function mitKursAnzahl() { return depot().halalListe.filter(function (h) { return kursMoeglich(h.symbol) && !istGesperrt(h.symbol); }).length; }
function scannerFrisch() {
  var jetzt = Date.now();
  return Object.keys(SCANNER.daten).filter(function (s) { return aufHalalListe(s) && jetzt - SCANNER.daten[s].zeit < 45 * 60000; });
}
// Kauf-Kandidaten: Aktien mit Kraft (im Plus und nahe am Tageshoch). Früher zählte nur Bewegung, egal in welche
// Richtung: Dann landeten auch fallende Aktien („fallendes Messer“) und überhitzte Sprünge oben, die oft gleich wieder fallen.
function kandidaten(n) {
  return scannerFrisch().map(function (s) {
    var x = SCANNER.daten[s], ae = x.aenderung, lage = x.lage === undefined ? 0.5 : x.lage;
    var punkte = Math.min(ae, 8) * (0.4 + 0.6 * lage) - Math.max(0, ae - 12) * 0.5 - Math.max(0, x.spanne - 12) * 0.2;
    return { symbol: s, kurs: x.kurs, aenderung: ae, spanne: x.spanne, lage: lage, punkte: punkte };
  }).filter(function (k) { return (typeof boerseOffenFuer !== "function" || boerseOffenFuer(k.symbol)) && !boykottGrund(k.symbol) && !edelmetallDigital(k.symbol) && k.aenderung > 0.3 && k.aenderung <= 4 && k.lage >= 0.4 && k.lage <= 0.92 && (AUTO.markt === undefined || k.aenderung >= AUTO.markt + 0.5); })
    .sort(function (a, b) { return b.punkte - a.punkte; }).slice(0, n || 10);
}
// Marktbreite: Anteil der geprüften Aktien im Plus. Unter 35 % ist der Markt schwach.
function marktBreite() {
  var f = scannerFrisch();
  if (f.length < 40) return null;
  return f.filter(function (s) { return SCANNER.daten[s].aenderung > 0; }).length / f.length;
}
function kandidatenText(liste) {
  return liste.map(function (k) {
    var l = landVon(k.symbol);
    return k.symbol + (l !== "US" ? " (" + landName(l) + ")" : "") + ": " + usd(k.kurs) + ", heute " + (k.aenderung >= 0 ? "+" : "") + k.aenderung.toFixed(2) + " %, Tagesspanne " + k.spanne.toFixed(1) +
      " %" + (AUTO.markt !== undefined ? " (Markt " + (AUTO.markt >= 0 ? "+" : "") + AUTO.markt.toFixed(2) + " %, also " + (k.aenderung - AUTO.markt).toFixed(1) + " Punkte stärker)" : "") + ", Lage im Tagesbereich " + Math.round((k.lage === undefined ? 0.5 : k.lage) * 100) + " % (100 = Tageshoch), Stop wäre etwa " + schutzWerte(k.symbol).abstand.toFixed(1) + " %";
  }).join("\n");
}

/* ---------- Selbstständiger Handel ---------- */

var AUTO = { laeuft: false, orders: 0, letzteRegel: 0 };

function autoEinstellungen() {
  var d = depot();
  if (!d.auto) d.auto = {};
  var std = { an: false, intervall: 30, stop: 5, ziel: 8, maxTrades: 3, zuversicht: 5, letzte: 0, protokoll: [], schutzVersion: 3 };
  if (d.auto.ziel === 5 && !d.auto.schutzVersion) d.auto.ziel = 8; // alter Standard → neuer Standard
  // Version 3: Stops richten sich nach der Schwankung; 3 % war für bewegte Aktien zu eng (Stop im normalen Tagesrauschen)
  if (d.auto.schutzVersion && d.auto.schutzVersion < 3) { if (d.auto.stop === 3) d.auto.stop = 5; d.auto.schutzVersion = 3; }
  if (d.auto.zuversicht === undefined) d.auto.zuversicht = 5; // Wunsch des Besitzers: mutiger handeln
  Object.keys(std).forEach(function (k) { if (d.auto[k] === undefined) d.auto[k] = std[k]; });
  return d.auto;
}
function autoTradesHeute() {
  var heute = heuteISO();
  return depot().orders.filter(function (o) { return o.quelle === "auto" && o.zeit.slice(0, 10) === heute; }).length;
}
// US-Börse (New York) offen? Mo bis Fr, 9:30 bis 16:00 Ortszeit. Feiertage sind nicht berücksichtigt.
function boerseOffen(jetzt) {
  var teile = {};
  new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false })
    .formatToParts(jetzt || new Date()).forEach(function (t) { teile[t.type] = t.value; });
  if (teile.weekday === "Sat" || teile.weekday === "Sun") return false;
  var min = (Number(teile.hour) % 24) * 60 + Number(teile.minute);
  return min >= 570 && min < 960;
}
function boerseMinutenBisSchluss(jetzt) {
  var teile = {};
  new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "2-digit", minute: "2-digit", hour12: false })
    .formatToParts(jetzt || new Date()).forEach(function (t) { teile[t.type] = t.value; });
  return 960 - ((Number(teile.hour) % 24) * 60 + Number(teile.minute));
}
function autoNotiz(text) {
  var a = autoEinstellungen();
  a.protokoll.push({ zeit: new Date().toISOString(), text: text });
  if (a.protokoll.length > 60) a.protokoll.splice(0, a.protokoll.length - 60);
  speichern();
}

// Schutz jeder Position: entscheidet das Programm, nicht die KI.
//  1. Start-Stop: 1,5 × übliche Tagesschwankung unter dem Kaufkurs, höchstens der eingestellte Höchstverlust
//  2. Nachziehender Stop: wandert mit dem Höchstkurs, Abstand = 1 × Tagesschwankung
//  3. Ohne Verlust: ab Gewinn = Start-Abstand liegt der Stop mindestens beim Kaufkurs
//  4. Gewinnziel: Hälfte verkaufen, Rest läuft mit halbem Abstand weiter
function stopBerechnen(symbol, p) {
  var w = schutzWerte(symbol);
  var basis = p.stopBasis || p.einstand;
  var hoch = Math.max(p.hoch || basis, basis);
  var stop = basis * (1 - w.abstand / 100);
  var abstandNach = p.teilVerkauft ? w.nachziehen / 2 : w.nachziehen;
  stop = Math.max(stop, hoch * (1 - abstandNach / 100));
  if (hoch >= p.einstand * (1 + w.abstand / 100)) stop = Math.max(stop, p.einstand * (1 + gebuehrSatz() + 0.001)); // Einstand enthält die Kaufgebühr; dazu die Verkaufsgebühr
  return { stop: Math.round(stop * 100) / 100, werte: w, abstandNach: abstandNach };
}

// Kleinstpositionen (unter 10 $, keine Halal-ETFs aus dem Plan) bringen nichts und lenken ab: verkaufen.
async function kleinstAufraeumen() {
  var d = depot(), n = 0;
  var syms = Object.keys(d.positionen).filter(function (s) { var p = d.positionen[s], c = _kursCache[s]; return !p.kern && ((c ? c.kurs : p.einstand) * p.anzahl < 10 || boykottGrund(s)); });
  for (var i = 0; i < syms.length && n < 10; i++) {
    var p = d.positionen[syms[i]];
    if (!p) continue;
    try { var r = await orderAufgeben(syms[i], "verkauf", p.anzahl, "regel", boykottGrund(syms[i]) ? "Boykott-Liste (" + boykottGrund(syms[i]) + "): verkauft" : "Aufräumen: Kleinstposition unter $10"); if (!r.fehler) n++; } catch (e) {}
  }
  if (n) autoNotiz("Aufgeräumt: " + n + " Positionen verkauft (Kleinstpositionen unter $10 oder Firmen auf der Boykott-Liste). Das Geld steht wieder für sinnvolle Käufe bereit.");
  return n;
}

async function regelnPruefen() {
  var d = depot(), syms = Object.keys(d.positionen), meldungen = [];
  for (var i = 0; i < syms.length; i++) {
    var sym = syms[i], p = d.positionen[sym], k;
    if (p.kern) continue; // langfristige Halal-ETFs: kein Stop, kein Teilverkauf
    try { k = (await kursHolen(sym, true)).kurs; } catch (e) { continue; }
    p.hoch = Math.max(p.hoch || p.einstand, k);
    var s = stopBerechnen(sym, p), r;
    // Gewinnziel erreicht: Hälfte sichern (bei 1 Aktie: Stop enger ziehen)
    if (!p.teilVerkauft && k >= p.einstand * (1 + s.werte.ziel / 100)) {
      p.teilVerkauft = true;
      var haelfte = Math.floor(p.anzahl / 2 * 10000) / 10000;
      if (haelfte * k >= 1) {
        r = await orderAufgeben(sym, "verkauf", haelfte, "regel", "Gewinnziel +" + s.werte.ziel.toFixed(1) + " %: Hälfte gesichert");
        meldungen.push(sym + " Gewinnziel: " + r.text + " Rest läuft mit nachziehendem Stop weiter.");
      } else {
        meldungen.push(sym + " Gewinnziel erreicht: Stop wird enger nachgezogen.");
      }
      p = d.positionen[sym];
      if (!p) continue;
      s = stopBerechnen(sym, p);
    }
    p.stopKurs = s.stop;
    if (k <= s.stop) {
      var gewinn = s.stop >= p.einstand;
      r = await orderAufgeben(sym, "verkauf", p.anzahl, "regel",
        (gewinn ? "Nachziehender Stop: Gewinn gesichert" : "Stop-Loss") + " bei " + usd(k) + " (Stop " + usd(s.stop) + ")");
      meldungen.push(sym + " " + (gewinn ? "nachziehender Stop" : "Stop-Loss") + ": " + r.text);
    }
  }
  speichern();
  meldungen.forEach(autoNotiz);
  return meldungen;
}

function autoFrage() {
  var a = autoEinstellungen();
  return "Selbstständige Handelsrunde (" + new Date().toLocaleString("de-CH") + "). " +
    "Hol mit kandidaten_scannen die Kauf-Kandidaten (Aktien der Halal-Liste mit Kraft: im Plus, nahe am Tageshoch), prüfe Interessantes mit kurs_abfragen und schau mit depot_anzeigen ins Depot. Bevor du kaufst: Prüfe die 1 bis 2 besten Kandidaten mit trend_abfragen (nur kaufen, was auch über Wochen steigt) und nachrichten_abfragen (keine frischen schlechten Nachrichten). marktbild zeigt, welche Halal-Bereiche heute stark sind. " +
    "Regeln für gute Trades: Kauf nur mit dem Trend (Aktie im Plus, Kurs im oberen Teil der Tagesspanne) und nur Aktien, die deutlich stärker sind als der Markt (Halal-ETF " + VERGLEICH_ETF + "). Keine Position unter 1 % des Depots. Kein Gold und kein Silber in digitaler Form (Gold- und Silberfonds sind gesperrt, Gold nur physisch). Keine Firmen auf der Boykott-Liste (BDS-Ziele, Konsum-Boykott, Firmen aus Israel; das Programm sperrt sie ohnehin). Kein Kauf von Aktien, die heute fallen, und keine Aktie, die heute schon mehr als 4 % gestiegen ist (kein Hinterherlaufen, keine Impulskäufe). Kaufe strategisch: bevorzugt Aktien von deiner Merkliste, im Aufwärtstrend über Wochen (über dem 20- und 50-Tage-Schnitt), höchstens 20 % des Handelsgelds pro Branche. Jeder Kauf muss ausserdem die 20-Punkte-Prüfung des Programms bestehen; prüfe die Punkte vorher selbst mit trend_abfragen, sonst wird die Order abgelehnt. Lieber kein Trade als ein schlechter. Nicht nachkaufen, was im Depot im Minus liegt. Nicht zweimal dieselbe Aktie am selben Tag. In der letzten Stunde vor Börsenschluss in New York (ab 21:00 Schweizer Zeit) keine neuen Käufe. " +
    bilanzFuerKi() + " " + (typeof pilotKontextText === "function" ? pilotKontextText() + " " : "") +
    (typeof offeneBoersenText === "function" ? "Offene Börsen jetzt: " + offeneBoersenText() + ". Alle Kurse sind in US-Dollar umgerechnet; die Kandidaten kommen nur von offenen Börsen. Mit branchen_radar siehst du die stärksten Branchen und Börsen. " : "") +
    "Bruchteile sind erlaubt: Bei wenig Geld rechnest du anzahl = Betrag ÷ Kurs. " +
    "Handle, wenn deine Zuversicht mindestens " + a.zuversicht + " von 10 ist und es einen konkreten Grund aus den Kursdaten gibt" +
    (a.zuversicht <= 6 ? " (die Person will bewusst mutiger handeln: nutze auch mittlere Chancen, statt nur abzuwarten)" : "") + ". " +
    "Darunter: keine Order. Höchstens eine Order. Die Grösse passt das Programm an (höchstens 20 % des Bargelds und höchstens 1 % des Depots Risiko bis zum Stop). Gib im Feld zuversicht deine ehrliche Einschätzung an. " +
    "Das Programm schützt jede Position selbst: individueller Stop nach Schwankung (höchstens " + a.stop + " % Verlust), nachziehender Stop, ab " + a.ziel + " % Gewinn (bei bewegten Aktien mehr) wird die Hälfte gesichert. Jede Order kostet " + (gebuehrSatz() * 100).toFixed(2) + " % Gebühr: Kleine Gewinne lohnen sich darum nicht. " +
    "Willst du handeln, rufst du ZUERST order_aufgeben auf (konkretes Kürzel, Anzahl). Nur Hinschreiben führt keine Order aus. " +
    (typeof yuhAn === "function" && yuhAn() ? "ECHTGELD-MODUS (Yuh): Deine Order wird der Person als Vorschlag geschickt, sie kauft selbst in Yuh. Rechne mit dem Yuh-Geld (" + usd(yuh().bargeld) + "), höchstens 20 % davon. " : "") +
    "Schreib zum Schluss genau eine Zeile: „Entscheidung: Kauf KÜRZEL für x $ | Zuversicht: x/10 | Grund: …“ oder „Entscheidung: Keine Order | Zuversicht: x/10 | Grund: …“.";
}

async function autoRunde(test) {
  var a = autoEinstellungen();
  if (AUTO.laeuft || !istBesitzer()) return;
  if (!test && !a.an) return;
  if (!test && !(typeof weltBoerseOffen === "function" ? weltBoerseOffen() : boerseOffen())) return;
  AUTO.laeuft = true; AUTO.orders = 0;
  a.letzte = Date.now(); speichern();
  try {
    if (!depot().finnhubSchluessel) { autoNotiz("Übersprungen: Finnhub-Schlüssel fehlt."); return; }
    if (!depot().halalListe.length) { autoNotiz("Übersprungen: Halal-Liste ist leer."); return; }
    // Erst prüfen, ob Finnhub Kurse liefert. Sonst die Runde sparen (die KI würde nur „keine Daten“ melden).
    try { await finnhubTesten(); } catch (fx) { autoNotiz("Übersprungen, keine Kurse: " + fx.message); return; }
    // Feiertag: Die Uhr sagt „offen“, aber die Kurse sind alt. Dann nicht mit veralteten Kursen handeln.
    if (!test && boerseOffen() && FINNHUB_STATUS.stand && Date.now() - FINNHUB_STATUS.stand > 2 * 3600000) { autoNotiz("Übersprungen: Die Kurse sind nicht aktuell (Börse heute wohl geschlossen, z. B. Feiertag)."); return; }
    await regelnPruefen();
    // Massstab „stärker als der Markt“: der Halal-ETF SPUS, nur solange New York offen ist (sonst wäre es der Stand von gestern)
    if (boerseOffen()) { try { AUTO.markt = Number((await kursHolen(VERGLEICH_ETF, true)).aenderung) || 0; } catch (xm) { delete AUTO.markt; } } else delete AUTO.markt;
    await kleinstAufraeumen();
    var bremse0 = verlustBremse();
    if (bremse0) { autoNotiz(bremse0); return; }
    // Marktfilter: Ist der ganze Markt schwach, verlieren auch gute Aktien meist. Dann keine neuen Käufe.
    var breite = marktBreite();
    if (breite !== null && breite < 0.3) { autoNotiz("Markt heute schwach (nur " + Math.round(breite * 100) + " % der Aktien im Plus): keine neuen Käufe, Positionen sind geschützt."); return; }
    if (!test && boerseOffen() && 390 - boerseMinutenBisSchluss() < 15) { autoNotiz("Erste 15 Minuten nach Börsenbeginn: Die Kurse springen noch stark. Erst danach neue Käufe, Positionen sind geschützt."); return; }
    // Letzte Stunde vor Schluss: Momentum-Käufe bringen da im Schnitt nichts mehr (Gewinn-Suche, Nacht 2.12.2026)
    if (!test && boerseOffen() && boerseMinutenBisSchluss() < 60) { autoNotiz("Letzte Stunde vor Börsenschluss in New York: keine neuen Käufe mehr heute, Positionen sind geschützt."); return; }
    if ((typeof yuhAn === "function" && yuhAn() ? yuhVorschlaegeHeute("auto") : autoTradesHeute()) >= a.maxTrades) { autoNotiz("Höchstzahl Trades für heute erreicht. Nur Stop-Loss und Gewinnziel geprüft."); return; }
    if (!hatSchluessel()) { autoNotiz("Übersprungen: keine KI verbunden."); return; }
    var e = Z.einstellungen;
    // qualitaet „normal“: Gemini nimmt das schnelle Modell. Das kleine Gratis-Kontingent des klügsten Modells bleibt für Pläne.
    var chat = { id: "auto", anbieter: e.anbieter, modus: "trader", qualitaet: "normal", system: grundauftrag(e.kiName || STANDARD_NAME), nachrichten: [], kosten: 0 };
    var kontext = "<kontext>\n" + HALAL_ERINNERUNG + "\n" + MODI.trader.auftrag + "\n" + kontextFuerKi() + "\n</kontext>";
    var r = await autoFragen(chat, autoFrage(), kontext);
    if (r.fehler) { autoNotiz("Fehler: " + r.fehler); return; }
    var zeile = entscheidungZeile(r.text);
    // Die KI schreibt „Kaufen/Verkaufen“, hat die Order aber nicht aufgegeben: einmal nachhaken.
    if (!r.aktionen.length && willHandeln(zeile)) {
      var r2 = await autoFragen(chat, "Du hast „" + zeile + "“ geschrieben, aber order_aufgeben NICHT aufgerufen. Eine Entscheidung zählt nur, wenn die Order aufgegeben ist. " +
        "Ruf jetzt order_aufgeben auf (konkretes Kürzel von der Halal-Liste, anzahl = Betrag ÷ Kurs, Bruchteile erlaubt, höchstens 20 % des Bargelds). " +
        "Willst du doch nicht handeln, schreib „Entscheidung: Keine Order | Zuversicht: x/10 | Grund: …“.");
      if (!r2.fehler) { r.aktionen = r.aktionen.concat(r2.aktionen); zeile = entscheidungZeile(r2.text) || zeile; }
      if (!r.aktionen.length && willHandeln(zeile)) zeile += " (Die KI wollte handeln, hat aber trotz Nachfrage keine Order aufgegeben.)";
    }
    autoNotiz((r.aktionen.length ? r.aktionen.join(" ") + " " : "Keine Order. ") + zeile.trim());
  } catch (f) {
    autoNotiz("Fehler: " + (f && f.message ? f.message : f));
  } finally {
    AUTO.laeuft = false;
    if (typeof Depot !== "undefined" && document.querySelector("#tab-depot.aktiv")) Depot.zeigen();
  }
}

// Startkapital festlegen. Gibt false zurück, wenn schon gehandelt wurde und nicht neu gestartet werden darf.
function startkapitalSetzen(betrag, neuStartenErlaubt) {
  var d = depot();
  betrag = Math.round(Math.max(100, Number(betrag) || 0) * 100) / 100;
  if ((Object.keys(d.positionen).length || d.orders.length) && !neuStartenErlaubt) return false;
  d.start = betrag; d.bargeld = betrag; d.positionen = {}; d.orders = []; d.offen = []; delete d.vergleich; delete d.test;
  d.tageslimit = Math.max(100, Math.round(betrag * 0.2 / 10) * 10);
  speichern();
  return true;
}
// Plan: ETF-Anteil als Kern kaufen, Rest handelt die KI selbstständig. Gibt Text zurück.
async function planStarten(etfAnteil, fortschritt) {
  var d = depot(), meldungen = [];
  etfAnteil = Math.min(100, Math.max(0, Number(etfAnteil) || 0));
  d.plan = { etfAnteil: etfAnteil, datum: heuteISO() };
  if (etfAnteil > 0 && !kernPositionen().length) {
    var betrag = d.bargeld * etfAnteil / 100;
    for (var i = 0; i < HALAL_ETFS.length; i++) {
      var e = HALAL_ETFS[i], teil = betrag * e.anteil / 100;
      if (fortschritt) fortschritt("Kaufe " + e.symbol + " …");
      if (!aufHalalListe(e.symbol)) {
        await halalMehrereAufnehmen([e.symbol], "Halal-ETF", null, true);
        var h = aufHalalListe(e.symbol); if (h) { h.name = e.name; h.branche = "Halal-ETF (Scharia-geprüfter Fonds)"; }
      }
      try {
        var k = (await kursHolen(e.symbol, true)).kurs;
        var anzahl = Math.floor(teil / k / (1 + gebuehrSatz()) * 10000) / 10000;
        if (anzahl * k < 1) { meldungen.push(e.symbol + ": Betrag zu klein."); continue; }
        var r = await orderAufgeben(e.symbol, "kauf", anzahl, "ich", "Plan: Halal-ETF, langfristig halten");
        if (r.fehler) { meldungen.push(e.symbol + ": " + r.text); continue; }
        if (d.positionen[e.symbol]) d.positionen[e.symbol].kern = true;
        meldungen.push(e.symbol + " gekauft (" + usd(anzahl * k) + ").");
      } catch (x) { meldungen.push(e.symbol + ": " + (x && x.message ? x.message : x)); }
    }
  }
  var a = autoEinstellungen();
  a.an = etfAnteil < 100; a.letzte = 0; a.ausGewollt = false;
  if (a.an && !d.test && typeof testphaseStarten === "function") await testphaseStarten();
  speichern();
  autoNotiz(a.an ? "Plan gestartet: " + etfAnteil + " % Halal-ETFs, der Rest wird selbstständig gehandelt." : "Plan gestartet: 100 % Halal-ETFs, kein selbstständiger Handel.");
  return (meldungen.length ? meldungen.join(" ") + " " : "") + (a.an ? "Die KI handelt jetzt selbstständig mit " + usd(d.bargeld) + " Bargeld, sobald die US-Börse offen ist, auch wenn A&T geschlossen ist. Morgens und abends prüft sie alles neu. Die Testphase von 21 Tagen läuft." : "Alles liegt in Halal-ETFs.");
}

var AUTO_ZEITGRENZE = 6 * 60000;
// Eine Nachricht an die KI in der Handelsrunde; gibt Text, ausgeführte Orders und Fehler zurück.
async function autoFragen(chat, frage, kontext) {
  if (chat.anbieter === "gemini") chat.nachrichten.push({ role: "user", parts: (kontext ? [{ text: kontext }] : []).concat([{ text: frage }]) });
  else if (chat.anbieter === "lokal" || chat.anbieter === "abo") chat.nachrichten.push({ role: "user", content: (kontext ? kontext + "\n\n" : "") + frage });
  else chat.nachrichten.push({ role: "user", content: (kontext ? [{ type: "text", text: kontext }] : []).concat([{ type: "text", text: frage }]) });
  var r = { text: "", aktionen: [], fehler: "" };
  await new Promise(function (fertig0) {
    // Zeitgrenze: Hängt die KI, wäre die Runde nie fertig und der Schutz (Stop-Loss) würde nicht mehr geprüft.
    var erledigt = false, uhr, griff;
    function fertig() { if (erledigt) return; erledigt = true; clearTimeout(uhr); fertig0(); }
    uhr = setTimeout(function () {
      if (erledigt) return;
      r.fehler = "Die KI hat nach " + Math.round(AUTO_ZEITGRENZE / 60000) + " Minuten nicht geantwortet. Runde abgebrochen, der Schutz der Positionen läuft weiter.";
      try { if (griff && griff.stoppen) griff.stoppen(); } catch (e) { /* egal */ }
      fertig();
    }, AUTO_ZEITGRENZE);
    griff = antwortHolen(chat, {
      text: function (t) { if (!erledigt) r.text += t; }, status: function () {}, quelle: function () {},
      werkzeug: function (name, ergebnis) { if (name === "order_aufgeben") r.aktionen.push(ergebnis); },
      fertig: fertig, fehler: function (f) { if (!erledigt) r.fehler = f; fertig(); }
    });
  });
  return r;
}
function entscheidungZeile(text) {
  return ((text.match(/Entscheidung:[^\n]*/) || [""])[0] || text.replace(/\s+/g, " ").slice(-200)).trim();
}
// Steht in der Entscheidung ein Kauf oder Verkauf (und nicht „keine Order“)?
function willHandeln(zeile) {
  var e = (zeile.match(/Entscheidung:\s*([^|]*)/i) || ["", ""])[1].toLowerCase();
  return /kauf|verkauf|buy|sell/.test(e) && !/kein|nicht|no order|abwarten|halten/.test(e);
}

// Läuft, solange A&T offen ist: jede Minute prüfen, ob eine Runde fällig ist.
function autoTakt() {
  if (!istBesitzer()) return;
  var a = autoEinstellungen();
  if (typeof pilotSchritt === "function") pilotSchritt();
  if (!(typeof weltBoerseOffen === "function" ? weltBoerseOffen() : boerseOffen()) || !depot().finnhubSchluessel) return;
  // Scanner läuft, wenn selbstständig gehandelt wird oder das Depot offen ist
  if (a.an || document.querySelector("#tab-depot.aktiv")) scannerSchritt(35);
  if (a.an && Date.now() - a.letzte >= a.intervall * 60000) { autoRunde(false); return; }
  // Echte Positionen bei Yuh: Stop und Gewinnziel alle 2 Minuten prüfen, Verkauf vorschlagen
  if (typeof yuhAn === "function" && yuhAn() && Object.keys(yuh().positionen).length && Date.now() - YUH.letzte >= 120000) {
    YUH.letzte = Date.now();
    yuhPruefen().catch(function () {});
  }
  // Schutz (Stop, nachziehender Stop, Gewinnziel) für alle Positionen alle 2 Minuten
  if (!AUTO.laeuft && Object.keys(depot().positionen).length && Date.now() - AUTO.letzteRegel >= 120000) {
    AUTO.letzteRegel = Date.now();
    regelnPruefen().catch(function () {});
  }
}

/* ---------- Oberfläche: Depot-Tab und Überweisungen ---------- */

var Depot = (function () {
  var $ = function (s) { return document.querySelector(s); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function meldung(t) {
    var el = $("#toast"); el.textContent = t; el.classList.add("sichtbar");
    clearTimeout(meldung._t); meldung._t = setTimeout(function () { el.classList.remove("sichtbar"); }, 3000);
  }
  var kurse = {};

  async function kurseLaden() {
    var syms = Object.keys(depot().positionen).concat(depot().offen.map(function (o) { return o.symbol; })).concat([VERGLEICH_ETF]);
    for (var i = 0; i < syms.length; i++) {
      try { kurse[syms[i]] = (await kursHolen(syms[i])).kurs; } catch (e) { }
    }
  }

  // Start-Karte: Status, Betrag, Aufteilung, Start/Stopp
  var aboOk = null;
  function startZeigen() {
    var d = depot(), a = autoEinstellungen(), e = Z.einstellungen;
    var kiName = { abo: "Claude über dein Abo", lokal: "lokale KI", gemini: "Gemini", claude: "Claude (Schlüssel)" }[e.anbieter] || e.anbieter;
    var kiOk = hatSchluessel() && (e.anbieter !== "abo" || aboOk !== false);
    var kurseOk = !!d.finnhubSchluessel && (d.finnhubSchluessel !== KURSE_KI_GEHIRN || aboOk !== false);
    var offen = typeof weltBoerseOffen === "function" ? weltBoerseOffen() : boerseOffen();
    var zeilen = [
      [kiOk ? "ok" : "nein", kiOk ? "KI verbunden: " + kiName : (e.anbieter === "abo" ? "KI: Starte das KI-Gehirn auf dem Desktop." : "KI fehlt: unter „Ich“ einen KI-Zugang wählen.")],
      [kurseOk ? "ok" : "nein", kurseOk ? "Echte Kurse: " + (d.finnhubSchluessel === KURSE_KI_GEHIRN ? "über das KI-Gehirn" : "über Finnhub") : "Kurse fehlen: Starte das KI-Gehirn (oder trag unten einen Finnhub-Schlüssel ein)."],
      [d.halalListe.length ? "ok" : "nein", "Halal-Liste: " + d.halalListe.length.toLocaleString("de-CH") + " geprüfte Aktien und ETFs"],
      [offen ? "ok" : "warte", offen ? "Börsen offen: " + (typeof offeneBoersenText === "function" ? offeneBoersenText() : "New York") + ". Die KI handelt jetzt." : "Gerade ist keine Börse offen (Wochenende). Ab Sonntag früh handelt die KI wieder, zuerst in Asien und Riad."],
      [a.an ? "ok" : "warte", a.an ? "Autopilot an: Runde alle " + a.intervall + " Minuten bei offener Börse, auch wenn A&T geschlossen ist. Prüfung jeden Morgen und Abend." : "Selbstständiger Handel ist aus."]
    ];
    var pl = typeof pilot === "function" ? pilot() : null, tt = typeof testText === "function" ? testText() : "";
    if (a.an && pl && (pl.merkliste.length || pl.lehren.length)) zeilen.push(["ok", "Merkliste: " + (pl.merkliste.join(", ") || "leer") + (pl.plan ? ". Plan: " + pl.plan : "") + (pl.lehren.length ? " · " + pl.lehren.length + " Lehren gelernt" : "")]);
    if (tt) zeilen.push([testAuswertung().fertig ? (testAuswertung().bereit ? "ok" : "nein") : "warte", tt]);
    $("#start-status").innerHTML = zeilen.map(function (z) { return "<li class='" + z[0] + "'><span class='zeichen'>" + ({ ok: "✓", nein: "✗", warte: "…" })[z[0]] + "</span><span>" + esc(z[1]) + "</span></li>"; }).join("");
    if (document.activeElement !== $("#s-betrag")) $("#s-betrag").value = d.start;
    $("#s-plan").innerHTML = "Mit " + usd(d.start) + ": höchstens <strong>" + usd(d.start * 0.2) + "</strong> pro Kauf (20 %), höchstens <strong>" + usd(d.start * RISIKO_PRO_TRADE) +
      "</strong> Verlust pro Trade bis zum Stop (1 %), die KI kauft höchstens für <strong>" + usd(d.tageslimit) + "</strong> pro Tag.";
    if (!$("#s-etf").dataset.gesetzt) { $("#s-etf").value = d.plan ? d.plan.etfAnteil : 60; $("#s-etf").dataset.gesetzt = "1"; }
    var etf = Number($("#s-etf").value), basis = kernPositionen().length ? null : d.bargeld, html = "";
    $("#s-etf-wert").textContent = etf + " %";
    HALAL_ETFS.forEach(function (x) {
      html += "<li class='buchung'><span class='wachsen'><strong>" + x.symbol + "</strong> · " + esc(x.text) + "<br><span class='leise klein-text'>" + esc(x.name) + ", langfristig halten</span></span><strong>" +
        (basis !== null ? usd(basis * etf / 100 * x.anteil / 100) : (d.positionen[x.symbol] ? "gekauft" : "–")) + "</strong></li>";
    });
    html += "<li class='buchung'><span class='wachsen'><strong>KI-Handel</strong> · Halal-Aktien mit Kraft (Scanner), die KI kauft und verkauft selbst<br><span class='leise klein-text'>mit Stop-Loss, nachziehendem Stop und Gewinnziel</span></span><strong>" +
      usd(basis !== null ? basis * (100 - etf) / 100 : d.bargeld) + "</strong></li>";
    $("#s-aufteilung").innerHTML = html;
    var k = $("#s-start");
    k.classList.toggle("stopp", a.an);
    k.textContent = a.an ? "■ Selbstständigen Handel stoppen" : (kernPositionen().length || etf === 0 ? "▶ Selbstständigen Handel starten" : "▶ Plan starten: ETFs kaufen und KI handeln lassen");
  }

  function zeigen() {
    var d = depot();
    startZeigen();
    $("#depot-hinweis").classList.toggle("versteckt", d.hinweisGesehen);
    $("#d-finnhub").value = d.finnhubSchluessel || "";
    $("#d-limit").value = d.tageslimit;
    $("#d-gebuehr").value = d.gebuehr;
    $("#d-start").value = d.start;
    var wertPos = 0;
    var syms = Object.keys(d.positionen);
    syms.forEach(function (s) { wertPos += (kurse[s] || d.positionen[s].einstand) * d.positionen[s].anzahl; });
    var gesamt = d.bargeld + wertPos, erg = gesamt - d.start;
    bilanzZeigen(gesamt);
    if (typeof cockpitZeigen === "function") { try { cockpitZeigen(gesamt); } catch (e) {} }
    $("#depot-kacheln").innerHTML =
      "<div class='karte kachel'><div class='leise klein-text'>Gesamtwert (Spielgeld)</div><div class='gross'>" + usd(gesamt) + "</div><div class='leise klein-text'>Start " + usd(d.start) + "</div></div>" +
      "<div class='karte kachel'><div class='leise klein-text'>Ergebnis</div><div class='gross " + (erg >= 0 ? "plus" : "minus") + "'>" + usd(erg) + "</div><div class='leise klein-text'>" + (d.start ? (erg / d.start * 100).toFixed(2).replace("-", "−") + " %" : "") + "</div></div>" +
      "<div class='karte kachel'><div class='leise klein-text'>Bargeld</div><div class='gross'>" + usd(d.bargeld) + "</div><div class='leise klein-text'>Heute automatisch: " + usd(heuteAutomatisch()) + " von " + usd(d.tageslimit) + "</div></div>";

    var ul = $("#depot-positionen");
    ul.innerHTML = syms.length ? "" : "<li class='leise'>Noch keine Aktien. Kaufe unten oder sag dem Mentor, was er tun soll.</li>";
    syms.forEach(function (s) {
      var p = d.positionen[s], k = kurs(s, p), w = k * p.anzahl, e = w - p.einstand * p.anzahl;
      var li = document.createElement("li"); li.className = "buchung";
      var sb = stopBerechnen(s, p), stopK = p.stopKurs || sb.stop;
      li.innerHTML = "<span class='datum'><strong>" + esc(s) + "</strong></span><span class='wachsen'>" + anzahlText(p.anzahl) + " × " + usd(k) + "<br><span class='leise klein-text'>Einstand " + usd(p.einstand) +
        (p.kern ? " · Halal-ETF, langfristig (kein Stop, die KI verkauft ihn nicht)</span></span>" :
        " · Stop " + usd(stopK) + (stopK >= p.einstand ? " (ohne Verlust)" : "") + (p.teilVerkauft ? " · Hälfte gesichert" : "") +
        "<br>Schwankung ca. " + sb.werte.schwankung.toFixed(1) + " %/Tag · Ziel +" + sb.werte.ziel.toFixed(1) + " %</span></span>") + "<strong class='" + (e >= 0 ? "plus" : "minus") + "'>" + usd(w) + "<br><span class='klein-text'>" + (e >= 0 ? "+" : "") + usd(e) + "</span></strong>";
      ul.appendChild(li);
    });

    var off = $("#depot-offen");
    $("#depot-offen-karte").classList.toggle("versteckt", !d.offen.length);
    off.innerHTML = "";
    d.offen.forEach(function (o) {
      var li = document.createElement("li");
      li.innerHTML = "<span class='wachsen'><strong>" + (o.seite === "kauf" ? "Kauf " : "Verkauf ") + o.anzahl + " " + esc(o.symbol) + "</strong> zu ca. " + usd(o.kurs) + " = " + usd(o.kurs * o.anzahl) +
        (o.begruendung ? "<br><span class='leise klein-text'>" + esc(o.begruendung) + "</span>" : "") + "</span>" +
        "<button class='knopf klein'>Ausführen</button><button class='mini' title='Ablehnen'>✕</button>";
      var k = li.querySelectorAll("button");
      k[0].onclick = async function () {
        this.disabled = true;
        d.offen = d.offen.filter(function (x) { return x !== o; }); speichern();
        try { var r = await orderAufgeben(o.symbol, o.seite, o.anzahl, "ich", o.begruendung); meldung(r.text); } catch (e) { meldung(e.message); }
        zeigen();
      };
      k[1].onclick = function () { d.offen = d.offen.filter(function (x) { return x !== o; }); speichern(); meldung("Order abgelehnt."); zeigen(); };
      off.appendChild(li);
    });

    // Order-Auswahl: nur Aktien mit Kurs (US-Börse) plus Positionen zum Verkaufen
    var sel = $("#o-symbol"), vorher = sel.value;
    var handelbar = d.halalListe.filter(function (h) { return kursMoeglich(h.symbol) && !istGesperrt(h.symbol); })
      .map(function (h) { return h.symbol; }).concat(syms).filter(function (x, i, a) { return a.indexOf(x) === i; }).sort();
    sel.innerHTML = handelbar.length ? handelbar.map(function (x) { var l = landVon(x); return "<option value='" + esc(x) + "'>" + esc(x) + (l !== "US" ? " · " + esc(landName(l)) : "") + "</option>"; }).join("") : "<option value=''>Zuerst Halal-Liste füllen</option>";
    if (vorher && handelbar.indexOf(vorher) !== -1) sel.value = vorher;

    halalListeZeigen();
    fondsZeigen();
    yuhZeigen();

    var a = autoEinstellungen();
    $("#auto-an").checked = !!a.an;
    $("#auto-intervall").value = String(a.intervall);
    $("#auto-stop").value = a.stop;
    $("#auto-ziel").value = a.ziel;
    $("#auto-max").value = a.maxTrades;
    $("#auto-zuversicht").value = String(a.zuversicht);
    var offen = boerseOffen();
    $("#auto-status").textContent = (a.an ? "An" : "Aus") + " · US-Börse " + (offen ? "offen" : "geschlossen (offen Mo bis Fr, 15:30 bis 22:00 Schweizer Zeit)") +
      " · Heute selbstständig: " + autoTradesHeute() + " von " + a.maxTrades + " Trades" +
      (a.an && offen ? " · nächste Runde in etwa " + Math.max(0, Math.ceil((a.letzte + a.intervall * 60000 - Date.now()) / 60000)) + " Min." : "") +
      (Z.einstellungen.anbieter === "gemini" ? " · Tipp: Mit Gemini verbraucht jede Runde Gratis-Anfragen, die lokale KI hat kein Limit." : "");
    var pl = $("#auto-protokoll");
    var eintraege = a.protokoll.slice(-12).reverse();
    pl.innerHTML = eintraege.length ? "" : "<li class='leise'>Noch keine Runde.</li>";
    eintraege.forEach(function (x) {
      var li = document.createElement("li"); li.className = "buchung";
      li.innerHTML = "<span class='leise datum'>" + esc(new Date(x.zeit).toLocaleTimeString("de-CH", { hour: "2-digit", minute: "2-digit" })) + "</span><span class='wachsen klein-text'>" + esc(x.text) + "</span>";
      pl.appendChild(li);
    });

    var frisch = scannerFrisch().length;
    $("#scanner-fehler").textContent = FINNHUB_STATUS.fehler && Date.now() - FINNHUB_STATUS.zeit < 30 * 60000 ? "Problem: " + FINNHUB_STATUS.fehler : "";
    $("#scanner-stand").textContent = frisch ? frisch + " von " + d.halalListe.length + " Aktien geprüft" + (SCANNER.letzte ? ", zuletzt vor " + Math.max(0, Math.round((Date.now() - SCANNER.letzte) / 60000)) + " Min." : "") +
      ". Der Scanner läuft, solange das Depot offen ist oder selbstständig gehandelt wird." : "Noch keine Daten. Tipp auf „Jetzt scannen“ (braucht den Finnhub-Schlüssel).";
    var sl = $("#scanner-liste");
    sl.innerHTML = "";
    kandidaten(10).forEach(function (k) {
      var li = document.createElement("li"); li.className = "buchung";
      li.innerHTML = "<span class='datum'><strong>" + esc(k.symbol) + "</strong></span><span class='wachsen klein-text'>" + usd(k.kurs) + " · Spanne " + k.spanne.toFixed(1) + " %</span><strong class='" + (k.aenderung >= 0 ? "plus" : "minus") + "'>" + (k.aenderung >= 0 ? "+" : "−") + Math.abs(k.aenderung).toFixed(2) + " %</strong>";
      sl.appendChild(li);
    });

    var ol = $("#depot-orders");
    var letzte = d.orders.slice(-15).reverse();
    ol.innerHTML = letzte.length ? "" : "<li class='leise'>Noch keine Orders.</li>";
    letzte.forEach(function (o) {
      var li = document.createElement("li"); li.className = "buchung";
      li.innerHTML = "<span class='leise datum'>" + esc(o.zeit.slice(5, 10).split("-").reverse().join(".")) + "</span><span class='wachsen'>" + (o.seite === "kauf" ? "Kauf " : "Verkauf ") + o.anzahl + " " + esc(o.symbol) + " · " + ({ ki: "<em class='marke-klein mittel'>KI</em>", auto: "<em class='marke-klein mittel'>Auto</em>", regel: "<em class='marke-klein schlecht'>Stop/Ziel</em>" }[o.quelle] || "<em class='marke-klein gut'>du</em>") +
        (o.begruendung ? "<br><span class='leise klein-text'>" + esc(o.begruendung) + "</span>" : "") + "</span><strong>" + usd(o.wert) + "</strong>";
      ol.appendChild(li);
    });
  }
  function kurs(s, p) { return kurse[s] || p.einstand; }

  // Bilanz der abgeschlossenen Trades und Vergleich mit einfachem Halten eines Halal-ETF
  function bilanzZeigen(gesamt) {
    var d = depot(), b = handelsBilanz(), g = b.gesamt, a = b.auto;
    var allesGeladen = Object.keys(d.positionen).every(function (s) { return kurse[s]; });
    if (!d.vergleich && kurse[VERGLEICH_ETF] && allesGeladen) { d.vergleich = { kurs: kurse[VERGLEICH_ETF], wert: gesamt, zeit: new Date().toISOString() }; speichern(); }
    var zeile = function (t, w, klasse) { return "<li class='buchung'><span class='wachsen'>" + t + "</span><strong class='" + (klasse || "") + "'>" + w + "</strong></li>"; };
    var html = "";
    if (!g.anzahl) html += "<p class='leise klein-text'>Noch keine abgeschlossenen Trades. Sobald Aktien verkauft werden (auch per Stop oder Gewinnziel), steht hier, ob es sich lohnt.</p>";
    else {
      html += "<ul class='liste'>" +
        zeile("Abgeschlossene Trades", g.anzahl + " (" + g.gewinner + " mit Gewinn, " + g.verlierer + " mit Verlust)") +
        zeile("Trefferquote", g.quote.toFixed(0) + " %") +
        zeile("Ergebnis aller Verkäufe (nach Gebühren)", (g.summe >= 0 ? "+" : "") + usd(g.summe), g.summe >= 0 ? "plus" : "minus") +
        zeile("Ø Gewinn / Ø Verlust", usd(g.schnittGewinn) + " / " + usd(g.schnittVerlust)) +
        zeile("Profit-Faktor (über 1 = es lohnt sich)", faktorText(g.faktor), g.faktor >= 1 ? "plus" : "minus") +
        zeile("Bezahlte Gebühren", usd(b.gebuehren)) +
        (a.anzahl && a.anzahl !== g.anzahl ? zeile("Davon selbstständig (KI)", a.anzahl + " Trades, " + (a.summe >= 0 ? "+" : "") + usd(a.summe) + ", Profit-Faktor " + faktorText(a.faktor), a.summe >= 0 ? "plus" : "minus") : "") +
        "</ul>";
    }
    if (d.vergleich && kurse[VERGLEICH_ETF]) {
      var depotProz = (gesamt / d.vergleich.wert - 1) * 100, etfProz = (kurse[VERGLEICH_ETF] / d.vergleich.kurs - 1) * 100;
      var seit = new Date(d.vergleich.zeit).toLocaleDateString("de-CH");
      html += "<p class='klein-text'><strong>Vergleich seit " + esc(seit) + ":</strong> Depot " + (depotProz >= 0 ? "+" : "") + depotProz.toFixed(2) + " % · einfach den Halal-ETF " + VERGLEICH_ETF + " halten " + (etfProz >= 0 ? "+" : "") + etfProz.toFixed(2) + " %. " +
        (Math.abs(depotProz - etfProz) < 0.05 ? "Gleich gut." : depotProz > etfProz ? "Das Handeln schlägt das einfache Halten." : "Einfaches Halten wäre bisher besser gewesen.") + "</p>";
    } else html += "<p class='leise klein-text'>Der Vergleich mit dem Halal-ETF " + VERGLEICH_ETF + " startet, sobald Kurse geladen sind (Finnhub-Schlüssel nötig).</p>";
    $("#depot-bilanz").innerHTML = html;
  }

  function verbinden() {
    $("#auto-an").onchange = function () {
      var a = autoEinstellungen();
      if (this.checked && !confirm("Selbstständigen Handel einschalten? A&T handelt dann ohne Rückfrage bis zu deinem Tageslimit, den ganzen Börsentag, auch wenn A&T geschlossen ist.")) { this.checked = false; return; }
      a.an = this.checked; a.ausGewollt = !a.an; if (a.an) a.letzte = 0; speichern();
      autoNotiz(a.an ? "Selbstständiger Handel eingeschaltet." : "Selbstständiger Handel ausgeschaltet.");
      zeigen();
    };
    $("#auto-intervall").onchange = function () { autoEinstellungen().intervall = Number(this.value) || 30; speichern(); zeigen(); };
    $("#auto-stop").onchange = function () { autoEinstellungen().stop = Math.min(50, Math.max(0.5, parseFloat(this.value) || 3)); speichern(); zeigen(); };
    $("#auto-ziel").onchange = function () { autoEinstellungen().ziel = Math.min(100, Math.max(0.5, parseFloat(this.value) || 5)); speichern(); zeigen(); };
    $("#auto-zuversicht").onchange = function () { autoEinstellungen().zuversicht = Math.min(10, Math.max(3, parseInt(this.value, 10) || 5)); speichern(); zeigen(); };
    $("#auto-max").onchange = function () { autoEinstellungen().maxTrades = Math.min(20, Math.max(0, parseInt(this.value, 10) || 0)); speichern(); zeigen(); };
    $("#auto-jetzt").onclick = async function () {
      this.disabled = true; meldung("Runde läuft …");
      await autoRunde(true);
      this.disabled = false; meldung("Runde fertig. Siehe Protokoll."); zeigen();
    };
    setInterval(autoTakt, 60000);
    aboPruefen().then(function (p) { aboOk = p.ok; if (document.querySelector("#tab-depot.aktiv")) startZeigen(); });
    $("#s-etf").oninput = startZeigen;
    $("#s-betrag-ok").onclick = function () {
      var b = parseFloat($("#s-betrag").value);
      if (!(b >= 100)) { meldung("Bitte mindestens 100 $ eingeben."); return; }
      if (!startkapitalSetzen(b, false)) {
        if (!confirm("Depot mit " + usd(b) + " neu starten? Positionen und Orders im Übungs-Depot werden gelöscht, die Halal-Liste bleibt.")) return;
        startkapitalSetzen(b, true);
      }
      meldung("Startkapital: " + usd(depot().start) + ". Die KI kauft höchstens für " + usd(depot().tageslimit) + " pro Tag.");
      zeigen();
    };
    $("#s-start").onclick = async function () {
      var a = autoEinstellungen(), k = this;
      if (a.an) { a.an = false; a.ausGewollt = true; speichern(); autoNotiz("Selbstständiger Handel ausgeschaltet."); meldung("Selbstständiger Handel gestoppt."); zeigen(); return; }
      if (!hatSchluessel()) { meldung("Zuerst eine KI verbinden: Starte das KI-Gehirn oder wähle unter „Ich“ einen KI-Zugang."); return; }
      if (!depot().finnhubSchluessel) { meldung("Für echte Kurse das KI-Gehirn starten (oder unten einen Finnhub-Schlüssel eintragen)."); return; }
      var etf = Number($("#s-etf").value);
      if (!confirm((kernPositionen().length || etf === 0 ? "" : etf + " % des Bargelds gehen in Halal-ETFs (langfristig). ") + (etf < 100 ? "Mit dem Rest handelt die KI selbstständig, ohne Rückfrage bis zum Tageslimit, den ganzen Börsentag, auch wenn A&T geschlossen ist. " : "") + "Starten?")) return;
      k.disabled = true;
      try { var t = await planStarten(etf, function (x) { $("#s-info").textContent = x; }); $("#s-info").textContent = t; meldung(t); }
      catch (x) { $("#s-info").textContent = "Fehler: " + (x && x.message ? x.message : x); }
      k.disabled = false;
      await kurseLaden(); zeigen();
    };
    $("#depot-hinweis-ok").onclick = function () { depot().hinweisGesehen = true; speichern(); zeigen(); };
    async function schluesselTesten() {
      var info = $("#d-finnhub-info");
      if (!depot().finnhubSchluessel) { info.className = "klein-text minus"; info.textContent = "Noch kein Schlüssel eingetragen."; return; }
      info.className = "klein-text leise"; info.textContent = "Teste …";
      try { info.className = "klein-text plus"; info.textContent = await finnhubTesten(); SCANNER.ohneKurs = {}; }
      catch (e) { info.className = "klein-text minus"; info.textContent = e.message; }
    }
    $("#d-finnhub").onchange = function () { var k = finnhubSchluesselSauber(this.value); this.value = k; depot().finnhubSchluessel = k; _kursCache = {}; speichern(); meldung("Finnhub-Schlüssel gespeichert."); schluesselTesten(); aktualisieren(); };
    $("#d-finnhub-test").onclick = schluesselTesten;
    $("#d-limit").onchange = function () { depot().tageslimit = Math.max(0, parseFloat(this.value) || 0); speichern(); zeigen(); };
    $("#d-gebuehr").onchange = function () { var g = parseFloat(String(this.value).replace(",", ".")); depot().gebuehr = isFinite(g) ? Math.min(5, Math.max(0, g)) : 0.5; speichern(); zeigen(); };
    $("#d-zuruecksetzen").onclick = function () {
      var start = Math.max(100, parseFloat($("#d-start").value) || 10000);
      if (!confirm("Übungs-Depot mit " + usd(start) + " Spielgeld neu starten? Positionen und Orders werden gelöscht, die Halal-Liste bleibt.")) return;
      var d = depot(); d.start = start; d.bargeld = start; d.positionen = {}; d.orders = []; d.offen = []; delete d.vergleich; speichern(); zeigen();
    };
    $("#d-aktualisieren").onclick = aktualisieren;
    $("#scanner-jetzt").onclick = async function () {
      this.disabled = true; meldung("Scanne " + Math.min(35, depot().halalListe.length) + " Aktien …");
      await scannerSchritt(35);
      this.disabled = false; zeigen();
    };
    $("#order-form").onsubmit = async function (ev) {
      ev.preventDefault();
      var knopf = this.querySelector("button"); knopf.disabled = true;
      try {
        var r = await orderAufgeben($("#o-symbol").value, $("#o-seite").value, Number($("#o-anzahl").value), "ich", "von Hand");
        meldung(r.text);
      } catch (e) { meldung(e.message); }
      knopf.disabled = false;
      await kurseLaden(); zeigen();
    };
    var gefunden = null;
    function aufzaehlen(a) { return a.length > 15 ? a.slice(0, 15).join(", ") + " und " + (a.length - 15).toLocaleString("de-CH") + " weitere" : a.join(", "); }
    function mehrereMelden(r) {
      var t = r.neu.length.toLocaleString("de-CH") + (r.neu.length === 1 ? " Aktie" : " Aktien") + " aufgenommen" + (r.neu.length ? ": " + aufzaehlen(r.neu) : "") + ".";
      if (r.verboten.length) t += " Nicht aufgenommen (verbotene Branche): " + aufzaehlen(r.verboten) + ".";
      if (r.schon.length) t += " Schon auf der Liste: " + (r.schon.length > 15 ? r.schon.length.toLocaleString("de-CH") + " Aktien" : r.schon.join(", ")) + ".";
      if (r.ohneDaten.length) t += " Ohne Branchenprüfung (Finnhub-Schlüssel fehlt oder keine Daten): " + aufzaehlen(r.ohneDaten) + ".";
      var info = $("#h-info"); info.className = "klein-text"; info.textContent = t;
      zeigen();
    }
    ["#h-region", "#h-land", "#h-nurkurs"].forEach(function (id) { $(id).onchange = function () { if (id === "#h-region") $("#h-land").value = ""; halalListeZeigen(); }; });
    var suchTimer = null;
    $("#h-suche").oninput = function () { clearTimeout(suchTimer); suchTimer = setTimeout(halalListeZeigen, 200); };
    $("#fonds-anzahl").onchange = fondsZeigen;
    $("#yuh-an").onchange = function () {
      var y = yuh();
      if (this.checked && !(y.bargeld > 0)) { meldung("Trag zuerst ein, wie viel Geld bei Yuh für A&T verfügbar ist."); this.checked = false; $("#yuh-geld").focus(); return; }
      if (this.checked && !confirm("Echtgeld-Vorschläge für Yuh einschalten?\n\nDer Mentor und der selbstständige Handel kaufen dann nicht mehr im Übungs-Depot, sondern schlagen dir echte Käufe vor. Du entscheidest jedes Mal selbst in der Yuh-App. Echtes Geld kann verloren gehen.")) { this.checked = false; return; }
      y.an = this.checked; speichern(); zeigen();
      meldung(y.an ? "Echtgeld-Vorschläge für Yuh sind an." : "Echtgeld-Vorschläge aus. Der Mentor handelt wieder im Übungs-Depot.");
    };
    $("#yuh-geld").onchange = function () { yuh().bargeld = Math.max(0, Math.round((parseFloat(String(this.value).replace(",", ".")) || 0) * 100) / 100); speichern(); zeigen(); };
    $("#yuh-melden").onclick = async function () { $("#yuh-info").textContent = await yuhBenachrichtigungenErlauben(); };
    $("#fonds-form").onsubmit = async function (ev) {
      ev.preventDefault();
      var betrag = Number($("#fonds-betrag").value), anzahl = Number($("#fonds-anzahl").value);
      var teile = fondsZusammenstellen(anzahl);
      if (!teile.length) { meldung("Zuerst die Halal-Liste füllen."); return; }
      if (!depot().finnhubSchluessel) { meldung("Für Kurse braucht der Fonds den Finnhub-Schlüssel (Einstellungen unten)."); return; }
      if (!confirm("A&T Welt-Halal-Fonds kaufen?\n\n" + usd(betrag) + " verteilt auf " + teile.length + " Aktien aus " +
        Object.keys(teile.reduce(function (o, t) { o[t.region] = 1; return o; }, {})).join(", ") + ".\nSpielgeld im Übungs-Depot.")) return;
      var knopf = this.querySelector("button"); knopf.disabled = true;
      var r = await fondsKaufen(betrag, anzahl, function (i, n) { $("#fonds-info").textContent = "Kaufe " + i + " von " + n + " …"; });
      $("#fonds-info").textContent = r.text; knopf.disabled = false;
      await kurseLaden(); zeigen();
    };
    $("#h-startliste").onclick = async function () {
      var L = HALAL_STARTLISTE;
      if (!confirm("Weltliste übernehmen?\n\n" + L.symbole.length + " Halal-Aktien aus schariakonformen Fonds und offiziellen Scharia-Listen (Stand " + HALAL_WELT.stand + "):\n- " + HALAL_WELT.quellen.join("\n- ") +
        "\n\nDie Listen werden regelmässig nach Scharia-Regeln geprüft. Die Bewertung einzelner Aktien kann sich ändern: Prüfe sie ab und zu in Zoya oder Musaffa.")) return;
      var knopf = this; knopf.disabled = true;
      $("#h-info").className = "klein-text leise"; $("#h-info").textContent = "Nehme auf …";
      var r = await halalMehrereAufnehmen(L.symbole.filter(function (x) { return (depot().halalEntfernt || []).indexOf(x) === -1; }), L.quelle, null, true);
      depot().startlisteVersion = L.version; speichern();
      knopf.disabled = false;
      mehrereMelden(r);
    };
    $("#halal-form").onsubmit = async function (ev) {
      ev.preventDefault();
      // Mehrere Kürzel auf einmal (mit Komma oder Leerzeichen getrennt)
      var teile = $("#h-symbol").value.split(/[\s,;]+/).map(symbolSauber).filter(Boolean);
      if (teile.length > 1) {
        if (!depot().finnhubSchluessel) {
          $("#h-info").className = "klein-text minus";
          $("#h-info").textContent = "Für eigene Kürzel braucht A&T den Finnhub-Schlüssel, um die Branche zu prüfen (Einstellungen weiter unten). Ohne Schlüssel geht nur die geprüfte Startliste.";
          return;
        }
        if (!confirm(teile.length + " Aktien prüfen und aufnehmen?\n" + teile.join(", ") + "\n\nVerbotene Branchen werden automatisch weggelassen. Mit OK bestätigst du, dass du die übrigen geprüft hast.")) return;
        var r = await halalMehrereAufnehmen(teile, "von Hand");
        $("#h-symbol").value = "";
        mehrereMelden(r);
        return;
      }
      var s = symbolSauber($("#h-symbol").value), info = $("#h-info");
      gefunden = null;
      $("#h-bestaetigen").classList.add("versteckt");
      if (!s) return;
      if (aufHalalListe(s)) { info.textContent = s + " ist schon auf der Liste."; return; }
      info.className = "klein-text leise"; info.textContent = "Prüfe " + s + " …";
      try {
        var f = await firmaHolen(s);
        if (f.verboten) { info.className = "klein-text minus"; info.textContent = f.name + " (" + f.branche + "): Diese Branche ist nicht halal. Kann nicht aufgenommen werden."; return; }
        gefunden = { symbol: s, name: f.name, branche: f.branche };
        info.className = "klein-text";
        info.textContent = f.name + " · Branche: " + (f.branche || "unbekannt") + (f.pruefen ? " · Achtung: Branche genau prüfen." : "") +
          " Prüfe Schulden, Zinseinnahmen und Produkte (z. B. mit Zoya oder Musaffa) und bestätige dann.";
        $("#h-bestaetigen").classList.remove("versteckt");
      } catch (e) { info.className = "klein-text minus"; info.textContent = e.message; }
    };
    $("#h-bestaetigen").onclick = function () {
      if (!gefunden) return;
      gefunden.datum = heuteISO();
      depot().halalListe.push(gefunden); speichern();
      $("#h-info").textContent = gefunden.symbol + " aufgenommen.";
      $("#h-symbol").value = ""; gefunden = null; this.classList.add("versteckt");
      zeigen();
    };
  }
  async function aktualisieren() { await kurseLaden(); zeigen(); }

  /* Echtgeld mit Yuh: Vorschläge, echte Positionen, Ergebnis */
  function yuhZeigen() {
    if (typeof yuh !== "function") return;
    var y = yuh(), offen = yuhOffen();
    $("#yuh-an").checked = !!y.an;
    if (document.activeElement !== $("#yuh-geld")) $("#yuh-geld").value = y.bargeld || "";
    var vl = $("#yuh-vorschlaege"); vl.innerHTML = offen.length ? "" : "<li class='leise klein-text'>" + (y.an ? "Kein offener Vorschlag. A&T meldet sich, sobald es etwas gibt." : "Schalte oben die Echtgeld-Vorschläge ein.") + "</li>";
    offen.slice().reverse().forEach(function (v) {
      var li = document.createElement("li"); li.className = "vorschlag " + v.seite;
      var rest = v.seite === "kauf" ? Math.max(0, Math.ceil((Date.parse(v.zeit) + YUH_GUELTIG_MIN * 60000 - Date.now()) / 60000)) : null;
      li.innerHTML = "<span class='wachsen'><strong>" + (v.seite === "kauf" ? "KAUFEN" : "VERKAUFEN") + " in Yuh: " + esc(v.symbol) + "</strong> " + esc(v.name) +
        "<br>" + anzahlText(v.anzahl) + " Stück ≈ " + usd(v.betrag) + " (Kurs " + usd(v.kurs) + ")" +
        (v.stop ? "<br><span class='klein-text'>Stop " + usd(v.stop) + " · Ziel " + usd(v.ziel) + "</span>" : "") +
        "<br><span class='leise klein-text'>" + esc(v.grund) + (v.zuversicht ? " · Zuversicht " + v.zuversicht + "/10" : "") + (rest !== null ? " · gültig noch " + rest + " Min." : "") + "</span></span>" +
        "<div class='knoepfe'><button class='chip' data-a='kopieren'>" + esc(v.symbol) + " 📋</button><button class='knopf klein' data-a='ja'>" + (v.seite === "kauf" ? "Gekauft" : "Verkauft") + "</button>" +
        "<button class='knopf klein zart' data-a='nein'>Ablehnen</button>" + (v.seite === "kauf" ? "<button class='knopf klein zart' data-a='fehlt'>Gibt es bei Yuh nicht</button>" : "") + "</div>";
      li.querySelector("[data-a=kopieren]").onclick = function () { kopieren(v.symbol); };
      li.querySelector("[data-a=ja]").onclick = function () {
        var n = prompt("Wie viele Stück hast du in Yuh " + (v.seite === "kauf" ? "gekauft" : "verkauft") + "? (Bruchteile mit Punkt, z. B. 0.25)", anzahlText(v.anzahl).replace(/[’']/g, ""));
        if (n === null) return;
        var k = prompt("Zu welchem Kurs pro Aktie in USD (steht in Yuh bei der Ausführung)?", String(v.kurs));
        if (k === null) return;
        meldung(yuhBestaetigen(v.id, parseFloat(String(n).replace(",", ".")), parseFloat(String(k).replace(",", "."))));
        zeigen();
      };
      li.querySelector("[data-a=nein]").onclick = function () { yuhAblehnen(v.id, false); meldung("Vorschlag abgelehnt."); zeigen(); };
      var f = li.querySelector("[data-a=fehlt]");
      if (f) f.onclick = function () { yuhAblehnen(v.id, true); meldung(v.symbol + " wird nicht mehr vorgeschlagen."); zeigen(); };
      vl.appendChild(li);
    });
    var pl = $("#yuh-positionen"), syms = Object.keys(y.positionen);
    pl.innerHTML = syms.length ? "" : "<li class='leise klein-text'>Noch keine. Sie erscheinen hier, wenn du einen Kauf bestätigst.</li>";
    syms.forEach(function (s) {
      var p = y.positionen[s], k = p.letzterKurs || p.einstand, w = k * p.anzahl, e = w - p.einstand * p.anzahl, sb = stopBerechnen(s, p);
      var li = document.createElement("li"); li.className = "buchung";
      li.innerHTML = "<span class='datum'><strong>" + esc(s) + "</strong></span><span class='wachsen'>" + anzahlText(p.anzahl) + " × " + usd(k) +
        "<br><span class='leise klein-text'>Einstand " + usd(p.einstand) + " · Stop " + usd(p.stopKurs || sb.stop) + (p.signal ? " · Verkauf vorgeschlagen" : "") + "</span></span>" +
        "<strong class='" + (e >= 0 ? "plus" : "minus") + "'>" + usd(w) + "<br><span class='klein-text'>" + (e >= 0 ? "+" : "") + usd(e) + "</span></strong><button class='mini' title='Verkaufen'>Verkaufen</button>";
      li.querySelector("button").onclick = async function () {
        var r = await yuhVorschlag(s, "verkauf", p.anzahl, "Von dir gewünscht", null, "ich");
        meldung(r.fehler ? r.text : "Verkaufsvorschlag erstellt. Verkauf in Yuh und tipp dann auf „Verkauft“."); zeigen();
      };
      pl.appendChild(li);
    });
    var summe = y.verlauf.reduce(function (a, x) { return a + x.ergebnis; }, 0);
    $("#yuh-ergebnis").textContent = y.verlauf.length ? "Abgeschlossene Trades: " + y.verlauf.length + " · Ergebnis " + (summe >= 0 ? "+" : "") + usd(summe) + " · Verfügbar bei Yuh: " + usd(y.bargeld) : (y.an ? "Verfügbar bei Yuh: " + usd(y.bargeld) : "");
  }
  function kopieren(t) {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { meldung("Kopiert: " + t); });
    else { var x = document.createElement("textarea"); x.value = t; document.body.appendChild(x); x.select(); try { document.execCommand("copy"); meldung("Kopiert: " + t); } catch (e) {} x.remove(); }
  }

  /* Halal-Liste: Überblick nach Regionen, Filter und höchstens 50 Zeilen */
  function halalListeZeigen() {
    var d = depot(), u = halalUeberblick(d.halalListe);
    var mitKurs = d.halalListe.filter(function (h) { return kursMoeglich(h.symbol) && !istGesperrt(h.symbol); }).length;
    $("#h-startliste").textContent = "Weltliste übernehmen (" + HALAL_STARTLISTE.symbole.length.toLocaleString("de-CH") + " Halal-Aktien aus " + Object.keys(halalUeberblick(HALAL_STARTLISTE.symbole.map(function (x) { return { symbol: x }; })).laender).length + " Ländern)";
    $("#h-ueberblick").textContent = d.halalListe.length ? d.halalListe.length.toLocaleString("de-CH") + " Aktien aus " + Object.keys(u.laender).length + " Ländern. " +
      mitKurs + " davon haben jetzt Kurse (US-Börse) und sind im Übungs-Depot handelbar; die anderen folgen mit der IBKR-Verbindung. Russische Aktien sind wegen Sanktionen gesperrt." : "";
    var rb = $("#h-regionen"); rb.innerHTML = "";
    Object.keys(u.regionen).sort(function (a, b) { return u.regionen[b] - u.regionen[a]; }).forEach(function (r) {
      var b = document.createElement("button"); b.type = "button"; b.className = "chip";
      b.textContent = r + " " + u.regionen[r].toLocaleString("de-CH");
      b.onclick = function () { $("#h-region").value = $("#h-region").value === r ? "" : r; landAuswahl(); halalListeZeigen(); };
      rb.appendChild(b);
    });
    landAuswahl();
    var treffer = halalSuchen({ region: $("#h-region").value, land: $("#h-land").value, suche: $("#h-suche").value, nurMitKurs: $("#h-nurkurs").checked });
    var w = welt();
    treffer.sort(function (a, b) { return ((w[b.symbol] || [])[4] || 0) - ((w[a.symbol] || [])[4] || 0) || (a.symbol < b.symbol ? -1 : 1); });
    var hl = $("#halal-liste");
    hl.innerHTML = d.halalListe.length ? (treffer.length ? "" : "<li class='leise'>Keine Treffer.</li>") : "<li class='leise'>Noch leer. Nur Aktien auf dieser Liste können gehandelt werden.</li>";
    treffer.slice(0, 50).forEach(function (h) {
      var li = document.createElement("li"), l = landVon(h.symbol, h), e = boerseEndung(h.symbol);
      var status = istGesperrt(h.symbol) ? "<em class='marke-klein schlecht'>gesperrt (Sanktionen)</em>" :
        kursMoeglich(h.symbol) ? "<em class='marke-klein gut'>handelbar</em>" :
        "<em class='marke-klein mittel'>IBKR: " + esc(ibkrStatus(h.symbol)) + "</em>";
      li.innerHTML = "<span class='wachsen'><strong>" + esc(h.symbol) + "</strong> " + esc(h.name || "") + " " + status +
        "<br><span class='leise klein-text'>" + esc(landName(l)) + " · Börse " + esc(e ? BOERSEN[e][0] : "USA") +
        (h.q ? " · " + esc(quellenText(h.q)) : h.branche ? " · " + esc(h.branche) : "") + "</span></span><button class='mini' title='Entfernen'>✕</button>";
      li.querySelector("button").onclick = function () {
        d.halalListe = d.halalListe.filter(function (x) { return x !== h; });
        d.halalEntfernt = (d.halalEntfernt || []).concat([h.symbol]);
        speichern(); halalListeZeigen();
      };
      hl.appendChild(li);
    });
    $("#h-mehr").textContent = treffer.length > 50 ? "Angezeigt: 50 von " + treffer.length.toLocaleString("de-CH") + " (die grössten zuerst). Filtere nach Region, Land oder Name." : "";
  }
  function landAuswahl() {
    var region = $("#h-region").value, ls = $("#h-land"), vorher = ls.value;
    var u = halalUeberblick(halalSuchen({ region: region }));
    var laender = Object.keys(u.laender).sort(function (a, b) { return landName(a).localeCompare(landName(b), "de"); });
    ls.innerHTML = "<option value=''>Alle</option>" + laender.map(function (l) { return "<option value='" + esc(l) + "'>" + esc(landName(l)) + " (" + u.laender[l] + ")</option>"; }).join("");
    if (laender.indexOf(vorher) !== -1) ls.value = vorher;
  }

  function fondsZeigen() {
    var teile = fondsZusammenstellen(Number($("#fonds-anzahl").value) || 20), proRegion = {};
    teile.forEach(function (t) { (proRegion[t.region] = proRegion[t.region] || []).push(t); });
    var fl = $("#fonds-liste"); fl.innerHTML = teile.length ? "" : "<li class='leise'>Zuerst die Halal-Liste füllen.</li>";
    Object.keys(proRegion).forEach(function (r) {
      var anteil = proRegion[r].reduce(function (s, t) { return s + t.gewicht; }, 0);
      var li = document.createElement("li"); li.className = "buchung";
      li.innerHTML = "<span class='datum'><strong>" + esc(r) + "</strong><br><span class='klein-text'>" + anteil.toFixed(0) + " %</span></span><span class='wachsen klein-text'>" +
        proRegion[r].map(function (t) { return esc(t.symbol) + (t.land !== "US" ? " (" + esc(landName(t.land)) + ")" : ""); }).join(", ") + "</span>";
      fl.appendChild(li);
    });
  }

  /* Überweisungen im Geld-Tab */
  function ueberweisungenZeigen() {
    var liste = (Z.ueberweisungen || []).slice().reverse();
    var box = $("#ueberweisungen");
    $("#ueberweisungen-karte").classList.toggle("versteckt", !liste.length);
    box.innerHTML = "";
    liste.slice(0, 15).forEach(function (u) {
      var li = document.createElement("li");
      var felder = [["Empfänger", u.empfaenger], ["IBAN", ibanSchoen(u.iban)], ["Betrag", u.betrag.toFixed(2)], ["Mitteilung", u.zweck]];
      li.className = "ueberweisung" + (u.status === "erledigt" ? " erledigt" : "");
      li.innerHTML = "<div class='wachsen'><strong>" + esc(u.betrag.toFixed(2) + " " + u.waehrung) + " an " + esc(u.empfaenger) + "</strong> <em class='marke-klein " + (u.status === "erledigt" ? "gut'>gesendet" : "mittel'>vorbereitet") + "</em>" +
        "<div class='kopierfelder'>" + felder.filter(function (f) { return f[1]; }).map(function (f) {
          return "<button class='chip kopierfeld' data-wert='" + esc(String(f[1]).replace(/ /g, f[0] === "IBAN" ? "" : " ")) + "'>" + esc(f[0]) + ": " + esc(f[1]) + " 📋</button>";
        }).join("") + "</div></div>" +
        (u.status === "erledigt" ? "" : "<button class='knopf klein'>In Revolut gesendet</button>") + "<button class='mini' title='Löschen'>✕</button>";
      li.querySelectorAll(".kopierfeld").forEach(function (b) {
        b.onclick = function () {
          var t = b.dataset.wert;
          if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { meldung("Kopiert: " + t); });
          else { var x = document.createElement("textarea"); x.value = t; document.body.appendChild(x); x.select(); try { document.execCommand("copy"); meldung("Kopiert: " + t); } catch (e) {} x.remove(); }
        };
      });
      var knoepfe = li.querySelectorAll(":scope > button");
      if (u.status !== "erledigt") {
        knoepfe[0].onclick = function () {
          u.status = "erledigt"; speichern();
          if (u.waehrung === (Z.einstellungen.waehrung || "CHF")) buchungEintragen("aus", u.betrag, "Überweisung an " + u.empfaenger, heuteISO());
          meldung("Als gesendet markiert" + (u.waehrung === (Z.einstellungen.waehrung || "CHF") ? " und im Geldbuch als Ausgabe eingetragen." : "."));
          if (window.geldNeuZeigen) window.geldNeuZeigen(); else ueberweisungenZeigen();
        };
      }
      knoepfe[knoepfe.length - 1].onclick = function () {
        Z.ueberweisungen = Z.ueberweisungen.filter(function (x) { return x !== u; }); speichern(); ueberweisungenZeigen();
      };
      box.appendChild(li);
    });
  }

  return { zeigen: function () { zeigen(); aktualisieren(); }, verbinden: verbinden, ueberweisungenZeigen: ueberweisungenZeigen };
})();
