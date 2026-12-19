const TREBLE_PATH="M314 801Q300 854 291.0 906.0Q282 958 282 1012Q282 1059 288.5 1100.5Q295 1142 307 1177Q320 1217 341.0 1252.5Q362 1288 385.5 1311.0Q409 1334 427 1334Q451 1334 493 1249Q514 1206 524.0 1156.0Q534 1106 534 1049Q534 978 515.0 907.5Q496 837 459.5 775.0Q423 713 372 666L407 498Q422 500 432.0 501.0Q442 502 447 502Q508 502 556.0 467.5Q604 433 632.5 377.0Q661 321 661 254Q661 177 621.5 115.5Q582 54 503 25Q508 8 532 -117Q538 -147 541.0 -164.5Q544 -182 545.0 -195.0Q546 -208 546 -225Q546 -275 521.5 -314.5Q497 -354 455.5 -376.0Q414 -398 363 -398Q311 -398 271.0 -378.5Q231 -359 208.0 -324.5Q185 -290 185 -245Q185 -197 211.5 -165.0Q238 -133 287 -133Q329 -133 355.5 -163.5Q382 -194 382 -236Q382 -272 357.0 -299.0Q332 -326 292 -326H282Q308 -365 364 -365Q433 -365 472.0 -320.0Q511 -275 511 -205Q511 -188 507.0 -159.5Q503 -131 493 -91Q483 -51 477.5 -25.0Q472 1 470 12Q436 2 390 2Q304 2 222 52Q142 102 96.0 184.0Q50 266 50 361Q50 451 91 530Q132 609 192.5 675.0Q253 741 314 801ZM341 826Q364 838 390.0 870.5Q416 903 440.0 945.0Q464 987 479.0 1029.5Q494 1072 494 1106Q494 1142 483.0 1163.0Q472 1184 445 1184Q421 1184 398.5 1162.0Q376 1140 358.5 1103.5Q341 1067 331.0 1022.0Q321 977 321 930Q321 898 327.5 872.0Q334 846 341 826ZM398 379Q371 373 347.0 353.5Q323 334 308.5 306.5Q294 279 294 248Q294 223 307.0 196.5Q320 170 339 154Q352 142 365 136Q380 129 380 123Q380 120 370 117Q332 126 301.5 151.0Q271 176 253.5 211.5Q236 247 236 287Q236 330 253.5 370.0Q271 410 302.5 442.0Q334 474 374 490L345 641Q229 547 174.5 456.5Q120 366 120 277Q120 212 154.0 156.0Q188 100 247.0 65.5Q306 31 380 31Q400 31 420.5 35.0Q441 39 464 45ZM495 55Q593 97 593 227Q593 270 571.0 305.5Q549 341 512.0 362.0Q475 383 429 383Z";
const BASS_PATH="M50 123Q216 231 288 301Q336 348 373.0 408.5Q410 469 431.5 536.0Q453 603 453 669Q453 728 435.0 773.5Q417 819 383.0 845.0Q349 871 302 871Q284 871 264.5 867.0Q245 863 224 855Q181 839 158.0 813.5Q135 788 135 765Q135 756 143.0 752.0Q151 748 158 748Q168 748 183 752Q190 754 196.5 755.0Q203 756 210 756Q248 756 272.0 733.5Q296 711 296 674Q296 638 266.0 612.0Q236 586 195 586Q146 586 111.0 617.0Q76 648 76 697Q76 756 109.0 802.0Q142 848 198.5 874.0Q255 900 324 900Q400 900 460.0 867.0Q520 834 555.5 776.5Q591 719 591 646Q591 551 538 464Q511 419 476.5 379.0Q442 339 389.0 297.5Q336 256 256.0 208.0Q176 160 57 101ZM687 809Q710 809 726.0 793.0Q742 777 742 754Q742 731 726.0 715.5Q710 700 687 700Q664 700 648.0 715.5Q632 731 632 754Q632 777 648.0 793.0Q664 809 687 809ZM687 589Q710 589 726.0 573.0Q742 557 742 534Q742 511 726.0 495.5Q710 480 687 480Q664 480 648.0 495.5Q632 511 632 534Q632 557 648.0 573.0Q664 589 687 589Z";
const CADENCE={Cm:{I:[55,60,63],IV:[56,60,65],V7:[55,59,65],bass:[48,41,43]},Gm:{I:[55,58,62],IV:[55,60,63],V7:[54,60,62],bass:[43,48,50]},Eb:{I:[55,58,63],IV:[56,60,63],V7:[56,58,62],bass:[39,44,46]},A:{I:[57,61,64],IV:[57,62,66],V7:[56,62,64],bass:[45,38,40]},G:{I:[55,59,62],IV:[55,60,64],V7:[54,60,62],bass:[43,48,50]},C:{I:[55,60,64],IV:[57,60,65],V7:[55,59,65],bass:[48,41,43]},F:{I:[53,57,60],IV:[53,58,62],V7:[52,58,60],bass:[41,46,48]},Am:{I:[57,60,64],IV:[57,62,65],V7:[56,62,64],bass:[45,38,40]},Dm:{I:[53,57,62],IV:[55,58,62],V7:[55,57,61],bass:[38,43,45]},Em:{I:[55,59,64],IV:[57,60,64],V7:[57,59,63],bass:[40,45,47]}};
'use strict';
const $=id=>document.getElementById(id);
const LETTERS=['C','D','E','F','G','A','B'], NAT=[0,2,4,5,7,9,11], SOL=['ド','レ','ミ','ファ','ソ','ラ','シ'];
const PITCH=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const PCJP=['ド','ド♯','レ','ミ♭','ミ','ファ','ファ♯','ソ','ラ♭','ラ','シ♭','シ'];
const ROOTS={C:[0,0],D:[2,1],E:[4,2],F:[5,3],G:[7,4],A:[9,5],B:[11,6],Bb:[10,6],Eb:[3,2],Ab:[8,5],Db:[1,1],Fs:[6,3]};
const KEYS={C:['ハ長調',0],G:['ト長調',1],D:['ニ長調',2],A:['イ長調',3],F:['ヘ長調',-1],Bb:['変ロ長調',-2],Eb:['変ホ長調',-3],Am:['イ短調',0],Em:['ホ短調',1],Bm:['ロ短調',2],Dm:['ニ短調',-1],Gm:['ト短調',-2],Cm:['ハ短調',-3]};
const RANGES={free:Object.keys(KEYS),10:['C','G','F','Am'],9:['C','G','F','Am','Dm'],8:['C','G','F','Am','Em','Dm'],7:['G','D','F','Bb','Am','Em','Dm','Gm'],6:['G','D','A','F','Bb','Eb','Em','Bm','Gm','Cm']};
const INTERVALS={'':[0,4,7],m:[0,3,7],7:[0,4,7,10]};
const mod=(n,d=12)=>((n%d)+d)%d;
const rand=a=>a[Math.floor(Math.random()*a.length)];
const accidental=n=>n===1?'♯':n===-1?'♭':n===2?'𝄪':n===-2?'𝄫':'';
const getRoot=(name)=>{let [pc,l]=ROOTS[name];return {pc,l,acc:mod(pc-NAT[l]+6)-6}};
const textNote=p=>LETTERS[p.l]+accidental(p.acc);
const jpNote=p=>SOL[p.l]+accidental(p.acc);
function spelling(midi,l){return {midi,l,acc:mod(midi-NAT[l]+6)-6,oct:(midi-NAT[l]-(mod(midi-NAT[l]+6)-6))/12-1}}
function chordInfo(root,quality){return {root,quality,tones:INTERVALS[quality].map((v,i)=>({pc:mod(root.pc+v),l:mod(root.l+[0,2,4,6][i],7)})),name:textNote(root)+quality}}
function spellChord(info,midis){return midis.map(n=>spelling(n,info.tones.find(p=>p.pc===mod(n)).l))}
let instrument='electone',mode='learn',selected=new Set(),pedal=null,count=0,answered=false,revealed=false,question=null,progress=[],step=0,finishedSteps=new Set(),lastQuestion='';
function restore(){try{let v=JSON.parse(localStorage.getItem('code-v3-settings')||'{}');if(['electone','piano'].includes(v.instrument))instrument=v.instrument;if(['learn','quiz','ear','sequence'].includes(v.mode))mode=v.mode;if(['left','right'].includes(v.hand))$('hand').value=v.hand;if(['1','2','3','4','5'].includes(v.level))$('level').value=v.level;if(RANGES[v.scope])$('scope').value=v.scope;populateKeys(v.key);count=Number.isSafeInteger(v.count)&&v.count>=0?v.count:0}catch{populateKeys()}}
function save(){try{localStorage.setItem('code-v3-settings',JSON.stringify({instrument,mode,hand:$('hand').value,level:$('level').value,scope:$('scope').value,key:$('key').value,count}))}catch{}}
function populateKeys(preferred=$('key').value){$('key').replaceChildren(...RANGES[$('scope').value].map(k=>new Option(KEYS[k][0],k)));if(RANGES[$('scope').value].includes(preferred))$('key').value=preferred}
const range=()=>instrument==='piano'&&$('hand').value==='right'?[60,84]:[48,72];
const clef=()=>instrument==='piano'&&$('hand').value==='right'?'treble':'bass';
function midiVoicings(info,inv){let [lo,hi]=range(), offsets=INTERVALS[info.quality], ordered=offsets.slice(inv).concat(offsets.slice(0,inv).map(i=>i+12));let out=[];for(let n=lo-24;n<=hi;n++)if(mod(n)===info.root.pc){let ns=ordered.map(o=>n+o);if(ns[0]>=lo&&ns.at(-1)<=hi)out.push(ns)}return out}
function standardQuestion(){
 const level=+$('level').value, qs=level===1?['']:level===2?['m']:level===3?['7']:['','m','7'];
 const roots=level===1?['C','F','G','D','A','E','Bb','Eb']:level===2?['A','D','E','G','C','B','F']:Object.keys(ROOTS);
 let list=[];
 for(const name of roots)for(const quality of qs){
  let info=chordInfo(getRoot(name),quality), max=INTERVALS[quality].length-1;
  for(const inv of (level===4?Array.from({length:max},(_,i)=>i+1):level===5?[0,1,2,...(max===3?[3]:[])]:[0])){
   let vs=midiVoicings(info,inv);if(!vs.length)continue;
   let midis=vs.sort((a,b)=>Math.abs(a[0]+a.at(-1)-2*(range()[0]+12))-Math.abs(b[0]+b.at(-1)-2*(range()[0]+12)))[0];
   let notes=spellChord(info,midis), bass=instrument==='electone'?36+mod(midis[0]):null;
   list.push({info,notes,bass,bassNote:bass===null?null:spelling(bass,notes[0].l),name:info.name+(inv?'/'+textNote(notes[0]):''),hint:inv?'第'+inv+'転回形':'基本形',key:null,fixed:false});
  }
 }
 if(mode==='ear'&&level!==4){list=list.filter(q=>level===5||q.name===q.info.name)}
 return rand(list.filter(a=>a.name!==lastQuestion).length?list.filter(a=>a.name!==lastQuestion):list);
}
function progressionQuestions(){
 let k=$('key').value, minor=k.endsWith('m'), root=getRoot(k.replace(/m$/,'')), positions=CADENCE[k], previous=null;
 const degreeRoot=(d)=>({pc:mod(root.pc+d),l:mod(root.l+(d===5?3:d===7?4:0),7),acc:mod(root.pc+d-NAT[mod(root.l+(d===5?3:d===7?4:0),7)]+6)-6});
 let types=$('scope').value==='10'?['I','V7','I']:['I','IV','V7','I'];
 return types.map((type,i)=>{
  let d=type==='IV'?5:type==='V7'?7:0, info=chordInfo(degreeRoot(d),type==='V7'?'7':minor?'m':'');
  let notes,bass=null,bassNote=null;
  if(instrument==='electone'&&positions){notes=spellChord(info,positions[type]);bass=positions.bass[type==='IV'?1:type==='V7'?2:0]}
  else{
   let candidates=Array.from({length:INTERVALS[info.quality].length},(_,j)=>midiVoicings(info,j)).flat();
   // Electone uses the root, third and seventh of the dominant; other voices stay close.
   if(instrument==='electone'&&type==='V7')candidates=candidates.map(ns=>ns.filter(n=>mod(n-info.root.pc)!==7));
   const distance=ns=>previous?ns.reduce((s,n)=>s+Math.min(...previous.map(p=>Math.abs(p-n))),0)+Math.abs(ns[0]-previous[0]):Math.abs(ns[0]-(range()[0]+7))+ (mod(ns[0])===info.root.pc?0:4);
   let ns=candidates.sort((a,b)=>distance(a)-distance(b))[0];notes=spellChord(info,ns);
   if(instrument==='electone')bass=36+info.root.pc;
  }
  previous=notes.map(p=>p.midi);
  if(bass!==null)bassNote=spelling(bass,info.root.l);
  return {info,notes,bass,bassNote,name:info.name,hint:({I:'Ⅰ',IV:'Ⅳ',V7:'Ⅴ7'})[type]+' の和音',key:k,fixed:true};
 });
}
function makeKeyboard(el,min,max,callback,kind){
 let whites=[];for(let n=min;n<=max;n++)if(NAT.includes(mod(n)))whites.push(n);
 el.replaceChildren();
 for(let n=min;n<=max;n++){
  let pc=mod(n),isWhite=NAT.includes(pc),b=document.createElement('button');b.type='button';b.className=isWhite?'white':'black';b.dataset.midi=n; b.setAttribute('aria-label',PCJP[pc]+(Math.floor(n/12)-1));b.setAttribute('aria-pressed','false');
  b.textContent=isWhite?SOL[NAT.indexOf(pc)]:'';b.title=PITCH[pc]+(Math.floor(n/12)-1);if(!isWhite){let before=whites.filter(w=>w<n).length;b.style.width=(60/whites.length)+'%';b.style.left=((before-.30)/whites.length*100)+'%'}
  b.addEventListener('click',()=>callback(n));el.append(b);
 }
}
function setupKeyboards(){
 let [lo,hi]=range();
 makeKeyboard($('keys'),lo,hi,n=>{if(answered&&mode!=='learn')return; if(mode==='learn'){playNotes([n]);return}if(selected.has(n))selected.delete(n);else{selected.add(n);playNotes([n])}paint()},'hand');
 makeKeyboard($('pedals'),36,55,n=>{if(answered&&mode!=='learn')return;if(mode==='learn'){playNotes([n],n);return}if(pedal===n)pedal=null;else{pedal=n;playNotes([n],n)}paint()},'pedal');
}
function paint(){
 let showing=mode==='learn'||revealed;
 for(const b of $('keys').children){let on=selected.has(+b.dataset.midi);b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))}
 for(const b of $('pedals').children){let on=pedal===+b.dataset.midi;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))}
 $('handNotes').textContent=showing?question.notes.map(jpNote).join('・'):'';
 $('footNotes').textContent=showing&&question.bassNote?jpNote(question.bassNote):'';
}
function garden(){
 let f=$('flowers');f.replaceChildren();let label=document.createElement('span');label.textContent='お花畑 '+count+'輪';f.append(label);
 for(let i=0;i<Math.min(count,12);i++){let flower=document.createElement('span');flower.className='flower';flower.style.setProperty('--c',['#db779c','#e1ad42','#a58bcf','#79b8d0'][i%4]);flower.textContent='✿';f.append(flower)}
}
const dia=p=>(p.oct+1)*7+p.l;
function glyph(x,y,a){
 let p=a===1?'M-2.2 -7V7 M2.2 -8V6 M-4 -2L4 -4 M-4 3L4 1':a===-1?'M-2 -10V5 Q6 0 2 -3 Q0 -4 -2 -1':a===0?'M-2 -8V4L2 2V8 M-2 -2L2 -4V2':null;
 return p?'<path d="'+p+'" transform="translate('+x+' '+y+')" stroke="#594638" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>':'<text x="'+(x-6)+'" y="'+(y+4)+'" font-size="13">'+accidental(a)+'</text>';
}
function staff(notes,bottom,kind,label,k){
 let base=kind==='treble'?5*7+2:3*7+4, y=p=>bottom-(dia(p)-base)*5;
 let svg='<text x="6" y="'+(bottom-22)+'" font-size="11" fill="#876c60">'+label+'</text>';
 for(let i=0;i<5;i++){let yy=bottom-i*10;svg+='<path d="M38 '+yy+'H310" stroke="#867568" stroke-width=".9"/>'}
 if(kind==='treble')svg+='<path d="'+TREBLE_PATH+'" transform="translate(44 '+(bottom-10+220*10/220)+') scale(.045454545 -.045454545)" fill="#594638"/>';
 else svg+='<path d="'+BASS_PATH+'" transform="translate(44 '+(bottom-30+644*10/220)+') scale(.045454545 -.045454545)" fill="#594638"/>';
 const sigOrder=k>0?[3,0,4,1,5,2,6]:[6,2,5,1,4,0,3];
 const sigY=kind==='treble'?(k>0?[40,25,45,30,15,35,20]:[20,35,15,30,10,25,5]):(k>0?[30,15,35,20,5,25,10]:[10,25,5,20,0,15,30]);
 for(let j=0;j<Math.abs(k);j++)svg+=glyph(89+j*12,bottom-sigY[j],Math.sign(k));
 if(!notes.length)return svg;
 const nx=209, sorted=[...notes].sort((a,b)=>dia(a)-dia(b)), ys=sorted.map(y), top=Math.min(...ys), low=Math.max(...ys), down=(top+low)/2<bottom-20;
 let heads=[],shift=0;for(let i=0;i<sorted.length;i++){shift=i>0&&dia(sorted[i])-dia(sorted[i-1])===1?(shift?0:12):0;heads.push({p:sorted[i],x:nx+shift,y:ys[i]})}
 let columns=[];for(const h of heads){
  let a=sigOrder.slice(0,Math.abs(k)).includes(h.p.l)?Math.sign(k):0;
  if(h.p.acc!==a){let c=columns.findIndex(v=>v.every(yy=>Math.abs(yy-h.y)>=20));if(c<0){c=columns.length;columns.push([])}columns[c].push(h.y);svg+=glyph(nx-19-c*12,h.y,h.p.acc)}
  for(let ly=bottom-50;ly>=h.y;ly-=10)svg+='<path d="M'+(h.x-11)+' '+ly+'h22" stroke="#867568"/>';
  for(let ly=bottom+10;ly<=h.y;ly+=10)svg+='<path d="M'+(h.x-11)+' '+ly+'h22" stroke="#867568"/>';
  svg+='<ellipse cx="'+h.x+'" cy="'+h.y+'" rx="7" ry="4.5" transform="rotate(-14 '+h.x+' '+h.y+')" fill="#594638"/>';
 }
 let stemX=down?Math.min(...heads.map(h=>h.x))-6:Math.max(...heads.map(h=>h.x))+6;
 svg+='<path d="M'+stemX+' '+(down?top:low)+'V'+(down?low+26:top-26)+'" stroke="#594638" stroke-width="1.6"/>';
 return svg;
}
function renderScore(show){
 let dual=instrument==='electone',k=question.key?KEYS[question.key][1]:0;
 $('score').classList.toggle('dual',dual);
 $('score').setAttribute('viewBox',dual?'0 -14 320 225':'0 -14 320 151');
 $('score').innerHTML=staff(show?question.notes:[],85,clef(),dual?'左手':$('hand').value==='right'?'右手':'左手',k)+(dual?staff(show?[question.bassNote]:[],167,'bass','足',k):'');
 $('score-cover').hidden=show||mode==='learn';$('score').setAttribute('aria-label',show?'和音の楽譜':'答えはまだ表示されません');
}
function syncControls(){
 $('piano').setAttribute('aria-pressed',String(instrument==='piano'));$('electone').setAttribute('aria-pressed',String(instrument==='electone'));
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
 $('levelLabel').hidden=mode==='sequence';$('handLabel').hidden=instrument!=='piano';$('keyLabel').hidden=mode!=='sequence';$('scopeLabel').hidden=mode!=='sequence'||instrument!=='electone';
 $('handTitle').textContent=instrument==='electone'||$('hand').value==='left'?'左手':'右手';
 $('pedal-area').hidden=instrument!=='electone';$('keyboard-area').hidden=mode==='ear'&&!revealed;
 $('choices').hidden=mode!=='ear';$('check').hidden=mode==='learn'||mode==='ear';$('clear').hidden=mode==='learn'||mode==='ear';$('whole').hidden=mode!=='sequence';
 $('play').textContent=mode==='ear'?'♪ 問題を聴く':'♪ お手本';$('next').textContent=mode==='sequence'&&step===progress.length-1?'もう一度 →':'次へ →';
}
function seqView(){
 $('sequence').hidden=mode!=='sequence';$('sequence').replaceChildren();
 if(mode==='sequence'){progress.forEach((q,i)=>{let el=document.createElement('span');el.className='step'+(i===step?' active':'')+(finishedSteps.has(i)?' done':'');el.textContent=q.hint.split(' ')[0];$('sequence').append(el)})}
}
function resetQuestion(){
 answered=false;revealed=mode==='learn';selected=new Set(revealed?question.notes.map(p=>p.midi):[]);pedal=revealed?question.bass:null;
 syncControls();seqView();setupKeyboards();
 $('question').textContent=mode==='ear'?'？':question.name;$('hint').textContent=mode==='ear'?'音を聴いて選ぼう':question.hint;
 $('msg').textContent=mode==='learn'?'色のついた鍵盤を弾いてみよう':mode==='ear'?'「問題を聴く」からはじめよう':instrument==='electone'?'左手と足の音を選んでね':'鍵盤で和音を作ってね';
 renderScore(revealed);paint();if(mode==='ear')buildChoices();save();
}
function nextQuestion(restart=false){
 stopAudio();
 if(mode==='sequence'){if(restart||!progress.length||step===progress.length-1){progress=progressionQuestions();step=0;finishedSteps.clear()}else step++;question=progress[step]}
 else{question=standardQuestion();lastQuestion=question.name}
 resetQuestion();
}
function revealAnswer(){
 revealed=true;selected=new Set(question.notes.map(p=>p.midi));pedal=question.bass;
 $('question').textContent=question.name;$('hint').textContent=question.hint;
 syncControls();renderScore(true);paint();
}
function award(){if(answered)return;answered=true;count++;if(mode==='sequence')finishedSteps.add(step);garden();seqView();save()}
function check(){
 if(answered)return;
 let a=[...selected].sort((x,y)=>x-y), t=question.notes.map(p=>p.midi), exact=question.fixed;
 let handOk=a.length===t.length&&a.every((n,i)=>exact?n===t[i]:mod(n)===mod(t[i])&&(i===0||n-a[i-1]===t[i]-t[i-1]));
 let pedalOk=instrument!=='electone'||(pedal!==null&&(exact?pedal===question.bass:mod(pedal)===mod(question.bass)));
 if(handOk&&pedalOk){award();revealAnswer();$('msg').textContent=mode==='sequence'&&step===progress.length-1&&finishedSteps.size===progress.length?'カデンツ完成！ ✨':'正解！ お花が咲いたよ 🌸';playQuestion()}
 else $('msg').textContent=!handOk&&!pedalOk?'左手と足鍵盤を確認してね':!handOk?'和音の音と並び方を確認してね':'足鍵盤の音を確認してね';
}
function buildChoices(){
 const info=question.info,level=+$('level').value, pool=new Set([question.name]);
 // For inversion questions the slash bass is part of the choice; listen to the voicing.
 for(const p of info.tones){let name=info.name+(p.pc===info.root.pc?'':'/'+textNote(p.l===undefined?info.root:{l:p.l,acc:mod(p.pc-NAT[p.l]+6)-6}));if(level===4||question.name.includes('/'))pool.add(name)}
 for(const q of (level===5||level===4?['','m','7']:[]))if(q!==info.quality)pool.add(textNote(info.root)+q);
 for(const r of ['C','G','F','D','A','E','Bb','Eb'])pool.add(textNote(getRoot(r))+info.quality);
 let choices=[question.name,...[...pool].filter(x=>x!==question.name).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
 $('choices').replaceChildren(...choices.map(name=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>{if(answered)return;if(name===question.name){b.classList.add('correct');award();revealAnswer();$('msg').textContent='正解！ お花が咲いたよ 🌸';playQuestion()}else{b.classList.add('wrong');$('msg').textContent='もう一度聴いてみよう♪'}};return b}));
}
let ctx,voices=[],generation=0;
function stopAudio(){$('whole').dataset.playing='false';generation++;if(ctx){let now=ctx.currentTime;for(let g of voices){try{g.gain.cancelScheduledValues(now);g.gain.setTargetAtTime(0,now,.018)}catch{}}}voices=[];$('whole').textContent='♪ カデンツを通して聴く'}
function tone(notes,bass,start,len){
 let amp=.25/Math.sqrt(notes.length);
 for(let n of notes){let osc=ctx.createOscillator(),g=ctx.createGain(),frequency=440*2**((n-69)/12),bed=n===bass;
  osc.type=instrument==='piano'?'triangle':bed?'sine':'triangle';osc.frequency.value=frequency;let peak=amp*(bed?1.15:1);
  g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(peak,start+.024);g.gain.exponentialRampToValueAtTime(Math.max(.001,peak*.52),start+len*.75);g.gain.exponentialRampToValueAtTime(.0001,start+len+.12);osc.connect(g).connect(ctx.destination);osc.start(start);osc.stop(start+len+.14);voices.push(g);
 }
}
async function audioStart(){stopAudio();let gen=generation;try{ctx??=new(window.AudioContext||window.webkitAudioContext)();await ctx.resume();return gen===generation?gen:null}catch{$('msg').textContent='音が出ないときはもう一度押してね';return null}}
async function playNotes(ns,bass=null){let gen=await audioStart();if(gen!==null)tone(ns,bass,ctx.currentTime+.015,.65)}
function playQuestion(){playNotes([...question.notes.map(p=>p.midi),...(question.bass===null?[]:[question.bass])],question.bass)}
async function playWhole(){if($('whole').dataset.playing==='true'){$('whole').dataset.playing='false';stopAudio();return}let gen=await audioStart();if(gen===null)return;$('whole').dataset.playing='true';$('whole').textContent='■ 停止';let t=ctx.currentTime+.02;progress.forEach((q,i)=>tone([...q.notes.map(p=>p.midi),...(q.bass===null?[]:[q.bass])],q.bass,t+i*.8,i===progress.length-1?1.2:.68));setTimeout(()=>{if(generation===gen){$('whole').dataset.playing='false';$('whole').textContent='♪ カデンツを通して聴く'}},progress.length*800+550)}
function change(){stopAudio();$('whole').dataset.playing='false';nextQuestion(true)}
$('piano').onclick=()=>{if(instrument!=='piano'){instrument='piano';$('scope').value='free';populateKeys();change()}};
$('electone').onclick=()=>{if(instrument!=='electone'){instrument='electone';change()}};
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(mode!==b.dataset.mode){mode=b.dataset.mode;change()}});
$('level').onchange=$('hand').onchange=$('key').onchange=change;$('scope').onchange=()=>{populateKeys();change()};
$('play').onclick=playQuestion;$('whole').onclick=playWhole;$('check').onclick=check;
$('clear').onclick=()=>{if(!answered){selected.clear();pedal=null;paint();$('msg').textContent='もう一度選んでね'}};
$('next').onclick=()=>{if(mode==='learn')award();$('whole').dataset.playing='false';nextQuestion()};
restore();garden();nextQuestion(true);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
