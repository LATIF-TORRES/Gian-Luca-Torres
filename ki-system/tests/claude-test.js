const { chromium, devices } = require('playwright');
const fs = require('fs'), S = __dirname;
const ant = (typ, d) => 'event: ' + typ + '\ndata: ' + JSON.stringify(Object.assign({ type: typ }, d)) + '\n\n';
(async () => {
  const b = await chromium.launch();
  async function seite(zustand) {
    const ctx = await b.newContext(devices['iPhone 14']); const p = await ctx.newPage(); const err = []; const anfragen = [];
    p.on('pageerror', e => err.push(String(e)));
    await p.route('https://cdn.jsdelivr.net/npm/@anthropic-ai/**', r => r.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(S + '/sdk/sdk.esm.js') }));
    await p.route('https://api.anthropic.com/**', r => {
      const key = r.request().headers()['x-api-key'], u = r.request().url();
      if (key !== 'sk-ant-RICHTIG') return r.fulfill({ status: 401, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"type":"error","error":{"type":"authentication_error","message":"invalid x-api-key"}}' });
      if (u.includes('/v1/models/')) return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ type: 'model', id: 'claude-opus-5-5', display_name: 'Claude Opus 5.5', created_at: '2026-01-01T00:00:00Z' }) });
      anfragen.push(JSON.parse(r.request().postData()));
      const body = ant('message_start', { message: { id: 'm1', type: 'message', role: 'assistant', content: [], model: 'claude-opus-5-5', stop_reason: null, usage: { input_tokens: 5, output_tokens: 0 } } }) +
        ant('content_block_start', { index: 0, content_block: { type: 'text', text: '' } }) + ant('content_block_delta', { index: 0, delta: { type: 'text_delta', text: 'Salam, Claude antwortet als Akhi.' } }) +
        ant('content_block_stop', { index: 0 }) + ant('message_delta', { delta: { stop_reason: 'end_turn' }, usage: { output_tokens: 9 } }) + ant('message_stop', {});
      return r.fulfill({ status: 200, headers: { 'content-type': 'text/event-stream', 'access-control-allow-origin': '*' }, body });
    });
    await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
    await p.addInitScript(z => {
      Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [], speaking: false, cancel() {}, speak(u) { setTimeout(() => u.onend && u.onend(), 10); }, onvoiceschanged: null } });
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
      if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', z); }
    }, JSON.stringify(zustand));
    await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(900);
    return { p, ctx, err, anfragen };
  }
  // A: Akhi-Dashboard
  let { p, ctx, err, anfragen } = await seite({ einstellungen: { eingerichtet: true, gesehenVersion: '5.25', anbieter: 'gemini' } });
  await p.click('.akhi-start'); await p.waitForTimeout(400);
  console.log('A1 Claude-Feld sichtbar, Gemini eingeklappt:', await p.isVisible('#akhi-claude-schluessel'), !(await p.isVisible('#akhi-ki-schluessel')));
  await p.fill('#akhi-claude-schluessel', 'AIza-falsch'); await p.click('#akhi-claude-form button'); await p.waitForTimeout(300);
  console.log('A2 kein Claude-Format:', await p.textContent('#toast'));
  await p.fill('#akhi-claude-schluessel', 'sk-ant-FALSCH'); await p.click('#akhi-claude-form button'); await p.waitForTimeout(1500);
  console.log('A3 falscher Schlüssel:', await p.textContent('#toast'));
  await p.fill('#akhi-claude-schluessel', 'sk-ant-RICHTIG'); await p.click('#akhi-claude-form button'); await p.waitForTimeout(1500);
  console.log('A4 richtiger Schlüssel:', JSON.stringify(await p.evaluate(() => ({ a: Z.einstellungen.anbieter, m: Z.einstellungen.modell, manuell: Z.einstellungen.anbieterManuell }))), '| Hinweis weg:', !(await p.isVisible('#akhi-ki-hinweis')));
  await p.fill('#akhi-eingabe', 'Hallo Akhi, wie starte ich?'); await p.click('#akhi-form .senden'); await p.waitForTimeout(2500);
  console.log('A5 Gespräch über Claude:', (await p.textContent('#akhi-antwort')).trim(), '| Modell:', anfragen[0] && anfragen[0].model, '| Werkzeuge:', anfragen[0] && anfragen[0].tools.map(t => t.name || t.type).join(','), err);
  await ctx.close();
  // B: Einrichtung mit Claude-Schlüssel
  ({ p, ctx, err } = await seite({ einstellungen: { gesehenVersion: '5.25' } }));
  for (let i = 0; i < 3; i++) { await p.click('#ein-weiter'); await p.waitForTimeout(150); }
  await p.fill('#ein-schluessel', 'sk-ant-RICHTIG'); await p.click('#ein-testen'); await p.waitForTimeout(1500);
  console.log('B Einrichtung:', await p.textContent('#ein-test-ergebnis'), JSON.stringify(await p.evaluate(() => ({ a: Z.einstellungen.anbieter, k: !!Z.einstellungen.schluessel }))), '| Auswahl unter Ich, erste Option:', await p.$eval('#e-anbieter option, select option[value=claude]', o => o.textContent).catch(() => '?'), err);
  await b.close();
})();
