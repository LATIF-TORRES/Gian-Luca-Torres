"""Deutsch: Textbausteine finden und verwenden. Übungsblatt und Lernkontrolle mit Lösungsblättern.

Aufruf:  python3 textbausteine_pdf.py
Ausgabe:
  textbausteine-uebungsblatt.pdf   / textbausteine-uebungsblatt-loesungen.pdf   (Themen Kuh, Hund, Katze, Vogel)
  textbausteine-lernkontrolle.pdf  / textbausteine-lernkontrolle-loesungen.pdf  (Themen Huhn, Schaf)

Schwerpunkt: Textbausteine (Gras fressen, Fliegen vertreiben, Milch geben). Nomen, Verben und Adjektive kommen
auch vor. Die wichtigste Hilfe ist der «kann-Trick»:
    Der Hund holt den Ball.  →  Der Hund kann den Ball holen.  →  Textbaustein: den Ball holen
Das Übungsblatt steigert sich: Stufe 1 (leicht), Stufe 2 (mittel), Königsdisziplin.
Alle eindeutigen Lösungen werden aus denselben Daten berechnet wie die Aufgaben.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "vorlagen"))

from blatt import (FIG, INK, L, MUTED, PAGE_H, R, SOL, W, HexColor, answer, build_pdf, footer_note,  # noqa: E402
                   header, hline, merkkasten, mm, pdfmetrics, task_head, text, word_bank, wrap, write_lines,
                   white)

OUT_DIR = Path(__file__).parent
SUB = "Deutsch · Textbausteine"
LINE_GAP = 10 * mm
COLS = ["Nomen", "Verben", "Adjektive", "Textbausteine"]
NOUN_C, VERB_C = HexColor("#2b6cb0"), HexColor("#2e8b57")


def note(c, y, s, x=L + 9 * mm):
    return wrap(c, x, y, s, R - x, 8.5, color=SOL) - 1.5 * mm


def chip(c, x, y, s, col, size=11):
    w = pdfmetrics.stringWidth(s, "Sans-Bold", size) + 6 * mm
    c.setFillColor(white)
    c.setStrokeColor(col)
    c.setLineWidth(1.2)
    c.roundRect(x, y - 2.6 * mm, w, 8 * mm, 2 * mm, stroke=1, fill=1)
    text(c, x + 3 * mm, y, s, size, "Sans-Bold", col)
    return x + w


def formula(c, y, noun, verb, result):
    """[Nomen] + [Verb] = Textbaustein, farbig."""
    x = L + 4 * mm
    x = chip(c, x, y, noun, NOUN_C) + 3 * mm
    text(c, x, y, "+", 12, "Sans-Bold")
    x = chip(c, x + 6 * mm, y, verb, VERB_C) + 3 * mm
    text(c, x, y, "=", 12, "Sans-Bold")
    text(c, x + 7 * mm, y, result, 12, "Sans-Bold")


def word_table(c, y, rows, sol, content=None, size=9):
    x0 = L + 9 * mm
    share = [0.22, 0.22, 0.22, 0.34]
    xs = [x0 + sum(share[:k]) * (W - 9 * mm) for k in range(5)]
    for k, h in enumerate(COLS):
        text(c, xs[k] + 1 * mm, y, h, 9.5, "Sans-Bold", FIG)
    y -= 2.5 * mm
    hline(c, x0, R, y, INK, 0.8)
    content = content or {}
    for r in range(rows):
        yy = y - (r + 1) * 9 * mm + 0.8 * mm
        for k, col in enumerate(COLS):
            vals = content.get(col, [])
            val = vals[r] if r < len(vals) else ""
            width = xs[k + 1] - xs[k] - 4 * mm
            assert pdfmetrics.stringWidth(val, "Sans-Bold", size) < width - 1 * mm, val
            answer(c, xs[k] + 1 * mm, yy, width, sol, val, size)
    return y - rows * 9 * mm - 8 * mm


def kann_sentence(subject, baustein):
    """Der Hund + den Ball holen → Der Hund kann den Ball holen."""
    return f"{subject} kann {baustein}."


def check_kann(items):
    for subject, sent, baustein, _ in items:
        assert sent.startswith(subject + " "), sent
        verb_inf = baustein.split()[-1]
        assert verb_inf.endswith("n"), baustein              # Grundform endet auf -n / -en
        rest = [w_ for w_ in baustein.split()[:-1]]
        for w_ in rest:                                      # alle Wörter vor dem Verb stehen im Satz
            assert w_ in sent.rstrip(".").split(), (w_, sent)


def task_lines(c, y, items, sol, x_label=L + 9 * mm, label_w=None, size=10.5, gap=9.5 * mm):
    """items: (Vorgabe, Lösung) – Vorgabe links, Schreiblinie rechts."""
    label_w = label_w or 70 * mm
    for i, (q, a) in enumerate(items):
        lbl = f"{'abcdefgh'[i]})  {q}"
        assert pdfmetrics.stringWidth(lbl, "Sans", size) < label_w, lbl
        text(c, x_label, y, lbl, size)
        answer(c, x_label + label_w, y, R - x_label - label_w, sol, a, size)
        y -= gap
    return y


# ===========================================================================
# Übungsblatt
# ===========================================================================
U_MATCH = [("Gras", "fressen"), ("Milch", "geben"), ("Fliegen", "vertreiben"), ("eine Glocke", "tragen")]
U_SORT = {
    "Nomen": ["der Knochen", "die Leine", "das Fell"],
    "Verben": ["bellen", "rennen", "schlafen"],
    "Adjektive": ["treu", "laut", "verspielt"],
    "Textbausteine": ["den Ball holen", "Gassi gehen", "mit dem Schwanz wedeln"],
}
U_SORT_ORDER = ["bellen", "den Ball holen", "der Knochen", "treu", "rennen", "Gassi gehen", "die Leine", "laut",
                "mit dem Schwanz wedeln", "schlafen", "das Fell", "verspielt"]
assert sorted(U_SORT_ORDER) == sorted(w_ for v in U_SORT.values() for w_ in v)
U_KANN1 = [  # (Subjekt, Satz, Textbaustein, Grundform-Hilfe)
    ("Der Hund", "Der Hund holt den Ball.", "den Ball holen", "holen"),
    ("Der Hund", "Der Hund frisst einen Knochen.", "einen Knochen fressen", "fressen"),
    ("Der Hund", "Der Hund schläft im Korb.", "im Korb schlafen", "schlafen"),
    ("Der Hund", "Der Hund wedelt mit dem Schwanz.", "mit dem Schwanz wedeln", "wedeln"),
]
U_KANN2 = [
    ("Die Katze", "Die Katze trinkt Milch.", "Milch trinken", "trinken"),
    ("Die Katze", "Die Katze fängt eine Maus.", "eine Maus fangen", "fangen"),
    ("Die Katze", "Die Katze klettert auf den Baum.", "auf den Baum klettern", "klettern"),
    ("Die Katze", "Die Katze liegt in der Sonne.", "in der Sonne liegen", "liegen"),
]
check_kann(U_KANN1)
check_kann(U_KANN2)
U_TO_SENT = [("Gras fressen", "Die Kuh frisst Gras."), ("Milch geben", "Die Kuh gibt Milch."),
             ("Fliegen vertreiben", "Die Kuh vertreibt Fliegen."), ("im Stall schlafen", "Die Kuh schläft im Stall.")]
U_COMPLETE = [("den Ball", "holen", "werfen, fangen, suchen"), ("einen Knochen", "fressen", "vergraben, suchen"),
              ("ein Nest", "bauen", "suchen"), ("Wasser", "trinken", "holen")]
U_BIRD = [("Was pickt der Vogel?", "Körner picken"), ("Was baut der Vogel?", "ein Nest bauen"),
          ("Wohin fliegt der Vogel?", "in den Süden fliegen"), ("Was singt der Vogel?", "ein Lied singen")]
U_BIRD_SENT = ["Im Frühling baut der fleissige Vogel ein Nest.",
               "Am Morgen singt der kleine Vogel ein fröhliches Lied."]
U_BIRD_WORDS = {"Nomen": ["der Schnabel", "die Feder"], "Verben": ["fliegen", "zwitschern"],
                "Adjektive": ["bunt", "klein"]}


def u_page1(c, sol):
    header(c, "Übungsblatt Deutsch", SUB + " · Seite 1", name_fields=not sol)
    y = PAGE_H - 37 * mm
    y = merkkasten(c, y, "Merke: Was ist ein Textbaustein?", [
        "Ein Textbaustein sind Wörter, die zusammengehören. Er hat mindestens 2 Wörter.",
        "**Am Schluss steht immer das Verb in der Grundform. Die Grundform endet mit -en oder -n: fressen, wedeln.",
        "Beispiele zum Thema «die Kuh»: Gras fressen, Fliegen vertreiben, Milch geben.",
    ])
    formula(c, y - 2 * mm, "Gras", "fressen", "Gras fressen")
    text(c, L + 4 * mm, y - 11 * mm, "Nomen (blau)  +  Verb in der Grundform (grün)  =  Textbaustein", 9, "Sans", MUTED)
    y -= 21 * mm

    y = task_head(c, y, 1, "Was gehört zusammen?",
                  "Thema «die Kuh». Nimm ein Wort aus dem blauen Kasten und ein Verb aus dem grünen Kasten. "
                  "Schreibe 4 Textbausteine auf. Jedes Wort brauchst du genau einmal.", "Lernziel: Textbausteine bilden",
                  level=1)
    text(c, L + 9 * mm, y, "Nomen:", 9.5, "Sans-Bold", NOUN_C)
    x = L + 27 * mm
    for n, _ in U_MATCH:
        x = chip(c, x, y, n, NOUN_C, 10) + 3 * mm
    y -= 11 * mm
    text(c, L + 9 * mm, y, "Verben:", 9.5, "Sans-Bold", VERB_C)
    x = L + 27 * mm
    for v in sorted(v for _, v in U_MATCH):
        x = chip(c, x, y, v, VERB_C, 10) + 3 * mm
    y -= 12 * mm
    colw = (W - 9 * mm) / 2
    for i, (n, v) in enumerate(U_MATCH):
        xx = L + 9 * mm + (i % 2) * colw
        yy = y - (i // 2) * 10 * mm
        text(c, xx, yy, f"{'abcd'[i]})", 10)
        answer(c, xx + 7 * mm, yy, colw - 14 * mm, sol, f"{n} {v}", 10.5)
    y -= 2 * 10 * mm + 4 * mm

    y = task_head(c, y, 2, "Wörter sortieren",
                  "Thema «der Hund». Schreibe jedes Wort in die richtige Spalte. In jede Spalte gehören genau 3 Wörter.  "
                  "Tipp: Ein Textbaustein hat mehrere Wörter. Am Schluss steht das Verb.",
                  "Lernziel: Nomen, Verben, Adjektive und Textbausteine erkennen", level=1)
    y = word_bank(c, L + 9 * mm, y, U_SORT_ORDER, W - 9 * mm) - 6 * mm
    y = word_table(c, y, 3, sol, U_SORT)
    footer_note(c, sol, 1, y)
    c.showPage()


def kann_task(c, y, items, sol, with_help):
    for i, (subject, sent, baustein, inf) in enumerate(items):
        text(c, L + 9 * mm, y, f"{'abcd'[i]})  {sent}", 10.5, "Sans-Bold")
        if with_help:
            text(c, R - 42 * mm, y, f"Grundform: {inf}", 9, "Sans", MUTED)
        y -= 8.5 * mm
        lbl = f"{subject} kann"
        text(c, L + 16 * mm, y, lbl, 10.5)
        x0 = L + 16 * mm + pdfmetrics.stringWidth(lbl, "Sans", 10.5) + 2 * mm
        answer(c, x0, y, R - x0, sol, baustein + ".", 10.5)
        y -= 8.5 * mm
        text(c, L + 16 * mm, y, "Textbaustein:", 10.5, "Sans", NOUN_C)
        answer(c, L + 42 * mm, y, R - L - 42 * mm, sol, baustein, 10.5)
        y -= 10 * mm
    return y


def u_page2(c, sol):
    header(c, "Übungsblatt Deutsch", SUB + " · Seite 2", name_fields=False)
    y = PAGE_H - 38 * mm
    y = merkkasten(c, y, "Der kann-Trick: So findest du den Textbaustein", [
        "1. Lies den Satz:  Der Hund holt den Ball.",
        "2. Schreibe den Satz mit «kann»:  Der Hund kann den Ball holen.",
        "3. Alles nach «kann» ist der Textbaustein:  den Ball holen.",
        "Das Verb rutscht dabei ans Ende und steht in der Grundform: holt → holen.",
    ])
    y = task_head(c, y, 3, "Der kann-Trick",
                  "Thema «der Hund». Schreibe den Satz mit «kann». Schreibe dann den Textbaustein auf.  "
                  "Rechts steht die Grundform vom Verb als Hilfe.", "Lernziel: Textbausteine finden", level=1)
    y = kann_task(c, y, U_KANN1, sol, True)
    footer_note(c, sol, 2, y)
    c.showPage()


def u_page3(c, sol):
    header(c, "Übungsblatt Deutsch", SUB + " · Seite 3", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 4, "Der kann-Trick ohne Hilfe",
                  "Thema «die Katze». Schreibe den Satz mit «kann». Schreibe dann den Textbaustein auf.  "
                  "Achtung: Die Grundform steht nicht dabei. Frage dich: Wie heisst das Verb mit -en am Ende?",
                  "Lernziel: Textbausteine finden", level=2)
    y = kann_task(c, y, U_KANN2, sol, False)
    if sol:
        y = note(c, y + 5 * mm, "Schwierige Grundformen: trinkt → trinken, fängt → fangen, liegt → liegen.")
    y -= 4 * mm
    y = task_head(c, y, 5, "Vom Textbaustein zum Satz",
                  "Thema «die Kuh». Schreibe mit dem Textbaustein einen ganzen Satz. Beginne mit «Die Kuh».  "
                  "Das Verb wandert nach vorne: Gras fressen → Die Kuh frisst Gras.",
                  "Lernziel: Textbausteine in Sätzen verwenden", level=2)
    y = task_lines(c, y, U_TO_SENT, sol, label_w=55 * mm)
    if sol:
        y = note(c, y + 4 * mm, "Auch richtig: «Die Kuh frisst gern Gras.» oder andere Satzanfänge wie «Im Stall "
                 "schläft die Kuh.», wenn der Satz ganz ist und mit einem Punkt endet.")
    y -= 4 * mm
    footer_note(c, sol, 3, y)
    c.showPage()


def u_page4(c, sol):
    header(c, "Übungsblatt Deutsch", SUB + " · Seite 4", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 6, "Textbausteine ergänzen",
                  "Schreibe ein passendes Verb in der Grundform dazu. Dann ist der Textbaustein fertig.",
                  "Lernziel: Textbausteine bilden", level=2)
    for i, (start, verb, more) in enumerate(U_COMPLETE):
        lbl = f"{'abcd'[i]})  {start}"
        text(c, L + 9 * mm, y, lbl, 10.5)
        answer(c, L + 50 * mm, y, 40 * mm, sol, verb, 10.5)
        if sol:
            text(c, L + 95 * mm, y, f"auch richtig: {more}", 8.5, "Sans", SOL)
        y -= 9.5 * mm
    y -= 4 * mm
    y = task_head(c, y, 7, "Deine eigenen Textbausteine: «der Vogel»",
                  "a) Lies die Frage. Schreibe einen Textbaustein auf. Der kann-Trick hilft dir: «Der Vogel kann …»  "
                  "b) Sammle zum Vogel 2 Nomen, 2 Verben und 2 Adjektive.  "
                  "c) Schreibe 2 ganze Sätze mit deinen Textbausteinen. Male sie mit einem Adjektiv aus.",
                  "Lernziel: Wörter sammeln, Textbausteine bilden und in Sätzen verwenden", level=3)
    text(c, L + 9 * mm, y, "a)", 10, "Sans-Bold", FIG)
    for q, ex in U_BIRD:
        text(c, L + 16 * mm, y, q, 10)
        lbl = "Der Vogel kann"
        x0 = L + 70 * mm
        text(c, x0, y, lbl, 10, "Sans", MUTED)
        answer(c, x0 + pdfmetrics.stringWidth(lbl, "Sans", 10) + 2 * mm, y, R - x0 - 28 * mm, sol, ex, 10)
        y -= 10 * mm
    y -= 2 * mm
    text(c, L + 9 * mm, y, "b)", 10, "Sans-Bold", FIG)
    colw = (W - 16 * mm) / 3
    for k, col in enumerate(["Nomen", "Verben", "Adjektive"]):
        text(c, L + 16 * mm + k * colw, y, col, 9.5, "Sans-Bold", FIG)
        for r in range(2):
            answer(c, L + 16 * mm + k * colw, y - (r + 1) * 9 * mm, colw - 6 * mm, sol, U_BIRD_WORDS[col][r], 9.5)
    y -= 3 * 9 * mm + 5 * mm
    text(c, L + 9 * mm, y, "c)", 10, "Sans-Bold", FIG)
    y = write_lines(c, L + 16 * mm, y, W - 16 * mm, 4, LINE_GAP, U_BIRD_SENT if sol else [], 10.5)
    if sol:
        y = note(c, y + 4 * mm, "Das sind Beispiele. Viele Lösungen sind richtig: Ein Textbaustein hat mindestens "
                 "2 Wörter und endet mit dem Verb in der Grundform. Jeder Satz ist ganz, beginnt gross und endet "
                 "mit einem Punkt.")
    footer_note(c, sol, 4, y)
    c.showPage()


# ===========================================================================
# Lernkontrolle
# ===========================================================================
T_MATCH = [("ein Ei", "legen"), ("Körner", "picken"), ("Wasser", "trinken"), ("mit den Flügeln", "flattern")]
T_SORT = {"Nomen": ["der Schnabel", "die Feder"], "Verben": ["gackern", "laufen"],
          "Adjektive": ["bunt", "flink"], "Textbausteine": ["Würmer suchen", "auf der Stange schlafen"]}
T_SORT_ORDER = ["gackern", "Würmer suchen", "der Schnabel", "bunt", "auf der Stange schlafen", "laufen",
                "die Feder", "flink"]
assert sorted(T_SORT_ORDER) == sorted(w_ for v in T_SORT.values() for w_ in v)
T_KANN = [("Das Huhn", "Das Huhn legt ein Ei.", "ein Ei legen", "legen"),
          ("Das Huhn", "Das Huhn pickt Körner.", "Körner picken", "picken"),
          ("Das Huhn", "Das Huhn schläft im Stall.", "im Stall schlafen", "schlafen"),
          ("Das Huhn", "Das Huhn scharrt im Sand.", "im Sand scharren", "scharren")]
check_kann(T_KANN)
T_TO_SENT = [("Würmer suchen", "Das Huhn sucht Würmer."), ("ein Ei legen", "Das Huhn legt ein Ei."),
             ("Wasser trinken", "Das Huhn trinkt Wasser.")]
T_SHEEP = {"Nomen": ["die Wolle", "das Lamm"], "Verben": ["blöken", "springen"], "Adjektive": ["weiss", "weich"],
           "Textbausteine": ["Gras fressen", "Wolle geben", "auf der Weide stehen", "über den Zaun springen"]}
T_SHEEP_SENT = ["Auf der grünen Weide frisst das Schaf frisches Gras.", "Im Frühling gibt das Schaf weiche Wolle."]
T_POINTS = {1: len(T_MATCH), 2: len(T_SORT_ORDER), 3: len(T_KANN), 4: 2 * len(T_TO_SENT),
            5: sum(len(v) for v in T_SHEEP.values()), 6: 2 * len(T_SHEEP_SENT)}
T_TOTAL = sum(T_POINTS.values())


def t_page1(c, sol):
    header(c, "Lernkontrolle Deutsch", SUB + " · Seite 1", name_fields=not sol)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 1, "Was gehört zusammen?",
                  "Thema «das Huhn». Nimm ein Wort aus dem blauen Kasten und ein Verb aus dem grünen Kasten. "
                  "Schreibe 4 Textbausteine auf. Jedes Wort brauchst du genau einmal.", None, points=T_POINTS[1])
    x = L + 9 * mm
    for n, _ in T_MATCH:
        x = chip(c, x, y, n, NOUN_C, 10) + 3 * mm
    y -= 11 * mm
    x = L + 9 * mm
    for v in sorted(v for _, v in T_MATCH):
        x = chip(c, x, y, v, VERB_C, 10) + 3 * mm
    y -= 12 * mm
    colw = (W - 9 * mm) / 2
    for i, (n, v) in enumerate(T_MATCH):
        xx = L + 9 * mm + (i % 2) * colw
        yy = y - (i // 2) * 10 * mm
        text(c, xx, yy, f"{'abcd'[i]})", 10)
        answer(c, xx + 7 * mm, yy, colw - 14 * mm, sol, f"{n} {v}", 10.5)
    y -= 2 * 10 * mm + 4 * mm

    y = task_head(c, y, 2, "Wörter sortieren",
                  "Schreibe jedes Wort in die richtige Spalte. In jede Spalte gehören genau 2 Wörter.", None,
                  points=T_POINTS[2])
    y = word_bank(c, L + 9 * mm, y, T_SORT_ORDER, W - 9 * mm) - 6 * mm
    y = word_table(c, y, 2, sol, T_SORT)

    y = task_head(c, y, 3, "Den Textbaustein finden",
                  "Schreibe den Textbaustein auf. Der kann-Trick hilft dir: «Das Huhn kann …»", None, points=T_POINTS[3])
    y = task_lines(c, y, [(s, b) for _, s, b, _ in T_KANN], sol, label_w=70 * mm)
    if sol:
        y = note(c, y + 4 * mm, "1 Punkt pro Textbaustein. Das Verb muss am Schluss in der Grundform stehen.")
    footer_note(c, sol, 1, y)
    c.showPage()


def t_page2(c, sol):
    header(c, "Lernkontrolle Deutsch", SUB + " · Seite 2", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 4, "Vom Textbaustein zum Satz",
                  "Schreibe mit dem Textbaustein einen ganzen Satz. Beginne mit «Das Huhn».", None, points=T_POINTS[4])
    y = task_lines(c, y, T_TO_SENT, sol, label_w=50 * mm)
    if sol:
        y = note(c, y + 4 * mm, "Je 2 Punkte: 1 Punkt für das richtige Verb (sucht, legt, trinkt). 1 Punkt für einen "
                 "ganzen Satz mit grossem Anfang und Punkt.")
    y -= 3 * mm

    y = task_head(c, y, 5, "Wörter sammeln: «das Schaf»",
                  "Sammle Wörter zum Thema «das Schaf». Schreibe 2 Nomen, 2 Verben, 2 Adjektive und 4 Textbausteine.  "
                  "Bei Nomen, Verben und Adjektiven bleiben 2 Linien leer.  Tipp für die Textbausteine: «Das Schaf kann …»", None, points=T_POINTS[5])
    y = word_table(c, y, 4, sol, T_SHEEP)
    if sol:
        y = note(c, y + 3 * mm, "Beispiele. 1 Punkt pro passendes Wort in der richtigen Spalte.")
    y -= 2 * mm

    y = task_head(c, y, 6, "Sätze schreiben",
                  "Schreibe 2 ganze Sätze über das Schaf. Verwende in jedem Satz einen Textbaustein. Male die Sätze aus.",
                  None, points=T_POINTS[6])
    y = write_lines(c, L + 9 * mm, y, W - 9 * mm, 3, LINE_GAP, T_SHEEP_SENT if sol else [], 10.5)
    if sol:
        y = note(c, y + 4 * mm, "Beispiele. Je 2 Punkte: 1 Punkt für den Textbaustein im Satz. 1 Punkt für einen "
                 "ganzen, ausgemalten Satz mit grossem Anfang und Punkt.")
    y -= 4 * mm
    c.setStrokeColor(INK)
    c.setLineWidth(1)
    c.roundRect(R - 66 * mm, y - 9 * mm, 66 * mm, 13 * mm, 3 * mm, stroke=1, fill=0)
    text(c, R - 62 * mm, y - 3.6 * mm, f"Total:  _____ / {T_TOTAL} Punkte", 11.5, "Sans-Bold")
    if sol:
        yy = y
        for ln in ["Punkte: " + " · ".join(f"{k}: {v}" for k, v in T_POINTS.items()),
                   f"Richtwert: ab {round(T_TOTAL * 0.9)} P. sehr gut · ab {round(T_TOTAL * 0.78)} P. gut",
                   f"ab {round(T_TOTAL * 0.62)} P. Lernziele erreicht"]:
            text(c, L, yy, ln, 8, "Sans", SOL)
            yy -= 4.2 * mm
    footer_note(c, sol, 2, y - 9 * mm)
    c.showPage()


def build():
    for stem, title, pages in [("textbausteine-uebungsblatt", "Übungsblatt Deutsch: Textbausteine",
                                [u_page1, u_page2, u_page3, u_page4]),
                               ("textbausteine-lernkontrolle", "Lernkontrolle Deutsch: Textbausteine",
                                [t_page1, t_page2])]:
        for sol in (False, True):
            build_pdf(OUT_DIR / (stem + ("-loesungen" if sol else "") + ".pdf"), title, pages, sol)


if __name__ == "__main__":
    build()
