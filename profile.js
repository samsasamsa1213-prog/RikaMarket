/* ПРОФИЛЬ + КОШЕЛЁК С 3D-КАРТОЙ + СНЕГ. Подключать ПОСЛЕ theme.js. Старые кнопки и обработчики остаются рабочими */
(function(){try{
const $=s=>document.querySelector(s);
const hap=t=>{try{Telegram.WebApp.HapticFeedback.impactOccurred(t||'light')}catch(e){}};
const t2=$('#t2');if(!t2)return;

/* валюта переезжает в шапку, как на скрине */
const cur=$('#cur'),top=$('.top');
if(cur&&top){top.appendChild(cur);setTimeout(()=>window.dispatchEvent(new Event('resize')),50)}

/* старый профиль прячем за экран (id и обработчики живы), строим новый */
const src=document.createElement('div');src.className='pf-src';
[...t2.children].forEach(c=>src.appendChild(c));
t2.appendChild(src);

const I=(p,w)=>`<svg width="${w||24}" height="${w||24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const chev='<svg class="pf-chv" width="20" height="20"><use href="#i-next" width="20" height="20"/></svg>';
const row=(id,ic,t,v)=>`<button class="pf-row" id="${id}"><span class="pf-ico">${ic}</span><span class="pf-t">${t}</span>${v||''}${chev}</button>`;
const NOTE='<svg class="ic" viewBox="0 0 48 48"><defs><linearGradient id="pfb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1c2"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs><rect x="5" y="15" width="34" height="20" rx="4" fill="#c98a2e" transform="rotate(-10 22 25)"/><g class="bn"><rect x="9" y="15" width="34" height="20" rx="4" fill="url(#pfb)" stroke="#fff3c9" stroke-width="1.2"/><circle cx="26" cy="25" r="5.5" fill="none" stroke="#a8650f" stroke-width="2"/><path d="M13 20v10M39 20v10" stroke="#a8650f" stroke-width="2" stroke-linecap="round"/></g></svg>';
const CHAT='<svg class="ic" viewBox="0 0 48 48"><defs><linearGradient id="pfc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fb0ff"/><stop offset="1" stop-color="#3b63ff"/></linearGradient></defs><rect x="5" y="7" width="28" height="20" rx="7" fill="url(#pfc)"/><path d="M11 26v8l8-8z" fill="#4a6fff"/><rect x="17" y="21" width="26" height="18" rx="7" fill="#7fe0ff"/><path d="M37 38v7l-8-7z" fill="#7fe0ff"/><g fill="#fff"><circle class="d1" cx="13" cy="17" r="2"/><circle class="d2" cx="19" cy="17" r="2"/><circle class="d3" cx="25" cy="17" r="2"/></g></svg>';

const ui=document.createElement('div');ui.className='pf';
ui.innerHTML=`
<div class="pf-top">
  <div class="pf-av"><div class="pf-avi" id="pfAv"></div>
    <button class="pf-dice" id="pfDice" aria-label="Сменить аватарку">${I('<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/>',20)}</button></div>
  <div class="pf-name"><span id="pfName">Гость</span>${I('<g class="sn"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M12 5l-2-2M12 5l2-2M12 19l-2 2M12 19l2 2"/></g>',24)}</div>
  <div class="pf-user" id="pfUser">@guest</div>
  <button class="pf-pill" id="pfBal">Баланс: <b id="pfBalV">0 ₽</b><svg width="20" height="20"><use href="#i-next" width="20" height="20"/></svg></button>
</div>
<div class="pf-act">
  <button class="pf-big" id="pfTop">${NOTE}<span>Пополнить</span></button>
  <button class="pf-big" id="pfSup">${CHAT}<span>Поддержка</span></button>
</div>
<div class="pf-list">
  ${row('pfOps','<svg width="26" height="26"><use href="#i-clock" width="26" height="26"/></svg>','Мои покупки','<b class="pf-v" id="pfOpsV">0</b>')}
  ${row('pfChan',I('<path d="M4 10v4h3l7 4V6L7 10z"/><path class="wv1" d="M17 9.5a3.5 3.5 0 010 5"/><path class="wv2" d="M19.5 7a7 7 0 010 10"/>'),'Канал Рика')}
  ${row('pfRules',I('<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path class="ck2" d="M8.5 12l2.5 2.5 4.5-5"/>'),'Правила маркета')}
  ${row('pfOwner',I('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.6-7 8-7s8 2.5 8 7"/>'),'Владелец','<span class="pf-v">@userrik</span>')}
  <div id="pfAdminW" style="display:none">${row('pfAdmin',I('<g class="gr"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></g>'),'Админ-панель')}</div>
</div>`;
t2.appendChild(ui);

/* окно кошелька с 3D-картой */
const star='<svg viewBox="0 0 48 48"><use href="#i-star"/></svg>';
const wal=document.createElement('div');wal.id='wal';
wal.innerHTML=`
<div class="pgh"><button class="back" id="walBack"><svg class="i"><use href="#i-back"/></svg></button><h2>Пополнение</h2></div>
<div class="wal-b">
  <div class="c3-stage" id="c3s"><div class="c3"><div class="c3-in" id="c3in">
    <div class="c3-f">
      <div class="c3-r"><div class="c3-brand">${star}Rik Market</div>
        <svg class="c3-nfc" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M8 8a6 6 0 010 8"/><path d="M12 5.5a10 10 0 010 13"/><path d="M16 3a14 14 0 010 18"/></svg></div>
      <div class="c3-chip"></div>
      <div><span class="c3-lbl">Баланс</span><div class="c3-bal" id="c3bal">0 ₽</div></div>
      <div class="c3-num">0000 0000 0000 0000</div>
      <div class="c3-r"><div><span class="c3-s">Владелец карты</span><span class="c3-v" id="c3name">RIK MARKET</span></div>
        <div><span class="c3-s">Действует до</span><span class="c3-v">00/00</span></div><div class="c3-mc"><i></i><i></i></div></div>
    </div>
    <div class="c3-b"><div class="c3-st"></div><div class="c3-sg">000</div><div class="c3-bt">Rik Market · 0000 0000 0000 0000<br>Поддержка: @userrik</div></div>
  </div></div></div>
  <p class="c3-hint">Крути карту пальцем, тапни, чтобы перевернуть</p>
  <div class="wal-note">Звёзды: <b>1 ★ = 0,90 ₽</b>, от 1 звезды. Crypto Bot: от 50 ₽. Зачисление приходит автоматически после оплаты.</div>
  <button class="btn" id="walPay">Пополнить баланс</button>
</div>`;
document.body.appendChild(wal);

/* зеркало данных старого профиля в новый */
const g=s=>document.querySelector(s),txt=(s,v)=>{const e=g(s);if(e&&e.textContent!==v)e.textContent=v};
let lastAv='';
function sync(){
  const b=g('#bal');if(!b)return;
  txt('#pfBalV',b.textContent);txt('#c3bal',b.textContent);
  const n=g('#pn').textContent;txt('#pfName',n);txt('#c3name',n.toUpperCase());
  txt('#pfUser',g('#pu').textContent.split(' · ')[0]);
  txt('#pfOpsV',g('#s1').textContent);
  const av=g('#av').innerHTML.replace(/av(\d+)/g,'avc$1');
  if(av!==lastAv){lastAv=av;g('#pfAv').innerHTML=av}
  const ad=g('#adminBox');g('#pfAdminW').style.display=(ad&&ad.style.display!=='none'&&ad.style.display!=='')?'block':'none';
}
let q=false;
new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;sync()})}).observe(src,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['style']});
sync();

/* клики */
const open=()=>{sync();wal.scrollTop=0;wal.classList.add('on');hap('medium')};
g('#pfTop').onclick=open;g('#pfBal').onclick=open;
g('#walBack').onclick=()=>{wal.classList.remove('on');hap('light')};
g('#walPay').onclick=()=>{g('#top').click()};
g('#pfSup').onclick=()=>g('#owner').click();
g('#pfOwner').onclick=()=>g('#owner').click();
g('#pfChan').onclick=()=>g('#chanBtn').click();
g('#pfOps').onclick=()=>g('nav button[data-t="1"]').click();
g('#pfAdmin').onclick=()=>g('#adminBtn').click();
g('#pfDice').onclick=()=>g('#rr').click();
g('#pfRules').onclick=()=>g('#terms').classList.add('on');
const ts=g('#terms .sheet');
if(ts){const b=document.createElement('button');b.className='ghost';b.style.cssText='margin-top:12px;width:100%';b.textContent='Закрыть';b.onclick=()=>g('#terms').classList.remove('on');ts.appendChild(b)}

/* 3D-карта: тяни, чтобы крутить, тапни, чтобы перевернуть */
(function(){
  const st=g('#c3s'),c=g('#c3in');let ry=-18,rx=8,drag=false,sx=0,sy=0,bry=0,brx=0,moved=0;
  const put=a=>{c.style.transition=a?'transform .6s cubic-bezier(.2,.9,.2,1)':'none';c.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`};
  st.addEventListener('pointerdown',e=>{drag=true;moved=0;sx=e.clientX;sy=e.clientY;bry=ry;brx=rx;try{st.setPointerCapture(e.pointerId)}catch(_){}});
  st.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-sx,dy=e.clientY-sy;moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));ry=bry+dx*.7;rx=Math.max(-35,Math.min(35,brx-dy*.35));put(false)});
  const end=()=>{if(!drag)return;drag=false;ry=moved<6?Math.round(ry/180)*180+180:Math.round(ry/180)*180;rx=8;put(true);hap('light')};
  st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
})();

/* лёгкая волна от нажатия на новые кнопки */
document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('.pf-big,.pf-row,.pf-pill,.pf-dice');if(!b)return;
  const r=b.getBoundingClientRect(),z=Math.max(r.width,r.height)*2,p=document.createElement('span');
  p.className='rp';p.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;
  b.appendChild(p);setTimeout(()=>p.remove(),700);
});

/* снег */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const cv=document.createElement('canvas');cv.id='snow';document.body.appendChild(cv);
  const x=cv.getContext('2d'),dpr=Math.min(window.devicePixelRatio||1,2);let W=0,H=0;
  const rs=()=>{W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener('resize',rs);
  const mk=r=>({x:Math.random()*W,y:r?Math.random()*H:-10,r:.8+Math.random()*2.4,s:.25+Math.random()*.7,d:Math.random()*6.28,w:.4+Math.random()*.8,a:.25+Math.random()*.5});
  const fl=Array.from({length:Math.round(Math.min(46,W/9))},()=>mk(true));
  let t=0,run=false;
  const loop=()=>{if(document.hidden){run=false;return}
    x.clearRect(0,0,W,H);t+=.01;
    for(const p of fl){p.y+=p.s;p.x+=Math.sin(t*p.w+p.d)*.35;if(p.y>H+10){Object.assign(p,mk(false))}
      x.beginPath();x.fillStyle='rgba(255,255,255,'+p.a+')';x.arc(p.x,p.y,p.r,0,6.283);x.fill()}
    requestAnimationFrame(loop)};
  const go=()=>{if(!run){run=true;loop()}};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)go()});go();
}
}catch(e){console.warn('profile',e)}})();
