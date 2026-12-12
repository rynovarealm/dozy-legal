'use strict';
const menus=[...document.querySelectorAll('nav details')];
menus.forEach(menu=>menu.addEventListener('toggle',()=>{if(menu.open)menus.forEach(other=>{if(other!==menu)other.open=false})}));
document.addEventListener('click',e=>{menus.forEach(m=>{if(!m.contains(e.target))m.open=false})});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menus.forEach(m=>{if(m.open){m.open=false;m.querySelector('summary').focus()}})});
const search=document.getElementById('search');
if(search){const rows=[...document.querySelectorAll('.command')];const groups=[...document.querySelectorAll('.cmdgroup')];const filter=()=>{const q=search.value.trim().toLowerCase();let n=0;rows.forEach(r=>{r.hidden=!r.textContent.toLowerCase().includes(q)&&!r.closest('.cmdgroup').querySelector('h2').textContent.toLowerCase().includes(q);if(!r.hidden)n++});groups.forEach(g=>g.hidden=!g.querySelector('.command:not([hidden])'));document.getElementById('count').textContent=`${n} commands found`};search.addEventListener('input',filter);filter()}
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied!'}catch{b.textContent='Select command to copy'}setTimeout(()=>b.textContent='Copy',1800)}));
