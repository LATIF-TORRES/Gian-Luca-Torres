"""Memory «Uhrzeit» für die 3. Klasse: Uhr mit Zeigern + Uhrzeit in Worten bilden ein Paar.

Aufruf:  python3 memory_uhrzeit_pdf.py
Ausgabe:
  memory-uhrzeit-1.pdf            Stufe 1: volle und halbe Stunden (Seite 1 Karten, Seite 2 Rückseiten)
  memory-uhrzeit-2.pdf            Stufe 2: Viertel nach und Viertel vor
  memory-uhrzeit-3.pdf            Stufe 3: in 5-Minuten-Schritten
  memory-uhrzeit-spielregeln.pdf  Spielregeln, So liest du die Uhr, Lösung (2 Seiten)

Die Zeiger und die Wörter werden aus derselben Uhrzeit berechnet (keine Werte von Hand).
Drucken: beidseitig, Wenden an der langen Kante, Grösse 100 %.
"""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "deutschkurs" / "vorlagen"))

from blatt import INK, MUTED, PAGE_H, PAGE_W, HexColor, mm, pdfmetrics, text, white  # noqa: E402
from reportlab.lib.pagesizes import A4  # noqa: E402
from reportlab.pdfgen import canvas  # noqa: E402

OUT_DIR = Path(__file__).parent
HOUR_C = HexColor("#2b6cb0")     # kurzer Zeiger: Stunden (blau)
MIN_C = HexColor("#d0342c")      # langer Zeiger: Minuten (rot)
WORD_C = HexColor("#2e8b57")
CLOCK_C = HexColor("#6b46c1")
CUT = HexColor("#9aa5ba")

SETS = {
    1: dict(title="Volle und halbe Stunden", back=(HexColor("#283a8f"), HexColor("#3449ad")),
            times=[(1, 0), (4, 0), (6, 0), (7, 0), (9, 0), (12, 0),
                   (2, 30), (3, 30), (5, 30), (8, 30), (10, 30), (11, 30)]),
    2: dict(title="Viertel nach und Viertel vor", back=(HexColor("#0b5e48"), HexColor("#137a5e")),
            times=[(1, 15), (3, 15), (6, 15), (8, 15), (9, 15), (11, 15),
                   (2, 45), (4, 45), (5, 45), (7, 45), (10, 45), (12, 45)]),
    3: dict(title="In 5-Minuten-Schritten", back=(HexColor("#9c4a12"), HexColor("#bd5d1a")),
            times=[(3, 5), (8, 5), (6, 10), (2, 10), (9, 20), (12, 20),
                   (1, 25), (4, 35), (7, 40), (10, 50), (5, 50), (11, 55)]),
}
NAMES = {1: "eins", 2: "zwei", 3: "drei", 4: "vier", 5: "fünf", 6: "sechs", 7: "sieben", 8: "acht", 9: "neun",
         10: "zehn", 11: "elf", 12: "zwölf"}


def nxt(h):
    return h % 12 + 1


def words(h, m):
    """Uhrzeit in Worten, wie man sie in der Schule sagt."""
    if m == 0:
        return f"{'ein' if h == 1 else NAMES[h]} Uhr"
    table = {5: f"fünf nach {NAMES[h]}", 10: f"zehn nach {NAMES[h]}", 15: f"Viertel nach {NAMES[h]}",
             20: f"zwanzig nach {NAMES[h]}", 25: f"fünf vor halb {NAMES[nxt(h)]}", 30: f"halb {NAMES[nxt(h)]}",
             35: f"fünf nach halb {NAMES[nxt(h)]}", 40: f"zwanzig vor {NAMES[nxt(h)]}",
             45: f"Viertel vor {NAMES[nxt(h)]}", 50: f"zehn vor {NAMES[nxt(h)]}", 55: f"fünf vor {NAMES[nxt(h)]}"}
    return table[m]


def digital(h, m):
    return f"{h}:{m:02d}  /  {(h % 12) + 12}:{m:02d}" if h != 12 else f"0:{m:02d}  /  12:{m:02d}"


def check(times):
    assert len(times) == 12 and len(set(times)) == 12
    assert len({words(h, m) for h, m in times}) == 12
    for h, m in times:
        assert 1 <= h <= 12 and m % 5 == 0


# ---------------------------------------------------------------------------
COLS, ROWS = 4, 6
CARD_W, CARD_H = 45 * mm, 42 * mm
GRID_X = (PAGE_W - COLS * CARD_W) / 2
GRID_TOP = PAGE_H - 30 * mm


def card_origin(i):
    col, row = i % COLS, i // COLS
    return GRID_X + col * CARD_W, GRID_TOP - (row + 1) * CARD_H


def frame(c, x, y, col, dashed):
    pad = 2.5 * mm
    c.setStrokeColor(col)
    c.setLineWidth(1.4)
    if dashed:
        c.setDash(4, 2)
    c.roundRect(x + pad, y + pad, CARD_W - 2 * pad, CARD_H - 2 * pad, 3 * mm, stroke=1, fill=0)
    c.setDash()


def hand(c, cx, cy, deg, length, width, col):
    a = math.radians(90 - deg)
    c.setStrokeColor(col)
    c.setLineWidth(width)
    c.setLineCap(1)
    c.line(cx, cy, cx + length * math.cos(a), cy + length * math.sin(a))


def draw_clock(c, cx, cy, r, h, m, numbers_size=6.5):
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
    c.setFont("Sans-Bold", numbers_size)
    for n in range(1, 13):
        a = math.radians(90 - n * 30)
        c.drawCentredString(cx + r * 0.7 * math.cos(a), cy + r * 0.7 * math.sin(a) - numbers_size * 0.35, str(n))
    hand(c, cx, cy, (h % 12 + m / 60) * 30, r * 0.48, 2.6, HOUR_C)
    hand(c, cx, cy, m * 6, r * 0.82, 1.6, MIN_C)
    c.setFillColor(INK)
    c.circle(cx, cy, 1.1, stroke=0, fill=1)


def clock_card(c, i, h, m):
    x, y = card_origin(i)
    frame(c, x, y, CLOCK_C, False)
    draw_clock(c, x + CARD_W / 2, y + CARD_H / 2, 15.5 * mm, h, m)


def word_card(c, i, h, m):
    x, y = card_origin(i)
    frame(c, x, y, WORD_C, True)
    cx = x + CARD_W / 2
    w = words(h, m)
    parts = w.split(" ")
    # Umbruch: höchstens 2 Zeilen, möglichst gleich lang
    if pdfmetrics.stringWidth(w, "Sans-Bold", 13) <= CARD_W - 10 * mm:
        lines = [w]
    else:
        best = min(range(1, len(parts)), key=lambda k: abs(len(" ".join(parts[:k])) - len(" ".join(parts[k:]))))
        lines = [" ".join(parts[:best]), " ".join(parts[best:])]
    size = 13
    while max(pdfmetrics.stringWidth(ln, "Sans-Bold", size) for ln in lines) > CARD_W - 9 * mm:
        size -= 0.5
    lead = size * 1.3
    y0 = y + CARD_H / 2 + 2 * mm + (len(lines) - 1) * lead / 2
    for k, ln in enumerate(lines):
        c.setFillColor(INK)
        c.setFont("Sans-Bold", size)
        c.drawCentredString(cx, y0 - k * lead, ln)
    c.setFillColor(MUTED)
    c.setFont("Sans", 8)
    c.drawCentredString(cx, y + 7 * mm, digital(h, m))


def cut_grid(c):
    c.setStrokeColor(CUT)
    c.setLineWidth(0.6)
    c.setDash(3, 2.5)
    for k in range(COLS + 1):
        xx = GRID_X + k * CARD_W
        c.line(xx, GRID_TOP, xx, GRID_TOP - ROWS * CARD_H)
    for k in range(ROWS + 1):
        yy = GRID_TOP - k * CARD_H
        c.line(GRID_X, yy, GRID_X + COLS * CARD_W, yy)
    c.setDash()
    text(c, GRID_X - 5 * mm, GRID_TOP + 1.2 * mm, "✂", 11, "Sans", CUT)


def cards_page(c, n):
    s = SETS[n]
    text(c, GRID_X, PAGE_H - 17 * mm, f"Memory Uhrzeit {n}: {s['title']}", 17, "Sans-Bold")
    text(c, GRID_X, PAGE_H - 23.5 * mm, "12 Paare: Uhr + Uhrzeit in Worten · entlang der gestrichelten Linien ausschneiden",
         9.5, "Sans", MUTED)
    times = s["times"]
    order = [("c", k) for k in range(12)] + [("w", (k * 5 + 3) % 12) for k in range(12)]
    for i, (kind, k) in enumerate(order):
        (clock_card if kind == "c" else word_card)(c, i, *times[k])
    cut_grid(c)
    c.showPage()


def backs_page(c, n):
    bleed = 3 * mm
    dark, light = SETS[n]["back"]
    c.setFillColor(dark)
    c.rect(GRID_X - bleed, GRID_TOP - ROWS * CARD_H - bleed, COLS * CARD_W + 2 * bleed, ROWS * CARD_H + 2 * bleed,
           stroke=0, fill=1)
    for i in range(COLS * ROWS):
        x, y = card_origin(i)
        c.setFillColor(light)
        c.circle(x + CARD_W / 2, y + CARD_H / 2, 10 * mm, stroke=0, fill=1)
        c.setFillColor(white)
        c.setFont("Sans-Bold", 22)
        c.drawCentredString(x + CARD_W / 2, y + CARD_H / 2 - 7.5, "?")
        c.setFont("Sans-Bold", 6.5)
        c.drawCentredString(x + CARD_W / 2, y + 5.5 * mm, f"UHRZEIT {n}")
    c.showPage()


def rules_pages(c):
    x0 = 18 * mm
    text(c, x0, PAGE_H - 20 * mm, "Memory Uhrzeit: Spielregeln", 17, "Sans-Bold")
    text(c, x0, PAGE_H - 26.5 * mm, "3. Klasse · Für die Lehrperson und zum Nachschauen", 9.5, "Sans", MUTED)
    y = PAGE_H - 40 * mm
    text(c, x0, y, "So liest du die Uhr", 12, "Sans-Bold")
    draw_clock(c, PAGE_W - 40 * mm, y - 22 * mm, 19 * mm, 3, 30, 8)
    text(c, PAGE_W - 53 * mm, y - 47 * mm, "halb vier = 3:30", 10, "Sans-Bold")
    y -= 7 * mm
    for ln, col in [("Der kurze blaue Zeiger zeigt die Stunden.", HOUR_C),
                    ("Der lange rote Zeiger zeigt die Minuten.", MIN_C),
                    ("Langer Zeiger auf der 12: volle Stunde, z. B. drei Uhr.", INK),
                    ("Langer Zeiger auf der 3: Viertel nach.", INK),
                    ("Langer Zeiger auf der 6: halb.", INK),
                    ("«halb vier» heisst: eine halbe Stunde VOR vier.", INK),
                    ("Langer Zeiger auf der 9: Viertel vor.", INK),
                    ("Von einer Zahl zur nächsten sind es 5 Minuten.", INK)]:
        assert x0 + pdfmetrics.stringWidth(ln, "Sans-Bold", 9.5) < PAGE_W - 62 * mm, ln
        text(c, x0, y, ln, 9.5, "Sans-Bold" if col != INK else "Sans", col)
        y -= 6 * mm
    y -= 8 * mm
    blocks = [
        ("So wird gespielt", [
            "1. Schneide die Karten aus. Mische sie. Lege sie verdeckt auf den Tisch.",
            "2. Wer dran ist, deckt 2 Karten auf.",
            "3. Ein Paar ist eine Uhr (violetter Rand) und die passende Uhrzeit in Worten (grüner Rand).",
            "4. Sage die Uhrzeit laut. Beispiel: «Viertel nach drei.»",
            "5. Stimmt das Paar, darfst du es behalten. Du bist noch einmal dran.",
            "6. Passt es nicht, drehst du beide Karten wieder um. Dann ist die nächste Person dran.",
            "7. Wer am Ende die meisten Paare hat, gewinnt.",
        ]),
        ("Reihenfolge", [
            "Stufe 1 (volle und halbe Stunden), dann Stufe 2 (Viertel), dann Stufe 3 (5-Minuten-Schritte).",
            "Erst zur nächsten Stufe wechseln, wenn das Kind die Paare sicher findet.",
            "Profi: 2 oder 3 Kartensätze zusammen mischen. Dauer: ca. 10 Minuten pro Runde.",
        ]),
        ("Gut zu wissen", [
            "Unten auf den Wort-Karten steht die Uhrzeit digital, am Morgen und am Nachmittag: 3:30 / 15:30.",
            "Manche sagen statt «fünf vor halb vier» auch «fünfundzwanzig nach drei». Beides ist richtig.",
        ]),
        ("Drucken", [
            "Beidseitig drucken, Wenden an der langen Kante, Grösse 100 % (nicht «an Seite anpassen»).",
            "In jeder Datei ist Seite 1 die Vorderseite und Seite 2 die Rückseite.",
            "Jede Stufe hat eine andere Rückseiten-Farbe: blau, grün, orange.",
        ]),
    ]
    for title, lines in blocks:
        text(c, x0, y, title, 12, "Sans-Bold")
        y -= 7 * mm
        for ln in lines:
            text(c, x0, y, ln, 9.5)
            y -= 5.8 * mm
        y -= 4 * mm
    assert y > 15 * mm
    c.showPage()

    text(c, x0, PAGE_H - 20 * mm, "Memory Uhrzeit: Lösung", 17, "Sans-Bold")
    text(c, x0, PAGE_H - 26.5 * mm, "Alle Paare der 3 Kartensätze", 9.5, "Sans", MUTED)
    y = PAGE_H - 40 * mm
    colw = (PAGE_W - 2 * x0) / 3
    for n, s in SETS.items():
        xx = x0 + (n - 1) * colw
        yy = y
        text(c, xx, yy, f"Stufe {n}", 12, "Sans-Bold", s["back"][0])
        text(c, xx, yy - 5 * mm, s["title"], 8.5, "Sans", MUTED)
        yy -= 13 * mm
        for h, m in sorted(s["times"], key=lambda t: (t[0] % 12, t[1])):
            draw_clock(c, xx + 6 * mm, yy + 1.2 * mm, 5.5 * mm, h, m, 0.1)
            text(c, xx + 14 * mm, yy + 1.5 * mm, words(h, m), 9, "Sans-Bold")
            text(c, xx + 14 * mm, yy - 2.3 * mm, digital(h, m), 7.5, "Sans", MUTED)
            yy -= 13.5 * mm
        assert yy > 12 * mm
    c.showPage()


def new_canvas(out, title):
    c = canvas.Canvas(str(out), pagesize=A4)
    c.setTitle(title)
    c.setViewerPreference("Duplex", "DuplexFlipLongEdge")
    c.setViewerPreference("PrintScaling", "None")
    return c


def main():
    for n, s in SETS.items():
        check(s["times"])
        out = OUT_DIR / f"memory-uhrzeit-{n}.pdf"
        c = new_canvas(out, f"Memory Uhrzeit {n}: {s['title']}")
        cards_page(c, n)
        backs_page(c, n)
        c.save()
        print(out)
    out = OUT_DIR / "memory-uhrzeit-spielregeln.pdf"
    c = new_canvas(out, "Memory Uhrzeit: Spielregeln und Lösung")
    rules_pages(c)
    c.save()
    print(out)


if __name__ == "__main__":
    main()
