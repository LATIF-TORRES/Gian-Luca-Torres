// Autopilot (5.24): fällige Prüfungen nach Uhrzeit, Morgen-/Abendprüfung übernimmt Merkliste, Lehre und Einstellungen
// in festen Grenzen, keine Orders während der Prüfung, Testphase mit Auswertung, Hintergrund-Fenster (#autopilot)
// schliesst sich, wenn A&T schon offen ist. Das KI-Gehirn wird simuliert.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext();
  let antworten = [], n = 0;
  await ctx.route('http://localhost:8765/abo/**', r => {
    const u = new URL(r.request().url()), json = o => r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(o) });
    if (u.pathname === '/abo/ping') return json({ ok: true });
    if (u.pathname === '/abo/besitzer') return json({ besitzer: true });
    if (u.pathname === '/abo/kurs') return json({ c: 100, d: 2, dp: 2, h: 101, l: 98, o: 99, pc: 98, t: Math.floor(Date.now() / 1000) });
    if (u.pathname === '/abo/firma') return json({ name: 'Test', finnhubIndustry: 'Technology', ticker: u.searchParams.get('symbol') });
    if (u.pathname === '/abo/start') return json({ ok: true, id: 'j' + n });
    if (u.pathname === '/abo/status') return json({ fertig: true, ok: true, text: antworten[Math.min(n++, antworten.length - 1)] || '' });
    return json({ ok: true });
  });
  await ctx.route('http://127.0.0.1:11434/**', r => r.abort()); await ctx.route('https://raw.githubusercontent.com/**', r => r.abort());
  await ctx.addInitScript(() => { if (!localStorage.getItem('torres-ki-v1')) localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.26', besitzer: true, anbieter: 'abo', anbieterManuell: true }, depot: { hinweisGesehen: true, finnhubSchluessel: 'KI-GEHIRN' } })); });
  const p = await ctx.newPage(); const err = [];
  p.on('pageerror', e => err.push(String(e))); p.on('dialog', d => d.accept());
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(2000);

  // 1 Fällig nach Uhrzeit (Schweizer Zeit im Test-Browser = Rechnerzeit; Winter: NY = CH − 6 h)
  let r = await p.evaluate(() => {
    const t = s => { const p = pilot(); p.morgen = ''; p.abend = ''; return pilotFaellig(new Date(s)); };
    return { di0730: t('2026-12-01T07:30:00+01:00'), di1600: t('2026-12-01T16:00:00+01:00'), di2210: t('2026-12-01T22:10:00+01:00'),
      mi0500: t('2026-12-02T05:30:00+01:00'), sa0900: t('2026-12-05T09:00:00+01:00'), di0300: t('2026-12-01T03:00:00+01:00') };
  });
  console.log('1 Fällig:', JSON.stringify(r), '(erwartet morgen, morgen, abend, morgen, "", "")');

  // 2 Plan starten: Testphase beginnt
  await p.evaluate(async () => { startkapitalSetzen(10000, true); await planStarten(60); });
  r = await p.evaluate(() => ({ an: autoEinstellungen().an, test: depot().test, text: testText() }));
  console.log('2 Testphase:', JSON.stringify(r));

  // 3 Morgenprüfung: KI will kaufen (abgelehnt), liefert Merkliste, Lehre, Einstellungen (ausserhalb der Grenzen wird ignoriert)
  antworten = ['<werkzeug>{"name":"order_aufgeben","input":{"symbol":"NVDA","seite":"kauf","anzahl":2,"zuversicht":9}}</werkzeug>',
    'Merkliste: NVDA, JPM, AAPL, XYZFAKE\nPlan: Nur kaufen, wenn NVDA über dem Hoch von gestern bleibt.\nLehre: Keine Käufe in der ersten halben Stunde.\nEinstellungen: {"zuversicht": 6, "maxTrades": 9, "intervall": 15}'];
  n = 0;
  r = await p.evaluate(async () => {
    const vorher = Object.keys(depot().positionen).length;
    const u = await pilotPruefung('morgen');
    const a = autoEinstellungen();
    return { u, positionenGleich: Object.keys(depot().positionen).length === vorher, nvda: !!depot().positionen.NVDA, zuversicht: a.zuversicht, maxTrades: a.maxTrades, intervall: a.intervall,
      morgen: pilot().morgen === heuteISO(), protokoll: a.protokoll.slice(-1)[0].text, frage: autoFrage().includes('Merkliste aus der letzten Prüfung') };
  });
  console.log('3 Morgenprüfung:', JSON.stringify(r));

  // 4 Abendprüfung: Tageswert wird festgehalten
  antworten = ['Merkliste: keine\nPlan: Morgen vorsichtig.\nLehre: keine neue\nEinstellungen: {"zuversicht": 7, "maxTrades": 2, "intervall": 30}']; n = 0;
  r = await p.evaluate(async () => { await pilotPruefung('abend'); return { tage: depot().test.tage.length, merkliste: pilot().merkliste, lehren: pilot().lehren.length, zuversicht: autoEinstellungen().zuversicht, abend: pilot().abend === heuteISO() }; });
  console.log('4 Abendprüfung:', JSON.stringify(r));

  // 5 Auswertung nach 21 Tagen (simuliert): Gewinn, aber zu wenig Trades → nicht bereit
  r = await p.evaluate(() => { const t = depot().test; t.start = '2026-11-01'; t.tage.push({ datum: '2026-11-20', wert: t.wert * 1.05, etf: t.etf * 1.02 }); const a = testAuswertung(), x = testText(); t.tage.pop(); return { fertig: a.fertig, bereit: a.bereit, text: x }; });
  console.log('5 Auswertung:', JSON.stringify(r));

  // 6 Start-Karte zeigt Autopilot und Testphase
  await p.click('#tabs button[data-tab=depot]'); await p.waitForTimeout(500);
  r = await p.evaluate(() => [...document.querySelectorAll('#start-status li')].map(li => li.textContent.slice(1, 90)));
  console.log('6 Start-Karte:', JSON.stringify(r));
  await p.screenshot({ path: __dirname + '/shots/autopilot-karte.png', fullPage: false });

  // 7 Hintergrund-Fenster, während A&T offen ist: schliesst sich selbst
  const p2 = await ctx.newPage(); const err2 = [];
  p2.on('pageerror', e => err2.push(String(e)));
  let zu = false; p2.on('close', () => { zu = true; });
  await p2.goto('http://localhost:8765/index.html#autopilot'); await p2.waitForTimeout(4000);
  console.log('7 Autopilot bei offener App:', { titel: zu ? '(zu)' : await p2.title(), geschlossen: zu, ende: await p.evaluate(() => localStorage.getItem('aundt-pilot-ende')) }, err2);

  // 8 Hintergrund-Fenster allein: bleibt offen, solange etwas zu tun ist; App öffnen → es schliesst sich
  await p.close();
  const p3 = await ctx.newPage(); let zu3 = false; p3.on('close', () => { zu3 = true; });
  await p3.goto('http://localhost:8765/index.html#autopilot'); await p3.waitForTimeout(6000);
  const st = await p3.evaluate(() => ({ titel: document.title, kann: pilotKannSchliessen(), boerse: boerseOffen(), proto: autoEinstellungen().protokoll.slice(-2).map(x => x.text.slice(0, 60)) }));
  const p4 = await ctx.newPage(); await p4.goto('http://localhost:8765/index.html'); await p4.waitForTimeout(3500);
  console.log('8 Autopilot allein:', JSON.stringify(st), '| nach App-Start geschlossen:', zu3);
  // 9 Neues Depot, nur das Hintergrund-Fenster: startet den Plan selbst (50 % ETFs) und die Testphase
  const ctx2 = await b.newContext();
  await ctx2.route('http://localhost:8765/abo/**', r => { const u = new URL(r.request().url()), json = o => r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(o) });
    if (u.pathname === '/abo/kurs') return json({ c: 50, d: 1, dp: 1, h: 51, l: 49, o: 50, pc: 49, t: Math.floor(Date.now() / 1000) }); if (u.pathname === '/abo/besitzer') return json({ besitzer: true }); if (u.pathname === '/abo/status') return json({ fertig: true, ok: true, text: 'Merkliste: keine' }); return json({ ok: true, id: 'x' }); });
  await ctx2.route('http://127.0.0.1:11434/**', r => r.abort()); await ctx2.route('https://raw.githubusercontent.com/**', r => r.abort());
  await ctx2.addInitScript(() => { if (!localStorage.getItem('torres-ki-v1')) localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.26', anbieter: 'abo', anbieterManuell: true }, depot: { hinweisGesehen: true } })); });
  const p5 = await ctx2.newPage(); p5.on('pageerror', e => err.push(String(e)));
  await p5.goto('http://localhost:8765/index.html#autopilot'); await p5.waitForTimeout(9000);
  console.log('9 Autopilot startet Plan:', JSON.stringify(await p5.evaluate(() => ({ besitzer: istBesitzer(), an: autoEinstellungen().an, kern: kernPositionen(), test: !!depot().test, proto: autoEinstellungen().protokoll.map(x => x.text.slice(0, 50)) }))));
  console.log('Fehler:', err, err2);
  await b.close();
})();
