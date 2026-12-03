const { chromium, devices } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
const text = t => sse({ candidates: [{ content: { role: 'model', parts: [{ text: t }] }, finishReason: 'STOP' }] });
const call = (name, args) => sse({ candidates: [{ content: { role: 'model', parts: [{ functionCall: { name, args } }] }, finishReason: 'STOP' }] });
const SHOTS = __dirname + '/shots/akhi';
require('fs').mkdirSync(SHOTS, { recursive: true });

(async () => {
  const b = await chromium.launch();
  async function lauf(name, geraet, besitzer) {
    const ctx = await b.newContext(geraet); const p = await ctx.newPage(); const err = [];
    p.on('pageerror', e => err.push(String(e)));
    let antworten = [], n = 0, anfragen = [];
    await p.route('https://generativelanguage.googleapis.com/**', r => {
      if (!r.request().url().includes('GenerateContent')) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
      anfragen.push(r.request().postDataJSON());
      return r.fulfill({ status: 200, contentType: 'text/event-stream', body: antworten[Math.min(n++, antworten.length - 1)] });
    });
    await p.route('https://finnhub.io/**', r => r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: '{"c":100,"dp":1,"h":101,"l":99,"pc":99}' }));
    await p.route('http://127.0.0.1:11434/**', r => r.abort());
    await p.route('https://raw.githubusercontent.com/**', r => r.abort());
    await p.addInitScript(([bes]) => {
      window.__gesprochen = []; window.__gedruckt = 0; window.__sprache = [];
      window.print = () => { window.__gedruckt++; };
      // Stimmen und Sprachausgabe simulieren
      const stimmen = [{ name: 'Google Deutsch', lang: 'de-DE' }, { name: 'Microsoft Conrad Online (Natural) - German (Germany)', lang: 'de-DE' }, { name: 'Microsoft Leni - German (Switzerland)', lang: 'de-CH' }];
      Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => stimmen, speaking: false, cancel() {}, speak(u) { window.__gesprochen.push((u.voice && u.voice.name) + ' | ' + u.text); setTimeout(() => u.onend && u.onend(), 30); }, onvoiceschanged: null } });
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
      // Spracherkennung simulieren: gibt nacheinander die Texte aus window.__sprache zurück
      window.SpeechRecognition = function () { const self = this; this.start = () => { const t = window.__sprache.shift(); if (!t) return; setTimeout(() => { const res = [[{ transcript: t }]]; res[0].isFinal = true; self.onresult && self.onresult({ results: res }); setTimeout(() => self.onend && self.onend(), 20); }, 50); }; this.abort = () => {}; this.stop = () => {}; };
      if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.30', besitzer: bes, anbieter: 'gemini', geminiSchluessel: 'T', geminiModell: 'gemini-2.5-flash', name: 'Gian-Luca' }, depot: { hinweisGesehen: true, finnhubSchluessel: 'FH' } })); }
    }, [besitzer]);
    p.on('dialog', d => d.accept());
    await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1200);
    await p.click('.akhi-start'); await p.waitForTimeout(600);
    const sichtbar = await p.isVisible('#akhi');
    const breite = await p.evaluate(() => document.querySelector('#akhi').scrollWidth - document.querySelector('#akhi').clientWidth);
    await p.screenshot({ path: SHOTS + '/' + name + '-start.png' });
    // Modul Digistore24 + Checkliste + PDF
    await p.click('.akhi-modul[data-id=digistore24]'); await p.waitForTimeout(300);
    await p.click('#akhi-arbeit [data-a=cl]'); await p.selectOption('#akhi-arbeit .export-wahl', 'pdf'); await p.waitForTimeout(200);
    const modul = await p.evaluate(() => ({ titel: document.querySelector('#akhi-arbeit h2').textContent, checklisten: Z.checklisten.length, gedruckt: window.__gedruckt, druckInhalt: document.querySelector('#druck').innerText.slice(0, 60) }));
    // Formular
    await p.click('.akhi-modul[data-id=bp-formular]'); await p.waitForTimeout(300);
    await p.fill('[data-k=idee]', 'Sneaker-Reselling in Zürich.'); await p.fill('[data-k=fix]', '300'); await p.fill('[data-k=preis]', '49'); await p.fill('[data-k=variabel]', '9'); await p.fill('[data-k=ziel]', '2000'); await p.fill('[data-k=start]', '500');
    const rechnung = await p.textContent('#bp-rechnung');
    await p.screenshot({ path: SHOTS + '/' + name + '-formular.png', fullPage: false });
    // Gespräch: Gemini legt Dokument und Checkliste an
    antworten = [call('dokument_erstellen', { titel: 'Businessplan Sneaker-Reselling', art: 'Businessplan', inhalt: '## Zusammenfassung\nTest\n\n| A | B |\n|---|---|\n| 1 | 2 |' }),
      call('checkliste_erstellen', { titel: 'Start Reselling', punkte: ['Nische wählen', 'Budget festlegen', 'Erste 5 Artikel kaufen'] }),
      text('Salam Gian-Luca. Ich habe dir den Businessplan und eine Checkliste angelegt. Fang heute mit der Nische an.\n\n## Details\n- Schritt 1\n- Schritt 2')]; n = 0;
    await p.fill('#akhi-eingabe', 'Erstelle mir einen Businessplan für Sneaker-Reselling'); await p.click('#akhi-form .senden'); await p.waitForTimeout(1500);
    const gespraech = await p.evaluate(() => ({ dokumente: Z.dokumente.map(d => d.titel), checklisten: Z.checklisten.map(c => c.titel + ' ' + c.punkte.length), aktionen: document.querySelector('#akhi-aktionen').innerText, gesprochen: window.__gesprochen.slice(-1)[0] }));
    const werkzeuge = anfragen[0] ? (anfragen[0].tools || []).flatMap(t => t.functionDeclarations || []).map(d => d.name) : [];
    const punkteSchema = anfragen[0] ? JSON.stringify((anfragen[0].tools[0].functionDeclarations.find(d => d.name === 'checkliste_erstellen') || {}).parameters.properties.punkte) : '';
    await p.screenshot({ path: SHOTS + '/' + name + '-antwort.png' });
    // Weckwort „Hey Akhi …“ mit Gesprächsmodus: Frage per Stimme, danach hört Akhi wieder zu, „danke“ beendet
    await p.click('#akhi-zu'); await p.waitForTimeout(200);
    antworten = [text('Digistore24 ist ein Marktplatz für digitale Produkte. Willst du als Anbieter oder Affiliate starten?')]; n = 0;
    await p.evaluate(() => { window.__sprache = ['hey akhi wie funktioniert digistore', 'danke']; Z.einstellungen.weckwort = true; Stimme.weckwort(true); });
    await p.waitForTimeout(2500);
    const weck = await p.evaluate(() => ({ offen: !document.querySelector('#akhi').classList.contains('versteckt'), du: document.querySelector('#akhi-du').textContent, gesprochen: window.__gesprochen.slice(-2) }));
    console.log(JSON.stringify({ name, sichtbar, ueberbreite: breite, modul, rechnung, gespraech, werkzeuge, punkteSchema, weck, fehler: err }, null, 1));
    await ctx.close();
  }
  await lauf('iphone-kunde', devices['iPhone 14'], false);
  await lauf('laptop-besitzer', { viewport: { width: 1440, height: 900 } }, true);
  await b.close();
})();
