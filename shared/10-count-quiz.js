/* ---------- 🧮 Mitzähl-Training: nach einigen Stichen eine kurze Frage zu Trümpfen oder Augen ---------- */
function cqGame(){return typeof DOKO_VERSION!=='undefined'?'doko':'skat'}
function cqOn(){try{if(!P.cfg.countQ||AUTO||(typeof NET!=='undefined'&&NET.role))return false}catch(e){return false}return S&&S.phase==='play'&&S.game}
function cqHasTrumps(g){if(cqGame()==='skat')return g.type!=='null';return !(g.type==='solo'&&g.solo==='F')}
function cqUnseenTrumps(){const g=S.game;const tr=c=>isTrump(c,g);const all=DECK.filter(tr).length;const seen=new Set();
 (S.played||[]).forEach(c=>seen.add(c.id));(S.hands[0]||[]).forEach(c=>seen.add(c.id));
 if(cqGame()==='skat'&&S.declarer===0&&!g.ramsch)(S.skatFinal||[]).forEach(c=>seen.add(c.id));
 const seenTr=DECK.filter(c=>tr(c)&&seen.has(c.id)).length;return Math.max(0,all-seenTr)}
function cqPartyEyes(){const g=S.game;let seats=[0],label=_t('in deinen Stichen','in your tricks');
 if(cqGame()==='skat'){if(!g.ramsch&&S.declarer!==0&&S.declarer>=0){seats=[0,1,2].filter(i=>i!==S.declarer);label=_t('bei dir und deinem Mitspieler zusammen','for you and your partner together')}}
 else{try{const me=partyOf(0);const m=SEATS.filter(i=>i!==0&&S.known&&S.known[0]&&S.known[0][i]===me);if(m.length){seats=[0,...m];label=_t('bei dir und ','for you and ')+m.map(NM).join(', ')+_t(' zusammen',' together')}}catch(e){}}
 return{n:seats.reduce((a,i)=>a+cardPts(S.won[i]||[]),0),label}}
function cqOptions(right,spread){const set=new Set([right]);let guard=0;while(set.size<4&&guard++<60){const d=(1+Math.floor(Math.random()*spread))*(Math.random()<.5?-1:1);const v=right+d;if(v>=0)set.add(v)}let v=right+1;while(set.size<4)set.add(v++);return[...set].sort((a,b)=>a-b)}
function cqAsk(q){return new Promise(res=>{openOverlay(`<div class="panel"><h2>🧮 ${_t('Mitzählen','Counting')}</h2><p style="text-align:center;font-size:17px">${q.text}</p>
 <div class="row">${q.opts.map(v=>`<button class="pill sm tan" data-cq="${v}" style="min-width:64px;font-size:18px">${v}</button>`).join('')}</div>
 <p id="cqFb" style="text-align:center;min-height:2.6em"></p><div class="row"><button class="pill sm tan" id="cqSkip">${_t('Überspringen','Skip')}</button></div></div>`);
 const ov=document.getElementById('overlay');let done=false;const fin=()=>{if(!done){done=true;closeOverlay();res()}};
 ov.querySelectorAll('[data-cq]').forEach(b=>b.onclick=()=>{if(done||b.dataset.used)return;const v=+b.dataset.cq,ok=v===q.right;ov.querySelectorAll('[data-cq]').forEach(x=>{x.dataset.used=1;if(+x.dataset.cq===q.right)x.style.background='#2e9d55',x.style.color='#fff';else if(x===b)x.style.background='#c0392b',x.style.color='#fff'});
  const st=P.countStats=P.countStats||{ok:0,n:0};st.n++;if(ok)st.ok++;try{save()}catch(e){}
  document.getElementById('cqFb').innerHTML=(ok?'✅ '+_t('Richtig!','Right!'):'❌ '+_t('Richtig ist ','The answer is ')+'<b>'+q.right+'</b>. ')+' '+q.why+`<br><small style="opacity:.7">${_t('Trefferquote','Hit rate')}: ${st.ok}/${st.n}</small>`;
  try{ok?sndPling&&sndPling():0}catch(e){}setTimeout(fin,ok?1600:3400)});
 document.getElementById('cqSkip').onclick=fin})}
async function cqAfterTrick(){if(!cqOn())return;const done=S.trickNo+1,total=cqGame()==='skat'?10:12;const at=cqGame()==='skat'?[3,6]:[4,8];if(!at.includes(done)||done>=total)return;
 const g=S.game;const askTrump=cqHasTrumps(g)&&at.indexOf(done)===0;
 let q;if(askTrump){const r=cqUnseenTrumps();q={right:r,opts:cqOptions(r,2),text:_t('Wie viele Trümpfe hast du in diesem Spiel noch <b>nicht gesehen</b>?','How many trumps have you <b>not seen</b> yet in this game?'),
   why:_t('Alle Trümpfe minus die gespielten und die auf deiner Hand'+(cqGame()==='skat'&&S.declarer===0&&!g.ramsch?' und im Skat':'')+'.','All trumps minus those played and those in your hand'+(cqGame()==='skat'&&S.declarer===0&&!g.ramsch?' and in the Skat':'')+'.')}}
 else{const e=cqPartyEyes();q={right:e.n,opts:cqOptions(e.n,12),text:_t('Wie viele Augen liegen schon ','How many points are already ')+e.label+'?',why:_t('Ass 11, Zehn 10, König 4, Dame 3, Bube 2.','Ace 11, ten 10, king 4, queen 3, jack 2.')}}
 await cqAsk(q)}
{const _ct=collectTrick;collectTrick=async function(){const r=await _ct.apply(this,arguments);try{await cqAfterTrick()}catch(e){console.error(e)}return r}}
{const _om=openMenu;openMenu=function(){const r=_om.apply(this,arguments);try{const row=document.querySelector('#overlay .panel .row');if(row&&!document.getElementById('mCount')){const b=document.createElement('button');b.className='pill sm tan';b.id='mCount';
 const st=P.countStats;b.textContent='🧮 '+_t('Mitzähl-Training','Counting practice')+(P.cfg.countQ?' ✓':'')+(st&&st.n?` (${st.ok}/${st.n})`:'');b.onclick=()=>{P.cfg.countQ=!P.cfg.countQ;try{save()}catch(e){}openMenu();toast(P.cfg.countQ?'🧮 '+_t('Mitzähl-Training an: nach einigen Stichen kommt eine kurze Frage','Counting practice on: a short question after some tricks'):_t('Mitzähl-Training aus','Counting practice off'),2400)};row.appendChild(b)}}catch(e){}return r}}
