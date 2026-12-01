// Trading-Labor und Cockpit (5.25): Lage beim Kauf festhalten, Statistik nach Lagen, Mindestgrösse,
// Kleinstpositionen aufräumen, nur Aktien stärker als der Markt, Cockpit mit Verlauf (Laptop und Handy).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const kurse = { SPUS: { c: 50, dp: 0.5 } };
  await ctx.route('http://localhost:8765/abo/**', r => {
    const u = new URL(r.request().url()), json = o => r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(o) });
    if (u.pathname === '/abo/besitzer') return json({ besitzer: true });
    if (u.pathname === '/abo/kurs') { const s = u.searchParams.get('symbol'), k = kurse[s] || { c: 100, dp: 3 }; return json({ c: k.c, d: 1, dp: k.dp, h: k.c * 1.005, l: k.c * 0.97, o: k.c, pc: k.c / (1 + k.dp / 100), t: Math.floor(Date.now() / 1000) }); }
    if (u.pathname === '/abo/firma') return json({ name: 'Test', finnhubIndustry: 'Technology', ticker: u.searchParams.get('symbol') });
    return json({ ok: true });
  });
  await ctx.route('http://127.0.0.1:11434/**', r => r.abort()); await ctx.route('https://raw.githubusercontent.com/**', r => r.abort());
  await ctx.addInitScript(() => { if (!localStorage.getItem('torres-ki-v1')) localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.28', besitzer: true, anbieter: 'abo', anbieterManuell: true }, depot: { hinweisGesehen: true, finnhubSchluessel: 'KI-GEHIRN' } })); });
  const p = await ctx.newPage(); const err = [];
  p.on('pageerror', e => err.push(String(e))); p.on('dialog', d => d.accept());
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(2000);

  // 1 Kauf über die KI hält die Lage fest; Verkauf ergibt einen Trade mit Lage
  let r = await p.evaluate(async () => {
    startkapitalSetzen(10000, true);
    AUTO.markt = 0.5;
    const trades = [['AAPL', 106, 'auto'], ['MSFT', 95, 'auto'], ['NVDA', 110, 'auto'], ['AMD', 90, 'auto']];
    for (const [s, k2] of trades) {
      await orderAufgeben(s, 'kauf', 2, 'auto', 'Test');
      _kursCache[s] = { symbol: s, kurs: k2, aenderung: 1, hoch: k2, tief: k2, vortag: k2, zeit: Date.now() };
      orderBuchen(s, 'verkauf', 2, k2, 'regel', 'Test-Verkauf');
    }
    const st = setupStatistik();
    return { setup: depot().orders[0].setup, trades: st.trades, faecher: st.faecher.length, text: statistikText(), inFrage: autoFrage().includes('Trading-Labor') };
  });
  console.log('1 Labor:', JSON.stringify(r));

  // 2 Kandidaten: nur stärker als der Markt
  r = await p.evaluate(() => {
    SCANNER.daten = { AAPL: { kurs: 100, aenderung: 3, spanne: 3, lage: 0.9, zeit: Date.now() }, MSFT: { kurs: 100, aenderung: 1.2, spanne: 2, lage: 0.9, zeit: Date.now() } };
    AUTO.markt = 1.0; boerseOffenFuer = () => true; // unabhängig von der Uhrzeit
    const k = kandidaten(10);
    return { liste: k.map(x => x.symbol), text: kandidatenText(k) };
  });
  console.log('2 Stärker als Markt:', JSON.stringify(r), '(erwartet nur AAPL)');

  // 3 Mindestgrösse: KI will 0.2 Aktien zu 100 $ (20 $) → abgelehnt
  r = await p.evaluate(async () => { depot().orders = []; depot().positionen = {}; depot().bargeld = 10000; AUTO.laeuft = true; AUTO.orders = 0; autoEinstellungen().maxTrades = 10; const x = await depotWerkzeug('order_aufgeben', { symbol: 'GOOGL', seite: 'kauf', anzahl: 0.2, zuversicht: 9 }); AUTO.laeuft = false; return x.text; });
  console.log('3 Mindestgrösse:', r);

  // 4 Kleinstpositionen aufräumen (ETF-Kern bleibt)
  r = await p.evaluate(async () => {
    await orderAufgeben('AAPL', 'kauf', 0.05, 'ich', 'klein'); await orderAufgeben('NVDA', 'kauf', 0.05, 'ich', 'Kern');
    depot().positionen.NVDA.kern = true;
    const n = await kleinstAufraeumen();
    return { n, klein: !!depot().positionen.AAPL, kern: !!depot().positionen.NVDA };
  });
  console.log('4 Aufräumen:', JSON.stringify(r), '(erwartet n=1, klein false, kern true)');

  // 5 Cockpit mit Testphase und Verlauf
  await p.evaluate(async () => {
    await testphaseStarten();
    const t = depot().test; t.start = '2026-11-24';
    [1.004, 0.997, 1.012, 1.018, 1.009].forEach((f, i) => t.tage.push({ datum: '2026-11-2' + (4 + i), wert: t.wert * f, etf: t.etf * (1 + i * 0.002) }));
    pilot().merkliste = ['NVDA', 'AMAT', 'CSCO']; pilot().lehren = [{ datum: '2026-12-01', text: 'Keine Positionen unter $100 eröffnen.' }];
    autoEinstellungen().an = true; speichern();
  });
  await p.click('#tabs button[data-tab=depot]'); await p.waitForTimeout(1500);
  r = await p.evaluate(() => ({ wert: document.querySelector('#ck-wert').textContent, pille: document.querySelector('#ck-pilot').textContent, linien: document.querySelectorAll('#ck-chart polyline').length,
    test: document.querySelector('#ck-test-text').textContent, chips: document.querySelectorAll('.ck-chip').length, gelernt: document.querySelector('#ck-lehren').textContent.slice(0, 120) }));
  console.log('5 Cockpit:', JSON.stringify(r));
  await p.screenshot({ path: __dirname + '/shots/cockpit-laptop.png' });
  await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(400);
  console.log('6 Handy-Breite:', await p.evaluate(() => document.documentElement.scrollWidth));
  await p.screenshot({ path: __dirname + '/shots/cockpit-handy.png' });
  // 7 Boykott-Sperre
  r = await p.evaluate(async () => ({ mcd: boykottGrund('MCD'), msft: boykottGrund('MSFT'), aapl: boykottGrund('AAPL'), gold: (await orderAufgeben('GLD', 'kauf', 1, 'ich', 'x')).text, kauf: (await orderAufgeben('PEP', 'kauf', 1, 'ich', 'x')).text }));
  console.log('7 Boykott:', JSON.stringify(r));
  console.log('Fehler:', err);
  await b.close();
})();
