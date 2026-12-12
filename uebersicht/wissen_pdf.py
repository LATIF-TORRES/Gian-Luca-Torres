"""Wissens-Zusammenfassung: alles Material, die Regeln und die wichtigsten Lern-Tricks in einem PDF.

Aufruf:  python3 wissen_pdf.py
Ausgabe: wissen-zusammenfassung.pdf

Die Material-Übersicht wird aus den PDFs im Repository gelesen (Dateiname und Seitenzahl),
damit sie immer zum aktuellen Stand passt.
"""
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "deutschkurs" / "vorlagen"))

from blatt import (FIG, INK, L, MUTED, PAGE_H, R, SOFT, W, HexColor, build_pdf, header, hline, mm,  # noqa: E402
                   pdfmetrics, split_lines, text)

OUT = Path(__file__).parent / "wissen-zusammenfassung.pdf"
ACCENT = HexColor("#b7791f")
BOTTOM = 18 * mm

# ---------------------------------------------------------------------------
# Inhalt
# ---------------------------------------------------------------------------
FOLDERS = [  # (Ordner, Fach, Titel, Beschreibung)
    ("deutschkurs/00-einstufungstest", "Deutsch", "Online-Einstufungstest (Erwachsene, B1/B2)",
     "HTML-Test für eine erwachsene Lernende; Ergebnisse online einsehbar."),
    ("deutschkurs/01-haben-und-sein", "Deutsch", "Memory haben und sein",
     "Präsens und Präteritum; je 12 Paare, beidseitig druckbar, Spielregeln separat."),
    ("deutschkurs/02-wortarten", "Deutsch", "Nomen, Verben, Adjektive (3. Klasse)", "Übungsblatt mit Lösung."),
    ("deutschkurs/03-adjektive", "Deutsch", "Adjektive und Steigerung", "Übungsblatt mit Lösung."),
    ("deutschkurs/04-hoerverstaendnis", "Deutsch", "Hörverständnis (4. Klasse)",
     "Übungsblatt und Blatt für die Lehrperson mit Vorlesetext."),
    ("deutschkurs/05-bildlich-ausmalen", "Deutsch", "Bildlich ausmalen: erstes Paket",
     "Übungsblatt (Hund, Katze) und Lernkontrolle (Pferd), je mit Lösung."),
    ("deutschkurs/06-textbausteine", "Deutsch", "Textbausteine mit kann-Trick + Memory",
     "Übungsblatt, Lernkontrolle (Huhn, Schaf) und Memory mit 2 Kartensätzen (Satz ↔ Textbaustein)."),
    ("deutschkurs/07-bildlich-ausmalen-arbeitsblaetter", "Deutsch", "Bildlich ausmalen: 3 Arbeitsblätter",
     "Satz-Treppe, Wortspeicher, Vom Wortspeicher zum Text; Ablaufplan 45 bis 90 Minuten."),
    ("deutschkurs/08-textbausteine-einfach", "Deutsch", "Textbausteine für Anfänger",
     "Ohne Sortieraufgaben; Bausteine Wer? + Textbaustein. Übungsblatt, Lernkontrolle, einfache LK «der Hase»."),
    ("deutschkurs/vorlagen", "Vorlage", "Stundenrapport Nachhilfe",
     "Leere Vorlage (2 Seiten) und Version mit 10 Lektionen, Kopf ausgefüllt."),
    ("franzoesisch/01-cest-moi", "Französisch", "Mille feuilles 4.1 «C'est moi»",
     "Übungsblatt (5 Seiten), Lernkontrolle 1 und schwierigere Lernkontrolle 2, je mit Lösung."),
    ("mathe/raum-und-linien", "Mathe", "Raum und Linien",
     "Probetest, 10 Linien-Aufgaben, Erklärung Aufgabe 7, Zusatz halbe Häuschen und Würfel."),
    ("mathe/spiele-2-klasse", "Mathe", "Rechenspiele zu zweit (2. Klasse)", "Aus einer anderen Sitzung."),
    ("mathe/stellenwerte", "Mathe", "Stellenwerte, Ziffern und Zahlen bis 1'000'000",
     "3 Übungsblätter, Lernkontrolle, Ablaufplan 100 Minuten (LZK 3 am 12.11.2026)."),
    ("mathe/uhrzeit", "Mathe", "Uhrzeit (3. Klasse)",
     "Memory in 3 Stufen, kurzes Übungsblatt (30 Min.) und Lernkontrolle (20 Min.)."),
]

RULES = [
    "Kurze, ganze Sätze. Jede Aufgabe beginnt mit einem Verb: Zeichne, Schreibe, Zähle, Male an.",
    "Jede Teilaufgabe steht auf einer eigenen Zeile und ist allein verständlich.",
    "Keine Verweise auf andere Aufgaben. Bilder bekommen einen Namen (Uhr A, Gebäude E).",
    "Fachbegriffe erklären: senkrecht = rechter Winkel; Fläche = Häuschen zählen; Umfang = Häuschenlängen am Rand.",
    "Genaue Angaben: Anzahl der Lösungen nennen, Einheiten nennen, Grössen ausschreiben.",
    "Möglichst eine eindeutige Lösung. Sind mehrere richtig, steht das im Lösungsblatt.",
    "Schweizer Hochdeutsch: ss statt ß; 30'400 und 1'000'000; Fr. 785'400; Lernkontrolle, Lehrperson, Verwende.",
    "Lieber zeichnen und schreiben lassen als ankreuzen.",
    "Lösungsblatt: dieselben Seiten, Lösung rot eingetragen, kurze Erklärung warum.",
    "Vor dem Abgeben: Lösungen aus denselben Daten berechnen, jede Seite als Bild prüfen, jeden Text "
    "mit Kinderaugen lesen. Bei Messaufgaben: Drucken in Originalgrösse (100 %).",
]

TOOLS = [
    ("Stufen auf jedem Übungsblatt", [
        "★ Stufe 1 (leicht) → ★★ Stufe 2 (mittel) → ♛ Königsdisziplin als letzte Aufgabe. Das motiviert.",
        "Lernkontrollen haben keine Stufen, dafür Punkte pro Aufgabe und ein Total.",
        "Richtwert für Noten: ab 90 % sehr gut, ab 78 % gut, ab 62 % Lernziele erreicht.",
    ]),
    ("Memorys", [
        "24 Karten pro A4-Seite (4 × 6). Seite 1 Vorderseite, Seite 2 Rückseite.",
        "Beidseitig drucken, Wenden an der langen Kante, Grösse 100 %. Jeder Kartensatz hat eine eigene Rückseitenfarbe.",
        "Beim Aufdecken laut sprechen (kann-Satz, Uhrzeit, Verbform). Spielregeln und Lösung immer als eigenes PDF.",
    ]),
]

SUBJECTS = [
    ("Deutsch: Textbausteine", [
        "Ein Textbaustein sagt, was jemand tut. Er hat 2 oder mehr Wörter. Das Tun-Wort steht am Schluss in der "
        "Grundform (-en / -n): Gras fressen, den Ball holen, auf den Baum klettern.",
        "Satz bauen: [Wer?] + [Textbaustein] = Satz. Die Kuh + Gras fressen → Die Kuh frisst Gras. "
        "Das Tun-Wort springt nach vorne und ändert sich (fressen → frisst).",
        "Zauberwort «kann»: Die Kuh frisst Gras. → Die Kuh kann Gras fressen. Alles nach «kann» ist der Textbaustein.",
        "Farben auf den Blättern: Wer? violett, Textbaustein grün, Wie ist …? orange, Wo? / Wann? blau.",
        "Schöner Satz: Wer? → Tun-Wort → Wo? oder Wann? → Rest vom Textbaustein: Die braune Kuh frisst auf der Weide Gras.",
    ]),
    ("Deutsch: Bildlich ausmalen", [
        "Lernziele: zu einem Nomen mind. 10 Nomen, Verben, Adjektive und Textbausteine sammeln; damit einen Text "
        "mit ganzen Sätzen schreiben; Sätze ausmalen; interessante Wörter; Nomen und Satzanfänge gross, Punkt.",
        "Satz-Treppe: pro Stufe eine Frage beantworten. Die Kuh frisst Gras. → Die braune Kuh … → … auf der Weide … "
        "→ … am Morgen …",
        "Satz umstellen: Beginnt der Satz mit Wo oder Wann, steht das Verb direkt danach: Auf der Weide frisst die Kuh Gras.",
        "Wortspeicher mit Hilfsfragen: Was hat das Tier? Was tut es? Wie ist es? Das Tier kann …",
        "Interessante Verben statt «geht»: galoppiert, schleicht, hoppelt, watschelt.",
    ]),
    ("Französisch: Mille feuilles 4.1 «C'est moi»", [
        "Begleiter: le (männlich), la (weiblich), l' (vor Vokal), les (Mehrzahl). Wörter immer mit Begleiter lernen.",
        "mon / ma / mes · ton / ta / tes · son / sa / ses: Das französische Nomen entscheidet, nicht der Besitzer. "
        "ihr Bauch = son ventre; seine Nase = son nez.",
        "Falle: Vor Vokal immer mon / ton / son, auch bei weiblichen Wörtern: mon oreille, ton école.",
        "Aussprache: ou = u, oi = ua, eu = ö, ch = sch, ê = ä; viele Endbuchstaben stumm (pie(d), ne(z)).",
        "Kinder im magazine: Akim (Kongo, Karate, 3-mal pro Woche, Bankier oder Arzt), Shemsi (Casablanca, zeichnen, "
        "basteln, reiten, Pferd Jupiter), Vincent (Montreuil, gehörlos, Steine sammeln, Bogenschiessen), "
        "Turereura (Rangiroa, Tanz, Blumenkronen, Naturwissenschaft).",
        "Bewertung: Nur das Nomen statt des ganzen Ausdrucks (randonnée statt faire de la randonnée) = ½ Punkt.",
    ]),
    ("Mathe: Stellenwerte (3. Klasse)", [
        "Stellenwerttabelle M · HT · ZT · T · H · Z · E; jede Stelle ist 10-mal so viel wert wie die rechts daneben.",
        "Zahlen mit Plättchen lesen; zerlegen (30'400 = 3 ZT + 4 H); bündeln (12 T = 1 ZT + 2 T).",
        "Kein schriftliches Rechnen in der 3. Klasse: Rechnen mit Stellenwerten – zuerst fragen: Welche Stelle "
        "verändert sich?",
        "Schweizer Schreibweise mit Apostroph: 30'400, 1'000'000.",
    ]),
    ("Mathe: Uhrzeit (3. Klasse)", [
        "Kurzer Zeiger (blau) = Stunden, langer Zeiger (rot) = Minuten.",
        "Langer Zeiger auf 12 = volle Stunde, auf 3 = Viertel nach, auf 6 = halb, auf 9 = Viertel vor.",
        "«halb vier» = 3:30 (eine halbe Stunde vor vier). «fünf vor halb vier» = 3:25. Am Nachmittag: 15:30.",
        "Der kurze Zeiger wandert mit: Bei halb neun steht er zwischen 8 und 9.",
    ]),
    ("Mathe: Raum und Linien", [
        "Senkrecht immer zusammen mit «rechter Winkel» und dem Zeichen für den rechten Winkel erklären.",
        "Fläche = Häuschen zählen, Umfang = Häuschenlängen am Rand zählen; Würfelgebäude in «Würfel», nicht «Häuschen».",
    ]),
]

KEVIN = [
    "Nachhilfe über Fokus Nachhilfe, Lehrperson Gian-Luca Torres, Basel.",
    "Stärken: Nomen, Verben und Adjektive findet er sicher.",
    "Schwäche: Textbausteine finden und verstehen. Darum: Material für Anfänger, kann-Trick, Memory.",
    "Beobachtung Schreiben: Grossschreibung gut, Punkt am Satzende vergisst er manchmal. Sätze noch wenig ausgemalt.",
    "Französisch: Ausdrücke mit Verb (faire de la randonnée) vollständig schreiben üben.",
]

PLANS = [
    ("Stellenwerte (LZK 3)", "100 Min.", "Blatt 1 30 · Blatt 2 20 · Blatt 3 20 · Pause 5 · Lernkontrolle 20 · Besprechen 5"),
    ("Bildlich ausmalen", "45–90 Min.", "Memory · Arbeitsblatt 1 · 2 · 3; kurze Version mit Pflichtaufgaben im Ablaufplan"),
    ("Uhrzeit", "60 Min.", "Memory 5 · Übungsblatt 30 · Pause 5 · Lernkontrolle 20"),
    ("Textbausteine (einfach)", "ca. 45 Min.", "Memory 10 · Übungsblatt 25 · einfache Lernkontrolle «der Hase» 10"),
]


# ---------------------------------------------------------------------------
# Layout mit automatischem Seitenumbruch
# ---------------------------------------------------------------------------
class Flow:
    def __init__(self, c):
        self.c = c
        self.page = 0
        self.new_page()

    def new_page(self):
        if self.page:
            self.footer()
            self.c.showPage()
        self.page += 1
        header(self.c, "Wissens-Zusammenfassung", "Nachhilfe-Material von Gian-Luca Torres · Stand 12.12.2026"
               + (f" · Seite {self.page}" if self.page > 1 else ""), name_fields=False)
        self.y = PAGE_H - 40 * mm

    def footer(self):
        text(self.c, R - 18 * mm, 8 * mm, f"Seite {self.page}", 8, "Sans", MUTED)

    def need(self, h):
        if self.y - h < BOTTOM:
            self.new_page()

    def heading(self, s):
        self.need(22 * mm)
        self.y -= 2 * mm
        text(self.c, L, self.y, s, 14, "Sans-Bold", FIG)
        hline(self.c, L, R, self.y - 2 * mm, FIG, 0.8)
        self.y -= 9 * mm

    def sub(self, s):
        self.need(14 * mm)
        text(self.c, L, self.y, s, 11, "Sans-Bold", INK)
        self.y -= 6 * mm

    def bullets(self, items, size=9.5, bullet="•"):
        for it in items:
            lines = split_lines(it, W - 6 * mm, size)
            self.need(len(lines) * size * 1.38 + 1 * mm)
            text(self.c, L + 1 * mm, self.y, bullet, size, "Sans-Bold", ACCENT)
            for ln in lines:
                text(self.c, L + 6 * mm, self.y, ln, size)
                self.y -= size * 1.38
            self.y -= 1 * mm
        self.y -= 3 * mm

    def table(self, cols, widths, rows, size=8.5):
        xs = [L + sum(widths[:k]) for k in range(len(widths) + 1)]
        self.need(14 * mm)
        for k, h in enumerate(cols):
            text(self.c, xs[k] + 1 * mm, self.y, h, 8.5, "Sans-Bold", MUTED)
        self.y -= 2 * mm
        hline(self.c, L, R, self.y, INK, 0.7)
        self.y -= 4.5 * mm
        for row in rows:
            cells = [split_lines(str(v), widths[k] - 3 * mm, size, "Sans-Bold" if k == 0 else "Sans")
                     for k, v in enumerate(row)]
            h = max(len(cl) for cl in cells) * size * 1.35 + 2.5 * mm
            if self.y - h < BOTTOM:
                self.new_page()
                for k, hh in enumerate(cols):
                    text(self.c, xs[k] + 1 * mm, self.y, hh, 8.5, "Sans-Bold", MUTED)
                self.y -= 6.5 * mm
            for k, cl in enumerate(cells):
                yy = self.y
                for ln in cl:
                    text(self.c, xs[k] + 1 * mm, yy, ln, size, "Sans-Bold" if k == 0 else "Sans",
                         FIG if k == 0 else INK)
                    yy -= size * 1.35
            self.y -= h
            hline(self.c, L, R, self.y + 3.2 * mm, HexColor("#d5dbe5"), 0.4)
        self.y -= 4 * mm

    def box(self, title, lines, size=9.5):
        rows = [split_lines(ln, W - 8 * mm, size) for ln in lines]
        h = 11 * mm + sum(len(r) for r in rows) * size * 1.38
        self.need(h + 4 * mm)
        self.c.setFillColor(SOFT)
        self.c.setStrokeColor(HexColor("#9aa5ba"))
        self.c.roundRect(L, self.y - h + 5 * mm, W, h, 3 * mm, stroke=1, fill=1)
        text(self.c, L + 4 * mm, self.y, title, 11, "Sans-Bold")
        yy = self.y - 6.5 * mm
        for r in rows:
            for ln in r:
                text(self.c, L + 4 * mm, yy, ln, size)
                yy -= size * 1.38
        self.y -= h + 4 * mm


def pages_of(pdf):
    out = subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True).stdout
    return next((int(ln.split()[-1]) for ln in out.splitlines() if ln.startswith("Pages")), 0)


def material_rows():
    rows = []
    for folder, fach, title, desc in FOLDERS:
        d = ROOT / folder
        pdfs = sorted(p for p in d.glob("*.pdf"))
        students = [p for p in pdfs if "loesung" not in p.name]
        sols = len(pdfs) - len(students)
        files = ", ".join(f"{p.stem} ({pages_of(p)} S.)" for p in students) or "HTML-Dateien"
        extra = f"  ·  {sols} Lösungsblätter" if sols else ""
        rows.append((title, fach, f"{desc}\nOrdner: {folder}\nDateien: {files}{extra}"))
    return rows


def page(c, sol=False):
    f = Flow(c)
    f.box("Worum es geht", [
        "Diese Zusammenfassung zeigt alles Material im Repository, die Regeln für gute Aufgaben und die wichtigsten "
        "Lern-Tricks pro Fach. Jedes PDF wird von einem Python-Skript im selben Ordner erzeugt "
        "(Aufruf: python3 <skript>.py). Die Lösungen werden aus denselben Daten berechnet wie die Aufgaben.",
    ])
    f.heading("1. Kevin: Lernstand")
    f.bullets(KEVIN)
    f.heading("2. Regeln für gute Aufgaben")
    f.bullets(RULES)
    f.heading("3. Werkzeuge, die überall gleich sind")
    for title, items in TOOLS:
        f.sub(title)
        f.bullets(items)
    f.heading("4. Das Wichtigste pro Fach")
    for title, items in SUBJECTS:
        f.sub(title)
        f.bullets(items)
    f.heading("5. Zeitpläne")
    f.table(["Thema", "Dauer", "Ablauf"], [48 * mm, 24 * mm, W - 72 * mm], PLANS, 8.5)
    f.heading("6. Drucken")
    f.bullets(["Arbeitsblätter: Grösse 100 % (nicht «an Seite anpassen»), besonders bei Messaufgaben.",
               "Memorys: beidseitig, Wenden an der langen Kante; Seite 1 = Karten, Seite 2 = Rückseiten.",
               "Lösungsblätter haben dieselben Seiten wie das Aufgabenblatt; die Lösungen sind rot."])
    f.heading("7. Alles Material im Überblick")
    rows = []
    for title, fach, info in material_rows():
        rows.append((title, fach, info.replace("\n", "  ·  ")))
    f.table(["Thema", "Fach", "Inhalt, Ordner und Dateien"], [44 * mm, 22 * mm, W - 66 * mm], rows, 8)
    f.footer()
    c.showPage()


if __name__ == "__main__":
    build_pdf(OUT, "Wissens-Zusammenfassung Nachhilfe-Material", [page], False)
