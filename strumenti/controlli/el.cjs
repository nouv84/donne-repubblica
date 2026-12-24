const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();const U='file://@PROGETTO@/pubblico/index.html';
await Promise.all([390,1280].map(async w=>{const p=await b.newPage({viewport:{width:w,height:844}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(U);
const m=()=>p.evaluate(()=>[document.body.scrollHeight,[...document.querySelectorAll('#lista>:not([hidden])')].length,document.querySelector('#altre').offsetParent?document.querySelector('#altre').textContent:'-',document.querySelector('#tot').textContent,document.documentElement.scrollWidth-innerWidth]);
console.log(w,'inizio',await m());const y=await p.evaluate(()=>document.querySelector('#schede').getBoundingClientRect().top+scrollY);await p.screenshot({path:`el${w}.png`,fullPage:true});
await p.click('#altre');console.log(w,'altre',await m(),await p.evaluate(()=>document.activeElement.textContent));
await p.click('#lista>:not([hidden]) a >> nth=20');await p.goBack();await p.waitForTimeout(300);console.log(w,'indietro',await m(),await p.evaluate(()=>scrollY));
await p.fill('#q','iotti');console.log(w,'iotti',await m(),await p.textContent('#lista>:not([hidden]) h3'));await p.fill('#q','');await p.selectOption('#reg','Sicilia');console.log(w,'sicilia',await m());await p.click('#via');console.log(w,'azzera',await m())}));
const c=await b.newContext({javaScriptEnabled:false}),q=await c.newPage();await q.goto(U);console.log('senza js',await q.locator('#lista article').count(),await q.locator('#altre').isVisible());await b.close()})()
