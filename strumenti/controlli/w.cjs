const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1100,height:1000}});
await p.goto('file://@PROGETTO@/pubblico/linea-del-tempo.html');await p.locator('h3',{hasText:'La legge sul divorzio'}).scrollIntoViewIfNeeded();await p.evaluate(()=>{[...document.querySelectorAll('h3')].find(h=>/divorzio$/.test(h.textContent)&&/legge/.test(h.textContent)).scrollIntoView()});await p.screenshot({path:'l8.png'});
await p.goto('file://@PROGETTO@/pubblico/mappa.html');await p.screenshot({path:'m8.png'});await b.close()})()
