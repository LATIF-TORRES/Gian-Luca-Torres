// Bereich „Handeln“ (5.22): sichtbar ohne Geheimnis, Freischaltung über das KI-Gehirn, Start-Karte,
// Halal-ETFs als Kern (kein Stop, KI verkauft sie nicht), Plan-Start schaltet den selbstständigen Handel ein.
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  fs.mkdirSync(__dirname + '/shots', { recursive: true });
  async function seite(opt) {
    const p = await (await b.newContext({ viewport: opt.viewport || { width: 1280, height: 900 } })).newPage(); const err = [];
    p.on('pageerror', e => err.push(String(e))); p.on('dialog', d => d.accept());
    let kurs = 100;
    await p.route('http://localhost:8765/abo/**', r => {
      const u = new URL(r.request().url()), json = o => r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(o) });
      if (!opt.kiGehirn) return r.abort();
      if (u.pathname === '/abo/ping') return json({ ok: true });
      if (u.pathname === '/abo/besitzer') return json({ besitzer: true });
      if (u.pathname === '/abo/kurs') return json({ c: kurs, d: 1, dp: 1, h: kurs * 1.01, l: kurs * 0.99, o: kurs, pc: kurs, t: Math.floor(Date.now() / 1000) });
      if (u.pathname === '/abo/firma') return json({ name: 'Test', finnhubIndustry: 'Technology', ticker: u.searchParams.get('symbol') });
      return json({ ok: true });
    });
    await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
    await p.addInitScript(o => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: Object.assign({ eingerichtet: true, gesehenVersion: '5.31' }, o.einst || {}), depot: { hinweisGesehen: true } })); } }, opt);
    await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(2500);
    return { p, err, setKurs: k => { kurs = k; } };
  }

  // 1 Ohne KI-Gehirn: Tab sichtbar, nur das Code-Feld
  let s = await seite({ kiGehirn: false });
  let r = await s.p.evaluate(() => ({ tab: !!document.querySelector('#tabs button[data-tab=depot]').offsetParent, text: document.querySelector('#tabs button[data-tab=depot]').textContent, besitzer: istBesitzer() }));
  await s.p.click('#tabs button[data-tab=depot]'); await s.p.waitForTimeout(300);
  r.sperre = await s.p.isVisible('#handeln-sperre'); r.inhalt = await s.p.isVisible('#start-karte');
  await s.p.fill('#handeln-code', 'AT-FALSCH-FALSCH'); await s.p.click('#handeln-code-form button'); await s.p.waitForTimeout(200);
  r.nachFalsch = await s.p.evaluate(() => istBesitzer());
  console.log('1 Ohne KI-Gehirn:', JSON.stringify(r), s.err);
  await s.p.screenshot({ path: __dirname + '/shots/handeln-gesperrt.png' });
  await s.p.context().close();

  // 2 Mit KI-Gehirn: automatisch frei, startet im Handeln-Tab, Start-Karte zeigt Status
  s = await seite({ kiGehirn: true });
  r = await s.p.evaluate(() => ({ besitzer: istBesitzer(), aktiv: document.querySelector('#tab-depot').classList.contains('aktiv'), anbieter: Z.einstellungen.anbieter, kurse: depot().finnhubSchluessel, liste: depot().halalListe.length,
    status: [...document.querySelectorAll('#start-status li')].map(li => li.className + ':' + li.textContent.slice(1, 40)) }));
  console.log('2 Mit KI-Gehirn:', JSON.stringify(r), s.err);

  // 3 Betrag 5000 übernehmen
  await s.p.fill('#s-betrag', '5000'); await s.p.click('#s-betrag-ok'); await s.p.waitForTimeout(300);
  r = await s.p.evaluate(() => ({ start: depot().start, bargeld: depot().bargeld, limit: depot().tageslimit, plan: document.querySelector('#s-plan').textContent }));
  console.log('3 Betrag:', JSON.stringify(r));

  // 4 Plan starten mit 60 % ETFs
  await s.p.evaluate(() => { document.querySelector('#s-etf').value = 60; document.querySelector('#s-etf').dispatchEvent(new Event('input')); });
  await s.p.click('#s-start'); await s.p.waitForTimeout(3000);
  r = await s.p.evaluate(() => ({ kern: kernPositionen(), werte: kernPositionen().map(k => Math.round(depot().positionen[k].anzahl * 100)), bargeld: Math.round(depot().bargeld), auto: autoEinstellungen().an, knopf: document.querySelector('#s-start').textContent, info: document.querySelector('#s-info').textContent }));
  console.log('4 Plan gestartet:', JSON.stringify(r), s.err);
  await s.p.screenshot({ path: __dirname + '/shots/handeln-laptop.png', fullPage: false });

  // 5 KI will ETF verkaufen: abgelehnt
  r = await s.p.evaluate(async () => { AUTO.laeuft = true; const x = await depotWerkzeug('order_aufgeben', { symbol: 'SPUS', seite: 'verkauf', anzahl: 1, zuversicht: 9 }); AUTO.laeuft = false; return x.text; });
  console.log('5 KI verkauft ETF:', r);

  // 6 Kurs fällt 20 %: ETFs bleiben (kein Stop), normale Aktie wird verkauft
  r = await s.p.evaluate(async () => { await orderAufgeben('AAPL', 'kauf', 2, 'ich', 'Test'); return Object.keys(depot().positionen); });
  s.setKurs(80);
  r = { vorher: r, nachher: await s.p.evaluate(async () => { _kursCache = {}; await regelnPruefen(); return Object.keys(depot().positionen); }) };
  console.log('6 Stop bei -20 %:', JSON.stringify(r));

  // 7 Stopp-Knopf
  await s.p.click('#s-start'); await s.p.waitForTimeout(300);
  console.log('7 Gestoppt:', await s.p.evaluate(() => !autoEinstellungen().an), s.err);
  await s.p.context().close();

  // 8 Handy: Start-Karte passt in die Breite
  s = await seite({ kiGehirn: true, viewport: { width: 390, height: 844 } });
  r = await s.p.evaluate(() => ({ breite: document.documentElement.scrollWidth, aktiv: document.querySelector('#tab-depot').classList.contains('aktiv') }));
  await s.p.screenshot({ path: __dirname + '/shots/handeln-handy.png' });
  console.log('8 Handy:', JSON.stringify(r));
  console.log('Fehler:', s.err);
  await b.close();
})();
