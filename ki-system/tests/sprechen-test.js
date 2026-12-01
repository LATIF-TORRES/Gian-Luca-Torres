const { chromium, devices } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
const text = t => sse({ candidates: [{ content: { role: 'model', parts: [{ text: t }] }, finishReason: 'STOP' }] });
const ANTWORT = 'Klar, Bruder. Für dein Sneaker-Reselling in Zürich empfehle ich dir, mit gefragten Modellen zu starten, die du unter dem Marktpreis einkaufen kannst, zum Beispiel über Kleinanzeigen, Flohmärkte und Restposten. Rechne mit einer Marge von etwa dreissig Prozent pro Paar, wenn du sauber einkaufst und gut fotografierst. Dein Startkapital von dreihundert Franken reicht für vier bis fünf Paare, und mit den Gewinnen kaufst du nach.\n\n## Was dazu gehört\n1. **Marketingplan:** Ohne Funnel weisst du nicht, ob 2000 CHF erreichbar sind.\n\n## Deine nächsten Schritte\n1. Heute: 3 Konkurrenz-Profile ansehen.\n\n>> Erstelle mir den Marketingplan';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(devices['iPhone 14']); const p = await ctx.newPage(); const err = [];
  p.on('pageerror', e => err.push(String(e)));
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    const u = r.request().url();
    if (u.includes('streamGenerateContent')) return r.fulfill({ status: 200, contentType: 'text/event-stream', body: text(ANTWORT) });
    if (u.includes(':generateContent')) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ text: '{}' }] } }] }) });
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
  });
  await p.addInitScript(() => {
    window.__log = []; window.__zuhoeren = 0;
    const ss = { getVoices: () => [{ name: 'Markus', lang: 'de-DE' }], speaking: false, paused: false, resume() {}, cancel() { window.__log.push('cancel'); if (ss._akt) { const u = ss._akt; ss._akt = null; ss.speaking = false; u.onerror && u.onerror({ error: 'interrupted' }); } },
      speak(u) { window.__log.push('speak[' + u.volume + ']:' + u.text); if (u.volume === 0) return; ss._akt = u; ss.speaking = true; setTimeout(() => { if (ss._akt !== u) return; ss._akt = null; ss.speaking = false; u.onend && u.onend(); }, 40); }, onvoiceschanged: null };
    Object.defineProperty(window, 'speechSynthesis', { value: ss });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; this.volume = 1; };
    window.SpeechRecognition = function () { this.start = () => { window.__zuhoeren++; }; this.abort = () => {}; this.stop = () => {}; };
    if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.27', anbieter: 'gemini', geminiSchluessel: 'G' } })); }
  });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1000);
  await p.click('.akhi-start'); await p.waitForTimeout(300);
  console.log('1 Freigabe beim ersten Tippen:', JSON.stringify(await p.evaluate(() => window.__log.filter(x => x.startsWith('speak[0]')))));
  await p.evaluate(() => { window.__log = []; });
  await p.fill('#akhi-eingabe', 'wie starte ich mit sneakern'); await p.click('#akhi-form .senden'); await p.waitForTimeout(2500);
  const log = await p.evaluate(() => window.__log);
  console.log('2 Gesprochen in Stücken:', log.length, JSON.stringify(log));
  console.log('3 Du-Zeile:', await p.textContent('#akhi-du'), '| Zustand:', await p.evaluate(() => document.querySelector('#akhi').className));
  // Gesprächsmodus: nach dem Sprechen wieder zuhören, genau einmal
  await p.evaluate(() => { window.__zuhoeren = 0; });
  await p.evaluate(() => Akhi.weck('was ist mein nächster schritt')); await p.waitForTimeout(2500);
  console.log('4 Danach zuhören:', await p.evaluate(() => window.__zuhoeren));
  // Abbrechen durch Tippen auf den Kern während er spricht
  console.log('Fehler:', err); await b.close();
})();
