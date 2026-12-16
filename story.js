// 港山夜行 · 台本與走位。每格對應原本的一個鏡頭。
// <location>:<left><right>~<reaction>  |  !<insert>  |  - in-engine / slate
// Locations s0..15 (sets), p0..7 (passes), i0..19 (inserts), f (archive).
// Actor IDs and poses are art-directed per line. A "~" cue changes the listener's pose at the end of the sentence.
const NightStory=(()=>{
 const people={
  X:['阿翔','xiang','#ff785c'],T:['阿婷','ting','#ffcf94'],D:['德叔','de','#f2b869'],W:['嘉雯','wen','#93dbed'],Z:['卓仔','zhuo','#f2ca68'],Q:['晴姐','qing','#a4d49e'],
  L:['阿洛','luo'],S:['森哥','sen'],M:['阿謙','qian'],J:['小喬','qiao'],H:['阿熙','xi'],K:['家琪','jia'],P:['培叔','pei']
 };
 const titles=[
 ['你仲有我電話？','落雨先知','嗰盞燈','你問過我未','副駕嗰條毛巾','聽埋嗰面','留盞燈'],
 ['逢星期三','山頂夜更','雨天照常','第一次上堂','先問過佢','開門嗰個','多打條得唔得','第一堂','兩個更份','後備名單'],
 ['畢業相','水壩嗰邊','失焦','唔好郁','九秒半','後排中間','等埋你','封面人物','同一個彎','飯鐘到']];
 const index=Object.fromEntries(titles.flatMap((a,j)=>a.map((name,k)=>[name,(j+1)*10+k])));
 const scenes={
 10:[
 's0 - !i0 !f23 - - !f12 X2D0~X6 !f13 X4D0 X0D1~X5 !f13 !f25 !p3 p3|s2:X12T12 X7T7 X14T12~X13 X7T12 X13T13 !f23',
 's2 !f16 X5T0~X0 X0T2 !i12 !i11 X4T6 X0T11~X6 X5T1'],
 11:[
 'p4 - X6W0 X0T11 X6T6 X5T1~X4 X4T6 !i0 -',
 's2 X2T11 X11T6 X0T1~X1 !f19 X5T2 X6T6~T4 X2T4 !f16'],
 12:[
 'p4 X2W2 X11W0 X4W0~X2 !i4 p4|s0:X12D2 X7D2 X14D0 !f25',
 'p6 !f12 X2D0 !f21 !f20 !f22 X10D0~X2 X4D2 X2D0 !f20'],
 13:[
 'p1 - X6T2 X2T3 X11T3~T4 X4T11 !i0 -',
 'p1 X0T3 X4T2 X2T11 X4T3~X2 X2T4 X4T4~T2 X4T2 !i2 X2T11~X5'],
 14:[
 'p1 !i14 X0T11 X1T2~T1 X4T6 X5T4 !f23 X2W2 -',
 's4 X2T3 X6T2 !i1 X4T5~X6 X6T6 X5T11~T1 !i4'],
 15:[
 'p2 !p2 X6D1 X1T0 X11D0 X0D1~X6 -',
 'p5 !i8 !f21 !i9 X10D1 X4D2 !i10 X2D0 X10D1~X5 !i3'],
 16:[
 'p2 !f9 !p2 X0T6 X6T6 X5T1 X0T11 X1T0 -',
 's3 X0T1 X1T6 X5T11 !s6 s1:X6D0 X0D2 X4D1~X1 !i7 s0:X4T6 !f13 X2T6~X5 X6D0 X5D0 !f31'],
 20:[
 's4 - !p3 - !f31 s4|p5:X7T6 X12T12 X7T14 X14T13~X13 !p5 p5:X6T6 X4T1~X5 X2W0 X6W2~X0 p4:X0Z1 X3Z0~Z2 -',
 'p4 !p4 X6Z1 X11Z0 X2Z2~X4 X0T11 X5T10'],
 21:[
 'p0 !p0 X6T11 X0L0 X3L1 - !f23 -',
 'p0 !p6 X0L1 X4T6 X2T10 X11T6 X0T1~X1'],
 22:[
 'p1 !p1 X11T4 X0T10 X6T6 !i2 X4Q2~X5 -',
 'p4 !s4 X0Q1 X6Q0 X2T11 !f16 X5T6'],
 23:[
 's7 !s7 X0T2 X1T6 X5T10 !i3 X6D1 X11D0 X0D0~X5 X0S0~S1 -',
 's7 !f9 X4D0 X6D0 X6D2 X2D1 !i5 X5T6'],
 24:[
 's6 !s6 X2T6 X11T6 X0T1 X1T11 X4M0~M1 !p3 -',
 's4 !s4 X4T6 X6T11 X2T6 X5T10'],
 25:[
 'p1 !p4 X6T4 X11T2 X2W0~X5 X5Z2 X6Z0 !f16 X0J0 -',
 'p1 !p1 X5J0 X6J0 X0J1 X5T0 !s6'],
 26:[
 'p2 !p2 X4D0 X6D0 X0T2 X5T6 X0Z0 X3Z1 !f13 - !f25 -',
 'p2 !i3 X5Z1 !s3 X6T8 X8T6'],
 27:['','s5 X2T10 X11T6 !f13 - !i5 X4D2 X6D0 X0D1 X5D0 X0T11 X4T6 X1T10~T1 !s5'],
 28:['','p2 X0Z2 X11Z0 X5T8 !i6 - !p5 s5:X8D0 X11D0 X4D1 !s5'],
 29:['','p2 X4Z2 X2Z0 X6Z1~X5 !f13 - !p6 s5:X6D0 X0D0 X4T1 X1T6 !i5'],
 30:[
 'p4 - !f23 - !s15 - !p4 X2T11 X5T6 X0T9 !f22 X9T2 X4D0 X6W0 X0W1 X6T11 X0T6 X3T1 X5H0 -',
 'p4 !s15 X0H1 X5T11 X6T6 X0T9 !s15 X9T6 X5T9'],
 31:[
 'p4 !p4 X2K0 X11K0 X4K1 !p6 X0T3 -',
 'p4 !p1 X5K1 !f22 X9T6 X6T9~X2 X2T2'],
 32:[
 's7 !s7 X0J0 X6J0 X5J1 X0T11 X1J1 -',
 's7 !s7 X0J1 !s12 X9J0 X2J1 X5T1'],
 33:[
 's1 !s1 X9P0 X2P0 !f22 X11P0 X4P1 X0T1 -',
 's7 !i3 X5P0 X11P0 X4P1 X2T11 X4P1~X1 X2T6 X5T0'],
 34:[
 's2 !s2 X0L0 X11L0 X0L1 X4T2 !s13 -',
 's2 !p3 X5L1 X6T6 !p3 X0T11 X3T6'],
 35:[
 'p4 !p4 X5Q0 X2Q0 X4Q1 X0T11 -',
 'p4 !s4 X6Q0 X11Q0 X2Q1 !s14 X6T6 X0T2 X5T1'],
 36:[
 's7 !s7 X6T11 X11T6 X0T1 X4D2 X0D0 X1D1 !s8 X5T1 - -',
 's3 !i3 X0T0 X6T6 X4D0 T6D0~D1'],
 37:['','s5 T6W0 T11W2 X5D1 X1D0 !s8 !s8 X3T0 !s10 - s3:X0D0 X1D0 X5D1 !s9'],
 38:['','s5 X6W0 !f22 X9T6 X0T9 !s8 !s8 X3T0 !s9 - s3:X2D0 X6D0 X5D0 !s10'],
 39:['','s3 X6D0 X0D1 X5T1 !s8 !s8 X3T0 !s10 - s1:X5D1 X6D0 X1D1 !s11']
 };
 const gallery=[['s0','p4','p6','i4','p1','i3','s3'],['s4','p0','p1','s7','s6','p4','p2'],['s15','p4','s12','s1','s13','s14','s7']];
 const art=k=>k?'./assets/'+({s:'set',p:'pass',i:'ins',f:'frame',g:'prologue34-'}[k[0]]||'')+k.slice(1)+'.webp':'';
 const endings=[[],['i5','i6','s5'],['s9','s10','s11']];
 function cover(season,number,ending=-1){
  return art(ending>=0?endings[season-1][ending]:gallery[season-1][number]||'s0')
 }
 const url=p=>p?'./assets/'+people[p[0]][1]+p.slice(1)+'.webp':'';
 const name=p=>people[p?.[0]]?.[0];
 // Switch to a close single on specific beats instead of resizing the two-shot mid-line.
 const singles=new Set(('10a8 10b6 11a4 11b6 12a2 12b7 13a3 13b3 13b6 14a3 14b3 15a4 15b7 16a4 16b10 16b12 20a11 21b5 22a2 23a7 23b4 24a1 24b4 25a3 26a4 27b9 28b8 29b10 30a8 30a11 30a13 30b4 31b4 32a4 33b6 34a4 35b7 36a4 36b3 37b11 38b11 39b10').split(' '));
 const isRadio=d=>!d.signal&&d.fx==='radio'&&!!d.who&&d.who!=='大會廣播';
 function plan(A,part,lines,choice={},outcome=0,won30=false){
  const key=A===NightPrologue.reel?9:index[A.title],raw=scenes[key]?.[part==='post'?1:0]?.split(' ')||[];
  let room=raw.shift()||'s0';
  return lines.map((d,j)=>{
   let step=key===9?d.cue:raw[j]||'-';
   // Story inserts are tied to a particular line, choice and race result.
   if(part==='post'&&key===11&&j===2&&outcome===0&&choice.bet!==1)step='!i13';
   if(part==='post'&&key===16&&j===2&&outcome!==1&&d.words?.duo30===2&&
      (outcome===0||won30))step='!i15';
   if(key===21&&part==='post'&&j===2)step='!i16';
   if(key===21&&part==='post'&&j===4)step='!i17';
   if(key===30&&part==='pre'&&j===9)step='!s15';
   if(key===30&&part==='post'&&j===5)step='!i19';
   if(key===34&&part==='pre'&&j===5)step='!i18';
   if(key>=37&&part==='post'&&j===4)step='!i18';
   if(step.includes(':'))[room,step]=step.split(':');
   const [place,alt]=room.split('|');
   if(step==='-'&&typeof d.image!=='number')return null;
   if(step[0]==='!'||step==='-'){
    let pic=step[0]==='!'?step.slice(1):d.image===24?'i0':d.image===28?'i3':'f'+d.image;
    if(pic==='f23'&&j>=A[part].length)pic=key%3===0?'p3':key%3===1?'f25':'f23';
    return {plate:art(pic),insert:true,key,still:pic}
   }
   const cue=key+(part==='post'?'b':'a')+j;
   if(choice.hello===1&&cue==='10a15')step='X14T14~X12';
   if(choice.hello===1&&cue==='16b10')step='X5T1';
   if(choice.bet===1&&cue==='11a4')step='X5T10';
   if(choice.bet===1&&cue==='11a5')step='X11T1';
   if(choice.rain===1&&cue==='13b5')step='X4T2';
   if(choice.meal===1&&cue==='16a6')step='X5T3';
   if(outcome===1&&cue==='16b0')step='X4T1';
   if(outcome===1&&cue==='16b1')step='X4T6';
   if(cue==='26b3'&&typeof d.words==='string'&&d.words.includes('卓仔攞咗'))step='X6T4';
   if(cue==='26b4'&&String(lines[3]?.words).includes('卓仔攞咗'))step='X11T2';
   if(cue==='33a1'&&String(d.words).includes('仲有冇'))step='X11P0';
   if(choice.reply===1&&cue==='30a16')step='X3T3';
   if(choice.face===1&&cue==='36a6')step='X1D0~D1';
   const [both,after]=step.split('~');
   let poses=both.match(/[A-Z]\d+/g);
   const [left,right]=poses;
   return {key,plate:art(place),place,other:art(alt),left,right,after,radio:isRadio(d),phone:!!alt,single:!!d.close||singles.has(cue)&&!!d.who&&!alt&&!isRadio(d)}
  });
 }

 const pending=new Map();
 function load(url,low=false){
  if(!url)return Promise.resolve();
  let entry=pending.get(url);
  if(entry){pending.delete(url);pending.set(url,entry);if(!low)entry.image.fetchPriority='high';return entry.ready}
  const image=new Image();image.decoding='async';image.fetchPriority=low?'low':'high';image.src=url;
  const ready=image.decode().catch(()=>{pending.delete(url)});
  pending.set(url,{image,ready});
  if(pending.size>20)pending.delete(pending.keys().next().value);
  return ready
 }
 const needs=shot=>!shot?[]:[shot.plate,shot.other,url(shot.left),url(shot.right),url(shot.after)].filter(Boolean);
 function warm(A){
  const shots=plan(A,'pre',A.pre);
  const j=shots.findIndex(x=>x?.left);
  if(j<0)return;
  [...new Set(shots.slice(0,j+1).flatMap(needs))].slice(0,7).forEach(s=>load(s,true))
 }
 const modeKey='np.reading.29';
 function mount(film,A,part,lines,watch,choices,outcome,audible=()=>false,won30=false,introRequired=false){
  NightScript.revise(lines);
  const prologue=A===NightPrologue.reel;
  if(prologue){
   film.classList.add('prologue34');
   film.querySelector('.reelNum').textContent='CH. 00　序章';
   const skip=film.querySelector('[data-film=skip]');
   if(introRequired)skip.remove();
   else skip.setAttribute('aria-label','結束重溫序章');
  }
  let script=plan(A,part,lines,choices,outcome,won30);
  const history=new Map(),q=film.querySelector('#subtitle');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let auto=!!watch,elapsed=0,interactive=false,dialogue=false,poseAt=0,j=-1;
  let transcript=false,wasPaused=false,printing=null,characters=[],written=0;
  if(!watch)try{auto=localStorage.getItem(modeKey)==='auto'}catch{}
  const btnAuto=film.querySelector('[data-film=auto]'), stock=film.querySelector('#stock');
  const panel=film.querySelector('#log29');
  // A local, explicitly enabled accessibility reader. Never send lines to
  // an online TTS provider and don't silently substitute another dialect.
  let speaking=null,voiceLimit=0,useVoice=false,paused30=false;
  const synth=window.speechSynthesis;
  try{useVoice=localStorage.getItem('np.localVoice.30')==='yes'}catch{}
  const voices=()=>{
   try{return synth?.getVoices().filter(v=>v.localService===true&&/^(yue(?:[-_]|$)|zh[-_](?:Hant[-_])?HK$)/i.test(v.lang))||[]}
   catch{return []}
  };
  const say=document.createElement('button');
  say.type='button';say.dataset.film='say30';say.hidden=true;
  panel.querySelector('header').insertBefore(say,panel.querySelector('button'));
  function refreshVoice(){
   say.hidden=!voices().length;
   say.textContent='粵語朗讀　'+(useVoice?'開':'關');
   say.setAttribute('aria-pressed',String(useVoice))
  }
  function stop30(){
   if(!speaking)return;
   speaking=null;
   try{synth.cancel()}catch{}
  }
  function readLine(test=false){
   stop30();
   if(!useVoice||!audible()||document.hidden||(!test&&paused30))return;
   const d=history.get(j),bank=voices();
   if(!bank.length||!window.SpeechSynthesisUtterance||(!d&&!test))return;
   const who=d?.speaker||'阿翔',sentence=d?.line||'粵語朗讀已開啟。';
   const second=['阿婷','嘉雯','家琪','晴姐','小喬'].includes(who);
   const kid=who.includes('細個'),old=who.includes('老竇')||who==='德叔'||who==='培叔';
   const u=new SpeechSynthesisUtterance(sentence);
   u.voice=bank[second&&bank.length>1?1:0];u.lang=u.voice.lang;
   u.rate=old?.88:kid?1.02:.97;u.pitch=old?.83:kid?1.23:second?1.08:.96;
   u.volume=.83;voiceLimit=elapsed+Math.min(11,1.6+.32*sentence.length);
   speaking=u;u.onend=u.onerror=()=>{if(speaking===u)speaking=null};
   try{synth.speak(u)}catch{speaking=null}
  }
  function pause30(value){
   paused30=value;stop30();
   if(!value&&dialogue)readLine()
  }
  if(synth)voices();

  function updateMode(){
   btnAuto.classList.toggle('running',auto);
   btnAuto.textContent=auto?'自動 ▸':'手動';
   btnAuto.setAttribute('aria-pressed',String(auto));
   film.classList.toggle('manual29',!auto)
  }
  film.classList.add('narrative29');updateMode();
  function portrait(p,isLeft,speaking,delay=false){
   const id=p[0];
   return '<img alt="'+name(p)+'" class="actor29 '+(isLeft?'left29':'right29')+(isLeft===(id!=='X')?' flip29':'')+(speaking?' active29':'')+(delay?' later29':'')+'" data-id="'+id+'" data-pose="'+p+'" src="'+url(p)+'" draggable="false">'
  }
  function plate(s,alternate=false){
   return '<div class="plate29'+(alternate?' secondary29':'')+'" style="background-image:url('+(alternate?s.other:s.plate)+')"></div>'
  }
  function layers(n,d){
   const s=script[n];
   if(!s)return '';
   if(s.insert){
    if(prologue)return '<div class="still29" data-shot="'+d.style+'">'+plate(s)+NightPrologue.dressing(d)+'</div>';
    if(d.s2Card?.includes('class="print27"'))return '<div class="still29 table29">'+plate({plate:art(s.key<37?'p7':'s15')})+'</div>';
    if(s.still==='s9'||s.still==='s10'||s.still==='s11')return '<div class="still29 full29">'+plate(s)+'<img src="'+s.plate+'" alt="德記畢業相"></div>';
    return '<div class="still29" data-shot="'+s.still+'">'+plate(s)+'</div>'
   }
   const a=d.options?'阿翔':d.who,swap=s.after;
   const actor=(p,left)=>portrait(p,left,a===name(p))+(swap&&swap[0]===p[0]?portrait(swap,left,a===name(p),true):'');
   if(s.single){
    const left=a===name(s.left),p=left?s.left:s.right;
    return '<div class="stage29 single29" data-place="'+s.place+'">'+plate(s)+'<div class="vignette29"></div>'+actor(p,left)+'</div>'
   }
   const b=s.other||s.radio;
   const right=b?{...s,other:s.other||art('p3')}:s;
   const composition=s.phone?' phone29':s.radio?' radio29':'';
   return '<div class="stage29'+composition+'" data-place="'+s.place+'">'+plate(s)+(b?plate(right,true):'')+
    '<div class="vignette29"></div>'+actor(s.left,true)+actor(s.right,false)+
    (b?'<span class="channel29"><i></i>'+(s.radio?'無線電　02':'通話中')+'</span>':'')+'</div>'
  }
  function prepare(n){
   const a=Promise.all(needs(script[n]).map(u=>load(u)));
   [...new Set(script.slice(n+1,n+3).flatMap(needs))].forEach(u=>load(u,true));
   return a
  }
  function paint(all=false){
   if(!printing)return;
   let count=all?characters.length:Math.min(characters.length,Math.floor(elapsed*25)+1);
   if(count>0&&count!==written){
    written=count;
    printing.textContent=characters.slice(0,count).join('');
    if(count===characters.length){printing=null;film.classList.add('said29')}
   }
  }
  function text(line,speaker,now=false){
   if(!line)return;
   const found=Object.values(people).find(p=>p[0]===speaker);
   q.style.setProperty('--who',found?.[2]||'#a4dbff');
   history.set(j,{speaker,line});
   q.setAttribute('aria-label',speaker+'　'+line);
   characters=Array.from(line);written=0;
   printing=q.querySelector('strong');
   poseAt=Math.min(1.3,.27+characters.length*.034);
   paint(now||reduced)
  }
  function begin(n,d,line,isChoice){
   line=NightScript.spoken(d,line);
   const s=script[n];elapsed=0;j=n;interactive=isChoice;printing=null;
   const inScene=!!s?.left,action=d.options||d.action;
   dialogue=!!(line||watch&&d.options);
   film.classList.toggle('cast29',inScene);
   film.classList.toggle('words29',dialogue);
   film.classList.toggle('said29',false);
   film.classList.toggle('choice29',!!(isChoice&&d.options));
   film.classList.toggle('wait29',dialogue&&!action);
   film.classList.toggle('tape29',!!d.signal);
   film.dataset.frame=n;
   film.dataset.scene=String(s?.key||'');
   if(prologue){
    film.classList.toggle('voice34',d.who==='阿翔・旁白');
    const next=film.querySelector('.filmFoot [data-film=next]');
    if(next){
     const last=n===lines.length-1;
     next.classList.toggle('end35',last);
     const label=last?(introRequired?'進入 01':'返回章節'):'下一鏡';
     next.setAttribute('aria-label',label);
     next.dataset.label=last?label:'';
    }
   }
   for(const k of history.keys())if(k>=j)history.delete(k);
   if(inScene){
    const notes=film.querySelector('#cineNote');
    if(s.phone||s.radio||d.call||d.split)notes.innerHTML='';
   }
   q.removeAttribute('aria-label');
   if(dialogue)text(line||q.querySelector('strong')?.textContent,d.options?'阿翔':d.who);
   if(dialogue||action||!auto)film.classList.remove('quiet');
   if(dialogue&&!isChoice)readLine()
  }
  function respond(line){
   interactive=false;
   if(!line)return;
   script=plan(A,part,lines,choices,outcome,won30);
   film.classList.remove('choice29');film.classList.add('words29');
   text(line,'阿翔',true);readLine()
  }
  function tick(dt){
   elapsed+=dt;
   paint();
   if(poseAt&&elapsed>=poseAt&&script[j]?.after){
    const after=script[j].after;
    const actor=stock.querySelector('.later29');
    if(actor&&actor.complete&&actor.naturalWidth){
     const current=stock.querySelector('[data-id="'+after[0]+'"]:not(.later29)');
     poseAt=0;
     if(current){current.style.visibility='hidden';actor.classList.remove('later29')}
    }
   }
  }
  function command(key,k,C){
   if(key==='say30'){
    useVoice=!useVoice;
    try{localStorage.setItem('np.localVoice.30',useVoice?'yes':'no')}catch{}
    refreshVoice();if(useVoice) readLine(true);else stop30();
    return true
   }
   if(key==='log'){
    if(!transcript)refreshVoice();
    if(!transcript){
     wasPaused=C;if(!C)k(true);
     panel.querySelector('.lines29').replaceChildren();
     for(const {speaker,line} of history.values()){
      const row=document.createElement('p'),b=document.createElement('b');
      b.textContent=speaker;row.append(b,document.createTextNode(line));
      panel.querySelector('.lines29').append(row)
     }
     if(!history.size)panel.querySelector('.lines29').textContent='本段對白會顯示喺呢度。';
     panel.hidden=false;transcript=true;
     const l=panel.querySelector('.lines29');l.scrollTop=l.scrollHeight
    }else{transcript=false;panel.hidden=true;if(!wasPaused)k(false)}
    return true
   }
   if(transcript)return true;
   if(key!=='auto')return false;
   auto=!auto;updateMode();
   if(!watch)try{localStorage.setItem(modeKey,auto?'auto':'manual')}catch{}
   if(C&&auto)k(false);
   return true
  }
  return {layers,prepare,begin,respond,tick,command,stop30,pause30,seed30(k,speaker,line){if(line)history.set(k,{speaker,line:NightScript.spoken(lines[k],line)})},open:()=>transcript,
   keep:()=>dialogue||interactive||!auto,hold:()=>dialogue&&!auto||!!speaking&&elapsed<voiceLimit,
   reveal:()=>{if(!printing)return false;paint(true);return true}}
 }
 return {plan,mount,warm,art,cover};
})();
