const { chromium } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext()).newPage(); const err = [], modelle = [];
  p.on('pageerror', e => err.push(String(e)));
  await p.route('https://finnhub.io/**', r => r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify({ c: 50, h: 51, l: 49, pc: 49, dp: 2, t: Math.floor(Date.now() / 1000) }) }));
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    const u = r.request().url();
    if (u.includes('streamGenerateContent')) { modelle.push(u.match(/models\/([^:]+)/)[1]); return r.fulfill({ status: 200, contentType: 'text/event-stream', body: sse({ candidates: [{ content: { role: 'model', parts: [{ text: 'Entscheidung: Keine Order | Zuversicht: 3/10 | Grund: Test' }] }, finishReason: 'STOP' }] }) }); }
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }, { name: 'models/gemini-2.5-pro', supportedGenerationMethods: ['generateContent'] }] }) });
  });
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.addInitScript(() => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.31', besitzer: true, anbieter: 'gemini', geminiSchluessel: 'G' }, depot: { hinweisGesehen: true, finnhubSchluessel: 'FH', tageslimit: 500 } })); } });
  await p.addInitScript(() => { window.A_UND_T_OHNE_CHECKLISTE = true; });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);
  const r = await p.evaluate(async () => { AUTO.laeuft = true; AUTO.orders = 0; const x = await depotWerkzeug('order_aufgeben', { symbol: 'AAPL', seite: 'kauf', anzahl: 40, zuversicht: 7, begruendung: 'Test' }); AUTO.laeuft = false; return { text: x.text, pos: depot().positionen.AAPL, offen: depot().offen.length, heute: heuteAutomatisch() }; });
  console.log('1 Limit 500, KI will 2000 $:', JSON.stringify(r));
  const r2 = await p.evaluate(async () => { AUTO.laeuft = true; AUTO.orders = 0; const x = await depotWerkzeug('order_aufgeben', { symbol: 'MSFT', seite: 'kauf', anzahl: 5, zuversicht: 7 }); AUTO.laeuft = false; return x.text; });
  console.log('2 Limit ausgeschöpft:', r2);
  await p.evaluate(async () => { depot().orders = []; await autoRunde(true); });
  console.log('3 Modell der Handelsrunde:', JSON.stringify(modelle));
  console.log('Fehler:', err); await b.close();
})();
