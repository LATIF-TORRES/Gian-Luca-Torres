const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext(Object.assign({}, devices['iPhone 14'], { permissions: ['clipboard-read', 'clipboard-write'] }));
  const p = await ctx.newPage(); const err = [];
  p.on('pageerror', e => err.push(String(e)));
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    const key = new URL(r.request().url()).searchParams.get('key');
    if (key !== 'RICHTIG') return r.fulfill({ status: 400, contentType: 'application/json', body: '{"error":{"message":"API key not valid"}}' });
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
  });
  await p.addInitScript(() => {
    window.__geoeffnet = []; window.open = (u) => { window.__geoeffnet.push(u); return {}; };
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [], speaking: false, cancel() {}, speak(u) { setTimeout(() => u.onend && u.onend(), 10); }, onvoiceschanged: null } });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.28' } })); }
  });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(900);
  await p.click('.akhi-start'); await p.waitForTimeout(400);
  console.log('1 Hinweis ohne KI sichtbar:', await p.isVisible('#akhi-ki-hinweis'), '| Erweitert eingeklappt:', !(await p.isVisible('#akhi-openai')));
  await p.screenshot({ path: __dirname + '/shots/akhi/einfach-start.png' });
  await p.fill('#akhi-eingabe', 'Hallo'); await p.click('#akhi-form .senden'); await p.waitForTimeout(300);
  console.log('2 Frage ohne KI:', (await p.textContent('#akhi-antwort')).slice(0, 70));
  await p.click('.akhi-alternative summary');
  await p.fill('#akhi-ki-schluessel', 'FALSCH'); await p.click('#akhi-ki-form button'); await p.waitForTimeout(600);
  console.log('3 Falscher Schlüssel:', await p.textContent('#toast'), '| gespeichert:', await p.evaluate(() => Z.einstellungen.geminiSchluessel || '-'));
  await p.fill('#akhi-ki-schluessel', ' RICHTIG '); await p.click('#akhi-ki-form button'); await p.waitForTimeout(600);
  console.log('4 Richtiger Schlüssel:', JSON.stringify(await p.evaluate(() => ({ k: Z.einstellungen.geminiSchluessel, a: Z.einstellungen.anbieter }))), '| Hinweis weg:', !(await p.isVisible('#akhi-ki-hinweis')), '|', (await p.textContent('#akhi-antwort')).slice(0, 40));
  // Google Docs
  await p.click('.akhi-modul[data-id=cashflow]'); await p.waitForTimeout(300);
  console.log('5 Menü:', await p.$$eval('#akhi-arbeit .export-wahl option', o => o.map(x => x.textContent).join(' | ')));
  await p.selectOption('#akhi-arbeit .export-wahl', 'gdocs'); await p.waitForTimeout(600);
  const ablage = await p.evaluate(async () => { const items = await navigator.clipboard.read(); const t = {}; for (const it of items) for (const typ of it.types) t[typ] = (await (await it.getType(typ)).text()).slice(0, 0) + (await (await it.getType(typ)).text()).length; return t; });
  const html = await p.evaluate(async () => { const items = await navigator.clipboard.read(); return await (await items[0].getType('text/html')).text(); });
  console.log('6 Google Docs:', JSON.stringify({ geoeffnet: await p.evaluate(() => window.__geoeffnet), ablage, h1: html.includes('<h1>Automatisierter Cashflow</h1>'), tabelle: html.includes('<table'), toast: (await p.textContent('#toast')).slice(0, 60), aufA_T: p.url().includes('localhost') }));
  console.log('Fehler:', err);
  await b.close();
})();
