"""Erzeugt das Übergabe-Dokument für A&T als PDF."""
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
                                PageBreak, KeepTogether, ListFlowable, ListItem)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

pdfmetrics.registerFont(TTFont("Sans", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("Sans-Bold", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("Mono", "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"))
pdfmetrics.registerFontFamily("Sans", normal="Sans", bold="Sans-Bold", italic="Sans", boldItalic="Sans-Bold")

GOLD = colors.HexColor("#B8860B")
DUNKEL = colors.HexColor("#1B2230")
GRAU = colors.HexColor("#5B6478")
HELL = colors.HexColor("#F4F1E8")
LINIE = colors.HexColor("#D9D3C2")

S = {
    "titel": ParagraphStyle("titel", fontName="Sans-Bold", fontSize=26, leading=31, textColor=DUNKEL, spaceAfter=6),
    "unter": ParagraphStyle("unter", fontName="Sans", fontSize=12.5, leading=17, textColor=GRAU, spaceAfter=18),
    "h1": ParagraphStyle("h1", fontName="Sans-Bold", fontSize=16, leading=21, textColor=GOLD, spaceBefore=14, spaceAfter=7),
    "h2": ParagraphStyle("h2", fontName="Sans-Bold", fontSize=12, leading=16, textColor=DUNKEL, spaceBefore=9, spaceAfter=4),
    "p": ParagraphStyle("p", fontName="Sans", fontSize=9.6, leading=14, textColor=DUNKEL, spaceAfter=5, alignment=TA_LEFT),
    "klein": ParagraphStyle("klein", fontName="Sans", fontSize=8.4, leading=12, textColor=GRAU, spaceAfter=4),
    "zelle": ParagraphStyle("zelle", fontName="Sans", fontSize=8.6, leading=12, textColor=DUNKEL),
    "zellek": ParagraphStyle("zellek", fontName="Sans-Bold", fontSize=8.6, leading=12, textColor=DUNKEL),
    "code": ParagraphStyle("code", fontName="Mono", fontSize=8.2, leading=11.5, textColor=DUNKEL, backColor=HELL,
                           borderPadding=(5, 6, 5, 6), spaceBefore=3, spaceAfter=8, leftIndent=4, rightIndent=4),
    "kasten": ParagraphStyle("kasten", fontName="Sans", fontSize=9.4, leading=13.5, textColor=DUNKEL, backColor=HELL,
                             borderPadding=(7, 8, 7, 8), spaceBefore=4, spaceAfter=10, leftIndent=6, rightIndent=6),
}

def P(t, st="p"): return Paragraph(t, S[st])
def H1(t): return P(t, "h1")
def H2(t): return P(t, "h2")
from reportlab.platypus import Preformatted
def C(t): return Preformatted(t, S["code"])

LISTE = ParagraphStyle("liste", parent=S["p"], leftIndent=16, bulletIndent=3, bulletFontName="Sans-Bold", bulletColor=GOLD, spaceAfter=3)
def liste(punkte, nummern=False):
    teile = [Paragraph(x, LISTE, bulletText=(str(i + 1) + "." if nummern else "•")) for i, x in enumerate(punkte)]
    teile.append(Spacer(1, 4))
    return KeepTogether(teile) if len(punkte) <= 4 else ListBlock(teile)

class ListBlock(list):
    pass

def tabelle(kopf, zeilen, breiten):
    daten = [[P(k, "zellek") for k in kopf]] + [[P(z, "zelle") for z in r] for r in zeilen]
    t = Table(daten, colWidths=[b * mm for b in breiten], repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), HELL),
        ("LINEBELOW", (0, 0), (-1, 0), 0.8, GOLD),
        ("LINEBELOW", (0, 1), (-1, -1), 0.4, LINIE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4), ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 3.5), ("BOTTOMPADDING", (0, 0), (-1, -1), 3.5),
    ]))
    return t

def seite(c, doc):
    c.saveState()
    c.setFont("Sans", 7.5); c.setFillColor(GRAU)
    c.drawString(18 * mm, 10 * mm, "A&T · Übergabe-Dokument · Version 5.20")
    c.drawRightString(A4[0] - 18 * mm, 10 * mm, "Seite %d" % doc.page)
    c.setStrokeColor(GOLD); c.setLineWidth(0.6); c.line(18 * mm, 13.5 * mm, A4[0] - 18 * mm, 13.5 * mm)
    c.restoreState()

inhalt = []
def A(x):
    if isinstance(x, ListBlock): inhalt.extend(x)
    else: inhalt.append(x)

# ---------- Titel ----------
A(Spacer(1, 18 * mm))
A(P("A&amp;T · Amanah &amp; Tijara", "titel"))
A(P("Übergabe-Dokument für die Weiterentwicklung<br/>Stand: Version 5.20 · 29. November 2026", "unter"))
A(P("<b>Wofür dieses Dokument ist:</b> Es beschreibt das ganze KI-System A&amp;T so, dass eine andere Person (Entwicklerin, Entwickler "
    "oder eine KI wie Claude) es verstehen, betreiben und weiterentwickeln kann: Ziel und Regeln, Aufbau, alle Funktionen, "
    "wie man eine neue Version veröffentlicht, wie man testet, was sicher bleiben muss und was noch offen ist.", "kasten"))
A(P("<b>Nicht enthalten (bewusst):</b> API-Schlüssel, Passwörter, der Besitzer-Code und persönliche Daten. "
    "Diese gibt die Besitzerin oder der Besitzer bei Bedarf separat und persönlich weiter (siehe Kapitel 9 und 10).", "kasten"))
A(H1("Inhalt"))
A(liste(["Was A&amp;T ist und welche Regeln gelten", "Wo alles liegt", "Technischer Aufbau", "Dateien und ihre Aufgaben",
         "Funktionen im Detail", "Depot und selbstständiger Handel", "Eine neue Version veröffentlichen", "Testen",
         "Sicherheit, Schlüssel und Besitzer-Code", "Versteckte Funktion: der Besitzer-Modus", "Bekannte Grenzen und offene Punkte", "Spickzettel: wichtige Funktionen im Code"], True))

# ---------- 1 ----------
A(PageBreak())
A(H1("1. Was A&amp;T ist und welche Regeln gelten"))
A(P("A&amp;T (Amanah &amp; Tijara, „Vertrauen und Handel“) ist ein persönlicher KI-Mentor als Web-App. Er soll eine Person zu einem "
    "<b>regelmässigen, möglichst automatisierten und halalen Cashflow</b> führen: Ideen finden, Pläne erstellen (Businessplan, Marketing, "
    "Finanzen), Aufgaben planen, Geld buchen und im Besitzer-Modus ein Übungs-Depot mit Halal-Aktien führen. Dazu gehört „Akhi“, ein "
    "Sprach-Assistent im Stil von Jarvis („Hey Akhi“)."))
A(H2("Grundsätze, die überall gelten"))
A(liste([
    "<b>Halal ist die oberste Regel.</b> Keine Zinsen (Riba), kein Glücksspiel (Maysir), keine übermässige Unsicherheit (Gharar), keine verbotenen Branchen. Bei Verbotenem immer eine erlaubte Alternative anbieten. Sadaqa nur als freiwilliger Vorschlag.",
    "<b>Nasheed statt Musik:</b> Für Videos und Inhalte nie Musik vorschlagen.",
    "<b>Schweizer Rechtschreibung</b> (ss statt ß), Beträge meist in CHF, Bezug auf Schweizer Recht und Steuern.",
    "<b>So einfach wie möglich:</b> Die Person will wenig Technik. Neue Funktionen müssen ohne Anleitung verständlich sein.",
    "<b>Ehrlich:</b> Kein „schnell reich“, keine erfundenen Zahlen, Schätzungen kennzeichnen.",
    "<b>Daten bleiben auf dem Gerät:</b> Kein eigener Server. Alles liegt im Browser (localStorage).",
    "<b>Claude ist die Haupt-KI</b>, Gemini die Gratis-Alternative, lokal läuft Ollama (z. B. Hermes 3). ChatGPT wurde auf Wunsch entfernt.",
]))
A(H2("Zwei Nutzerarten"))
A(P("<b>Kundinnen und Kunden</b> sehen Heute, Mentor, Vorbilder, Geld und Ich, dazu Akhi. <b>Der Besitzer</b> schaltet mit einem "
    "geheimen Besitzer-Code zusätzlich das Depot (Aktien, selbstständiger Handel, Yuh) und weitere Modi frei."))

# ---------- 2 ----------
A(H1("2. Wo alles liegt"))
A(tabelle(["Was", "Ort"], [
    ["Quellcode (Haupt-Repo)", "github.com/LATIF-TORRES/Gian-Luca-Torres, Branch <b>claude/epic-hypatia-7apja5</b>, Ordner <b>ki-system/</b>"],
    ["Handy- und Web-Version (live)", "https://latif-torres.github.io (Repo LATIF-TORRES/latif-torres.github.io, Branch main, GitHub Pages)"],
    ["Windows-Paket", "ki-system/download/A-und-T-Windows.zip im Haupt-Repo (wird mit windows/paket-bauen.py gebaut)"],
    ["Versionsprüfung Windows", "ki-system/version.json (die Windows-Fassung vergleicht beim Start damit und aktualisiert sich selbst)"],
    ["Tests", "ki-system/tests/ (mit README)"],
    ["Halal-Aktienliste bauen", "ki-system/werkzeuge/welt-bauen.py erzeugt js/halal-welt.js"],
], [45, 129]))
A(P("Hinweis: Im Haupt-Repo liegen auch andere Projekte (eine Expo/React-App im Wurzelordner, Ordner deutschkurs, mathe, padel3d). "
    "Sie gehören <b>nicht</b> zu A&amp;T. A&amp;T ist nur der Ordner ki-system.", "klein"))

# ---------- 3 ----------
A(H1("3. Technischer Aufbau"))
A(liste([
    "<b>Reines HTML, CSS und JavaScript</b> ohne Build-Schritt und ohne Framework. Jede Datei in js/ ist ein normales Skript mit globalen Funktionen.",
    "<b>Reihenfolge der Skripte</b> (wichtig, weil Dateien sich gegenseitig nutzen): marked, purify, daten, speicher, halal-welt, depot, yuh, ki, gemini, lokal, stimme, einrichtung, neuigkeiten, wissen, export, import, rat, lernen, akhi, app.",
    "<b>Zustand:</b> ein Objekt <b>Z</b> (speicher.js), gespeichert in localStorage unter <b>torres-ki-v1</b>. Beim Laden werden nur Schlüssel übernommen, die in <b>leererZustand()</b> stehen. <b>Neue Felder dort ergänzen</b>, sonst gehen sie beim Neuladen verloren.",
    "<b>Kompakt speichern:</b> Der Hintergrund-Kontext jeder Frage wird als „&lt;kontext&gt;(gekürzt)&lt;/kontext&gt;“ gespeichert, die Halal-Liste nur als Abweichung von halal-welt.js (halalKompakt).",
    "<b>Schutz vor Datenverlust:</b> zusätzliche kleine Sicherung der Einstellungen (Schlüssel <b>torres-ki-v1-basis</b>), Kopie bei unlesbaren Daten, Kennung pro Speicherung (<b>torres-ki-v1-rev</b>) gegen Überschreiben durch ein zweites oder altes Fenster, Kürzen alter Gespräche bei vollem Speicher.",
    "<b>Installierbar (PWA):</b> manifest.webmanifest und Service Worker sw.js (Netzwerk zuerst, Cache als Ersatz). Der Cache-Name (z. B. a-und-t-v32) muss bei jeder Version erhöht werden.",
    "<b>Windows:</b> Startet über Edge im App-Modus mit file://-Adresse. starten.ps1 prüft beim Start version.json und lädt Updates selbst.",
    "<b>KI-Anbindung direkt aus dem Browser:</b> Claude über das offizielle JavaScript-SDK (per jsDelivr geladen), Gemini über REST, lokale KI über Ollama (http://127.0.0.1:11434).",
]))

# ---------- 4 ----------
A(H1("4. Dateien und ihre Aufgaben"))
A(tabelle(["Datei", "Aufgabe"], [
    ["index.html", "Alle Ansichten (Tabs Heute, Mentor, Vorbilder, Geld, Depot, Ich), Einrichtung, Akhi-Overlay"],
    ["css/style.css", "Gestaltung; Farben als Variablen in :root, helles und dunkles Design"],
    ["js/daten.js", "Grundauftrag der KI (Regeln 1 bis 17), Modi des Mentors, Vorbilder, Plan-Standards (PLAN_STANDARDS), Vorschlags-Knöpfe, AUFTRAG_VERSION"],
    ["js/speicher.js", "Zustand Z, Laden und Speichern, Schutz vor Datenverlust, kontextFuerKi() (was die KI bei jeder Frage über die Person erfährt)"],
    ["js/ki.js", "Claude-Anbindung, eigene Werkzeuge (merken, aufgabe_anlegen, buchung_eintragen), werkzeugAusfuehren"],
    ["js/gemini.js", "Gemini: Modellliste, automatische Wahl (Pro für schwere Aufgaben, sonst Flash), Wechsel bei Limit"],
    ["js/lokal.js", "Ollama (lokale KI); bevorzugt Hermes 3, sonst Qwen"],
    ["js/rat.js", "„Rat der KIs“: mehrere KIs fragen und die beste Antwort zusammenführen"],
    ["js/lernen.js", "Tägliches Lernen: Rückblick, Fakten, Regeln, Rückmeldungen mit Daumen hoch und runter"],
    ["js/akhi.js", "Akhi: Dashboard, Werkzeuge (Dokumente, Checklisten), zweite Prüfrunde für Pläne, Sprachausgabe, Gesprächsmodus"],
    ["js/stimme.js", "Spracherkennung und Weckwort „Hey Akhi“ (auch Fehlerkennungen wie „Achim“)"],
    ["js/wissen.js", "Bibliothek mit 22 Modulen (Cashflow, Businessplan, Marketing, Digistore24, Reselling, Gründen in der Schweiz …)"],
    ["js/export.js / js/import.js", "Speichern als Google Docs, PDF, Word, Text; Hochladen von PDF, Word, Text"],
    ["js/einrichtung.js", "Einrichtungs-Assistent beim ersten Start (inkl. „Sicherung laden“)"],
    ["js/neuigkeiten.js", "APP_VERSION, Liste „Das ist neu“, Update-Hinweis"],
    ["js/depot.js", "Besitzer-Code, Übungs-Depot, Kurse (Finnhub), Halal-Liste, Scanner, selbstständiger Handel, Bilanz"],
    ["js/yuh.js", "Echtgeld halbautomatisch über Yuh (Vorschläge, die die Person selbst ausführt)"],
    ["js/halal-welt.js", "Weltweite Halal-Aktienliste (3'624 Titel, 51 Länder), automatisch erzeugt"],
    ["windows/", "Start- und Installationsskripte, Paketbau, „Lokale KI installieren“, „Hermes installieren“"],
], [42, 132]))

# ---------- 5 ----------
A(PageBreak())
A(H1("5. Funktionen im Detail"))
A(H2("Mentor (Tab „Mentor“)"))
A(P("Chat mit Modi (Stratege, Verkauf, Rechner, Vermögen, Halal, Trader nur für den Besitzer, Spiegel, Coach). Jede Antwort folgt dem "
    "Grundauftrag in daten.js: zuerst die Frage beantworten, dann „Was dazu gehört“ (fehlende Pläne), dann „Deine nächsten Schritte“ "
    "(nur echte Handlungen, nie „Nenne mir …“), am Ende 2 bis 3 Vorschläge als Knöpfe (Zeilen, die mit „&gt;&gt;“ beginnen)."))
A(H2("Akhi (runder Knopf, oder „Hey Akhi“)"))
A(liste([
    "Antwortet mit Stimme <b>und</b> Text. Gesprochen werden Antwort, Fehlendes, nächster Schritt und Vorschläge. „Ja“ führt den ersten Vorschlag aus.",
    "Werkzeuge: dokument_erstellen, checkliste_erstellen, wissen_nachschlagen, aufgabe_anlegen, merken.",
    "Pläne folgen Profi-Standards (Strategie-, Business-, Marketing-, Finanz-, Content-, Automatisierungsplan). Mit Gratis-KIs folgt eine zweite Prüfrunde (dokumentVerbessern).",
    "Sprachausgabe in Stücken. Auf dem iPhone wird die Stimme beim ersten Tippen freigeschaltet. Bei laufendem Sprechen ist das Mikrofon pausiert.",
    "Hinweis iPhone: Mit eingeschaltetem Stumm-Schalter bleibt Akhi oft stumm.",
]))
A(H2("KI-Anbieter"))
A(tabelle(["Anbieter", "Kosten", "Hinweise"], [
    ["Claude (empfohlen)", "Guthaben nötig (API, Einzelperson)", "Bestes Ergebnis. Standardmodell im Code. Schlüssel beginnt mit sk-ant-"],
    ["Gemini", "gratis mit Tageslimit", "A&amp;T wählt selbst: Pro für Pläne und Akhi, Flash für Alltag und Handelsrunden. Schlüssel von aistudio.google.com, beginnt mit AIza"],
    ["Lokal (Ollama)", "gratis, ohne Limit", "Nur am PC. „Hermes installieren.cmd“ lädt Hermes 3; schwächer als Claude und Gemini Pro"],
], [34, 38, 102]))
A(H2("Gedächtnis und Lernen"))
A(P("Fakten über die Person (Z.gedaechtnis), gelernte Regeln und Rückblicke (Z.lernen). Einmal am Tag fasst die KI neue Gespräche zusammen. "
    "Ein Daumen runter mit Begründung wird sofort eine Regel. Alles steht unter „Ich“ und fliesst in jede Antwort ein (lernKontext)."))
A(H2("Sicherung"))
A(P("Unter Ich → Daten: Sicherung herunterladen (optional „Mit Schlüsseln“). Beim Neu-Einrichten auf der ersten Seite „Sicherung laden“. "
    "Alle 14 Tage erinnert A&amp;T an eine Sicherung. Handy und Laptop haben getrennte Daten."))
A(H2("Weitere Bereiche"))
A(P("<b>Heute:</b> Aufgaben und Tagesüberblick. <b>Geld:</b> Einnahmen und Ausgaben, Sadaqa-Vorschlag, Überweisungen vorbereiten. "
    "<b>Vorbilder:</b> Prinzipien erfolgreicher Unternehmer (nur halale Prinzipien)."))

# ---------- 6 ----------
A(PageBreak())
A(H1("6. Depot und selbstständiger Handel (nur Besitzer)"))
A(H2("Kurse und Daten"))
A(liste([
    "Kurse über Finnhub (kostenloser Schlüssel; liefert nur US-Börsen, auch ausländische Firmen mit US-Notierung).",
    "Kurse werden 15 Sekunden zwischengespeichert. Dauerhaft gespeichert: Positionen, Orders, Tagesschwankung je Aktie (15 Tage).",
    "Halal-Liste: 3'624 Aktien aus schariakonformen Fonds und Listen. Kaufen nur von dieser Liste, nur eigenes Geld, keine Leerverkäufe, russische Titel gesperrt.",
]))
A(H2("Ablauf, solange A&amp;T offen ist (US-Börse Mo bis Fr, 15:30 bis 22:00 Schweizer Zeit)"))
A(liste([
    "Scanner: prüft jede Minute etwa 35 Aktien und sucht Kandidaten „mit Kraft“ (im Plus, nahe Tageshoch, nicht über +12 %).",
    "Alle 30 Minuten eine Handelsrunde: Die KI wählt höchstens einen Kauf mit Zuversicht ab 5/10 und muss order_aufgeben aufrufen.",
    "Das Programm (nicht die KI) schützt jede Position alle 2 Minuten: Stop nach Schwankung (mind. 2 %, höchstens eingestellter Höchstverlust, Standard 5 %), nachziehender Stop, ab Gewinnziel die Hälfte verkaufen.",
]))
A(H2("Fest eingebaute Risikoregeln"))
A(tabelle(["Regel", "Wirkung"], [
    ["Positionsgrösse", "höchstens 20 % des Geldes und höchstens 1 % des Depots Risiko bis zum Stop; zu grosse Orders werden verkleinert"],
    ["Tageslimit", "automatische Käufe passen sich dem verbleibenden Tageslimit an (Standard 2000 $)"],
    ["Verlust-Bremse", "nach 2 Verlust-Trades oder −2 % an einem Tag keine neuen Käufe"],
    ["Marktfilter", "sind weniger als 30 % der geprüften Aktien im Plus: keine Käufe"],
    ["Feiertag", "sind die Kurse älter als 2 Stunden: keine Runde"],
    ["Börsenschluss", "in den letzten 30 Minuten keine Käufe"],
    ["Wiederholung", "nicht zweimal dieselbe Aktie am selben Tag, keine Verbilligung im Minus"],
    ["Gebühren", "0,5 % pro Order (einstellbar); im Einstand und im Ergebnis enthalten"],
], [34, 140]))
A(H2("Bilanz"))
A(P("Die Karte „Bilanz“ zeigt abgeschlossene Trades, Trefferquote, Ergebnis nach Gebühren, Ø Gewinn und Ø Verlust, Profit-Faktor "
    "(über 1 = lohnt sich) und den Vergleich mit dem einfachen Halten des Halal-ETF SPUS seit dem ersten Öffnen nach Version 5.18. "
    "Die KI sieht diese Bilanz in jeder Handelsrunde."))
A(H2("Yuh (Echtgeld, halbautomatisch)"))
A(P("Yuh hat keine Schnittstelle. A&amp;T erstellt Kauf- und Verkaufsvorschläge mit Stop und Ziel. Die Person handelt selbst in der "
    "Yuh-App und bestätigt in A&amp;T. Danach überwacht A&amp;T die Position und schlägt Verkäufe vor. Kaufvorschläge verfallen nach 30 Minuten."))
A(P("<b>Ehrliche Einschätzung:</b> Die Handelsstrategie hat keinen nachgewiesenen Vorteil. Erst wenn die Bilanz nach einigen Wochen "
    "einen Profit-Faktor klar über 1 zeigt und den ETF-Vergleich schlägt, sollte echtes Geld eingesetzt werden.", "kasten"))

# ---------- 7 ----------
A(PageBreak())
A(H1("7. Eine neue Version veröffentlichen"))
A(liste([
    "Code ändern (im Ordner ki-system).",
    "In js/neuigkeiten.js <b>APP_VERSION</b> erhöhen und oben in NEUIGKEITEN einen Eintrag ergänzen (kurz, verständlich; „besitzer: true“ für Depot-Themen).",
    "In <b>version.json</b> dieselbe Version eintragen.",
    "In <b>sw.js</b> den Cache-Namen erhöhen (a-und-t-v32 wird a-und-t-v33). Neue Dateien in die Liste DATEIEN aufnehmen.",
    "Wurden Regeln für die KI geändert (daten.js): <b>AUFTRAG_VERSION</b> erhöhen. Dann bekommen bestehende Gespräche die neuen Regeln.",
    "Neue js-Dateien zusätzlich in index.html (Reihenfolge!) und in windows/paket-bauen.py (APP_DATEIEN) eintragen.",
    "Tests laufen lassen (Kapitel 8).",
    "Windows-Paket bauen: im Ordner ki-system <b>python3 windows/paket-bauen.py</b>.",
    "Committen und auf den Branch claude/epic-hypatia-7apja5 pushen.",
    "Für die Handy-Version diese Dateien ins Repo latif-torres.github.io kopieren und auf main pushen: index.html, manifest.webmanifest, css/style.css, js/lib/marked.min.js, js/lib/purify.min.js, alle Dateien aus js/, a-und-t-192.png, a-und-t-512.png, sw.js, version.json.",
    "Nach 1 bis 2 Minuten ist die neue Version online. Nutzer müssen A&amp;T einmal ganz schliessen und neu öffnen.",
], True))
A(C("cd ki-system\npython3 windows/paket-bauen.py\ngit add -A && git commit -m \"A&T 5.20: …\" && git push origin claude/epic-hypatia-7apja5"))

# ---------- 8 ----------
A(H1("8. Testen"))
A(P("23 automatische Browser-Tests mit Playwright liegen in ki-system/tests/ (Anleitung im README dort). Alle KI-Dienste und Finnhub "
    "werden simuliert, es braucht keine echten Schlüssel. Jeder Test endet mit „Fehler: []“, wenn alles in Ordnung ist."))
A(C("cd ki-system\npython3 -m http.server 8765        # Fenster 1\nnode tests/depot-pruef-test.js      # Fenster 2, ebenso die anderen Tests"))
A(P("Vor dem Veröffentlichen mindestens prüfen: geraete.js (Darstellung auf 7 Gerätegrössen), die Tests für den geänderten Bereich und "
    "einmal die echte App auf Handy und Laptop. Echte Geräte (iPhone-Stimme, Windows-Skripte) lassen sich nicht automatisch testen."))

# ---------- 9 ----------
A(H1("9. Sicherheit, Schlüssel und Besitzer-Code"))
A(P("Neuen Besitzer-Code setzen (Beispiel-Code, nicht den echten verwenden):"))
A(C("echo -n \"AT-ABCD-EFGH-IJKL\" | sha256sum      # Ergebnis in depot.js bei BESITZER_HASH eintragen"))
A(liste([
    "<b>Schlüssel</b> (Claude, Gemini, Finnhub) gehören nur in die App der jeweiligen Person, nie in den Code, nie ins Repo, nie in einen Chat.",
    "<b>Besitzer-Code:</b> Im Code steht nur sein SHA-256-Hash (BESITZER_HASH in depot.js), nie der Code selbst. Der Code hat die Form AT-XXXX-XXXX-XXXX.",
    "<b>Code weitergeben:</b> nur persönlich und getrennt von diesem Dokument.",
    "<b>Neuen Code setzen:</b> neuen Code wählen, den Hash berechnen und BESITZER_HASH ersetzen. Danach gilt nur noch der neue Code.",
    "Die Repos sind öffentlich. Darum nie Schlüssel, Codes oder persönliche Daten committen.",
    "Keine Hilfe beim Umgehen von Identitäts- oder Wohnsitzprüfungen bei Banken oder Brokern.",
]))

# ---------- 10 ----------
A(H1("10. Versteckte Funktion: der Besitzer-Modus"))
A(P("A&amp;T hat eine versteckte Funktion: den <b>Besitzer-Modus</b>. Kundinnen und Kunden sehen sie nicht. Nur wer den geheimen "
    "Besitzer-Code kennt, schaltet damit das Depot und weitere Profi-Funktionen frei. So kann dieselbe App an Kunden gehen, ohne dass "
    "diese an Aktienhandel, Überweisungen oder Echtgeld-Vorschläge kommen."))
A(H2("So schaltet man ihn frei"))
A(liste([
    "Tab <b>„Ich“</b> öffnen und ganz nach unten zur Karte <b>„Daten“</b> scrollen.",
    "<b>Fünfmal</b> auf die Zeile mit der Versionsnummer tippen („A&amp;T Version …“). Erst dann erscheint ein Eingabefeld.",
    "Den Besitzer-Code eingeben (Form AT-XXXX-XXXX-XXXX). Gross- und Kleinschreibung, Leerzeichen und fehlende Bindestriche spielen keine Rolle.",
    "Auf <b>„Freischalten“</b> tippen. Neben der Versionsnummer steht danach „Besitzer-Modus“, oben erscheint der Tab <b>„Depot“</b>.",
], True))
A(P("Der Modus gilt pro Gerät und Browser. Er bleibt nach dem Schliessen erhalten. Eine Sicherung „mit Schlüsseln“ nimmt ihn mit, "
    "eine normale Sicherung nicht. Ausschalten: unter „Ich“ → „Besitzer-Modus ausschalten“. Die Depot-Daten bleiben dabei gespeichert."))
A(H2("Was er freischaltet"))
A(tabelle(["Bereich", "Was dazukommt"], [
    ["Tab „Depot“", "Übungs-Depot, Halal-Liste (3'624 Aktien), Fonds, Scanner, selbstständiger Handel, Bilanz, Yuh-Echtgeld-Vorschläge"],
    ["Tab „Geld“", "Karte „Überweisungen“: Zahlungen vorbereiten (IBAN-Prüfung, ausgeführt wird in der Bank-App)"],
    ["Mentor", "Modus „Halal-Trader“"],
    ["KI-Werkzeuge", "kurs_abfragen, halal_pruefen, halal_liste_suchen, kandidaten_scannen, depot_anzeigen, order_aufgeben, ueberweisung_vorbereiten"],
    ["Regeln der KI", "zusätzliche Depot-Regeln (DEPOT_AUFTRAG) und der Depot-Stand im Kontext jeder Frage"],
    ["Akhi-Dashboard", "Zeilen „Übungs-Depot“, „US-Börse“ und „Yuh-Vorschläge“"],
    ["„Das ist neu“", "Einträge mit besitzer: true sehen nur Besitzer"],
], [34, 140]))
A(H2("So funktioniert es technisch"))
A(liste([
    "<b>Schalter:</b> Z.einstellungen.besitzer (true oder false). Abfrage überall mit <b>istBesitzer()</b> (speicher.js).",
    "<b>Prüfung:</b> besitzerCodePruefen(code) in depot.js. Der eingegebene Code wird vereinheitlicht (besitzerCodeNormal) und mit SHA-256 gehasht. Stimmt der Hash mit <b>BESITZER_HASH</b> überein, ist der Code richtig. Der Code selbst steht nirgends im Programm.",
    "<b>Anzeige:</b> besitzerAnzeigen() in app.js blendet Tab, Knöpfe und Modi ein oder aus. Die fünf Klicks zählt versionKlicks.",
    "<b>Schutz im Programm:</b> Auch die KI-Werkzeuge prüfen istBesitzer(). Ohne Besitzer-Modus gibt es sie gar nicht.",
], False))
A(H2("Code wechseln"))
A(P("Neuen Code wählen (Form AT-XXXX-XXXX-XXXX), Hash berechnen, in depot.js bei BESITZER_HASH eintragen, neue Version veröffentlichen "
    "(Kapitel 7). Geräte, die schon freigeschaltet sind, bleiben es. Neue Geräte brauchen den neuen Code. Den Code nie als Beispiel in "
    "Kommentare, Tests oder Dokumente schreiben: Das Repo ist öffentlich."))
A(C("echo -n \"AT-ABCD-EFGH-IJKL\" | sha256sum      # Beispiel-Code, nicht den echten verwenden"))
A(H2("Eine solche versteckte Funktion in eine andere App einbauen"))
A(liste([
    "Einen Schalter im gespeicherten Zustand anlegen (z. B. einstellungen.besitzer = false) und eine Funktion istBesitzer().",
    "Einen unauffälligen Auslöser bauen (z. B. fünfmal auf die Versionsnummer tippen), der ein Eingabefeld zeigt.",
    "Nur den SHA-256-Hash des Codes im Programm speichern und die Eingabe damit vergleichen.",
    "Alle geschützten Ansichten, Knöpfe und KI-Werkzeuge an istBesitzer() koppeln, nicht nur verstecken.",
    "Einen Knopf zum Ausschalten anbieten.",
], True))
A(C("""const HASH = "…";                          // sha256 des Codes
async function sha256(t) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return [...new Uint8Array(b)]
    .map(x => x.toString(16).padStart(2, "0")).join("");
}
let klicks = 0;
version.onclick = () => { if (++klicks >= 5) codeFeld.hidden = false; };
codeForm.onsubmit = async e => {
  e.preventDefault();
  const h = await sha256(codeFeld.value.trim().toUpperCase());
  if (h === HASH) {
    zustand.besitzer = true;
    speichern();
    anzeigen();
  }
};"""))
A(P("Hinweis: Ein versteckter Modus in einer Web-App schützt vor neugierigen Kunden, aber nicht vor Fachleuten, die den Code der Seite "
    "lesen. Echte Geheimnisse (Schlüssel, Geld) gehören darum nie in die App selbst. Bei A&amp;T liegen sie nur auf dem Gerät der Person.", "klein"))

A(H1("11. Bekannte Grenzen und offene Punkte"))
A(tabelle(["Thema", "Stand / Idee"], [
    ["Handel läuft nur bei offener App", "Idee: Cloud-Version über GitHub Actions (alle 30 Min. während der Börsenzeit, Ergebnisse ins Repo)"],
    ["Bilanz auswerten", "Übungs-Depot 2 bis 4 Wochen laufen lassen, dann Profit-Faktor und SPUS-Vergleich prüfen"],
    ["Nur US-Kurse", "Finnhub gratis liefert nur US-Börsen; andere Börsen erst mit einem Broker mit Schnittstelle (z. B. IBKR)"],
    ["Feiertage", "nur über das Alter der Kurse erkannt, kein Kalender"],
    ["iPhone-Stimme", "Stumm-Schalter kann Akhi stummschalten; Weckwort nur bei offener App im Vordergrund"],
    ["Gemini Pro gratis", "nur wenige Anfragen pro Tag, je nach Konto auch keine; A&amp;T wechselt dann zu Flash"],
    ["Daten pro Gerät", "keine Synchronisation zwischen Handy und Laptop; Übertrag per Sicherungsdatei"],
    ["Tippfehler der KI", "Regeln verlangen fehlerfreies Deutsch, Garantie gibt es nicht; Daumen runter mit Notiz wird eine Regel"],
    ["Tests automatisieren", "Idee: Tests bei jedem Push über GitHub Actions laufen lassen"],
], [46, 128]))

# ---------- 11 ----------
A(H1("12. Spickzettel: wichtige Funktionen im Code"))
A(tabelle(["Funktion", "Datei", "Wozu"], [
    ["grundauftrag(name)", "daten.js", "Systemanweisung der KI"],
    ["auftragAktuell(chat, name)", "daten.js", "bringt bestehende Gespräche auf die aktuellen Regeln"],
    ["planStandardsFuer(text)", "daten.js", "passender Profi-Standard zur Frage"],
    ["vorschlaegeTrennen(text)", "daten.js", "„&gt;&gt; …“-Zeilen als Knöpfe"],
    ["leererZustand(), speichern()", "speicher.js", "Datenmodell und Speichern"],
    ["kontextFuerKi()", "speicher.js", "was die KI über die Person weiss"],
    ["antwortHolen(chat, cb)", "ki.js", "verteilt an Claude, Gemini oder Lokal"],
    ["geminiKandidaten(e, schwer)", "gemini.js", "Reihenfolge der Gemini-Modelle"],
    ["rueckblickMachen()", "lernen.js", "täglicher Lern-Rückblick"],
    ["akhiSprechteil(), akhiSprechen()", "akhi.js", "was Akhi laut sagt"],
    ["orderAufgeben(), orderBuchen()", "depot.js", "Kauf und Verkauf im Übungs-Depot"],
    ["stopBerechnen(), regelnPruefen()", "depot.js", "Schutz der Positionen"],
    ["autoRunde(), autoFrage()", "depot.js", "selbstständige Handelsrunde"],
    ["handelsBilanz(), verlustBremse()", "depot.js", "Bilanz und Risikoregeln"],
    ["yuhVorschlag(), yuhPruefen()", "yuh.js", "Echtgeld-Vorschläge"],
], [56, 26, 92]))
A(Spacer(1, 8))
A(P("Ältere Entscheidungen und Details stehen in den Commit-Nachrichten des Branches claude/epic-hypatia-7apja5 "
    "(jede Version beginnt mit „A&amp;T x.y:“ und beschreibt, was und warum geändert wurde).", "klein"))

doc = SimpleDocTemplate(sys.argv[1], pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=20 * mm,
                        title="A&T – Übergabe-Dokument", author="A&T", subject="Übergabe und Weiterentwicklung des KI-Systems A&T")
doc.build(inhalt, onFirstPage=seite, onLaterPages=seite)
print("ok", sys.argv[1])
