"""Wissens-Zusammenfassung: alles, was bisher am Padel-Arena-Projekt entstanden ist.

Aufruf:  python3 padel_arena_pdf.py
Ausgabe: padel-arena-wissen.pdf
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "deutschkurs" / "vorlagen"))

from blatt import (FIG, INK, L, MUTED, PAGE_H, R, SOFT, W, HexColor, build_pdf, header, hline, mm,  # noqa: E402
                    pdfmetrics, split_lines, text)

OUT = Path(__file__).parent / "padel-arena-wissen.pdf"
ACCENT = HexColor("#1f6f78")
BOTTOM = 18 * mm

# ---------------------------------------------------------------------------
# Inhalt
# ---------------------------------------------------------------------------
UEBERBLICK = [
    "Zwei getrennte Projekte im selben Repository: die Turnier-App im Hauptordner (React Native/Expo) "
    "und seit Kurzem Padel Arena 3D (padel3d/), ein eigenständiges Browserspiel mit Vite + Three.js.",
    "Beide werden über denselben GitHub-Pages-Link veröffentlicht: die Turnier-App unter der Haupt-URL, "
    "das 3D-Spiel unter dem Unterpfad /game/.",
    "Tech-Stack Turnier-App: React Native (Expo SDK 57), Firebase (Auth + Firestore), Zustand.",
    "Tech-Stack 3D-Spiel: Vite, TypeScript, Three.js — läuft rein im Browser, kein Backend nötig.",
]

TURNIER_APP = [
    "Olympisches Turnierformat: Gruppenphase (Round-Robin) → automatisch generierte K.o.-Runde "
    "(Viertelfinale → Halbfinale → Finale), inklusive Spiel um Bronze.",
    "Online-Benutzername, 2v2-Teams, Turnierbeitritt per 6-stelligem Code, manuelle Satz-Ergebniseingabe "
    "(bis zu 3 Sätze), Live-Synchronisation über Firestore, globale Rangliste.",
    "Realistische 3D-Avatare über Ready Player Me (kostenloses Avatar-Studio): fotorealistischer, "
    "animierter Charakter statt Farbkreis mit Initialen, als Turntable im Profil, in den Top 3 der "
    "Rangliste und im App-Header.",
    "Training gegen Bots: 4 Schwierigkeitsstufen, echtes Tennis/Padel-Scoring (Spiele, Einstand/Vorteil, "
    "Tiebreak), Punktgewinn über ein Timing-Minispiel (Reanimated).",
    "Verknüpfte Profile: trägt ein Team-Mitglied im Turnier einen registrierten Benutzernamen ein, "
    "übernimmt das Team automatisch dessen echten 3D-Avatar — auch auf dem Sieger-Podium.",
    "Web-Version (react-dom, react-native-web): react-native-webview funktioniert im Browser nicht, "
    "darum eigene .web.tsx-Varianten (Avatar3D.web.tsx, AvatarCreatorScreen.web.tsx), die stattdessen "
    "<model-viewer> direkt im DOM bzw. per <iframe> einbinden.",
]

FIREBASE_SAGA = [
    "Deployment über GitHub Actions auf GitHub Pages eingerichtet, mit automatischer Subpath-Anpassung "
    "(GH_PAGES_BASE_URL) für die Projekt-Site.",
    "Firebase-Einrichtung war ein längerer Debugging-Weg: API zunächst nicht aktiviert, Datenbank "
    "existierte nicht, dann falsche Datenbank-Edition (Enterprise statt Standard) angelegt.",
    "Am Ende stand eine Hürde, die nur der Kontoinhaber selbst lösen kann: Firebase verlangte ein "
    "Billing-Konto, auch wenn nur die kostenlose Stufe genutzt wird. Bewusst keine Kreditkarten-Belastung "
    "ausgelöst, solange nicht sicher war, ob genug Geld auf dem Konto ist.",
    "Lösung: ein vollständiger Gastmodus ohne Firebase-Projekt. Turniere und Bot-Training laufen dann "
    "rein lokal auf dem Gerät (AsyncStorage/localStorage) — kein Konto, kein Internet, keine Zahlungsdaten "
    "nötig. Einschränkung: keine Synchronisation zwischen Geräten, kein Turnierbeitritt per Code, keine "
    "globale Rangliste (das sind naturgemäss Online-Funktionen).",
    "Technisch: localTournaments.ts spiegelt exakt dieselben Funktionen wie tournaments.ts, nur auf "
    "AsyncStorage-Basis; dataLayer.ts entscheidet pro Aufruf anhand der Turnier-/Nutzer-ID automatisch, "
    "welche der beiden Implementierungen greift — die Screens selbst merken davon nichts.",
]

PIVOT = [
    "Rückmeldung: die App war nicht das gewünschte Spiel. Gewünscht: menschenähnliche Figuren oder Tiere, "
    "die sichtbar gegeneinander Padel spielen, mit Charakterauswahl — der erste Charakter kostenlos, "
    "weitere entweder mit echtem Geld oder mit im Spiel verdienten Münzen freischaltbar.",
    "Eine echte Spiel-Engine (Unity/Unreal) war in dieser Entwicklungsumgebung nicht sinnvoll umsetzbar "
    "(kein grafischer Editor, kein visuelles Testen möglich). Ein browserbasiertes Spiel mit Three.js "
    "dagegen lässt sich hier tatsächlich bauen und automatisiert testen (Playwright mit echtem WebGL).",
    "Entscheidung: neues, eigenständiges Projekt (padel3d/) statt Umbau der bestehenden App. "
    "Echtgeld-Zahlungen bewusst zurückgestellt — erst einmal nur münzbasierte Freischaltung, um nicht "
    "denselben Aufwand wie bei der Firebase-Einrichtung zu wiederholen, bevor das Spiel grundsätzlich steht.",
]

GAME = [
    "4 spielbare Charaktere, alle als fertig animierte glTF-Modelle aus dem offiziellen three.js-Beispiel-"
    "archiv (CC0/frei nutzbar): Ferdinand das Pferd (kostenlos, Starter-Charakter), Polly der Papagei "
    "(50 Münzen), RoboSmash der Roboter (100 Münzen), Captain Serve der Soldat (150 Münzen).",
    "3D-Halle: Padel-Court mit Linienmarkierungen, Netz, Glaswänden (durchsichtiges Material) und "
    "Beleuchtung; Spieler und Bot-Gegner stehen sichtbar auf gegenüberliegenden Seiten des Netzes.",
    "Automatische Grössen-Anpassung: jedes Modell wird beim Laden gemessen (Bounding Box) und auf eine "
    "Ziel-Körpergrösse skaliert und am Boden ausgerichtet — nötig, weil die freien Modelle in ganz "
    "unterschiedlichen Einheiten (cm/m) gebaut sind.",
    "Timing-Minispiel entscheidet jeden Punkt: im richtigen Moment tippen oder Leertaste drücken, während "
    "ein Marker über eine Leiste läuft (Sweet-Spot/Good-Spot-Zonen).",
    "Echtes Tennis/Padel-Scoring: Spiele, Einstand/Vorteil, Tiebreak, Best-of-3-Sätze — dieselbe Logik wie "
    "im Bot-Training der Hauptapp, in eigenem Modul (padelEngine.ts) neu geschrieben.",
    "Münzen werden durchs Spielen verdient (pro gewonnenem Punkt + Bonus bei Sieg) und lokal im Browser "
    "gespeichert (localStorage) — kein Konto nötig, funktioniert genauso offline wie der Gastmodus der "
    "Hauptapp.",
    "Echtgeld-Käufe bewusst noch nicht eingebaut: würden einen Zahlungsanbieter (z. B. Stripe) mit eigenem "
    "Konto und ggf. Geschäftsverifizierung erfordern — als nächster, separater Schritt vorgesehen.",
]

DEPLOYMENT = [
    "Turnier-App:  https://latif-torres.github.io/Gian-Luca-Torres/",
    "Padel Arena 3D (Spiel):  https://latif-torres.github.io/Gian-Luca-Torres/game/",
    "Beide werden von derselben GitHub-Actions-Pipeline (.github/workflows/deploy-web.yml) gebaut: zuerst "
    "der Expo-Web-Export, danach der Vite-Build von padel3d/, dessen Ergebnis unter dist/game/ in den "
    "gemeinsamen Pages-Ordner kopiert wird — ein Deployment, zwei Apps auf einem Link.",
    "Auslöser: jeder Push auf den Branch claude/padel-app-tournament-xiewej.",
]

OFFEN = [
    "Echtgeld-Zahlungen für Charaktere im 3D-Spiel (Stripe oder ähnlich) — bewusst zurückgestellt, ist der "
    "nächste grosse Schritt, wenn das Spiel grundsätzlich steht.",
    "Echtzeit-Online-Matchmaking gegen fremde Spieler:innen in der Turnier-App (aktuell werden Turniere/"
    "Teams manuell angelegt, aber vollständig online synchronisiert).",
    "Eigene Ready-Player-Me-Subdomain für den Produktivbetrieb (aktuell die öffentliche Test-Subdomain "
    "demo.readyplayer.me).",
]


# ---------------------------------------------------------------------------
# Layout mit automatischem Seitenumbruch (gleiches Muster wie wissen_pdf.py)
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
        header(self.c, "Padel Arena — Wissens-Zusammenfassung",
               "Turnier-App + Padel Arena 3D · Stand 12.12.2026"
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


def page(c, sol=False):
    f = Flow(c)
    f.box("Worum es geht", [
        "Diese Zusammenfassung hält mein Wissen über das Padel-Arena-Projekt fest: die ursprüngliche "
        "Turnier-App, die Firebase-Einrichtung und ihre Hürden, den Pivot zu einem sichtbaren 3D-Spiel mit "
        "wählbaren Charakteren, und den aktuellen Stand beider Teile.",
    ])
    f.heading("1. Überblick")
    f.bullets(UEBERBLICK)
    f.heading("2. Die Turnier-App (Hauptordner)")
    f.bullets(TURNIER_APP)
    f.heading("3. Firebase-Einrichtung und Gastmodus")
    f.bullets(FIREBASE_SAGA)
    f.heading("4. Der Pivot: Padel Arena 3D")
    f.bullets(PIVOT)
    f.heading("5. Das 3D-Spiel im Detail")
    f.bullets(GAME)
    f.heading("6. Deployment")
    f.bullets(DEPLOYMENT)
    f.heading("7. Offene Punkte")
    f.bullets(OFFEN)
    f.footer()
    c.showPage()


if __name__ == "__main__":
    build_pdf(OUT, "Padel Arena — Wissens-Zusammenfassung", [page], False)
