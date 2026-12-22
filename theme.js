/* HOLO THEME: скрипт оформления. Подключается ПОСЛЕ основного скрипта и не трогает логику */
(function(){try{
const $=s=>document.querySelector(s);

/* 1. Свои анимированные иконки (ставим ПЕРЕД старыми, поэтому они главнее) */
const wrap=document.createElement('div');
wrap.innerHTML=`<svg width="0" height="0" style="position:absolute"><defs>
<linearGradient id="hgs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6d0"/><stop offset=".5" stop-color="#ffc766"/><stop offset="1" stop-color="#ff8f3d"/></linearGradient>
<symbol id="i-star" viewBox="0 0 48 48"><path class="stp" d="M24 4l5.8 12.6 13.7 1.6-10.2 9.3 2.8 13.6L24 34.2 11.9 41.1l2.8-13.6L4.5 18.2l13.7-1.6z" fill="url(#hgs)" stroke="#fff3c9" stroke-width="1.5" stroke-linejoin="round"/><path class="gl" d="M15 9l1.3 4.2 4.2 1.3-4.2 1.3L15 20l-1.3-4.2L9.5 14.5l4.2-1.3z" fill="#fff"/></symbol>
<symbol id="i-wallet" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"><path d="M4 7.5A2.5 2.5 0 016.5 5H18v3"/><rect x="3" y="8" width="18" height="12" rx="3"/><circle cx="16.5" cy="14" r="1.4" fill="currentColor"/><circle class="cn" cx="10" cy="2.5" r="2" fill="#ffc766" stroke="none"/></symbol>
<symbol id="i-shop" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path class="aw" d="M4 9l1.5-5h13L20 9z"/><path d="M4 9v1a2.5 2.5 0 005 0 2.5 2.5 0 006 0 2.5 2.5 0 005 0V9M5.5 13v7h13v-7M10 20v-4h4v4"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle class="hd" cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.6-7 8-7s8 2.5 8 7"/></symbol>
</defs></svg>`;
document.body.prepend(wrap.firstChild);

/* 2. Приветствие: 3D-монета, орбиты и искры */
const sp=$('#splash');
if(sp){
  const st=sp.querySelector('.stage');
  let sl='';for(let z=-8;z<=8;z+=2)sl+=`<i style="transform:translateZ(${z}px);background:${z%4?'#b9791f':'#ffd98a'}"></i>`;
  const star='<svg viewBox="0 0 48 48"><use href="#i-star"/></svg>';
  const hx=document.createElement('div');hx.className='hx';
  hx.innerHTML=`<div class="rg r1"></div><div class="rg r2"></div><div class="coin">${sl}<i class="f">${star}</i><i class="b">${star}</i></div>`;
  st&&st.appendChild(hx);
  for(let i=0;i<16;i++){
    const b=document.createElement('b');b.className='sp';const s=7+Math.random()*10;
    b.style.cssText=`left:${5+Math.random()*90}%;top:${6+Math.random()*68}%;width:${s}px;height:${s}px;animation-delay:${(Math.random()*2.6).toFixed(2)}s;animation-duration:${(1.8+Math.random()*2).toFixed(2)}s`;
    sp.appendChild(b);
  }
}

/* 3. Волна от нажатия и блик на плитках */
document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('.btn,.ghost,.chips button,.meth,.tile,.back,.segbig button');
  if(!b)return;
  const r=b.getBoundingClientRect(),z=Math.max(r.width,r.height)*2,p=document.createElement('span');
  p.className='rp';p.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;
  b.appendChild(p);setTimeout(()=>p.remove(),700);
  if(b.classList.contains('tile'))b.classList.add('g');
});
['pointerup','pointercancel','pointerleave'].forEach(ev=>document.addEventListener(ev,e=>{const t=e.target.closest&&e.target.closest('.tile');t&&t.classList.remove('g')},true));
document.addEventListener('pointermove',e=>{
  const t=e.target.closest('.tile');if(!t)return;
  const r=t.getBoundingClientRect();
  t.style.setProperty('--gx',((e.clientX-r.left)/r.width*100)+'%');t.style.setProperty('--gy',((e.clientY-r.top)/r.height*100)+'%');
});

/* 4. Текстовые звёздочки заменяем на нарисованную анимированную звезду */
const STAR='<svg class="sg" width="1em" height="1em"><use href="#i-star" width="1em" height="1em"/></svg>';
const safe=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function fix(root){
  if(!root||root.nodeType!==1&&root.nodeType!==3)return;
  const base=root.nodeType===3?root.parentNode:root;if(!base)return;
  const w=document.createTreeWalker(base,NodeFilter.SHOW_TEXT),hit=[];
  while(w.nextNode()){const n=w.currentNode,pn=n.parentNode.nodeName;if(n.nodeValue.includes('★')&&pn!=='SCRIPT'&&pn!=='STYLE'&&pn!=='TEXTAREA')hit.push(n)}
  hit.forEach(n=>{const s=document.createElement('span');s.innerHTML=safe(n.nodeValue).replace(/★/g,STAR);n.replaceWith(s)});
}
let q=false;
new MutationObserver(m=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;m.forEach(x=>{x.addedNodes.forEach(fix);if(x.type==='characterData')fix(x.target)})})})
  .observe(document.body,{childList:true,subtree:true,characterData:true});
fix(document.body);

/* 5. Короткая надпись на кнопке канала, чтобы влезала в плитку */
const cb=$('#chanBtn');if(cb)cb.textContent='Подписаться';
}catch(e){console.warn('theme',e)}})();
