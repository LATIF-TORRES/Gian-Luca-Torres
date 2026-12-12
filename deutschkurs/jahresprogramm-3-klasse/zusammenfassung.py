"""Erzeugt das Handbuch zum Jahresprogramm (Wissen, Aufbau, Prüfung, Verkauf, Anleitung).

Aufruf:  python3 zusammenfassung.py      (nach erzeugen.py und verkauf.py)
Ausgabe: zusammenfassung.pdf
"""
from pathlib import Path

from pypdf import PdfReader
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table,
                                TableStyle)

from erzeugen import alle_themen, slug
from jahresplan import QUARTALE
from verkauf import PREIS, VERKAUF
from werkzeug import BEREICH, COPYRIGHT, INK, LINE, MARKE, MUTED, SOFT, Merkkasten

HERE = Path(__file__).parent
OUT = HERE / "zusammenfassung.pdf"

H1 = ParagraphStyle("h1", fontName="Sans-Bold", fontSize=17, leading=22, textColor=INK, spaceBefore=4, spaceAfter=8)
H2 = ParagraphStyle("h2", fontName="Sans-Bold", fontSize=12, leading=16, textColor=INK, spaceBefore=8, spaceAfter=4)
P = ParagraphStyle("p", fontName="Sans", fontSize=10, leading=14.5, textColor=INK, alignment=TA_LEFT, spaceAfter=5)
LI = ParagraphStyle("li", parent=P, leftIndent=12, bulletIndent=2, spaceAfter=2.5)
KL = ParagraphStyle("kl", parent=P, fontSize=9, leading=12.5, textColor=MUTED)
TB = ParagraphStyle("tb", parent=P, fontSize=9, leading=12, spaceAfter=0)
TBB = ParagraphStyle("tbb", parent=TB, fontName="Sans-Bold")

# Wissen zu den Themen ohne Merkkasten (Lesen, Hören)
WISSEN_EXTRA = {
    "17": ["Eine Geschichte genau lesen: Wer? Wo? Wann? Was passiert? Wie endet es?",
           "Antworten stehen im Text. Man schreibt sie in ganzen Sätzen.",
           "Die Reihenfolge der Ereignisse zeigt, wie die Geschichte aufgebaut ist."],
    "18": ["Ein Sachtext informiert über die Wirklichkeit (Tiere, Natur, Technik).",
           "Wichtige Informationen sammelt man in einem Steckbrief.",
           "Unbekannte Wörter versteht man oft aus dem Zusammenhang."],
    "19": ["Aufmerksam zuhören: Der Text wird zweimal vorgelesen.",
           "Beim zweiten Mal Notizen machen: nur Stichwörter, keine ganzen Sätze.",
           "Fragen zum Gehörten in ganzen Sätzen beantworten."],
}


def li(items):
    return [Paragraph(t, LI, bulletText="•") for t in items]


def tabelle(rows, widths, kopf=True):
    data = [[Paragraph(str(c), TBB if (kopf and i == 0) else TB) for c in r] for i, r in enumerate(rows)]
    t = Table(data, colWidths=widths, repeatRows=1 if kopf else 0)
    style = [("VALIGN", (0, 0), (-1, -1), "TOP"),
             ("LINEBELOW", (0, 0), (-1, -1), 0.4, LINE),
             ("TOPPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 3)]
    if kopf:
        style.append(("BACKGROUND", (0, 0), (-1, 0), SOFT))
    t.setStyle(TableStyle(style))
    return t


def merk_zeilen(m):
    """Die Regeln eines Themas aus seinem Merkkasten, als lesbarer Text."""
    merk = getattr(m, "MERK", None)
    if not isinstance(merk, Merkkasten):
        return WISSEN_EXTRA.get(m.NR, [])
    out = []
    for z in merk.zeilen:
        if not z:
            continue
        if z.startswith("# "):
            out.append(f"<b>{z[2:]}</b>")
        elif z.startswith("> "):
            out.append(f"<font color='#5a6478'>Beispiel: {z[2:]}</font>")
        elif z.startswith(("! ", "- ")):
            out.append(z[2:])
        else:
            out.append(z)
    return out


def seitenzahl(f):
    return len(PdfReader(str(f)).pages) if f.exists() else 0


def fuss(c, doc):
    c.saveState()
    c.setFont("Sans", 8)
    c.setFillColor(MUTED)
    c.drawCentredString(A4[0] / 2, 10 * mm, f"Seite {doc.page}")
    c.setFont("Sans", 6.5)
    c.setFillColor(LINE)
    c.drawCentredString(A4[0] / 2, 5.5 * mm, COPYRIGHT)
    farben = list(BEREICH.values())
    w = A4[0] / len(farben)
    for k, col in enumerate(farben):
        c.setFillColor(col)
        c.rect(k * w, A4[1] - 4 * mm, w, 4 * mm, stroke=0, fill=1)
    c.restoreState()


def main():
    mods = sorted(alle_themen(), key=lambda m: m.NR)
    by_nr = {m.NR: m for m in mods}
    s = []

    # Titel
    s += [Spacer(1, 40 * mm),
          Paragraph("Deutsch 3. Klasse", ParagraphStyle("t", parent=H1, fontSize=30, leading=36)),
          Paragraph("Handbuch zum Jahresprogramm", ParagraphStyle("t2", parent=H1, fontSize=18, textColor=BEREICH["Grammatik"])),
          Spacer(1, 6 * mm),
          Paragraph("Alles Wichtige auf einen Blick: das Fachwissen der 20 Themen, der Aufbau des Materials, "
                    "wie es geprüft wurde, wie du es verkaufst und wie du es änderst.", P),
          Spacer(1, 10 * mm)]
    inhalt = ["1  Das Wichtigste in Kürze", "2  Fachwissen: die 20 Themen", "3  Aufbau des Materials",
              "4  Jahresplan", "5  So wurde das Material geprüft", "6  Verkauf", "7  Ändern und neu erzeugen",
              "8  Nächste Schritte"]
    s += [Paragraph("<b>Inhalt</b>", P)] + li(inhalt) + [PageBreak()]

    # 1 Kurz
    n_blatt = len(mods) * 4
    s += [Paragraph("1  Das Wichtigste in Kürze", H1)]
    s += li([f"<b>{len(mods)} Themen</b> für das ganze Deutsch-Schuljahr der 3. Klasse (Lehrplan 21, Zyklus 2): "
             "Grammatik, Rechtschreibung, Lesen, Hören, Schreiben.",
             "<b>Zwei Stufen:</b> ★ Stufe 1 (Grundlagen) für Kinder mit Förderbedarf, ★★ Stufe 2 (Standard).",
             f"<b>{n_blatt} Blätter</b>: je Thema und Stufe ein Übungsblatt und eine Lernkontrolle – "
             f"jedes mit Lösungsblatt. Dazu Jahresplan, Klassenübersicht und Vorlesetexte.",
             "<b>Lösungen</b> stehen rot auf denselben Seiten wie die Aufgaben und werden aus denselben Daten "
             "erzeugt – Aufgabe und Lösung können nicht auseinanderlaufen.",
             "<b>Geprüft</b> in fünf vollständigen Durchgängen (Inhalt, Logik, Layout, Rechtschreibung, Lernziele).",
             "<b>Verkaufsbereit:</b> 23 Produkte mit Titelblatt, Nutzungsbedingungen, Inhaltsverzeichnis, "
             "Vorschaubildern und Verkaufstexten."])
    s += [Paragraph("Ablageort", H2),
          Paragraph("Repository <b>Gian-Luca-Torres</b>, Branch <b>claude/laughing-carson-ywp5b6</b>, "
                    "Ordner <b>deutschkurs/jahresprogramm-3-klasse/</b>.", P),
          tabelle([["Ordner / Datei", "Inhalt"],
                   ["pdf/", "alle einzelnen Blätter (je Thema 8 PDFs), Jahresplan, Sammelmappen"],
                   ["verkauf/", "die 23 Verkaufspakete mit Vorschaubildern und verkaufstexte.md"],
                   ["themen/", "die Inhalte der 20 Themen (Aufgaben und Lösungen)"],
                   ["werkzeug.py", "Layout aller Blätter und der Verkäufername (MARKE)"],
                   ["erzeugen.py · verkauf.py", "erzeugen die Blätter bzw. die Verkaufspakete"]],
                  [45 * mm, 125 * mm]),
          PageBreak()]

    # 2 Fachwissen
    s += [Paragraph("2  Fachwissen: die 20 Themen", H1),
          Paragraph("Die Regeln, die die Kinder in jedem Thema lernen – so, wie sie im Merkkasten der Blätter stehen. "
                    "Darunter die Lernziele der Lernkontrolle.", P)]
    for bereich in ("Grammatik", "Rechtschreibung", "Lesen", "Hören", "Schreiben"):
        ms = [m for m in mods if m.BEREICH == bereich]
        if not ms:
            continue
        for k, m in enumerate(ms):
            block = []
            if k == 0:   # Bereichstitel nie allein unten auf der Seite
                block.append(Paragraph(bereich, ParagraphStyle("b", parent=H2, fontSize=14,
                                                               textColor=BEREICH[bereich], spaceBefore=10)))
            block += [Paragraph(f"{m.NR}  {m.TITEL}", H2)] + li(merk_zeilen(m))
            block.append(Paragraph("<i>Lernziele:</i> " + " · ".join(m.LERNZIELE), KL))
            block.append(Spacer(1, 2 * mm))
            s.append(KeepTogether(block))
    s.append(PageBreak())

    # 3 Aufbau
    s += [Paragraph("3  Aufbau des Materials", H1),
          Paragraph("Die zwei Stufen", H2),
          tabelle([["", "★ Stufe 1 · Grundlagen", "★★ Stufe 2 · Standard"],
                   ["Für wen", "Kinder mit Förderbedarf, DaZ, schwächere Leserinnen und Leser",
                    "Anforderungen der 3. Klasse"],
                   ["Schrift", "grösser (13 pt), mehr Zeilenabstand", "normal (11.5 pt)"],
                   ["Hilfen", "Wörterkästen, Beispiele, Tipps, weniger Aufgaben", "weniger Hilfen, mehr Transfer"],
                   ["Lernziele", "eigene, wo der Inhalt kleiner ist", "vollständig"]],
                  [28 * mm, 71 * mm, 71 * mm]),
          Paragraph("Die Blätter", H2)]
    s += li(["<b>Übungsblatt:</b> Merkkasten mit den Regeln, dann 3–6 Aufgaben. Unten: Smileys zur Selbsteinschätzung.",
             "<b>Lernkontrolle:</b> Lernziele, Punkte pro Aufgabe, Punktekasten. Im Lösungsblatt ein Notenvorschlag "
             "(Note = Punkte ÷ Total × 5 + 1).",
             "<b>Lösungsblatt:</b> dieselben Seiten, Lösungen rot eingetragen, kurze Erklärung, warum die Lösung stimmt.",
             "<b>Vorlesetexte</b> (Thema 19, Hören) nur für die Lehrperson."])
    s += [Paragraph("Regeln für die Formulierung", H2)]
    s += li(["Kurze, ganze Sätze; jede Aufgabe beginnt mit einem Verb (Schreibe, Kreise ein, Unterstreiche …).",
             "Jede Teilaufgabe auf einer eigenen Zeile; keine Verweise auf andere Aufgaben.",
             "Fachbegriffe werden erklärt; Anzahl der Lösungen wird genannt („Es sind 12.“).",
             "Schweizer Rechtschreibung mit ss; Schweizer Wörter wie Velo, Znüni, Trottinett.",
             "Rot ist nur für Lösungen; alle Lücken einer Aufgabe sind gleich lang (die Länge verrät nichts)."])
    s.append(PageBreak())

    # 4 Jahresplan
    s += [Paragraph("4  Jahresplan", H1),
          Paragraph("Vorschlag: je Thema etwa zwei Wochen, die Bereiche wechseln sich ab.", P)]
    rows = [["Quartal", "Themen"]]
    for q, nrs in QUARTALE:
        rows.append([q, "<br/>".join(f"{nr} {by_nr[nr].TITEL}" for nr in nrs)])
    s += [tabelle(rows, [55 * mm, 115 * mm]), PageBreak()]

    # 5 Prüfung
    s += [Paragraph("5  So wurde das Material geprüft", H1)]
    s += [tabelle([["Nr.", "Was geprüft wurde", "Gefunden und behoben (Beispiele)"],
                   ["1", "Alle Aufgaben und Lösungen als Text gelesen",
                    "Punkte bei Subjekten aus mehreren Wörtern, „Wasche“ → „Flasche“, Lösung mit „sagt“"],
                   ["2", "Anweisungen gegen die Regeln, rote Pixel auf Kinderblättern, Seitenränder",
                    "Anweisungen ohne Verb, fehlende Erklärung „vorne/Mitte/hinten“, „Ersetze Max zweimal“"],
                   ["3", "Automatische Logikprüfung, alle Kinderblätter als Bild",
                    "Lückenlänge verriet die Lösung, Wiederholungen zwischen Übung und Lernkontrolle"],
                   ["4", "Rechtschreibprüfung aller 2309 Wörter, alle Lösungsseiten als Bild",
                    "keine Tippfehler; Kreise berührten Nachbarwörter"],
                   ["5", "Fertige PDFs gelesen wie eine Lehrperson",
                    "Lernziele passten nicht zur Stufe, Grundform fehlte in Stufe 1, Tipp „-sten/-esten“"]],
                  [12 * mm, 74 * mm, 84 * mm])]
    s += [Paragraph("Automatische Prüfungen (laufen bei jeder Änderung neu)", H2)]
    s += li(["Wörterkasten enthält genau die Lösungen; Sortieraufgaben gehen auf.",
             "Keine Aufgabe ist schon gelöst abgedruckt (Abc-Listen, Reihenfolgen, Wortkarten).",
             "Lernkontrolle wiederholt keine Sätze aus der Übung derselben Stufe.",
             "Kein Rot auf Kinderblättern, kein Text am Seitenrand, keine zu breiten Wörter.",
             "Punktzahlen und Anzahlen („Es sind 12.“) werden aus den Daten gezählt."])
    s.append(PageBreak())

    # 6 Verkauf
    s += [Paragraph("6  Verkauf", H1),
          Paragraph("Die Pakete liegen im Ordner verkauf/. Jedes Paket: eine PDF mit Titelblatt (mit echten Seiten), "
                    "Aufbau, Nutzungsbedingungen, Inhaltsverzeichnis und Lesezeichen, dazu vier Vorschaubilder "
                    "(Bild 1 = Titelblatt, die anderen mit Wasserzeichen „VORSCHAU“).", P)]
    rows = [["Produkt", "Seiten", "Preisvorschlag"]]
    for name, label, art in [("deutsch-3-klasse-jahresprogramm-komplett", "Jahresprogramm komplett (beide Stufen)", "komplett"),
                             ("deutsch-3-klasse-jahresprogramm-stufe1", "Jahresprogramm Förderstufe ★", "stufe"),
                             ("deutsch-3-klasse-jahresprogramm-stufe2", "Jahresprogramm Standardstufe ★★", "stufe")]:
        rows.append([label, seitenzahl(VERKAUF / name / f"{name}.pdf"), PREIS[art]])
    for m in mods:
        name = f"deutsch-3-klasse-{m.NR}-{slug(m.TITEL)}"
        rows.append([f"Themenheft {m.NR}: {m.TITEL}", seitenzahl(VERKAUF / name / f"{name}.pdf"), PREIS["thema"]])
    s += [tabelle(rows, [110 * mm, 25 * mm, 35 * mm])]
    s += [Paragraph("Nutzungsbedingungen (stehen in jedem Paket)", H2)]
    s += li(["Erlaubt: beliebig kopieren für den eigenen Unterricht, Förderunterricht, Nachhilfe; digital mit der "
             "eigenen Klasse teilen.",
             "Nicht erlaubt: an andere Lehrpersonen oder Schulen weitergeben, öffentlich ins Internet stellen, "
             "weiterverkaufen.",
             f"Auf jeder Seite unten: „{COPYRIGHT}“."])
    s += [Paragraph("Schritte zum Verkauf", H2)]
    s += li(["Verkäuferkonto auf einer Plattform wie eduki anlegen (machst du selbst).",
             f"Verkäufername festlegen. Aktuell: „{MARKE}“ (änderbar, siehe Kapitel 7).",
             "Pro Produkt: PDF hochladen, Vorschaubilder hochladen, Texte aus verkauf/verkaufstexte.md kopieren.",
             "Preise und Gebühren der Plattform vor dem Veröffentlichen prüfen; die Preise hier sind Vorschläge.",
             "Mit dem Komplettpaket und zwei bis drei Themenheften starten, dann je nach Nachfrage ergänzen."])
    s += [Paragraph("Weitere Möglichkeiten", H2)]
    s += li(["Themenhefte ohne Lösungen günstiger anbieten (z. B. für Eltern), mit Lösungen teurer.",
             "Nachhilfe oder Förderstunden anbieten und das Material dort einsetzen.",
             "Dieselbe Sammlung für die 2. oder 4. Klasse erstellen."])
    s.append(PageBreak())

    # 7 Ändern
    s += [Paragraph("7  Ändern und neu erzeugen", H1)]
    s += [tabelle([["Ich will …", "So geht es"],
                   ["den Verkäufernamen ändern", "In werkzeug.py die Zeile MARKE = \"…\" ändern, dann neu erzeugen."],
                   ["eine Aufgabe ändern", "Im passenden themen/tNN_….py den Text ändern. Die Lösung steht in "
                                           "derselben Zeile (Kurzschrift, siehe unten)."],
                   ["alles neu erzeugen", "python3 erzeugen.py, danach python3 verkauf.py und "
                                          "python3 zusammenfassung.py"],
                   ["nur ein Thema neu erzeugen", "python3 erzeugen.py 05 (Themennummer)"]],
                  [50 * mm, 120 * mm])]
    s += [Paragraph("Kurzschrift in den Aufgaben", H2),
          tabelle([["Schreibweise", "Bedeutung", "Beispiel"],
                   ["{Lösung}", "Lücke, Lösung rot auf der Linie", "Der {H}und bellt."],
                   ["{Lösung|Hilfe}", "Lücke mit Hilfe in Klammern", "Lina {spielt|spielen} Fussball."],
                   ["[Wort]", "Wort markieren (unterstreichen, einkreisen, durchstreichen)", "Der [Hund] bellt."],
                   ["[Wort:1]", "Markierung in zweiter Farbe (z. B. Verb blau)", "[Ich:0] [lache:1]."],
                   ["&lt;a|*b|c&gt;", "Auswahl, das Wort mit * wird eingekreist", "&lt;der|*die|das&gt; Maus"],
                   ["|", "Trennstrich nur in der Lösung", "Der Bauer | füttert | die Kühe."]],
                  [32 * mm, 78 * mm, 60 * mm]),
          PageBreak()]

    # 8 Nächste Schritte
    s += [Paragraph("8  Nächste Schritte", H1)]
    s += li(["Eine Lehrperson die Mappen durchsehen lassen und ein paar Blätter mit Kindern ausprobieren.",
             "Verkäufernamen festlegen und alles neu erzeugen.",
             "Konto auf der Verkaufsplattform anlegen und die ersten Pakete hochladen.",
             "Rückmeldungen von Käuferinnen und Käufern sammeln und einbauen.",
             "Ausbau: 2. und 4. Klasse, Mathematik, oder Übungen ohne Lösungen als günstige Variante."])

    doc = SimpleDocTemplate(str(OUT), pagesize=A4, leftMargin=20 * mm, rightMargin=20 * mm, topMargin=18 * mm,
                            bottomMargin=20 * mm, title="Handbuch Jahresprogramm Deutsch 3. Klasse", author=MARKE)
    doc.build(s, onFirstPage=fuss, onLaterPages=fuss)
    print(OUT, len(PdfReader(str(OUT)).pages), "Seiten")


if __name__ == "__main__":
    main()
