/* Claude über das Abo: A&T fragt Claude über das KI-Gehirn auf diesem PC (Claude Code mit dem Claude-Abo).
   Kein API-Schlüssel, keine Extra-Kosten. Geht nur auf dem PC, auf dem das KI-Gehirn läuft.
   Nachrichten werden im selben Format wie bei der lokalen KI gespeichert (content als Text, tool_calls, role "tool"). */

var ABO_URL = "http://localhost:8765";
var ABO_ZEITGRENZE = 10 * 60000; // längste Wartezeit auf eine Antwort

var ABO_PROTOKOLL = "\n\n## So benutzt du die Werkzeuge der App\n" +
  "Du kannst die Werkzeuge unten aufrufen. Schreib dafür GANZ AM ENDE deiner Antwort pro Aufruf eine eigene Zeile, genau so:\n" +
  "<werkzeug>{\"name\":\"WERKZEUGNAME\",\"input\":{ ... }}</werkzeug>\n" +
  "Danach schreibst du nichts mehr. Die App führt die Werkzeuge aus und schickt dir die Ergebnisse; dann antwortest du weiter. " +
  "Ohne <werkzeug>-Zeile ist deine Antwort fertig. Behaupte nie, etwas gespeichert, angelegt oder gekauft zu haben, bevor das Ergebnis da ist. " +
  "Nutze nur Werkzeuge aus dieser Liste. Für Informationen aus dem Internet hast du zusätzlich die Websuche.\n";

async function aboPruefen() {
  var st = new AbortController(), uhr = setTimeout(function () { st.abort(); }, 2500);
  try {
    var r = await fetch(ABO_URL + "/abo/ping", { signal: st.signal });
    return { ok: !!(await r.json()).ok };
  } catch (e) {
    return { ok: false };
  } finally { clearTimeout(uhr); }
}

function aboWerkzeugText() {
  return eigeneWerkzeuge().map(function (w) {
    return "- " + w.name + ": " + w.description + "\n  Eingabe (JSON-Schema): " + JSON.stringify(w.input_schema);
  }).join("\n");
}

function aboVerlauf(nachrichten) {
  return nachrichten.map(function (n) {
    if (n.role === "user") return "[Person]\n" + (n.content || "");
    if (n.role === "tool") return "[Ergebnis von Werkzeug " + (n.tool_name || "") + "]\n" + (n.content || "");
    var t = "[Du]\n" + (n.content || "");
    (n.tool_calls || []).forEach(function (a) {
      var f = a.function || {};
      t += "\n<werkzeug>" + JSON.stringify({ name: f.name, input: f.arguments || {} }) + "</werkzeug>";
    });
    return t;
  }).join("\n\n");
}

function aboWarten(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

// Startet eine Anfrage über das KI-Gehirn und wartet auf die Antwort (Text).
async function aboAnfrage(system, prompt, signal, cb) {
  var r = await fetch(ABO_URL + "/abo/start", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ system: system, prompt: prompt }), signal: signal
  });
  var j = await r.json();
  if (!j.ok) throw new Error(j.text || "Start fehlgeschlagen");
  var id = j.id, start = Date.now();
  if (signal) signal.addEventListener("abort", function () { fetch(ABO_URL + "/abo/stopp?id=" + id, { method: "POST" }).catch(function () {}); });
  for (;;) {
    await aboWarten(1200);
    if (signal && signal.aborted) { var a = new Error("Abgebrochen"); a.name = "AbortError"; throw a; }
    if (Date.now() - start > ABO_ZEITGRENZE) {
      fetch(ABO_URL + "/abo/stopp?id=" + id, { method: "POST" }).catch(function () {});
      throw new Error("Claude hat nach " + Math.round(ABO_ZEITGRENZE / 60000) + " Minuten nicht geantwortet. Bitte nochmal fragen.");
    }
    var s = await (await fetch(ABO_URL + "/abo/status?id=" + id)).json();
    if (s.fertig) { if (!s.ok) throw new Error(s.text || "Unbekannter Fehler"); return s.text || ""; }
    if (cb) cb.status("denkt nach … " + Math.round((Date.now() - start) / 1000) + " s");
  }
}

function aboTeilen(text) {
  var aufrufe = [];
  var sauber = String(text || "").replace(/^\s*\[Du\]\s*/, "").replace(/<werkzeug>([\s\S]*?)<\/werkzeug>/g, function (_, roh) {
    try {
      var o = JSON.parse(roh.trim());
      if (o && o.name) aufrufe.push({ function: { name: String(o.name), arguments: o.input || {} } });
    } catch (e) { /* kaputter Aufruf: ignorieren */ }
    return "";
  }).trim();
  return { text: sauber, aufrufe: aufrufe };
}

function aboFehlerText(e) {
  if (e && e.name === "AbortError") return "Abgebrochen.";
  if (e instanceof TypeError) return "Claude (Abo) antwortet nicht. Ist das KI-Gehirn gestartet? Doppelklick auf „KI-Gehirn“ auf dem Desktop, dann nochmal fragen.";
  return "Fehler von Claude (Abo): " + (e && e.message ? e.message : e);
}

function antwortAbo(chat, cb) {
  var steuerung = new AbortController(), gestoppt = false;
  (async function () {
    try {
      var system = chat.system + ABO_PROTOKOLL + aboWerkzeugText();
      for (var runde = 0; runde < 8 && !gestoppt; runde++) {
        cb.status("denkt nach …");
        var roh = await aboAnfrage(system, aboVerlauf(chat.nachrichten) +
          "\n\nAntworte jetzt als [Du] auf die letzte Nachricht. Schreib nur deine Antwort, ohne die Markierung [Du].", steuerung.signal, cb);
        var t = aboTeilen(roh);
        if (t.text) cb.text(t.text + (t.aufrufe.length ? "\n\n" : ""));
        var nachricht = { role: "assistant", content: t.text };
        if (t.aufrufe.length) nachricht.tool_calls = t.aufrufe;
        chat.nachrichten.push(nachricht);
        speichern();
        if (!t.aufrufe.length) break;
        cb.status("speichert …");
        for (var i = 0; i < t.aufrufe.length; i++) {
          var fn = t.aufrufe[i].function;
          var erg = await werkzeugAusfuehren(fn.name, fn.arguments);
          cb.werkzeug(fn.name, erg.text);
          chat.nachrichten.push({ role: "tool", content: erg.text, tool_name: fn.name });
        }
        speichern();
      }
      cb.fertig();
    } catch (f) {
      cb.fehler(aboFehlerText(f));
    }
  })();
  return { stoppen: function () { gestoppt = true; steuerung.abort(); } };
}

// Einfache Anfrage ohne Werkzeuge (für Lernen, Prüfrunden, Rat der KIs).
async function ratAbo(text, system) {
  return (await aboAnfrage(system || (typeof ratSystem === "function" ? ratSystem() : ""), text, null, null)).trim();
}
