import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
                                KeepTogether, PageBreak)

F = "/usr/share/fonts/truetype/dejavu/"
pdfmetrics.registerFont(TTFont("Sans", F + "DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("Sans-Bold", F + "DejaVuSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("Sans-Oblique", F + "DejaVuSans.ttf"))
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily("Sans", normal="Sans", bold="Sans-Bold", italic="Sans-Oblique", boldItalic="Sans-Bold")

GREEN = colors.HexColor("#1f5f4a")
GOLD = colors.HexColor("#b08a2e")
LIGHT = colors.HexColor("#eef5f1")
GREY = colors.HexColor("#555555")

body = ParagraphStyle("body", fontName="Sans", fontSize=9.5, leading=13.5, spaceAfter=4)
small = ParagraphStyle("small", parent=body, fontSize=8.5, leading=11.5, textColor=GREY)
h1 = ParagraphStyle("h1", fontName="Sans-Bold", fontSize=20, leading=25, textColor=GREEN, spaceAfter=4)
h2 = ParagraphStyle("h2", fontName="Sans-Bold", fontSize=13.5, leading=18, textColor=GREEN,
                    spaceBefore=12, spaceAfter=6)
h3 = ParagraphStyle("h3", fontName="Sans-Bold", fontSize=10.5, leading=14, textColor=colors.black,
                    spaceBefore=4, spaceAfter=3)
bullet = ParagraphStyle("bullet", parent=body, leftIndent=12, bulletIndent=2, spaceAfter=2)
quote = ParagraphStyle("quote", parent=body, leftIndent=8, textColor=colors.HexColor("#222222"))
cell = ParagraphStyle("cell", parent=body, fontSize=8.5, leading=11, spaceAfter=0)
cellb = ParagraphStyle("cellb", parent=cell, fontName="Sans-Bold", textColor=colors.white)


def P(t, s=body):
    return Paragraph(t, s)


def bullets(items):
    return [Paragraph(i, bullet, bulletText="•") for i in items]


def table(rows, widths, header=True):
    data = [[Paragraph(c, cellb if (header and r == 0) else cell) for c in row] for r, row in enumerate(rows)]
    t = Table(data, colWidths=widths, repeatRows=1 if header else 0)
    st = [("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#c9d8d0")),
          ("VALIGN", (0, 0), (-1, -1), "TOP"),
          ("TOPPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 3)]
    if header:
        st += [("BACKGROUND", (0, 0), (-1, 0), GREEN)]
        st += [("BACKGROUND", (0, r), (-1, r), LIGHT) for r in range(2, len(rows), 2)]
    t.setStyle(TableStyle(st))
    return t


def box(flow):
    t = Table([[flow]], colWidths=[170 * mm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), LIGHT),
                           ("LINEBEFORE", (0, 0), (0, -1), 3, GOLD),
                           ("LEFTPADDING", (0, 0), (-1, -1), 8), ("TOPPADDING", (0, 0), (-1, -1), 6),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 6)]))
    return t


SAW = "(s.a.w.)"
REELS = [
    ("1 · Hadith + Sport: «Stark sein»", "Trainiere deinen Körper … (Training)",
     "Warum trainierst du eigentlich?",
     f"Der Prophet {SAW} sagte: «Der starke Gläubige ist besser und Allah lieber als der schwache Gläubige, und in beiden ist Gutes.» Stärke heisst Körper, Wille und Iman. Dein Training ist mehr als Sport. Es ist eine Absicht. Mach heute dein Training mit Niyyah.",
     "Sahih Muslim 2664"),
    ("2 · Motivation: «Kleine Schritte»", "Jeder noch so kleine Schritt (Treppenlauf)",
     "Du musst nicht perfekt sein.",
     f"Der Prophet {SAW} sagte: «Die Taten, die Allah am meisten liebt, sind die regelmässigen, auch wenn sie klein sind.» Nicht 100 Liegestütze an einem Tag. Lieber 10, jeden Tag. Beim Beten, beim Lernen, beim Training. Dranbleiben schlägt Übertreiben.",
     "Sahih al-Bukhari 6464"),
    ("3 · Weisheit: «Disziplin»", "Disziplin schlägt Talent / Was gibt's besseres nach Fajr",
     "Motivation kommt und geht.",
     "Motivation bringt dich zum Anfangen. Disziplin bringt dich ans Ziel. An Tagen ohne Lust zeigt sich, wer du wirklich bist. Tipp: Leg deine Sportsachen heute Abend bereit. Morgen musst du nicht mehr nachdenken, nur noch anziehen.",
     "keine (allgemeine Weisheit)"),
    ("4 · Quran: «Schwere Zeiten»", "Gott ist am grössten (Meer)",
     "Für alle, die gerade kämpfen.",
     "Allah sagt: «Wahrlich, mit der Erschwernis kommt Erleichterung. Wahrlich, mit der Erschwernis kommt Erleichterung.» Zweimal. Damit du es nicht vergisst. Was du gerade trägst, bleibt nicht für immer. Halte durch.",
     "Quran 94:5–6"),
    ("5 · Hadith + Gesundheit: «Zwei Geschenke»", "Alhamdulillah … (Wandern Schweiz)",
     "Zwei Dinge, die fast alle verschwenden.",
     f"Der Prophet {SAW} sagte: «Zwei Gaben, bei denen viele Menschen betrogen werden: Gesundheit und freie Zeit.» Du hast heute beides. Nimm dir 20 Minuten nur für Bewegung. Ohne Handy. Dein Körper ist eine Amana, etwas, das dir anvertraut wurde.",
     "Sahih al-Bukhari 6412"),
    ("6 · Hadith + Selbstbeherrschung: «Echte Stärke»", "Alles geschieht aus gutem Grund (Dips)",
     "Wer ist wirklich stark?",
     f"Der Prophet {SAW} sagte: «Der Starke ist nicht der, der andere im Ringen besiegt. Der Starke ist der, der sich beherrscht, wenn er wütend ist.» Tipp: Wenn die Wut kommt, atme 4 Sekunden ein und 6 Sekunden aus. Dann erst reden.",
     "Sahih al-Bukhari 6114, Sahih Muslim 2609"),
    ("7 · Quran + Motivation: «Fang bei dir an»", "Suche dir deine Morgen-Routine …",
     "Neue Woche. Neues Ich?",
     "Allah sagt: «Allah verändert nicht die Lage eines Volkes, bis sie verändern, was in ihnen selbst ist.» Veränderung beginnt nicht am Montag. Sie beginnt bei dir. Such dir eine einzige Gewohnheit für diese Woche aus. Nur eine. Und zieh sie durch.",
     "Quran 13:11"),
]


def footer(c, d):
    c.saveState()
    c.setFont("Sans", 7.5)
    c.setFillColor(GREY)
    c.drawString(20 * mm, 10 * mm, "Instagram-Content-Plan @torres_latif")
    c.drawRightString(190 * mm, 10 * mm, f"Seite {d.page}")
    c.restoreState()


s = []
s += [P("Instagram-Content-Plan", h1),
      P("@torres_latif · Hadithe, Weisheiten, Sport und Motivation", ParagraphStyle("sub", parent=body, fontSize=11, textColor=GOLD)),
      P("Zusammenfassung unserer Gespräche · Analyse-Stand: 20. Oktober 2026", small), Spacer(1, 6)]

s += [P("Auf einen Blick", h2)]
s += [box([P("<b>Ziel:</b> Deine eigenen Sport- und Motivationsvideos wiederverwenden und daraus neue Reels machen: "
             "gesprochener Text (Hadith, Quran, Weisheit oder Tipp), Texteinblendungen und ein leiser, gesummter Nasheed im Hintergrund.", body),
           P("<b>Wichtigste Erkenntnis:</b> Kurze Reels (bis etwa 17 Sekunden) laufen bei dir deutlich besser als lange. "
             "Neue Reels deshalb 15 bis 20 Sekunden lang machen und regelmässig posten.", body),
           P("<b>Was noch fehlt:</b> Die Videodateien selbst. Ich komme von meiner Umgebung aus nicht an sie heran (siehe Kapitel 6).", body)])]

s += [P("1 · Verbundene Konten", h2)]
s += [table([["Dienst", "Stand", "Wofür"],
             ["Metricool", "verbunden, Marke mit Instagram <b>@torres_latif</b> und TikTok <b>@torres_latif</b>",
              "Statistiken, beste Posting-Zeiten, Beiträge und Reels planen"],
             ["Apify", "verbunden", "Öffentliches Profil lesen (Beiträge, Aufrufe, Texte), Videos in Apify speichern"],
             ["ElevenLabs", "noch nicht eingerichtet", "Deine Stimme nachmachen (Voice Cloning) für die Sprechtexte"]],
            [28 * mm, 70 * mm, 72 * mm])]
s += [Spacer(1, 4)] + bullets([
    "Metricool hatte deine Beiträge am 20. Oktober noch nicht geladen. Die Analyse unten stammt deshalb von Apify.",
    "Ein zweites Instagram-Konto braucht in Metricool eine <b>neue Marke</b>. Wie viele Marken möglich sind, hängt vom Metricool-Abo ab.",
    "Für Statistiken und automatisches Posten braucht Instagram ein <b>Business- oder Creator-Konto</b>.",
    "Direktnachrichten kann Metricool nicht lesen."])

s += [P("2 · Analyse deiner Reels", h2),
      P("36 Beiträge von Mai bis Juli 2026, davon 35 Reels. Die Likes sind bei dir ausgeblendet, deshalb zählen hier Aufrufe und Kommentare.", body)]
s += [table([["Reel", "Länge", "Aufrufe"],
             ["Kennt ihr solche Situationen?", "17 s", "<b>1051</b>"],
             ["Disziplin schlägt Talent", "15 s", "690"],
             ["Der Himmel ist nicht die Grenze sondern die nächste Etage", "61 s", "683"],
             ["3 Dinge die dein Leben verändern", "7 s", "611"],
             ["Wer wohnt auch schon in seinem Office?", "7 s", "477"],
             ["die meisten anderen Reels", "7–121 s", "200–250"]],
            [110 * mm, 25 * mm, 35 * mm])]
s += [Spacer(1, 4), P("Was auffällt", h3)] + bullets([
    "<b>Kurz gewinnt:</b> Vier der fünf besten Reels sind 17 Sekunden oder kürzer. Reels mit 50 bis 120 Sekunden bleiben fast alle bei etwa 200 Aufrufen.",
    "<b>Fragen zum Mitreden funktionieren:</b> «Kennt ihr solche Situationen?» hat die meisten Aufrufe und Kommentare.",
    "<b>Regelmässigkeit:</b> Das letzte Reel war am 24. Juli 2026. Regelmässiges Posten bringt wahrscheinlich mehr als jedes einzelne Reel.",
    "<b>Nasheed kennen deine Follower schon:</b> «Ya Quluban» und «Zayed Al Wafa» hast du bereits verwendet."])

s += [P("3 · Content-Strategie", h2), P("Abwechslung", h3)]
s += bullets(["Hadithe mit Tipp für den Alltag", "Quran-Verse mit kurzer Erklärung",
              "Allgemeine Weisheiten (Disziplin, Dankbarkeit, Geduld)", "Sport-Tipps und Motivation"])
s += [P("Aufbau eines Reels (15–20 Sekunden)", h3)]
s += [table([["Teil", "Inhalt"],
             ["1 · Einstieg", "Frage oder Satz auf dem Bildschirm, z. B. «Fühlst du dich gestresst?»"],
             ["2 · Kern", "Hadith, Vers oder Weisheit, gesprochen und eingeblendet, mit Quelle"],
             ["3 · Tipp", "Ein konkreter Schritt für heute"],
             ["4 · Schluss", "«Speichere das für später»"]],
            [35 * mm, 135 * mm])]
s += [Spacer(1, 4), P("Gestaltung", h3)] + bullets([
    "Hochformat 1080 × 1920, Hintergrund leicht abgedunkelt, grosse Schrift in der Mitte, Tipp in Gold, Quelle klein unten.",
    "Videos: deine eigenen Sport-, Lauf- und Morgenvideos. Wo es besser passt, ruhige Stock-Videos (Natur, Meer, Moschee, Kalligrafie).",
    "Viele islamische Kanäle zeigen bewusst keine Gesichter. Natur, Hände oder Training von hinten passen gut.",
    "Nasheed leise unter der Stimme (etwa 15–20 % Lautstärke), nur gesummt, ohne Instrumente."])

s += [PageBreak(), P("4 · Woche 1: 7 Reels", h2),
      P("Die Texte sind etwa 25 Sekunden lang gesprochen. Nach der Analyse lieber auf 15–20 Sekunden kürzen, z. B. den Tipp-Satz weglassen oder nur einblenden.", small)]
for title, video, hook, text, src in REELS:
    s.append(KeepTogether([
        P(title, h3),
        table([["Dein Video", video], ["Text auf dem Video", hook], ["Sprechtext", text], ["Quelle", src]],
              [35 * mm, 135 * mm], header=False),
        Spacer(1, 6)]))

s += [box([P("<b>Hadithe vor dem Posten prüfen.</b> Alle verwendeten Hadithe gelten als sahih. "
             "Prüfe trotzdem jede Nummer und Formulierung auf sunnah.com oder frag jemanden, der sich auskennt.", body)])]

s += [P("5 · Stimme und Nasheed", h2), P("Stimme", h3)] + bullets([
    "<b>Am echtesten:</b> Du sprichst die Texte selbst ein.",
    "<b>ElevenLabs (Voice Cloning):</b> Konto auf elevenlabs.io (wahrscheinlich bezahltes Abo nötig), 1–3 Minuten saubere Sprachaufnahme hochladen. Danach liest «deine» Stimme jeden Text vor.",
    "Zusammenarbeit: Ich schreibe die Texte, du erzeugst die MP3 in ElevenLabs und gibst sie mir. Oder du hinterlegst einen ElevenLabs-Schlüssel in den Umgebungseinstellungen, dann erzeuge ich sie selbst.",
    "Arabische Wörter (z. B. «Sallallahu alaihi wa sallam») spricht eine Computerstimme oft falsch aus. Jede Datei vor dem Posten anhören.",
    "Den ElevenLabs-Zugang niemandem weitergeben und Schlüssel nie in einen Chat schreiben."])
s += [P("Nasheed", h3)] + bullets([
    "<b>Einfachster Weg:</b> Beim Posten in der Instagram-App einen Nasheed aus der Musik-Bibliothek wählen. Keine Probleme mit Urheberrechten.",
    "<b>Oder:</b> Eine lizenzfreie, nur gesummte Nasheed-Datei. Ich mische sie dann leise unter die Stimme."])

s += [PageBreak(), P("6 · Wie die Videos zu mir kommen", h2),
      P("Meine Arbeitsumgebung blockiert instagram.com, cdninstagram.com, api.apify.com, Google Drive, Dropbox, Pexels und Pixabay. "
        "Apify kann deine Reels speichern (Test mit einem Reel hat geklappt), aber ich kann die Datei von dort nicht holen. GitHub funktioniert.", body)]
s += [table([["Weg", "So geht es", "Aufwand"],
             ["Im Chat hochladen", "Reel in der Instagram-App: ··· → Herunterladen. Dann die Datei in den Chat ziehen.", "sofort"],
             ["GitHub", "github.com/LATIF-TORRES/Gian-Luca-Torres im Browser öffnen → Add file → Upload files → Ordner reels/videos/. Höchstens 25 MB pro Datei.", "sofort"],
             ["Seite freigeben", "Auf claude.ai/code im Browser: Umgebung → Edit → Network access → Allowed domains → api.apify.com. Danach neue Sitzung, dann lade ich alles über Apify (ca. 0.30–0.60 $ für 7 Reels).", "einmalig einrichten"]],
            [32 * mm, 108 * mm, 30 * mm])]
s += [Spacer(1, 3), P("Anleitung zur Freigabe: code.claude.com/docs/en/cloud-environments#network-access", small)]

s += [P("7 · Nächste Schritte", h2)] + bullets([
    "☐ Die 7 passenden Reels speichern und mir geben (Chat oder GitHub). Für den Anfang reichen 2–3.",
    "☐ Entscheiden: eigene Stimme aufnehmen oder ElevenLabs einrichten.",
    "☐ Nasheed wählen: Instagram-Bibliothek oder eigene Datei.",
    "☐ Hadithe auf sunnah.com prüfen.",
    "☐ Ich schneide ein Probe-Reel. Danach den Stil anpassen und alle 7 fertig machen.",
    "☐ Reels über Metricool planen, z. B. eines pro Tag zur besten Posting-Zeit."])
s += [Spacer(1, 6), P("Kosten bisher: Apify etwa 0.15 $ (Profilanalyse und ein Testvideo).", small)]

doc = SimpleDocTemplate(sys.argv[1], pagesize=A4, leftMargin=20 * mm, rightMargin=20 * mm,
                        topMargin=18 * mm, bottomMargin=18 * mm,
                        title="Instagram-Content-Plan @torres_latif", author="Gian-Luca Torres")
doc.build(s, onFirstPage=footer, onLaterPages=footer)
