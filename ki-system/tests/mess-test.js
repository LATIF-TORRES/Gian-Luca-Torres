const { chromium, devices } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(devices['iPhone 14']); const p = await ctx.newPage(); const err = [], anfragen = [];
  p.on('pageerror', e => err.push(String(e))); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') err.push(m.type() + ': ' + m.text().slice(0, 120)); });
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.route('https://finnhub.io/**', r => r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify({ c: 100, h: 102, l: 99, pc: 99, dp: 1, t: Math.floor(Date.now() / 1000) }) }));
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    const u = r.request().url();
    if (u.includes('streamGenerateContent')) { anfragen.push(r.request().postData()); return r.fulfill({ status: 200, contentType: 'text/event-stream', body: sse({ candidates: [{ content: { role: 'model', parts: [{ text: 'Antwort.' }] }, finishReason: 'STOP' }] }) }); }
    if (u.includes(':generateContent')) return r.fulfill({ status: 200, contentType: 'application/json', body: '{"candidates":[{"content":{"parts":[{"text":"{}"}]}}]}' });
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
  });
  const gd = Array.from({ length: 40 }, (_, i) => ({ text: 'Fakt Nummer ' + i + ' über die Person, etwas länger formuliert damit es realistisch ist.', datum: '2026-11-01' }));
  await p.addInitScript(([gd]) => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.28', besitzer: true, anbieter: 'gemini', geminiSchluessel: 'G', name: 'Gian', ziel: 2000 }, gedaechtnis: gd, depot: { hinweisGesehen: true, finnhubSchluessel: 'FH' } })); } }, [gd]);
  const t0 = Date.now();
  await p.goto('http://localhost:8765/index.html', { waitUntil: 'load' });
  const ladezeit = Date.now() - t0;
  await p.waitForTimeout(2500);
  const perf = await p.evaluate(() => { const t = performance.now(); JSON.parse(localStorage.getItem('torres-ki-v1')); const parse = performance.now() - t; const t2 = performance.now(); speichern(); return { parse: parse.toFixed(1), speichern: (performance.now() - t2).toFixed(1), groesse: localStorage.getItem('torres-ki-v1').length, halal: depot().halalListe.length }; });
  console.log('1 Laden:', ladezeit, 'ms |', JSON.stringify(perf));
  // Anfrage-Grösse Mentor & Akhi
  await p.click('#tabs button[data-tab=chat]'); await p.fill('#frage', 'Wie kann ich mit Reselling mehr verdienen?'); await p.press('#frage', 'Enter'); await p.waitForTimeout(1500);
  await p.click('.akhi-start'); await p.waitForTimeout(300); await p.fill('#akhi-eingabe', 'Erstelle mir einen Marketingplan für Sneaker'); await p.click('#akhi-form .senden'); await p.waitForTimeout(1500);
  anfragen.forEach((a, i) => { const j = JSON.parse(a); const sys = j.systemInstruction.parts[0].text.length; const kon = (j.contents.slice(-1)[0].parts[0].text || '').length; const tools = JSON.stringify(j.tools || []).length; console.log('2 Anfrage', i, '| System', sys, 'Zeichen | Kontext', kon, '| Werkzeuge', tools, '| gesamt', a.length, '≈', Math.round(a.length / 4), 'Tokens'); });
  // Alle Tabs durchklicken
  await p.click('#akhi-zu');
  for (const t of ['heute', 'chat', 'vorbilder', 'geld', 'depot', 'einstellungen']) { const el = await p.$('#tabs button[data-tab=' + t + ']'); if (el) { await el.click(); await p.waitForTimeout(500); } }
  const tStart = Date.now(); await p.click('#tabs button[data-tab=depot]'); await p.waitForTimeout(50); const depotZeit = Date.now() - tStart;
  console.log('3 Depot-Tab öffnen:', depotZeit, 'ms');
  console.log('Fehler/Warnungen:', JSON.stringify(err));
  await b.close();
})();
