const { chromium } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
const text = t => sse({ candidates: [{ content: { role: 'model', parts: [{ text: t }] }, finishReason: 'STOP' }] });
const call = (name, args) => sse({ candidates: [{ content: { role: 'model', parts: [{ functionCall: { name, args } }] }, finishReason: 'STOP' }] });

(async () => {
  const b = await chromium.launch();
  async function fall(name, antworten) {
    const p = await b.newPage(); const err = []; let n = 0; const anfragen = [];
    p.on('pageerror', e => err.push(String(e)));
    await p.route('https://finnhub.io/**', r => r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify({ c: 100, dp: 5.73, h: 104, l: 96, pc: 95 }) }));
    await p.route('https://generativelanguage.googleapis.com/**', r => {
      const u = r.request().url();
      if (!u.includes('GenerateContent')) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
      anfragen.push(r.request().postDataJSON());
      const a = antworten[Math.min(n++, antworten.length - 1)];
      return r.fulfill({ status: 200, contentType: 'text/event-stream', body: a });
    });
    await p.route('http://127.0.0.1:11434/**', r => r.abort());
    await p.route('https://raw.githubusercontent.com/**', r => r.abort());
    await p.addInitScript(() => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.31', besitzer: true, anbieter: 'gemini', geminiSchluessel: 'TEST', geminiModell: 'gemini-2.5-flash' }, depot: { hinweisGesehen: true, finnhubSchluessel: 'FH' } })); } });
    await p.addInitScript(() => { window.A_UND_T_OHNE_CHECKLISTE = true; });
    await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { autoEinstellungen().an = true; await autoRunde(true); return { protokoll: autoEinstellungen().protokoll.slice(-1)[0].text, positionen: Object.keys(depot().positionen) }; });
    const letzte = anfragen[anfragen.length - 1];
    console.log(name + ':', JSON.stringify(r), '| KI-Anfragen:', anfragen.length, err.length ? err : '');
    await p.close();
  }
  const kaufText = text('Starkes Momentum.\nEntscheidung: Kaufen | Zuversicht: 8/10 | Grund: Halbleiter +5.73 %');
  await fall('1 KI vergisst Order, holt sie nach', [kaufText, call('order_aufgeben', { symbol: 'NVDA', seite: 'kauf', anzahl: 2, zuversicht: 8, begruendung: 'Momentum' }), text('Entscheidung: Kauf NVDA für 200 $ | Zuversicht: 8/10 | Grund: Momentum')]);
  await fall('2 KI vergisst Order zweimal', [kaufText, kaufText]);
  await fall('3 KI will nicht handeln', [text('Entscheidung: Keine Order | Zuversicht: 4/10 | Grund: unklar')]);
  const ok = t => text(t);
  await fall('4 Zuversicht 5 (Grenze 5) kauft', [call('order_aufgeben', { symbol: 'AAPL', seite: 'kauf', anzahl: 5, zuversicht: 5, begruendung: 'mittlere Chance' }), ok('Entscheidung: Kauf AAPL für 500 $ | Zuversicht: 5/10 | Grund: x')]);
  await fall('5 Zuversicht 4 wird abgelehnt', [call('order_aufgeben', { symbol: 'AAPL', seite: 'kauf', anzahl: 5, zuversicht: 4, begruendung: 'schwach' }), ok('Entscheidung: Keine Order | Zuversicht: 4/10 | Grund: zu schwach')]);
  await fall('6 Order über 20 % wird abgelehnt', [call('order_aufgeben', { symbol: 'AAPL', seite: 'kauf', anzahl: 30, zuversicht: 9, begruendung: 'gross' }), ok('Entscheidung: Keine Order | Zuversicht: 9/10 | Grund: abgelehnt')]);
  await b.close();
})();
