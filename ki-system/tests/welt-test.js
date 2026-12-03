// 5.28: Welt-Handel. Kurse aller Börsen über das KI-Gehirn in USD, Handelszeiten, Kandidaten nur von offenen Börsen,
// keine Orders an geschlossenen Auslandsbörsen, Branchen-Radar. Braucht das echte KI-Gehirn (localhost:8765).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext();
  await ctx.route('http://localhost:8765/abo/**', async r => { const a = await fetch(r.request().url()); r.fulfill({ status: a.status, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: await a.text() }); });
  await ctx.route('http://127.0.0.1:11434/**', r => r.abort()); await ctx.route('https://raw.githubusercontent.com/**', r => r.abort());
  await ctx.addInitScript(() => { if (!localStorage.getItem('torres-ki-v1')) localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.30', besitzer: true, anbieter: 'abo', anbieterManuell: true }, depot: { hinweisGesehen: true, finnhubSchluessel: 'KI-GEHIRN' } })); });
  const p = await ctx.newPage(); const err = [];
  p.on('pageerror', e => err.push(String(e)));
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(3000);
  const r = await p.evaluate(async () => {
    const z = s => new Date(s);
    const aramco = await kursHolen('2222.SR', true), toyota = await kursHolen('7203.T', true), nestle = await kursHolen('NESN.SW', true);
    return {
      moeglich: ['2222.SR', '1155.KL', 'OGDC.KA', 'SBER.ME', 'AAPL'].map(s => s + ':' + kursMoeglich(s)),
      usd: [aramco, toyota, nestle].map(k => k.symbol + ' $' + k.kurs.toFixed(2) + ' (' + k.waehrung + ')'),
      sonntag0900: offeneBoersen(z('2026-12-06T09:00:00+01:00')),
      mittwoch0300: offeneBoersen(z('2026-12-02T03:00:00+01:00')),
      mittwoch1100: offeneBoersen(z('2026-12-02T11:00:00+01:00')),
      samstag: weltBoerseOffen(z('2026-12-05T12:00:00+01:00')),
      jetzt: offeneBoersenText(),
      geschlossen: (await orderAufgeben('2222.SR', 'kauf', 1, 'auto', 'x')).text.slice(0, 90),
      liste: depot().halalListe.filter(h => kursMoeglich(h.symbol)).length
    };
  });
  console.log(JSON.stringify(r, null, 1));
  // Scanner und Radar mit den jetzt offenen Börsen
  const r2 = await p.evaluate(async () => { await scannerSchritt(25); return { gescannt: Object.keys(SCANNER.daten).length, boersen: [...new Set(Object.keys(SCANNER.daten).map(boerseVon))], radar: branchenRadarText().slice(0, 300) }; });
  console.log(JSON.stringify(r2, null, 1));
  console.log('Fehler:', err);
  await b.close();
})();
