function sndCard(seat=0){if(!P.cfg.sfx)return;const a=ac();if(!a)return;const t=a.currentTime+.02,r=.92+Math.random()*.16,pan=(SEATPAN[seat]||0)*.5;
 nburst(a,t,'bandpass',1800*r,4200*r,.22,.03,.07,.9,pan);               // card swishes through the air
 const t2=t+.09;
 nburst(a,t2,'bandpass',3000*r,0,1,.0015,.03,.8,pan);                   // crisp slap
 nburst(a,t2,'bandpass',1100*r,0,.75,.002,.07,1.6,pan);                 // cardboard body
 nburst(a,t2,'lowpass',380,0,.55,.003,.09,.8,pan);                      // knock on the table
 const o=a.createOscillator(),og=a.createGain();o.frequency.setValueAtTime(190*r,t2);o.frequency.exponentialRampToValueAtTime(80,t2+.08);o.connect(og).connect(outFor(a,pan));env(og,t2,.3,.003,.09);o.start(t2);o.stop(t2+.14)}
function sndSweep(w=0){if(!P.cfg.sfx)return;const a=ac();if(!a)return;const t=a.currentTime,pan=(SEATPAN[w]||0)*.5;nburst(a,t,'bandpass',1200,2400,.035,.04,.14,.8,pan);nburst(a,t+.17,'highpass',1600,0,.25,.0015,.02,.5,pan);nburst(a,t+.17,'bandpass',700,0,.15,.002,.03,1.4,pan)}
function sndShuffle(){if(!P.cfg.sfx)return;const a=ac();if(!a)return;let t=a.currentTime+.02;
 for(let k=0;k<2;k++){let dt=.028;for(let i=0;i<34;i++){const pn=(i%2?.25:-.25);nburst(a,t,'highpass',2800+Math.random()*1800,0,.05+Math.random()*.05,.0015,.016,.7,pn);nburst(a,t,'bandpass',700,0,.03,.002,.02,2,pn);t+=dt;dt=Math.max(.011,dt*.955)}
  const br=nsrc(a),f=a.createBiquadFilter(),g=a.createGain(),am=a.createOscillator(),ag=a.createGain();f.type='bandpass';f.frequency.value=1700;f.Q.value=.6;am.frequency.value=38;ag.gain.value=.05;am.connect(ag).connect(g.gain);
  br.connect(f).connect(g).connect(MASTER);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);br.start(t);br.stop(t+.32);am.start(t);am.stop(t+.32);t+=.42}
 for(let i=0;i<4;i++){nburst(a,t,'highpass',2600,0,.25,.0015,.02,.7,0);nburst(a,t,'bandpass',500,0,.2,.002,.04,2);t+=.08}}
function mallet(a,f,t,v=.1,pan=0,dec=.9){const o=outFor(a,pan);[[1,1,dec],[3.99,.25,dec*.18],[9.9,.06,dec*.06]].forEach(([m,amp,dd])=>{const os=a.createOscillator(),g=a.createGain();os.type='sine';os.frequency.value=f*m;os.connect(g).connect(o);env(g,t,v*amp,.004,dd);os.start(t);os.stop(t+dd+.05)})}
function pan_(a,f,t,v=.05,pan=0){const o=outFor(a,pan);[[1,1,.9],[2,.5,.6],[3.01,.18,.35],[4.2,.08,.2]].forEach(([m,amp,dd])=>{const os=a.createOscillator(),g=a.createGain();os.type='sine';os.frequency.value=f*m;os.connect(g).connect(o);env(g,t,v*amp,.006,dd);os.start(t);os.stop(t+dd+.05)})}
function sndNotes(fs,d=.12,type,v=.09){if(!P.cfg.sfx)return;const a=ac();if(!a)return;const t=a.currentTime;fs.forEach((f,i)=>mallet(a,f,t+i*d,v,0,1.1))}
function sndWin(){if(!P.cfg.sfx)return;const a=ac();if(!a)return;const t=a.currentTime;[523.25,659.25,783.99,1046.5].forEach((f,i)=>mallet(a,f,t+i*.11,.11,(i-1.5)*.2,1.3));[523.25,659.25,783.99].forEach(f=>pan_(a,f,t+.5,.035,0))}
function sndLose(){if(!P.cfg.sfx)return;const a=ac();if(!a)return;const t=a.currentTime;[392,329.63,261.63,196].forEach((f,i)=>mallet(a,f,t+i*.17,.08,0,1.2))}
function sndTap(){if(!P.cfg.sfx)return;const a=ac();if(!a)return;mallet(a,1318.5,a.currentTime,.035,0,.25)}
function sndPling(){if(!P.cfg.sfx)return;const a=ac();if(!a)return;const t=a.currentTime;mallet(a,1046.5,t,.045,0,.5);mallet(a,1568,t+.07,.035,0,.6)}
/* themed music */
function startMusic(){if(MUS||!P.cfg.music||TURBO)return;const a=ac();if(!a)return;const bus=a.createGain();bus.gain.value=.0001;bus.gain.exponentialRampToValueAtTime(Math.max(.0002,.24*vol('music')),a.currentTime+4);bus.connect(OUTB||MASTER);
 const t0=curTheme();
 const tone=(f,t,v,dd,type='sine',att=.008,pan=0,lp)=>{const os=a.createOscillator(),g=a.createGain();os.type=type;os.frequency.value=f;let n=os;if(lp){const fl=a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lp;os.connect(fl);n=fl}
  const dest=pan&&a.createStereoPanner?(()=>{const p=a.createStereoPanner();p.pan.value=pan;p.connect(bus);return p})():bus;n.connect(g).connect(dest);env(g,t,v,att,dd);os.start(t);os.stop(t+att+dd+.1)};
 const tick=(t,f,v,dd,type='highpass')=>{const s=nsrc(a),fl=a.createBiquadFilter(),g=a.createGain();fl.type=type;fl.frequency.value=f;s.connect(fl).connect(g).connect(bus);env(g,t,v,.002,dd);s.start(t,Math.random());s.stop(t+dd+.05)};
 const ST={
  beach:{bpm:92,ch:[[261.63,329.63,392],[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66]],sc:[523.25,587.33,659.25,783.99,880,1046.5],
   step(b8,ch,t,s){if([0,2,3,5,6].includes(b8)){const up=b8===3||b8===6;(up?ch.slice().reverse():ch).concat([ch[0]*2]).forEach((f,i)=>{tone(f,t+i*.014,b8===0?.03:.02,.32,'triangle',.003,(i-1.5)*.15,2600);tone(f*2,t+i*.014,.006,.12,'sine',.002)})}if(b8===0){tone(ch[0]/2,t,.06,.5,'triangle')}if(b8===3||b8===6)tone(ch[b8===3?2:0]/2,t,.045,.5,'triangle');
    if([2,5,7].includes(b8)&&Math.random()<.5){const f=s.mel();[[1,1,.6],[2,.45,.4],[3.01,.15,.25]].forEach(([m,amp,dd])=>tone(f*m,t,.028*amp,dd,'sine',.006,(Math.random()-.5)*.5))}}},
  west:{bpm:118,ch:[[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[293.66,369.99,440]],sc:[392,440,493.88,587.33,659.25,783.99],
   step(b8,ch,t,s){if(b8%4===0)tone(ch[0]/2,t,.08,.35,'triangle',.004);if(b8%4===2)tone(ch[2]/2,t,.06,.3,'triangle',.004);
    if(b8%2===1)ch.forEach((f,i)=>tone(f,t+i*.012,.03,.22,'sawtooth',.002,.25,1800));
    tick(t,b8%2?2600:1500,b8%2?.03:.05,.03,'bandpass');
    if([0,3,6].includes(b8)&&Math.random()<.5){const f=s.mel();[1,1.004,.996].forEach((m,i)=>tone(f*m,t+i*.01,i?.014:.03,.55,i?'sawtooth':'square',.06,-.25,1300));tone(f*2,t+.02,.006,.4,'sine',.05,-.25)}}},
  space:{bpm:68,ch:[[220,261.63,329.63],[174.61,220,261.63],[146.83,174.61,220],[164.81,207.65,246.94]],sc:[440,523.25,659.25,880,987.77,1046.5],
   step(b8,ch,t,s){if(b8===0){ch.forEach(f=>{tone(f,t,.012,s.beat*4,'sawtooth',.8,0,700);tone(f*1.006,t,.012,s.beat*4,'sawtooth',.8,0,700)});tone(ch[0]/2,t,.05,s.beat*3,'sine',.3)}
    const f=ch[b8%3]*(b8%2?4:2);tone(f,t,.016,.25,'triangle',.004,Math.sin(b8)*.5);tone(f,t+s.beat*.75,.007,.2,'triangle',.004,-Math.sin(b8)*.5)}},
  vegas:{bpm:126,swing:true,ch:[[261.63,329.63,392,440],[220,261.63,329.63,392],[293.66,349.23,440,523.25],[196,246.94,293.66,349.23]],sc:[523.25,587.33,659.25,783.99,880],
   step(b8,ch,t,s){if(b8%2===0){const walk=[ch[0],ch[1],ch[2],ch[1]*1.06][b8/2];tone(walk/2,t,.07,.32,'triangle',.004)}
    if(b8===2||b8===6||(b8===7&&Math.random()<.4))ch.forEach(f=>{tone(f,t,.016,.35,'sine',.004);tone(f*2,t,.005,.18,'sine',.002)});
    if(b8%2===0||b8%4===3)tick(t,6500,b8%4===0?.025:.016,.07);
    if(b8%4===2&&Math.random()<.35){const f=s.mel();tone(f,t,.03,.4,'sine',.01,.3);tone(f*3,t,.006,.15,'sine',.002,.3)}}}};
 const st=ST[t0]||ST.beach;st.beat=60/st.bpm;let last=2;st.mel=()=>{last=Math.max(0,Math.min(st.sc.length-1,last+Math.round((Math.random()-.5)*3)));return st.sc[last]};
 let next=a.currentTime+.3,step=0;
 function sched(){while(next<a.currentTime+.5){const bar=Math.floor(step/8)%4,b8=step%8;st.step(b8,st.ch[bar],next,st);const half=st.beat/2;next+=st.swing?(b8%2===0?half*1.34:half*.66):half;step++}}
 sched();MUS={iv:setInterval(sched,120),bus,stop(){clearInterval(this.iv);try{bus.gain.cancelScheduledValues(a.currentTime);bus.gain.setValueAtTime(bus.gain.value,a.currentTime);bus.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.8)}catch(e){}}}}
function stopMusic(){if(MUS){MUS.stop();MUS=null}}
/* themed ambience */
/* ---------- funny theme sound effects ---------- */
function fxOsc(a,{type='sine',f0,f1,f2,t,dur,vol,pan=0,vib=0,vibD=0,lp,bp,q=1}){const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.linearRampToValueAtTime(f1,t+dur*(f2?.35:1));if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
 let n=o;if(lp||bp){const fl=a.createBiquadFilter();fl.type=lp?'lowpass':'bandpass';fl.frequency.value=lp||bp;fl.Q.value=q;o.connect(fl);n=fl}
 if(vib){const v=a.createOscillator(),vg=a.createGain();v.frequency.value=vib;vg.gain.value=vibD;v.connect(vg).connect(o.frequency);v.start(t);v.stop(t+dur+.05)}
 n.connect(g).connect(outFor(a,pan));env(g,t,vol,Math.min(.05,dur*.2),dur*.85);o.start(t);o.stop(t+dur+.1)}
const FX={
 gun(a,t,pan=0){nburst(a,t,'lowpass',2500,300,.55,.002,.28,.7,pan);nburst(a,t,'highpass',3000,0,.4,.001,.04,.7,pan);fxOsc(a,{f0:90,f2:40,t,dur:.25,vol:.4,pan})},
 ricochet(a,t,pan=0){fxOsc(a,{f0:3200,f1:2600,f2:900,t,dur:.6,vol:.05,pan,vib:30,vibD:120})},
 whinny(a,t,pan=0){fxOsc(a,{type:'sawtooth',f0:700,f1:1150,f2:520,t,dur:1.3,vol:.05,pan,vib:13,vibD:90,bp:1300,q:1.6});nburst(a,t+1.35,'lowpass',900,200,.12,.01,.25,.7,pan)},
 gallop(a,t){for(let i=0;i<14;i++){const b=Math.floor(i/3),k=i%3,tt=t+b*.42+k*.09,p=-1+i/7;nburst(a,tt,'bandpass',k===2?900:1400,0,.18,.002,.05,3,Math.max(-1,Math.min(1,p)))}},
 squeak(a,t,pan=.6){for(let i=0;i<3;i++)fxOsc(a,{type:'sawtooth',f0:1100+i*60,f1:1500,f2:1000,t:t+i*.55,dur:.42,vol:.025,pan,vib:22,vibD:60,bp:1500,q:6})},
 spurs(a,t,pan=-.4){for(let i=0;i<8;i++)mallet(a,3800+Math.random()*1800,t+i*.045+(i>3?.35:0),.012,pan,.25)},
 moo(a,t){fxOsc(a,{type:'sawtooth',f0:150,f1:170,f2:110,t,dur:1.6,vol:.06,lp:700,vib:4,vibD:3,pan:.7})},
 laser(a,t,pan=0){fxOsc(a,{type:'square',f0:2200,f2:180,t,dur:.22,vol:.035,pan,lp:3500})},
 flyby(a,t){const s=nsrc(a),f=a.createBiquadFilter(),g=a.createGain();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(2400,t+1.2);f.frequency.exponentialRampToValueAtTime(250,t+2.6);
  let dst=MASTER;if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.setValueAtTime(-1,t);p.pan.linearRampToValueAtTime(1,t+2.6);p.connect(MASTER);dst=p}s.connect(f).connect(g).connect(dst);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.2,t+1.2);g.gain.exponentialRampToValueAtTime(.0001,t+2.7);s.start(t);s.stop(t+2.8);
  fxOsc(a,{type:'sawtooth',f0:140,f1:160,f2:70,t,dur:2.6,vol:.04,lp:500})},
 beeps(a,t,pan=.3){for(let i=0;i<7;i++){const f=500+Math.random()*2200;fxOsc(a,{f0:f,f1:f*(Math.random()<.5?1.6:.6),t:t+i*.11,dur:.09,vol:.03,pan})}},
 hyper(a,t){nburst(a,t,'bandpass',200,4000,.12,.6,1.4,.8);fxOsc(a,{f0:80,f2:2400,t,dur:1.8,vol:.03})},
 blorp(a,t,pan=-.5){fxOsc(a,{f0:180,f1:420,f2:120,t,dur:.35,vol:.08,pan,vib:18,vibD:40})},
 slot(a,t,pan=.5){for(let i=0;i<10;i++)mallet(a,[784,988,1175,1568][i%4],t+i*.06,.02,pan,.2);for(let i=0;i<3;i++)mallet(a,2093,t+.7+i*.14,.03,pan,.4)},
 coins(a,t,pan=.4){for(let i=0;i<16;i++)mallet(a,3000+Math.random()*3000,t+i*.035+Math.random()*.03,.018*(1-i/18),pan,.18)},
 roulette(a,t){let tt=t,dt=.05;for(let i=0;i<28;i++){nburst(a,tt,'bandpass',2600,0,.06,.001,.02,4,-.3);tt+=dt;dt*=1.08}mallet(a,1800,tt+.05,.03,-.3,.3)},
 cheer(a,t){const s=nsrc(a),f=a.createBiquadFilter(),g=a.createGain();f.type='bandpass';f.frequency.value=900;f.Q.value=.5;s.connect(f).connect(g).connect(MASTER);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.4);g.gain.exponentialRampToValueAtTime(.0001,t+1.8);s.start(t);s.stop(t+1.9)},
 kaching(a,t,pan=0){mallet(a,2637,t,.05,pan,.9);mallet(a,3520,t+.08,.04,pan,.9);nburst(a,t,'highpass',4000,0,.15,.002,.12,.7,pan)},
 boing(a,t,pan=0){fxOsc(a,{f0:120,f1:520,f2:300,t,dur:.5,vol:.07,pan,vib:16,vibD:50})},
 horn(a,t){[110,165].forEach(f=>fxOsc(a,{type:'sawtooth',f0:f,t,dur:2.2,vol:.025,lp:500,pan:.8}))},
 gull(a,t){const n=2+Math.floor(Math.random()*3);for(let i=0;i<n;i++)fxOsc(a,{type:'triangle',f0:1400,f1:2300,f2:1000,t:t+i*.45,dur:.38,vol:.014,bp:1900,q:2,vib:28,vibD:40,pan:(Math.random()-.5)})},
 coyote(a,t){fxOsc(a,{f0:420,f1:900,f2:650,t,dur:1.6,vol:.025,vib:6,vibD:12,pan:-.7})}
};
const AMB_EVENTS={beach:[['gull',4],['boing',1],['horn',1]],west:[['whinny',2],['gallop',2],['gun',1,'ricochet'],['squeak',2],['spurs',1],['moo',1],['coyote',1]],
 space:[['laser',2,'laser'],['flyby',2],['beeps',2],['hyper',1],['blorp',1]],vegas:[['slot',3],['coins',2],['roulette',1],['cheer',1],['kaching',1]]};
function sndGull(){const a=ac();if(!a||!amb)return;const list=AMB_EVENTS[curTheme()];const tot=list.reduce((s,e)=>s+e[1],0);let r=Math.random()*tot,ev=list[0];for(const e of list){r-=e[1];if(r<=0){ev=e;break}}
 const t=a.currentTime+.05,pan=(Math.random()-.5)*1.4;ambBus(a);withAmb(()=>{FX[ev[0]](a,t,pan);if(ev[2])FX[ev[2]](a,t+(ev[2]==='laser'?.25:.35),-pan)})}
function themeFx(kind,w){if(!P.cfg.sfx)return;const a=ac();if(!a)return;const t=a.currentTime+.05,pan=SEATPAN[w]||0;
 ({beach:()=>FX.boing(a,t,pan),west:()=>{FX.gun(a,t,pan);FX.ricochet(a,t+.3,-pan)},space:()=>{FX.laser(a,t,pan);FX.laser(a,t+.2,pan)},vegas:()=>{FX.kaching(a,t,pan);FX.coins(a,t+.2,pan)}})[curTheme()]()}
function startAmbient(){if(amb||!P.cfg.amb||TURBO)return;const k=P.cfg.scape||'theme';if(k!=='theme'&&SCAPE[k])return startScape(k);startAmbientTheme()}
function startAmbientTheme(){const a=ac();if(!a)return;const t0=curTheme();
 const len=a.sampleRate*6,b=a.createBuffer(1,len,a.sampleRate),d=b.getChannelData(0);let last=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.5}
 const cfg={beach:['lowpass',650,.06,.05,380,.12],west:['bandpass',500,.035,.03,300,.07],space:['lowpass',180,.05,.015,60,.05],vegas:['bandpass',700,.03,.012,200,.3]}[t0];
 const s=a.createBufferSource();s.buffer=b;s.loop=true;const lp=a.createBiquadFilter();lp.type=cfg[0];lp.frequency.value=cfg[1];lp.Q.value=.6;const g=a.createGain();g.gain.value=cfg[2];
 const l1=a.createOscillator();l1.frequency.value=cfg[5];const lg=a.createGain();lg.gain.value=cfg[3];l1.connect(lg).connect(g.gain);
 const l2=a.createOscillator();l2.frequency.value=cfg[5];const lg2=a.createGain();lg2.gain.value=cfg[4];l2.connect(lg2).connect(lp.frequency);
 s.connect(lp).connect(g).connect(ambBus(a));s.start();l1.start();l2.start();const extra=[];
 if(t0==='space'){[55,82.4].forEach(f=>{const o=a.createOscillator(),og=a.createGain();o.frequency.value=f;og.gain.value=.012;o.connect(og).connect(ambBus(a));o.start();extra.push(o)})}
 amb={stop(){try{s.stop();l1.stop();l2.stop();extra.forEach(o=>o.stop())}catch(e){}clearInterval(this.t)},t:setInterval(()=>{if(Math.random()<.55)sndGull()},7000)};setTimeout(sndGull,2500)}
/* voices */
function stopAmbient(){if(amb){amb.stop();amb=null}}
/* voices */
let VOICES=[];function loadVoices(){try{VOICES=speechSynthesis.getVoices().filter(v=>(typeof EN!=='undefined'&&EN?/^en/i:/^de/i).test(v.lang))}catch(e){}}
if('speechSynthesis' in window){loadVoices();try{speechSynthesis.onvoiceschanged=loadVoices}catch(e){}}
const MALEV=/markus|yannick|helmut|hans|martin|stefan|viktor|conrad|killian|male|männ|reed|rocko|grandpa|opa|eddy|ralf|thomas/i,FEMV=/anna|petra|helena|katja|marlene|vicki|female|weib|sandy|shelley|grandma|flo|lisa|marie/i;
/* Stimme passend zum Namen: Andy klingt wie ein Mann, Melli wie eine Frau – außer man hat im Spieler-Editor bewusst umgestellt */
const NAME_F=/^(melli|melanie|anna|anne|anja|andrea|angela|angelika|birgit|brigitte|carla|carmen|claudia|conny|christa|christine|christina|daniela|doris|elke|elfi|ella|emma|erika|eva|gabi|gabriele|gisela|gitte|greta|hanna|hannah|heidi|heike|helga|ilse|ina|inge|ingrid|iris|jana|jenny|jessica|julia|jutta|karin|katja|kathrin|katrin|kerstin|klara|lea|lena|lisa|lotte|luise|manu|manuela|maria|marie|marion|martina|melissa|mia|michaela|monika|nadine|nicole|nina|petra|renate|rita|rosi|ruth|sabine|sandra|sara|sarah|silke|silvia|simone|sonja|steffi|stefanie|susanne|susi|tanja|tina|uschi|ute|vera|yvonne|mom|mama|oma|wife|mary|linda|jennifer|elizabeth|susan|karen|nancy|lisa|betty|sandra|ashley|kim|amy|emily|olivia|sophia|chloe|grace)$/i;
const NAME_M=/^(andy|andi|andreas|alex|alexander|bernd|bert|bob|chris|christian|dieter|dirk|felix|frank|franz|fritz|georg|gerd|günter|hans|harald|heinz|helmut|holger|horst|jan|jens|joe|jochen|johann|jörg|josef|jürgen|kalle|karl|klaus|kurt|lars|lukas|manfred|marco|mario|markus|martin|matthias|max|michael|micha|mike|nico|olaf|oliver|otto|paul|peter|ralf|rainer|reinhard|rolf|rudi|sascha|sebastian|sepp|stefan|steffen|sven|thomas|thorsten|tim|tobias|tom|torsten|uwe|volker|walter|werner|wolfgang|wolfi|wolli|opa|papa|dad|john|james|robert|david|richard|joseph|charles|daniel|mark|steve|kevin|brian|george|jack|ryan|corley|michi)$/i;
function nameGender(seat){let n='';try{n=String(NM(seat)||'').trim().split(/\s+/)[0]}catch(e){}if(!n)return 0;if(NAME_F.test(n))return 2;if(NAME_M.test(n))return 1;if(/[^a]a$|ine$|ette$/i.test(n))return 2;return 0}
function vGender(seat){const L=look(seat);if(L.voiceSet)return L.voice==='f'?2:1;return nameGender(seat)||(L.voice==='f'?2:1)}
function vScore(v,seat0){const seat=vGender(seat0);seat0=seat0;return(/premium|enhanced|erweitert|neural|natural|siri/i.test(v.name)?10:0)+((seat===1?MALEV:FEMV).test(v.name)?6:0)+((seat===1?FEMV:MALEV).test(v.name)?-6:0)+(v.localService?1:0)+(diaOf(seat0)==='bayrisch'&&/de-AT/i.test(v.lang)?4:0)+(diaOf(seat0)==='badisch'&&/de-CH/i.test(v.lang)?4:0)}
const VP={beach:[0,[.88,.95],[1.04,.97]],west:[0,[.8,.92],[1.0,.95]],space:[0,[1.5,1.05],[.6,.95]],vegas:[0,[.84,.94],[1.06,.96]]};
function say(seat,text){if(!P.cfg.voice||P.cfg.muted||TURBO||AUTO||seat===0)return;if(hdSay(seat,text))return;if(!('speechSynthesis' in window))return;try{if(!VOICES.length)loadVoices();const u=new SpeechSynthesisUtterance(text);u.lang=EN?'en-US':'de-DE';
 const want=look(seat).voiceName;const v=(want&&VOICES.find(x=>x.name===want))||VOICES.slice().sort((x,y)=>vScore(y,seat)-vScore(x,seat))[0];if(v)u.voice=v;const pr=VP[curTheme()][vGender(seat)];const LK=look(seat);u.pitch=Math.max(.1,Math.min(2,pr[0]*(LK.pitchF||1)));u.rate=Math.max(.5,Math.min(1.8,pr[1]*(LK.rateF||1)*(.97+Math.random()*.06)));u.volume=Math.max(0,Math.min(1,vol('voice')*vol('all')));speechSynthesis.speak(u)}catch(e){}}
/* ---------- KI-Stimmen (Supertonic 3, vorab erzeugt) ---------- */
const HDV={pk:{},ld:{},buf:{},next:0,miss:{}};
if(P.cfg.hdVoice==null)P.cfg.hdVoice=true;
