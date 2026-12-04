// Version 5.31: 20-Punkte-Prüfung vor jedem selbstständigen Kauf und einmaliger Neustart mit 100'000.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const fehler = [];
  p.on('pageerror', e => fehler.push(e.message));
  const alt = { einstellungen: { eingerichtet: true, gesehenVersion: '5.31', besitzer: true, anbieter: 'gemini', geminiSchluessel: 'G' },
    depot: { hinweisGesehen: true, start: 10000, bargeld: 2000, positionen: { VRT: { anzahl: 4, einstand: 200 } },
      orders: [{ id: 'x', zeit: '2026-12-01T16:47:00.000Z', symbol: 'VRT', seite: 'kauf', anzahl: 4, kurs: 200, wert: 800, quelle: 'auto' }],
      auto: { an: true, zuversicht: 5, maxTrades: 3, protokoll: [], pilot: { lehren: [{ datum: '2026-12-01', text: 'alte Lehre' }], merkliste: [] } } } };
  await p.addInitScript(z => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', z); } }, JSON.stringify(alt));
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);

  const r = await p.evaluate(async () => {
    // Umgebung festlegen: New York offen, Mitte des Tages, Markt gesund
    boerseOffen = () => true; boerseMinutenBisSchluss = () => 180; marktBreite = () => 0.6; AUTO.markt = 0.4;
    aufHalalListe = () => ({ symbol: 'X' }); var bar0 = depot().bargeld; depot().bargeld = 100000;
    var gut = { tage5: 3, tage20: 6, tage60: 15, ueber20: true, ueber50: true, abstandHoch: -2 };
    trendDaten = async () => gut;
    var k = { kurs: 100, aenderung: 2, hoch: 101, tief: 98 };
    var a = await kaufCheckliste('NVDA', k, 3000);
    // Hinterherlaufen: +7 % am Tageshoch
    var b = await kaufCheckliste('NVDA', { kurs: 107, aenderung: 7, hoch: 107, tief: 100 }, 3000);
    // Abwärtstrend über Wochen
    trendDaten = async () => ({ tage5: 8, tage20: -6, tage60: -20, ueber20: false, ueber50: false, abstandHoch: -26 });
    var c = await kaufCheckliste('NVDA', k, 3000);
    trendDaten = async () => gut;
    // Erste Stunde nach Börsenbeginn
    boerseMinutenBisSchluss = () => 360;
    var d = await kaufCheckliste('NVDA', k, 3000);
    boerseMinutenBisSchluss = () => 180;
    depot().bargeld = bar0;
    return { a: a.ok, aF: a.text, aN: a.punkte.length, b: b.ok, bT: b.text, c: c.ok, cT: c.text, d: d.ok, dT: d.text };
  });
  console.log('1 gute Lage besteht alle 20:', r.a && r.aN === 20, '| Punkte', r.aN, r.a ? '' : r.aF);
  console.log('2 Hinterherlaufen (+7 % am Hoch) abgelehnt:', !r.b && /0 bis \+4/.test(r.bT) && /nicht an der Spitze/.test(r.bT));
  console.log('3 Abwärtstrend abgelehnt:', !r.c && /20-Tage-Schnitt/.test(r.cT));
  console.log('4 erste Stunde abgelehnt:', !r.d && /ersten Stunde/.test(r.dT));

  // Neustart mit 100'000 (alte Käufe vor dem 4.12.)
  await p.waitForTimeout(9500);
  const n = await p.evaluate(() => { const d = depot(), a = autoEinstellungen(); return { start: d.start, bar: d.bargeld, pos: Object.keys(d.positionen), neu: !!d.neustart531, zv: a.zuversicht, mx: a.maxTrades, lehren: pilot().lehren.map(l => l.text.slice(0, 20)) }; });
  console.log('5 Neustart 100000:', n.start === 100000 && n.neu && !n.pos.includes('VRT'), JSON.stringify(n));
  console.log('6 strenger eingestellt und Lehren behalten:', n.zv === 7 && n.mx === 2 && n.lehren.includes('alte Lehre') && n.lehren.length >= 3);
  // Kein zweiter Neustart
  const zwei = await p.evaluate(async () => { depot().bargeld = 12345; return [await neustartPruefen(), depot().bargeld]; });
  console.log('7 nur einmal:', zwei[0] === false && zwei[1] === 12345);
  // Frisches Depot wird nicht neu gestartet
  const p2 = await b.newPage();
  await p2.addInitScript(() => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.31', besitzer: true }, depot: { hinweisGesehen: true, start: 5000, bargeld: 5000 } })); } });
  await p2.goto('http://localhost:8765/index.html'); await p2.waitForTimeout(1000);
  const f = await p2.evaluate(async () => [await neustartPruefen(), depot().start]);
  console.log('8 frisches Depot bleibt:', f[0] === false && f[1] === 5000);
  console.log('Fehler:', fehler);
  await b.close();
})();
