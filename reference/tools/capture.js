const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const OUT = process.argv[2];
const BASE = 'https://hibatullahsdemo.base44.app';
const pages = { home: '/', about: '/about', sponsor: '/sponsor-an-orphan' };
const urls = new Set();
(async () => {
  const b = await chromium.launch();
  for (const [vpName, vp] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: vpName==='mobile', hasTouch: vpName==='mobile' });
    for (const [name, route] of Object.entries(pages)) {
      const p = await ctx.newPage();
      p.on('response', r => urls.add(r.url()));
      const errs=[]; p.on('console', m=>{ if(m.type()==='error') errs.push(m.text()); });
      await p.goto(BASE+route, { waitUntil: 'networkidle', timeout: 90000 });
      await p.waitForTimeout(2000);
      // slow scroll
      let h = await p.evaluate(()=>document.documentElement.scrollHeight);
      for (let y=0; y<h; y+=300) { await p.evaluate(y=>window.scrollTo(0,y), y); await p.waitForTimeout(150); h = await p.evaluate(()=>document.documentElement.scrollHeight); }
      await p.waitForTimeout(1500);
      await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(800);
      await p.screenshot({ path: path.join(OUT,'screenshots',`${name}-${vpName}-full.png`), fullPage: true });
      await p.screenshot({ path: path.join(OUT,'screenshots',`${name}-${vpName}-top.png`) });
      if (vpName==='desktop') {
        fs.writeFileSync(path.join(OUT,'html',`${name}.html`), await p.content());
        fs.writeFileSync(path.join(OUT,'text',`${name}.txt`), await p.evaluate(()=>document.body.innerText));
        const head = await p.$$eval('head meta, head title, head link[rel=icon], head link[rel=canonical]', els => els.map(e=>e.outerHTML).join('\n'));
        fs.writeFileSync(path.join(OUT,'meta',`${name}.html`), head);
        const imgs = await p.$$eval('img', is => is.map(i=>({src:i.currentSrc||i.src, alt:i.alt, w:i.width, h:i.height, nw:i.naturalWidth, nh:i.naturalHeight})));
        fs.writeFileSync(path.join(OUT,'images',`${name}-images.json`), JSON.stringify(imgs,null,1));
        const bgs = await p.evaluate(()=>[...document.querySelectorAll('*')].map(e=>getComputedStyle(e).backgroundImage).filter(x=>x&&x!=='none'));
        fs.writeFileSync(path.join(OUT,'images',`${name}-bgs.json`), JSON.stringify([...new Set(bgs)],null,1));
      } else {
        fs.writeFileSync(path.join(OUT,'html',`${name}-mobile.html`), await p.content());
      }
      fs.writeFileSync(path.join(OUT,'console',`${name}-${vpName}.txt`), errs.join('\n'));
      await p.close();
    }
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT,'network-urls.txt'), [...urls].join('\n'));
  await b.close();
})();
