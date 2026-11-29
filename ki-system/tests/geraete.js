// Prüft A&T auf Handy (Android, iPhone) und Laptop (aus dem Windows-Paket über file://).
const { chromium, devices } = require('playwright');
const fs = require('fs');
const CODE = fs.readFileSync(__dirname + '/besitzer-code.txt', 'utf8').split('\n')[0];
const ZIEL = __dirname + '/shots/geraete';
fs.mkdirSync(ZIEL, { recursive: true });
const PAKET = process.argv[2]; // Pfad zur entpackten app/index.html

(async () => {
  const b = await chromium.launch();
  const berichte = [];
  async function pruefe(name, kontextOpt, url, besitzer) {
    const ctx = await b.newContext(kontextOpt);
    const p = await ctx.newPage(); const fehler = [];
    p.on('pageerror', e => fehler.push(String(e).slice(0, 150)));
    await p.route('https://finnhub.io/**', r => r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify({ c: 50, dp: 1.2, h: 51, l: 49, pc: 50, name: 'X', finnhubIndustry: 'Technology' }) }));
    await p.route('http://127.0.0.1:11434/**', r => r.abort());
    await p.route('https://raw.githubusercontent.com/**', r => r.abort());
    await p.route('https://generativelanguage.googleapis.com/**', r => r.abort());
    await p.goto(url); await p.waitForTimeout(1500);
    const bericht = { name, fehler, probleme: [] };
    // Neue Person: Einrichtung sichtbar?
    bericht.einrichtung = await p.isVisible('#einrichtung').catch(() => false);
    // Einrichtung überspringen
    await p.evaluate(() => { Z.einstellungen.eingerichtet = true; Z.einstellungen.gesehenVersion = APP_VERSION; speichern(); });
    await p.reload(); await p.waitForTimeout(1200);
    if (besitzer) {
      await p.click('#tabs button[data-tab=einstellungen]');
      for (let i = 0; i < 5; i++) await p.click('#app-version');
      await p.fill('#besitzer-code', CODE); await p.click('#besitzer-form button'); await p.waitForTimeout(1500);
      await p.evaluate(() => { depot().finnhubSchluessel = 'TEST'; depot().hinweisGesehen = true; speichern(); });
    }
    const tabs = await p.$$eval('#tabs button', x => x.filter(e => e.offsetParent).map(e => e.dataset.tab));
    bericht.tabs = tabs.join(', ');
    for (const t of tabs) {
      await p.click('#tabs button[data-tab=' + t + ']'); await p.waitForTimeout(t === 'depot' ? 1500 : 500);
      const m = await p.evaluate(() => {
        const breite = document.documentElement.clientWidth, zuBreit = [];
        document.querySelectorAll('section.tab.aktiv *, #tabs, header *').forEach(e => {
          if (!e.offsetParent) return;
          const r = e.getBoundingClientRect();
          if (r.right > breite + 1 && r.width > 0) zuBreit.push((e.id || e.className || e.tagName).toString().slice(0, 40));
        });
        return { scroll: document.documentElement.scrollWidth, breite, zuBreit: zuBreit.slice(0, 5) };
      });
      if (m.scroll > m.breite || m.zuBreit.length) bericht.probleme.push(t + ': zu breit ' + JSON.stringify(m));
      await p.screenshot({ path: ZIEL + '/' + name + '-' + t + '.png', fullPage: false });
    }
    // Mentor: Frage ohne KI-Zugang
    await p.click('#tabs button[data-tab=chat]'); await p.waitForTimeout(300);
    bericht.kiStatus = await p.evaluate(() => document.querySelector('#tab-chat').innerText.slice(0, 200).replace(/\n+/g, ' | '));
    if (besitzer) {
      bericht.depot = await p.evaluate(() => depot().halalListe.length + ' Halal-Aktien, Version ' + APP_VERSION);
      bericht.order = await p.evaluate(async () => (await orderAufgeben('AAPL', 'kauf', 0.1, 'ich', 'Test')).text);
    }
    berichte.push(bericht);
    await ctx.close();
  }
  const web = 'http://localhost:8765/index.html';
  await pruefe('android-kunde', devices['Pixel 7'], web, false);
  await pruefe('android-besitzer', devices['Pixel 7'], web, true);
  await pruefe('iphone-besitzer', devices['iPhone 14'], web, true);
  await pruefe('iphone-se-kunde', devices['iPhone SE'], web, false);
  if (PAKET) {
    await pruefe('laptop-kunde', { viewport: { width: 1366, height: 768 } }, 'file://' + PAKET, false);
    await pruefe('laptop-besitzer', { viewport: { width: 1366, height: 768 } }, 'file://' + PAKET, true);
    await pruefe('laptop-klein-besitzer', { viewport: { width: 1024, height: 640 } }, 'file://' + PAKET, true);
  }
  console.log(JSON.stringify(berichte, null, 1));
  await b.close();
})();
