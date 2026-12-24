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
 const regioni=[...document.querySelectorAll('.posti')].map(d=>({d,n:d.querySelector('summary span'),righe:[...d.querySelectorAll('li')].map(li=>({li,t:' '+pulito(li.textContent).replace(/[^a-z0-9]+/g,' ')}))})),totali=regioni.map(r=>r.n.textContent);
 const cerca=()=>{const q=pulito($('d-q').value).replace(/[^a-z0-9]+/g,' ').trim();let n=0;
  regioni.forEach((r,i)=>{const k=r.righe.filter(x=>!(x.li.hidden=!x.t.includes(' '+q))).length;n+=k;r.d.hidden=!k;
   // Con una ricerca si aprono insieme tutte le regioni trovate; senza, una alla volta
   q?r.d.removeAttribute('name'):r.d.setAttribute('name','posti');r.d.open=q.length>2&&k>0;r.n.textContent=q?k:totali[i]});
  $('d-tot').textContent=!q?'':n?(n===1?'1 risultato':n+' risultati'):'Nessun luogo trovato. Se ne conosci uno, segnalacelo.'};
 const apri=()=>{const d=location.hash.startsWith('#luoghi-')&&document.getElementById(location.hash.slice(1))?.closest('.posti');if(!d)return;if($('d-q').value){$('d-q').value='';cerca()}d.open=true;d.scrollIntoView({block:'start'});d.querySelector('summary').focus({preventScroll:true})};
 $('d-q').addEventListener('input',cerca);$('d-filtri').hidden=false;addEventListener('hashchange',apri);
 // Toccando di nuovo la stessa regione l’indirizzo non cambia: la riapriamo da qui
 document.querySelectorAll('.carta a[href^="#luoghi-"]').forEach(a=>a.addEventListener('click',()=>{if(a.getAttribute('href')===location.hash)apri()}));apri();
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
