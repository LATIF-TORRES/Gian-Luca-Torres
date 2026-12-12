// 5.29: Aufräumen (Kleinstpositionen, Boykott) löst die Verlust-Bremse nicht aus; echte Verluste schon.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext();
  await ctx.route('http://localhost:8765/abo/**', r => { const u = new URL(r.request().url()), json = o => r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(o) });
    if (u.pathname === '/abo/kurs') return json({ c: 100, d: 0, dp: 0.5, h: 101, l: 99, o: 100, pc: 99.5, t: Math.floor(Date.now() / 1000) }); if (u.pathname === '/abo/firma') return json({ name: 'T', finnhubIndustry: 'Technology' }); return json({ ok: true }); });
  await ctx.route('http://127.0.0.1:11434/**', r => r.abort()); await ctx.route('https://raw.githubusercontent.com/**', r => r.abort());
  await ctx.addInitScript(() => { if (!localStorage.getItem('torres-ki-v1')) localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.31', besitzer: true }, depot: { hinweisGesehen: true, finnhubSchluessel: 'KI-GEHIRN' } })); });
  const p = await ctx.newPage(); const err = []; p.on('pageerror', e => err.push(String(e)));
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(2000);
  const r = await p.evaluate(async () => {
    startkapitalSetzen(10000, true);
    for (const s of ['AAPL', 'NVDA', 'AMD']) { await orderAufgeben(s, 'kauf', 0.03, 'ich', 'klein'); }
    _kursCache = {}; ['AAPL', 'NVDA', 'AMD'].forEach(s => { _kursCache[s] = { kurs: 99, aenderung: 0, hoch: 100, tief: 98, vortag: 99, zeit: Date.now() }; });
    const n = await kleinstAufraeumen();
    const nachAufraeumen = verlustBremse();
    for (const s of ['MU', 'AMD']) { await orderAufgeben(s, 'kauf', 0.03, 'auto', 'klein'); orderBuchen(s, 'verkauf', 0.03, 90, 'regel', 'Stop-Loss'); }
    const nachCentVerlusten = verlustBremse();
    await orderAufgeben('AAPL', 'kauf', 2, 'auto', 'x'); orderBuchen('AAPL', 'verkauf', 2, 90, 'regel', 'Stop-Loss');
    await orderAufgeben('NVDA', 'kauf', 2, 'auto', 'x'); orderBuchen('NVDA', 'verkauf', 2, 90, 'regel', 'Stop-Loss');
    return { aufgeraeumt: n, nachAufraeumen, nachCentVerlusten, nachEchtenVerlusten: verlustBremse() };
  });
  console.log(JSON.stringify(r), err); await b.close();
})();
