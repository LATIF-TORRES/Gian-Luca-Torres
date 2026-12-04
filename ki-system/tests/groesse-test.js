const { chromium, devices } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(devices['iPhone 14']); const p = await ctx.newPage();
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.route('https://finnhub.io/**', r => r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: '{"c":100,"dp":1,"h":101,"l":99,"pc":99}' }));
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    if (!r.request().url().includes('GenerateContent')) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
    return r.fulfill({ status: 200, contentType: 'text/event-stream', body: sse({ candidates: [{ content: { role: 'model', parts: [{ text: 'Antwort '.repeat(150) }] }, finishReason: 'STOP' }] }) });
  });
  await p.addInitScript(() => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.31', besitzer: true, anbieter: 'gemini', geminiSchluessel: 'T', geminiModell: 'gemini-2.5-flash' }, depot: { hinweisGesehen: true, finnhubSchluessel: 'FH' } })); } });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);
  const groesse = () => p.evaluate(() => { const r = {}; for (const k of Object.keys(localStorage)) r[k] = localStorage.getItem(k).length; const z = JSON.parse(localStorage.getItem('torres-ki-v1')); const t = {}; for (const k in z) t[k] = JSON.stringify(z[k]).length; return { r, t }; });
  console.log('Start', JSON.stringify(await groesse())); console.log('Depot:', await p.evaluate(() => { const d = JSON.parse(localStorage.getItem('torres-ki-v1')).depot; const t = {}; for (const k in d) t[k] = JSON.stringify(d[k]).length; return JSON.stringify(t); }));
  await p.click('#tabs button[data-tab=chat]');
  for (let i = 0; i < 4; i++) { await p.fill('#frage', 'Wie verdiene ich mit Reselling in Zürich Geld?'); await p.press('#frage', 'Enter'); await p.waitForTimeout(1500); }
  console.log('Mentor 4 Fragen', JSON.stringify(await groesse()));
  await p.click('.akhi-start'); await p.waitForTimeout(400);
  for (let i = 0; i < 4; i++) { await p.fill('#akhi-eingabe', 'Erstelle mir einen Businessplan für Digistore24'); await p.click('#akhi-form .senden'); await p.waitForTimeout(1500); }
  console.log('Akhi 4 Fragen', JSON.stringify(await groesse()));
  const vorher = await p.evaluate(() => JSON.stringify({ l: depot().halalListe, chats: Z.chats.map(c => c.nachrichten.length), ak: Z.akhiChat.nachrichten.length }));
  await p.evaluate(() => sessionStorage.setItem('x', '1')); await p.reload(); await p.waitForTimeout(1500);
  const nachher = await p.evaluate(() => JSON.stringify({ l: depot().halalListe, chats: Z.chats.map(c => c.nachrichten.length), ak: Z.akhiChat.nachrichten.length }));
  console.log('Rundreise gleich:', vorher === nachher, vorher.length, nachher.length);
  console.log('Anzeige Mentor:', (await p.evaluate(() => { const c = Z.chats[0]; return JSON.stringify(c.nachrichten[0]).slice(0, 160); })));
  // Speicher voll simulieren: Grenze 300'000 Zeichen
  const r = await p.evaluate(() => { const orig = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === 'torres-ki-v1' && v.length > 120000) { const e = new Error('QuotaExceededError'); e.name = 'QuotaExceededError'; throw e; } return orig.call(this, k, v); };
    Z.einstellungen.geminiSchluessel = 'NEU-999'; for (let i = 0; i < 40; i++) Z.akhiChat.nachrichten.push({ role: i % 2 ? 'model' : 'user', parts: [{ text: 'x'.repeat(3000) }] }); const ok = speichern();
    return { ok, ak: Z.akhiChat.nachrichten.length, chats: Z.chats.length, laenge: localStorage.getItem('torres-ki-v1').length, schluessel: JSON.parse(localStorage.getItem('torres-ki-v1')).einstellungen.geminiSchluessel, basis: JSON.parse(localStorage.getItem('torres-ki-v1-basis')).einstellungen.geminiSchluessel }; });
  console.log('Speicher voll:', JSON.stringify(r));
  // Hauptdaten weg, Basis da
  await p.evaluate(() => localStorage.removeItem('torres-ki-v1')); await p.reload(); await p.waitForTimeout(1200);
  console.log('Nur Basis:', await p.isVisible('#einrichtung'), await p.evaluate(() => Z.einstellungen.geminiSchluessel + ' ' + Z.einstellungen.besitzer + ' ' + depot().finnhubSchluessel));
  await b.close();
})();
