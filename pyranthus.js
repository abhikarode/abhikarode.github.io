(() => {
const list=document.querySelector('.tabs');
if(!list)return;
const tabs=[...list.querySelectorAll('a')], panels=tabs.map(t=>document.getElementById(t.hash.slice(1)));
if(panels.some(p=>!p))return;
list.setAttribute('role','tablist');list.setAttribute('aria-label','Product walkthroughs');
function select(i,focus=false){tabs.forEach((t,n)=>{t.setAttribute('aria-selected',String(i===n));t.tabIndex=i===n?0:-1;panels[n].hidden=i!==n}); if(focus)tabs[i].focus();}
tabs.forEach((t,i)=>{t.setAttribute('role','tab');t.setAttribute('aria-controls',panels[i].id);panels[i].setAttribute('role','tabpanel');panels[i].tabIndex=0;
t.addEventListener('click',e=>{e.preventDefault();select(i)});
t.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else if(e.key!==' ')return;else j=i;e.preventDefault();select(j,true);});});
panels.forEach(p=>{
const steps=[...p.querySelectorAll('li')], box=document.createElement('div'), button=document.createElement('button'), status=document.createElement('output');
let current=-1;box.className='demo-controls';button.type='button';button.textContent='Walk through example';status.setAttribute('aria-live','polite');
button.addEventListener('click',()=>{current=(current+1)%steps.length;steps.forEach((s,n)=>{s.toggleAttribute('data-current',n===current);if(n===current)s.setAttribute('aria-current','step');else s.removeAttribute('aria-current');});status.textContent='STEP '+(current+1)+' / '+steps.length;button.textContent=current===steps.length-1?'Start again ↺':'Next step →';});
box.append(button,status);p.append(box);
});
select(Math.max(0,tabs.findIndex(t=>t.hash===location.hash)));
})();
