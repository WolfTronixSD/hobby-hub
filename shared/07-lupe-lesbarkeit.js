
/* ---------- Lupe: Karte antippen = groß anzeigen (Handkarten: lange drücken) ---------- */
(function(){const st=document.createElement('style');st.textContent=`#zoomOv{position:fixed;inset:0;z-index:9999;background:rgba(10,14,24,.72);display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
#zoomOv.show{display:flex;animation:zIn .14s ease-out}@keyframes zIn{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
#zoomOv .zrow{display:flex;gap:2vw;justify-content:center;flex-wrap:wrap;max-width:96vw}
#zoomOv .card{position:relative!important;left:auto!important;top:auto!important;transform:none!important;transition:none!important;pointer-events:none;box-shadow:0 10px 30px rgba(0,0,0,.5)}
#zoomOv .zhint{color:#fff;font:500 14px system-ui;opacity:.8}
.rcs[data-cids],.mcs[data-cids]{cursor:zoom-in}
.card{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}`;document.head.appendChild(st);
 const ov=document.createElement('div');ov.id='zoomOv';document.body.appendChild(ov);
 let held=false;
 function show(ids,hold){const cs=ids.map(id=>DECK.find(c=>c.id===id)).filter(Boolean);if(!cs.length)return;const n=cs.length;
  const w=Math.min(innerWidth*(n===1?.62:Math.min(.44,.9/n)),innerHeight*(n<=2?.55:.4)/1.5,320);
  ov.innerHTML=`<div class="zrow">${cs.map(c=>`<div class="card" style="font-size:${w}px;color:${suitColor(c.s)}">${cardSvg(c)}</div>`).join('')}</div><div class="zhint">${hold?_t('Loslassen zum Schließen','Release to close'):_t('Tippen zum Schließen','Tap to close')}</div>`;
  ov.classList.add('show');held=!!hold}
 function hide(){ov.classList.remove('show');held=false}
 ov.addEventListener('click',e=>{e.stopPropagation();hide()});
 window.zoomCards=show;
 const isHand=el=>{try{for(const v of handEls.values())if(v===el)return true}catch(e){}return false};
 let lp=null,sx=0,sy=0,eat=false;
 document.addEventListener('pointerdown',e=>{if(ov.classList.contains('show'))return;const el=e.target.closest&&e.target.closest('.card[data-id]');if(!el||!isHand(el))return;
  sx=e.clientX;sy=e.clientY;clearTimeout(lp);lp=setTimeout(()=>{lp=null;eat=true;try{navigator.vibrate&&navigator.vibrate(15)}catch(x){}show([el.dataset.id],true)},420)},true);
 document.addEventListener('pointermove',e=>{if(lp&&Math.hypot(e.clientX-sx,e.clientY-sy)>12){clearTimeout(lp);lp=null}},true);
 const up=()=>{if(lp){clearTimeout(lp);lp=null}if(held)setTimeout(hide,60)};
 document.addEventListener('pointerup',up,true);document.addEventListener('pointercancel',up,true);
 document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.card'))e.preventDefault()},true);
 document.addEventListener('click',e=>{if(eat){eat=false;e.stopPropagation();e.preventDefault();return}
  if(ov.classList.contains('show'))return;const t=e.target;if(!t.closest)return;
  const grp=t.closest('.rcs[data-cids],.mcs[data-cids]');if(grp&&!grp.closest('button,a,label,.chip,[data-g],[data-res]')){e.stopPropagation();e.preventDefault();show(grp.dataset.cids.split(','));return}
  const el=t.closest('.card[data-id]');if(el&&!isHand(el)&&!t.closest('#overlay')){show([el.dataset.id]);return}
  if(t.closest('#overlay,button,.pill,.chip,#hud,.plate'))return;try{const hit=trickEls.slice().reverse().find(o=>{if(!o.el||!o.el.dataset.id||!o.el.isConnected)return false;const r=o.el.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom});if(hit)show([hit.el.dataset.id])}catch(x){}},true);
})();

/* ---------- Lesbarkeit: große Karten, zwei Reihen, Kontrast, letzter Stich groß, Karten ansagen ---------- */
function CWF(){return P.cfg.bigc?1.15:1}
function rows2On(n){return !!(P.cfg.rows2&&L&&!L.land&&n>6)}
{const _hp=handPos;handPos=function(i,n){if(!rows2On(n))return _hp(i,n);const top=Math.ceil(n/2),row=i<top?0:1,m=row?n-top:top,j=row?i-top:i;
 const step=Math.min(L.cw*.98,(L.handSpan-L.cw)/Math.max(1,m-1));const tot=step*(m-1);return{x:L.handCx-tot/2+j*step,y:L.handTop+L.ch/2+(row?L.ch*.43:-L.ch*.02),rot:0}}}
{const _sc=suitColor;suitColor=function(s){if(!P.cfg.hic)return _sc(s);return P.cfg.four?['#c25e00','#b5000e','#0a6a2a','#000'][s]:(s<2?'#b0000c':'#000')}}
function restyleAll(){const re=(el,id)=>{const c=DECK.find(x=>x.id===id);if(!c)return;el.style.color=suitColor(c.s);el.innerHTML=cardSvg(c)};try{for(const[id,el]of handEls)re(el,id)}catch(e){}try{trickEls.forEach(t=>t.el.dataset.id&&re(t.el,t.el.dataset.id))}catch(e){}}
function applyRead(){document.body.classList.toggle('hic',!!P.cfg.hic);try{layout()}catch(e){}}
(function(){const st=document.createElement('style');st.textContent=`body.hic .card svg text{paint-order:stroke;stroke:currentColor;stroke-width:1.3px}
#lastBig{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:60;background:rgba(255,250,238,.96);border-radius:18px;padding:10px 12px 8px;box-shadow:0 10px 40px rgba(0,0,0,.45);display:flex;gap:8px;align-items:flex-end;animation:zIn .15s ease-out;max-width:96vw}
#lastBig .lb{display:flex;flex-direction:column;align-items:center;font:600 12px system-ui;color:#3a2a14;gap:3px}#lastBig .lb.w{color:#0b7a3b}#lastBig .lb.w .rcs{outline:3px solid #19a35a;outline-offset:2px;border-radius:7px}
#lastBig{flex-wrap:wrap;justify-content:center}#lastBig .lp{flex-basis:100%;text-align:center;font:700 14px system-ui;color:#3a2a14;margin-bottom:2px}`;document.head.appendChild(st)})();
try{document.body.classList.toggle('hic',!!P.cfg.hic)}catch(e){}

/* letzter Stich groß */
{const _ct=collectTrick;collectTrick=async function(w){try{if(P.cfg.lastBig&&!AUTO&&!TURBO&&trickEls.length){const items=trickEls.map(t=>({seat:t.seat,c:DECK.find(x=>x.id===t.el.dataset.id)})).filter(x=>x.c);
  if(items.length){const cw=Math.min(innerWidth*(items.length>3?.19:.24),110);const d=document.createElement('div');d.id='lastBig';
   d.innerHTML=`<div class="lp">${xEsc(NM(w))} ${_t('nimmt den Stich','takes the trick')} · ${cardPts(items.map(x=>x.c))} ${_t('Augen','pts')}</div>`+items.map(x=>`<div class="lb${x.seat===w?' w':''}">${realCards([x.c],cw)}<span>${xEsc(NM(x.seat))}</span></div>`).join('');
   document.body.appendChild(d);let done;const p=new Promise(r=>done=r);d.onclick=()=>done();setTimeout(done,P.cfg.fast?750:1150);await p;d.remove()}}}catch(e){const x=document.getElementById('lastBig');if(x)x.remove()}
 return _ct.apply(this,arguments)}}

/* Karten ansagen (KI-Stimmen) */
const CARD_SN=['Karo','Herz','Pik','Kreuz'],CARD_RN={'7':'Sieben','8':'Acht','9':'Neun','10':'Zehn','B':'Bube','D':'Dame','K':'König','A':'Ass'};
function cardSpeech(c){return CARD_SN[c.s]+' '+(CARD_RN[c.r]||c.r)}
{const _ap=animatePlay;animatePlay=function(seat,card){const out=_ap.apply(this,arguments);try{if(P.cfg.annCard&&seat!==0&&!(typeof EN!=='undefined'&&EN)&&P.cfg.voice&&!P.cfg.muted&&!AUTO&&!TURBO&&card)hdSay(seat,cardSpeech(card))}catch(e){}return out}}
{const _hl=hdLoad;hdLoad=function(k){const had=HDV.pk[k]||HDV.ld[k];_hl.apply(this,arguments);if(had||!P.cfg.annCard||/^en/.test(k))return;const pr=HDV.ld[k];if(!pr)return;
 HDV.ld[k]=pr.then(()=>fetch('voices/cards-'+k+'.json?r=1',{cache:'force-cache'}).then(r=>r.ok?r.json():null).catch(()=>null)).then(c=>{if(c&&c.t&&HDV.pk[k])Object.assign(HDV.pk[k],c.t)}).catch(()=>{})}}
function readReloadVoices(){try{HDV.pk={};HDV.ld={};hdPreload()}catch(e){}}

/* Einstellungen im Fenster „Tisch & Karten“ */
{const _ol=openLook;openLook=function(){const out=_ol.apply(this,arguments);try{const p=document.querySelector('#overlay .panel');const last=p&&p.querySelector('.row:last-of-type');if(!last)return out;const c=P.cfg;
 const chip=(k,l)=>`<button class="chip${c[k]?' sel':''}" data-rd="${k}">${l}</button>`;const box=document.createElement('div');
 box.innerHTML=`<p class="mh" style="text-align:center">${_t('Gut lesbar','Readability')}</p><div class="row" style="flex-wrap:wrap">${chip('bigc','🔎 '+_t('Große Karten','Big cards'))}${chip('rows2','🃏 '+_t('Hand in zwei Reihen','Hand in two rows'))}${chip('hic','🌗 '+_t('Starker Kontrast','High contrast'))}${chip('lastBig','🖐️ '+_t('Letzten Stich groß zeigen','Show last trick big'))}${(typeof EN!=='undefined'&&EN)?'':chip('annCard','🗣️ '+_t('Karten ansagen','Announce cards'))}</div>
 <p class="hd" style="text-align:center">${_t('Tipp: Karte antippen = groß · Handkarte lange drücken = groß · Handy quer halten = größere Stichkarten.','Tip: tap a card = big · long-press a hand card = big · turn the phone sideways = bigger trick cards.')}</p>`;last.before(box);
 box.querySelectorAll('[data-rd]').forEach(b=>b.onclick=()=>{const k=b.dataset.rd;c[k]=!c[k];if(k==='annCard'&&c[k]&&!c.voice)c.voice=true;save();if(k==='hic'){applyRead();restyleAll()}else if(k==='annCard')readReloadVoices();else applyRead();openLook()})}catch(e){console.error(e)}return out}}

/* ---------- Spielart immer oben anzeigen + Ergebnisfenster passend skalieren ---------- */
(function(){const st=document.createElement('style');st.textContent=`#gmode{font:600 12.5px system-ui;background:rgba(0,0,0,.42);color:#fff;border-radius:999px;padding:2px 9px;margin-top:3px;white-space:nowrap;text-shadow:none;display:none;align-items:center;gap:4px;max-width:62vw;overflow:hidden;text-overflow:ellipsis}
body.landscape #gmode{margin:0 0 0 10px;font-size:14px}#gmode .si{width:1.05em;height:1.05em;display:inline-block}`;document.head.appendChild(st);
 const t=document.getElementById('title');if(!t)return;const g=document.createElement('div');g.id='gmode';t.appendChild(g);if(!IS_D){t.style.flexDirection=''}})();
