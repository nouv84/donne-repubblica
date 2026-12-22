{
const $=i=>document.getElementById(i),lista=$('lista');
if(lista){
 const pulito=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'").toLowerCase();
 const schede=[...lista.children],totale=schede.length;
 const mostra=()=>{const q=pulito($('q').value.trim()),r=$('reg').value,u=$('ruo').value,t=$('tem').value;let n=0;
  schede.sort((a,b)=>$('ord').value==='a'?a.dataset.anno-b.dataset.anno:a.dataset.cognome.localeCompare(b.dataset.cognome,'it')).forEach(e=>{
   const ok=(!r||e.dataset.regione===r)&&(!u||e.dataset.ruoli.split('|').includes(u))&&(!t||e.dataset.temi.split('|').includes(t))&&pulito(e.textContent+' '+e.dataset.cerca).includes(q);e.hidden=!ok;n+=ok;lista.append(e)});
  $('tot').textContent=n?`${n} ${n===1?'scheda':'schede'} su ${totale}`:'Nessuna scheda corrisponde. Prova con un’altra parola o azzera i filtri.';
  $('via').hidden=!(q||r||u||t)};
 ['q','reg','ruo','tem','ord'].forEach(i=>$(i).addEventListener('input',mostra));
 $('via').addEventListener('click',()=>{['q','reg','ruo','tem'].forEach(i=>$(i).value='');mostra()});
 $('filtri').hidden=false;mostra();
 document.querySelectorAll('#aula a').forEach(a=>['pointerenter','focus'].forEach(e=>a.addEventListener(e,()=>$('nome').textContent=a.getAttribute('aria-label'))));
}
const m=$('modulo');
if(m){m.addEventListener('submit',e=>{e.preventDefault();
 const a=m.dataset.a,v=i=>$(i).value.trim(),t=['Donna: '+v('c-donna'),'Tipo: '+$('c-tipo').value,'','Informazione:',v('c-info'),'','Fonte:',v('c-fonte')].join('\n');
 const u='mailto:'+a+'?subject='+encodeURIComponent('Segnalazione: '+v('c-donna'))+'&body=',b=encodeURIComponent(t.replace(/\n/g,'\r\n')),lungo=u.length+b.length>1900;
 $('c-testo').value=t;$('c-ok').textContent='';$('c-esito').hidden=false;
 $('c-msg').textContent=lungo?'Il testo è lungo: copialo e incollalo nell’email che si è aperta, indirizzata a '+a+'.':'Se l’email non si è aperta, copia il testo e mandalo a '+a+'.';
 location.href=u+(lungo?'':b)});
$('c-copia').addEventListener('click',async()=>{const t=$('c-testo');t.select();let ok=false;
 try{await navigator.clipboard.writeText(t.value);ok=true}catch{try{ok=document.execCommand('copy')}catch{}}
 $('c-ok').textContent=ok?'Testo copiato.':'Il testo è selezionato: copialo dalla tastiera o dal menu.'})}
}
