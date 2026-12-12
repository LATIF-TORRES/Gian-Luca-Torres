const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1200, height: 800 } }); const err = [];
  await ctx.route('http://127.0.0.1:11434/**', r => r.abort()); await ctx.route('https://raw.githubusercontent.com/**', r => r.abort());
  const A = await ctx.newPage(); A.on('pageerror', e => err.push('A ' + e));
  await A.goto('http://localhost:8765/index.html'); await A.waitForTimeout(800);
  console.log('A Einrichtung offen:', await A.isVisible('#einrichtung'));
  const B = await ctx.newPage(); B.on('pageerror', e => err.push('B ' + e));
  await B.goto('http://localhost:8765/index.html'); await B.waitForTimeout(800);
  await B.fill('#ein-name', 'Gian'); await B.click('#ein-spaeter'); await B.waitForTimeout(300);
  await B.evaluate(() => { Z.einstellungen.geminiSchluessel = 'SCHLUESSEL-B'; Z.einstellungen.anbieter = 'gemini'; speichern(); });
  await A.waitForTimeout(1500);
  console.log('A hat nicht überschrieben:', await B.evaluate(() => JSON.parse(localStorage.getItem('torres-ki-v1')).einstellungen.geminiSchluessel));
  await A.bringToFront(); await A.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await A.waitForTimeout(1500);
  console.log('A nach B-Einrichtung:', await A.isVisible('#einrichtung'), await A.evaluate(() => Z.einstellungen.name + ' ' + Z.einstellungen.geminiSchluessel));
  // Harter Fall: Storage-Event verpasst (z. B. angehaltene App) – alter Stand versucht zu speichern
  const C = await ctx.newPage(); await C.goto('http://localhost:8765/index.html'); await C.waitForTimeout(800);
  await C.evaluate(() => { window.addEventListener = () => {}; MEINE_REV = 'alt'; Z.einstellungen.eingerichtet = false; Z.einstellungen.geminiSchluessel = ''; speichern(); });
  await C.waitForTimeout(1200);
  console.log('Gespeichert nach altem Fenster:', await B.evaluate(() => { const z = JSON.parse(localStorage.getItem('torres-ki-v1')); return z.einstellungen.eingerichtet + ' ' + z.einstellungen.geminiSchluessel; }), '| C neu geladen:', await C.evaluate(() => Z.einstellungen.geminiSchluessel));
  // Normale Bedienung in einem Fenster speichert weiter
  await B.evaluate(() => { merken('Test-Fakt'); }); await B.waitForTimeout(1500); await B.evaluate(() => { merken('Test-Fakt 2'); }); await B.waitForTimeout(300); await B.reload(); await B.waitForTimeout(800);
  console.log('B speichert normal:', await B.evaluate(() => JSON.parse(localStorage.getItem('torres-ki-v1')).gedaechtnis.length));
  console.log('Fehler:', err); await b.close();
})();
