const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1100,height:900}});const u='file://@PROGETTO@/pubblico/';const fs=require('fs');
const ma=fs.readdirSync('@PROGETTO@/pubblico').filter(f=>/mappa|linea/.test(f));console.log(ma);
for(const f of ma){await p.goto(u+f);if(/linea/.test(f)){const n=p.locator('text=Sei votazioni per una sindaca').first();await n.scrollIntoViewIfNeeded()}await p.screenshot({path:'gu-'+f.replace('.html','')+'.png'})}
await p.goto(u+'index.html');console.log(await p.locator('text=che cosa c’è').first().innerText());await b.close()})()
