const { chromium, devices } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
const text = t => sse({ candidates: [{ content: { role: 'model', parts: [{ text: t }] }, finishReason: 'STOP' }] });
const ANTWORT = 'Starte mit Instagram und einem Gratis-Leitfaden als Lead-Magnet.\n\n## Was dazu gehört\n1. **Marketingplan:** Ohne Funnel mit Zahlen weisst du nicht, ob 2000 CHF erreichbar sind.\n2. **Finanzplan:** Damit du siehst, ab wann es sich trägt.\n\n## Deine nächsten Schritte\n1. Heute: 3 Konkurrenz-Profile ansehen (30 Min.).\n2. Bis Freitag: Lead-Magnet in Canva erstellen.\n\n>> Erstelle mir den Marketingplan für meinen Sneaker-Shop\n>> Rechne mir den Finanzplan bis 2000 CHF pro Monat\n>> Mach mir einen kompletten Plan';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(devices['iPhone 14']); const p = await ctx.newPage(); const err = [], anfragen = [];
  p.on('pageerror', e => err.push(String(e)));
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    const u = r.request().url();
    if (u.includes('streamGenerateContent')) { anfragen.push(r.request().postDataJSON()); return r.fulfill({ status: 200, contentType: 'text/event-stream', body: text(ANTWORT) }); }
    if (u.includes(':generateContent')) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ text: '{}' }] } }] }) });
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }, { name: 'models/gemini-2.5-pro', supportedGenerationMethods: ['generateContent'] }] }) });
  });
  await p.addInitScript(() => {
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [], speaking: false, cancel() {}, speak(u) { window.__gesagt = u.text; setTimeout(() => u.onend && u.onend(), 10); }, onvoiceschanged: null } });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.28', anbieter: 'gemini', geminiSchluessel: 'G', ziel: 2000, name: 'Gian' }, dokumente: [{ id: 'd1', titel: 'Businessplan Sneaker-Reselling', art: 'Businessplan', inhalt: '# BP', datum: '2026-11-10' }] })); }
  });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1200);
  await p.click('#tabs button[data-tab=chat]'); await p.fill('#frage', 'Wie bekomme ich mehr Kunden für meinen Sneaker-Shop?'); await p.press('#frage', 'Enter'); await p.waitForTimeout(1800);
  const k = JSON.stringify(anfragen[0]);
  console.log('1 System: Regel 15', k.includes('15. Vorausdenken'), '| 16', k.includes('Deine nächsten Schritte'), '| 17', k.includes('kompletten Plan'));
  console.log('  Kontext: Plan-Stand', k.includes('Noch fehlende Kernpläne: Strategieplan, Marketingplan, Finanzplan'), '| Marketing-Standard', k.includes('PROFI-STANDARD Marketingplan'), '| Business-Standard nicht', !k.includes('PROFI-STANDARD Businessplan'));
  const knoepfe = await p.$$eval('.blase.ki .vorschlag', x => x.map(y => y.textContent));
  console.log('2 Mentor-Knöpfe:', JSON.stringify(knoepfe), '| >> sichtbar?', (await p.textContent('.blase.ki .md')).includes('>>'));
  await p.screenshot({ path: __dirname + '/shots/voraus-mentor.png', fullPage: false });
  await p.click('.blase.ki .vorschlag >> nth=0'); await p.waitForTimeout(1500);
  console.log('3 Klick schickt:', JSON.stringify(anfragen[1].contents.slice(-1)[0].parts.slice(-1)[0].text), '| Plan-Standard:', JSON.stringify(anfragen[1]).includes('PROFI-STANDARD Marketingplan'));
  await p.click('.akhi-start'); await p.waitForTimeout(400);
  await p.fill('#akhi-eingabe', 'Ich will mehr verdienen'); await p.click('#akhi-form .senden'); await p.waitForTimeout(1800);
  console.log('4 Akhi-Knöpfe:', JSON.stringify(await p.$$eval('#akhi-antwort .vorschlag', x => x.map(y => y.textContent))), '| gesprochen ohne >>:', !String(await p.evaluate(() => window.__gesagt)).includes('>>'));
  await p.screenshot({ path: __dirname + '/shots/voraus-akhi.png', fullPage: false });
  await (await p.$('#akhi-antwort .vorschlaege')).screenshot({ path: __dirname + '/shots/voraus-akhi-knoepfe.png' });
  await p.click('#akhi-antwort .vorschlag >> nth=2'); await p.waitForTimeout(1500);
  console.log('5 Akhi-Klick:', JSON.stringify(anfragen[anfragen.length - 1].contents.slice(-1)[0].parts.slice(-1)[0].text));
  console.log('Fehler:', err); await b.close();
})();
