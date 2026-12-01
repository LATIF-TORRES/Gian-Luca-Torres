"""Deutsch «Bildlich ausmalen»: 3 Arbeitsblätter Schritt für Schritt zu den Lernzielen der Lernkontrolle.

Aufruf:  python3 arbeitsblaetter_pdf.py
Ausgabe (je Aufgaben- und Lösungsdatei):
  arbeitsblatt-1-satz-treppe.pdf          Sätze Schritt für Schritt ausmalen, interessante Verben, Satz umstellen
  arbeitsblatt-2-wortspeicher.pdf         Mindestens 10 Wörter sammeln: Nomen, Verben, Adjektive, Textbausteine
  arbeitsblatt-3-vom-wortspeicher-zum-text.pdf   Aus Textbausteinen Sätze, Sätze ausmalen, Rechtschreibung, Text
  ablaufplan-45-bis-90-minuten.pdf        Ablauf mit Memory: 90 Minuten (ganz) oder 45 Minuten (kurz)

Lernziele (Blatt der Lehrperson):
  1. Zu einem Nomen mindestens 10 Nomen, Verben, Adjektive und Textbausteine sammeln
  2. Mit diesen Wörtern einen Text mit ganzen Sätzen schreiben
  3. Die Sätze bildlich ausmalen (Die Kuh frisst Gras. → Auf der Weide frisst die Kuh viel Gras.)
  4. Möglichst viele verschiedene, interessante Wörter verwenden
  5. Nomen und Satzanfänge gross, am Satzende ein Punkt

Jedes Blatt steigert sich: Stufe 1 (leicht), Stufe 2 (mittel), Königsdisziplin.
Eindeutige Lösungen werden aus denselben Daten gebildet wie die Aufgaben. Bei freien Aufgaben zeigt das
Lösungsblatt ein Beispiel und sagt, wann eine Lösung richtig ist.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "vorlagen"))

from blatt import (FIG, INK, L, MUTED, PAGE_H, R, SOFT, SOL, W, HexColor, answer, build_pdf, checkbox,  # noqa: E402
                   footer_note, header, hline, merkkasten, mm, pdfmetrics, split_lines, task_head, text, word_bank,
                   wrap, write_lines, white)

OUT_DIR = Path(__file__).parent
SUB = "Deutsch · Bildlich ausmalen"
LINE_GAP = 10 * mm
ADD_C = HexColor("#c05621")          # neu dazugekommene Wörter in der Satz-Treppe
NOUN_C, VERB_C = HexColor("#2b6cb0"), HexColor("#2e8b57")
COLS = ["Nomen", "Verben", "Adjektive", "Textbausteine"]
GOALS = {1: "Wörter sammeln", 2: "Text mit ganzen Sätzen", 3: "Sätze ausmalen", 4: "interessante Wörter",
         5: "Rechtschreibung"}


def goal(*nums):
    return "Lernziel " + ", ".join(f"{n} ({GOALS[n]})" for n in nums)


def note(c, y, s, x=L + 9 * mm):
    return wrap(c, x, y, s, R - x, 8.5, color=SOL) - 1.5 * mm


def chip(c, x, y, s, col, size=9.5, filled=False):
    w = pdfmetrics.stringWidth(s, "Sans-Bold", size) + 5 * mm
    c.setFillColor(col if filled else white)
    c.setStrokeColor(col)
    c.setLineWidth(1)
    c.roundRect(x, y - 2.2 * mm, w, 6.8 * mm, 2 * mm, stroke=1, fill=1)
    text(c, x + 2.5 * mm, y, s, size, "Sans-Bold", white if filled else col)
    return x + w


def segments_width(segs, size):
    return sum(pdfmetrics.stringWidth(t, "Sans-Bold" if hi else "Sans", size) for t, hi in segs)


def draw_segments(c, x, y, segs, size=10.5, col_hi=ADD_C):
    for t, hi in segs:
        text(c, x, y, t, size, "Sans-Bold" if hi else "Sans", col_hi if hi else INK)
        x += pdfmetrics.stringWidth(t, "Sans-Bold" if hi else "Sans", size)
    return x


def seg_text(segs):
    return "".join(t for t, _ in segs)


# ===========================================================================
# Arbeitsblatt 1: Die Satz-Treppe
# ===========================================================================
MODEL = [  # (Frage, Segmente: (Text, neu?))
    (None, [("Die Kuh frisst Gras.", False)]),
    ("Wie ist die Kuh?", [("Die ", False), ("braune", True), (" Kuh frisst Gras.", False)]),
    ("Wo?", [("Die braune Kuh frisst ", False), ("auf der Weide", True), (" Gras.", False)]),
    ("Wann?", [("Die braune Kuh frisst ", False), ("am Morgen", True), (" auf der Weide Gras.", False)]),
]
STAIR_DOG = ("Der Hund bellt.", [("Wie ist der Hund?", "kleine", "Der kleine Hund bellt."),
                                 ("Wo?", "im Garten", "Der kleine Hund bellt im Garten."),
                                 ("Wann?", "in der Nacht", "Der kleine Hund bellt in der Nacht im Garten.")])
STAIR_CAT = ("Die Katze schläft.", [("Wie ist die Katze?", None, "Die müde Katze schläft."),
                                    ("Wo?", None, "Die müde Katze schläft auf dem Sofa."),
                                    ("Wann?", None, "Die müde Katze schläft am Nachmittag auf dem Sofa.")])
for start, steps in (STAIR_DOG,):
    prev = start.rstrip(".")
    for q, helper, sol_ in steps:
        assert helper in sol_, (helper, sol_)
GEHEN = [("Das Pferd", "über die Wiese.", "galoppiert"), ("Die Katze", "leise durch den Garten.", "schleicht"),
         ("Der Hase", "über das Feld.", "hoppelt"), ("Die Ente", "zum Teich.", "watschelt")]
TURN = [("Der Hund bellt in der Nacht.", "In der Nacht", "In der Nacht bellt der Hund."),
        ("Die Katze schläft auf dem Sofa.", "Auf dem Sofa", "Auf dem Sofa schläft die Katze."),
        ("Das Pferd frisst am Abend Heu.", "Am Abend", "Am Abend frisst das Pferd Heu."),
        ("Die Kuh frisst auf der Weide viel Gras.", "Auf der Weide", "Auf der Weide frisst die Kuh viel Gras.")]
for s, start, res in TURN:
    assert sorted(s.rstrip(".").lower().split()) == sorted(res.rstrip(".").lower().split()), (s, res)
    assert res.startswith(start)


def model_stair(c, y):
    for k, (q, segs) in enumerate(MODEL):
        x = L + 9 * mm + k * 5 * mm
        c.setFillColor(SOFT)
        c.setStrokeColor(HexColor("#9aa5ba"))
        c.setLineWidth(0.6)
        c.roundRect(x, y - 3.4 * mm, R - x, 10 * mm, 2 * mm, stroke=1, fill=1)
        c.setFillColor(FIG)
        c.circle(x + 4.5 * mm, y + 1.5 * mm, 3 * mm, stroke=0, fill=1)
        text(c, x + 3.4 * mm, y + 0.1 * mm, str(k + 1), 9, "Sans-Bold", white)
        xx = x + 10 * mm
        if q:
            xx = chip(c, xx, y, "+ " + q, ADD_C, 8.5) + 3 * mm
        draw_segments(c, xx, y, segs)
        assert xx + segments_width(segs, 10.5) < R - 2 * mm
        y -= 11.5 * mm
    return y


def task_stair(c, y, start, steps, sol, letter):
    text(c, L + 9 * mm, y, f"{letter})", 10.5, "Sans-Bold", FIG)
    text(c, L + 16 * mm, y, "Stufe 1:", 10, "Sans-Bold", MUTED)
    text(c, L + 33 * mm, y, start, 11, "Sans-Bold")
    y -= 9 * mm
    for k, (q, helper, ex) in enumerate(steps):
        x = L + 16 * mm + (k + 1) * 4 * mm
        text(c, x, y, f"Stufe {k + 2}:", 10, "Sans-Bold", MUTED)
        xx = chip(c, x + 17 * mm, y, "+ " + q, ADD_C, 8.5) + 3 * mm
        if helper:
            text(c, xx, y, "Hilfe:", 9, "Sans", MUTED)
            chip(c, xx + 11 * mm, y, helper, INK, 9)
        y -= 9 * mm
        answer(c, x, y, R - x, sol, ex, 10.5)
        y -= 10 * mm
    return y


def a1_page1(c, sol):
    header(c, "Arbeitsblatt 1: Die Satz-Treppe", SUB + " · ca. 25 Minuten · Seite 1", name_fields=not sol)
    y = PAGE_H - 37 * mm
    y = merkkasten(c, y, "Merke: Mit jeder Frage wird dein Satz bunter", [
        "Ein ausgemalter Satz ist so genau, dass man ein Bild im Kopf sieht.",
        "Beantworte eine Frage nach der anderen. Mit jeder Antwort steigt dein Satz eine Stufe höher.",
        "**Wie ist …? (ein Adjektiv)   ·   Wo?   ·   Wann?   ·   Was genau?",
    ])
    text(c, L, y, "So geht es:", 11, "Sans-Bold")
    y = model_stair(c, y - 8 * mm) - 3 * mm
    y = task_head(c, y, 1, "Die Satz-Treppe mit Hilfe",
                  "Male den Satz Stufe für Stufe aus. Setze das Hilfe-Wort in den Satz ein. Schreibe auf jeder Stufe den "
                  "ganzen Satz neu auf.", goal(3), level=1)
    y = task_stair(c, y, STAIR_DOG[0], STAIR_DOG[1], sol, "a")
    if sol:
        y = note(c, y + 5 * mm, "Auch richtig: «Der kleine Hund bellt im Garten in der Nacht.» Wichtig: ganzer Satz, "
                 "grosser Anfang, Punkt am Ende.")
    footer_note(c, sol, 1, y)
    c.showPage()


def a1_page2(c, sol):
    header(c, "Arbeitsblatt 1: Die Satz-Treppe", SUB + " · ca. 25 Minuten · Seite 2", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 2, "Die Satz-Treppe ohne Hilfe",
                  "Male den Satz Stufe für Stufe aus. Finde eigene Wörter. Schreibe auf jeder Stufe den ganzen Satz "
                  "neu auf.", goal(3, 4), level=2)
    y = task_stair(c, y, STAIR_CAT[0], STAIR_CAT[1], sol, "a")
    if sol:
        y = note(c, y + 5 * mm, "Beispiel. Viele Lösungen sind richtig, wenn jede Stufe die Frage beantwortet und der "
                 "Satz ganz ist.")
    y -= 3 * mm

    y = task_head(c, y, 3, "Interessante Verben statt «geht»",
                  "Jedes Tier bewegt sich anders. Schreibe das passende Verb aus dem Kasten in die Lücke. Jedes Verb "
                  "passt genau einmal.", goal(4), level=2)
    y = word_bank(c, L + 9 * mm, y, sorted(v for _, _, v in GEHEN), W - 9 * mm) - 7 * mm
    for i, (subj, rest, verb) in enumerate(GEHEN):
        lbl = f"{'abcd'[i]})  {subj}"
        text(c, L + 9 * mm, y, lbl, 10.5)
        x0 = L + 9 * mm + pdfmetrics.stringWidth(lbl, "Sans", 10.5) + 2 * mm
        answer(c, x0, y, 30 * mm, sol, verb, 10.5)
        text(c, x0 + 32 * mm, y, rest, 10.5)
        y -= 9 * mm
    footer_note(c, sol, 2, y)
    c.showPage()


def a1_page3(c, sol):
    header(c, "Arbeitsblatt 1: Die Satz-Treppe", SUB + " · ca. 25 Minuten · Seite 3", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 4, "Den Satz umstellen",
                  "Beginne den Satz mit dem Wo oder dem Wann. Das Verb kommt dann direkt danach, an die 2. Stelle.  "
                  "Beispiel: Die Kuh frisst am Morgen Gras. → Am Morgen frisst die Kuh Gras.", goal(3, 5), level=3)
    for i, (s, start, res) in enumerate(TURN):
        text(c, L + 9 * mm, y, f"{'abcd'[i]})  {s}", 10.5)
        y -= 8 * mm
        text(c, L + 16 * mm, y, start, 10.5, "Sans-Bold", ADD_C)
        x0 = L + 16 * mm + pdfmetrics.stringWidth(start, "Sans-Bold", 10.5) + 2 * mm
        answer(c, x0, y, R - x0, sol, res[len(start):].strip(), 10.5)
        y -= 10 * mm
    footer_note(c, sol, 3, y)
    c.showPage()


# ===========================================================================
# Arbeitsblatt 2: Der Wortspeicher
# ===========================================================================
QUESTIONS = {"Nomen": "Was hat das Tier? Wo lebt es?", "Verben": "Was tut das Tier?",
             "Adjektive": "Wie ist das Tier?", "Textbausteine": "Das Tier kann …"}
HASE = {"Nomen": ["die Ohren", "die Karotte", "der Stall"], "Verben": ["hoppeln", "knabbern", "schnuppern"],
        "Adjektive": ["weich", "flink", "braun"],
        "Textbausteine": ["Karotten fressen", "über die Wiese hoppeln", "im Stall schlafen"]}
HASE_ORDER = ["hoppeln", "die Ohren", "weich", "Karotten fressen", "knabbern", "die Karotte", "flink",
              "über die Wiese hoppeln", "der Stall", "braun", "schnuppern", "im Stall schlafen"]
assert sorted(HASE_ORDER) == sorted(w_ for v in HASE.values() for w_ in v)
HASE_OWN = {"Nomen": "das Fell", "Verben": "springen", "Adjektive": "neugierig", "Textbausteine": "ein Loch graben"}
SCHWEIN = {"Nomen": ["die Schnauze", "der Schlamm", "das Ferkel"], "Verben": ["grunzen", "wühlen", "quieken"],
           "Adjektive": ["rosa", "dick", "schmutzig"],
           "Textbausteine": ["im Schlamm baden", "Futter fressen", "mit der Schnauze wühlen"]}


def word_table(c, y, rows, sol, content=None, own_row=None, size=9, questions=True):
    x0 = L + 9 * mm
    share = [0.22, 0.22, 0.22, 0.34]
    xs = [x0 + sum(share[:k]) * (W - 9 * mm) for k in range(5)]
    for k, h in enumerate(COLS):
        text(c, xs[k] + 1 * mm, y, h, 9.5, "Sans-Bold", FIG)
        if questions:
            for j, ln in enumerate(split_lines(QUESTIONS[h], xs[k + 1] - xs[k] - 3 * mm, 7.5)):
                text(c, xs[k] + 1 * mm, y - 4 * mm - j * 3.3 * mm, ln, 7.5, "Sans", MUTED)
    y -= 12 * mm if questions else 2.5 * mm
    hline(c, x0, R, y, INK, 0.8)
    content = content or {}
    for r in range(rows):
        yy = y - (r + 1) * 9 * mm + 0.8 * mm
        for k, col in enumerate(COLS):
            vals = content.get(col, [])
            val = vals[r] if r < len(vals) else ""
            if own_row is not None and r == own_row:
                val = HASE_OWN[col]
            width = xs[k + 1] - xs[k] - 4 * mm
            assert pdfmetrics.stringWidth(val, "Sans-Bold", size) < width - 1 * mm, val
            answer(c, xs[k] + 1 * mm, yy, width, sol, val, size)
    if own_row is not None:
        text(c, x0 - 8 * mm, y - (own_row + 1) * 9 * mm + 0.8 * mm, "neu", 7.5, "Sans-Bold", ADD_C)
    return y - rows * 9 * mm - 8 * mm


def a2_page1(c, sol):
    header(c, "Arbeitsblatt 2: Der Wortspeicher", SUB + " · ca. 15 Minuten · Seite 1", name_fields=not sol)
    y = PAGE_H - 37 * mm
    y = merkkasten(c, y, "Merke: Bevor du schreibst, sammelst du Wörter", [
        "Sammle zu deinem Thema mindestens 10 Wörter. Sie kommen in 4 Spalten:",
        "**Nomen (mit der, die, das)  ·  Verben  ·  Adjektive  ·  Textbausteine",
        "Die Fragen über den Spalten helfen dir. Für die Textbausteine hilft der kann-Trick: "
        "«Der Hase kann im Stall schlafen.» → Textbaustein: im Stall schlafen.",
    ])
    y = task_head(c, y, 1, "Der Wortspeicher «der Hase»",
                  "a) Schreibe jedes Wort aus dem Kasten in die richtige Spalte. In jede Spalte gehören genau 3 Wörter.  "
                  "b) Finde in jeder Spalte noch 1 eigenes Wort. Schreibe es in die Zeile «neu».",
                  goal(1), level=1)
    y = word_bank(c, L + 9 * mm, y, HASE_ORDER, W - 9 * mm) - 7 * mm
    y = word_table(c, y, 4, sol, HASE, own_row=3)
    if sol:
        y = note(c, y + 3 * mm, "Zeile «neu»: Beispiele. Jedes passende Wort in der richtigen Spalte ist richtig.")
    y -= 2 * mm

    y = task_head(c, y, 2, "Dein Wortspeicher «das Schwein»",
                  "Sammle mindestens 10 Wörter zum Thema «das Schwein». Schreibe in jede Spalte mindestens 2 Wörter.  "
                  "Die Fragen über den Spalten helfen dir.", goal(1), level=3)
    y = word_table(c, y, 3, sol, SCHWEIN)
    if sol:
        y = note(c, y + 3 * mm, "Beispiele. Viele Lösungen sind richtig: mindestens 10 Wörter, in jeder Spalte "
                 "mindestens 2, jedes Wort in der richtigen Spalte.")
    footer_note(c, sol, 1, y)
    c.showPage()


# ===========================================================================
# Arbeitsblatt 3: Vom Wortspeicher zum Text
# ===========================================================================
KERN = [("Karotten fressen", "Der Hase frisst Karotten."), ("über die Wiese hoppeln", "Der Hase hoppelt über die Wiese."),
        ("im Stall schlafen", "Der Hase schläft im Stall.")]
PAINT = [("Der Hase frisst Karotten.", [("Wie ist der Hase?", "braune"), ("Wann?", "am Morgen")],
          "Der braune Hase frisst am Morgen Karotten."),
         ("Der Hase hoppelt über die Wiese.", [("Wie ist der Hase?", "flinke"), ("Wie ist die Wiese?", "grüne")],
          "Der flinke Hase hoppelt über die grüne Wiese."),
         ("Der Hase schläft im Stall.", [("Wann?", "in der Nacht"), ("Wie ist der Stall?", "warmen")],
          "Der Hase schläft in der Nacht im warmen Stall.")]
for s, helpers, res in PAINT:
    for _, h in helpers:
        assert h in res, (h, res)
FIX = ["Der Hase Hoppel wohnt bei Lena im Garten.", "Er hat lange Ohren und ein weiches Fell."]
FIX_NOUNS = ["Hase", "Hoppel", "Lena", "Garten", "Ohren", "Fell"]
STARTS = ["Am Morgen", "Danach", "Am Nachmittag", "Plötzlich", "Am Abend"]
HASE_TEXT = ("Mein Hase Hoppel hat ein weiches, braunes Fell. Am Morgen knabbert er im Garten eine frische Karotte. "
             "Danach hoppelt er flink über die grüne Wiese. Plötzlich gräbt er ein tiefes Loch. "
             "Am Abend schläft er müde in seinem warmen Stall.")
CHECK = ["Ich habe mindestens 5 ganze Sätze geschrieben.", "Ich habe mindestens 3 Textbausteine verwendet.",
         "Meine Sätze sind ausgemalt: Man sieht ein Bild im Kopf.",
         "Ich habe verschiedene Satzanfänge und interessante Wörter verwendet.",
         "Nomen und Satzanfänge schreibe ich gross. Am Satzende steht ein Punkt."]


def wrong_text(sentences):
    return " ".join(s.rstrip(".").lower() for s in sentences)


def a3_page1(c, sol):
    header(c, "Arbeitsblatt 3: Vom Wortspeicher zum Text", SUB + " · ca. 25 Minuten · Seite 1", name_fields=not sol)
    y = PAGE_H - 37 * mm
    y = merkkasten(c, y, "Merke: In 3 Schritten zum Text", [
        "**1. Aus dem Textbaustein wird ein Satz:  im Stall schlafen  →  Der Hase schläft im Stall.",
        "**2. Du malst den Satz aus:  Der Hase schläft in der Nacht im warmen Stall.",
        "**3. Du prüfst: Nomen und Satzanfang gross? Punkt am Ende?",
    ])
    y = task_head(c, y, 1, "Aus dem Textbaustein wird ein Satz",
                  "Schreibe mit dem Textbaustein einen ganzen Satz. Beginne mit «Der Hase».  "
                  "Das Verb wandert nach vorne: Karotten fressen → Der Hase frisst Karotten.", goal(2), level=1)
    for i, (tb, s) in enumerate(KERN):
        lbl = f"{'abc'[i]})  {tb}"
        text(c, L + 9 * mm, y, lbl, 10.5, "Sans-Bold", VERB_C)
        answer(c, L + 70 * mm, y, R - L - 70 * mm, sol, s, 10.5)
        y -= 10 * mm
    y -= 3 * mm

    y = task_head(c, y, 2, "Den Satz ausmalen",
                  "Male den Satz aus. Setze beide Hilfe-Wörter ein. Schreibe den ganzen Satz neu auf.", goal(3), level=2)
    for i, (s, helpers, res) in enumerate(PAINT):
        text(c, L + 9 * mm, y, f"{'abc'[i]})  {s}", 10.5, "Sans-Bold")
        y -= 8.5 * mm
        x = L + 16 * mm
        for q, h in helpers:
            x = chip(c, x, y, "+ " + q, ADD_C, 8.5) + 2 * mm
            x = chip(c, x, y, h, INK, 9) + 6 * mm
        y -= 9 * mm
        answer(c, L + 16 * mm, y, R - L - 16 * mm, sol, res, 10.5)
        y -= 11 * mm
    if sol:
        y = note(c, y + 6 * mm, "Auch richtig, wenn die Wörter anders stehen, z. B. «Am Morgen frisst der braune Hase "
                 "Karotten.»")
    footer_note(c, sol, 1, y)
    c.showPage()


def a3_page2(c, sol):
    header(c, "Arbeitsblatt 3: Vom Wortspeicher zum Text", SUB + " · ca. 25 Minuten · Seite 2", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 3, "Rechtschreib-Detektiv",
                  "In diesem Text ist alles klein geschrieben, und die Punkte fehlen.  "
                  f"Schreibe den Text richtig ab. Der Text hat {len(FIX)} Sätze und {len(FIX_NOUNS)} Nomen.",
                  goal(5), level=2)
    text(c, L + 9 * mm, y, wrong_text(FIX), 11.5)
    y -= 10 * mm
    lines = split_lines(" ".join(FIX), W - 11 * mm, 10.5, "Sans-Bold") if sol else []
    y = write_lines(c, L + 9 * mm, y, W - 9 * mm, 2, LINE_GAP, lines, 10.5) - 4 * mm
    if sol:
        y = note(c, y + 6 * mm, "Nomen: " + ", ".join(FIX_NOUNS) + ". Dazu die Satzanfänge Der und Er.")

    y = task_head(c, y, 4, "Dein Text über den Hasen",
                  "Schreibe einen Text über einen Hasen. Schreibe mindestens 5 ganze Sätze.  "
                  "Verwende Wörter aus dem Kasten «Wortspeicher». Beginne die Sätze verschieden. Die Satzanfänge im "
                  "Kasten helfen dir.  Prüfe am Schluss deinen Text mit der Checkliste.", goal(1, 2, 3, 4, 5), level=3)
    text(c, L + 9 * mm, y, "Wortspeicher:", 9, "Sans-Bold", MUTED)
    bank = [w_ for col in COLS for w_ in HASE[col][:2]]
    y = word_bank(c, L + 36 * mm, y, bank, R - L - 36 * mm, 9) - 6 * mm
    text(c, L + 9 * mm, y, "Satzanfänge:", 9, "Sans-Bold", MUTED)
    y = word_bank(c, L + 36 * mm, y, STARTS, R - L - 36 * mm, 9) - 8 * mm
    lines = split_lines(HASE_TEXT, W - 11 * mm, 10.5, "Sans-Bold") if sol else []
    y = write_lines(c, L + 9 * mm, y, W - 9 * mm, 7, LINE_GAP, lines, 10.5) - 2 * mm
    for item in CHECK:
        checkbox(c, L + 9 * mm, y)
        text(c, L + 15 * mm, y, item, 9.5)
        y -= 6.3 * mm
    if sol:
        y = note(c, y, "Der Text ist ein Beispiel. Viele Lösungen sind richtig, wenn die Punkte der Checkliste stimmen. "
                 "Achtung bei Satzanfängen wie «Am Morgen»: Das Verb steht direkt danach.")
    footer_note(c, sol, 2, y)
    c.showPage()


# ===========================================================================
# Ablaufplan für die Lehrperson: 90 Minuten (ganz) oder 45 Minuten (kurz)
# ===========================================================================
PLAN_90 = [  # (Zeit, Was, Aufgaben, Tipp)
    ("0–10", "Memory Textbausteine, Kartensatz 1", "1 Runde, 12 Paare",
     "Karten vorher ausschneiden. Bei jedem Paar laut den kann-Satz sagen: «Der Hund kann den Ball holen.»"),
    ("10–35", "Arbeitsblatt 1: Die Satz-Treppe", "Aufgaben 1, 2, 3 und 4",
     "Zuerst das Vorbild mit der Kuh gemeinsam lesen. Bei Aufgabe 4 zeigen: Das Verb bleibt an 2. Stelle."),
    ("35–40", "Pause", "", "Etwas trinken, bewegen."),
    ("40–55", "Arbeitsblatt 2: Der Wortspeicher", "Aufgaben 1 und 2",
     "Die Fragen über den Spalten laut lesen. Für Textbausteine: «Das Schwein kann …»"),
    ("55–80", "Arbeitsblatt 3: Vom Wortspeicher zum Text", "Aufgaben 1, 2, 3 und 4",
     "Aufgabe 4 ist die Probe für den Test: Kevin schreibt allein, danach gemeinsam mit der Checkliste prüfen."),
    ("80–90", "Memory, Variante «schwer»", "Kartensatz 1 oder 2",
     "Wer ein Paar findet, sagt einen ausgemalten Satz. So werden Textbausteine und Ausmalen verbunden."),
]
PLAN_45 = [
    ("0–8", "Memory Textbausteine, Kartensatz 1", "nur 6 Paare", "Variante «leicht». kann-Satz laut sagen."),
    ("8–20", "Arbeitsblatt 1: Die Satz-Treppe", "Aufgabe 1 und Aufgabe 4 a) und b)",
     "Aufgaben 2 und 3 weglassen oder als Hausaufgabe mitgeben."),
    ("20–30", "Arbeitsblatt 2: Der Wortspeicher", "nur Aufgabe 1",
     "Aufgabe 2 (Wortspeicher «das Schwein») als Hausaufgabe."),
    ("30–45", "Arbeitsblatt 3: Vom Wortspeicher zum Text", "Aufgabe 1 und Aufgabe 4 mit 3 Sätzen",
     "Aufgaben 2 und 3 weglassen. Bei Aufgabe 4 genügen 3 ausgemalte Sätze."),
]
for plan, total in ((PLAN_90, 90), (PLAN_45, 45)):
    starts = [int(z.split("–")[0]) for z, *_ in plan]
    ends = [int(z.split("–")[1]) for z, *_ in plan]
    assert starts[0] == 0 and ends[-1] == total and all(starts[k + 1] == ends[k] for k in range(len(plan) - 1))


def plan_block(c, y, title, plan):
    text(c, L, y, title, 12.5, "Sans-Bold")
    y -= 7 * mm
    for zeit, was, aufg, tipp in plan:
        tl = split_lines(tipp, W - 36 * mm, 8.5)
        h = 8 * mm + (len(tl) + (1 if aufg else 0)) * 3.9 * mm
        c.setFillColor(SOFT)
        c.roundRect(L, y - h + 5 * mm, W, h, 2 * mm, stroke=0, fill=1)
        text(c, L + 3 * mm, y, zeit + " Min.", 10, "Sans-Bold", FIG)
        text(c, L + 32 * mm, y, was, 10, "Sans-Bold")
        yy = y - 5 * mm
        if aufg:
            text(c, L + 32 * mm, yy, aufg, 8.5, "Sans-Bold", ADD_C)
            yy -= 3.9 * mm
        for ln in tl:
            text(c, L + 32 * mm, yy, ln, 8.5, "Sans", MUTED)
            yy -= 3.9 * mm
        y -= h + 1.5 * mm
    return y


def ablauf(c, sol=False):
    header(c, "Ablaufplan: 45 bis 90 Minuten", SUB + " · Memory und Arbeitsblätter · Für die Lehrperson",
           name_fields=False)
    y = PAGE_H - 40 * mm
    y = plan_block(c, y, "Ganze Lektion: 90 Minuten", PLAN_90) - 4 * mm
    y = plan_block(c, y, "Kurze Lektion: 45 Minuten", PLAN_45) - 2 * mm
    y = wrap(c, L, y, "Für eine Lektion zwischen 45 und 90 Minuten: mit der kurzen Lektion beginnen und dann die "
             "weggelassenen Aufgaben in dieser Reihenfolge anhängen: Arbeitsblatt 3 Aufgabe 2 (10 Min.), "
             "Arbeitsblatt 1 Aufgabe 2 (7 Min.), Arbeitsblatt 2 Aufgabe 2 (8 Min.), Arbeitsblatt 3 Aufgabe 3 "
             "(5 Min.), Arbeitsblatt 1 Aufgabe 3 (3 Min.).", W, 9) - 2 * mm
    y = wrap(c, L, y, "Die Lösungsblätter liegen bereit. Nach jeder Aufgabe kurz vergleichen. Die Königsdisziplin "
             "darf schwierig sein: Loben, wenn Kevin sie versucht.", W, 9)
    footer_note(c, False, 1, y)
    c.showPage()


def build():
    for stem, title, pages in [
        ("arbeitsblatt-1-satz-treppe", "Arbeitsblatt 1: Die Satz-Treppe", [a1_page1, a1_page2, a1_page3]),
        ("arbeitsblatt-2-wortspeicher", "Arbeitsblatt 2: Der Wortspeicher", [a2_page1]),
        ("arbeitsblatt-3-vom-wortspeicher-zum-text", "Arbeitsblatt 3: Vom Wortspeicher zum Text", [a3_page1, a3_page2]),
    ]:
        for sol in (False, True):
            build_pdf(OUT_DIR / (stem + ("-loesungen" if sol else "") + ".pdf"), title, pages, sol)
    build_pdf(OUT_DIR / "ablaufplan-45-bis-90-minuten.pdf", "Ablaufplan: Bildlich ausmalen", [ablauf], False)


if __name__ == "__main__":
    build()
