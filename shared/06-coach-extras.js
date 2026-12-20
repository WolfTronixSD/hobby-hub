/* ---------- 🎓 Lernmodus: der Coach erklärt nach deinem Zug, was besser gewesen wäre ---------- */
function lernTip(html){let e=document.getElementById('lernTip');if(!e){e=document.createElement('div');e.id='lernTip';e.style.cssText='position:absolute;left:50%;top:38%;transform:translateX(-50%);z-index:70;max-width:min(92vw,520px);background:rgba(22,38,28,.94);color:#fff;border:2px solid #e8b923;border-radius:14px;padding:10px 14px;font:600 15px/1.35 system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.4);display:none;cursor:pointer';e.onclick=()=>{e.style.display='none'};(document.getElementById('stage')||document.body).appendChild(e)}
 e.innerHTML='🎓 '+html+`<div style="font-size:11px;opacity:.7;margin-top:4px">${EN?'tap to close · learning mode in settings':'Antippen zum Schließen · Lernmodus in den Einstellungen'}</div>`;e.style.display='block';clearTimeout(e._t);e._t=setTimeout(()=>{e.style.display='none'},6500)}
function lernName(c){const sym=['♦','♥','♠','♣'][c.s];const r={B:EN?'J':'B',D:EN?'Q':'D',K:'K',A:'A'}[c.r]||c.r;return`<b style="color:${suitColor(c.s)};background:#fff;border-radius:5px;padding:0 4px">${sym}${r}</b>`}
function lernExplain(sug,mine,trick,g){try{if(!P.cfg.lern||AUTO||!sug||!mine||sug.id===mine.id)return;
 const DK=typeof DOKO_VERSION!=='undefined';const wIdx=t=>DK?trickWinnerIdx(t,g,S.trickNo===11):trickWinner(t,g);
 const mate=x=>{if(x===0)return true;if(DK){const k=S.known&&S.known[0];return!!(k&&k[x]&&k[x]===partyOf(0))}if(g.ramsch||g.type==='ramsch')return false;const d=S.declarer;return d!==0&&x!==d};
 const tp=trick.reduce((a,x)=>a+PTS[x.card.r],0);const n=DK?4:3;const last=trick.length===n-1;
 const res=c=>{const t=trick.concat([{seat:0,card:c}]);const w=t[wIdx(t)].seat;return{w,me:w===0,mateW:mate(w)}};
 const a=res(mine),b=res(sug);const S_=lernName(sug),M=lernName(mine);let why='';
 if(trick.length){const curW=trick[wIdx(trick)].seat;
  if(b.me&&!a.mateW)why=EN?`With ${S_} you would have won this trick${tp?' ('+tp+' points)':''}.`:`Mit ${S_} hättest du den Stich${tp?' ('+tp+' Augen)':''} geholt.`;
  else if(a.me&&mate(curW)&&curW!==0)why=EN?`Your partner already had the trick – no need to overtake. Better give ${S_} (${PTS[sug.r]>=10?'load points':'save your strong card'}).`:`Dein Partner hatte den Stich schon – nicht drüberstechen. Besser ${S_} (${PTS[sug.r]>=10?'Augen schmieren':'starke Karte sparen'}).`;
  else if(!a.mateW&&PTS[mine.r]>PTS[sug.r]+2)why=EN?`${M} gives ${PTS[mine.r]} points to the opponents – ${S_} would have been cheaper.`:`${M} schenkt dem Gegner ${PTS[mine.r]} Augen – ${S_} wäre billiger gewesen.`;
  else if(a.mateW&&last&&PTS[sug.r]>PTS[mine.r]+2)why=EN?`Your side wins this trick for sure – load it with ${S_} (${PTS[sug.r]} points).`:`Der Stich gehört sicher euch – schmier ${S_} (${PTS[sug.r]} Augen) drauf.`;
  else if(a.me&&b.me&&!last)why=EN?`You win it either way – but ${S_} is safer/cheaper here.`:`Den Stich holst du so oder so – aber ${S_} ist hier sicherer bzw. billiger.`}
 else{const tr=c=>isTrump(c,g);
  if(tr(sug)&&!tr(mine))why=EN?`Leading: the coach would pull trumps with ${S_} to take them away from the opponents.`:`Beim Ausspielen hätte der Coach mit ${S_} Trumpf gezogen, um den Gegnern die Trümpfe abzunehmen.`;
  else if(!tr(sug)&&tr(mine))why=EN?`Leading: better save your trumps and play ${S_} – a side suit first.`:`Beim Ausspielen besser Trümpfe sparen und ${S_} spielen – erst eine Fehlfarbe.`;
  else if(PTS[mine.r]>=10&&PTS[sug.r]<10)why=EN?`${M} is a full card – leading it risks ${PTS[mine.r]} points. ${S_} was safer.`:`${M} ist eine volle Karte – ausgespielt riskierst du ${PTS[mine.r]} Augen. ${S_} war sicherer.`}
 if(!why)why=EN?`The coach would have played ${S_} here.`:`Der Coach hätte hier ${S_} gespielt.`;
 lernTip(why)}catch(e){}}
/* ---------- 📲 Hinweis: aufs Handy holen (Home-Bildschirm) ---------- */
(()=>{try{if(/github\.io$/.test(location.hostname)&&'serviceWorker' in navigator)navigator.serviceWorker.register('../sw.js',{scope:'../'}).catch(()=>{})}catch(e){}})();
(()=>{try{if(!/github\.io$/.test(location.hostname))return;const st=matchMedia('(display-mode: standalone)').matches||navigator.standalone;if(st)return;
 if(localStorage.getItem('strandA2hs'))return;let dp=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e});
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)&&!/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);
 setTimeout(()=>{if(localStorage.getItem('strandA2hs'))return;if(!ios&&!dp)return;const b=document.createElement('div');
  b.style.cssText='position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;max-width:min(94vw,460px);background:#fffaf0;color:#3b2f1e;border:2px solid #e8b923;border-radius:16px;padding:10px 14px;box-shadow:0 8px 24px rgba(0,0,0,.35);font:600 15px/1.35 system-ui,sans-serif;display:flex;gap:10px;align-items:center';
  b.innerHTML=`<div style="font-size:28px">📲</div><div style="flex:1">${ios?(EN?'Tip: tap <b>Share ⬆️</b> → <b>“Add to Home Screen”</b> – the game then starts like an app, full screen and offline.':'Tipp: Tippe auf <b>Teilen ⬆️</b> → <b>„Zum Home-Bildschirm“</b> – dann startet das Spiel wie eine App, im Vollbild und auch offline.'):(EN?'Install the game as an app – full screen and offline.':'Spiel als App installieren – Vollbild und auch offline.')}</div>${dp?`<button id="a2Ok" style="border:0;border-radius:999px;padding:8px 14px;font:700 15px system-ui;color:#fff;background:#b42020">${EN?'Install':'Installieren'}</button>`:''}<button id="a2X" style="border:0;background:none;font-size:22px;cursor:pointer;color:#3b2f1e">✕</button>`;
  document.body.appendChild(b);const done=()=>{try{localStorage.setItem('strandA2hs','1')}catch(e){}b.remove()};b.querySelector('#a2X').onclick=done;
  if(dp)b.querySelector('#a2Ok').onclick=async()=>{try{dp.prompt();await dp.userChoice}catch(e){}done()};setTimeout(()=>{if(b.isConnected)b.style.opacity='.95'},100)},25000)}catch(e){}})();
/* ---------- Extras: Liga, Rückblick, KI-Charaktere, Tisch & Karten, Emoji-Reaktionen ---------- */
const IS_D=typeof DOKO_VERSION!=='undefined';
const _t=(de,en)=>(typeof EN!=='undefined'&&EN)?en:de;
const GSEATS=IS_D?[0,1,2,3]:[0,1,2];
const GKEY=IS_D?'doko':'skat';
function xEsc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function xOv(sel){return document.querySelectorAll('#overlay '+sel)}

/* ---- KI-Charaktere: vorsichtig / normal / Zocker ---- */
const PERS=[['v','🛡️',_t('Vorsichtig','Careful')],['n','⚖️',_t('Normal','Normal')],['z','🎲',_t('Zocker','Gambler')]];
function persOf(seat){if(!seat)return'n';try{if(typeof NET!=='undefined'&&NET.role)return'n'}catch(e){}return((P.cfg.pers||{})[seat])||'n'}
function persAdj(seat,kind){const p=persOf(seat);if(p==='n')return 0;const t={solo:{z:-12,v:10},ann:{z:-14,v:14}}[kind]||{};return t[p]||0}
function openPers(){const c=P.cfg;c.pers=c.pers||{};const names=GSEATS.slice(1).map(s=>[s,NM0(s)]);if(IS_D&&typeof FIVE==='function'&&P.cfg.five)names.push([4,P5N()]);
 openOverlay(`<div class="panel"><h2>🎭 ${_t('KI-Charaktere','AI characters')}</h2>
 <p style="text-align:center">${_t('Wie sollen deine Mitspieler spielen? Zocker reizen höher, sagen öfter Kontra/Re und spielen eher Solo. Vorsichtige lassen lieber mal ein Spiel liegen.','How should your opponents play? Gamblers bid higher, call Kontra/Re more often and play solos more. Careful players rather let a game go.')}</p>
 ${names.map(([s,n])=>`<p class="mh" style="text-align:center">${xEsc(n)}</p><div class="row">${PERS.map(([k,i,l])=>`<button class="chip${(c.pers[s]||'n')===k?' sel':''}" data-ps="${s}" data-pv="${k}">${i} ${l}</button>`).join('')}</div>`).join('')}
 <p class="mh" style="text-align:center">${_t('Spielstärke (alle)','Skill (all)')}</p><div class="row">${[[0,'🐣',_t('Anfänger','Beginner')],[1,'😎',_t('Gut','Good')],[2,'🧠',_t('Profi','Pro')]].map(([v,i,l])=>`<button class="chip${c.level===v?' sel':''}" data-lv="${v}">${i} ${l}</button>`).join('')}</div>
 <p class="hd" style="text-align:center">${_t('Anfänger machen öfter Fehler – gut zum Üben. Profis rechnen mit.','Beginners make more mistakes – good for practice. Pros count cards.')}</p>
 <div class="row"><button class="pill sm" id="psOk">${_t('Fertig','Done')}</button></div></div>`);
 xOv('[data-ps]').forEach(b=>b.onclick=()=>{c.pers[b.dataset.ps]=b.dataset.pv;save();openPers()});
 xOv('[data-lv]').forEach(b=>b.onclick=()=>{c.level=+b.dataset.lv;save();openPers()});
 document.getElementById('psOk').onclick=openMenu;dismissable(openMenu)}
if(!IS_D){
 {const _rf=riskFor;riskFor=function(i){return _rf(i)+({v:-.35,z:.45}[persOf(i)]||0)}}
 /* Zocker/Vorsichtig verschieben nur die Schwelle (in aiWantsKontra/aiWantsRe), kein Zufall mehr: Kontra/Re nie ohne passendes Blatt */
}

/* ---- Rückblick: Wo hätte die KI anders gespielt? ---- */
function revRec(sug,card){try{if(!sug||!card||!card.id)return;S.rev=S.rev||{};S.rev[(S.trickLog||[]).length]={s:sug.id,m:card.id}}catch(e){}}
/* Why would the AI have played that card? One or two plain sentences from what happened in that trick */
function revName(c){const sym=['\u2666\uFE0E','\u2665\uFE0E','\u2660\uFE0E','\u2663\uFE0E'][c.s];const r=EN?({B:'J',D:'Q'}[c.r]||c.r):c.r;let col='';try{col=suitColor(c.s)}catch(e){col=c.s<2?'#c62828':'#1b1b1b'}return `<span class="rvC" style="color:${col}">${sym}${r}</span>`}
function revSuit(c){return(EN?['diamonds','hearts','spades','clubs']:['Karo','Herz','Pik','Kreuz'])[c.s]}
function revReason(i,t,e,log){try{const g=S.game;const cs=(t.cards||t.trick).map(x=>({seat:x.seat,card:x.card}));const u=DECK.find(x=>x.id===e.m),a=DECK.find(x=>x.id===e.s);if(!u||!a)return'';
 const last=IS_D&&i===11;const winIdx=tr=>IS_D?trickWinnerIdx(tr,g,last):trickWinner(tr,g);
 const team=x=>{if(IS_D){try{return partyOf(x)}catch(_){return x}}return g.ramsch||S.declarer<0?x:(x===S.declarer?'d':'o')};
 const W=cs[winIdx(cs)].seat;const alt=cs.map(x=>x.seat===0?{seat:0,card:a}:x);const W2=alt[winIdx(alt)].seat;
 const mine=x=>team(x)===team(0);const pts=tr=>cardPts(tr.map(x=>x.card));const led=cs[0].seat===0;
 const runs=c=>log.slice(0,i).filter(tt=>{const f=(tt.cards||tt.trick)[0];return f&&eff(f.card,g)===eff(c,g)}).length;
 const winCard=cs.find(x=>x.seat===W).card;const pu=cardPts([u]),pa=cardPts([a]);
 if(!mine(W)&&mine(W2))return _t(`Mit ${revName(a)} hättest du den Stich gewonnen – ${pts(alt)} Augen für deine Seite statt für ${NM(W)}.`,`With ${revName(a)} you would have won the trick – ${pts(alt)} points for your side instead of ${NM(W)}.`);
 if(led&&!isTrump(u,g)&&runs(u)>=1&&isTrump(winCard,g)&&W!==0&&!mine(W)){
  if(isTrump(a,g))return _t(`${revSuit(u)} lief schon einmal, beim zweiten Mal wird oft gestochen – wie hier von ${NM(W)}. Trumpf auszuspielen zieht den Gegnern erst die Trümpfe.`,`${revSuit(u)} had been played before; the second time it often gets trumped – as ${NM(W)} did here. Leading trump first pulls the opponents' trumps.`);
  if(runs(a)===0)return _t(`${revSuit(u)} lief schon in einem früheren Stich. Beim zweiten Mal hat oft jemand keine ${revSuit(u)} mehr und sticht – wie hier ${NM(W)}. ${revSuit(a)} war noch frei: Das erste Mal in einer Farbe kommt meist durch.`,`${revSuit(u)} had already been played. The second time someone is often out of ${revSuit(u)} and trumps – as ${NM(W)} did here. ${revSuit(a)} was still fresh: the first round of a suit usually gets through.`)}
 if(led&&!isTrump(a,g)&&a.r==='A'&&runs(a)===0)return _t(`Ein Ass in einer Farbe, die noch nicht lief, gewinnt beim ersten Mal fast immer.`,`An ace in a suit that hasn't been played yet almost always wins the first time.`);
 if(led&&isTrump(a,g)&&!isTrump(u,g))return _t(`Trumpf auszuspielen zieht den Gegnern die Trümpfe. Danach kommen deine Farbkarten sicherer durch.`,`Leading trump pulls the opponents' trumps, so your side suits get through more safely later.`);
 if(W===0&&W2===0&&(isTrump(u,g)&&isTrump(a,g)||pa<pu))return _t(`Den Stich hättest du auch mit ${revName(a)} gewonnen. So bleibt ${revName(u)} für später, wenn es knapper wird.`,`You would have won the trick with ${revName(a)} too, keeping ${revName(u)} for later when it gets tight.`);
 if(mine(W)&&W!==0&&pa>pu)return _t(`Der Stich ging an ${NM(W)} von deiner Seite. Da gibt man volle Augen dazu (schmieren): ${revName(a)} bringt ${pa} statt ${pu} Augen.`,`The trick went to ${NM(W)} on your side, so you add points: ${revName(a)} brings ${pa} instead of ${pu}.`);
 if(!mine(W)&&!mine(W2)&&pa<pu)return _t(`Der Stich war ohnehin für ${NM(W)}. Mit ${revName(a)} hättest du nur ${pa} statt ${pu} Augen abgegeben.`,`The trick was going to ${NM(W)} anyway. With ${revName(a)} you would have given away only ${pa} instead of ${pu} points.`);
 if(led&&mine(W)&&W!==0&&mine(W2)&&pa<pu)return _t(`Den Stich holte ${NM(W)} von deiner Seite – das hätte auch mit ${revName(a)} geklappt. ${revName(u)} hättest du für einen späteren eigenen Stich aufheben können.`,`${NM(W)} on your side took the trick – that would have worked with ${revName(a)} too. You could have kept ${revName(u)} for a later trick of your own.`);
 {const k=cs.findIndex(x=>x.seat===0);if(!led&&k<cs.length-1&&pu>pa){const pre=cs.slice(0,k+1);const canWin=winIdx(pre)===k;if(!canWin){const top=cs[winIdx(cs.slice(0,k))].card;const end=mine(W)?_t(` Hier ging er zum Glück an ${NM(W)} von deiner Seite.`,` This time it luckily went to ${NM(W)} on your side.`):_t(` Hier ging er an ${NM(W)} – ${pu} Augen weg.`,` It went to ${NM(W)} – ${pu} points lost.`);
  return _t(`Als du dran warst, lag schon ${revName(top)} – ${revName(u)} konnte den Stich nicht mehr gewinnen. Wer ihn bekommt, war noch offen, also lieber wenige Augen dazugeben: ${revName(a)} statt ${pu} Augen.`.replace('statt '+pu+' Augen',`(${pa} statt ${pu} Augen)`),`When it was your turn, ${revName(top)} was already on the table – ${revName(u)} could no longer win. Who would take the trick was still open, so better add few points: ${revName(a)} (${pa} instead of ${pu}).`)+end}}}
 if(!mine(W)&&isTrump(u,g)&&!isTrump(a,g))return _t(`Dein Trumpf hat den Stich nicht geholt. Besser aufheben, als ihn hier zu verlieren.`,`Your trump didn't win the trick – better to keep it than to lose it here.`);
 if(mine(W)&&W!==0&&isTrump(u,g)&&!isTrump(a,g))return _t(`${NM(W)} hatte den Stich schon sicher. Deinen Trumpf hättest du sparen können.`,`${NM(W)} already had the trick safe – you could have saved your trump.`);
 return _t(`Die KI hat beide Karten mit dem verglichen, was noch im Spiel ist, und fand ${revName(a)} hier etwas besser – eine Abwägung ohne klaren Fehler.`,`The AI compared both cards with what is still out and found ${revName(a)} slightly better here – a judgement call, not a clear mistake.`)}catch(err){return''}}
function revCard(id){const c=DECK.find(x=>x.id===id);if(!c)return'';return realCards([c],34)}
{const _st=showTricks;showTricks=function(back){const out=_st.apply(this,arguments);try{const rv=S.rev||{};const log=S.trickLog||[];const keys=Object.keys(rv).filter(k=>+k<log.length);if(!keys.length)return out;
 const rows=document.querySelectorAll(IS_D?'#overlay .trow':'#overlay .prow');let same=0,diff=0;
 log.forEach((t,i)=>{const e=rv[i];const row=rows[i];if(!e||!row)return;const cs=t.cards||t.trick;const j=cs.findIndex(x=>x.seat===0);const cells=IS_D?row.querySelectorAll('.tc'):row.querySelectorAll(':scope>div:not(.who)');const cell=cells[j];
  if(e.s===e.m){same++;if(cell)cell.classList.add('rvOk');return}diff++;if(cell)cell.classList.add('rvBad');
  const tip=document.createElement('div');tip.className='rvTip';const why=revReason(i,t,e,log);tip.innerHTML=`<div class="rvTipTop">💡 ${_t('Die KI hätte hier','The AI would have played')} ${revCard(e.s)} ${_t('gespielt','here')}</div>`+(why?`<div class="rvWhy">${why}</div>`:'');row.after(tip)});
 const box=document.querySelector(IS_D?'#overlay .tlist':'#overlay .tbody');if(box){const h=document.createElement('div');h.className='rvHead';const n=same+diff;
  h.innerHTML=`🔍 <b>${_t('Rückblick','Review')}</b>: ${_t(`${same} von ${n} Karten wie die KI gespielt`,`${same} of ${n} cards played like the AI`)}${diff?` · <span class="rvKey"></span> ${_t('= hier hätte die KI anders gespielt','= the AI would have played differently')}`:' 👍'}`;box.prepend(h)}}catch(e){console.error(e)}return out}}
{const _pg=playGame;playGame=async function(){S.rev={};return _pg.apply(this,arguments)}}

/* ---- Liga: Tabelle über alle Abende ---- */
function ligaLoad(){try{return JSON.parse(localStorage.getItem('strandLiga')||'{}')||{}}catch(e){return{}}}
function ligaSave(L){try{localStorage.setItem('strandLiga',JSON.stringify(L))}catch(e){}}
function ligaAdd(id,pl,n){const L=ligaLoad();const a=L[GKEY]=L[GKEY]||[];const i=a.findIndex(e=>e.id===id);const e={id,t:i>=0?a[i].t:Date.now(),n,pl};if(i>=0)a[i]=e;else a.unshift(e);L[GKEY]=a.slice(0,400);ligaSave(L)}
function ligaCurId(){if(IS_D){const h=P.history&&P.history[0];return'doko-'+(h&&h.date||'x')}return'skat-'+(P.date||'x')}
function NM0(i){if(!IS_D)return NM(i);const o=S.sub;S.sub=null;try{return NM(i)}finally{S.sub=o}}
function ligaCurPlayers(){const ids=GSEATS.slice();const pl=ids.map(i=>({n:String(NM0(i)).replace(/^💤 /,'').trim()||'?',p:P.scores[i]||0}));
 if(IS_D&&typeof FIVE==='function'&&P.cfg.five)pl.push({n:P5N(),p:P.s5||0});return pl}
function ligaRecordCurrent(){if(!P.history||!P.history.length)return false;ligaAdd(ligaCurId(),ligaCurPlayers(),P.history.length);return true}
function ligaTable(entries){const m={};const key=n=>n.toLowerCase();
 entries.forEach(e=>{const best=Math.max(...e.pl.map(x=>x.p));e.pl.forEach(x=>{const k=key(x.n);const r=m[k]=m[k]||{n:x.n,ev:0,w:0,p:0};r.ev++;r.p+=x.p;if(x.p===best)r.w++})});
 return Object.values(m).sort((a,b)=>b.w-a.w||b.p-a.p)}
function openLiga(back){back=back||openMenu;const L=ligaLoad();const all=L[GKEY]||[];const now=new Date();const ym=d=>{const x=new Date(d);return x.getFullYear()*12+x.getMonth()};
 const tab=ligaTable(all);const mon=ligaTable(all.filter(e=>ym(e.t)===ym(now)));const som=mon.slice().sort((a,b)=>b.p-a.p)[0];
 const dt=t=>new Date(t).toLocaleDateString('de-DE',{day:'numeric',month:'numeric',year:'2-digit'});const md=['🥇','🥈','🥉'];
 const rows=tab.map((r,k)=>`<tr><td>${md[k]||k+1}</td><td style="text-align:left">${xEsc(r.n)}</td><td>${r.ev}</td><td>${r.w}</td><td>${r.p}</td><td>${Math.round(r.p/r.ev)}</td></tr>`).join('');
 const last=all.slice(0,10).map((e,i)=>{const best=Math.max(...e.pl.map(x=>x.p));return`<div class="strow"><span>${dt(e.t)} · ${e.n} ${e.n===1?_t('Spiel','game'):_t('Spiele','games')} <button class="chip" data-ld="${i}" style="padding:0 7px;min-height:0">✕</button></span><b style="font-weight:500">${e.pl.map(x=>x.p===best?`<u><b>${xEsc(x.n)} ${x.p}</b></u>`:`${xEsc(x.n)} ${x.p}`).join(' · ')}</b></div>`}).join('');
 openOverlay(`<div class="panel"><h2>🏆 ${_t('Liga','League')} · ${IS_D?'Doppelkopf':'Skat'}</h2>
 <p style="text-align:center">${(typeof ON_HUB!=='undefined'&&ON_HUB)?_t('Jede fertige Liste (auch aus dem Spielschreiber) kommt automatisch in die Liga.','Every finished score sheet (also from the scorekeeper) goes into the league automatically.'):_t('Jede fertige Spielliste kommt automatisch in die Liga.','Every finished score sheet goes into the league automatically.')}</p>
 ${som?`<p style="text-align:center;font-size:17px">⭐ ${_t('Spieler des Monats','Player of the month')}: <b>${xEsc(som.n)}</b> (${som.p} ${_t('Punkte','points')})</p>`:''}
 ${rows?`<table class="hsT"><tr><th></th><th style="text-align:left">${_t('Name','Name')}</th><th>${_t('Abende','Nights')}</th><th>🥇</th><th>${_t('Punkte','Points')}</th><th>Ø</th></tr>${rows}</table>`:`<p class="hd" style="text-align:center">${_t('Noch keine Abende eingetragen.','No nights recorded yet.')}</p>`}
 ${last?`<p class="mh" style="text-align:center;margin-top:12px">${_t('Letzte Abende','Recent nights')}</p>${last}`:''}
 <div class="row">${P.history&&P.history.length?`<button class="pill sm tan" id="lgCur">➕ ${_t('Laufende Liste eintragen','Add current sheet')}</button>`:''}${rows?`<button class="pill sm tan" id="lgSh">📤 ${_t('Tabelle teilen','Share table')}</button>`:''}<button class="pill sm" id="lgOk">${_t('Fertig','Done')}</button></div></div>`);
 const cur=document.getElementById('lgCur');if(cur)cur.onclick=()=>{ligaRecordCurrent();toast(_t('Laufende Liste in der Liga','Current sheet added'),1400);openLiga(back)};
 const sh=document.getElementById('lgSh');if(sh)sh.onclick=()=>{const txt=`🏆 ${IS_D?'Doppelkopf':'Skat'}-${_t('Liga','league')}\n`+(som?`⭐ ${_t('Spieler des Monats','Player of the month')}: ${som.n}\n`:'')+tab.map((r,k)=>`${md[k]||(k+1)+'.'} ${r.n}: ${r.w}× ${_t('Sieger','winner')}, ${r.p} ${_t('Punkte','points')} (${r.ev} ${_t('Abende','nights')})`).join('\n');
  if(navigator.share)navigator.share({text:txt}).catch(()=>{});else (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast(_t('Kopiert','Copied'),1200)).catch(()=>toast(txt,4000))};
 xOv('[data-ld]').forEach(b=>b.onclick=()=>{if(!confirm(_t('Diesen Abend aus der Liga löschen?','Delete this night from the league?')))return;const L2=ligaLoad();(L2[GKEY]||[]).splice(+b.dataset.ld,1);ligaSave(L2);openLiga(back)});
 document.getElementById('lgOk').onclick=back;dismissable(back)}
if(IS_D){const _le=listEnd;listEnd=function(){try{if(!NET.role||NET.role==='host')ligaRecordCurrent()}catch(e){}return _le.apply(this,arguments)}}
else{const _rl=recordList;recordList=function(){const out=_rl.apply(this,arguments);try{if(!(typeof NET!=='undefined'&&NET.role==='guest'))ligaRecordCurrent()}catch(e){}return out}}

/* ---- Tisch & Karten: Kartenrückseite, Tischbelag, Nachtmodus ---- */
const BACKS=[['',_t('Wie Thema','Theme')],['blau',_t('Blau','Blue')],['rot',_t('Rot','Red')],['gruen',_t('Grün','Green')],['gold',_t('Schwarz-Gold','Black-gold')],['karo',_t('Karo','Check')],['strand',_t('Strand','Beach')]];
const FELTS=[['',_t('Holz','Wood')],['gruen',_t('Grüner Filz','Green felt')],['blau',_t('Blauer Filz','Blue felt')],['rot',_t('Roter Filz','Red felt')],['schwarz',_t('Schwarz','Black')]];
const BACK_CSS={blau:'repeating-linear-gradient(45deg,#1f56a8 0 .05em,#163f80 .05em .1em),#1f56a8',rot:'repeating-linear-gradient(45deg,#b3202a 0 .05em,#86141c .05em .1em),#b3202a',gruen:'repeating-linear-gradient(45deg,#1e7a45 0 .05em,#145a32 .05em .1em),#1e7a45',
 gold:'radial-gradient(circle at 50% 50%,#f2c94c 0 7%,#111 7.5% 9%,#f2c94c 9.5% 10.5%,transparent 11%),repeating-linear-gradient(45deg,transparent 0 .05em,rgba(242,201,76,.35) .05em .06em),#141414',
 karo:'repeating-conic-gradient(#c62828 0 25%,#fff3f0 0 50%) 0 0/.16em .16em',strand:'radial-gradient(circle at 50% 30%,#ffe082 0 12%,transparent 13%),linear-gradient(#5bc0eb 0 55%,#2a8fc7 55% 70%,#f3d29b 70%)'};
const FELT_CSS={gruen:'radial-gradient(ellipse at 50% 28%,#2f9e5c,#0f5130 72%)',blau:'radial-gradient(ellipse at 50% 28%,#3a78c8,#123a6e 72%)',rot:'radial-gradient(ellipse at 50% 28%,#b8333b,#5e1016 72%)',schwarz:'radial-gradient(ellipse at 50% 28%,#3a3a3f,#0e0e10 72%)'};
(function(){const st=document.createElement('style');st.textContent=Object.entries(BACK_CSS).map(([k,v])=>`body.bk-${k} .card.back::after{background:${v}!important;box-shadow:inset 0 0 0 .035em rgba(255,255,255,.85)}`).join('\n')+'\n'+
 Object.entries(FELT_CSS).map(([k,v])=>`body.fe-${k} #table{background:${v}!important}`).join('\n')+`
body.night #scene{filter:brightness(.36) saturate(.7)}body.night #table{filter:brightness(.62)}body.night .avatar,body.night .prop{filter:brightness(.72)}
.rvBad{outline:3px solid #e0393e;outline-offset:1px;border-radius:6px}.rvOk{outline:2px solid rgba(46,160,90,.6);outline-offset:1px;border-radius:6px}
.rvTip{font:600 13px system-ui;margin:8px 0 10px 8px}.rvTipTop{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-height:58px}.rvTip .rcs{display:inline-block;position:relative;vertical-align:middle;flex:0 0 auto;overflow:visible}.rvTip .rcs .card{position:absolute;left:0;top:0}.rvC{font-weight:700;white-space:nowrap}.rvWhy{font-weight:500;opacity:.85;margin:3px 0 0 24px;max-width:640px;line-height:1.35}.rvTip .card,.rvTip svg{vertical-align:middle}
.rvHead{text-align:center;font:500 14px system-ui;margin:0 0 10px;padding:6px 8px;border-radius:10px;background:rgba(255,255,255,.55)}.rvKey{display:inline-block;width:14px;height:14px;border:3px solid #e0393e;border-radius:4px;vertical-align:middle}
#reactBar{position:fixed;right:6px;top:calc(env(safe-area-inset-top) + 58px);z-index:40;display:none;flex-direction:column;gap:5px}
body.mpOn #reactBar{display:flex}body:has(#overlay.show) #reactBar{display:none}
#reactBar button{width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.78);font-size:20px;line-height:1;box-shadow:0 2px 6px rgba(0,0,0,.25);padding:0}
#reactBar button:active{transform:scale(.88)}`;document.head.appendChild(st)})();
function applyLook(){const c=P.cfg,b=document.body;BACKS.forEach(([k])=>k&&b.classList.toggle('bk-'+k,c.back===k));FELTS.forEach(([k])=>k&&b.classList.toggle('fe-'+k,c.felt===k));b.classList.toggle('night',!!c.night)}
{const _at=applyTheme;applyTheme=function(){const out=_at.apply(this,arguments);try{applyLook()}catch(e){}return out}}
function openLook(){const c=P.cfg;const row=(arr,key)=>`<div class="row" style="flex-wrap:wrap">${arr.map(([k,l])=>`<button class="chip${(c[key]||'')===k?' sel':''}" data-lk="${key}" data-lv="${k}">${l}</button>`).join('')}</div>`;
 const prev=k=>k?`<span style="display:inline-block;width:22px;height:32px;border-radius:4px;vertical-align:middle;margin-right:4px;background:${BACK_CSS[k]};box-shadow:inset 0 0 0 2px #fff,0 0 0 1px #999"></span>`:'';
 openOverlay(`<div class="panel"><h2>🎨 ${_t('Tisch & Karten','Table & cards')}</h2>
 <p class="mh" style="text-align:center">${_t('Thema','Theme')}</p><div class="row" style="flex-wrap:wrap">${THEMES.map(([k,l])=>`<button class="chip${curTheme()===k?' sel':''}" data-th="${k}">${l}</button>`).join('')}</div>
 <p class="mh" style="text-align:center">${_t('Kartenrückseite','Card back')}</p><div class="row" style="flex-wrap:wrap">${BACKS.map(([k,l])=>`<button class="chip${(c.back||'')===k?' sel':''}" data-lk="back" data-lv="${k}">${prev(k)}${l}</button>`).join('')}</div>
 <p class="mh" style="text-align:center">${_t('Tischbelag','Table top')}</p>${row(FELTS,'felt')}
 <div class="row"><button class="chip${c.night?' sel':''}" id="lkN">🌙 ${_t('Nachtmodus (dunkler Hintergrund, Karten bleiben hell)','Night mode (dark background, cards stay bright)')}</button></div>
 <div class="row"><button class="pill sm" id="lkOk">${_t('Fertig','Done')}</button></div></div>`);
 xOv('[data-th]').forEach(b=>b.onclick=()=>{c.theme=b.dataset.th;save();applyTheme(true);openLook()});
 xOv('[data-lk]').forEach(b=>b.onclick=()=>{c[b.dataset.lk]=b.dataset.lv;save();applyLook();openLook()});
 document.getElementById('lkN').onclick=()=>{c.night=!c.night;save();applyLook();openLook()};
 const back=()=>{try{if(typeof NET!=='undefined'&&NET.role==='guest')return openGuestMenu()}catch(e){}openMenu()};document.getElementById('lkOk').onclick=back;dismissable(back)}
try{applyLook()}catch(e){}

/* ---- Emoji-Reaktionen am Online-Tisch ---- */
(function(){const bar=document.createElement('div');bar.id='reactBar';['👏','😂','😡','😱','🍀'].forEach(e=>{const b=document.createElement('button');b.textContent=e;b.onclick=()=>sendReact(e);bar.appendChild(b)});document.body.appendChild(bar);
 setInterval(()=>{let on=false;try{on=NET.role==='guest'||(NET.role==='host'&&Object.keys(NET.conns||{}).length>0)}catch(e){}document.body.classList.toggle('mpOn',on)},1500)})();
let REACT_T=0;
function sendReact(e){if(Date.now()-REACT_T<1200)return;REACT_T=Date.now();try{if(NET.role==='guest'){bubble(0,e,1800);NET.lastChat=Date.now();NET.lastChatTx=e;if(IS_D)NET.send({t:'chat',txt:e});else NET.conn.send({t:'chat',txt:e})}else if(NET.role==='host')bubble(0,e,1800)}catch(x){}}

