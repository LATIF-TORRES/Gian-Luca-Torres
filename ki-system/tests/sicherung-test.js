const { chromium, devices } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  // Gerät A: eingerichtet mit Schlüsseln und Besitzer
  let ctx = await b.newContext(Object.assign({}, devices['iPhone 14'], { acceptDownloads: true })); let p = await ctx.newPage(); const err = [];
  p.on('pageerror', e => err.push(String(e))); p.on('dialog', d => d.accept());
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.addInitScript(() => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.30', besitzer: true, geminiSchluessel: 'GEMINI-123', anbieter: 'gemini', name: 'Gian-Luca' }, depot: { finnhubSchluessel: 'FH-456', hinweisGesehen: true }, dokumente: [{ id: 'd', titel: 'Mein Plan', art: 'Konzept', inhalt: 'x', datum: '2026-11-09' }] })); } });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(900);
  const persist = await p.evaluate(async () => navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : 'n/a');
  await p.click('#tabs button[data-tab=einstellungen]'); await p.waitForTimeout(300);
  // ohne Schlüssel
  let [d] = await Promise.all([p.waitForEvent('download'), p.click('#export')]);
  const ohne = JSON.parse(fs.readFileSync(await d.path(), 'utf8'));
  // mit Schlüsseln
  await p.check('#export-schluessel');
  [d] = await Promise.all([p.waitForEvent('download'), p.click('#export')]);
  const ziel = __dirname + '/downloads/sicherung-mit.json'; await d.saveAs(ziel);
  const mit = JSON.parse(fs.readFileSync(ziel, 'utf8'));
  console.log('1 ohne Schlüssel:', JSON.stringify({ g: ohne.einstellungen.geminiSchluessel, fh: ohne.depot.finnhubSchluessel, bes: ohne.einstellungen.besitzer }), '| mit:', JSON.stringify({ g: mit.einstellungen.geminiSchluessel, fh: mit.depot.finnhubSchluessel, bes: mit.einstellungen.besitzer }), '| persist angefragt:', persist);
  await ctx.close();
  // Gerät B (frisch): Sicherung laden
  ctx = await b.newContext(devices['iPhone 14']); p = await ctx.newPage();
  p.on('pageerror', e => err.push(String(e)));
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.addInitScript(() => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.30' } })); } });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(900);
  await p.click('#tabs button[data-tab=einstellungen]'); await p.waitForTimeout(300);
  await p.setInputFiles('#import', ziel); await p.waitForTimeout(800);
  await p.reload(); await p.waitForTimeout(900);
  console.log('2 Nach Laden + Neustart:', JSON.stringify(await p.evaluate(() => ({ g: Z.einstellungen.geminiSchluessel, fh: depot().finnhubSchluessel, bes: Z.einstellungen.besitzer, dok: Z.dokumente.map(x => x.titel), depotTab: !!document.querySelector('#tabs button[data-tab=depot]').offsetParent }))), err);
  await b.close();
})();
