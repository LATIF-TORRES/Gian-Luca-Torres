/* Version, „Das ist neu“ für bestehende Kunden und Hinweis auf Updates. */

var APP_VERSION = "5.23"; // muss mit version.json übereinstimmen
// Hier steht die neueste Version. Die Windows-Version prüft das einmal am Tag.
var VERSION_URL = "https://raw.githubusercontent.com/LATIF-TORRES/Gian-Luca-Torres/claude/epic-hypatia-7apja5/ki-system/version.json";
var DOWNLOAD_URL = "https://github.com/LATIF-TORRES/Gian-Luca-Torres/raw/claude/epic-hypatia-7apja5/ki-system/download/A-und-T-Windows.zip";

var NEUIGKEITEN = [
  { titel: "Ein Doppelklick genügt", text: "A&T startet das KI-Gehirn jetzt selbst mit, falls es nicht läuft. Du klickst nur noch auf A&T: Der Handelsbereich ist frei, Claude über dein Abo ist verbunden, die Kurse laufen. Läuft das KI-Gehirn, hat Claude Vorrang vor der lokalen KI, weil Claude klüger handelt." },
  { titel: "Neu: der Bereich „Handeln“", text: "Der Handel ist nicht mehr versteckt. Oben gibt es den Tab „📈 Handeln“. Auf deinem PC schaltet er sich von selbst frei, sobald das KI-Gehirn läuft, ganz ohne Code. Oben steht deine Start-Karte: Ist alles bereit (KI, Kurse, Börse)? Wie viel Geld setzt du ein? Wie viel geht in sichere Halal-ETFs (SPUS, SPWO, HLAL, langfristig, ohne Stop) und wie viel handelt die KI selbst? Ein Knopf startet alles. Die KI darf die ETFs nie verkaufen. Gehandelt wird mit Übungsgeld und echten Kursen. Für echtes Geld schlägt A&T dir die Käufe für die Yuh-App vor." },
  { besitzer: true, titel: "Startklar für den Handel über dein Abo", text: "Ohne Finnhub-Konto und ohne KI-Schlüssel: Läuft das KI-Gehirn, holt A&T die Kurse darüber und fragt Claude über dein Abo. Komplett geprüft: Kurse, Halal-Sperre (Banken und andere verbotene Branchen werden nie gekauft), Kauf, Stop-Loss. Neu: Hängt die KI in einer Handelsrunde, bricht A&T nach 6 Minuten ab. Vorher konnte eine hängende Runde den Schutz deiner Positionen (Stop-Loss) blockieren. Der Besitzer-Code vom Laptop und der aus Version 5.20 gelten beide." },
  { besitzer: true, titel: "Neuer Besitzer-Code", text: "Der Besitzer-Code wurde aus Sicherheitsgründen gewechselt. Auf diesem Gerät bleibt der Besitzer-Modus an. Auf neuen Geräten gilt nur noch der neue Code." },
  { besitzer: true, titel: "Selbstständiger Handel führt Käufe wirklich aus", text: "Bisher landete fast jeder selbstständige Kauf bei „Wartet auf Freigabe“, weil das Tageslimit (500 $) kleiner war als eine normale Position. Jetzt passt A&T die Grösse an das verbleibende Tageslimit an, damit der Kauf ausgeführt wird. Für grössere Positionen kannst du das Tageslimit im Depot unter Einstellungen erhöhen (neu ist der Standard 2000 $). Die Handelsrunden nutzen ausserdem das schnelle Gemini-Modell, damit das Gratis-Kontingent des klügsten Modells für deine Pläne bleibt." },
  { besitzer: true, titel: "Depot geprüft und verbessert", text: "Neu im Depot: die Bilanz. Sie zeigt Trefferquote, Ø Gewinn und Ø Verlust, Profit-Faktor (über 1 = es lohnt sich) und den Vergleich mit dem einfachen Halten des Halal-ETF SPUS. Behoben: Nach einem Nachkauf konnte der Stop über dem Kurs liegen und sofort mit Verlust verkaufen. Verbessert: Gebühren werden mitgerechnet (Standard 0,5 % pro Order, unter Einstellungen anpassbar), Stops richten sich nach der Schwankung der Aktie, die Grösse jeder Position so, dass ein Stop höchstens 1 % des Depots kostet. Der Scanner sucht Aktien mit Kraft statt nur Bewegung. Neu sind ausserdem eine Verlust-Bremse (nach 2 Verlusten an einem Tag keine Käufe mehr), ein Marktfilter (schwacher Markt: keine Käufe) und der Feiertags-Check. Die KI sieht jetzt ihre eigene Bilanz und lernt daraus." },
  { titel: "Nächste Schritte sind echte Schritte", text: "„Nenne mir deine Geschäftsidee“ ist kein Schritt. Ab jetzt sind die nächsten Schritte immer konkrete Handlungen, die dich deinem Ziel näherbringen. Was A&T über dich wissen muss, holt es aus deinem Profil und dem Gedächtnis. Auf eine Begrüssung antwortet Akhi kurz und schlägt dir direkt vor, woran ihr heute weiterarbeitet." },
  { titel: "Akhi versteht dich besser", text: "Versteht die Spracherkennung „Hey Achim“ oder „Hey Archie“ statt „Hey Akhi“, reagiert Akhi trotzdem. Sagst du nur „Hey Akhi“, antwortet er sofort „Ja, Akhi hier“ und hört zu, statt eine lange Antwort zu schreiben. Auf dem iPhone versucht A&T jetzt, auch bei eingeschaltetem Stumm-Schalter über den Lautsprecher zu sprechen. Hörst du trotzdem nichts, schalte den Stumm-Schalter aus." },
  { titel: "Akhi spricht zuverlässiger", text: "Auf dem iPhone blieb Akhi oft stumm, weil Safari Sprache erst nach einem Tippen erlaubt. Jetzt schaltet A&T die Stimme beim ersten Tippen frei, und Akhi liest lange Antworten Stück für Stück vor, damit nichts abbricht. Falls du trotzdem nichts hörst: Lautstärke hochdrehen und auf dem iPhone den Stumm-Schalter an der Seite ausschalten. Akhi achtet ausserdem strenger auf fehlerfreies Deutsch." },
  { titel: "Hermes als lokale KI", text: "Neu kannst du Hermes 3 von Nous Research als lokale KI auf deinem PC nutzen: kostenlos, ohne Limit, ohne Konto, deine Fragen bleiben auf dem PC. Doppelklick auf „Hermes installieren.cmd“ im A&T-Ordner, A&T findet Hermes danach selbst. Unter „Ich“ → KI-Anbieter → „Lokal“ antwortet A&T mit Hermes, und im „Rat der KIs“ ist Hermes mit dabei. Hermes läuft nur auf dem PC, nicht auf dem Handy." },
  { titel: "Akhi sagt dir alles auch laut", text: "Sag „Hey Akhi, mach mir …“ oder stell einfach eine Frage: Akhi antwortet mit Stimme und Text. Laut sagt er dir die Antwort, was dir noch fehlt, deinen nächsten Schritt und was du ihm als Nächstes sagen kannst. Sag dann einfach „Ja“, und er macht das Erste. Auf dem Bildschirm steht alles ausführlich, mit Vorschlägen zum Antippen. Ausserdem bekommen bestehende Gespräche nach einem Update jetzt sofort die neuen Regeln." },
  { titel: "A&T denkt jetzt voraus", text: "Bei jeder Frage überlegt A&T selbst, was dir für dein Ziel noch fehlt, zum Beispiel ein Strategieplan, Businessplan, Marketingplan, Finanzplan, Content-Plan oder Automatisierungsplan, und sagt es dir unter „Was dazu gehört“. Jede Antwort endet mit „Deine nächsten Schritte“ und mit Vorschlägen als Knöpfe: antippen, und A&T legt los. Sag „Mach mir einen kompletten Plan“, dann erstellt A&T alle fehlenden Kernpläne nacheinander, aufeinander abgestimmt. Jeder Plan folgt einem Profi-Standard und geht bei Gratis-KIs durch eine zweite Prüfrunde." },
  { titel: "Gratis-KI auf Profi-Niveau", text: "Mit Gemini nimmt A&T jetzt für wichtige Aufgaben (Businessplan, Strategie, Analyse, Dokumente und alles bei Akhi) automatisch das klügste Gratis-Modell „Pro“. Ist dessen Tageslimit erreicht, geht es mit Flash weiter. Pläne folgen einem Profi-Standard wie bei einer Unternehmensberatung (Zahlen in Tabellen, 3 Szenarien, Break-even, Risiken, Halal-Prüfung, 30-60-90-Tage-Plan). Und jeder Businessplan, Marketingplan und jedes Konzept geht automatisch durch eine zweite Runde: Ein strenger Prüfer rechnet nach, ergänzt Fehlendes und macht alles konkret." },
  { titel: "Schutz, wenn A&T mehrmals offen ist", text: "War A&T in zwei Fenstern offen oder lief eine alte Instanz im Hintergrund weiter, konnte diese mit ihrem alten Stand deine neueren Daten überschreiben, im schlimmsten Fall mit dem Stand vor der Einrichtung. Jetzt speichert ein Fenster im Hintergrund nichts mehr, wenn ein anderes inzwischen gespeichert hat, und lädt beim Öffnen den neuesten Stand." },
  { titel: "Fehler behoben: Daten gingen verloren", text: "A&T hat bei jedem Speichern die ganze Aktienliste und den Hintergrund jeder Frage mitgespeichert. Wurde der Browser-Speicher voll, ging Neues ohne Meldung verloren, auch Schlüssel. Jetzt braucht A&T rund fünfmal weniger Platz, kürzt bei Bedarf zuerst alte Gespräche und sichert Einstellungen, Schlüssel und Freischaltung zusätzlich getrennt. Fehlen die Hauptdaten, holt A&T sie von dort zurück." },
  { titel: "Schneller zurück nach einem Datenverlust", text: "Musst du A&T neu einrichten, tippst du jetzt schon auf der ersten Seite auf „Sicherung laden“ und alles ist wieder da: Schlüssel, Gespräche, Gedächtnis. Alle 14 Tage erinnert dich A&T an eine neue Sicherung. Mach sie unter Ich → Daten mit „Mit Schlüsseln“ und leg die Datei in dein Google Drive." },
  { titel: "A&T lernt jeden Tag dazu", text: "Neu hat A&T ein Gedächtnis wie Claude: Einmal am Tag liest es deine neuen Gespräche und merkt sich selbst neue Fakten über dich, Regeln, wie du unterstützt werden willst, und einen kurzen Rückblick. So weiss es morgen noch, woran ihr heute gearbeitet habt. Mit 👍 und 👎 unter jeder Antwort bringst du ihm bei, was gut ist; bei 👎 schreibst du kurz, was besser sein soll, und das gilt ab sofort. Alles siehst und löschst du unter Ich → „Was A&T über dich weiss“." },
  { titel: "Schlauer bei jeder Frage", text: "A&T sucht jetzt bei jeder Frage selbst das passende Fachwissen aus der Bibliothek (z. B. Gründen in der Schweiz, Reselling, Halal investieren) und gibt es der KI direkt mit. So antworten Claude, Gemini und die lokale KI mit geprüftem Wissen, mit Halal-Regeln und Schweizer Bezug, statt nur aus dem Gedächtnis." },
  { titel: "Claude als Haupt-KI", text: "A&T ist jetzt auf Claude ausgerichtet, die KI mit der besten Qualität für Strategie, Texte und Analysen. Du kannst den Claude-Schlüssel direkt bei Akhi oder in der Einrichtung einfügen; A&T prüft ihn sofort. Gemini bleibt als Gratis-Alternative, die lokale KI auf dem Laptop ebenso. ChatGPT ist ganz entfernt." },
  { titel: "Einstellungen bleiben erhalten", text: "A&T bittet den Browser jetzt, deine Daten dauerhaft zu behalten. Neu: Unter Ich → Daten kannst du eine Sicherung „mit Schlüsseln und Freischaltung“ herunterladen. Musst du A&T einmal neu einrichten (anderer Browser, neues Gerät), lädst du nur diese Datei und alles ist wieder da, ohne neue Schlüssel." },
  { titel: "Einfacher: Google Docs und KI direkt bei Akhi verbinden", text: "Unter „⬇ Speichern als …“ steht jetzt zuerst „Google Docs“: Das Dokument wird mit Formatierung kopiert und ein neues Google-Dokument geöffnet, du fügst nur noch ein. Daneben gibt es PDF, Word-Datei und Text. Ist noch keine KI verbunden, kannst du den kostenlosen Schlüssel direkt bei Akhi einfügen. Profi-Einstellungen (Rat der KIs, Stimmenwahl) liegen eingeklappt unter „Erweitert“." },
  { titel: "Akhi: Word, PDF, Upload und Rat der KIs", text: "Dokumente, Checklisten und Module speicherst du jetzt als PDF, Word (.docx und .doc), Text oder Markdown („⬇ Speichern als …“). Du kannst PDFs, Word- und Textdateien hochladen und von Akhi analysieren lassen. Neu ist der „Rat der KIs“: Akhi fragt Claude, Gemini und die lokale KI gleichzeitig, prüft ihre Antworten gegeneinander, wirft Fehler raus und gibt dir die beste Antwort. Die Bibliothek hat jetzt 22 Module, angeführt von „Automatisierter Cashflow“. Akhi antwortet gezielter, ist ganz auf regelmässigen, automatisierten Cashflow ausgerichtet und schlägt Nasheed statt Musik vor." },
  { titel: "Neu: AKHI, dein Sprach-Assistent", text: "Tipp unten rechts auf den leuchtenden Knopf „AKHI“ oder sag „Hey Akhi“. Akhi hat ein eigenes Dashboard, spricht mit Männerstimme und hört im Gesprächsmodus nach jeder Antwort wieder zu. Er kennt sich aus mit Businessplan, Marketing, Digistore24, Reselling, Social Media, KI-Werkzeugen und Konnektoren, Gründen in der Schweiz und Halal-Business. Er erstellt dir Dokumente (als PDF speicherbar), Checklisten und Aufgaben nach Bereichen. Dazu gibt es ein Businessplan-Formular, das deine Zahlen sofort durchrechnet." },
  { besitzer: true, titel: "Echtgeld mit Yuh (halbautomatisch)", text: "Im Depot oben: „Echtgeld mit Yuh“. Trag ein, wie viel Geld bei Yuh für A&T verfügbar ist, und schalte die Vorschläge ein. Der Mentor und der selbstständige Handel schlagen dir dann echte Käufe vor (mit Stop und Ziel). Du kaufst in der Yuh-App und tippst auf „Gekauft“. Danach überwacht A&T die Position und meldet sich, wenn du verkaufen solltest. Tipp: „Benachrichtigungen erlauben“." },
  { besitzer: true, titel: "Mutiger handeln: ab Zuversicht 5 von 10", text: "Der selbstständige Handel kauft jetzt schon ab einer Zuversicht von 5 von 10 (vorher 8). Im Depot unter „Selbstständiger Handel“ stellst du das zwischen 3 und 9 ein. Die Schutzregeln bleiben: höchstens 20 % des Bargelds pro Order (jetzt auch vom Programm geprüft), Stop-Loss, Tageslimit, Höchstzahl Trades." },
  { besitzer: true, titel: "Selbstständiger Handel: Order wird wirklich aufgegeben", text: "Schrieb die KI „Kaufen“, ohne die Order aufzugeben, passierte nichts. Jetzt hakt A&T in diesem Fall einmal nach, damit die Order wirklich ausgeführt wird, oder die KI schreibt ausdrücklich „Keine Order“. Im Protokoll steht, wenn sie trotzdem nicht gehandelt hat." },
  { besitzer: true, titel: "Finnhub-Schlüssel testen", text: "Im Depot unter Einstellungen gibt es „Schlüssel testen“. A&T sagt dir jetzt genau, was nicht stimmt: falscher Schlüssel, keine Verbindung oder Limit. Beim Einfügen werden Leerzeichen automatisch entfernt. Liefert Finnhub keine Kurse, überspringt der selbstständige Handel die Runde mit dem Grund im Protokoll, statt die KI zu fragen." },
  { besitzer: true, titel: "Gemini-Fehler behoben", text: "Mit Gemini kam im Besitzer-Modus die Meldung „enum[0]: cannot be empty“. Das ist behoben." },
  { titel: "Freischalten einfacher", text: "Der Besitzer-Code funktioniert jetzt auch mit Kleinbuchstaben oder Leerzeichen. Gibst du versehentlich einen anderen Schlüssel ein, sagt A&T dir, wo er hingehört." },
  { besitzer: true, titel: "Halal-Liste: jetzt 3624 Aktien aus 51 Ländern", text: "Neu dabei: 381 Aktien aus Saudi-Arabien (nur die, die mindestens 2 von 3 Scharia-Gelehrten als konform einstufen: Al Rajhi Capital, Dr. Mohammed Al-Osaimi, Albilad Capital), die 100 Aktien des türkischen Beteiligungsindex BIST Katılım 100 und 284 Aktien aus Bangladesch (Scharia-Liste von Islami Bank Securities). Die Liste wird beim nächsten Start automatisch ergänzt." },
  { besitzer: true, titel: "Weltweite Halal-Liste: 2885 Aktien aus 50 Ländern", text: "Die Halal-Liste kommt jetzt aus 13 geprüften Quellen: Halal-Fonds von SP Funds und iShares (USA, Welt, Schwellenländer) und die offiziellen Scharia-Listen von Malaysia, Indonesien, Pakistan, Ägypten, Nigeria und Südafrika. Dabei sind grosse und ganz kleine Firmen aus Asien (China, Japan, Indien, Taiwan, Korea, Malaysia, Indonesien …), Afrika, dem Nahen Osten, Europa und Amerika. Im Depot siehst du sie nach Region und Land und kannst suchen. Handelbar im Übungs-Depot sind vorerst die Aktien an der US-Börse (auch TSMC, Alibaba, Infosys, Gold Fields usw.), die anderen folgen mit der IBKR-Verbindung. Russische Aktien sind wegen Sanktionen gesperrt." },
  { besitzer: true, titel: "Eigener Fonds: A&T Welt-Halal-Fonds", text: "Im Depot verteilst du einen Betrag mit einem Klick auf 10 bis 30 Halal-Aktien aus Asien, Amerika, Europa, Afrika und Ozeanien." },
  { besitzer: true, titel: "Bruchteile und Scanner", text: "Du kannst Bruchteile kaufen (z. B. 0.05 Aktien), damit reichen auch 100 $ für teure Aktien. Der Scanner sucht laufend die Aktien mit der meisten Bewegung; die KI handelt selbstständig nur bei hohen Chancen." },
  { besitzer: true, titel: "Halal-Liste mit einem Klick", text: "Im Depot unter Halal-Liste: „Startliste übernehmen“ nimmt die 24 grössten Aktien des schariakonformen Fonds HLAL auf (Stand 3. November 2026). A&T prüft zusätzlich die Branche. Mehrere Kürzel kannst du auch mit Komma auf einmal eingeben. Ist deine Liste leer, übernimmt A&T die Startliste beim Start von selbst." },
  { besitzer: true, titel: "Nachziehender Stop, für jede Aktie angepasst", text: "Jede Position bekommt einen Stop nach ihrer üblichen Tagesschwankung (höchstens dein Höchstverlust, Standard 3 %). Der Stop zieht mit dem Höchstkurs nach, rückt bei genug Gewinn auf den Kaufkurs, und beim Gewinnziel (mindestens 8 %) wird die Hälfte gesichert. Der Rest läuft weiter." },
  { besitzer: true, titel: "Selbstständiger Handel", text: "Im Depot kannst du einschalten, dass A&T alle 15, 30 oder 60 Minuten selbst eine Handelsrunde macht, solange A&T offen ist und die US-Börse offen hat. Gehandelt wird nur bei hoher Zuversicht. Stop-Loss und Gewinnziel setzt das Programm selbst um. Alles steht im Protokoll." },
  { titel: "Besser auf kleinen Handys", text: "Die Bereiche oben passen jetzt auch auf schmale Bildschirme, ohne dass etwas abgeschnitten wird." },
  { besitzer: true, titel: "Übungs-Depot: die KI handelt für dich", text: "Neuer Bereich „Depot“: echte Kurse, Spielgeld. Die Rolle „Halal-Trader“ analysiert Aktien und handelt selbst, bis zu deinem Tageslimit sofort, darüber nur mit deiner Freigabe. Halal ist fest eingebaut: nur Aktien von deiner Halal-Liste, kein Hebel, keine Leerverkäufe. Für Kurse brauchst du einen kostenlosen Schlüssel von finnhub.io." },
  { besitzer: true, titel: "Überweisungen vorbereiten (Revolut)", text: "Sag dem Mentor, wem du wie viel überweisen willst. Er prüft die IBAN und legt alles unter „Geld → Überweisungen“ zum Kopieren bereit. Senden musst du in der Revolut-App, weil Revolut für Privatkonten keine Schnittstelle anbietet." },
  { titel: "Klüger und direkter", text: "A&T denkt jetzt wie ein erfahrener Unternehmer: prüft Nachfrage, Marge und Konkurrenz, sagt offen, wenn eine Idee schwach ist, nennt konkrete Anbieter und Preise und antwortet ohne unnötige Warnhinweise. Neue Gespräche nutzen das sofort." },
  { titel: "Gründlich-Modus bei der lokalen KI", text: "Stellst du im Mentor unten „Gründlich“ ein, denkt die lokale KI vor der Antwort nach. Das dauert länger, die Antworten werden aber besser." },
  { titel: "Grösseres Modell für starke PCs", text: "Hat dein PC 32 GB Arbeitsspeicher oder mehr, lädt „A&T - Lokale KI einrichten“ (Startmenü) jetzt das grössere Modell qwen3:14b. A&T nimmt automatisch das beste vorhandene Modell." },
  { titel: "Updates kommen von selbst", text: "A&T aktualisiert sich beim Start automatisch, wenn du es über die Verknüpfung auf dem Desktop oder im Startmenü öffnest." },
  { titel: "KI ohne Limit auf deinem PC", text: "A&T kann auf deinem eigenen PC rechnen: kostenlos, ohne Tageslimit, ohne Konto. Unter Windows: „A&T - Lokale KI einrichten“ im Startmenü oder „Lokale KI installieren.cmd“ im A&T-Ordner." },
  { titel: "Sadaqa-Vorschlag statt „Reinigung“", text: "Im Geldbuch gibt es keine „Reinigung“ mehr, sondern einen Sadaqa-Vorschlag (wählbar unter „Ich“). Es wird nie etwas abgezogen." },
  { titel: "Deine Daten bleiben", text: "Gespräche, Gedächtnis, Aufgaben und Geldbuch sind unverändert da. Du musst nichts neu einrichten." }
];

function versionNeuer(a, b) { // ist a neuer als b?
  var x = String(a).split(".").map(Number), y = String(b).split(".").map(Number);
  for (var i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
  }
  return false;
}

var Neuigkeiten = (function () {
  var $ = function (s) { return document.querySelector(s); };

  function zeigen() {
    $("#neu-version").textContent = "Version " + APP_VERSION;
    $("#neu-liste").innerHTML = NEUIGKEITEN.filter(function (n) { return !n.besitzer || istBesitzer(); }).map(function (n) {
      return "<li><strong>" + n.titel.replace(/</g, "&lt;") + "</strong><br><span class='leise'>" + n.text.replace(/</g, "&lt;") + "</span></li>";
    }).join("");
    $("#neuigkeiten").classList.remove("versteckt");
    document.body.classList.add("gesperrt");
  }
  function schliessen() {
    Z.einstellungen.gesehenVersion = APP_VERSION;
    speichern();
    $("#neuigkeiten").classList.add("versteckt");
    document.body.classList.remove("gesperrt");
  }
  $("#neu-ok").onclick = schliessen;

  // Bestehende Kunden sehen das einmal pro Version. Neue Kunden bekommen den Einrichtungs-Assistenten.
  function beimStart() {
    var e = Z.einstellungen;
    if (!e.eingerichtet) { e.gesehenVersion = APP_VERSION; speichern(); return; }
    if (e.gesehenVersion !== APP_VERSION) zeigen();
  }

  // Windows-Version (Datei auf dem PC): einmal am Tag nach Updates schauen.
  // Online (GitHub Pages) kommt die neue Version von selbst.
  function updatePruefen(sofort) {
    if (location.protocol !== "file:") return Promise.resolve(null);
    var e = Z.einstellungen;
    if (!sofort && e.updateGeprueft === heuteISO()) return Promise.resolve(e.updateVersion || null);
    return fetch(VERSION_URL + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
      e.updateGeprueft = heuteISO();
      e.updateVersion = d && d.version && versionNeuer(d.version, APP_VERSION) ? d.version : "";
      speichern();
      return e.updateVersion || null;
    }).catch(function () { return null; });
  }

  return { beimStart: beimStart, zeigen: zeigen, updatePruefen: updatePruefen };
})();
