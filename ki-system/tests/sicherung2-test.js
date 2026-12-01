const { chromium, devices } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const S = __dirname;
  fs.writeFileSync(S + '/sich.json', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.21', name: 'Testi', anbieter: 'gemini', geminiSchluessel: 'G-123', besitzer: true }, gedaechtnis: [{ text: 'Hat 300 CHF', datum: '2026-11-01' }], lernen: { regeln: [{ text: 'In CHF', quelle: 'x' }], rueckblicke: [], feedback: [], stand: { datum: '2026-11-11', verarbeitet: {} } } }));
  const ctx = await b.newContext(devices['iPhone 14']); const p = await ctx.newPage(); const err = [];
  p.on('pageerror', e => err.push(String(e)));
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.route('https://generativelanguage.googleapis.com/**', r => r.abort());
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1000);
  console.log('1 Einrichtung offen:', await p.isVisible('#einrichtung'), '| Knopf sichtbar:', await p.isVisible('.ein-sicherung'));
  await p.screenshot({ path: S + '/shots/ein-sicherung.png' });
  await p.setInputFiles('#ein-import', S + '/sich.json'); await p.waitForTimeout(800);
  console.log('2 nach Laden:', await p.isVisible('#einrichtung'), JSON.stringify(await p.evaluate(() => ({ n: Z.einstellungen.name, k: Z.einstellungen.geminiSchluessel, b: Z.einstellungen.besitzer, r: lernDaten().regeln.length, g: Z.gedaechtnis.length, dok: Array.isArray(Z.dokumente) }))), '|', await p.textContent('#toast'));
  await p.reload(); await p.waitForTimeout(3500);
  console.log('3 nach Neuladen:', await p.isVisible('#einrichtung'), await p.evaluate(() => Z.einstellungen.name), '| Erinnerung:', (await p.textContent('#toast')).slice(0, 50));
  // Defekte Daten: Kopie wird aufgehoben
  await p.evaluate(() => localStorage.setItem('torres-ki-v1', '{kaputt')); await p.reload(); await p.waitForTimeout(800);
  console.log('4 Kopie:', await p.evaluate(() => Object.keys(localStorage).filter(k => k.includes('kopie')).map(k => localStorage.getItem(k))));
  console.log('Fehler:', err); await b.close();
})();
