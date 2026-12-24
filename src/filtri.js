{
const $=i=>document.getElementById(i),lista=$('lista'),pulito=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'").toLowerCase();
if(lista){
 const schede=[...lista.children],totale=schede.length,
  primo=matchMedia('(max-width:700px)').matches?8:24;let quante=history.state?.quante||primo,viste=[];
 const mostra=()=>{const q=pulito($('q').value.trim()),r=$('reg').value,u=$('ruo').value,t=$('tem').value;viste=[];
  // Chi ha la parola cercata nel nome viene prima di chi ce l’ha solo nel testo
  const nel=e=>q&&pulito(e.querySelector('h3').textContent).includes(q)?0:1;
  schede.sort((a,b)=>nel(a)-nel(b)||($('ord').value==='a'?a.dataset.anno-b.dataset.anno:a.dataset.cognome.localeCompare(b.dataset.cognome,'it'))).forEach(e=>{
   const ok=(!r||e.dataset.regione===r)&&(!u||e.dataset.ruoli.split('|').includes(u))&&(!t||e.dataset.temi.split('|').includes(t))&&pulito(e.textContent+' '+e.dataset.cerca).includes(q);if(ok)viste.push(e);e.hidden=!ok||viste.length>quante;lista.append(e)});
  const n=viste.length;$('altre').parentElement.hidden=n<=quante;$('altre').textContent=`Mostra altre ${Math.min(24,n-quante)} schede`;
  $('tot').textContent=n?`${n} ${n===1?'scheda':'schede'} su ${totale}`:'Nessuna scheda corrisponde. Prova con un’altra parola o azzera i filtri.';
  $('via').hidden=!(q||r||u||t)};
 ['q','reg','ruo','tem','ord'].forEach(i=>$(i).addEventListener('input',()=>{quante=primo;mostra()}));
 // Il numero di schede aperte resta nella cronologia: tornando indietro si ritrova il punto
 $('altre').addEventListener('click',()=>{const da=quante;quante+=24;history.replaceState({quante},'');mostra();viste[da]?.querySelector('a').focus({preventScroll:true})});
 $('via').addEventListener('click',()=>{['q','reg','ruo','tem'].forEach(i=>$(i).value='');quante=primo;mostra()});
 $('filtri').hidden=false;mostra();
 document.querySelectorAll('#aula a').forEach(a=>['pointerenter','focus'].forEach(e=>a.addEventListener(e,()=>$('nome').textContent=a.getAttribute('aria-label'))));
}
const linea=$('linea');
if(linea){
 const parole=t=>' '+pulito(t).replace(/[^a-z0-9]+/g,' ').trim(),
  date=[...linea.querySelectorAll('.tempo>li')].map(li=>({li,d:li.querySelector('details'),testo:parole(li.innerHTML.replace(/<[^>]*>/g,' '))})),
  decenni=[...linea.querySelectorAll('.decennio')].map(s=>({s,a:linea.querySelector(`.decenni a[href="#${s.id}"]`),n:s.querySelector('h2').textContent}));let viste=date;
 const scritta=()=>{$('l-tutte').textContent=viste.length&&viste.every(x=>x.d.open)?'Chiudi tutte':'Apri tutte'};
 const mostra=()=>{const q=parole($('l-q').value),t=$('l-tema').value;
  viste=date.filter(x=>(!t||x.li.dataset.temi.split('|').includes(t))&&x.testo.includes(q));
  // Se la ricerca trova poche date si aprono da sole: la parola può stare nel testo
  const apri=q.length>3&&viste.length<=10;date.forEach(x=>{x.li.hidden=!viste.includes(x);x.d.open=apri&&!x.li.hidden});
  const conte=decenni.map(x=>x.s.querySelectorAll('.tempo>li:not([hidden])').length),max=Math.max(1,...conte);
  decenni.forEach((x,i)=>{const n=conte[i];x.s.hidden=!n;x.a.firstElementChild.style.height=Math.round(n/max*28)+'px';x.a.setAttribute('aria-label',`${x.n}, ${n} ${n===1?'data':'date'}`);n?x.a.setAttribute('href','#'+x.s.id):x.a.removeAttribute('href')});
  const n=viste.length;$('l-tot').textContent=n?`${n} ${n===1?'data':'date'} su ${date.length}`:'Nessuna data corrisponde. Prova con un’altra parola o un altro tema.';
  $('l-caso').disabled=$('l-tutte').disabled=!n;scritta()};
 ['l-q','l-tema'].forEach(i=>$(i).addEventListener('input',mostra));
 $('l-tutte').addEventListener('click',()=>{const apri=!viste.every(x=>x.d.open);viste.forEach(x=>x.d.open=apri);scritta()});
 const porta=x=>{x.d.open=true;scritta();x.d.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});x.d.firstElementChild.focus({preventScroll:true})};
 let ultima;$('l-caso').addEventListener('click',()=>{const l=viste.length>1?viste.filter(x=>x!==ultima):viste;ultima=l[Math.floor(Math.random()*l.length)];porta(ultima)});
 // La data aperta finisce nell’indirizzo: si può condividere e si ritrova tornando indietro
 date.forEach(x=>{x.d.addEventListener('toggle',scritta);x.d.firstElementChild.addEventListener('click',()=>{if(!x.d.open)history.replaceState(history.state,'','#'+x.d.id)})});
 const daIndirizzo=()=>{const x=date.find(x=>'#'+x.d.id===location.hash);if(x){if(x.li.hidden){$('l-q').value=$('l-tema').value='';mostra()}x.d.open=true;x.d.scrollIntoView({block:'center'})}};
 // Il decennio che si sta leggendo resta segnato nella barra
 const occhio=new IntersectionObserver(v=>v.forEach(o=>{const a=decenni.find(x=>x.s===o.target).a;o.isIntersecting?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')}),{rootMargin:'-20% 0px -80% 0px'});
 decenni.forEach(x=>occhio.observe(x.s));
 $('l-filtri').hidden=false;mostra();addEventListener('hashchange',daIndirizzo);daIndirizzo();
}
if($('leggi')){
 const voci=[...document.querySelectorAll('.norme>li')].map(li=>({li,t:' '+pulito(li.textContent).replace(/[^a-z0-9]+/g,' ')})),anni=[...document.querySelectorAll('.decennio-leggi')];
 const cerca=()=>{const q=pulito($('g-q').value).replace(/[^a-z0-9]+/g,' ').trim(),n=voci.filter(v=>!(v.li.hidden=!v.t.includes(' '+q))).length;
  anni.forEach(d=>{const k=d.querySelectorAll('.norme>li:not([hidden])').length;d.hidden=!k;d.open=q.length>2&&k>0;d.querySelector('summary span').textContent=k===1?'1 legge':k+' leggi'});
  $('g-tot').textContent=!q?'':n?`${n} ${n===1?'legge':'leggi'} su ${voci.length}`:'Nessuna legge corrisponde. Prova con un’altra parola.'};
 $('g-q').addEventListener('input',cerca);$('g-filtri').hidden=false;
}
if($('elenco-luoghi')){
 const carta=$('carta-luoghi'),svg=carta.querySelector('svg'),nomi=$('nomi-luoghi'),scheda=$('luogo'),inizio=scheda.innerHTML,terre=[...svg.querySelectorAll('.terra')],ITALIA=[0,0,600,689],
  punti=[...svg.querySelectorAll('.punto')].map(a=>{const c=a.firstElementChild;return {a,c,r:a.dataset.r,x:+c.getAttribute('cx'),y:+c.getAttribute('cy'),raggio:+c.getAttribute('r'),li:$(a.getAttribute('href').slice(1)),nome:a.getAttribute('aria-label')}});
 let vista=ITALIA,moto,qui='';
 // Punti e nomi restano grandi uguali sullo schermo, a qualunque ingrandimento
 const disegna=v=>{vista=v;svg.setAttribute('viewBox',v.join(' '));const k=v[2]/600;punti.forEach(p=>p.c.setAttribute('r',p.raggio*(k<1?k*1.5:1)))};
 const scrivi=()=>{nomi.replaceChildren();if(!qui)return;const u=1/svg.getScreenCTM().a,messi=punti.filter(p=>p.r===qui).map(p=>{const g=+p.c.getAttribute('r');return [p.x-g,p.y-g,p.x+g,p.y+g]});
  // Prima i Comuni con più luoghi; un nome che ne coprirebbe un altro resta fuori e si legge toccando il punto
  punti.filter(p=>p.r===qui).sort((a,b)=>b.a.classList.contains('scelto')-a.a.classList.contains('scelto')||b.raggio-a.raggio).forEach(p=>{
   const t=document.createElementNS(svg.namespaceURI,'text');t.textContent=p.nome;t.style.fontSize=14*u+'px';t.style.strokeWidth=3*u+'px';nomi.append(t);
   const l=t.getComputedTextLength(),g=+p.c.getAttribute('r')+3*u,h=14*u;
   const posti=[[p.x+g,p.y+h*.35],[p.x-g-l,p.y+h*.35],[p.x-l/2,p.y-g],[p.x-l/2,p.y+g+h*.8]];
   const entra=q=>q[0]>=vista[0]&&q[2]<=vista[0]+vista[2]&&q[1]>=vista[1]&&q[3]<=vista[1]+vista[3],zona=([x,y])=>[x,y-h*.85,x+l,y+h*.2];
   // Il Comune scelto ha sempre il suo nome
   const posto=posti.find(z=>{const q=zona(z);return entra(q)&&!messi.some(m=>q[0]<m[2]&&q[2]>m[0]&&q[1]<m[3]&&q[3]>m[1])})||(p.a.classList.contains('scelto')?posti.find(z=>entra(zona(z))):null);
   if(!posto)return t.remove();t.setAttribute('x',posto[0]);t.setAttribute('y',posto[1]);messi.push([posto[0],posto[1]-h*.85,posto[0]+l,posto[1]+h*.2])})};
 const vai=v=>{cancelAnimationFrame(moto);nomi.replaceChildren();const da=vista,t0=performance.now(),d=matchMedia('(prefers-reduced-motion:reduce)').matches?0:450;
  const passo=t=>{const f=d?Math.min(1,Math.max(0,(t-t0)/d)):1,m=1-(1-f)**3;disegna(da.map((n,i)=>n+(v[i]-n)*m));f<1?moto=requestAnimationFrame(passo):scrivi()};passo(t0)};
 const mostraScheda=(titolo,...resto)=>{const h=document.createElement('h2');h.textContent=titolo;scheda.replaceChildren(h,...resto)};
 const inVista=()=>{const b=scheda.getBoundingClientRect();if(b.top>innerHeight-130||b.top<0)scheda.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
 const pulisci=()=>punti.forEach(p=>p.a.classList.remove('scelto'));
 const regione=(r,scritta=true)=>{const terra=terre.find(a=>a.dataset.r===r);if(!terra)return;qui=r;pulisci();carta.classList.add('vicina');$('tutta-italia').hidden=false;
  terre.forEach(a=>a.classList.toggle('qui',a===terra));punti.forEach(p=>{const s=p.r===r;p.a.classList.toggle('qui',s);p.a.tabIndex=s?0:-1});
  const b=terra.firstElementChild.getBBox(),k=Math.max(b.width/600,b.height/689)*1.12,w=600*k,h=689*k;vai([b.x+b.width/2-w/2,b.y+b.height/2-h/2,w,h]);
  if(scritta){const p=document.createElement('p'),a=document.createElement('a'),n=punti.filter(p=>p.r===r).length;a.href='#'+r;a.textContent='Leggi l’elenco della regione';p.append(n===1?'Un solo Comune, finora. Tocca il punto. ':`${n} Comuni. Tocca un punto, o cerca il nome qui sotto. `,a,'.');mostraScheda(terra.getAttribute('aria-label').replace(', ',': '),p)}};
 const italia=()=>{qui='';pulisci();carta.classList.remove('vicina');$('tutta-italia').hidden=true;punti.forEach(p=>p.a.tabIndex=-1);scheda.innerHTML=inizio;vai(ITALIA)};
 const scegli=p=>{if(qui!==p.r)regione(p.r,false);pulisci();p.a.classList.add('scelto');p.a.parentNode.append(p.a);
  const l=document.createElement('ul');p.li.querySelectorAll('span').forEach(s=>{const x=document.createElement('li');x.innerHTML=s.innerHTML;l.append(x)});mostraScheda(p.nome,l);
  history.replaceState(history.state,'',p.a.getAttribute('href'));if(vista[2]<599)scrivi();inVista()};
 // Con il dito basta andare vicino: si sceglie il punto più vicino al tocco
 const vicino=e=>{const m=svg.getScreenCTM(),x=(e.clientX-m.e)/m.a,y=(e.clientY-m.f)/m.d;const o=punti.filter(p=>p.r===qui).map(p=>({p,d:Math.hypot(p.x-x,p.y-y)*m.a})).sort((a,b)=>a.d-b.d)[0];return o&&o.d<26?o.p:null};
 svg.addEventListener('click',e=>{const a=e.target.closest('a');if(e.metaKey||e.ctrlKey||e.button)return;e.preventDefault();
  if(a?.classList.contains('punto')&&!e.detail){const p=punti.find(p=>p.a===a);scegli(p);p.a.focus();return}
  const p=qui&&e.detail?vicino(e):null;if(p)return scegli(p);if(a?.dataset.r&&a.dataset.r!==qui)regione(a.dataset.r)});
 $('tutta-italia').addEventListener('click',()=>{const r=qui;italia();terre.find(a=>a.dataset.r===r)?.focus({preventScroll:true})});
 carta.addEventListener('keydown',e=>{if(e.key==='Escape'&&qui)$('tutta-italia').click()});
 addEventListener('resize',()=>{if(qui)scrivi()});
 const regioni=[...document.querySelectorAll('.posti')].map(d=>({d,n:d.querySelector('summary span'),righe:[...d.querySelectorAll('li')].map(li=>({li,t:' '+pulito(li.textContent).replace(/[^a-z0-9]+/g,' ')}))})),totali=regioni.map(r=>r.n.textContent);
 const cerca=()=>{const q=pulito($('d-q').value).replace(/[^a-z0-9]+/g,' ').trim();let n=0;if(qui)italia();
  regioni.forEach((r,i)=>{const k=r.righe.filter(x=>!(x.li.hidden=!x.t.includes(' '+q))).length;n+=k;r.d.hidden=!k;
   // Con una ricerca si aprono insieme tutte le regioni trovate; senza, una alla volta
   q?r.d.removeAttribute('name'):r.d.setAttribute('name','posti');r.d.open=q.length>2&&k>0;r.n.textContent=q?k:totali[i]});
  // Sulla mappa restano accesi solo i Comuni trovati
  punti.forEach(p=>p.a.classList.toggle('spento',p.li.hidden));
  $('d-tot').textContent=!q?'':n?(n===1?'1 risultato':n+' risultati')+', accesi anche sulla mappa':'Nessun luogo trovato. Se ne conosci uno, segnalacelo.'};
 const apri=()=>{const h=location.hash.slice(1),p=punti.find(p=>p.li.id===h),d=h.startsWith('luoghi-')&&document.getElementById(h)?.closest('.posti');if(!p&&!d)return;if($('d-q').value){$('d-q').value='';cerca()}
  if(p){const c=p.li.closest('.posti');c.open=false;scegli(p);carta.parentNode.scrollIntoView({block:'start'});return}
  d.open=true;d.scrollIntoView({block:'start'});d.querySelector('summary').focus({preventScroll:true})};
 $('d-q').addEventListener('input',cerca);$('d-filtri').hidden=false;addEventListener('hashchange',apri);
 scheda.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.getAttribute('href')===location.hash)apri()});apri();
 // Al caricamento il browser scorre da solo fino all’elenco: torniamo sulla mappa
 if(document.readyState!=='complete')addEventListener('load',()=>setTimeout(apri,60));
}
const m=$('modulo');
if(m){m.addEventListener('submit',async e=>{e.preventDefault();
 const a=m.dataset.a,v=i=>$(i).value.trim(),t=['Donna: '+v('c-donna'),'Tipo: '+$('c-tipo').value,'','Informazione:',v('c-info'),'','Fonte:',v('c-fonte')].join('\n');
 const u='mailto:'+a+'?subject='+encodeURIComponent('Segnalazione: '+v('c-donna'))+'&body=',b=encodeURIComponent(t.replace(/\n/g,'\r\n')),lungo=u.length+b.length>1900;
 $('c-testo').value=t;
 if(m.action.startsWith('https://submit-form.com/')){
  const k=m.querySelector('button'),s=$('c-inviata'),d=Object.fromEntries(new FormData(m));if(k.disabled)return;
  if(!d.email)delete d.email;d._email={subject:'Segnalazione: '+v('c-donna')};
  k.disabled=true;s.textContent='Invio in corso…';$('c-esito').hidden=true;
  try{const x=await fetch(m.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d),signal:AbortSignal.timeout(15000)});if(!x.ok)throw 0;m.reset();s.textContent='Grazie, la segnalazione è arrivata. La controlliamo sulla fonte.'}
  catch{s.textContent='';$('c-ok').textContent='';$('c-esito').hidden=false;$('c-msg').textContent='L’invio non è riuscito. Copia il testo e mandalo a '+a+'.'}
  k.disabled=false;return}
 $('c-ok').textContent='';$('c-esito').hidden=false;
 $('c-msg').textContent=lungo?'Il testo è lungo: copialo e incollalo nell’email che si è aperta, indirizzata a '+a+'.':'Se l’email non si è aperta, copia il testo e mandalo a '+a+'.';
 location.href=u+(lungo?'':b)});
$('c-copia').addEventListener('click',async()=>{const t=$('c-testo');t.select();let ok=false;
 try{await navigator.clipboard.writeText(t.value);ok=true}catch{try{ok=document.execCommand('copy')}catch{}}
 $('c-ok').textContent=ok?'Testo copiato.':'Il testo è selezionato: copialo dalla tastiera o dal menu.'})}
}
