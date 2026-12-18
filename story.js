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
 'p1 X0T3 X4T2 X2T11 X4T4~T3 X2T4 X4T4~T2 X4T2 !i2 X2T11~X5'],
 14:[
 'p1 !i14 X0T11 X1T2~T1 X4T6 X5T4 !f23 X2W2 -',
 's4 X2T3 X6T2 !i1 X4T5~X6 X6T6 X5T11~T1 !i4'],
 15:[
 'p2 !p2 X6D1 X1T0 X11D0 X0D1~X6 -',
 'p5 !i8 !f21 !i9 X10D1 X4D2 !i10 X2D0 X10D1~X5 !i3'],
 16:[
 'p2 !f9 !p2 X0T6 X6T6 X5T1 X0T11 X1T8 -',
 's3 X0T1 X1T6 X5T11 !s6 s1:X6D0 X0D2 X4D1~X1 !i7 s0:X4T6 !f13 X2T6~T5 X6D0 X5D0 !f31'],
 20:[
 's4 - !p3 - !f31 s4|p5:X7T12~T14 X12T12 X7T14 X14T13~X13 !p5 p5:X6T6~T2 X4T11~T6 X2W0 X6W0~X0 p4:X0Z1 X3Z0~Z2 -',
 'p4 !p4 X6Z1 X11Z0~Z2 X2Z2~X4 X0T11 X5T10'],
 21:[
 'p0 !p0 X6T11 X0L0 X3L0~L1 - !f23 -',
 'p0 !p6 X0L1 X4T6 X2T10 X11T6 X0T1~X1'],
 22:[
 'p1 !p1 X11T4~T2 X0T10 X6T2~T6 !i2 X4Q2~X5 -',
 'p4 !s4 X0Q1 X6Q2~Q1 X2T11 !f16 X5T6~T5'],
 23:[
 's7 !s7 X0T2 X1T6~T1 X5T10 !i3 X6D1~X4 X11D0 X0D0~X5 X0S0~S1 -',
 's7 !f9 X4D0 X6D0 X6D2~D0 X2D1 !i5 X5T6'],
 24:[
 's6 !s6 X2T6 X11T2~T6 X0T1 X1T11~T1 X4M0~M1 !p3 -',
 's4 !s4 X4T6~T2 X6T11 X2T6~T11 X5T10'],
 25:[
 'p1 !p4 X6T4 X11T2 X2W0~X5 X5Z2 X6Z2~Z1 !f16 X0J0 -',
 'p1 !p1 X5J0 X6J0~J1 X0J1 X5T0~X1 !s6'],
 26:[
 'p2 !p2 X4D0 X6D0~D1 X0T2 X5T6~T5 X0Z0 X3Z0~Z1 !f13 - !f25 -',
 'p2 !i3 X5Z1 !s3 X6T8 X8T2~T6'],
 27:['','s5 X2T10 X11T6~T1 !f13 - !i5 X4D2 X6D0 X0D1 X5D0~D1 X0T11 X4T6~T10 X1T10~T1 !s5'],
 28:['','p2 X0Z2 X11Z0~Z1 X5T8 !i6 - !p5 s5:X8D0 X11D0~D1 X4D1 !s5'],
 29:['','p2 X4Z2 X2Z0 X6Z1~X5 !f13 - !p6 s5:X6D0 X0D0 X4T1 X1T6~T1 !i5'],
 30:[
 'p4 - !f23 - !s15 - !p4 X2T11 X5T2~T6 X0T9 !f22 X9T9~T2 X4D0 X6W0 X0W1 X6T11 X0T6 X3T1 X5H0~H1 -',
 'p4 !s15 X0H1 X5T11 X6T6~T5 X0T9 !s15 X9T2~T9 X5T9'],
 31:[
 'p4 !p4 X2K0 X11K1~K0 X4K1 !p6 X0T3 -',
 'p4 !p1 X5K1 !f22 X9T9~T4 X6T9~X2 X2T2~T6'],
 32:[
 's7 !s7 X0J0 X6J0~J1 X5J1 X0T11 X1J1 -',
 's7 !s7 X0J1 !s12 X9J0 X2J1~X6 X5T1'],
 33:[
 's1 !s1 X9P0 X2P0~X6 !f22 X11P0~P1 X4P1 X0T1 -',
 's7 !i3 X5P0 X11P0 X4P1 X2T11 X4P1~X1 X2T6~T4 X5T6~X0'],
 34:[
 's2 !s2 X0L0 X11L0~L1 X0L1 X4T2 !s13 -',
 's2 !p3 X5L1 X6T6~T2 !p3 X0T11 X3T2~T6'],
 35:[
 'p4 !p4 X5Q0 X2Q0~Q1 X4Q1 X0T11 -',
 'p4 !s4 X6Q0 X11Q0 X2Q1~X5 !s14 X6T6 X0T2~T1 X5T1'],
 36:[
 's7 !s7 X6T11 X11T6~T5 X0T1 X4D2 X0D0 X1D1 !s8 X5T8 - -',
 's3 !i3 X0T0 X6D2~D0 X4D0 T6D0~D1'],
 37:['','s5 T2W0~T9 T11W0~W1 X5D1 X1D0~D1 !s8 !s8 X3T0 !s10 - s3:X0D0 X1D0~D1 X5D1 !s9'],
 38:['','s5 X6W0 !f22 X9T9~T5 X0T9 !s8 !s8 X3T0 !s9 - s3:X2D0 X6D0 X5D0~D1 !s10'],
 39:['','s3 X6D0~D1 X0D1 X5T1 !s8 !s8 X3T0 !s10 - s1:X5D1 X6D0~D1 X1D1 !s11']
 };
 const gallery=[['s0','p4','p6','i4','p1','i3','s3'],['s4','p0','p1','s7','s6','p4','p2'],['s15','p4','s12','s1','s13','s14','s7']];
 const art=k=>k?'./assets/'+({s:'set',p:'pass',i:'ins',f:'frame',g:'prologue34-'}[k[0]]||'')+k.slice(1)+'.webp':'';
 const endings=[[],['i5','i6','s5'],['s9','s10','s11']];
 function cover(season,number,ending=-1){
  return art(ending>=0?endings[season-1][ending]:gallery[season-1][number]||'s0')
 }
 const url=p=>p?'./assets/'+people[p[0]][1]+p.slice(1)+'.webp':'';
 const outfit=(s,p)=>typeof NightWardrobe607==='undefined'?'':NightWardrobe607.film(s.key,s.place,p);
 const worn=(s,p)=>{const key=outfit(s,p);return key?'./assets/'+key+'.webp':url(p)};
 const name=p=>people[p?.[0]]?.[0];
 // Switch to a close single on specific beats instead of resizing the two-shot mid-line.
 const singles=new Set(('10a8 10b6 11a4 11b6 12a2 12b7 13a3 13b3 13b6 14a3 14b3 15a4 15b7 16a4 16b10 16b12 20a11 21a1 22a2 23a3 23b4 24a1 24b4 25a1 26a3 27b9 28b8 29b10 30a8 30a11 30a13 30b4 31a5 32a4 33a6 34a4 35b7 36a4 36b3 37b11 38b11 39b10').split(' '));
 // On these beats the camera cuts to the listener once the line lands.
 const listenerCuts=new Set('22b5 23a7 24a4 26a4 26b4 27b10 30a10 31b3 33b6 34b5 35b6 36b4 37b0 38b2 39b9'.split(' '));
 // Matched angles, keyed by the same beats as saved frames. Keep the
 // eye-line while cutting between the two sides of a conversation.
 const reverses=new Set((
  '9a12 9a13 9a18 10b2 12b5 13b1 13b2 13b5 14a2 15a3 16a3 16b5 16b8 '+
  '20a10 21b3 22a3 23a6 24b2 25b2 26a2 27b7 28b7 29b9 '+
  '30a7 30b6 31a2 32b4 33b2 34a2 35b3 36a2 37b3 38b3 39b2'
 ).split(' '));
 // The words below are cues in the *spoken* Cantonese, after choices,
 // race memories and the dialogue revision have been applied. An older
 // line without the cue can still use the original timing.
 const beats62={
  '9a3':'書包','9a5':'車手位','9a13':'打和','9a16':'德叔|蝦餃','9a18':'邊個',
  '10a6':'阿爸','10a9':'大帽山','10a15':'遮光板|肯唔肯','10b6':'三年前|自拍|你請',
  '11a4':'節奏|交代','11b5':'個人組','12a2':'第二個人','12a6':'盒帶','12b5':'驚你返嚟',
  '13a3':'唔知點','13b3':'退埋賽','13b5':'自己做|擔心你',
  '14b3':'等咗三年','15a4':'另一面','15b4':'慢慢揸','15b6':'掛住你','15b7':'原來',
  '16b8':'唔慣|失蹤','16b10':'電話|三年','16b11':'盞燈',
  '20a7':'學整車','20b3':'街邊','23a5':'學生','25a5':'你肯等','26a6':'日出',
  '30a16':'唔使|贏呀','31b4':'德叔手字','33b5':'個仔笑','36a6':'好啦|執執個頭','36b4':'留咗'
 };
 function beatTime62(phrase,line,count){
  if(phrase)for(const word of phrase.split('|')){
   const at=line.indexOf(word);
   if(at>=0)return .10+Array.from(line.slice(0,at+word.length)).length/25
  }
  return Math.min(1.3,.27+count*.034)
 }
 // Some conversations start wide and end on the person who heard the line.
 // Others hold on a phone split or the speaker's close-up.
 const land62=new Set('9a3 9a16 10a6 10a9 11b5 15b4 15b6 16b11 20b3 23a5 25a5 26a6 31b4 33b5'.split(' '));
 const isRadio=d=>!d.signal&&d.fx==='radio'&&!!d.who&&d.who!=='大會廣播';
 function plan(A,part,lines,choice={},outcome=0,won30=false){
  const key=A===NightPrologue.reel?9:index[A.title],raw=scenes[key]?.[part==='post'?1:0]?.split(' ')||[];
  let room=raw.shift()||'s0';
  return lines.map((d,j)=>{
   if(d.shot43)return {plate:'./assets/'+d.shot43+'.webp',insert:true,key,still:d.shot43,
    other:d.promise44?'./assets/garage44.webp':undefined};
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
   // The tripod gets a knowing smile. Racing to the tea house gets a laugh.
   if(cue==='9a16'&&choice.promise34===0)step='X0T8~X5';
   if(cue==='9a16'&&choice.promise34===1)step='X5T1~X1';
   if(cue==='10a15'&&choice.hello===1)step='X14T14~X12';
   if(cue==='10a16'&&choice.hello===1)step='X12T14~T12';
   if(cue==='10b6'&&choice.promise34===0)step='X0T6~X5';
   if(cue==='10b6'&&choice.promise34===1)step='X0T1~X1';
   if(cue==='11a4'&&choice.bet===1)step='X5T10~X0';
   if(cue==='12a6')step='X7D0~X14';
   // On side B of the tape, take the reaction off the recorded voices
   // and give it to the two people listening at the table.
   if(cue==='15b4')step='X10D2~D0';
   if(cue==='15b6')step='X2D0~X4';
   if(cue==='16b8')step='X4T6~T2';
   if(cue==='16b11')step='X6D0~X4';
   if(key===16&&part==='post'&&lines[7]?.promise44){
    if(j===4)step='X6D0~X1';
    if(j===5)step='X1D0~D1';
    if(j===6)step='X5D1';
    if(j===8)step='X4T4~T2';
   }
   if(choice.hello===1&&cue==='16b10')step='X5T6~T1';
   if(choice.bet===1&&cue==='11a5')step='X11T1';
   if(choice.rain===1&&cue==='13b5')step='X4T2~T4';
   if(d.trust46&&cue==='16a2')step=d.trust46>=3&&choice.rain===1?'X4T4~T2':'X0T11~X6';
   if(d.trust46&&cue==='16a3')step=d.trust46>=3?'X6T2~T6':'X6T11~T6';
   if(d.trust46&&cue==='16a4')step='X5T6~T1';
   if(choice.meal===1&&cue==='16a6')step='X5T3~T6';
   if(outcome===1&&cue==='16b0')step='X4T1';
   if(outcome===1&&cue==='16b1')step='X4T6';
   if(cue==='26b3'&&typeof d.words==='string'&&d.words.includes('卓仔攞咗'))step='X6T4';
   if(cue==='26b4'&&String(lines[3]?.words).includes('卓仔攞咗'))step='X11T2~T6';
   if(cue==='33a1'&&String(d.words).includes('仲有冇'))step='X11P0';
   if(cue==='30a16')step=choice.reply===1?'X3T3~T8':'X3T6~T1';
   if(cue==='36a6')step=choice.face===1?'X1D0~D1':'X5D2~D1';
   if((cue==='37b6'||cue==='38b6'||cue==='39b5')&&d.who==='阿婷')step='X0T0~X1';
   if(d.pose59)step=d.pose59;
   const [both,after]=step.split('~');
   let poses=both.match(/[A-Z]\d+/g);
   const [left,right]=poses;
   const closing44=key===16&&part==='post'&&j>=4&&lines[7]?.promise44;
   const radio=isRadio(d),single=!!d.close||singles.has(cue)&&!!d.who&&!alt&&!radio;
   const reverse=!single&&!alt&&!radio&&!d.options&&reverses.has(cue)&&
    (d.who===name(left)?'left':d.who===name(right)?'right':null);
   const listen=single&&!!after&&name(after)!==d.who&&!d.options&&!d.action;
   const turn=land62.has(cue)&&!!after&&!single&&!radio&&!alt&&!d.options&&name(after)!==d.who;
   const tape=cue==='15b3'||cue==='15b4';
   return {key,reverse,beat:beats62[cue],listen,turn,tape,plate:closing44?'./assets/garage44.webp':art(place),place,other:art(alt),left,right,after,cut:listenerCuts.has(cue),radio,phone:!!alt,single}
  });
 }

 const pending=new Map();
 function load(url,low=false){
  if(!url)return Promise.resolve();
  let entry=pending.get(url);
  if(entry){pending.delete(url);pending.set(url,entry);if(!low)entry.image.fetchPriority='high';return entry.ready}
  const image=new Image();image.decoding='async';image.fetchPriority=low?'low':'high';image.src=url;
  const ready=image.decode().catch(()=>{
   // Preloads and a visible shot can share a failed request. Only evict
   // this image, so a late rejection cannot invalidate a newer retry.
   if(pending.get(url)?.image===image)pending.delete(url);
   return false
  });
  pending.set(url,{image,ready});
  if(pending.size>20)pending.delete(pending.keys().next().value);
  return ready
 }
 const needs=shot=>!shot?[]:[shot.plate,shot.other,worn(shot,shot.left),worn(shot,shot.right),worn(shot,shot.after)].filter(Boolean);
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
  function portrait(s,p,isLeft,speaking,delay=false){
   const id=p[0];
   return '<img alt="'+name(p)+'" class="actor29 '+(isLeft?'left29':'right29')+(isLeft===(id!=='X')?' flip29':'')+(speaking?' active29':'')+(delay?' later29':'')+(outfit(s,p)?' day607':'')+'" data-id="'+id+'" data-pose="'+p+'" src="'+worn(s,p)+'" draggable="false">'
  }
  function plate(s,alternate=false){
   return '<div class="plate29'+(alternate?' secondary29':'')+'" style="background-image:url('+(alternate?s.other:s.plate)+')"></div>'
  }
  // Opt in for this reel only. As soon as a shot loads it plays normally,
  // including when we return to a previously unavailable frame.
  let allowText=false,textFrame=-1;
  function visibleArt(n){
   const s=script[n],d=lines[n];
   if(!s)return [];
   if(s.single){
    const who=d.options?'阿翔':d.who;
    const actor=who===name(s.left)?s.left:s.right;
    return [s.plate,worn(s,actor),s.after?.[0]===actor[0]&&worn(s,s.after)].filter(Boolean)
   }
   if(s.insert&&d.s2Card?.includes('class="print27"'))return [art(s.key<37?'p7':'s15')];
   const assets=needs(s);
   if(s.radio&&!s.other)assets.push(art('p3'));
   return assets
  }
  function layers(n,d){
   const s=script[n];
   if(!s)return '';
   if(n===textFrame){
    const note=d.promise44?(d.action==='snapshot44'?'三年前的約定　／　全家福':'三年前的約定　／　第一籠蝦餃'):
     ['s9','s10','s11'].includes(s.still)?'德記畢業相':'文字播放';
    const background=!s.insert&&pending.get(s.plate)?.image.naturalWidth?plate(s):'';
    return '<div class="still29 readOnly60">'+background+'<span>'+note+'</span></div>'
   }
   if(s.insert){
    if(d.promise44){
     const photo=d.action==='snapshot44';
     const label=photo?'德叔終於同阿翔、阿婷一齊入鏡，阿翔手上拎住爸爸張相。':'阿婷揭開竹籠，今次第一隻蝦餃留畀德叔。';
     return '<div class="still29 memory44" data-shot="'+s.still+'">'+
      '<div class="before44">'+plate({plate:s.other})+
      '<div class="finder44"><small>三年前的約定</small><b>'+(photo?'今次，影齊人。':'德叔，你食先。')+'</b></div></div>'+
      '<div class="print44" role="img" aria-label="'+label+'">'+plate(s)+'<img src="'+s.plate+'" alt=""></div></div>'
    }
    if(prologue)return '<div class="still29" data-shot="'+d.style+'">'+plate(s)+NightPrologue.dressing(d)+'</div>';
    if(d.s2Card?.includes('class="print27"'))return '<div class="still29 table29">'+plate({plate:art(s.key<37?'p7':'s15')})+'</div>';
    if(s.still==='s9'||s.still==='s10'||s.still==='s11')return '<div class="still29 full29">'+plate(s)+'<img src="'+s.plate+'" alt="德記畢業相"></div>';
    return '<div class="still29" data-shot="'+s.still+'">'+plate(s)+'</div>'
   }
   const a=d.options?'阿翔':d.who,swap=s.after;
   const actor=(p,left)=>portrait(s,p,left,a===name(p))+(swap&&swap[0]===p[0]?portrait(s,swap,left,a===name(p),true):'');
   if(s.single){
    const left=a===name(s.left),p=left?s.left:s.right;
    // A single only mounts the speaker. The reverse close-up is optional
    // art, so a missing cutout never blocks the usable shot or its text.
    const reply=s.listen?portrait(s,swap,!left,false,true):'';
    return '<div class="stage29 single29" data-place="'+s.place+'">'+plate(s)+'<div class="vignette29"></div>'+actor(p,left)+reply+'</div>'
   }
   const b=s.other||s.radio;
   const right=b?{...s,other:s.other||art('p3')}:s;
   const composition=s.phone?' phone29':s.radio?' radio29':'';
   // The cassette is audible off screen. Keep the listener in focus.
   const axis=s.tape?' data-focus="left" data-tape62=""':s.reverse?' data-focus="'+s.reverse+'"':'';
   return '<div class="stage29'+composition+'" data-place="'+s.place+'"'+axis+'>'+plate(s)+(b?plate(right,true):'')+
    '<div class="vignette29"></div>'+actor(s.left,true)+actor(s.right,false)+
    (b?'<span class="channel29"><i></i>'+(s.radio?'無線電　02':'通話中')+'</span>':'')+'</div>'
  }
  async function prepare(n){
   textFrame=-1;
   const assets=visibleArt(n),fetchShot=()=>Promise.all(assets.map(u=>load(u)));
   const ready=fetchShot();
   [...new Set(script.slice(n+1,n+3).flatMap(needs))].forEach(u=>load(u,true));
   // Wait for the actual shot. Cached art works even when offline, and
   // a failed speculative preload must never block the current frame.
   if(!(await ready).includes(false)||!film.isConnected)return;
   if(allowText){textFrame=n;return}
   const gate=document.createElement('section');
   gate.className='missing56';
   gate.setAttribute('role','alertdialog');
   gate.setAttribute('aria-modal','true');
   gate.setAttribute('aria-labelledby','missingTitle56');
   gate.innerHTML='<small></small><strong id="missingTitle56">'+(prologue?'序章影像':'畫面')+'未能載入</strong>'+
    '<p role="status"></p><div><button type="button" data-film="back">返回章節</button>'+
    (prologue?'':'<button type="button" class="text60">以文字繼續</button>')+
    '<button type="button" class="retry56">重新載入</button></div>';
   gate.querySelector('small').textContent=prologue?'CH. 00　／　兩格空白':A.title;
   const status=gate.querySelector('p'),retry=gate.querySelector('.retry56'),read=!prologue&&gate.querySelector('.text60');
   const controls=film.querySelectorAll('#handles,#transport,#log29');
   controls.forEach(node=>node.inert=true);
   film.append(gate);
   do{
    status.textContent='第 '+(n+1)+' 鏡　／　網絡恢復後可重新載入。';
    retry.disabled=false;
    if(read)read.disabled=false;
    retry.focus({preventScroll:true});
    const textOnly=await new Promise(resolve=>{
     // A click bubbling to the film after this promise settles would also
     // advance the shot, losing the first restored line in manual mode.
     const choose=value=>event=>{event?.stopPropagation();resolve(value)};
     retry.onclick=choose(false);
     if(read)read.onclick=choose(true)
    });
    if(textOnly){allowText=true;textFrame=n;break}
    if(read)read.disabled=true;
    retry.disabled=true;
    status.textContent='正在重新載入…';
   }while((await fetchShot()).includes(false)&&film.isConnected);
   gate.remove();
   controls.forEach(node=>node.inert=false)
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
   poseAt=beatTime62(script[j]?.beat,line,characters.length);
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
   if(poseAt&&elapsed>=poseAt&&script[j]?.after)react()
  }
  function react(){
   if(poseAt&&script[j]?.after){
    const after=script[j].after;
    const actor=stock.querySelector('.later29');
    if(actor&&actor.complete&&actor.naturalWidth){
     const shot=script[j];
     poseAt=0;
     if(shot.listen){
      actor.classList.add('listening38');
      actor.parentElement.classList.add('reaction38','reply62');
      actor.classList.remove('later29');
      return
     }
     const current=stock.querySelector('[data-id="'+after[0]+'"]:not(.later29)');
     if(current){
      current.style.visibility='hidden';
      actor.classList.remove('later29');
      if(!actor.classList.contains('active29')){
       // Keep a reaction readable even when the player reveals a whole
       // sentence with a tap. Only change focus after the new pose loaded.
       if(shot.reverse||shot.turn)actor.parentElement.dataset.focus=actor.classList.contains('left29')?'left':'right';
       else if(shot.key<20&&!shot.phone&&!(shot.key===16&&part==='post'))return;
       if(shot.phone)actor.parentElement.classList.add('answer62');
       actor.classList.add('listening38');
       if(shot.cut&&!shot.radio&&!shot.phone&&!shot.single&&!reduced){
        actor.parentElement.classList.add('single29','reaction38')
       }
      }
     }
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
   reveal:()=>{if(!printing)return false;paint(true);react();return true}}
 }
 // Apply callbacks to the freshly built season, before NightScript revises
 // and the player seeds its transcript. Never infer a past car from today's garage.
 function photo38(round,pre,post,run,car,choices){
  if(round===3){
   const t24=(run?run.car38:car)===0;
   pre[5].words=t24?'呢架 T24 把聲，我隔條街都認得。陪我跑一轉，落車先同你講。':
     '想聽落去？你阿爸以前最鍾意邊揸車邊傾偈。陪我跑一轉先。';
   if(run){
    post[1].words=t24?
      (run.win?'輸得抵。頭先架 T24 過我嗰陣，我以為係你阿爸。':
       '今次我快咗啲。聽到架 T24 喺後面，又諗起你阿爸。'):
      (run.win?'輸畀你喇。你一除頭盔就追住我問，同你阿爸一個樣。':
       '今次我贏喇。抖啖氣先，答應咗你嘅嘢，我記得。')
   }
  }
  if(round===6){
   if(choices?.reply===1)pre[1].words='你第一晚問我會唔會同你跑。嗱，我嚟喇。贏嗰個撳自拍掣。';
   if(choices?.reply===0)pre[1].words='第一晚你話點都要影到德叔。今日贏嗰個負責撳掣，得唔得？';
   if(choices?.face===0)post[4].words='後排中間。德叔，今次到我哋扮馬騮氹你笑。';
   if(choices?.face===1)post[4].words='後排中間。梳都帶埋畀你喇，仲有咩藉口呀？'
  }
 }
 function cup38(round,pre,post,first,final){
  if(round!==6||!first)return;
  pre[5].words=first.win?'翔哥，第一晚輸畀你，我話仲有四場。咁快就到最後一場喇。':
   '翔哥，第一晚我贏咗你，返去同兩個徒弟講到天光。今日佢哋嚟咗。';
  if(final)post[1].words=first.win?
   (final.win?'頭尾兩場都輸畀你。啱啱有個細路問我，可唔可以跟你學。':
     '第一晚係你等我，今日輪到我等你。快啲，個太陽出嚟喇。'):
   (final.win?'第一晚我贏，今次你贏。下個星期三，教埋我班細路點入嗰隻彎吖。':
     '我兩個徒弟見我贏咗，第一句竟然係問你幾時嚟教佢哋。')
 }
 // A run keeps one observed event. Rebuild its dialogue on a fresh copy so
 // the original choices, replay, log, voice reader and checkpoint IDs agree.
 function after59(ch,run){
  const scene=index[ch.title],m=run?.move59,win=run?.win??run?.won;
  if(typeof win!=='boolean'||!['left','right','hit','swap','pass','lost','draft','clean','close','together','led','followed'].includes(m))return ch;
  const post=ch.post.slice();
  const put=(n,words,pose59)=>{
   post[n]={...post[n],words,pose59}
  };
  const fake=m==='left'||m==='right',feint=m==='left'?'左':'右',side=m==='left'?'右':'左';
  const passed=m==='pass',lost=m==='lost',hit=m==='hit',swap=m==='swap',close=m==='close',draft=m==='draft';
  switch(scene){
   case 11:{
    const lines=fake?['我一守'+feint+'邊，你就喺'+side+'邊過咗去。邊個教你㗎？','你囉。以前你成日咁呃我。']:
     hit?['啱啱撞嗰下，我嗌咗你一聲。','我冇開對講機喎。','我知呀。嗌完先記得。']:
     swap?['一陣你喺前，一陣我喺前。你數唔數到換咗幾次位？','邊得閒數呀，我掛住笑。']:
     passed?['頭先畀你過咗，我先睇到你車尾。','做咩？又有燈燒咗呀？','冇。兩盞都着。今次睇得好清楚。']:
     lost?['我過你嗰陣，你喺車入面講咗句咩呀？','「又嚟。」你以前一過我，就會喺對講機度笑。']:
     draft?['頭先望倒後鏡，見到你對頭燈，我差啲講咗句嘢。','「跟住我，唔好跟甩。」係咪？','……你仲記得嘅。']:
     close?['啱啱邊個先過線呀？','唔知。我淨係顧住望你。']:
     win?['三年冇同我跑。一落車，第一句唔係問時間嘅？','我想問你，仲跑唔跑多轉。']:
     ['你一落車就望住地下。搵嘢呀？','諗緊點開口，叫你陪我再跑一轉。'];
    put(0,lines[0],hit?'X4T4~X2':win?'X6T11~X5':'X2T2~X6');
    put(1,lines[1],hit?'X2T2~T4':'X5T6~T1');
    if(lines[2])put(2,lines[2],'X6T6~X5');
    break
   }
   case 13:
    if(hit)put(0,'撞嗰下有冇事？……張表擺低先。你仲係驚好似三年前咁？','X4T4~X2');
    else if(fake||swap||close||passed||lost)put(0,'頭先爭個位，我哋兩個都唔肯讓。點解一講到張報名表，你就唔出聲？','X2T3~X4');
    else if(draft)put(0,'頭先你肯跟住我跑。咁聽朝呢？張表我帶咗嚟。','X2T2~X4');
    break;
   case 14:
    put(0,hit?'頭先撞嗰下有冇事？……仲掛住等我答你呀？':
     fake?'頭先你扮攻'+feint+'邊。我想知，起步前問我嗰句，係咪又呃我㗎？':
     swap?'頭先我哋爭嚟爭去，我仲以為你嬲咗我唔即刻答你。':
     draft?'睇住你對頭燈跟喺後面，我一路諗，應該點答你。':
     close?'差咁少咋。你落咗車都唔睇時間，望住我做咩？':
     passed?'畀你過咗嗰陣，我諗緊你起步前問我嗰句。':
     lost?'我過你嗰陣，差啲喺對講機度答咗你。':
     win?'你一過線就走嚟搵我。咁心急想知答案呀？':
     '我喺終點等你嗰陣，諗好點答你喇。你仲想唔想聽？',
     hit?'X4T4~X6':fake?'X2T3~X4':'X6T2~X5');
    put(1,hit?'我冇事。阿婷，聽朝同我一隊，好唔好？':
     fake?'嗰句真㗎。聽朝我想同你一隊。':
     !win&&m==='clean'?'想。聽朝同我一隊，好唔好？':'阿婷，聽朝同我一隊，好唔好？','X0T6~T5');
    break;
   case 16:{
    const cue={led:'跟住你對尾燈，真係好似返咗去以前咁。',followed:'頭先一望倒後鏡，你仲跟住我。',together:'你帶我一段，我又帶返你一段。'}[m];
    if(cue)post[0]={...post[0],pair59:cue,pose59:win?'X0T6~X5':'X4T5~X6'};
    break
   }
   case 20:
    put(1,fake?'畀你呃咗去守'+feint+'邊。我兩個徒弟睇到實笑死我。':
     hit?'架車撞成點呀？我兩個徒弟想過嚟幫手睇吓。':
     swap||close?'頭先我兩個徒弟嗌到拆天，話仲緊張過自己落場。':
     passed?'你過我嗰下，我兩個徒弟喺終點睇到，問我幾時教。':
     lost?'頭先過到你，我仲開心過攞第一分。兩個徒弟都睇住㗎！':
     win?'第一分畀你攞咗。我兩個徒弟問，下星期仲有冇得追。':
     '第一分我攞喇。兩個徒弟喺終點舉住張紙，寫住「星期三」。');
    break;
   case 21:
    if(hit||swap||passed)put(1,(hit?'撞嗰下有冇整親？':swap?'我哋爭咁耐，差啲唔記得畀你。':'你過我嗰下夠爽快。')+'嗱，箱工具交畀你。');
    break;
   case 22:
    if(fake||hit||close||swap)put(1,hit?'我個女見你撞咗，問係咪落雨跣呔。你可唔可以教吓佢點睇？':fake?'我個女話，媽咪你守錯邊喇。佢想當面問你點做到。':'我個女連把遮都掉低埋，走去睇我哋邊個先到。佢話有嘢問你。');
    break;
   case 23:
    put(1,hit?'頭先我撞咗。個學生問我錯喺邊，我答咗句「小心啲」。講完自己都覺得廢。':
     fake||passed?'我過到森哥，但你叫我教個新手點揀嗰個位，我真係唔識講。':
     lost?'森哥過我嗰陣，我淨係識得追。教人唔可以咁樣教。':
     '有個學生問我幾時煞車，我答佢「到時你就知」。佢望住我，唔敢再問。');
    break;
   case 24:
    put(1,hit?'撞嗰下，我仲望緊塊鏡，想睇阿謙喺邊。':
     fake?'我扮攻'+feint+'邊，阿謙真係跟住郁。我自己都差啲轉唔切。':
     swap?'我同阿謙換咗幾次位。淨係顧住鬥，差啲唔記得自己想點入彎。':
     passed?'我過咗阿謙之後，仲望咗幾次鏡。點解我咁驚佢追返上嚟？':
     lost?'阿謙一過我，我即刻想追返轉頭。嗰下先至最亂。':
     '頭先我掛住諗阿謙會點跑，反而唔記得自己練咗啲乜。');
    break;
   case 25:
    if(swap||close||fake||hit)put(1,hit?'頭先你撞咗都跑埋落嚟。下次我收工再陪你練，好唔好？':'跑到咁緊張，我連聽朝要返早更都唔記得咗。多謝你等我收工。');
    break;
   case 30:
    put(1,(hit?'你撞嗰下，德叔即刻放低部相機。':fake?'你引我去'+feint+'邊嗰下，德叔影低咗呀！':
     close||swap?'頭先爭得咁緊，睇德叔張相先知邊個贏。':
     passed?'你過我嗰下，德叔話影到我擰晒頭。':
     win?'算你快。德叔淨係顧住影你，我行埋去佢都唔知。':'我第一次贏你呀！德叔有冇影到呀？'));
    break;
   case 31:
    put(1,(hit?'車有冇事？慢慢嚟。':fake||passed?'你過我嗰下，我仲諗緊張相有冇收好。':'我擺咗佢喺雨褸入面。')+'嗱，張相畀返你，唔好整濕呀。');
    break;
   case 32:
    if(close||swap||hit)put(1,hit?'我聽到嗰聲，嚇到部相機都跌咗。好彩張舊相仲喺度。':'啱啱我想影低我哋一齊過線。諗起第一次揸相機，畀你睇。');
    break;
   case 33:
    if(run.car38===0&&win&&!passed&&!swap&&!fake)
     put(1,'輸得抵。頭先聽到架 T24 把聲，我以為係你阿爸。');
    break;
   case 34:
    if(fake||hit||swap)put(1,(hit?'人冇事就好。':fake?'你呃到我，呃唔到部相機㗎。':'爭嚟爭去，差啲唔記得正經嘢。')+'過嚟幫手扶一扶個腳架。');
    break;
   case 35:
    if(hit||fake||passed||close)put(1,(hit?'我個女見你撞咗，一路問你有冇事。':fake?'阿女話畀我知你扮攻'+feint+'邊，可惜遲咗。':'阿女見到你架車就跑過嚟。')+'佢話你有嘢問佢喎。');
    break;
   case 36:
    if(fake||hit||close||swap||draft||passed)put(1,
     (hit?'人冇事就好。':fake?'影相嗰陣唔准又扮行'+feint+'邊喎。':draft?'今次唔使跟咁貼喇。':'頭先鬥到咁緊，影相企近啲都得啩？')+
     (win?'你贏，你撳掣。我幫你留位。':'我贏，我撳掣。你陪德叔企定位。'),
     hit?'X4T4~X6':'X5T1~X1');
    break;
  }
  return {...ch,post}
 }
 return {plan,mount,warm,art,cover,photo38,cup38,after59};
})();
