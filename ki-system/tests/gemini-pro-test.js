const { chromium, devices } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
const text = t => sse({ candidates: [{ content: { role: 'model', parts: [{ text: t }] }, finishReason: 'STOP' }] });
const call = (name, args) => sse({ candidates: [{ content: { role: 'model', parts: [{ functionCall: { name, args } }] }, finishReason: 'STOP' }] });
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(devices['iPhone 14']); const p = await ctx.newPage(); const err = [];
  p.on('pageerror', e => err.push(String(e)));
  const stream = [], einfach = []; let antworten = [], n = 0, proLimit = false;
  const entwurf = '# Businessplan Sneaker\n\n## Zusammenfassung\n' + 'Wir verkaufen Sneaker. '.repeat(40) + '\n\n| Posten | CHF |\n|---|---|\n| Start | 300 |';
  const besser = '# Businessplan Sneaker-Reselling Zürich\n\n## 1. Zusammenfassung\n' + 'Verbessert und nachgerechnet. '.repeat(45) + '\n\n## 6. Zahlen\n| Posten | CHF |\n|---|---|\n| Start | 300 |\n| Break-even | 7 Paare |';
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    const u = r.request().url(); const m = (u.match(/models\/([^:?]+)/) || [])[1];
    if (u.includes('streamGenerateContent')) { const k = r.request().postDataJSON(); stream.push({ m, max: k.generationConfig.maxOutputTokens, sys: k.contents.slice(-1)[0].parts.map(x => x.text || '').join('').includes('PROFI-STANDARD') || JSON.stringify(k.contents).includes('PROFI-STANDARD') });
      if (proLimit && /pro/.test(m)) return r.fulfill({ status: 429, contentType: 'application/json', body: JSON.stringify({ error: { message: 'Quota exceeded', details: [] } }) });
      return r.fulfill({ status: 200, contentType: 'text/event-stream', body: antworten[Math.min(n++, antworten.length - 1)] }); }
    if (u.includes(':generateContent')) { const k = r.request().postDataJSON(); einfach.push({ m, standard: k.contents[0].parts[0].text.includes('PROFI-STANDARD') });
      return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ text: '```markdown\n' + besser + '\n```' }] } }] }) }); }
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [
      { name: 'models/gemini-2.5-flash-lite', supportedGenerationMethods: ['generateContent'] }, { name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-2.5-pro', supportedGenerationMethods: ['generateContent'] }, { name: 'models/gemini-3-pro-preview', supportedGenerationMethods: ['generateContent'] } ] }) });
  });
  await p.addInitScript(() => {
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [], speaking: false, cancel() {}, speak(u) { setTimeout(() => u.onend && u.onend(), 10); }, onvoiceschanged: null } });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.21', anbieter: 'gemini', geminiSchluessel: 'G', geminiModell: 'gemini-2.5-flash-lite' } })); }
  });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1200);
  console.log('0 Altes Lite zurückgesetzt:', JSON.stringify(await p.evaluate(() => Z.einstellungen.geminiModell)));
  // Mentor, einfache Frage → Flash
  antworten = [text('Hallo!')]; n = 0;
  await p.click('#tabs button[data-tab=chat]'); await p.fill('#frage', 'Hallo, wie gehts?'); await p.press('#frage', 'Enter'); await p.waitForTimeout(1200);
  // Mentor, Businessplan → Pro + Standard
  antworten = [text('Hier ist der Plan.')]; n = 0;
  await p.fill('#frage', 'Erstelle mir einen Businessplan für Sneaker-Reselling'); await p.press('#frage', 'Enter'); await p.waitForTimeout(1200);
  console.log('1 Mentor:', JSON.stringify(stream));
  // Akhi: Dokument erstellen → zweite Prüfrunde
  stream.length = 0; antworten = [call('dokument_erstellen', { titel: 'Businessplan Sneaker', art: 'Businessplan', inhalt: entwurf }), text('Salam, Plan gespeichert.')]; n = 0;
  await p.click('.akhi-start'); await p.waitForTimeout(400);
  await p.fill('#akhi-eingabe', 'Mach mir einen Businessplan'); await p.click('#akhi-form .senden'); await p.waitForTimeout(2500);
  console.log('2 Akhi:', JSON.stringify(stream), '| Prüfrunde:', JSON.stringify(einfach), '| Aktionen:', (await p.textContent('#akhi-aktionen')).slice(0, 140));
  console.log('  Dokument:', JSON.stringify(await p.evaluate(() => Z.dokumente.map(d => d.titel + ' | ' + d.inhalt.slice(0, 50)))));
  // Pro-Limit erreicht → Flash
  stream.length = 0; proLimit = true; antworten = [text('Antwort von Flash.')]; n = 0;
  await p.fill('#akhi-eingabe', 'Analysiere meine Strategie'); await p.click('#akhi-form .senden'); await p.waitForTimeout(4000);
  console.log('3 Pro erschöpft:', JSON.stringify(stream.map(s => s.m)), '|', (await p.textContent('#akhi-antwort')).slice(0, 40));
  // Einstellungen: Modellliste
  await p.click('#akhi-zu'); await p.click('#tabs button[data-tab=einstellungen]'); await p.waitForTimeout(300);
  await p.evaluate(() => document.querySelector('#modelle-laden').click()); await p.waitForTimeout(800);
  console.log('4 Auswahl:', JSON.stringify(await p.$$eval('#e-gemini-modell option', o => o.map(x => x.textContent))), '| gewählt:', JSON.stringify(await p.inputValue('#e-gemini-modell')));
  console.log('Fehler:', err); await b.close();
})();
