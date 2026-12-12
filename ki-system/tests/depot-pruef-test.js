const { chromium } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
const text = t => sse({ candidates: [{ content: { role: 'model', parts: [{ text: t }] }, finishReason: 'STOP' }] });
const call = (name, args) => sse({ candidates: [{ content: { role: 'model', parts: [{ functionCall: { name, args } }] }, finishReason: 'STOP' }] });
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); const p = await ctx.newPage(); const err = [];
  p.on('pageerror', e => err.push(String(e)));
  // Kurse pro Symbol steuerbar; t = Zeitstempel des Kurses
  let kurse = {}, standAlt = false, antworten = [], n = 0;
  await p.route('https://finnhub.io/**', r => {
    const s = new URL(r.request().url()).searchParams.get('symbol');
    const k = kurse[s] || { c: 100, h: 101, l: 99, pc: 100 };
    return r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify({ c: k.c, h: k.h, l: k.l, pc: k.pc, dp: (k.c / k.pc - 1) * 100, t: Math.floor((standAlt ? Date.now() - 86400000 : Date.now()) / 1000) }) });
  });
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    if (!r.request().url().includes('GenerateContent')) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
    return r.fulfill({ status: 200, contentType: 'text/event-stream', body: antworten[Math.min(n++, antworten.length - 1)] || text('Entscheidung: Keine Order') });
  });
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.addInitScript(() => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.31', besitzer: true, anbieter: 'gemini', geminiSchluessel: 'G', geminiModell: 'gemini-2.5-flash' }, depot: { hinweisGesehen: true, finnhubSchluessel: 'FH', auto: { stop: 3, schutzVersion: 2 } } })); } });
  await p.addInitScript(() => { window.A_UND_T_OHNE_CHECKLISTE = true; });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);
  const E = f => p.evaluate(f);
  console.log('0 Migration Stop 3→5:', await E(() => autoEinstellungen().stop), '| Gebühr:', await E(() => depot().gebuehr));
  // 1 Gebühren und Gewinn
  kurse.AAPL = { c: 100, h: 101, l: 99, pc: 99 };
  const r1 = await E(async () => { const a = await orderAufgeben('AAPL', 'kauf', 10, 'ich'); return { a: a.text, bar: depot().bargeld, einstand: depot().positionen.AAPL.einstand }; });
  kurse.AAPL = { c: 110, h: 111, l: 99, pc: 99 }; await E(() => { _kursCache = {}; });
  const r1b = await E(async () => { const v = await orderAufgeben('AAPL', 'verkauf', 10, 'ich'); return { v: v.text, bar: depot().bargeld, gewinn: depot().orders.slice(-1)[0].gewinn }; });
  console.log('1 Gebühren:', JSON.stringify(r1), JSON.stringify(r1b), '| erwartet Bargeld 8995 → 10089.5, Gewinn 89.5');
  // 2 Nachkauf-Fehler: früheres Hoch 120, Kurs jetzt 100
  kurse.MSFT = { c: 120, h: 121, l: 118, pc: 119 }; await E(() => { _kursCache = {}; });
  await E(async () => { await orderAufgeben('MSFT', 'kauf', 1, 'ich'); });
  kurse.MSFT = { c: 100, h: 101, l: 99, pc: 100 }; await E(() => { _kursCache = {}; depot().positionen.MSFT.hoch = 120; });
  const r2 = await E(async () => { await orderAufgeben('MSFT', 'kauf', 1, 'ich'); const p = depot().positionen.MSFT; const s = stopBerechnen('MSFT', p); const m = await regelnPruefen(); return { hoch: p.hoch, einstand: p.einstand.toFixed(2), stop: s.stop, verkauft: m }; });
  console.log('2 Nachkauf:', JSON.stringify(r2), '| Stop muss unter 100 liegen, kein Verkauf');
  // 3 Positionsgrösse nach Risiko (Selbstständig): KI will 30 % kaufen
  kurse.NVDA = { c: 50, h: 51, l: 47, pc: 48 }; await E(() => { _kursCache = {}; depot().schwankung = { NVDA: { '2026-11-20': 8, '2026-11-21': 8 } }; });
  const r3 = await E(async () => { AUTO.laeuft = true; AUTO.orders = 0; const x = await depotWerkzeug('order_aufgeben', { symbol: 'NVDA', seite: 'kauf', anzahl: 60, zuversicht: 7, begruendung: 'Test' }); AUTO.laeuft = false; return { text: x.text, pos: depot().positionen.NVDA && depot().positionen.NVDA.anzahl, abstand: schutzWerte('NVDA').abstand }; });
  console.log('3 Grösse nach Risiko:', JSON.stringify(r3));
  const r3b = await E(async () => { AUTO.laeuft = true; AUTO.orders = 0; const x = await depotWerkzeug('order_aufgeben', { symbol: 'NVDA', seite: 'kauf', anzahl: 1, zuversicht: 7 }); AUTO.laeuft = false; return x.text; });
  console.log('  Zweiter Kauf gleicher Tag:', r3b);
  // 4 Verlust-Bremse: zwei Verlust-Trades heute
  kurse.TSLA = { c: 100, h: 101, l: 99, pc: 100 }; kurse.AMD = { c: 100, h: 101, l: 99, pc: 100 }; await E(() => { _kursCache = {}; });
  await E(async () => { await orderAufgeben('TSLA', 'kauf', 1, 'ich'); await orderAufgeben('AMD', 'kauf', 1, 'ich'); });
  kurse.TSLA.c = 90; kurse.AMD.c = 90; await E(() => { _kursCache = {}; });
  await E(async () => { await orderAufgeben('TSLA', 'verkauf', 1, 'ich'); await orderAufgeben('AMD', 'verkauf', 1, 'ich'); });
  console.log('4 Verlust-Bremse:', await E(() => verlustBremse()));
  // 5 Bilanz
  console.log('5 Bilanz:', JSON.stringify(await E(() => { const b = handelsBilanz(); return { n: b.gesamt.anzahl, quote: b.gesamt.quote.toFixed(0), summe: b.gesamt.summe.toFixed(2), faktor: faktorText(b.gesamt.faktor), gebuehren: b.gebuehren.toFixed(2) }; })));
  await p.click('#tabs button[data-tab=depot]'); await p.waitForTimeout(1500);
  console.log('  Karte:', (await p.textContent('#depot-bilanz')).replace(/\s+/g, ' ').slice(0, 400));
  await (await p.$('#depot-bilanz-karte')).screenshot({ path: __dirname + '/shots/bilanz.png' });
  // 6 Scanner: Kandidaten mit Kraft
  await E(() => { SCANNER.daten = {}; const jetzt = Date.now(); const d = (ae, lage, sp) => ({ kurs: 10, aenderung: ae, spanne: sp, lage, zeit: jetzt });
    SCANNER.daten.AAPL = d(3, 0.9, 4); SCANNER.daten.MSFT = d(-6, 0.1, 7); SCANNER.daten.NVDA = d(15, 0.95, 18); SCANNER.daten.AMD = d(2, 0.2, 3); SCANNER.daten.TSLA = d(1.5, 0.8, 2); });
  console.log('6 Kandidaten:', JSON.stringify(await E(() => kandidaten(10).map(k => k.symbol + ' ' + k.punkte.toFixed(2)))));
  // 7 Feiertag: Kurse alt
  standAlt = true;
  await E(async () => { _kursCache = {}; depot().orders = depot().orders.filter(o => o.symbol !== 'TSLA' && o.symbol !== 'AMD'); autoEinstellungen().an = true; await autoRunde(false); });
  console.log('7 Feiertag (Uhr sagt offen?):', await E(() => boerseOffen()), '| Protokoll:', await E(() => autoEinstellungen().protokoll.slice(-1)[0] && autoEinstellungen().protokoll.slice(-1)[0].text));
  standAlt = false;
  // 8 Marktfilter
  await E(() => { const jetzt = Date.now(); SCANNER.daten = {}; for (let i = 0; i < 50; i++) SCANNER.daten['X' + i] = { kurs: 10, aenderung: i < 10 ? 1 : -1, spanne: 2, lage: 0.5, zeit: jetzt }; depot().halalListe.push(...Array.from({ length: 50 }, (_, i) => ({ symbol: 'X' + i }))); });
  await E(async () => { _kursCache = {}; await autoRunde(true); });
  console.log('8 Marktfilter:', await E(() => autoEinstellungen().protokoll.slice(-1)[0].text));
  console.log('9 KI-Bilanztext:', (await E(() => bilanzFuerKi())).slice(0, 200));
  console.log('Fehler:', err); await b.close();
})();
