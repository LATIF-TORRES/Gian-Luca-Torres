/* Autopilot (5.24): A&T handelt den ganzen Börsentag selbst, auch wenn du A&T geschlossen hast.
   Auf Windows öffnet eine geplante Aufgabe A&T dafür im Hintergrund (Adresse mit #autopilot).
   Jeden Morgen und jeden Abend prüft die KI alles: was lief gut, was schlecht, welche Aktien kommen
   auf die Merkliste, wie mutig wird gehandelt. Die festen Schutzregeln (Stop, Risiko, Tageslimit) bleiben
   im Programm und kann die KI nicht ändern. Dazu läuft eine Testphase von 21 Tagen mit Übungsgeld. */

var AUTOPILOT = { fenster: /autopilot/.test(location.hash), pruefung: false, gestartet: Date.now() };
var TESTPHASE_TAGE = 21;
if (AUTOPILOT.fenster) document.title = "A&T Autopilot"; // daran erkennt die Windows-Aufgabe das Fenster

function pilot() {
  var a = autoEinstellungen();
  if (!a.pilot) a.pilot = { lehren: [], merkliste: [], plan: "", morgen: "", abend: "" };
  return a.pilot;
}

// Wochentag und Minuten in New York (Börsenzeit)
function nyZeit(jetzt) {
  var t = {};
  new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false })
    .formatToParts(jetzt || new Date()).forEach(function (x) { t[x.type] = x.value; });
  return { werktag: t.weekday !== "Sat" && t.weekday !== "Sun", min: (Number(t.hour) % 24) * 60 + Number(t.minute) };
}
// Was ist jetzt fällig? "morgen" (vor bzw. während des Börsentags, einmal pro Tag), "abend" (nach Börsenschluss) oder "".
function pilotFaellig(jetzt) {
  var ny = nyZeit(jetzt), p = pilot(), heute = heuteISO(), stunde = (jetzt || new Date()).getHours();
  if (!ny.werktag) return "";
  if (ny.min >= 965 && stunde >= 21) return p.abend !== heute ? "abend" : ""; // ab 16:05 New York (22:05 Schweiz), nur am Schweizer Abend
  if (stunde >= 5 && p.morgen !== heute) return "morgen";            // ab 5 Uhr bis Börsenschluss
  return "";
}

// Depotwert mit aktuellen Kursen
async function depotWertLive() {
  var d = depot(), w = d.bargeld, syms = Object.keys(d.positionen);
  for (var i = 0; i < syms.length; i++) {
    var p = d.positionen[syms[i]], k = p.einstand;
    try { k = (await kursHolen(syms[i])).kurs; } catch (e) {}
    w += k * p.anzahl;
  }
  return Math.round(w * 100) / 100;
}

/* ---------- Testphase: 21 Tage Übungsgeld, dann Entscheid über echtes Geld ---------- */

async function testphaseStarten() {
  var d = depot(), etf = null;
  try { etf = (await kursHolen(VERGLEICH_ETF)).kurs; } catch (e) {}
  d.test = { start: heuteISO(), wert: await depotWertLive(), etf: etf, tage: [] };
  speichern();
}
function testTag(t) { return Math.floor((new Date(heuteISO()) - new Date(t.start)) / 86400000) + 1; }
// Tageswert nach Börsenschluss festhalten (einmal pro Tag)
async function testSchnappschuss() {
  var d = depot(), t = d.test;
  if (!t || (t.tage.length && t.tage[t.tage.length - 1].datum === heuteISO())) return;
  var etf = null;
  try { etf = (await kursHolen(VERGLEICH_ETF, true)).kurs; } catch (e) {}
  if (!t.etf && etf) t.etf = etf;
  t.tage.push({ datum: heuteISO(), wert: await depotWertLive(), etf: etf });
  if (t.tage.length > 400) t.tage.shift();
  speichern();
}
// Auswertung der Testphase. Ehrlich: Gewinn und besser als einfaches Halten, sonst nicht bereit.
function testAuswertung() {
  var t = depot().test;
  if (!t) return null;
  var letzter = t.tage.length ? t.tage[t.tage.length - 1] : null, wert = letzter ? letzter.wert : t.wert;
  var depotProz = t.wert ? (wert / t.wert - 1) * 100 : 0;
  var etfProz = letzter && letzter.etf && t.etf ? (letzter.etf / t.etf - 1) * 100 : null;
  var hoch = t.wert, tiefsterRueckgang = 0;
  t.tage.forEach(function (x) { hoch = Math.max(hoch, x.wert); tiefsterRueckgang = Math.min(tiefsterRueckgang, (x.wert / hoch - 1) * 100); });
  var tag = testTag(t), fertig = tag > TESTPHASE_TAGE;
  var b = handelsBilanz().auto;
  var bereit = fertig && depotProz > 0 && (etfProz === null || depotProz >= etfProz) && tiefsterRueckgang > -8 && b.anzahl >= 5 && b.faktor > 1;
  return { tag: Math.min(tag, TESTPHASE_TAGE), fertig: fertig, depotProz: depotProz, etfProz: etfProz, rueckgang: tiefsterRueckgang, trades: b.anzahl, faktor: b.faktor, bereit: bereit, start: t.start };
}
function testText() {
  var r = testAuswertung();
  if (!r) return "";
  var s = (r.fertig ? "Testphase fertig (" + TESTPHASE_TAGE + " Tage)" : "Testphase: Tag " + r.tag + " von " + TESTPHASE_TAGE) +
    " · Depot " + (r.depotProz >= 0 ? "+" : "") + r.depotProz.toFixed(2) + " %" +
    (r.etfProz !== null ? " · einfach den ETF halten " + (r.etfProz >= 0 ? "+" : "") + r.etfProz.toFixed(2) + " %" : "") +
    " · grösster Rückgang " + r.rueckgang.toFixed(1) + " % · " + r.trades + " abgeschlossene Trades" + (r.trades ? ", Profit-Faktor " + faktorText(r.faktor) : "") + ".";
  if (r.fertig) s += r.bereit ? " Ergebnis: Die KI hat Gewinn gemacht und das einfache Halten geschlagen. Echtes Geld mit kleinem Betrag ist vertretbar."
    : " Ergebnis: Noch nicht bereit für echtes Geld (es braucht Gewinn, besser als der ETF, mindestens 5 Trades, Profit-Faktor über 1 und weniger als 8 % Rückgang). Der Test läuft weiter.";
  return s;
}

/* ---------- Morgen- und Abendprüfung ---------- */

function pilotKontextText() {
  var p = pilot(), teile = [];
  if (p.merkliste.length) teile.push("Merkliste aus der letzten Prüfung (zuerst ansehen, nur kaufen, wenn die Aktie jetzt Kraft zeigt): " + p.merkliste.join(", ") + (p.plan ? ". Plan: " + p.plan : "") + ".");
  if (typeof favoritenText === "function" && favoritenText()) teile.push(favoritenText());
  if (p.lehren.length) teile.push("Deine Lehren aus früheren Tagen (halte dich daran): " + p.lehren.map(function (l) { return "• " + l.text; }).join(" ") + ".");
  if (typeof statistikText === "function") teile.push(statistikText());
  return teile.join(" ");
}

function pruefungFrage(art) {
  var a = autoEinstellungen(), tt = testText();
  var gemeinsam = "Halte dich an die Halal-Liste. Jetzt keine Order aufgeben: Bei der Prüfung wird nicht gehandelt. " + bilanzFuerKi() + " " + (tt ? tt + " " : "") + pilotKontextText() + " " +
    "Aktuelle Einstellungen: Mindest-Zuversicht " + a.zuversicht + "/10, höchstens " + a.maxTrades + " Trades pro Tag, Runde alle " + a.intervall + " Minuten. " +
    "Schreib zum Schluss genau diese Zeilen:\n" +
    "Merkliste: KÜRZEL, KÜRZEL (höchstens 5 Aktien von der Halal-Liste mit Kurs, oder „keine“)\n" +
    "Plan: (ein Satz, wie du heute bzw. morgen handelst)\n" +
    "Lehre: (eine konkrete Regel aus den bisherigen Trades, oder „keine neue“)\n" +
    "Einstellungen: {\"zuversicht\": 6 bis 9, \"maxTrades\": 1 bis 3, \"intervall\": 15, 30 oder 60}\n" +
    "Ziel: Gewinn nach Gebühren und besser als einfach den Halal-ETF " + VERGLEICH_ETF + " zu halten. Strategisch statt impulsiv: Die Merkliste enthält nur Aktien im Aufwärtstrend über Wochen (über dem 20- und 50-Tage-Schnitt, 3 Monate im Plus), aus verschiedenen Branchen. Wiederhole keine Fehler aus den Lehren. Bei Verlusten vorsichtiger werden (höhere Zuversicht, weniger Trades).";
  if (art === "morgen") return "Morgenprüfung (" + new Date().toLocaleString("de-CH") + "), vor dem Börsentag in New York (offen etwa 15:30 bis 22:00 Schweizer Zeit). " +
    "Schau mit depot_anzeigen ins Depot. Hol mit kandidaten_scannen Kandidaten (die Kurse sind vom letzten Börsentag) und prüfe die interessantesten mit kurs_abfragen. " +
    "Such Halal-Aktien und Halal-ETFs, die gestern stark waren und einen klaren Trend haben: Prüfe die besten mit trend_abfragen und nachrichten_abfragen. Schau mit nachrichten_abfragen auch auf das grosse Bild (z. B. „stock market today“, „Fed“). " + gemeinsam;
  return "Abendprüfung (" + new Date().toLocaleString("de-CH") + "), nach Börsenschluss. Schau mit depot_anzeigen ins Depot und werte den Tag aus: welche Trades heute, Gewinn oder Verlust, warum. " +
    "Was hat funktioniert, was nicht? Hol mit kandidaten_scannen die stärksten Aktien von heute für die Merkliste von morgen. " + gemeinsam;
}

function keineAngabe(s) { return /^(keine|keine neue|nichts|-|–)\.?$/i.test(String(s).trim()); }
// Liest die Antwort der Prüfung und übernimmt Merkliste, Plan, Lehre und Einstellungen (in festen Grenzen).
function pruefungUebernehmen(text) {
  var p = pilot(), a = autoEinstellungen(), geaendert = [];
  var zeile = function (name) { var m = text.match(new RegExp(name + ":\\s*([^\\n]*)", "i")); return m ? m[1].trim() : ""; };
  var ml = zeile("Merkliste");
  if (ml) {
    p.merkliste = keineAngabe(ml) ? [] : ml.toUpperCase().split(/[,;\s]+/).map(symbolSauber).filter(function (s, i, l) {
      return s && l.indexOf(s) === i && aufHalalListe(s) && kursMoeglich(s) && !istGesperrt(s);
    }).slice(0, 5);
  }
  var plan = zeile("Plan"); if (plan) p.plan = plan.slice(0, 240);
  var lehre = zeile("Lehre");
  if (lehre && !keineAngabe(lehre)) {
    p.lehren.push({ datum: heuteISO(), text: lehre.slice(0, 240) });
    if (p.lehren.length > 8) p.lehren.splice(0, p.lehren.length - 8);
  }
  var m = text.match(/Einstellungen:\s*(\{[^}]*\})/i);
  if (m) {
    try {
      var e = JSON.parse(m[1]);
      var zv = Math.round(Number(e.zuversicht)), mx = Math.round(Number(e.maxTrades)), iv = Number(e.intervall);
      if (zv >= 6 && zv <= 9 && zv !== a.zuversicht) { geaendert.push("Zuversicht " + a.zuversicht + " → " + zv); a.zuversicht = zv; }
      if (mx >= 1 && mx <= 3 && mx !== a.maxTrades) { geaendert.push("Trades pro Tag " + a.maxTrades + " → " + mx); a.maxTrades = mx; }
      if ([15, 30, 60].indexOf(iv) >= 0 && iv !== a.intervall) { geaendert.push("Runde alle " + a.intervall + " → " + iv + " Minuten"); a.intervall = iv; }
    } catch (x) { /* Einstellungen bleiben */ }
  }
  speichern();
  return { merkliste: p.merkliste, plan: p.plan, lehre: lehre, geaendert: geaendert };
}

async function pilotPruefung(art) {
  if (AUTO.laeuft || !istBesitzer() || !hatSchluessel()) return null;
  var p = pilot();
  AUTO.laeuft = true; AUTOPILOT.pruefung = true;
  if (art === "morgen") p.morgen = heuteISO(); else p.abend = heuteISO();
  speichern();
  try {
    if (art === "abend") await testSchnappschuss();
    var e = Z.einstellungen;
    var chat = { id: "pilot", anbieter: e.anbieter, modus: "trader", qualitaet: "hoch", system: grundauftrag(e.kiName || STANDARD_NAME), nachrichten: [], kosten: 0 };
    var kontext = "<kontext>\n" + HALAL_ERINNERUNG + "\n" + MODI.trader.auftrag + "\n" + kontextFuerKi() + "\n</kontext>";
    var r = await autoFragen(chat, pruefungFrage(art), kontext);
    if (r.fehler) { autoNotiz((art === "morgen" ? "Morgenprüfung" : "Abendprüfung") + ": " + r.fehler); return null; }
    var u = pruefungUebernehmen(r.text);
    autoNotiz((art === "morgen" ? "☀ Morgenprüfung: " : "☾ Abendprüfung: ") + "Merkliste " + (u.merkliste.join(", ") || "leer") + "." +
      (u.plan ? " Plan: " + u.plan : "") + (u.lehre && !keineAngabe(u.lehre) ? " Lehre: " + u.lehre : "") +
      (u.geaendert.length ? " Angepasst: " + u.geaendert.join(", ") + "." : ""));
    return u;
  } catch (f) {
    autoNotiz("Prüfung: Fehler " + (f && f.message ? f.message : f));
    return null;
  } finally {
    AUTO.laeuft = false; AUTOPILOT.pruefung = false;
    if (typeof Depot !== "undefined" && document.querySelector("#tab-depot.aktiv")) Depot.zeigen();
  }
}

// Wird jede Minute aufgerufen (aus autoTakt): fällige Prüfung starten, Tageswert festhalten.
function pilotSchritt() {
  if (!istBesitzer() || !autoEinstellungen().an || AUTO.laeuft || !depot().finnhubSchluessel) return;
  var f = pilotFaellig();
  if (f) pilotPruefung(f);
}

/* ---------- Hintergrund-Fenster (#autopilot) ---------- */

// Ist A&T schon in einem anderen Fenster offen? Dann macht jenes die Arbeit.
function anderesFensterOffen() {
  return new Promise(function (fertig) {
    var id = Math.random().toString(36).slice(2), gefunden = false;
    function hoeren(ev) { if (ev.key === "aundt-pong" && ev.newValue && ev.newValue.indexOf(id) === 0) gefunden = true; }
    window.addEventListener("storage", hoeren);
    try { localStorage.setItem("aundt-ping", id + "|" + (AUTOPILOT.fenster ? "pilot" : "app")); } catch (e) { fertig(false); return; }
    setTimeout(function () { window.removeEventListener("storage", hoeren); fertig(gefunden); }, 2000);
  });
}
// Antwortet anderen Fenstern. Öffnet die Person A&T, schliesst sich das Hintergrund-Fenster (die App übernimmt).
window.addEventListener("storage", function (ev) {
  if (ev.key !== "aundt-ping" || !ev.newValue || AUTOPILOT.zu) return;
  var teile = ev.newValue.split("|");
  try { localStorage.setItem("aundt-pong", teile[0] + "|" + (AUTOPILOT.fenster ? "pilot" : "app")); } catch (e) {}
  if (AUTOPILOT.fenster && teile[1] === "app") pilotSchliessen("A&T wurde geöffnet, die App übernimmt.");
});

function pilotSchliessen(grund) {
  if (AUTOPILOT.zu) return;
  AUTOPILOT.zu = true;
  try { NEU_LADEN = true; } catch (e) {} // nichts mehr speichern
  document.title = "A&T beendet"; // falls sich das Fenster nicht schliessen lässt, schliesst es die Windows-Aufgabe beim nächsten Mal
  try { localStorage.setItem("aundt-pilot-ende", new Date().toISOString() + " " + (grund || "")); } catch (e) {}
  setTimeout(function () { window.close(); }, 300);
}

// Darf das Hintergrund-Fenster zugehen? Nur wenn nichts mehr läuft und bis zum nächsten Börsenbeginn nichts zu tun ist.
function pilotKannSchliessen() {
  if (AUTO.laeuft || (typeof SCANNER !== "undefined" && SCANNER.laeuft)) return false;
  if (!autoEinstellungen().an) return true;
  if (pilotFaellig()) return false;
  if (typeof weltBoerseOffen === "function" ? weltBoerseOffen() : boerseOffen()) return false;
  return true;
}

async function autopilotStarten() {
  if (!AUTOPILOT.fenster) return;
  document.title = "A&T Autopilot";
  if (await anderesFensterOffen()) { pilotSchliessen("A&T ist schon offen."); return; }
  // Freischaltung über das KI-Gehirn und Kurse brauchen ein paar Sekunden.
  for (var i = 0; i < 20 && !(istBesitzer() && depot().finnhubSchluessel); i++) await new Promise(function (r) { setTimeout(r, 500); });
  if (!istBesitzer()) { pilotSchliessen("Kein Besitzer-Modus."); return; }
  if (typeof neustartPruefen === "function") { try { await neustartPruefen(); } catch (x) { autoNotiz("Neustart: " + (x && x.message ? x.message : x)); } }
  // Noch nie gestartet: Der Autopilot startet den Plan selbst (50 % Halal-ETFs, 50 % handelt die KI), damit die Testphase läuft.
  // Hat die Person den Handel selbst gestoppt, bleibt er aus.
  var a0 = autoEinstellungen();
  if (!a0.an && !depot().plan && !a0.ausGewollt && depot().finnhubSchluessel && hatSchluessel()) {
    try { var t0 = await planStarten(60); autoNotiz("Autopilot hat den Plan selbst gestartet. " + t0); } catch (x) { autoNotiz("Plan-Start fehlgeschlagen: " + (x && x.message ? x.message : x)); }
  }
  if (!autoEinstellungen().an) { pilotSchliessen("Selbstständiger Handel ist aus."); return; }
  if (typeof etfUniversumAufnehmen === "function") { try { await etfUniversumAufnehmen(); } catch (x) {} }
  autoNotiz("Autopilot im Hintergrund gestartet" + (boerseOffen() ? " (Börse offen)." : "."));
  autoTakt();
  var uhr = setInterval(function () {
    if (AUTOPILOT.zu) { clearInterval(uhr); return; }
    try { if (fremdGespeichert()) { pilotSchliessen("Ein anderes Fenster hat gespeichert."); return; } } catch (e) {}
    autoTakt();
    // Sicherheitsgrenze: höchstens 8 Stunden offen
    if (Date.now() - AUTOPILOT.gestartet > 8 * 3600000 && !AUTO.laeuft) { pilotSchliessen("Zeitgrenze."); return; }
    if (pilotKannSchliessen()) { autoNotiz("Autopilot fertig, Fenster geschlossen."); pilotSchliessen("Nichts mehr zu tun."); }
  }, 60000);
}
