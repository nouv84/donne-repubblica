const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),er=[];
const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',x=>er.push(''+x));
await p.goto('file://@PROGETTO@/anteprima/index.html');
for(const [i,n] of [[0,5],[1,6],[2,6],[3,6],[4,7],[5,5]]){await p.evaluate(()=>{location.hash='index'});await p.waitForTimeout(150);await p.locator('.percorsi a').nth(i).click();await p.waitForTimeout(250);
const r=await p.evaluate(()=>{const v=[...document.querySelectorAll('.pagina')].find(x=>!x.hidden);return [v.dataset.p,v.querySelectorAll('.tappe li').length,[...v.querySelectorAll('.tappe img')].every(m=>m.src.startsWith('data:')),document.documentElement.scrollWidth]});console.log(r.join(' '));if(r[1]!==n||!r[2]||r[3]>390)er.push(r.join())}
await p.locator('.pagina:not([hidden]) .tappe a').first().click();await p.waitForTimeout(200);console.log(await p.evaluate(()=>location.hash));
console.log('errori',er);await b.close();process.exit(er.length?1:0)})()
