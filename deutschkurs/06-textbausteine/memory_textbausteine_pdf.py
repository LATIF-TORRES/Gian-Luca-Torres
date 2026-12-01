"""Memory «Textbausteine»: Satzkarte und passende Textbaustein-Karte bilden ein Paar.

    Der Hund holt den Ball.   ↔   den Ball holen

Aufruf:  python3 memory_textbausteine_pdf.py
Ausgabe:
  memory-textbausteine-1.pdf          Kartensatz 1 (Kuh, Hund, Katze): Seite 1 Karten, Seite 2 Rückseiten
  memory-textbausteine-2.pdf          Kartensatz 2 (Pferd, Vogel, Hase, Fisch): Seite 1 Karten, Seite 2 Rückseiten
  memory-textbausteine-spielregeln.pdf  Spielregeln, kann-Trick und Lösung (2 Seiten)

Drucken: beidseitig, Wenden an der langen Kante, Grösse 100 %.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "vorlagen"))

from blatt import INK, MUTED, PAGE_H, PAGE_W, HexColor, mm, pdfmetrics, split_lines, text, white  # noqa: E402
from reportlab.lib.pagesizes import A4  # noqa: E402
from reportlab.pdfgen import canvas  # noqa: E402

OUT_DIR = Path(__file__).parent
NOUN_C, VERB_C = HexColor("#2b6cb0"), HexColor("#2e8b57")
SENT_C = HexColor("#6b46c1")
CUT = HexColor("#9aa5ba")

SETS = {
    1: dict(title="Kuh, Hund und Katze", back=(HexColor("#283a8f"), HexColor("#3449ad")), pairs=[
        ("Der Hund holt den Ball.", "den Ball holen"),
        ("Die Kuh frisst Gras.", "Gras fressen"),
        ("Die Kuh gibt Milch.", "Milch geben"),
        ("Die Kuh vertreibt Fliegen.", "Fliegen vertreiben"),
        ("Die Katze trinkt Milch.", "Milch trinken"),
        ("Die Katze fängt eine Maus.", "eine Maus fangen"),
        ("Der Hund wedelt mit dem Schwanz.", "mit dem Schwanz wedeln"),
        ("Der Hund frisst einen Knochen.", "einen Knochen fressen"),
        ("Die Katze klettert auf den Baum.", "auf den Baum klettern"),
        ("Die Katze liegt in der Sonne.", "in der Sonne liegen"),
        ("Der Hund schläft im Korb.", "im Korb schlafen"),
        ("Die Kuh trägt eine Glocke.", "eine Glocke tragen"),
    ]),
    2: dict(title="Pferd, Vogel, Hase und Fisch", back=(HexColor("#9c4a12"), HexColor("#bd5d1a")), pairs=[
        ("Das Pferd springt über den Zaun.", "über den Zaun springen"),
        ("Das Pferd frisst Heu.", "Heu fressen"),
        ("Das Pferd galoppiert über die Wiese.", "über die Wiese galoppieren"),
        ("Der Vogel baut ein Nest.", "ein Nest bauen"),
        ("Der Vogel singt ein Lied.", "ein Lied singen"),
        ("Der Vogel fliegt in den Süden.", "in den Süden fliegen"),
        ("Der Vogel sitzt auf dem Ast.", "auf dem Ast sitzen"),
        ("Der Hase knabbert eine Karotte.", "eine Karotte knabbern"),
        ("Der Hase hoppelt über das Feld.", "über das Feld hoppeln"),
        ("Der Hase gräbt ein Loch.", "ein Loch graben"),
        ("Der Fisch schwimmt im Teich.", "im Teich schwimmen"),
        ("Der Fisch springt aus dem Wasser.", "aus dem Wasser springen"),
    ]),
}

SUBJECTS = ["Der Hund", "Die Kuh", "Die Katze", "Das Pferd", "Der Vogel", "Der Hase", "Der Fisch"]


def subject_of(sentence):
    return next(s for s in SUBJECTS if sentence.startswith(s + " "))


def check(pairs):
    """Jeder Textbaustein stammt aus seinem Satz (kann-Trick) und endet mit dem Verb in der Grundform."""
    for sent, tb in pairs:
        words = sent.rstrip(".").split()
        assert tb.split()[-1].endswith("n"), tb
        for w_ in tb.split()[:-1]:
            assert w_ in words, (w_, sent)
    assert len({tb for _, tb in pairs}) == len(pairs)
    assert len(pairs) == 12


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


def label(c, cx, y, s, col):
    c.setFont("Sans-Bold", 7)
    lw = pdfmetrics.stringWidth(s, "Sans-Bold", 7) + 5 * mm
    c.setFillColor(HexColor("#f1f4f8"))
    c.roundRect(cx - lw / 2, y, lw, 5 * mm, 2.5 * mm, stroke=0, fill=1)
    c.setFillColor(col)
    c.drawCentredString(cx, y + 1.6 * mm, s)


def centred_lines(c, cx, cy, lines, size, font, col, lead=None):
    lead = lead or size * 1.3
    y0 = cy + (len(lines) - 1) * lead / 2 - size * 0.35
    for k, ln in enumerate(lines):
        c.setFillColor(col)
        c.setFont(font, size)
        c.drawCentredString(cx, y0 - k * lead, ln)


def sentence_card(c, i, sent):
    x, y = card_origin(i)
    frame(c, x, y, SENT_C, False)
    cx = x + CARD_W / 2
    label(c, cx, y + CARD_H - 11.5 * mm, "SATZ", SENT_C)
    size = 11.5
    lines = split_lines(sent, CARD_W - 10 * mm, size, "Sans-Bold")
    while len(lines) > 3:
        size -= 0.5
        lines = split_lines(sent, CARD_W - 10 * mm, size, "Sans-Bold")
    centred_lines(c, cx, y + CARD_H / 2 - 2 * mm, lines, size, "Sans-Bold", INK)
    c.setFillColor(MUTED)
    c.setFont("Sans", 7)
    c.drawCentredString(cx, y + 6.3 * mm, f"{subject_of(sent)} kann …")


def baustein_card(c, i, tb):
    x, y = card_origin(i)
    frame(c, x, y, VERB_C, True)
    cx = x + CARD_W / 2
    label(c, cx, y + CARD_H - 11.5 * mm, "TEXTBAUSTEIN", VERB_C)
    obj, verb = tb.rsplit(" ", 1)
    size = 12.5
    obj_lines = split_lines(obj, CARD_W - 10 * mm, size, "Sans-Bold")
    while len(obj_lines) > 2:
        size -= 0.5
        obj_lines = split_lines(obj, CARD_W - 10 * mm, size, "Sans-Bold")
    lead = size * 1.3
    lines = [(ln, NOUN_C) for ln in obj_lines] + [(verb, VERB_C)]
    y0 = y + CARD_H / 2 - 2 * mm + (len(lines) - 1) * lead / 2 - size * 0.35
    for k, (ln, col) in enumerate(lines):
        c.setFillColor(col)
        c.setFont("Sans-Bold", size)
        c.drawCentredString(cx, y0 - k * lead, ln)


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
    text(c, GRID_X, PAGE_H - 17 * mm, f"Memory Textbausteine {n}: {s['title']}", 17, "Sans-Bold")
    text(c, GRID_X, PAGE_H - 23.5 * mm, "12 Paare: Satz + Textbaustein · entlang der gestrichelten Linien ausschneiden",
         9.5, "Sans", MUTED)
    pairs = s["pairs"]
    # Sätze und Textbausteine gemischt verteilen, damit Paare nicht nebeneinander liegen.
    order = [("s", k) for k in range(12)] + [("t", (k * 5 + 3) % 12) for k in range(12)]
    assert sorted(k for t, k in order if t == "t") == list(range(12))
    for i, (kind, k) in enumerate(order):
        if kind == "s":
            sentence_card(c, i, pairs[k][0])
        else:
            baustein_card(c, i, pairs[k][1])
    cut_grid(c)
    c.showPage()


def backs_page(c, n):
    """Rückseiten: Fläche mit Rand über das ganze Raster, damit kleiner Versatz beim Duplexdruck nicht stört."""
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
        c.drawCentredString(x + CARD_W / 2, y + 5.5 * mm, f"TEXTBAUSTEINE {n}")
    c.showPage()


def rules_pages(c):
    x0 = 18 * mm
    text(c, x0, PAGE_H - 20 * mm, "Memory Textbausteine: Spielregeln", 17, "Sans-Bold")
    text(c, x0, PAGE_H - 26.5 * mm, "Für die Lehrperson und zum Nachschauen nach dem Spiel", 9.5, "Sans", MUTED)
    y = PAGE_H - 42 * mm
    blocks = [
        ("So wird gespielt", [
            "1. Schneide die Karten aus. Mische sie. Lege sie verdeckt auf den Tisch.",
            "2. Wer dran ist, deckt 2 Karten auf.",
            "3. Ein Paar ist eine Satzkarte (violett) und die passende Textbaustein-Karte (grün).",
            "4. Sage laut den kann-Satz. Beispiel: «Der Hund kann den Ball holen.»",
            "5. Stimmt das Paar, darfst du es behalten. Du bist noch einmal dran.",
            "6. Passt es nicht, drehst du beide Karten wieder um. Dann ist die nächste Person dran.",
            "7. Wer am Ende die meisten Paare hat, gewinnt.",
        ]),
        ("Der kann-Trick", [
            "Satz:  Der Hund holt den Ball.",
            "Mit «kann»:  Der Hund kann den Ball holen.",
            "Alles nach «kann» ist der Textbaustein:  den Ball holen.",
            "Auf der Textbaustein-Karte ist das Verb in der Grundform grün. Die Wörter davor sind blau.",
        ]),
        ("Varianten", [
            "Dauer: ca. 10 Minuten pro Runde mit 12 Paaren, ca. 6 Minuten mit 6 Paaren.",
            "Leicht: Nur mit 6 Paaren spielen.",
            "Schwer: Wer ein Paar findet, sagt dazu einen ausgemalten Satz.",
            "     Beispiel: «Am Morgen holt der kleine Hund im Garten den roten Ball.»",
            "Profi: Kartensatz 1 und Kartensatz 2 zusammen mischen (24 Paare).",
        ]),
        ("Drucken", [
            "Beidseitig drucken, Wenden an der langen Kante, Grösse 100 % (nicht «an Seite anpassen»).",
            "In memory-textbausteine-1.pdf und -2.pdf ist Seite 1 die Vorderseite und Seite 2 die Rückseite.",
            "Kartensatz 1 hat blaue Rückseiten, Kartensatz 2 orange. So mischen sie sich nicht aus Versehen.",
        ]),
    ]
    for title, lines in blocks:
        text(c, x0, y, title, 12, "Sans-Bold")
        y -= 7 * mm
        for ln in lines:
            text(c, x0, y, ln, 10)
            y -= 6 * mm
        y -= 5 * mm
    c.showPage()

    text(c, x0, PAGE_H - 20 * mm, "Memory Textbausteine: Lösung", 17, "Sans-Bold")
    text(c, x0, PAGE_H - 26.5 * mm, "Alle Paare beider Kartensätze", 9.5, "Sans", MUTED)
    y = PAGE_H - 40 * mm
    for n, s in SETS.items():
        text(c, x0, y, f"Kartensatz {n}: {s['title']}", 12, "Sans-Bold", s["back"][0])
        y -= 8 * mm
        for sent, tb in s["pairs"]:
            text(c, x0, y, sent, 10)
            text(c, x0 + 78 * mm, y, "→", 10, "Sans", MUTED)
            obj, verb = tb.rsplit(" ", 1)
            text(c, x0 + 86 * mm, y, obj, 10, "Sans-Bold", NOUN_C)
            text(c, x0 + 86 * mm + pdfmetrics.stringWidth(obj + " ", "Sans-Bold", 10), y, verb, 10, "Sans-Bold",
                 VERB_C)
            y -= 6.3 * mm
        y -= 6 * mm
    assert y > 15 * mm
    c.showPage()


def new_canvas(out, title):
    c = canvas.Canvas(str(out), pagesize=A4)
    c.setTitle(title)
    c.setViewerPreference("Duplex", "DuplexFlipLongEdge")
    c.setViewerPreference("PrintScaling", "None")
    return c


def main():
    for n, s in SETS.items():
        check(s["pairs"])
        out = OUT_DIR / f"memory-textbausteine-{n}.pdf"
        c = new_canvas(out, f"Memory Textbausteine {n}: {s['title']}")
        cards_page(c, n)
        backs_page(c, n)
        c.save()
        print(out)
    out = OUT_DIR / "memory-textbausteine-spielregeln.pdf"
    c = new_canvas(out, "Memory Textbausteine: Spielregeln und Lösung")
    rules_pages(c)
    c.save()
    print(out)


if __name__ == "__main__":
    main()
