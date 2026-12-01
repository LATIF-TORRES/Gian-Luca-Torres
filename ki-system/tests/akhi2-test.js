const { chromium } = require('playwright');
const fs = require('fs');
const S = __dirname, DL = S + '/downloads';
fs.mkdirSync(DL, { recursive: true });
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
const gtext = t => sse({ candidates: [{ content: { role: 'model', parts: [{ text: t }] }, finishReason: 'STOP' }] });
const ant = (typ, d) => 'event: ' + typ + '\ndata: ' + JSON.stringify(Object.assign({ type: typ }, d)) + '\n\n';

(async () => {
  const b = await chromium.launch();
  // PDF zum Hochladen erzeugen
  const pg = await b.newPage();
  await pg.setContent('<h1>Testplan Halal Shop</h1><p>Wir verkaufen Gebetsteppiche online mit TWINT.</p>');
  await pg.pdf({ path: DL + '/test.pdf' }); await pg.close();
  fs.writeFileSync(DL + '/notiz.txt', 'Idee: Nasheed-Kurs fuer Anfaenger.\nPreis 49 CHF.');

  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  const p = await ctx.newPage(); const err = [], anfragen = { claude: [], gemini: [], geminiStream: [], openai: [], lokal: [] };
  p.on('pageerror', e => err.push(String(e)));
  await p.route('https://cdn.jsdelivr.net/npm/@anthropic-ai/**', r => r.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(S + '/sdk/sdk.esm.js') }));
  await p.route('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/*', r => r.fulfill({ contentType: 'application/javascript', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(S + '/pdfjs/node_modules/pdfjs-dist/build/' + r.request().url().split('/').pop()) }));
  await p.route('https://api.anthropic.com/**', r => {
    anfragen.claude.push(JSON.parse(r.request().postData()));
    const body = ant('message_start', { message: { id: 'm1', type: 'message', role: 'assistant', content: [], model: 'claude-opus-5-5', stop_reason: null, usage: { input_tokens: 5, output_tokens: 0 } } }) +
      ant('content_block_start', { index: 0, content_block: { type: 'text', text: '' } }) + ant('content_block_delta', { index: 0, delta: { type: 'text_delta', text: 'Claude: Starte mit einer Mitgliedschaft fuer 29 CHF.' } }) +
      ant('content_block_stop', { index: 0 }) + ant('message_delta', { delta: { stop_reason: 'end_turn' }, usage: { output_tokens: 9 } }) + ant('message_stop', {});
    return r.fulfill({ status: 200, headers: { 'content-type': 'text/event-stream', 'access-control-allow-origin': '*' }, body });
  });
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    const u = r.request().url();
    if (u.includes(':generateContent')) { anfragen.gemini.push(r.request().postDataJSON()); return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ text: 'Gemini: Nutze Digistore24 und eine E-Mail-Folge.' }] } }] }) }); }
    if (u.includes('streamGenerateContent')) { anfragen.geminiStream.push(r.request().postDataJSON()); return r.fulfill({ status: 200, contentType: 'text/event-stream', body: gtext('Beste Antwort: Mitgliedschaft fuer 29 CHF plus E-Mail-Folge.\n\nRat der KIs: alle einig.') }); }
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
  });
  await p.route('https://api.openai.com/**', r => {
    const u = r.request().url();
    if (u.endsWith('/models')) return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ data: [{ id: 'gpt-4o' }, { id: 'gpt-5.1' }, { id: 'gpt-5.1-mini' }, { id: 'gpt-5' }] }) });
    anfragen.openai.push(JSON.parse(r.request().postData()));
    return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ choices: [{ message: { content: 'ChatGPT: Baue zuerst ein Lead-Magnet.' } }] }) });
  });
  await p.route('http://127.0.0.1:11434/**', r => {
    const u = r.request().url();
    if (u.endsWith('/api/tags')) return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ models: [{ name: 'qwen3:8b' }] }) });
    const k = JSON.parse(r.request().postData()); anfragen.lokal.push(k);
    if (k.stream !== false) return r.fulfill({ status: 200, contentType: 'application/x-ndjson', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ message: { role: 'assistant', content: 'Beste Antwort: Mitgliedschaft fuer 29 CHF plus E-Mail-Folge.' }, done: false }) + '\n' + JSON.stringify({ message: { role: 'assistant', content: '' }, done: true }) + '\n' });
    return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ message: { content: '<think>x</think>Lokal: Automatisiere mit Make.' } }) });
  });
  await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.addInitScript(() => {
    window.print = () => { window.__gedruckt = (window.__gedruckt || 0) + 1; };
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [], speaking: false, cancel() {}, speak(u) { setTimeout(() => u.onend && u.onend(), 10); }, onvoiceschanged: null } });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.24', anbieter: 'gemini', geminiSchluessel: 'G', geminiModell: 'gemini-2.5-flash', schluessel: 'sk-ant-test', modell: 'claude-opus-5-5', openaiSchluessel: 'sk-oa', lokalModell: 'qwen3:8b', akhiRat: true } })); }
  });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1200);
  await p.click('.akhi-start'); await p.waitForTimeout(500);

  // 1. Export eines Moduls in alle Formate
  await p.click('.akhi-modul[data-id=cashflow]'); await p.waitForTimeout(300);
  const dateien = [];
  for (const f of ['docx', 'txt']) {
    const [d] = await Promise.all([p.waitForEvent('download'), p.selectOption('#akhi-arbeit .export-wahl', f)]);
    const ziel = DL + '/' + d.suggestedFilename(); await d.saveAs(ziel); dateien.push(d.suggestedFilename() + ' ' + fs.statSync(ziel).size + 'B');
  }
  await p.selectOption('#akhi-arbeit .export-wahl', 'pdf'); await p.waitForTimeout(200);
  console.log('1 Export:', dateien.join(' | '), '| PDF gedruckt:', await p.evaluate(() => window.__gedruckt));

  // 2. Hochladen: die eben erzeugte .docx, ein PDF und eine Textdatei
  await p.setInputFiles('#akhi-datei', [DL + '/Automatisierter Cashflow.docx', DL + '/test.pdf', DL + '/notiz.txt']);
  await p.waitForTimeout(4000);
  console.log('2 Upload:', JSON.stringify(await p.evaluate(() => Z.dokumente.map(d => d.titel + ' [' + d.art + '] ' + d.inhalt.replace(/\s+/g, ' ').slice(0, 70)))));
  console.log('  Toast:', await p.textContent('#toast'));

  // 3. Rat der KIs
  await p.fill('#akhi-eingabe', 'Wie komme ich auf 3000 CHF automatisierten Cashflow pro Monat?'); await p.click('#akhi-form .senden');
  await p.waitForTimeout(9000);
  console.log('DEBUG stream', anfragen.geminiStream.length, 'lokal', JSON.stringify(anfragen.lokal.map(x=>x.messages.map(m=>m.role+':'+String(m.content).slice(0,40)))), 'status', await p.textContent('#akhi-status'));
  const haupt = anfragen.lokal[anfragen.lokal.length - 1];
  const hauptText = haupt ? JSON.stringify(haupt.messages.slice(-1)) : '';
  console.log('3 Rat:', JSON.stringify({ aktionen: await p.textContent('#akhi-aktionen'), antwort: (await p.textContent('#akhi-antwort')).slice(0, 80),
    anzahl: { claude: anfragen.claude.length, gemini: anfragen.gemini.length, openai: anfragen.openai.length, lokal: anfragen.lokal.length },
    wissenBeiHaupt: hauptText.includes('<wissen>') && hauptText.includes('Automatisierter Cashflow'), wissenBeiRat: JSON.stringify(anfragen.gemini[0] || {}).includes('<wissen>'), hauptEnthaeltRat: hauptText.includes('rat_der_kis') && hauptText.includes('Lokal: Automatisiere') && !hauptText.includes('<think>'),
    claudeAnfrage: anfragen.claude[0] ? { model: anfragen.claude[0].model, effort: anfragen.claude[0].output_config, fallbacks: anfragen.claude[0].fallbacks, thinking: anfragen.claude[0].thinking, tools: anfragen.claude[0].tools } : null,
    openaiModell: anfragen.openai[0] && anfragen.openai[0].model, lokalThink: anfragen.lokal[0] && anfragen.lokal[0].think }));
  console.log('Fehler:', err);
  await b.close();
})();
