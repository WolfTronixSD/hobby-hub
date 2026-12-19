/* ---------- Stimmtyp für die KI-Stimmen ---------- */
const VT={normal:{p:1,t:1,de:'🙂 Normal',en:'🙂 Normal'},
 tief:{p:.8,t:.97,de:'🐻 Tief',en:'🐻 Deep'},
 hoch:{p:1.24,t:1.03,de:'🐦 Hoch',en:'🐦 High'},
 lustig:{p:1.55,t:1.14,g:.95,de:'🐭 Lustig',en:'🐭 Squeaky'},
 kraechz:{p:1.04,t:1,fx:'kraechz',g:.9,de:'🦜 Krächzig',en:'🦜 Raspy'},
 monster:{p:.7,t:.94,fx:'monster',g:1.15,de:'👹 Monster',en:'👹 Monster'},
 roboter:{p:1,t:1,fx:'robot',g:.95,de:'🤖 Roboter',en:'🤖 Robot'},
 besoffen:{p:.97,t:.86,fx:'drunk',de:'🍺 Beschwipst',en:'🍺 Tipsy'},
 funk:{p:1,t:1,fx:'funk',g:.55,de:'📻 Funk',en:'📻 Radio'},
 echo:{p:1,t:1,fx:'echo',de:'🏔️ Echo',en:'🏔️ Echo'}};
const VT_OLD={maus:'lustig',baer:'tief',funk:'funk',echo:'echo'};
function vtOf(seat){const L=look(seat)||{};return L.vt&&VT[L.vt]?L.vt:(VT_OLD[L.vfx]||'normal')}
/* Tonhöhe ändern ohne das Tempo zu ändern (WSOLA-Dehnung, danach schneller/langsamer abspielen) */
function wsola(x,f,sr){const W=Math.round(sr*.03)&~1,Hs=W>>1,tol=Math.round(sr*.009),Ha=Hs/f,L=Math.ceil(x.length*f),y=new Float32Array(L+W),win=new Float32Array(W);
 for(let i=0;i<W;i++)win[i]=.5-.5*Math.cos(2*Math.PI*i/W);let prev=-1;
 for(let o=0,k=0;o<L;o+=Hs,k++){const tg=Math.round(k*Ha);let best=tg;
  if(prev>=0){const nat=prev+Hs;if(nat+Hs<x.length){let bc=-1e9;for(let d=-tol;d<=tol;d+=2){const p=tg+d;if(p<0||p+W>=x.length)continue;let c=0;for(let i=0;i<Hs;i+=3)c+=x[p+i]*x[nat+i];if(c>bc){bc=c;best=p}}}}
  if(best<0)best=0;if(best+W>=x.length)break;for(let i=0;i<W;i++)y[o+i]+=x[best+i]*win[i];prev=best}
 return y.subarray(0,L)}
HDV.vt={};
function vtBuf(a,raw,f,key){if(Math.abs(f-1)<.02)return raw;if(HDV.vt[key])return HDV.vt[key];
 try{const out=a.createBuffer(raw.numberOfChannels,Math.ceil(raw.length*f),raw.sampleRate);for(let c=0;c<raw.numberOfChannels;c++)out.copyToChannel(wsola(raw.getChannelData(c),f,raw.sampleRate),c);
  const ks=Object.keys(HDV.vt);if(ks.length>160)delete HDV.vt[ks[0]];return HDV.vt[key]=out}catch(e){return raw}}
function vtChain(a,src,fx,at,dur){let n=src;
 if(fx==='funk'){const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=1500;f.Q.value=.9;const sh=a.createWaveShaper();const cv=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;cv[i]=Math.tanh(x*3)}sh.curve=cv;n.connect(f).connect(sh);n=sh}
 else if(fx==='kraechz'){const hp=a.createBiquadFilter();hp.type='peaking';hp.frequency.value=2200;hp.Q.value=1.2;hp.gain.value=9;const sh=a.createWaveShaper();const cv=new Float32Array(512);for(let i=0;i<512;i++){const x=i/256-1;cv[i]=Math.tanh(x*5)*.8+x*.2}sh.curve=cv;
  const am=a.createGain();am.gain.value=.62;const lfo=a.createOscillator();lfo.type='sawtooth';lfo.frequency.value=34;const dep=a.createGain();dep.gain.value=.38;lfo.connect(dep).connect(am.gain);lfo.start(at);lfo.stop(at+dur+.2);
  const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;n.connect(hp).connect(sh).connect(am).connect(lp);n=lp}
 else if(fx==='monster'){const lp=a.createBiquadFilter();lp.type='lowshelf';lp.frequency.value=260;lp.gain.value=7;const sh=a.createWaveShaper();const cv=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;cv[i]=Math.tanh(x*2)}sh.curve=cv;n.connect(lp).connect(sh);n=sh}
 else if(fx==='robot'){const rm=a.createGain();rm.gain.value=0;const o=a.createOscillator();o.frequency.value=58;o.connect(rm.gain);o.start(at);o.stop(at+dur+.2);const dry=a.createGain();dry.gain.value=.35;const mix=a.createGain();n.connect(rm).connect(mix);n.connect(dry).connect(mix);n=mix}
 else if(fx==='drunk'){try{const o=a.createOscillator();o.frequency.value=2.3;const d=a.createGain();d.gain.value=70;o.connect(d).connect(src.detune);o.start(at);o.stop(at+dur+.2)}catch(e){}}
 return n}
/* Ohne KI-Stimme kein Computer-Gequake: warten, bis die Stimmen geladen sind, sonst still bleiben */
{const _say=say;say=function(seat,text){if(P.cfg.hdVoice===false||!(window.AudioContext||window.webkitAudioContext))return _say.apply(this,arguments);
 if(!P.cfg.voice||P.cfg.muted||TURBO||AUTO||!seat)return;if(hdSay(seat,text))return;
 const k=hdKey(seat);if(!HDV.pk[k]){const t0=Date.now();hdLoad(k);const pr=HDV.ld[k];if(pr&&pr.then)pr.then(()=>{if(Date.now()-t0<3500&&HDV.pk[k])hdSay(seat,text)})}}}
/* Manche Geräte (z. B. iPhone nach Mikrofon-Nutzung oder mit Bluetooth) spielen Web-Audio mit falscher Abtastrate ab – dann klingt alles wie Micky Maus.
   Wir messen, wie schnell die Audio-Uhr gegenüber der echten Uhr läuft, und gleichen die Stimmen aus. */
HDV.rateFix=1;HDV.rateMeas=null;
function acRateCheck(){const a=(typeof AC!=='undefined')?AC:null;if(!a||a.state!=='running'||document.hidden)return;const t0=a.currentTime,p0=performance.now();
 setTimeout(()=>{if(AC!==a||a.state!=='running'||document.hidden)return;const dt=(performance.now()-p0)/1000;if(dt<1)return;const r=(a.currentTime-t0)/dt;HDV.rateMeas=r;
  const old=HDV.rateFix;HDV.rateFix=(r>1.1||r<.9)?Math.max(.4,Math.min(2.5,1/r)):1;if(HDV.rateFix!==1&&old===1)try{toast(EN?'🔧 Device audio was too fast/slow – voices corrected':'🔧 Gerät spielt Ton zu schnell/langsam – Stimmen korrigiert',2200)}catch(e){}},1600)}
setInterval(acRateCheck,20000);addEventListener('focus',()=>setTimeout(acRateCheck,800));document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(acRateCheck,800)});document.addEventListener('pointerdown',()=>{if(!HDV.rateMeas)setTimeout(acRateCheck,1200)},{passive:true});
function vtSeats(){return[1,2,3].filter(s=>document.getElementById('av'+s)&&!(typeof isHuman==='function'&&isHuman(s))&&!(typeof isRem==='function'&&isRem(s)))}
function vtSample(seat){const k=hdKey(seat),pk=HDV.pk[k];if(!pk){hdLoad(k);const pr=HDV.ld[k];if(pr&&pr.then)pr.then(()=>vtSample(seat));return}
 const ks=Object.keys(pk).filter(t=>t.length>14&&t.length<46);if(ks.length)hdSay(seat,ks[Math.floor(Math.random()*ks.length)])}
function openVT(back){const c=P.cfg;c.look=c.look||{};const L=EN?'en':'de';
 const sec=s=>`<div class="psec"><p class="pl" style="text-align:center;font-weight:700">${NM(s)} <button class="chip" data-vtp="${s}">▶</button></p><div class="row" style="margin-top:2px">${Object.entries(VT).map(([v,o])=>`<button class="chip${vtOf(s)===v?' sel':''}" data-vt="${v}" data-s="${s}" data-notr>${o[L]}</button>`).join('')}</div></div>`;
 const seats=vtSeats();
 openOverlay(`<div class="panel"><h2>🗣️ ${EN?'Voice type':'Stimmtyp'}</h2><p style="text-align:center;font-size:14px;opacity:.85" data-notr>${EN?'Pick how each character sounds. Tap ▶ to hear a sample.':'Such dir aus, wie jede Figur klingt. ▶ spielt eine Hörprobe.'}${c.hdVoice===false?(EN?' (Turn on AI voices ✨ for this.)':' (Dafür KI-Stimmen ✨ einschalten.)'):''}</p><p style="text-align:center;font-size:11px;opacity:.6" data-notr>Audio: ${(typeof AC!=='undefined'&&AC)?AC.sampleRate+' Hz':'–'} · ${EN?'clock':'Uhr'} ${HDV.rateMeas?HDV.rateMeas.toFixed(2).replace('.',EN?'.':','):'–'}${HDV.rateFix!==1?' · '+(EN?'corrected':'korrigiert'):''}</p>
  <div class="pgrid">${seats.map(s=>`<div>${sec(s)}</div>`).join('')}</div><div class="row"><button class="pill sm tan" id="vtAll" data-notr>${EN?'All normal':'Alle normal'}</button><button class="pill sm tan" id="vtBack" data-notr>${EN?'Back':'Zurück'}</button><button class="pill sm" id="vtOk" data-notr>${EN?'Done':'Fertig'}</button></div></div>`);
 ov.querySelectorAll('[data-vt]').forEach(b=>b.onclick=()=>{const s=+b.dataset.s;c.look[s]=Object.assign({},c.look[s]||{},{vt:b.dataset.vt});save();ac();vtSample(s);openVT(back)});
 ov.querySelectorAll('[data-vtp]').forEach(b=>b.onclick=()=>{ac();vtSample(+b.dataset.vtp)});
 $('#vtAll').onclick=()=>{seats.forEach(s=>{if(c.look[s]){c.look[s]=Object.assign({},c.look[s],{vt:'normal',pitchF:1,rateF:1});delete c.look[s].vfx}});save();openVT(back)};$('#vtBack').onclick=()=>back?back():closeOverlay();$('#vtOk').onclick=closeOverlay;dismissable()}
