const { chromium } = require('playwright');
const SHOTS = __dirname + '/shots';
(async () => {
  const b = await chromium.launch();
  const angefragt = [];
  async function seite(zustand, breite) {
    const p = await b.newPage({ viewport: { width: breite || 390, height: 844 } }); const errs = [];
    p.on('pageerror', e => errs.push(String(e)));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    await p.route('https://finnhub.io/**', r => {
      const u = new URL(r.request().url()); const sym = u.searchParams.get('symbol') || '';
      angefragt.push(sym);
      let h = 0; for (const c of sym) h = (h * 31 + c.charCodeAt(0)) % 1000;
      const body = u.pathname.includes('quote') ? { c: 20 + h / 4, dp: (h % 13) - 6, h: 21 + h / 4, l: 19 + h / 4, pc: 20 + h / 4 } : { name: sym + ' Corp', finnhubIndustry: 'Technology' };
      r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(body) });
    });
    await p.route('http://127.0.0.1:11434/**', r => r.abort());
    await p.route('https://raw.githubusercontent.com/**', r => r.abort());
    await p.addInitScript(z => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', z); } }, JSON.stringify(zustand));
    await p.addInitScript(() => { window.A_UND_T_OHNE_CHECKLISTE = true; });
    await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);
    return { p, errs };
  }
  const g = { eingerichtet: true, gesehenVersion: '5.31' };

  // 1. Besitzer mit alter Liste (Version 2, 3 Einträge, eine entfernt)
  let { p, errs } = await seite({ einstellungen: Object.assign({ besitzer: true }, g),
    depot: { finnhubSchluessel: 'FH', hinweisGesehen: true, startlisteVersion: 2, startlisteGeladen: true,
      halalListe: [{ symbol: 'AAPL', datum: '2026-11-01', quelle: 'SPUS' }, { symbol: 'MSFT', datum: '2026-11-01' }, { symbol: 'ZZZZ', datum: '2026-11-01', name: 'Eigene' }], halalEntfernt: ['NVDA'] } });
  console.log('1 Upgrade:', await p.evaluate(() => {
    const d = depot(); return { anzahl: d.halalListe.length, nvda: !!aufHalalListe('NVDA'), aapl: aufHalalListe('AAPL'), zzzz: !!aufHalalListe('ZZZZ'), version: d.startlisteVersion,
      laender: Object.keys(halalUeberblick().laender).length, regionen: halalUeberblick().regionen, groesse: localStorage.getItem('torres-ki-v1').length };
  }), 'toast:', (await p.textContent('#toast')).slice(0, 90));
  await p.click('#tabs button[data-tab=depot]'); await p.waitForTimeout(1500);
  console.log('  Überblick:', await p.textContent('#h-ueberblick'));
  console.log('  Regionen-Chips:', await p.$$eval('#h-regionen .chip', x => x.map(e => e.textContent).join(' | ')));
  console.log('  Knopf:', await p.textContent('#h-startliste'));
  console.log('  Zeilen:', await p.$$eval('#halal-liste li', x => x.length), await p.textContent('#h-mehr'));
  await p.selectOption('#h-region', 'Asien'); await p.waitForTimeout(200);
  console.log('  Asien Länder:', await p.$$eval('#h-land option', x => x.map(e => e.textContent).join(', ')));
  await p.selectOption('#h-land', 'CN'); await p.waitForTimeout(200);
  console.log('  China erste 3:', await p.$$eval('#halal-liste li', x => x.slice(0, 3).map(e => e.innerText.replace(/\n/g, ' / ')).join(' || ')), await p.textContent('#h-mehr'));
  await p.selectOption('#h-region', 'Afrika'); await p.waitForTimeout(200);
  console.log('  Afrika:', await p.$$eval('#h-land option', x => x.map(e => e.textContent).join(', ')));
  await p.selectOption('#h-region', 'Russland'); await p.waitForTimeout(200);
  console.log('  Russland:', await p.$$eval('#halal-liste li', x => x.slice(0, 2).map(e => e.innerText.replace(/\n/g, ' / ')).join(' || ')));
  await p.selectOption('#h-region', ''); await p.fill('#h-suche', 'samsung'); await p.waitForTimeout(500);
  console.log('  Suche samsung:', await p.$$eval('#halal-liste li', x => x.length));
  await p.fill('#h-suche', ''); await p.check('#h-nurkurs'); await p.waitForTimeout(400);
  console.log('  nur mit Kurs:', await p.textContent('#h-mehr'));
  await p.uncheck('#h-nurkurs'); await p.waitForTimeout(300);
  console.log('  Order-Auswahl:', await p.$$eval('#o-symbol option', x => x.length + ' z. B. ' + x.slice(0, 4).map(e => e.textContent).join(', ')));
  console.log('  Fonds:', await p.$$eval('#fonds-liste li', x => x.map(e => e.innerText.replace(/\n/g, ' ')).join(' || ')));

  // 2. Orders: ausländisch, russisch, US mit Bruchteil
  console.log('2 Orders:', await p.evaluate(async () => {
    const a = await orderAufgeben('0700.HK', 'kauf', 1, 'ich', 't');
    const r = await orderAufgeben('LKOH.ME', 'kauf', 1, 'ich', 't');
    const u = await orderAufgeben('TSM', 'kauf', 0.05, 'ich', 't');
    return [a.text.slice(0, 120), r.text, u.text];
  }));
  // 3. Werkzeuge
  console.log('3 Werkzeuge:', await p.evaluate(async () => {
    const s = await depotWerkzeug('halal_liste_suchen', { region: '', land: 'Ägypten', suche: '', nur_mit_kurs: false });
    const j = await depotWerkzeug('halal_liste_suchen', { region: 'Asien', land: '', suche: '', nur_mit_kurs: true });
    const h = await depotWerkzeug('halal_pruefen', { symbol: '7203.T' });
    const k = await depotWerkzeug('kurs_abfragen', { symbol: '2330.TW' });
    return [s.text.split('\n').slice(0, 3).join(' / '), j.text.split('\n').slice(0, 4).join(' / '), h.text.slice(0, 200), k.text.slice(0, 100), depotKurzFuerKi().slice(0, 400)];
  }));
  // 4. Scanner: nur US-Börse
  angefragt.length = 0;
  await p.evaluate(() => scannerSchritt(30)); 
  console.log('4 Scanner:', angefragt.length, 'Abfragen, davon mit Börsen-Endung:', angefragt.filter(s => /\.(T|HK|KL|JK|KA|SS|SZ|KS|TW|NS|ME|CA|LG|JO|L|TO|DE|PA|SW|AX)$/.test(s)).length, 'Kandidaten:', await p.evaluate(() => kandidaten(3).map(k => k.symbol).join(',')));
  // 5. Fonds kaufen
  p.on('dialog', d => d.accept());
  await p.fill('#fonds-betrag', '100'); await p.click('#fonds-form button'); await p.waitForTimeout(12000);
  console.log('5 Fonds:', await p.textContent('#fonds-info'), '| Positionen:', await p.evaluate(() => Object.keys(depot().positionen).length + ', Bargeld ' + usd(depot().bargeld)));
  await p.screenshot({ path: SHOTS + '/v13-depot.png', fullPage: true });
  console.log('  Fehler:', errs);
  await p.close();

  // 6. Neuer Besitzer, leere Liste
  ({ p, errs } = await seite({ einstellungen: Object.assign({ besitzer: true }, g), depot: { hinweisGesehen: true } }));
  console.log('6 Neu:', await p.evaluate(() => depot().halalListe.length), (await p.textContent('#toast')).slice(0, 90), errs);
  await p.close();
  // 7. Kunde
  ({ p, errs } = await seite({ einstellungen: Object.assign({}, g) }));
  console.log('7 Kunde: Depot-Tab sichtbar?', await p.isVisible('#tabs button[data-tab=depot]'), 'Liste:', await p.evaluate(() => Z.depot ? depot().halalListe.length : 0), 'Werkzeuge:', await p.evaluate(() => eigeneWerkzeuge().map(w => w.name).join(',')), errs);
  await p.close();
  // 8. schmal 360
  ({ p, errs } = await seite({ einstellungen: Object.assign({ besitzer: true }, g), depot: { finnhubSchluessel: 'FH', hinweisGesehen: true } }, 360));
  await p.click('#tabs button[data-tab=depot]'); await p.waitForTimeout(1200);
  const breit = await p.evaluate(() => document.documentElement.scrollWidth);
  await p.screenshot({ path: SHOTS + '/v13-360.png', fullPage: true });
  console.log('8 360px scrollWidth:', breit, errs);
  await b.close();
})();
