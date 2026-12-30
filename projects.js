(()=>{
const open=document.getElementById('program-open'),before=document.getElementById('before-program'),after=document.getElementById('after-program');
open.addEventListener('click',()=>{
 const expanded=after.hidden;
 before.hidden=expanded;
 after.hidden=!expanded;
 open.setAttribute('aria-expanded',String(expanded));
 open.firstChild.textContent=expanded?'Скрыть подробности ':'Узнать подробнее ';
 open.lastElementChild.textContent=expanded?'−':'↗';
 if(expanded && matchMedia('(max-width:720px)').matches)open.scrollIntoView({block:'start'});
});
})();
