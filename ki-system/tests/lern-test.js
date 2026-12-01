const { chromium, devices } = require('playwright');
const sse = obj => 'data: ' + JSON.stringify(obj) + '\n\n';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext(devices['iPhone 14']); const p = await ctx.newPage(); const err = []; const lernAnfragen = [], haupt = [];
  p.on('pageerror', e => err.push(String(e)));
  let antwortText = 'Antwort: Starte mit 5 Sneakern.';
  p.on('dialog', d => d.type() === 'prompt' ? d.accept('Antworte kürzer und rechne immer in CHF') : d.accept());
  await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
  await p.route('https://generativelanguage.googleapis.com/**', r => {
    const u = r.request().url();
    if (u.includes(':generateContent')) {
      lernAnfragen.push(r.request().postDataJSON());
      return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ text: '```json\n{"fakten":["Will mit Sneaker-Reselling in Zürich starten.","Hat 300 CHF Startkapital."],"regeln":["Nenne Beträge immer in CHF."],"zusammenfassung":"Reselling-Plan besprochen, Nische Sneaker gewählt. Offen: erste 5 Paare einkaufen."}\n```' }] } }] }) });
    }
    if (u.includes('streamGenerateContent')) { haupt.push(r.request().postDataJSON()); return r.fulfill({ status: 200, contentType: 'text/event-stream', body: sse({ candidates: [{ content: { role: 'model', parts: [{ text: antwortText }] }, finishReason: 'STOP' }] }) }); }
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }) });
  });
  const gestern = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  await p.addInitScript(([gestern]) => {
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [], speaking: false, cancel() {}, speak(u) { setTimeout(() => u.onend && u.onend(), 10); }, onvoiceschanged: null } });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    const m = (role, t) => role === 'user' ? { role: 'user', parts: [{ text: '<kontext>\nGEHEIM\n</kontext>' }, { text: t }] } : { role: 'model', parts: [{ text: t }] };
    if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({
      einstellungen: { eingerichtet: true, gesehenVersion: '5.28', anbieter: 'gemini', geminiSchluessel: 'G', geminiModell: 'gemini-2.5-flash' },
      chats: [{ id: 'c1', titel: 'Reselling', datum: '2026-11-10', anbieter: 'gemini', modus: 'stratege', nachrichten: [m('user', 'Ich will Sneaker in Zürich verkaufen, habe 300 CHF.'), m('model', 'Gute Idee, starte mit gefragten Modellen.'), m('user', 'Bitte in CHF rechnen, nicht Euro.'), m('model', 'Klar, alles in CHF.')] }],
      lernen: { stand: { datum: gestern, verarbeitet: {} } } })); }
  }, [gestern]);
  await p.goto('http://localhost:8765/index.html');
  await p.waitForTimeout(7500); // automatischer Rückblick nach 6 Sekunden
  const nachStart = await p.evaluate(() => ({ fakten: Z.gedaechtnis.map(g => g.text), regeln: lernDaten().regeln.map(r => r.text), rueckblick: lernDaten().rueckblicke.map(r => r.text), stand: lernDaten().stand }));
  console.log('1 Automatisch beim Start:', JSON.stringify(nachStart), '| Toast:', (await p.textContent('#toast')).slice(0, 80));
  const lernText = JSON.stringify(lernAnfragen[0] || {});
  console.log('  Lern-Anfrage enthält Gespräch:', lernText.includes('Sneaker in Zürich'), '| ohne Kontext-Block:', !lernText.includes('GEHEIM'));
  console.log('2 Gleich nochmal fällig?', await p.evaluate(() => rueckblickFaellig()));
  // Kontext für die nächste Frage
  console.log('3 Kontext:', await p.evaluate(() => { const k = kontextFuerKi(); return { regel: k.includes('Nenne Beträge immer in CHF'), rueckblick: k.includes('Nische Sneaker'), fakt: k.includes('300 CHF Startkapital') }; }));
  // Akhi: Frage, dann 👎 mit Begründung
  await p.click('.akhi-start'); await p.waitForTimeout(400);
  await p.fill('#akhi-eingabe', 'Wie viele Paare soll ich kaufen?'); await p.click('#akhi-form .senden'); await p.waitForTimeout(1200);
  const fbSichtbar = await p.isVisible('#akhi-feedback');
  await p.click('#akhi-feedback [data-gut="0"]'); await p.waitForTimeout(300);
  console.log('4 Akhi 👎:', fbSichtbar, '|', await p.textContent('#toast'), '| Regeln:', JSON.stringify(await p.evaluate(() => lernDaten().regeln.map(r => r.text))));
  console.log('  Gedächtnis-Zeile:', await p.textContent('#akhi-gedaechtnis'));
  // nächste Frage enthält die neue Regel
  await p.fill('#akhi-eingabe', 'Und wo verkaufe ich sie?'); await p.click('#akhi-form .senden'); await p.waitForTimeout(1200);
  console.log('5 Neue Regel in nächster Frage:', JSON.stringify(haupt[haupt.length - 1]).includes('Antworte kürzer und rechne immer in CHF'));
  // Mentor: 👍
  await p.click('#akhi-zu'); await p.click('#tabs button[data-tab=chat]'); await p.waitForTimeout(400);
  await p.evaluate(() => { Z.aktiverChat = 'c1'; speichern(); }); await p.click('#tabs button[data-tab=heute]'); await p.click('#tabs button[data-tab=chat]'); await p.waitForTimeout(300);
  const knoepfe = await p.$$('.blase.ki .gut'); await p.evaluate(() => { const k = document.querySelectorAll('.blase.ki .gut'); k[k.length - 1].click(); });
  await p.waitForTimeout(200);
  console.log('6 Mentor 👍:', knoepfe.length, 'Knöpfe |', await p.textContent('#toast'), '| Rückmeldungen:', await p.evaluate(() => lernDaten().feedback.map(f => (f.gut ? '👍 ' : '👎 ') + f.frage.slice(0, 30)).join(' / ')));
  // Ich-Seite
  await p.click('#tabs button[data-tab=einstellungen]'); await p.waitForTimeout(300);
  console.log('7 Ich: Regeln', await p.$$eval('#lernregeln li', l => l.length), '| Rückblicke', await p.$$eval('#rueckblicke li', l => l.length));
  await p.reload(); await p.waitForTimeout(800);
  console.log('8 Nach Neuladen:', JSON.stringify(await p.evaluate(() => ({ r: lernDaten().regeln.length, rb: lernDaten().rueckblicke.length, f: lernDaten().feedback.length }))), err);
  await b.close();
})();
