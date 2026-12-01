const { chromium, devices } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
const text = t => sse({ candidates: [{ content: { role: 'model', parts: [{ text: t }] }, finishReason: 'STOP' }] });
const call = (name, args) => sse({ candidates: [{ content: { role: 'model', parts: [{ functionCall: { name, args } }] }, finishReason: 'STOP' }] });

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext(Object.assign({}, devices['iPhone 14'], { permissions: ['notifications'] }));
  const p = await ctx.newPage(); const err = [];
  p.on('pageerror', e => err.push(String(e)));
  let preis = 100, antworten = [], n = 0;
  await p.route('https://finnhub.io/**', r => r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify({ c: preis, dp: 2, h: preis * 1.02, l: preis * 0.98, pc: preis }) }));
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    if (!r.request().url().includes('GenerateContent')) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
    return r.fulfill({ status: 200, contentType: 'text/event-stream', body: antworten[Math.min(n++, antworten.length - 1)] });
  });
  await p.route('http://127.0.0.1:11434/**', r => r.abort());
  await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.addInitScript(() => {
    window.__meldungen = [];
    const N = window.Notification; window.Notification = function (t, o) { window.__meldungen.push(t + ' | ' + (o && o.body)); }; window.Notification.permission = 'granted'; window.Notification.requestPermission = async () => 'granted';
    if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.28', besitzer: true, anbieter: 'gemini', geminiSchluessel: 'T', geminiModell: 'gemini-2.5-flash' }, depot: { hinweisGesehen: true, finnhubSchluessel: 'FH' } })); }
  });
  p.on('dialog', async d => { if (d.type() === 'prompt') await d.accept(d.defaultValue()); else await d.accept(); });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);
  await p.click('#tabs button[data-tab=depot]'); await p.waitForTimeout(600);

  // 1. Ohne Geld einschalten → Hinweis
  await p.click('#yuh-an'); await p.waitForTimeout(200);
  console.log('1 ohne Geld:', await p.isChecked('#yuh-an'), await p.textContent('#toast'));
  // 2. Geld eintragen, einschalten
  await p.fill('#yuh-geld', '100'); await p.press('#yuh-geld', 'Tab'); await p.check('#yuh-an'); await p.waitForTimeout(300);
  console.log('2 an:', await p.evaluate(() => JSON.stringify({ an: yuh().an, geld: yuh().bargeld })));
  // 3. Selbstständige Runde: KI will 0.5 NVDA (50 $) → zu gross, dann 0.15 (15 $) → Vorschlag
  antworten = [call('order_aufgeben', { symbol: 'NVDA', seite: 'kauf', anzahl: 0.5, zuversicht: 6, begruendung: 'Momentum' }), call('order_aufgeben', { symbol: 'NVDA', seite: 'kauf', anzahl: 0.15, zuversicht: 6, begruendung: 'Momentum' }), text('Entscheidung: Kauf NVDA für 15 $ | Zuversicht: 6/10 | Grund: Momentum')]; n = 0;
  await p.evaluate(async () => { autoEinstellungen().an = true; await autoRunde(true); });
  console.log('3 Runde:', await p.evaluate(() => JSON.stringify({ protokoll: autoEinstellungen().protokoll.slice(-1)[0].text, vorschlaege: yuhOffen().map(v => v.seite + ' ' + v.anzahl + ' ' + v.symbol + ' stop ' + v.stop), papier: Object.keys(depot().positionen), meldungen: window.__meldungen })));
  await p.evaluate(() => Depot.zeigen()); await p.waitForTimeout(600);
  await (await p.$('#yuh-karte')).screenshot({ path: __dirname + '/shots/yuh-vorschlag.png' });
  // 4. Gekauft bestätigen (Prompt-Standardwerte)
  await p.click('#yuh-vorschlaege [data-a=ja]'); await p.waitForTimeout(400);
  console.log('4 gekauft:', await p.evaluate(() => JSON.stringify({ pos: yuh().positionen, geld: yuh().bargeld })));
  // 5. Kurs fällt unter den Stop → Verkaufsvorschlag
  preis = 90; await p.evaluate(async () => { await yuhPruefen(); });
  console.log('5 Stop:', await p.evaluate(() => JSON.stringify({ offen: yuhOffen().map(v => v.seite + ' ' + v.anzahl + ' ' + v.symbol + ' | ' + v.grund), meldung: window.__meldungen.slice(-1) })));
  await p.evaluate(() => Depot.zeigen()); await p.waitForTimeout(400);
  await p.click('#yuh-vorschlaege [data-a=ja]'); await p.waitForTimeout(400);
  console.log('  verkauft:', await p.evaluate(() => JSON.stringify({ pos: Object.keys(yuh().positionen), geld: yuh().bargeld, verlauf: yuh().verlauf.map(x => x.symbol + ' ' + x.ergebnis) })), await p.textContent('#yuh-ergebnis'));
  // 6. „Gibt es bei Yuh nicht“ und Ablauf nach 30 Min.
  preis = 100;
  const r6 = await p.evaluate(async () => {
    const a = await yuhVorschlag('TSM', 'kauf', 0.01, 'Test', 6, 'ki'); const v = yuhOffen().find(x => x.symbol === 'TSM');
    yuhAblehnen(v.id, true); const b2 = await yuhVorschlag('TSM', 'kauf', 0.01, 'Test', 6, 'ki');
    const c = await yuhVorschlag('AAPL', 'kauf', 0.1, 'Test', 6, 'ki'); yuh().vorschlaege.find(x => x.symbol === 'AAPL' && x.status === 'offen').zeit = new Date(Date.now() - 31 * 60000).toISOString();
    const offen = yuhOffen().length; const d2 = await yuhVorschlag('MSFT', 'verkauf', 1, 'x', null, 'ki');
    return { a: a.text.slice(0, 40), nichtBeiYuh: b2.text, abgelaufenOffen: offen, leerverkauf: d2.text };
  });
  console.log('6:', JSON.stringify(r6));
  // 7. Mentor (ohne Runde) im Yuh-Modus: Vorschlag statt Papierkauf, Kontext enthält Yuh
  console.log('7 Kontext:', await p.evaluate(() => depotKurzFuerKi().slice(-330)));
  console.log('Fehler:', err);
  await b.close();
})();
