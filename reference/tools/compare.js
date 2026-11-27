const { chromium } = require('playwright');
const fs=require('fs'), path=require('path');
const OUT=process.argv[2]; const LOCAL=process.argv[3]||'http://localhost:5173'; const only=process.argv[4];
const REF='https://hibatullahsdemo.base44.app';
const pages={home:'/',about:'/about',sponsor:'/sponsor-an-orphan'};
async function load(ctx,url){
  const p=await ctx.newPage(); const errs=[]; const failed=[];
  p.on('console',m=>{if(['error','warning'].includes(m.type()))errs.push(m.type()+': '+m.text())});
  p.on('pageerror',e=>errs.push('pageerror: '+e.message));
  p.on('requestfailed',r=>failed.push(r.url()+' '+(r.failure()&&r.failure().errorText)));
  p.on('response',r=>{if(r.status()>=400)failed.push(r.status()+' '+r.url())});
  await p.goto(url,{waitUntil:'networkidle',timeout:90000}); await p.waitForTimeout(1500);
  let h=await p.evaluate(()=>document.documentElement.scrollHeight);
  for(let y=0;y<h;y+=400){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(120);h=await p.evaluate(()=>document.documentElement.scrollHeight);}
  await p.waitForTimeout(1200); await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(700);
  return {p,errs,failed};
}
const metrics=(DEEP)=>{ const process={env:{DEEP}};
  const out=[]; const sy=window.scrollY;
  document.querySelectorAll(process.env.DEEP ? 'main > section, footer, h1,h2,h3,p,a,button,input,select,textarea,li,article,figure,blockquote,img,svg,span' : 'main > section, main > div > section, footer, h1, h2, h3, header > div').forEach(el=>{
    const r=el.getBoundingClientRect(); const s=getComputedStyle(el);
    out.push({tag:el.tagName.toLowerCase(), text:(el.innerText||'').trim().slice(0,38).replace(/\s+/g,' '), y:Math.round(r.top+sy), x:Math.round(r.left), w:Math.round(r.width), h:Math.round(r.height), fs:s.fontSize, lh:s.lineHeight});
  });
  return {total:document.documentElement.scrollHeight, items:out};
};
(async()=>{
  const b=await chromium.launch();
  for(const [vpn,vp] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]]){
    for(const [name,route] of Object.entries(pages)){
      if(only && only!==name) continue;
      const res={};
      for(const [which,base] of [['ref',REF],['ours',LOCAL]]){
        const ctx=await b.newContext({viewport:vp,isMobile:vpn==='mobile',hasTouch:vpn==='mobile'});
        const {p,errs,failed}=await load(ctx,base+route);
        if(which==='ours'){await p.screenshot({path:path.join(OUT,`${name}-${vpn}-full.png`),fullPage:true}); fs.writeFileSync(path.join(OUT,`${name}-${vpn}-console.txt`),errs.join('\n')+'\n--failed--\n'+failed.join('\n'));}
        res[which]=await p.evaluate(metrics, !!process.env.DEEP); await ctx.close();
      }
      // pair by tag+text
      const lines=[`## ${name} ${vpn}: total ref ${res.ref.total} ours ${res.ours.total}`];
      const used=new Set();
      for(const a of res.ref.items){
        const i=res.ours.items.findIndex((o,j)=>!used.has(j)&&o.tag===a.tag&&o.text===a.text);
        if(i<0){lines.push(`MISSING ${a.tag} "${a.text}" y${a.y}`);continue;} used.add(i); const o=res.ours.items[i];
        const d=['y','x','w','h'].map(k=>Math.abs(a[k]-o[k])>2?`${k}:${a[k]}→${o[k]}`:'').filter(Boolean);
        if(a.fs!==o.fs) d.push(`fs:${a.fs}→${o.fs}`); if(a.lh!==o.lh) d.push(`lh:${a.lh}→${o.lh}`);
        lines.push(`${d.length?'DIFF':'ok  '} ${a.tag} "${a.text}" ${d.join(' ')}`);
      }
      res.ours.items.forEach((o,j)=>{if(!used.has(j))lines.push(`EXTRA ${o.tag} "${o.text}" y${o.y}`)});
      fs.writeFileSync(path.join(OUT,`${name}-${vpn}-diff.txt`),lines.join('\n'));
      console.log(lines[0]);
    }
  }
  await b.close();
})();
