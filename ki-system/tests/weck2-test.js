const { chromium, devices } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(devices['iPhone 14']); const p = await ctx.newPage(); const err = [], anfragen = [];
  p.on('pageerror', e => err.push(String(e)));
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    const u = r.request().url();
    if (u.includes('streamGenerateContent')) { anfragen.push(r.request().postDataJSON().contents.slice(-1)[0].parts.slice(-1)[0].text); return r.fulfill({ status: 200, contentType: 'text/event-stream', body: sse({ candidates: [{ content: { role: 'model', parts: [{ text: 'Antwort.' }] }, finishReason: 'STOP' }] }) }); }
    if (u.includes(':generateContent')) return r.fulfill({ status: 200, contentType: 'application/json', body: '{"candidates":[{"content":{"parts":[{"text":"{}"}]}}]}' });
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
  });
  await p.addInitScript(() => {
    window.__gesprochen = []; window.__sprache = []; window.__session = [];
    Object.defineProperty(navigator, 'audioSession', { value: { set type(v) { window.__session.push(v); }, get type() { return 'auto'; } } });
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [], speaking: false, paused: false, resume() {}, cancel() {}, speak(u) { if (u.volume !== 0) window.__gesprochen.push(u.text); setTimeout(() => u.onend && u.onend(), 20); }, onvoiceschanged: null } });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; this.volume = 1; };
    window.SpeechRecognition = function () { const self = this; this.start = () => { const t = window.__sprache.shift(); if (!t) return; setTimeout(() => { const res = [[{ transcript: t }]]; res[0].isFinal = true; self.onresult && self.onresult({ results: res }); setTimeout(() => self.onend && self.onend(), 20); }, 50); }; this.abort = () => {}; this.stop = () => {}; };
    if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.21', anbieter: 'gemini', geminiSchluessel: 'G' } })); }
  });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1000);
  await p.click('.akhi-start'); await p.waitForTimeout(300);
  // Mikrofon-Knopf in Akhi: nur „Hey Achim“
  await p.evaluate(() => { window.__sprache = ['Hey Achim']; }); await p.click('#akhi-mikro'); await p.waitForTimeout(1500);
  console.log('1 Nur „Hey Achim“:', JSON.stringify({ anfragen, antwort: await p.textContent('#akhi-antwort'), gesprochen: await p.evaluate(() => window.__gesprochen) }));
  // Getippt: „Hey Achim, wie viel brauche ich?“
  await p.fill('#akhi-eingabe', 'Hey Achim, wie viel Startkapital brauche ich?'); await p.click('#akhi-form .senden'); await p.waitForTimeout(1500);
  console.log('2 Mit Frage:', JSON.stringify(anfragen));
  // Weckwort im Hintergrund: „hey achim was ist digistore“
  await p.click('#akhi-zu'); await p.evaluate(() => { window.__sprache = ['hey achim was ist digistore']; Z.einstellungen.weckwort = true; Stimme.weckwort(true); }); await p.waitForTimeout(2000);
  console.log('3x', JSON.stringify(await p.evaluate(() => ({ rest: window.__sprache, hoert: Stimme.hoert() }))));
  console.log('3 Weckwort Achim:', await p.isVisible('#akhi'), JSON.stringify(anfragen.slice(-1)));
  console.log('4 Audio-Sitzung:', JSON.stringify(await p.evaluate(() => window.__session.slice(0, 6))));
  console.log('Fehler:', err); await b.close();
})();
