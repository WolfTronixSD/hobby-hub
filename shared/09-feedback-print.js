/* ---------- Feedback von Freunden: per E-Mail oder per Nachricht teilen ---------- */
const FB_MAIL=['wolfgangf543210','gmail.com'].join('@');
function fbInfo(){const game=typeof DOKO_VERSION!=='undefined'?'Doppelkopf v'+DOKO_VERSION:'Skat v'+SKAT_VERSION;const ua=navigator.userAgent;
 const dev=/iPhone/.test(ua)?'iPhone':/iPad/.test(ua)?'iPad':/Android/.test(ua)?'Android':/Mac/.test(ua)?'Mac':/Windows/.test(ua)?'Windows':'anderes Gerät';
 const br=/CriOS|Chrome/.test(ua)?'Chrome':/FxiOS|Firefox/.test(ua)?'Firefox':/Safari/.test(ua)?'Safari':'Browser';
 const where=location.hostname.includes('github.io')?'Hub':location.hostname.includes('claude')?'Claude':location.hostname;
 return{game,line:`${game} · ${dev} · ${br} · ${innerWidth}×${innerHeight} · ${where} · ${EN?'EN':'DE'}`}}
function fbText(kind,msg,name){const i=fbInfo();return`${kind} – ${i.game}\n\n${msg.trim()}\n\n— ${name||'?'}\n(${i.line})`}
function openFeedback(back){const L=EN;let kind=(window.__fbKind)||(L?'💡 Idea':'💡 Wunsch');const kinds=L?['🐞 Bug','💡 Idea','👍 Praise']:['🐞 Fehler','💡 Wunsch','👍 Lob'];
 const draft=window.__fbDraft||'';let nm='';try{nm=NM(0)}catch(e){}
 openOverlay(`<div class="panel"><h2>💬 ${L?'Send feedback':'Feedback senden'}</h2><p style="text-align:center;font-size:14px;opacity:.85" data-notr>${L?'Found a bug or have an idea? Tell Wolfgang!':'Fehler gefunden oder eine Idee? Schreib es Wolfgang!'}</p>
  <div class="row">${kinds.map(k=>`<button class="chip${k===kind?' sel':''}" data-fbk="${k}" data-notr>${k}</button>`).join('')}</div>
  <textarea id="fbMsg" rows="5" style="width:100%;box-sizing:border-box;font:16px system-ui;padding:10px;border-radius:12px;border:2px solid #c9b48a;background:#fffaf0;margin:6px 0" placeholder="${L?'What happened, or what would you like?':'Was ist passiert oder was wünschst du dir?'}">${draft.replace(/</g,'&lt;')}</textarea>
  <input id="fbName" value="${(nm||'').replace(/"/g,'&quot;')}" placeholder="${L?'Your name':'Dein Name'}" style="width:100%;box-sizing:border-box;font:16px system-ui;padding:8px 10px;border-radius:12px;border:2px solid #c9b48a;background:#fffaf0">
  <p style="text-align:center;font-size:11px;opacity:.6;margin:6px 0" data-notr>${L?'Game, version and device are added automatically.':'Spiel, Version und Gerät werden automatisch angehängt.'}</p>
  <div class="row">${FB_MAIL?`<button class="pill sm" id="fbMail" data-notr>✉️ ${L?'By email':'Per E-Mail'}</button>`:''}<button class="pill sm${FB_MAIL?' tan':''}" id="fbShare" data-notr>📤 ${L?'Send as message':'Per Nachricht teilen'}</button><button class="pill sm tan" id="fbCopy" data-notr>📋 ${L?'Copy':'Kopieren'}</button></div>
  <div class="row"><button class="pill sm tan" id="fbBack" data-notr>${L?'Back':'Zurück'}</button></div></div>`);
 const msg=$('#fbMsg'),nmEl=$('#fbName');msg.oninput=()=>{window.__fbDraft=msg.value};
 ov.querySelectorAll('[data-fbk]').forEach(b=>b.onclick=()=>{window.__fbKind=b.dataset.fbk;window.__fbDraft=msg.value;openFeedback(back)});
 const get=()=>{if(!msg.value.trim()){toast(L?'Please write something first 🙂':'Bitte erst etwas schreiben 🙂',1400);msg.focus();return null}return fbText(window.__fbKind||kind,msg.value,nmEl.value.trim())};
 const done=()=>{window.__fbDraft='';toast(L?'Thanks! 💛':'Danke! 💛',1500)};
 if(FB_MAIL)$('#fbMail').onclick=()=>{const t=get();if(!t)return;const subj=`${window.__fbKind||kind} – ${fbInfo().game}`;location.href=`mailto:${FB_MAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(t)}`;done()};
 $('#fbShare').onclick=async()=>{const t=get();if(!t)return;if(navigator.share){try{await navigator.share({text:t});done();return}catch(e){if(e&&e.name==='AbortError')return}}try{await navigator.clipboard.writeText(t);toast(L?'Copied – paste it into a message to Wolfgang':'Kopiert – füge es in eine Nachricht an Wolfgang ein',2200)}catch(e){}};
 $('#fbCopy').onclick=async()=>{const t=get();if(!t)return;try{await navigator.clipboard.writeText(t);toast(L?'Copied ✓':'Kopiert ✓',1300)}catch(e){msg.select()}};
 $('#fbBack').onclick=()=>back?back():closeOverlay();dismissable()}
/* ---------- Drucken & PDFs: Papierformat automatisch, Drucken/Speichern-Knöpfe ---------- */
const HUB_URL='https://wolftronixsd.github.io/hobby-hub/';
/* Letter in den USA, Kanada, Mexiko und Teilen Mittel-/Südamerikas sowie auf den Philippinen, sonst A4.
   Wir nehmen die Zeitzone des Geräts (zuverlässiger als die Sprache: ein deutsches iPhone in Kalifornien druckt Letter). */
function paperAuto(){let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
 if(tz){if(/^America\//.test(tz))return/(Sao_Paulo|Argentina|Buenos_Aires|Montevideo|Asuncion|La_Paz|Lima|Guayaquil|Cuiaba|Manaus|Recife|Fortaleza|Belem|Bahia|Maceio|Araguaina|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Noronha|Santarem|Cayenne|Paramaribo|Guyana|Godthab|Nuuk|Scoresbysund|Danmarkshavn|Thule|Miquelon|Punta_Arenas)/.test(tz)?'a4':'letter';
  if(/^(Pacific\/Honolulu|Asia\/Manila|Pacific\/Guam|Pacific\/Saipan|America\/Puerto_Rico)$/.test(tz))return'letter';return'a4'}
 const r=(navigator.language||'').split('-')[1]||'';return/^(US|CA|MX|PH|CL|CO|VE|CR|GT|PA|DO|SV|HN|NI|PR)$/i.test(r)?'letter':'a4'}
function paperSize(){return P.cfg.paper==='a4'||P.cfg.paper==='letter'?P.cfg.paper:paperAuto()}
const ON_HUB=/github\.io$/.test(location.hostname);
/* Im Claude-Artefakt liegen die PDFs als eigene Dateien neben der Seite – dort relativ laden */
function pdfLocal(u){return ON_HUB?u:u.split('/').pop()}
function pdfUrl(u){return pdfLocal(paperSize()==='a4'?u.replace(/\.pdf$/,'-A4.pdf'):u)}
function pdfViewer(u,print){if(!/^https?:/.test(u))u=HUB_URL+(typeof DOKO_VERSION!=='undefined'?'doko/':'skat/')+u;return HUB_URL+'skat/print.html?f='+encodeURIComponent(u)+(print?'&p=1':'')}
async function pdfAction(url,mode){const L=EN;const name=url.split('/').pop();let file=null;
 try{toast(L?'Loading PDF …':'Lade PDF …',900);const r=await fetch(url,{cache:'no-cache'});if(!r.ok)throw 0;const b=await r.blob();file=new File([b],name,{type:'application/pdf'})}catch(e){}
 /* Im Claude-Artefakt: Datei über die App speichern bzw. teilen (iPhone: Teilen-Menü mit Drucken) */
 if(file&&!ON_HUB&&window.claude&&typeof claude.use==='function'){let dl=null;try{dl=await claude.use('downloads')}catch(e){}
  if(dl){try{await dl.save({filename:name,data:file});return}catch(e){if(e&&e.code==='declined')return;if(e&&e.code==='host_unavailable'){toast(L?'Saving files does not work in this app – open the game in the browser':'Speichern geht in dieser App nicht – Spiel im Browser öffnen',2600);return}}}}
 if(file&&mode==='print'&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:name});return}catch(e){if(e&&e.name==='AbortError')return}}
 if(file&&mode==='save'){try{const ou=URL.createObjectURL(file);const a=document.createElement('a');a.href=ou;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(ou),20000);toast(L?'PDF saved ✓ (Downloads)':'PDF gespeichert ✓ (Downloads)',1800);return}catch(e){}
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:name});return}catch(e){if(e&&e.name==='AbortError')return}}}
 const w=window.open(pdfViewer(url,mode==='print'),'_blank','noopener');if(!w)location.href=pdfViewer(url,mode==='print')}
function openSchreiber(){const D=typeof DOKO_VERSION!=='undefined';const u=HUB_URL+'skat/schreiber.html?g='+(D?'doko':'skat');if(ON_HUB){location.href=u;return}const w=window.open(u,'_blank','noopener');if(!w)location.href=u}
function openPrintSheets(back){const L=EN;const D=typeof DOKO_VERSION!=='undefined';const base=ON_HUB?HUB_URL+(D?'doko/':'skat/'):'',pre=D?'Doko-Liste':'Skatliste';const ps=paperSize();
 const DS=[['Klassisch',L?'Classic':'Klassisch',L?'Clean, rules on top':'Schlicht, Regeln oben'],['Strand',L?'Beach':'Strand',L?'Colourful, one colour per player':'Bunt, jeder Spieler eine Farbe'],['Turnier',L?'Tournament (landscape)':'Turnier (quer)',D?(L?'Fox, Karlchen, Doko & Bock columns':'Spalten für Fuchs, Karlchen, Doko & Bock'):(L?'Seeger-Fabian, ✓/✗ columns':'Seeger-Fabian, ✓/✗-Spalten')]];
 openOverlay(`<div class="panel"><h2>🖨️ ${L?'Score sheet to print':'Spielliste zum Ausdrucken'}</h2><p style="text-align:center;font-size:14px;opacity:.85" data-notr>${D?(L?'For your Doppelkopf nights with 4 players':'Für eure Doppelkopf-Abende zu viert'):(L?'For your Skat nights with up to 4 players':'Für eure Skatabende mit bis zu 4 Spielern')} · 2 ${L?'pages':'Seiten'}</p>
  <div class="row"><span style="align-self:center;font-size:14px" data-notr>${L?'Paper':'Papier'}:</span><button class="chip${ps==='letter'?' sel':''}" data-pp="letter" data-notr>🇺🇸 US Letter</button><button class="chip${ps==='a4'?' sel':''}" data-pp="a4" data-notr>🇪🇺 A4</button>${P.cfg.paper?'':`<span style="align-self:center;font-size:11px;opacity:.6" data-notr>(${L?'auto':'automatisch'})</span>`}</div>
  <div class="row" style="gap:14px;align-items:flex-start">${DS.map(([f,n,d])=>{const u=pdfUrl(base+pre+'-'+f+'.pdf');return`<div style="display:flex;flex-direction:column;align-items:center;width:150px"><img src="${base}${pre}-${f}.jpg" alt="" data-pv="${u}" style="cursor:pointer;width:${f==='Turnier'?150:116}px;border-radius:6px;box-shadow:0 3px 10px rgba(0,0,0,.25);background:#fff"><b style="margin-top:6px" data-notr>${n}</b><span style="font-size:12px;opacity:.75;text-align:center;min-height:30px" data-notr>${d}</span><div style="display:flex;gap:6px;margin-top:4px"><button class="chip" style="white-space:nowrap" data-pa="print" data-u="${u}" data-notr>🖨️ ${L?'Print':'Drucken'}</button><button class="chip" style="white-space:nowrap" data-pa="save" data-u="${u}" data-notr>⬇️ PDF</button></div></div>`}).join('')}</div>
  <p style="text-align:center;font-size:12px;opacity:.7;margin-top:8px" data-notr>${L?'On iPhone “Print” opens the share menu – choose “Print” or “Save to Files”.':'Auf dem iPhone öffnet „Drucken“ das Teilen-Menü – dort „Drucken“ oder „In Dateien sichern“ wählen.'}</p>
  <div class="row"><button class="pill sm tan" id="slBack" data-notr>${L?'Back':'Zurück'}</button></div></div>`);
 ov.querySelectorAll('[data-pp]').forEach(b=>b.onclick=()=>{P.cfg.paper=b.dataset.pp;save();openPrintSheets(back)});
 ov.querySelectorAll('[data-pa]').forEach(b=>b.onclick=()=>pdfAction(b.dataset.u,b.dataset.pa));
 ov.querySelectorAll('[data-pv]').forEach(b=>b.onclick=()=>{if(!ON_HUB){pdfAction(b.dataset.pv,'print');return}const w=window.open(pdfViewer(b.dataset.pv,false),'_blank','noopener');if(!w)location.href=pdfViewer(b.dataset.pv,false)});
 $('#slBack').onclick=()=>back?back():closeOverlay();dismissable()}
