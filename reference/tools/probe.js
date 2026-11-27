// usage: node probe.js <route> <width> <jsExpr> [ref|ours|both]
const { chromium } = require('playwright');
const [,,route,width,expr,which='both']=process.argv;
(async()=>{
  const b=await chromium.launch();
  for(const [n,base] of [['REF','https://hibatullahsdemo.base44.app'],['OURS','http://localhost:5173']]){
    if(which!=='both'&&which.toUpperCase()!==n) continue;
    const mobile=Number(width)<600;
    const ctx=await b.newContext({viewport:{width:Number(width),height:mobile?844:900},isMobile:mobile,hasTouch:mobile});
    const p=await ctx.newPage(); await p.goto(base+route,{waitUntil:'networkidle'}); await p.waitForTimeout(1500);
    let h=await p.evaluate(()=>document.documentElement.scrollHeight);
    for(let y=0;y<h;y+=500){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(80);} await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(900);
    const r=await p.evaluate(expr); console.log('=== '+n+'\n'+(typeof r==='string'?r:JSON.stringify(r,null,1)));
    await ctx.close();
  }
  await b.close();
})();
