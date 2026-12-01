const { chromium, devices } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
const text = t => sse({ candidates: [{ content: { role: 'model', parts: [{ text: t }] }, finishReason: 'STOP' }] });
const ANTWORT = 'Klar, Bruder. Für dein Sneaker-Reselling erstelle ich dir gern einen Businessplan. Zuerst brauche ich dein Startkapital.\n\n## Was dazu gehört\n1. **Marketingplan:** Ohne Funnel weisst du nicht, ob 2000 CHF erreichbar sind.\n2. **Finanzplan:** Damit du siehst, ab wann es sich trägt.\n\n## Deine nächsten Schritte\n1. Heute: 3 Konkurrenz-Profile auf Instagram ansehen (30 Min.).\n2. Bis Freitag: Lead-Magnet in Canva erstellen.\n\n>> Erstelle mir den Businessplan mit 300 CHF Startkapital\n>> Erstelle mir den Marketingplan';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(devices['iPhone 14']); const p = await ctx.newPage(); const err = [], anfragen = [];
  p.on('pageerror', e => err.push(String(e)));
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    const u = r.request().url();
    if (u.includes('streamGenerateContent')) { anfragen.push(r.request().postDataJSON()); return r.fulfill({ status: 200, contentType: 'text/event-stream', body: text(anfragen.length === 1 ? ANTWORT : 'Gut, ich erstelle dir jetzt den Businessplan.') }); }
    if (u.includes(':generateContent')) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ text: '{}' }] } }] }) });
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
  });
  await p.addInitScript(() => {
    window.__gesprochen = []; window.__sprache = [];
    const stimmen = [{ name: 'Microsoft Conrad Online (Natural) - German (Germany)', lang: 'de-DE' }];
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => stimmen, speaking: false, cancel() {}, speak(u) { window.__gesprochen.push(u.text); setTimeout(() => u.onend && u.onend(), 30); }, onvoiceschanged: null } });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    window.SpeechRecognition = function () { const self = this; this.start = () => { const t = window.__sprache.shift(); if (!t) return; setTimeout(() => { const res = [[{ transcript: t }]]; res[0].isFinal = true; self.onresult && self.onresult({ results: res }); setTimeout(() => self.onend && self.onend(), 20); }, 50); }; this.abort = () => {}; this.stop = () => {}; };
    if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.21', anbieter: 'gemini', geminiSchluessel: 'G' },
      akhiChat: { id: 'akhi', anbieter: 'gemini', modus: 'akhi', system: 'ALTER AUFTRAG', nachrichten: [{ role: 'user', parts: [{ text: 'Salam' }] }, { role: 'model', parts: [{ text: 'Salam!' }] }], kosten: 0, titel: 'Akhi' } })); }
  });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1200);
  await p.evaluate(() => { window.__sprache = ['hey achi mach mir einen businessplan für sneaker', 'ja', 'danke']; Z.einstellungen.weckwort = true; Stimme.weckwort(true); });
  await p.waitForTimeout(8000);
  const sys = anfragen[0] && anfragen[0].systemInstruction.parts[0].text;
  console.log('1 Akhi offen:', await p.isVisible('#akhi'), '| Frage:', JSON.stringify(anfragen[0] && anfragen[0].contents.slice(-1)[0].parts.slice(-1)[0].text), '| alter Auftrag ersetzt:', !!sys && sys.includes('15. Vorausdenken') && !sys.includes('ALTER'));
  console.log('2 Gesprochen:', JSON.stringify(await p.evaluate(() => window.__gesprochen)));
  console.log('3 Text auf Bildschirm:', (await p.textContent('#akhi-antwort')).includes('Was dazu gehört'), '| Knöpfe:', await p.$$eval('#akhi-antwort .vorschlag', x => x.length));
  console.log('4 Nach „Ja“:', JSON.stringify(anfragen[1] && anfragen[1].contents.slice(-1)[0].parts.slice(-1)[0].text), '| Verlauf enthält Vorschläge:', JSON.stringify(anfragen[1] || {}).includes('>> Erstelle mir den Businessplan'));
  console.log('Fehler:', err); await b.close();
})();
