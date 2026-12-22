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
if(m)m.addEventListener('submit',async e=>{e.preventDefault();
 const t=['Donna: '+$('c-donna').value,'Tipo: '+$('c-tipo').value,'Informazione: '+$('c-info').value,'Fonte: '+$('c-fonte').value].join('\n');
 $('c-testo').value=t;$('c-esito').hidden=false;
 try{await navigator.clipboard.writeText(t);$('c-msg').textContent='Segnalazione copiata.'}catch{$('c-msg').textContent='Seleziona il testo e copialo.';$('c-testo').select()}});
}
