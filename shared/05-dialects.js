function hdText(t){return String(t).replace(/[\u{1F000}-\u{1FFFF}☀-➿️]/gu,'').trim()}
function hdSay(seat,text){if(P.cfg.hdVoice===false)return false;const k=hdKey(seat);const pk=HDV.pk[k];if(!pk){hdLoad(k);return false}
 const t=hdText(text);const b64=pk[t]||pk[String(text).trim()];if(!b64){HDV.miss[t]=1;return false}
 const a=ac();if(!a)return false;const id=k+'|'+t;
 const go=raw=>{if(!raw)return;const now=a.currentTime;let at=Math.max(now+.02,HDV.next);if(at-now>2.5)return;
  const LK=look(seat);const th=curTheme();const vt=vtOf(seat);const V=VT[vt]||VT.normal;const fx=V.fx||(th==='space'&&vt==='normal'?'funk':'');
  const pp_=Math.max(.5,Math.min(1.8,V.p*Math.max(.86,Math.min(1.16,1+((LK.pitchF||1)-1)*.3))*(th==='west'&&vGender(seat)===1?.96:1)));const buf=vtBuf(a,raw,pp_/V.t,id+'|'+vt+'|'+pp_.toFixed(2));const rate=pp_*(HDV.rateFix||1);
  const src=a.createBufferSource();src.buffer=buf;src.playbackRate.value=rate;const dur=buf.duration/rate;
  const n=vtChain(a,src,fx,at,dur);
  const g=a.createGain();g.gain.value=(fx==='funk'?.55:(V.g||1.05))*vol('voice');n.connect(g);const vb=VBUS||MASTER;let out=vb;if(a.createStereoPanner){const pp=a.createStereoPanner();pp.pan.value=(SEATPAN[seat]||0)*.7;pp.connect(vb);out=pp}g.connect(out);
  if(fx==='echo'||th==='vegas'){const d=a.createDelay(1);d.delayTime.value=fx==='echo'?.3:.12;const fb=a.createGain();fb.gain.value=fx==='echo'?.4:.18;const lp=a.createBiquadFilter();lp.frequency.value=2400;g.connect(d);d.connect(lp).connect(fb).connect(d);fb.connect(out)}
  src.start(at);HDV.next=at+dur+.12;
  const el=$('#av'+seat);if(el){setTimeout(()=>{el.classList.add('talk');setTimeout(()=>el.classList.remove('talk'),dur*1000)},(at-now)*1000)}};
 if(HDV.buf[id]){go(HDV.buf[id]);return true}
 try{const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  const pr=new Promise((res,rej)=>{const r=a.decodeAudioData(u.buffer,res,rej);if(r&&r.then)r.then(res,rej)});
  pr.then(buf=>{HDV.buf[id]=buf;go(buf)}).catch(()=>{});return true}catch(e){return false}}
const BIDWORD={18:'achtzehn',20:'zwanzig',22:['zweiundzwanzig','zwo'],23:['dreiundzwanzig','null'],24:['vierundzwanzig','vier'],27:['siebenundzwanzig','sieben'],30:'dreißig',33:'dreiunddreißig',35:['fünfunddreißig','fünf'],36:['sechsunddreißig','sechs'],40:'vierzig',44:'vierundvierzig',45:'fünfundvierzig',46:'sechsundvierzig',48:'achtundvierzig',50:'fünfzig'};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const SAYS={yes:{1:['ja','hab ich','geht','jo','auch'],2:['ja','klar','hab ich','weiter','gerne']},no:{1:['weg','passe','ohne mich','bin raus'],2:['passe','nö','bin raus','weg']},
 west:{yes:{1:['yep','na klar, Partner'],2:['yep','jawoll']},no:{1:['ich steig aus','der Gaul ist müde'],2:['ich reit nach Hause']}},
 space:{yes:{1:['blörp ja','positiv'],2:['bestätigt','affirmativ']},no:{1:['blörp nein','negativ'],2:['abgebrochen','Mission abgebrochen']}},
 vegas:{yes:{1:['ich geh mit','ich erhöhe'],2:['ich bin dabei','na logo']},no:{1:['ich bin raus','die Bank gewinnt'],2:['ich steig aus','fold']}}};
function sayBid(seat,val){if(!seat)return;const dn=!EN&&Math.random()<.8?dnum(seat,val):null;if(dn){say(seat,dn);return}let w=EN?String(val):(BIDWORD[val]||String(val));if(Array.isArray(w))w=Math.random()<.55?w[1]:w[0];say(seat,w)}
function sayAnswer(seat,yes){if(!seat)return;if(EN){const w=pick(DIA.en[yes?'yes':'no']);bubble(seat,w.charAt(0).toUpperCase()+w.slice(1),1400);say(seat,w);return}if(hasClip(seat,yes?'yes':'no')){bubble(seat,yes?'Ja':'Passe',1400);playClip(seat,yes?'yes':'no');return}{const dw=Math.random()<.85?diaPick(yes?'yes':'no',seat):null;if(dw){bubble(seat,dw.charAt(0).toUpperCase()+dw.slice(1),1400);say(seat,dw);return}}const t=SAYS[curTheme()];const pool=SAYS[yes?'yes':'no'][seat].concat(t?t[yes?'yes':'no'][seat]:[]);const w=pick(pool);bubble(seat,w.charAt(0).toUpperCase()+w.slice(1),1400);say(seat,w)}
const QUIPS={beach:{1:{pass:['Ich pass.','Weg!','Nee, lass mal.'],big:['Ich bin noch dabei!','Na klar!','Immer weiter!'],winT:['Danke schön!','Den nehm ich mit!','Hehe, meiner!','Schön fett!','Wer schreibt, der bleibt!'],lostT:['Mist!','Na warte!','Hmpf.'],won:['Gelernt ist gelernt!','So spielt man Skat!','Ha! Wie früher!'],lost:['Das war Pech.','Die Karten waren gegen mich!','Ich brauch nen neuen Cocktail.'],beat:['Den hamm wir!','Zusammen sind wir stark!'],greet:['Moin! Achtzehn, zwanzig, zwo, null, vier!','Na, dann mischen wir mal!']},
 2:{pass:['Passe.','Ohne mich.','Nö.'],big:['Hihi, ja!','Logisch!','Klar doch!'],winT:['Juhu!','Meiner!','Danke für die Augen!'],lostT:['Menno!','Och nee!','Frechheit!'],won:['Gewonnen, juhu!','Ich liebe Skat!','Das war einfach!'],lost:['Uff, verloren.','Nächstes Mal!','Ich geh schwimmen.'],beat:['Gemeinsam stark!','Ätsch!'],greet:['Hallo ihr zwei! Sonne, Strand und Skat!']}},
 west:{1:{winT:['Yiihaa!','Der Sheriff kassiert!','Schneller als mein Schatten!','Hände hoch, das sind meine Augen!'],lostT:['Verdammte Klapperschlange!','Grrr, Banditen!','Bei meinen Sporen!'],won:['Und jetzt einen Whiskey!','Ich bin der schnellste Skatspieler im Westen!'],lost:['Mein Pferd hätte besser gespielt.','Ich reite in den Sonnenuntergang...'],beat:['Den haben wir eingefangen, Partner!'],big:['Ich lass mich nicht vertreiben!'],greet:['Howdy, Partner! Hier wird scharf gereizt.']},
  2:{winT:['Yiihaa!','Meiner, Cowboy!','Zack, ins Lasso!'],lostT:['So ein Schurke!','Na warte, Bandit!'],won:['Erwischt, gewonnen, Partner!'],lost:['Ich sattel mal mein Pony.'],beat:['Erwischt, du Bandit!'],big:['Ich reite weiter!'],greet:['Howdy! Wer gibt, muss Whiskey zahlen.']}},
 space:{1:{winT:['Blörp! Meiner!','Erdlinge, gebt mir eure Asse!','Gebeamt!'],lostT:['Zorg nicht erfreut!','Blörp... ärgerlich.'],won:['Mission erfüllt. Blörp!','Ich komme in Frieden und gehe mit Punkten.'],lost:['Mein Raumschiff hat bessere Karten.','Ich fliege zurück zum Mars.'],beat:['Alienpower!'],big:['Warpgeschwindigkeit!'],greet:['Grüße, Erdling. Bring mich zu deinem Skatblatt.']},
  2:{winT:['Stich erfasst.','Houston, ich hab den Stich!','Treffer.'],lostT:['Fehler. Fehler.','Schilde runter!'],won:['Berechnung korrekt. Gewonnen.'],lost:['Systemabsturz.','Neustart erforderlich.'],beat:['Ziel neutralisiert.'],big:['Schilde hoch!'],greet:['Countdown läuft. Drei, zwei, eins, Skat!']}},
 vegas:{1:{winT:['Jackpot, Baby!','Das Haus gewinnt!','Danke, danke, vielen Dank!'],lostT:['Da waren die Würfel gegen mich.','Ach du heiliger Einarmiger Bandit!'],won:['Viva Skat Vegas!','Ich bin der König von Vegas!'],lost:['Alles verspielt... wie immer.','Ich brauche einen Kredit.'],beat:['Die Bank ist gesprengt!'],big:['Alles auf Kreuz!'],greet:['Willkommen in Vegas, Baby! Heute spielen wir um die Ehre.']},
  2:{winT:['Bling bling!','Jackpot!','Glitzer!'],lostT:['Ach, Pech im Spiel...','Mein Lippenstift ist schuld.'],won:['Champagner für alle!','Showtime!'],lost:['Morgen sprengen wir die Bank.'],beat:['Rien ne va plus!'],big:['Ich setze alles!'],greet:['Showtime! Die Karten glitzern heute.']}}};
/* ---------- dialects ---------- */
const DIALECTS=[['mix','Bayrisch + Badisch'],['hoch','Hochdeutsch'],['badisch','Badisch'],['schwaebisch','Schwäbisch'],['koelsch','Kölsch'],['bayrisch','Bayrisch']];
const DIA={
 badisch:{yes:['jo','hajo','jo gell','sowieso'],no:['nä','i bass','des mach i ned','ohne mi'],
  winT:['Des isch meiner!','Hajo, so goht des!','Do guck her!','Gell, do schausch!'],lostT:['Jesses!','Ha noi!','So ä Mischt!','Oh je, oh je'],
  won:['Hajo, gwonne!','Des hab i guet gmacht, gell?','So spielt mr in Bade!'],lost:['Ach Gottele, verlore.','Do kasch nix mache.','Jetzt brauch i ä Viertele.'],
  beat:['Gell, den hän mir!','Mir zwei, mir kenne des!'],big:['I bin no debei!','Ha klar!'],greet:['Grüß Gott mitnand! Jetzt wird gspielt, gell!','Salli zämme! Mir fange a!'],
  kontra:['Kontra, gell!','Kontra! Des schaffsch nie!'],re:['Re! Des glaubsch!','Re, jetzt grad!']},
 schwaebisch:{yes:['jo','hano, jo','freilich','gwieß'],no:['noi','i bass','des lass i bleiba','ohne mi'],
  winT:['Hano! Des isch meiner!','Schaffe, schaffe, Stich nehme!','Gell, do guckscht!'],lostT:['Heilandsack!','So ebbes!','Jetzetle!','Ha noi!'],
  won:['Gwonne, ond koin Pfennig verschenkt!','Des hot sich glohnt!','Mir Schwoba könnet alles!'],lost:['Jetzt han i des Spiel verbockt.','Des koscht mi a Vermöga!','Mei Schpätzle send kalt worda.'],
  beat:['Mir zwoi send halt guat!','Gell, so goht des!'],big:['Do gang i no mit!','Hano, freilich!'],greet:['Griaß Gott! Mir spielet, aber net um Geld, gell?','Hallole mitnand!'],
  kontra:['Kontra! Des schaffscht du nie!','Kontra, gell!'],re:['Re! Do guckscht!','Re, jetzetle!']},
 koelsch:{yes:['jo','jo, klor','dat mäht nix','sicher dat'],no:['nä','ich bin drusse','loss mer dat','nä, nä'],
  winT:['Dä is minge!','Ach du jeck!','Jitz jeiht et loss!','Alaaf!'],lostT:['Och nä!','Wat e Schmölzje!','Dat is ävver nit nett!','Leck mich en de Täsch!'],
  won:['Et hätt noch immer jot jejange!','Alaaf! Jewonne!','Do laachste dich kapott!'],lost:['Et kütt wie et kütt.','Wat fott es, es fott.','Dat bruch ich jetz e Kölsch.'],
  beat:['Mer zwei sin de Beste!','Dat wor nix, Jung!'],big:['Ich ben dobei!','Jo, klor!'],greet:['Tach zesamme! Jitz weed jespillt!','Hallo Jecke! Mer fange aan!'],
  kontra:['Kontra, Jung!','Kontra! Dat jläuvs de doch selvs nit!'],re:['Re! Do staunste!','Re, Jeck!']},
 bayrisch:{yes:['jo mei','freilich','basst scho','ja, gwiss'],no:['naa','i bin raus','des konnst vergessn','ohne mi'],
  winT:['Der ghert mia!','Jo mei, so a Stich!','Zefix, is des schee!','Hob di!'],lostT:['Zefix!','Sakra!','Kruzitürken!','Herrschaftszeitn!'],
  won:['Gwunna! Des gibt a Mass!','Jo mei, wia im Bilderbuach!','Basst scho, gwunna!'],lost:['Verlorn. Jetzt brauch i a Weißbier.','Des war a Schmarrn.','Mei, so is des Lebn.'],
  beat:['Mia zwoa san unschlagbar!','Schee wars!'],big:['Do bin i no dabei!','Freilich!'],greet:['Servus beinand! Jetzt werd Skat gspuit!','Griaß di! Pack mas!'],
  kontra:['Kontra, Spezl!','Kontra! Des glaubst doch selba ned!'],re:['Re! Do schaugst!','Re, freilich!']}};
