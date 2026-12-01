const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const [name, opt] of [['laptop', { viewport: { width: 1280, height: 860 } }], ['laptop-klein', { viewport: { width: 1024, height: 700 } }], ['iphone', devices['iPhone 14']], ['iphone-se', devices['iPhone SE']]]) {
    const ctx = await b.newContext(opt); const p = await ctx.newPage();
    await p.route('http://127.0.0.1:11434/**', r => r.abort()); await p.route('https://raw.githubusercontent.com/**', r => r.abort());
    await p.addInitScript(() => { localStorage.setItem('torres-ki-v1', JSON.stringify({ einstellungen: { eingerichtet: true, gesehenVersion: '5.24' } })); });
    await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(800);
    await p.click('#tabs button[data-tab=chat]'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => { const k = document.querySelector('.akhi-start').getBoundingClientRect(); const ueber = [...document.querySelectorAll('#tabs button')].filter(t => { const a = t.getBoundingClientRect(); return !(a.right < k.left || a.left > k.right || a.bottom < k.top || a.top > k.bottom); }).map(t => t.textContent); return { knopf: [Math.round(k.left), Math.round(k.top), Math.round(k.width)], ueber }; });
    console.log(name, JSON.stringify(r));
    await p.screenshot({ path: __dirname + '/shots/knopf-' + name + '.png' });
    await ctx.close();
  }
  await b.close();
})();
