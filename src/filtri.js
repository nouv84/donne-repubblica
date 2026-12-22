{
const $=i=>document.getElementById(i),lista=$('lista');
if(lista){
 const pulito=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'").toLowerCase();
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
