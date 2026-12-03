// Ende-zu-Ende: Besitzer-Modus mit „Claude über mein Abo“ und Kursen über das KI-Gehirn (ohne Finnhub-Konto, ohne KI-Schlüssel).
// Das KI-Gehirn (http://localhost:8765/abo/...) wird simuliert. Prüft: Verbindung, Kurse, Halal-Sperre, Kauf, Stop, Zeitgrenze.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  async function seite(antworten, opt = {}) {
    const p = await b.newPage(); const err = []; let n = 0; const starts = [];
    p.on('pageerror', e => err.push(String(e)));
    await p.route('http://localhost:8765/abo/**', async r => {
      const u = new URL(r.request().url());
      const json = o => r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(o) });
      if (u.pathname === '/abo/ping') return json({ ok: true });
      if (u.pathname === '/abo/kurs') return json({ c: 100, d: 2, dp: 2, h: 101.5, l: 98.5, o: 99, pc: 98, t: Math.floor(Date.now() / 1000) });
      if (u.pathname === '/abo/firma') {
        const s = u.searchParams.get('symbol');
        return json(s === 'JPM' ? { name: 'JPMorgan', finnhubIndustry: 'Banks / Financial Services', ticker: 'JPM' } : { name: s + ' Inc.', finnhubIndustry: 'Semiconductors / Technology', ticker: s });
      }
      if (u.pathname === '/abo/start') { starts.push(r.request().postDataJSON()); return json({ ok: true, id: 'j' + starts.length }); }
      if (u.pathname === '/abo/status') {
        if (opt.haengt) return json({ fertig: false });
        return json({ fertig: true, ok: true, text: antworten[Math.min(n++, antworten.length - 1)] });
      }
      return json({ ok: true });
    });
    await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
    await p.addInitScript(() => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.29', besitzer: true, anbieter: 'abo', anbieterManuell: true }, depot: { hinweisGesehen: true, finnhubSchluessel: 'KI-GEHIRN' } })); } });
    await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);
    return { p, err, starts };
  }
  const kauf = '<werkzeug>{"name":"order_aufgeben","input":{"symbol":"NVDA","seite":"kauf","anzahl":5,"zuversicht":8,"begruendung":"Momentum"}}</werkzeug>';
  const ende = 'Entscheidung: Kauf NVDA für 500 $ | Zuversicht: 8/10 | Grund: Momentum';

  // 1 Kurse, Halal-Liste, Handelsrunde mit Kauf
  let s = await seite([kauf, ende]);
  let r = await s.p.evaluate(async () => {
    const test = await finnhubTesten();
    const liste = depot().halalListe.length;
    autoEinstellungen().an = true; await autoRunde(true);
    const pos = depot().positionen.NVDA;
    return { test, liste, protokoll: autoEinstellungen().protokoll.slice(-1)[0].text, pos: pos ? pos.anzahl : 0, bargeld: depot().bargeld };
  });
  console.log('1 Kurse + Kauf über Abo:', JSON.stringify(r), '| Abo-Anfragen:', s.starts.length, s.err);
  console.log('  Auftrag enthält Werkzeug-Protokoll:', !!(s.starts[0] && /order_aufgeben/.test(s.starts[0].system)));

  // 2 Halal-Sperre: Bank wird nicht gekauft, auch wenn die KI es will
  r = await s.p.evaluate(async () => { AUTO.laeuft = true; AUTO.orders = 0; const x = await depotWerkzeug('order_aufgeben', { symbol: 'JPM', seite: 'kauf', anzahl: 1, zuversicht: 9 }); AUTO.laeuft = false; return { text: x.text, pos: !!depot().positionen.JPM }; });
  console.log('2 Bank gesperrt:', JSON.stringify(r));

  // 3 Stop-Loss: Kurs fällt stark, Position wird verkauft
  await s.p.unroute('http://localhost:8765/abo/**');
  await s.p.route('http://localhost:8765/abo/**', r2 => r2.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify({ c: 80, d: -20, dp: -20, h: 100, l: 79, o: 99, pc: 100, t: Math.floor(Date.now() / 1000) }) }));
  r = await s.p.evaluate(async () => { await regelnPruefen(); return { nvda: !!depot().positionen.NVDA, bargeld: depot().bargeld, letzte: (depot().orders.slice(-1)[0] || {}).seite }; });
  console.log('3 Stop-Loss bei -20 %:', JSON.stringify(r), s.err);
  await s.p.close();

  // 4 KI hängt: Runde bricht nach der Zeitgrenze ab, AUTO.laeuft wird wieder frei
  s = await seite([], { haengt: true });
  r = await s.p.evaluate(async () => {
    AUTO_ZEITGRENZE = 4000; ABO_ZEITGRENZE = 60000;
    autoEinstellungen().an = true; const t0 = Date.now(); await autoRunde(true);
    return { sekunden: Math.round((Date.now() - t0) / 1000), frei: !AUTO.laeuft, protokoll: autoEinstellungen().protokoll.slice(-1)[0].text };
  });
  console.log('4 Zeitgrenze:', JSON.stringify(r));
  console.log('Fehler:', s.err);
  await b.close();
})();
