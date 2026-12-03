const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 860 } }); const p = await ctx.newPage(); const err = [], anfragen = [];
  p.on('pageerror', e => err.push(String(e)));
  await p.route('https://raw.githubusercontent.com/**', r => r.abort()); await p.route('https://generativelanguage.googleapis.com/**', r => r.abort());
  await p.route('http://127.0.0.1:11434/**', r => {
    const u = r.request().url(), h = { 'access-control-allow-origin': '*' };
    if (u.endsWith('/api/tags')) return r.fulfill({ status: 200, contentType: 'application/json', headers: h, body: JSON.stringify({ models: [{ name: 'qwen3:8b' }, { name: 'hermes3:8b' }] }) });
    const k = JSON.parse(r.request().postData()); anfragen.push({ model: k.model, think: k.think, tools: (k.tools || []).length, stream: k.stream });
    if (/hermes/.test(k.model) && k.think !== undefined) return r.fulfill({ status: 400, contentType: 'application/json', headers: h, body: JSON.stringify({ error: '"hermes3:8b" does not support thinking' }) });
    if (k.stream === false) return r.fulfill({ status: 200, contentType: 'application/json', headers: h, body: JSON.stringify({ message: { content: 'Hermes im Rat.' } }) });
    return r.fulfill({ status: 200, contentType: 'application/x-ndjson', headers: h, body: JSON.stringify({ message: { role: 'assistant', content: 'Salam, hier antwortet Hermes.\n\n>> Erstelle mir den Marketingplan' }, done: false }) + '\n' + JSON.stringify({ message: { role: 'assistant', content: '' }, done: true }) + '\n' });
  });
  await p.addInitScript(() => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.29', anbieter: 'lokal', anbieterManuell: true, lokalModell: 'qwen3:8b' } })); } });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);
  console.log('1 Übernommen:', await p.evaluate(() => Z.einstellungen.lokalModell), '|', (await p.textContent('#toast')).slice(0, 70));
  await p.click('#tabs button[data-tab=chat]'); await p.fill('#frage', 'Wie starte ich?'); await p.press('#frage', 'Enter'); await p.waitForTimeout(2000);
  console.log('2 Anfragen:', JSON.stringify(anfragen), '| Antwort:', (await p.textContent('.blase.ki .md')).slice(0, 40), '| Knopf:', await p.$$eval('.blase.ki .vorschlag', x => x.length));
  await p.click('#tabs button[data-tab=einstellungen]'); await p.waitForTimeout(300);
  console.log('3 Auswahl:', JSON.stringify(await p.$$eval('#e-lokal-modell option', o => o.map(x => x.textContent))), '|', await p.textContent('#lokal-status'));
  console.log('4 Rat-Teilnehmer:', await p.evaluate(async () => { const t = await ratLokal('Test'); return t; }));
  await p.reload(); await p.waitForTimeout(1200);
  console.log('5 Kein zweites Mal:', await p.evaluate(() => Z.einstellungen.lokalModell), JSON.stringify((await p.textContent('#toast')).slice(0, 30)));
  console.log('Fehler:', err); await b.close();
})();
