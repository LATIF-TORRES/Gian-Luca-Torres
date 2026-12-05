"""Uhrzeit 3. Klasse: kurzes Übungsblatt (ca. 30 Min.) und kurze Lernkontrolle (ca. 20 Min.), je mit Lösungen.

Aufruf:  python3 uhrzeit_blaetter_pdf.py
Ausgabe:
  uhrzeit-uebungsblatt.pdf   / uhrzeit-uebungsblatt-loesungen.pdf    (2 Seiten)
  uhrzeit-lernkontrolle.pdf  / uhrzeit-lernkontrolle-loesungen.pdf   (2 Seiten, 16 Punkte)

Zeiger, Wörter und Digitalzeiten werden aus denselben Uhrzeiten berechnet wie im Memory (memory_uhrzeit_pdf.py).
"""
import math
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "deutschkurs" / "vorlagen"))
sys.path.insert(0, str(HERE))

from blatt import (FIG, INK, L, MUTED, PAGE_H, R, SOL, W, answer, build_pdf, ctext, footer_note,  # noqa: E402
                   header, mm, task_head, text, white, wrap)
from memory_uhrzeit_pdf import HOUR_C, MIN_C, words  # noqa: E402

OUT_DIR = HERE
SUB_U = "Mathe · Uhrzeit · ca. 30 Minuten"
SUB_T = "Mathe · Uhrzeit · ca. 20 Minuten"


def hand(c, cx, cy, deg, length, width, col):
    a = math.radians(90 - deg)
    c.setStrokeColor(col)
    c.setLineWidth(width)
    c.setLineCap(1)
    c.line(cx, cy, cx + length * math.cos(a), cy + length * math.sin(a))


def clock(c, cx, cy, r, h=None, m=None, sol_hands=False):
    """Zifferblatt; Zeiger nur, wenn eine Uhrzeit gegeben ist. sol_hands: Zeiger als Lösung (dünner Rand)."""
    c.setFillColor(white)
    c.setStrokeColor(INK)
    c.setLineWidth(1.2)
    c.circle(cx, cy, r, stroke=1, fill=1)
    for k in range(60):
        a = math.radians(90 - k * 6)
        inner = r * (0.86 if k % 5 == 0 else 0.93)
        c.setLineWidth(0.9 if k % 5 == 0 else 0.4)
        c.line(cx + inner * math.cos(a), cy + inner * math.sin(a), cx + r * 0.98 * math.cos(a), cy + r * 0.98 * math.sin(a))
    c.setFillColor(INK)
    size = r / mm * 0.5
    c.setFont("Sans-Bold", size)
    for n in range(1, 13):
        a = math.radians(90 - n * 30)
        c.drawCentredString(cx + r * 0.7 * math.cos(a), cy + r * 0.7 * math.sin(a) - size * 0.35, str(n))
    if h is not None:
        hand(c, cx, cy, (h % 12 + m / 60) * 30, r * 0.48, 2.8, HOUR_C)
        hand(c, cx, cy, m * 6, r * 0.82, 1.7, MIN_C)
    c.setFillColor(INK)
    c.circle(cx, cy, 1.2, stroke=0, fill=1)


def digital_pm(h, m):
    return f"{h % 12 + 12}:{m:02d}"


def add(h, m, minutes):
    t = (h % 12) * 60 + m + minutes
    hh, mm_ = divmod(t, 60)
    return (hh % 12) or 12, mm_


def clocks_read(c, y, times, sol, start_letter="A"):
    """3 Uhren pro Reihe; darunter Linie für die Uhrzeit in Worten."""
    colw = (W - 9 * mm) / 3
    r = 14 * mm
    for i, (h, m) in enumerate(times):
        cx = L + 9 * mm + (i % 3) * colw + colw / 2
        cy = y - (i // 3) * 50 * mm - r - 6 * mm
        ctext(c, cx, cy + r + 2.5 * mm, f"Uhr {chr(ord(start_letter) + i)}", 9, "Sans-Bold", FIG)
        clock(c, cx, cy, r, h, m)
        answer(c, cx - colw / 2 + 4 * mm, cy - r - 9 * mm, colw - 8 * mm, sol, words(h, m), 10)
    return y - ((len(times) + 2) // 3) * 50 * mm - 4 * mm


def clocks_draw(c, y, times, sol, start_letter="A"):
    """Leere Uhren; darunter die Uhrzeit in Worten. Lösung: Zeiger eingezeichnet."""
    colw = (W - 9 * mm) / 3
    r = 14 * mm
    for i, (h, m) in enumerate(times):
        cx = L + 9 * mm + (i % 3) * colw + colw / 2
        cy = y - (i // 3) * 46 * mm - r - 6 * mm
        ctext(c, cx, cy + r + 2.5 * mm, f"Uhr {chr(ord(start_letter) + i)}", 9, "Sans-Bold", FIG)
        if sol:
            clock(c, cx, cy, r, h, m)
        else:
            clock(c, cx, cy, r)
        ctext(c, cx, cy - r - 6 * mm, words(h, m), 11, "Sans-Bold")
    return y - ((len(times) + 2) // 3) * 46 * mm - 5 * mm


def pm_rows(c, y, items, sol):
    for i, (h, m) in enumerate(items):
        lbl = f"{'abcd'[i]})  {words(h, m)} am Nachmittag ="
        text(c, L + 9 * mm, y, lbl, 10.5)
        answer(c, L + 95 * mm, y, 30 * mm, sol, digital_pm(h, m), 11)
        y -= 9 * mm
    return y


def span_task(c, y, items, sol):
    """Zeitspanne: Start-Uhr, Dauer, Ende in Worten und als Zeiger."""
    r = 12 * mm
    for i, (who, start, dur_txt, dur) in enumerate(items):
        end = add(*start, dur)
        q = f"{'ab'[i]})  {who} beginnt um {words(*start)}. Es dauert {dur_txt}. Wann ist es fertig?"
        y = wrap(c, L + 9 * mm, y, q, W - 9 * mm, 10.5) - 2 * mm
        cx1, cx2 = L + 30 * mm, L + 80 * mm
        cy = y - r - 5 * mm
        ctext(c, cx1, cy + r + 2.5 * mm, "Anfang", 8.5, "Sans-Bold", MUTED)
        clock(c, cx1, cy, r, *start)
        ctext(c, cx2, cy + r + 2.5 * mm, "Ende: Zeichne die Zeiger.", 8.5, "Sans-Bold", MUTED)
        if sol:
            clock(c, cx2, cy, r, *end)
        else:
            clock(c, cx2, cy, r)
        text(c, L + 104 * mm, cy + 2 * mm, "Fertig um:", 10)
        answer(c, L + 104 * mm, cy - 6 * mm, R - L - 104 * mm, sol, words(*end), 10.5)
        y = cy - r - 8 * mm
    return y


# ===========================================================================
U_READ = [(7, 0), (2, 30), (4, 15), (9, 45), (6, 10), (11, 25)]
U_DRAW = [(3, 0), (8, 30), (1, 15), (5, 45), (10, 20), (12, 50)]
U_PM = [(2, 15), (5, 30), (4, 10), (7, 55)]
U_SPAN = [("Kevin", (3, 15), "eine halbe Stunde", 30), ("Das Training", (4, 30), "eine Stunde", 60)]
T_READ = [(10, 0), (6, 30), (8, 15), (3, 45), (1, 20), (9, 35)]
T_DRAW = [(4, 30), (11, 15), (2, 45), (7, 5)]
T_PM = [(3, 30), (6, 15), (2, 45), (5, 40)]
T_SPAN = [("Der Film", (5, 15), "eine Stunde", 60), ("Das Mittagessen", (12, 0), "eine halbe Stunde", 30)]
T_POINTS = {1: len(T_READ), 2: len(T_PM), 3: len(T_DRAW), 4: len(T_SPAN)}
T_TOTAL = sum(T_POINTS.values())
for lst in (U_READ, U_DRAW, T_READ, T_DRAW):
    assert len({words(*t) for t in lst}) == len(lst)
HAND_NOTE = ("Der kurze Zeiger zeigt die Stunde. Er wandert langsam weiter: Bei «halb neun» steht er zwischen 8 und 9.")


def u_page1(c, sol):
    header(c, "Übungsblatt: Uhrzeit", SUB_U + " · Seite 1", name_fields=not sol)
    y = PAGE_H - 37 * mm
    text(c, L, y, "Merke:", 10, "Sans-Bold")
    text(c, L + 15 * mm, y, "kurzer Zeiger = Stunden", 10, "Sans-Bold", HOUR_C)
    text(c, L + 66 * mm, y, "langer Zeiger = Minuten", 10, "Sans-Bold", MIN_C)
    text(c, L + 118 * mm, y, "«halb vier» = 3:30", 10, "Sans-Bold")
    y -= 10 * mm
    y = task_head(c, y, 1, "Lies die Uhr",
                  "Schreibe die Uhrzeit in Worten unter die Uhr. Beispiel: Viertel nach drei.", None, level=1)
    y = clocks_read(c, y, U_READ, sol)
    if sol:
        y = wrap(c, L + 9 * mm, y, "Auch richtig: Digitalzeit (z. B. 4:15) oder «fünfundzwanzig nach elf» "
                 "für Uhr F.", W - 9 * mm, 8.5, color=SOL)
    footer_note(c, sol, 1, y)
    c.showPage()


def u_page2(c, sol):
    header(c, "Übungsblatt: Uhrzeit", SUB_U + " · Seite 2", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 2, "Zeichne die Zeiger",
                  "Zeichne den kurzen Zeiger blau und den langen Zeiger rot.", None, level=1)
    y = clocks_draw(c, y, U_DRAW, sol, "G")
    if sol:
        y = wrap(c, L + 9 * mm, y, HAND_NOTE, W - 9 * mm, 8.5, color=SOL) - 1 * mm
    y = task_head(c, y - 2 * mm, 3, "Am Nachmittag",
                  "Am Nachmittag zählt man weiter: 1 Uhr am Nachmittag = 13:00. Schreibe die Uhrzeit mit Ziffern.",
                  None, level=2)
    y = pm_rows(c, y, U_PM, sol)
    footer_note(c, sol, 2, y)
    c.showPage()


def u_page3(c, sol):
    header(c, "Übungsblatt: Uhrzeit", SUB_U + " · Seite 3", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 4, "Wann ist es fertig?",
                  "Lies die Frage. Zeichne die Zeiger in die Uhr «Ende». Schreibe die Uhrzeit in Worten auf.  "
                  "Tipp: Eine halbe Stunde: Der lange Zeiger macht eine halbe Runde. Eine Stunde: eine ganze Runde.",
                  None, level=3)
    y = span_task(c, y, U_SPAN, sol)
    if sol:
        y = wrap(c, L + 9 * mm, y + 4 * mm, "a) 3:15 + 30 Minuten = 3:45.  b) 4:30 + 1 Stunde = 5:30.", W - 9 * mm,
                 8.5, color=SOL)
    footer_note(c, sol, 3, y)
    c.showPage()


def t_page1(c, sol):
    header(c, "Lernkontrolle: Uhrzeit", SUB_T + " · Seite 1", name_fields=not sol)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 1, "Lies die Uhr", "Schreibe die Uhrzeit in Worten unter die Uhr.", None, points=T_POINTS[1])
    y = clocks_read(c, y, T_READ, sol)
    y = task_head(c, y - 2 * mm, 2, "Am Nachmittag", "Schreibe die Uhrzeit am Nachmittag mit Ziffern.", None,
                  points=T_POINTS[2])
    y = pm_rows(c, y, T_PM, sol)
    footer_note(c, sol, 1, y)
    c.showPage()


def t_page2(c, sol):
    header(c, "Lernkontrolle: Uhrzeit", SUB_T + " · Seite 2", name_fields=False)
    y = PAGE_H - 38 * mm
    y = task_head(c, y, 3, "Zeichne die Zeiger",
                  "Zeichne den kurzen Zeiger blau und den langen Zeiger rot.", None, points=T_POINTS[3])
    y = clocks_draw(c, y, T_DRAW, sol, "G")
    if sol:
        y = wrap(c, L + 9 * mm, y, "1 Punkt pro Uhr, wenn beide Zeiger stimmen. " + HAND_NOTE, W - 9 * mm,
                 8.5, color=SOL) - 1 * mm
    y = task_head(c, y - 2 * mm, 4, "Wann ist es fertig?",
                  "Zeichne die Zeiger in die Uhr «Ende». Schreibe die Uhrzeit in Worten auf.", None, points=T_POINTS[4])
    y = span_task(c, y, T_SPAN, sol)
    y -= 2 * mm
    c.setStrokeColor(INK)
    c.setLineWidth(1)
    c.roundRect(R - 66 * mm, y - 9 * mm, 66 * mm, 13 * mm, 3 * mm, stroke=1, fill=0)
    text(c, R - 62 * mm, y - 3.6 * mm, f"Total:  _____ / {T_TOTAL} Punkte", 11.5, "Sans-Bold")
    if sol:
        yy = y
        for ln in ["Aufgabe 4: 1 Punkt, wenn Zeiger und Worte stimmen.",
                   f"Richtwert: ab {round(T_TOTAL * 0.9)} P. sehr gut · ab {round(T_TOTAL * 0.78)} P. gut",
                   f"ab {round(T_TOTAL * 0.62)} P. Lernziel erreicht"]:
            text(c, L, yy, ln, 8, "Sans", SOL)
            yy -= 4.2 * mm
    footer_note(c, sol, 2, y - 9 * mm)
    c.showPage()


def build():
    for stem, title, pages in [("uhrzeit-uebungsblatt", "Übungsblatt: Uhrzeit", [u_page1, u_page2, u_page3]),
                               ("uhrzeit-lernkontrolle", "Lernkontrolle: Uhrzeit", [t_page1, t_page2])]:
        for sol in (False, True):
            build_pdf(OUT_DIR / (stem + ("-loesungen" if sol else "") + ".pdf"), title, pages, sol)


if __name__ == "__main__":
    build()
