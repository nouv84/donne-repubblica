const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900}});
await p.goto('file://@PROGETTO@/pubblico/donne/moretti.html');await p.screenshot({path:'o17a.png',fullPage:true});
await p.setViewportSize({width:1100,height:900});await p.goto('file://@PROGETTO@/pubblico/donne/bonfatti-paini.html');await p.screenshot({path:'o17b.png'});await b.close()})()
