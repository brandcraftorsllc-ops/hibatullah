const { chromium } = require('playwright');
const sharp=require('sharp'); const path=require('path');
const OUT=process.argv[2]; const only=process.argv[3];
const sites=[['ref','https://hibatullahsdemo.base44.app'],['ours','http://localhost:5173']];
const scenarios={
  donate: {vp:[1440,900], route:'/', run: async p=>{ await p.getByRole('button',{name:'Donate Now'}).first().click(); await p.waitForTimeout(900); }},
  donateErrors: {vp:[1440,900], route:'/', run: async p=>{ await p.getByRole('button',{name:'Donate Now'}).first().click(); await p.waitForTimeout(700); await p.getByRole('dialog').getByRole('button',{name:'Donate',exact:true}).click(); await p.waitForTimeout(500);} },
  quickgive: {vp:[1440,900], route:'/', run: async p=>{ await p.getByRole('button',{name:'Monthly',exact:true}).click(); await p.getByRole('button',{name:/Other amount/}).click(); await p.getByPlaceholder('Enter an amount').fill('75'); await p.waitForTimeout(500);} },
  faq: {vp:[1440,900], route:'/', run: async p=>{ const b=p.getByRole('button',{name:'Is my donation tax deductible?'}); await b.scrollIntoViewIfNeeded(); await p.waitForTimeout(600); await b.click(); await p.waitForTimeout(700);} },
  lightbox: {vp:[1440,900], route:'/', run: async p=>{ const b=p.getByRole('button',{name:'Open photo: Quran class'}); await b.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await b.click(); await p.waitForTimeout(900);} },
  privacy: {vp:[1440,900], route:'/about', run: async p=>{ const b=p.getByRole('button',{name:'Privacy'}); await b.scrollIntoViewIfNeeded(); await b.click(); await p.waitForTimeout(900);} },
  contactErrors: {vp:[1440,900], route:'/', run: async p=>{ const t=p.getByRole('button',{name:'Contact',exact:true}); await t.scrollIntoViewIfNeeded(); await p.waitForTimeout(600); await t.click(); await p.getByRole('button',{name:'Send',exact:true}).click(); await p.waitForTimeout(500); await p.getByRole('button',{name:'Send',exact:true}).scrollIntoViewIfNeeded(); await p.waitForTimeout(300);} },
  giveHover: {vp:[1440,900], route:'/', run: async p=>{ const b=p.getByRole('button',{name:'Give to Zakat'}); await b.scrollIntoViewIfNeeded(); await p.waitForTimeout(700); await p.mouse.move(300,400); await b.hover(); await p.waitForTimeout(1400);} },
  sponsorTier: {vp:[1440,900], route:'/sponsor-an-orphan', run: async p=>{ const b=p.getByRole('button',{name:'Choose custom'}); await b.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await b.click(); await p.waitForTimeout(1500);} },
  sponsorBand: {vp:[1440,900], route:'/', run: async p=>{ const b=p.getByRole('button',{name:'Custom',exact:true}); await b.scrollIntoViewIfNeeded(); await p.waitForTimeout(600); await b.click(); await p.getByRole('button',{name:'Become a Sponsor'}).click(); await p.waitForTimeout(500);} },
  mobileMenu: {vp:[390,844], route:'/', run: async p=>{ await p.getByRole('button',{name:'Open menu'}).click(); await p.waitForTimeout(600);} },
  mobileDonate: {vp:[390,844], route:'/', run: async p=>{ await p.getByRole('button',{name:'Donate Now'}).first().click(); await p.waitForTimeout(900);} },
  mobileBar: {vp:[390,844], route:'/about', run: async p=>{ await p.mouse.wheel(0,1400); await p.waitForTimeout(1200);} },
  tablet1024: {vp:[1024,800], route:'/', run: async p=>{}, full:true},
  tablet768: {vp:[768,1000], route:'/', run: async p=>{}, full:true},
  tablet768about: {vp:[768,1000], route:'/about', run: async p=>{}, full:true},
};
(async()=>{
  const b=await chromium.launch();
  for(const [name,s] of Object.entries(scenarios)){
    if(only && !only.split(',').includes(name)) continue;
    const shots=[];
    for(const [w,base] of sites){
      const mobile=s.vp[0]<600;
      const ctx=await b.newContext({viewport:{width:s.vp[0],height:s.vp[1]},isMobile:mobile,hasTouch:mobile});
      const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
      await p.goto(base+s.route,{waitUntil:'networkidle'}); await p.waitForTimeout(1200);
      if(s.full){ let h=await p.evaluate(()=>document.documentElement.scrollHeight); for(let y=0;y<h;y+=400){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(80);} await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(800);}
      try{ await s.run(p);}catch(e){console.log(name,w,'ERR',e.message.split('\n')[0]);}
      const f=path.join(OUT,`int-${name}-${w}.png`); await p.screenshot({path:f, fullPage:!!s.full}); shots.push(f);
      if(errs.length) console.log(name,w,'console:',errs.join(' | '));
      await ctx.close();
    }
    const [a,c]=await Promise.all(shots.map(f=>sharp(f).resize({width:s.full?380:720}).png().toBuffer()));
    const ma=await sharp(a).metadata(), mc=await sharp(c).metadata();
    await sharp({create:{width:ma.width+mc.width+10,height:Math.max(ma.height,mc.height),channels:3,background:'#ff00ff'}}).composite([{input:a,left:0,top:0},{input:c,left:ma.width+10,top:0}]).png().toFile(path.join(OUT,`cmp-${name}.png`));
    console.log('done',name);
  }
  await b.close();
})();
