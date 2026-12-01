// 5.27: Nachrichten, Trend und Marktbild für die KI, Halal-ETF-Universum. Braucht das echte KI-Gehirn (localhost:8765).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext();
  // Das KI-Gehirn lässt nur die echte App (file://) zu: Im Test leitet Playwright die Anfragen ohne Origin weiter.
  await ctx.route('http://localhost:8765/abo/**', async r => { const a = await fetch(r.request().url()); r.fulfill({ status: a.status, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: await a.text() }); });
  await ctx.route('http://127.0.0.1:11434/**', r => r.abort()); await ctx.route('https://raw.githubusercontent.com/**', r => r.abort());
  await ctx.addInitScript(() => { if (!localStorage.getItem('torres-ki-v1')) localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.27', besitzer: true, anbieter: 'abo', anbieterManuell: true }, depot: { hinweisGesehen: true, finnhubSchluessel: 'KI-GEHIRN' } })); });
  const p = await ctx.newPage(); const err = [];
  p.on('pageerror', e => err.push(String(e)));
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(2500);
  const r = await p.evaluate(async () => {
    await etfUniversumAufnehmen();
    const etfs = HALAL_ETF_UNIVERSUM.map(e => e.symbol + ':' + !!aufHalalListe(e.symbol));
    const news = (await depotWerkzeug('nachrichten_abfragen', { suchwort: 'NVDA' })).text;
    const trend = (await depotWerkzeug('trend_abfragen', { symbol: 'NVDA' })).text;
    const markt = (await depotWerkzeug('marktbild', {})).text;
    const werkzeuge = DEPOT_WERKZEUGE.map(w => w.name).slice(-3);
    return { etfs, news: news.slice(0, 220), trend, markt, werkzeuge, frage: autoFrage().includes('trend_abfragen') };
  });
  console.log(JSON.stringify(r, null, 1));
  console.log('Fehler:', err);
  await b.close();
})();
