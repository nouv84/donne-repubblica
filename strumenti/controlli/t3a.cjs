// Apre le pagine a 360 pixel: errori, titoli, larghezza, risorse esterne, cookie. PARTE=0/2 ne fa metà
require('./blocca.cjs');
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const R='@PROGETTO@/',O='@LAVORO@/';
const T={'.html':'text/html','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2'};
const s=http.createServer((q,r)=>{const f=R+'pubblico'+decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html');fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(f)]||'text/plain'});r.end(b)})}).listen(0,async()=>{
const B='http://localhost:'+s.address().port+'/',b=await chromium.launch(),err=[],ext=new Set(),visti=new Set(),[I,N]=(process.env.PARTE||'0/1').split('/').map(Number),elenca=d=>fs.readdirSync(R+'pubblico/'+d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?elenca(d+x.name+'/'):/\.html$/.test(x.name)&&x.name!=='404.html'?[d+x.name]:[]),coda=elenca('').sort().filter((_,i)=>i%N===I),dati={};
let attive=0;const giro=async()=>{const p=await b.newPage({viewport:{width:360,height:780}});p.on('pageerror',e=>err.push(e.message));p.on('response',r=>{if(!r.url().startsWith(B)&&!r.url().startsWith('data:'))ext.add(r.url());if(r.status()>=400)err.push(r.status()+' '+r.url())});
while(coda.length||attive){if(!coda.length){await new Promise(r=>setTimeout(r,20));continue}const u=coda.pop();if(visti.has(u))continue;visti.add(u);attive++;try{await p.goto(B+u);const i=await p.evaluate(()=>({t:document.title,d:document.querySelector('meta[name=description]').content.length,h1:document.querySelectorAll('h1').length,o:document.documentElement.scrollWidth-innerWidth,ld:!!JSON.parse(document.querySelector('[type="application/ld+json"]').textContent),l:[...document.querySelectorAll('a[href]')].map(a=>a.href.baseVal!==undefined?new URL(a.href.baseVal,location).href:a.href)}));
if(tit.has(i.t)||i.h1!==1||i.o>0||i.d>200)err.push(u+JSON.stringify({...i,l:0}));tit.add(i.t);dati[u]={t:i.t,l:[...new Set(i.l.filter(x=>x.startsWith(B)&&/\.html/.test(x)).map(x=>x.slice(B.length).split(/[#?]/)[0]))]}}finally{attive--}}cookie+=(await p.context().cookies()).length};
let cookie=0;const tit=new Set();await Promise.all([giro(),giro(),giro()]);
console.log('pagine visitate',visti.size,'esterni',[...ext],'cookie',cookie);
fs.writeFileSync(O+'pagine-'+I+'.json',JSON.stringify(dati));console.log('errori',err);await b.close();s.close()});
