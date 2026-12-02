"""Deutsch: Textbausteine für Anfänger. Übungsblatt und Lernkontrolle, je mit Lösungsblatt.

Aufruf:  python3 textbausteine_einfach_pdf.py
Ausgabe:
  textbausteine-einfach-uebungsblatt.pdf   / textbausteine-einfach-uebungsblatt-loesungen.pdf
  textbausteine-einfach-lernkontrolle.pdf  / textbausteine-einfach-lernkontrolle-loesungen.pdf
  textbausteine-hase-lernkontrolle.pdf     / textbausteine-hase-lernkontrolle-loesungen.pdf  (einfach, 15 Punkte)

Nur Textbausteine und wie man damit einen Satz baut. Keine Sortieraufgaben in Spalten.
Erklärung mit Bausteinen:  [Wer?] + [Textbaustein] = Satz
    Die Kuh  +  Gras fressen  =  Die Kuh frisst Gras.
Zauberwort «kann»:  Die Kuh frisst Gras.  →  Die Kuh kann Gras fressen.  →  Textbaustein: Gras fressen
Alle eindeutigen Lösungen werden aus denselben Daten gebildet wie die Aufgaben.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "vorlagen"))

from blatt import (FIG, INK, L, MUTED, PAGE_H, R, SOL, W, HexColor, answer, build_pdf, footer_note,  # noqa: E402
                   header, merkkasten, mm, pdfmetrics, task_head, text, wrap, write_lines, white)

OUT_DIR = Path(__file__).parent
SUB = "Deutsch · Textbausteine für Anfänger"
WHO_C = HexColor("#6b46c1")      # Wer?
TB_C = HexColor("#2e8b57")       # Textbaustein
HOW_C = HexColor("#c05621")      # Wie ist …?
WHERE_C = HexColor("#2b6cb0")    # Wo? / Wann?


def note(c, y, s, x=L + 9 * mm):
    return wrap(c, x, y, s, R - x, 8.5, color=SOL) - 1.5 * mm


def brick(c, x, y, s, col, label=None, size=11):
    """Ein Baustein: farbiges Kästchen, darüber klein die Frage."""
    w = pdfmetrics.stringWidth(s, "Sans-Bold", size) + 6 * mm
    if label:
        lw = pdfmetrics.stringWidth(label, "Sans-Bold", 7.5)
        w = max(w, lw + 4 * mm)
        text(c, x + (w - lw) / 2, y + 6.8 * mm, label, 7.5, "Sans-Bold", col)
    c.setFillColor(col)
    c.roundRect(x, y - 2.8 * mm, w, 8.4 * mm, 2 * mm, stroke=0, fill=1)
    tw = pdfmetrics.stringWidth(s, "Sans-Bold", size)
    text(c, x + (w - tw) / 2, y, s, size, "Sans-Bold", white)
    return x + w


def sym(c, x, y, s):
    text(c, x + 2 * mm, y, s, 13, "Sans-Bold", INK)
    return x + pdfmetrics.stringWidth(s, "Sans-Bold", 13) + 4 * mm


def sentence(subj, conj, rest, extra=None):
    """Die Kuh + frisst + Gras (+ auf der Weide vor dem Rest) → Die Kuh frisst auf der Weide Gras."""
    parts = [subj, conj] + ([extra] if extra else []) + ([rest] if rest else [])
    return " ".join(parts) + "."


def split_tb(tb):
    rest, verb = tb.rsplit(" ", 1)
    return rest, verb


def check_fill(items):
    for s, rest, verb in items:
        assert verb.endswith("n"), verb
        assert rest in s, (rest, s)


def check_kann(items):
    for s, tb in items:
        rest, verb = split_tb(tb)
        assert rest in s and verb.endswith("n"), (s, tb)


# ===========================================================================
# Erklärung (Seite 1 von Übungsblatt und Lernkontrolle-Lösung)
# ===========================================================================
def explain(c, y):
    y = merkkasten(c, y, "Was ist ein Textbaustein?", [
        "Ein Textbaustein sagt, was jemand tut.",
        "Er hat 2 oder mehr Wörter. Das Tun-Wort (das Verb) steht immer ganz am Schluss.",
        "Das Tun-Wort endet mit -en oder -n:  fressen, holen, klettern.",
    ]) - 5 * mm
    x = L
    for tb in ["Gras fressen", "den Ball holen", "auf den Baum klettern"]:
        x = brick(c, x, y, tb, TB_C, "Textbaustein") + 5 * mm
    y -= 17 * mm

    text(c, L, y, "So baust du aus einem Textbaustein einen Satz:", 11, "Sans-Bold")
    y -= 12 * mm
    x = brick(c, L, y, "Die Kuh", WHO_C, "Wer?")
    x = sym(c, x, y, "+")
    x = brick(c, x, y, "Gras fressen", TB_C, "Textbaustein")
    x = sym(c, x, y, "=")
    text(c, x + 1 * mm, y, "Die Kuh ", 12, "Sans-Bold", INK)
    x2 = x + 1 * mm + pdfmetrics.stringWidth("Die Kuh ", "Sans-Bold", 12)
    text(c, x2, y, "frisst", 12, "Sans-Bold", TB_C)
    text(c, x2 + pdfmetrics.stringWidth("frisst ", "Sans-Bold", 12), y, "Gras.", 12, "Sans-Bold", INK)
    y -= 8 * mm
    text(c, L, y, "Das Tun-Wort springt nach vorne, direkt hinter «Wer?». Es ändert sich ein bisschen: fressen → frisst.",
         9.5, "Sans", MUTED)
    y -= 10 * mm

    text(c, L, y, "Das Zauberwort «kann» findet den Textbaustein für dich:", 11, "Sans-Bold")
    y -= 7 * mm
    for k, (a, b) in enumerate([("1. Lies den Satz:", "Die Kuh frisst Gras."),
                                ("2. Sage ihn mit «kann»:", "Die Kuh kann Gras fressen."),
                                ("3. Alles nach «kann» ist der Textbaustein:", "Gras fressen")]):
        text(c, L + 2 * mm, y, a, 10)
        text(c, L + 78 * mm, y, b, 10.5, "Sans-Bold", TB_C if k == 2 else INK)
        y -= 6.5 * mm
    return y - 6 * mm


# ===========================================================================
# Aufgaben-Bausteine (für Übungsblatt und Lernkontrolle)
# ===========================================================================
def task_fill(c, y, items, subj, sol):
    """Die Kuh kann ______ fressen.  (Das Tun-Wort steht schon da.)"""
    for i, (s, rest, verb) in enumerate(items):
        text(c, L + 9 * mm, y, f"{'abcd'[i]})  {s}", 10.5, "Sans-Bold")
        y -= 8 * mm
        lbl = f"{subj} kann"
        text(c, L + 16 * mm, y, lbl, 10.5)
        x0 = L + 16 * mm + pdfmetrics.stringWidth(lbl, "Sans", 10.5) + 2 * mm
        answer(c, x0, y, 45 * mm, sol, rest, 10.5)
        text(c, x0 + 47 * mm, y, verb + ".", 10.5, "Sans-Bold", TB_C)
        y -= 10 * mm
    return y


def task_kann(c, y, items, subj, sol, hints=True):
    for i, (s, tb) in enumerate(items):
        rest, verb = split_tb(tb)
        text(c, L + 9 * mm, y, f"{'abcd'[i]})  {s}", 10.5, "Sans-Bold")
        if hints:
            text(c, R - 40 * mm, y, f"Tun-Wort: {verb}", 9, "Sans", MUTED)
        y -= 8 * mm
        lbl = f"{subj} kann"
        text(c, L + 16 * mm, y, lbl, 10.5)
        x0 = L + 16 * mm + pdfmetrics.stringWidth(lbl, "Sans", 10.5) + 2 * mm
        answer(c, x0, y, R - x0, sol, tb + ".", 10.5)
        y -= 8 * mm
        text(c, L + 16 * mm, y, "Textbaustein:", 10.5, "Sans-Bold", TB_C)
        answer(c, L + 47 * mm, y, R - L - 47 * mm, sol, tb, 10.5)
        y -= 11 * mm
    return y


def task_build(c, y, items, sol, hints=True):
    """[Wer?] + [Textbaustein] = Satz"""
    y -= 5 * mm
    for i, (subj, tb, conj) in enumerate(items):
        rest, verb = split_tb(tb)
        text(c, L + 9 * mm, y + 1 * mm, f"{'abcd'[i]})", 10.5, "Sans-Bold", FIG)
        x = brick(c, L + 17 * mm, y, subj, WHO_C, "Wer?", 10)
        x = sym(c, x, y, "+")
        x = brick(c, x, y, tb, TB_C, "Textbaustein", 10)
        if hints:
            text(c, x + 6 * mm, y, f"Tipp: {verb} → {conj}", 9, "Sans", MUTED)
        y -= 10 * mm
        answer(c, L + 17 * mm, y, R - L - 17 * mm, sol, sentence(subj, conj, rest), 10.5)
        y -= 13 * mm
    return y


def task_nice(c, y, items, sol):
    """[Wer?] + [Wie ist …?] + [Textbaustein] + [Wo? / Wann?] = schöner Satz"""
    y -= 5 * mm
    for i, (art, noun, adj, tb, conj, extra, extra_q) in enumerate(items):
        rest, verb = split_tb(tb)
        text(c, L + 9 * mm, y + 1 * mm, f"{'abcd'[i]})", 10.5, "Sans-Bold", FIG)
        x = brick(c, L + 17 * mm, y, f"{art} {noun}", WHO_C, "Wer?", 9.5)
        x = sym(c, x, y, "+")
        x = brick(c, x, y, adj, HOW_C, f"Wie ist {'der' if art == 'Der' else art.lower()} {noun}?", 9.5)
        x = sym(c, x, y, "+")
        x = brick(c, x, y, tb, TB_C, "Textbaustein", 9.5)
        x = sym(c, x, y, "+")
        x = brick(c, x, y, extra, WHERE_C, extra_q, 9.5)
        assert x < R, (x, R)
        y -= 10 * mm
        nice = sentence(f"{art} {adj} {noun}", conj, rest, extra)
        answer(c, L + 17 * mm, y, R - L - 17 * mm, sol, nice, 10.5)
        y -= 14 * mm
    return y


def task_own(c, y, subj, questions, examples, nice_example, sol):
    for i, (q, ex) in enumerate(zip(questions, examples)):
        text(c, L + 9 * mm, y, f"{'abc'[i]})  {q}", 10.5)
        y -= 8 * mm
        lbl = f"{subj} kann"
        text(c, L + 16 * mm, y, lbl, 10.5)
        x0 = L + 16 * mm + pdfmetrics.stringWidth(lbl, "Sans", 10.5) + 2 * mm
        answer(c, x0, y, 80 * mm, sol, ex + ".", 10.5)
        y -= 10 * mm
    text(c, L + 9 * mm, y, f"{'abcd'[len(questions)]})  Schreibe einen schönen Satz mit einem deiner Textbausteine:", 10.5)
    y -= 8 * mm
    x = brick(c, L + 16 * mm, y, "Wer?", WHO_C, None, 9)
    x = sym(c, x, y, "+")
    x = brick(c, x, y, "Wie ist …?", HOW_C, None, 9)
    x = sym(c, x, y, "+")
    x = brick(c, x, y, "Textbaustein", TB_C, None, 9)
    x = sym(c, x, y, "+")
    brick(c, x, y, "Wo? oder Wann?", WHERE_C, None, 9)
    y -= 11 * mm
    y = write_lines(c, L + 16 * mm, y, R - L - 16 * mm, 2, 10 * mm, [nice_example] if sol else [], 10.5)
    return y


# ===========================================================================
# Übungsblatt
# ===========================================================================
U_FILL = [("Die Kuh frisst Gras.", "Gras", "fressen"), ("Die Kuh gibt Milch.", "Milch", "geben"),
          ("Die Kuh trägt eine Glocke.", "eine Glocke", "tragen"),
          ("Die Kuh vertreibt Fliegen.", "Fliegen", "vertreiben")]
U_KANN = [("Der Hund holt den Ball.", "den Ball holen"), ("Der Hund frisst einen Knochen.", "einen Knochen fressen"),
          ("Der Hund schläft im Korb.", "im Korb schlafen"), ("Der Hund gräbt ein Loch.", "ein Loch graben")]
U_BUILD = [("Die Katze", "Milch trinken", "trinkt"), ("Die Katze", "eine Maus fangen", "fängt"),
           ("Die Katze", "auf den Baum klettern", "klettert"), ("Die Katze", "in der Sonne liegen", "liegt")]
U_NICE = [("Die", "Kuh", "braune", "Gras fressen", "frisst", "auf der Weide", "Wo?"),
          ("Der", "Hund", "kleine", "den Ball holen", "holt", "im Garten", "Wo?"),
          ("Die", "Katze", "müde", "in der Sonne liegen", "liegt", "am Nachmittag", "Wann?")]
U_OWN_Q = ["Was baut der Vogel?", "Was singt der Vogel?", "Wohin fliegt der Vogel?"]
U_OWN_EX = ["ein Nest bauen", "ein Lied singen", "in den Süden fliegen"]
U_OWN_NICE = "Der fleissige Vogel baut im Frühling ein Nest."
check_fill(U_FILL)
check_kann(U_KANN)


def u_page1(c, sol):
    header(c, "Übungsblatt: Textbausteine", SUB + " · Seite 1", name_fields=not sol)
    y = explain(c, PAGE_H - 37 * mm)
    y = task_head(c, y, 1, "Das Tun-Wort steht am Schluss",
                  "Lies den Satz. Schreibe den Satz mit «kann» fertig. Das Tun-Wort steht schon da. Schreibe nur die "
                  "Wörter davor.", None, level=1)
    y = task_fill(c, y, U_FILL, "Die Kuh", sol)
    footer_note(c, sol, 1, y)
    c.showPage()


def u_page2(c, sol):
    header(c, "Übungsblatt: Textbausteine", SUB + " · Seite 2", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 2, "Das Zauberwort «kann»",
                  "Lies den Satz. Schreibe den Satz mit «kann». Schreibe dann den Textbaustein auf.  "
                  "Rechts steht das Tun-Wort als Hilfe.", None, level=1)
    y = task_kann(c, y, U_KANN, "Der Hund", sol, hints=True)
    y = task_head(c, y, 3, "Aus dem Textbaustein wird ein Satz",
                  "Baue den Satz: Wer? + Textbaustein. Das Tun-Wort springt nach vorne. Der Tipp zeigt dir, wie es sich "
                  "ändert.", None, level=2)
    y = task_build(c, y, U_BUILD[:2], sol)
    footer_note(c, sol, 2, y)
    c.showPage()


def u_page3(c, sol):
    header(c, "Übungsblatt: Textbausteine", SUB + " · Seite 3", name_fields=False)
    y = PAGE_H - 38 * mm
    text(c, L, y, "Aufgabe 3 geht weiter:", 9.5, "Sans", MUTED)
    y -= 9 * mm
    y = task_build_cont(c, y, sol)
    y = task_head(c, y - 2 * mm, 4, "Einen schönen Satz bauen",
                  "Baue einen schönen Satz aus allen 4 Bausteinen. Schreibe ihn auf die Linie.  "
                  "So geht es: Wer? → Tun-Wort → Wo? oder Wann? → der Rest vom Textbaustein.  "
                  "Beispiel: Die braune Kuh frisst auf der Weide Gras.", None, level=2)
    y = task_nice(c, y, U_NICE[1:], sol)
    if sol:
        y = note(c, y + 6 * mm, "Auch richtig: «Am Nachmittag liegt die müde Katze in der Sonne.» Wichtig: Das Tun-Wort "
                 "steht an 2. Stelle, und der Satz endet mit einem Punkt.")
    footer_note(c, sol, 3, y)
    c.showPage()


def task_build_cont(c, y, sol):
    items = U_BUILD[2:]
    y -= 5 * mm
    for k, (subj, tb, conj) in enumerate(items):
        rest, verb = split_tb(tb)
        text(c, L + 9 * mm, y + 1 * mm, f"{'cd'[k]})", 10.5, "Sans-Bold", FIG)
        x = brick(c, L + 17 * mm, y, subj, WHO_C, "Wer?", 10)
        x = sym(c, x, y, "+")
        x = brick(c, x, y, tb, TB_C, "Textbaustein", 10)
        text(c, x + 6 * mm, y, f"Tipp: {verb} → {conj}", 9, "Sans", MUTED)
        y -= 10 * mm
        answer(c, L + 17 * mm, y, R - L - 17 * mm, sol, sentence(subj, conj, rest), 10.5)
        y -= 13 * mm
    return y


def u_page4(c, sol):
    header(c, "Übungsblatt: Textbausteine", SUB + " · Seite 4", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 5, "Deine eigenen Textbausteine: «der Vogel»",
                  "Lies die Frage. Schreibe den Satz mit «kann» fertig. Das Tun-Wort steht am Schluss.  "
                  "Schreibe dann einen schönen Satz.", None, level=3)
    y = task_own(c, y, "Der Vogel", U_OWN_Q, U_OWN_EX, U_OWN_NICE, sol)
    if sol:
        y = note(c, y + 4 * mm, "Das sind Beispiele. Richtig ist jeder Textbaustein, der zur Frage passt und mit dem "
                 "Tun-Wort in der Grundform endet (z. B. «Zweige bauen» ist falsch, «Zweige sammeln» ist richtig).")
    footer_note(c, sol, 4, y)
    c.showPage()


# ===========================================================================
# Lernkontrolle
# ===========================================================================
T_FILL = [("Das Pferd frisst Heu.", "Heu", "fressen"), ("Das Pferd springt über den Zaun.", "über den Zaun", "springen"),
          ("Das Pferd trägt einen Sattel.", "einen Sattel", "tragen"),
          ("Das Pferd zieht eine Kutsche.", "eine Kutsche", "ziehen")]
T_KANN = [("Der Hase knabbert eine Karotte.", "eine Karotte knabbern"), ("Der Hase gräbt ein Loch.", "ein Loch graben"),
          ("Der Hase hoppelt über die Wiese.", "über die Wiese hoppeln"), ("Der Hase schläft im Stall.", "im Stall schlafen")]
T_BUILD = [("Der Vogel", "ein Nest bauen", "baut"), ("Der Vogel", "ein Lied singen", "singt"),
           ("Der Vogel", "Körner picken", "pickt"), ("Der Vogel", "auf dem Ast sitzen", "sitzt")]
T_NICE = [("Das", "Pferd", "schnelle", "über das Feld rennen", "rennt", "am Morgen", "Wann?"),
          ("Der", "Hase", "flinke", "eine Karotte knabbern", "knabbert", "im Garten", "Wo?"),
          ("Der", "Vogel", "kleine", "ein Lied singen", "singt", "auf dem Dach", "Wo?")]
T_OWN_Q = ["Wo schwimmt die Ente?", "Was frisst die Ente?", "Womit flattert die Ente?"]
T_OWN_EX = ["im Teich schwimmen", "Brot fressen", "mit den Flügeln flattern"]
T_OWN_NICE = "Die weisse Ente schwimmt am Morgen im Teich."
check_fill(T_FILL)
check_kann(T_KANN)
T_POINTS = {1: len(T_FILL), 2: len(T_KANN), 3: 2 * len(T_BUILD), 4: 2 * len(T_NICE), 5: len(T_OWN_Q) + 2}
T_TOTAL = sum(T_POINTS.values())


def t_page1(c, sol):
    header(c, "Lernkontrolle: Textbausteine", SUB + " · Seite 1", name_fields=not sol)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 1, "Das Tun-Wort steht am Schluss",
                  "Schreibe den Satz mit «kann» fertig. Das Tun-Wort steht schon da. Schreibe nur die Wörter davor.",
                  None, points=T_POINTS[1])
    y = task_fill(c, y, T_FILL, "Das Pferd", sol)
    y = task_head(c, y, 2, "Das Zauberwort «kann»",
                  "Schreibe den Satz mit «kann». Schreibe dann den Textbaustein auf.", None, points=T_POINTS[2])
    y = task_kann(c, y, T_KANN[:2], "Der Hase", sol, hints=False)
    footer_note(c, sol, 1, y)
    c.showPage()


def t_page2(c, sol):
    header(c, "Lernkontrolle: Textbausteine", SUB + " · Seite 2", name_fields=False)
    y = PAGE_H - 38 * mm
    text(c, L, y, "Aufgabe 2 geht weiter:", 9.5, "Sans", MUTED)
    y -= 9 * mm
    items = T_KANN[2:]
    for k, (s, tb) in enumerate(items):
        text(c, L + 9 * mm, y, f"{'cd'[k]})  {s}", 10.5, "Sans-Bold")
        y -= 8 * mm
        text(c, L + 16 * mm, y, "Der Hase kann", 10.5)
        x0 = L + 16 * mm + pdfmetrics.stringWidth("Der Hase kann", "Sans", 10.5) + 2 * mm
        answer(c, x0, y, R - x0, sol, tb + ".", 10.5)
        y -= 8 * mm
        text(c, L + 16 * mm, y, "Textbaustein:", 10.5, "Sans-Bold", TB_C)
        answer(c, L + 47 * mm, y, R - L - 47 * mm, sol, tb, 10.5)
        y -= 11 * mm
    if sol:
        y = note(c, y + 6 * mm, "Je 1 Punkt für den richtigen Textbaustein (Tun-Wort am Schluss, in der Grundform).")
    y = task_head(c, y - 2 * mm, 3, "Aus dem Textbaustein wird ein Satz",
                  "Baue den Satz: Wer? + Textbaustein. Das Tun-Wort springt nach vorne.", None, points=T_POINTS[3])
    y = task_build(c, y, T_BUILD, sol, hints=False)
    if sol:
        y = note(c, y + 6 * mm, "Je 2 Punkte: 1 Punkt für das richtige Tun-Wort an 2. Stelle (baut, singt, pickt, sitzt), "
                 "1 Punkt für den ganzen Satz mit grossem Anfang und Punkt.")
    footer_note(c, sol, 2, y)
    c.showPage()


def t_page3(c, sol):
    header(c, "Lernkontrolle: Textbausteine", SUB + " · Seite 3", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 4, "Einen schönen Satz bauen",
                  "Baue einen schönen Satz aus allen 4 Bausteinen. Schreibe ihn auf die Linie.  "
                  "So geht es: Wer? → Tun-Wort → Wo? oder Wann? → der Rest vom Textbaustein.", None, points=T_POINTS[4])
    y = task_nice(c, y, T_NICE, sol)
    if sol:
        y = note(c, y + 6 * mm, "Je 2 Punkte: 1 Punkt, wenn alle 4 Bausteine im Satz sind. 1 Punkt für das Tun-Wort an "
                 "2. Stelle mit grossem Anfang und Punkt. Auch richtig: «Am Morgen rennt das schnelle Pferd über "
                 "das Feld.»")
    y = task_head(c, y - 2 * mm, 5, "Deine eigenen Textbausteine: «die Ente»",
                  "Lies die Frage. Schreibe den Satz mit «kann» fertig. Schreibe dann einen schönen Satz.", None,
                  points=T_POINTS[5])
    y = task_own(c, y, "Die Ente", T_OWN_Q, T_OWN_EX, T_OWN_NICE, sol)
    if sol:
        y = note(c, y + 4 * mm, "Beispiele. 1 Punkt pro passenden Textbaustein mit dem Tun-Wort am Schluss. "
                 "2 Punkte für den schönen Satz.")
    y -= 3 * mm
    c.setStrokeColor(INK)
    c.setLineWidth(1)
    c.roundRect(R - 66 * mm, y - 9 * mm, 66 * mm, 13 * mm, 3 * mm, stroke=1, fill=0)
    text(c, R - 62 * mm, y - 3.6 * mm, f"Total:  _____ / {T_TOTAL} Punkte", 11.5, "Sans-Bold")
    if sol:
        yy = y
        for ln in ["Punkte: " + " · ".join(f"{k}: {v}" for k, v in T_POINTS.items()),
                   f"Richtwert: ab {round(T_TOTAL * 0.9)} P. sehr gut · ab {round(T_TOTAL * 0.78)} P. gut",
                   f"ab {round(T_TOTAL * 0.62)} P. Lernziel erreicht"]:
            text(c, L, yy, ln, 8, "Sans", SOL)
            yy -= 4.2 * mm
    footer_note(c, sol, 3, y - 9 * mm)
    c.showPage()


# ===========================================================================
# Einfache Lernkontrolle «der Hase» (mit Hilfen, 15 Punkte)
# ===========================================================================
H_FILL = [("Der Hase frisst Karotten.", "Karotten", "fressen"),
          ("Der Hase hoppelt über die Wiese.", "über die Wiese", "hoppeln"),
          ("Der Hase schläft im Stall.", "im Stall", "schlafen"), ("Der Hase gräbt ein Loch.", "ein Loch", "graben")]
H_KANN = [("Der Hase knabbert eine Karotte.", "eine Karotte knabbern"),
          ("Der Hase springt über den Zaun.", "über den Zaun springen"), ("Der Hase trinkt Wasser.", "Wasser trinken")]
H_BUILD = [("Der Hase", "Gras fressen", "frisst"), ("Der Hase", "im Garten spielen", "spielt"),
           ("Der Hase", "ein Loch graben", "gräbt")]
H_NICE = [("Der", "Hase", "flinke", "über die Wiese hoppeln", "hoppelt", "am Morgen", "Wann?")]
check_fill(H_FILL)
check_kann(H_KANN)
H_POINTS = {1: len(H_FILL), 2: len(H_KANN), 3: 2 * len(H_BUILD), 4: 2 * len(H_NICE)}
H_TOTAL = sum(H_POINTS.values())
H_SUB = "Deutsch · Textbausteine · Thema «der Hase»"


def h_page1(c, sol):
    header(c, "Lernkontrolle: Textbausteine", H_SUB + " · Seite 1", name_fields=not sol)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 1, "Das Tun-Wort steht am Schluss",
                  "Schreibe den Satz mit «kann» fertig. Das Tun-Wort steht schon da. Schreibe nur die Wörter davor.",
                  None, points=H_POINTS[1])
    y = task_fill(c, y, H_FILL, "Der Hase", sol)
    y = task_head(c, y, 2, "Das Zauberwort «kann»",
                  "Schreibe den Satz mit «kann». Schreibe dann den Textbaustein auf. Rechts steht das Tun-Wort als Hilfe.",
                  None, points=H_POINTS[2])
    y = task_kann(c, y, H_KANN, "Der Hase", sol, hints=True)
    if sol:
        y = note(c, y + 6 * mm, "Je 1 Punkt für den richtigen Textbaustein. Das Tun-Wort steht am Schluss.")
    footer_note(c, sol, 1, y)
    c.showPage()


def h_page2(c, sol):
    header(c, "Lernkontrolle: Textbausteine", H_SUB + " · Seite 2", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 3, "Aus dem Textbaustein wird ein Satz",
                  "Baue den Satz: Wer? + Textbaustein. Das Tun-Wort springt nach vorne. Der Tipp zeigt dir, wie es sich "
                  "ändert.", None, points=H_POINTS[3])
    y = task_build(c, y, H_BUILD, sol, hints=True)
    if sol:
        y = note(c, y + 6 * mm, "Je 2 Punkte: 1 Punkt für das richtige Tun-Wort an 2. Stelle, 1 Punkt für den ganzen "
                 "Satz mit grossem Anfang und Punkt.")
    y = task_head(c, y - 2 * mm, 4, "Einen schönen Satz bauen",
                  "Baue einen schönen Satz aus allen 4 Bausteinen. Schreibe ihn auf die Linie.  "
                  "So geht es: Wer? → Tun-Wort → Wo? oder Wann? → der Rest vom Textbaustein.", None, points=H_POINTS[4])
    y = task_nice(c, y, H_NICE, sol)
    if sol:
        y = note(c, y + 6 * mm, "2 Punkte, wenn alle 4 Bausteine im Satz sind und das Tun-Wort an 2. Stelle steht. "
                 "Auch richtig: «Am Morgen hoppelt der flinke Hase über die Wiese.»")
    y -= 4 * mm
    c.setStrokeColor(INK)
    c.setLineWidth(1)
    c.roundRect(R - 66 * mm, y - 9 * mm, 66 * mm, 13 * mm, 3 * mm, stroke=1, fill=0)
    text(c, R - 62 * mm, y - 3.6 * mm, f"Total:  _____ / {H_TOTAL} Punkte", 11.5, "Sans-Bold")
    if sol:
        yy = y
        for ln in ["Punkte: " + " · ".join(f"{k}: {v}" for k, v in H_POINTS.items()),
                   f"Richtwert: ab {round(H_TOTAL * 0.9)} P. sehr gut · ab {round(H_TOTAL * 0.78)} P. gut",
                   f"ab {round(H_TOTAL * 0.62)} P. Lernziel erreicht"]:
            text(c, L, yy, ln, 8, "Sans", SOL)
            yy -= 4.2 * mm
    footer_note(c, sol, 2, y - 9 * mm)
    c.showPage()


def build():
    for stem, title, pages in [
        ("textbausteine-einfach-uebungsblatt", "Übungsblatt: Textbausteine für Anfänger",
         [u_page1, u_page2, u_page3, u_page4]),
        ("textbausteine-einfach-lernkontrolle", "Lernkontrolle: Textbausteine für Anfänger", [t_page1, t_page2, t_page3]),
        ("textbausteine-hase-lernkontrolle", "Lernkontrolle: Textbausteine (der Hase)", [h_page1, h_page2]),
    ]:
        for sol in (False, True):
            build_pdf(OUT_DIR / (stem + ("-loesungen" if sol else "") + ".pdf"), title, pages, sol)


if __name__ == "__main__":
    build()
