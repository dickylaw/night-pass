// 港山夜行 • The grid and timing sheet keep ownership of the race and its result.
// The short inserts sit on top of those screens and never write story progress.
const NightCinema85=(()=>{
 'use strict';
 const face=(id,mood)=>Scenes80.art('np85/mood/'+id+'-'+mood);
 const name=id=>Night80.roster[id],plate=id=>Night80.vehicle(id).look.plate;
 let current=null,lastStart='',dial='';

 // The relay starts in 25. Don't cut to 24's red door or the wrong driver's hands.
 function sequence(opt,retry){
  const n=opt.chapter80;
  if(retry)return ['eyes'];
  if(n===9||n===17)return ['workshop','belt','needle','eyes'];
  if(opt.you80==='ting')return ['white','eyes'];
  if(n===18||opt.leg80===2)return ['needle','eyes'];
  if(n===0||n===1||n===21)return ['door','belt','key','needle','eyes'];
  if(opt.day)return ['belt','needle','eyes'];
  if(n===5||n===13||n===19)return ['door','belt','eyes'];
  if(opt.rain)return ['door','key','needle','eyes'];
  return n%2?['belt','key','needle','eyes']:['key','needle','eyes']
 }
 const duration={workshop:2300,door:680,white:970,belt:415,key:430,needle:855,eyes:1210};
 const lines={
  2:['五年冇見，識得搶我條線喇。','我遲煞，你使乜跟埋嚟？'],
  3:['廿四號，我喺你後面呀。','睇清楚，呢對先係我嘅尾燈。'],
  4:['你連我暖胎嗰陣都計埋。','等我暖好胎，就太遲喇。'],
  7:['過海張飛，收好喇。','上半段已經見唔到你。'],
  8:['吓？荃灣仔過咗我？','水壩咁窄，你仲想攝？'],
  9:['呢套避震，就咁定喇！','試吓早啲收油等車頭咬地。'],
  11:['過咗線，仲聽到你副偈。','下次試吓跟貼啲先抽頭。'],
  12:['我張卡，終於派得出。','想過我，要早一個彎諗。'],
  15:['等咗好耐，終於有人追到。','琳姐仲有一手，估唔到呢？'],
  16:['你老豆都係咁聽條胎把聲。','收細啲油，聽清楚。'],
  19:['今次，睇住你過線喇。','唔緊要。彬叔陪你再行。']
 };
 function reaction(opt,{passed,lead,escortLoss,hits=0,photo=0}){
  const n=opt.chapter80,close=Math.abs(lead)<.25;
  const say=(id,mood,words)=>({id,mood,words});
  const rival=(mood,words)=>say(opt.opp80,mood,words);
  switch(n){
   case 0:return hits?rival('worry','返去畀我睇吓有冇花到。'):
    rival('smile',lead>0?'好呀你，真係過咗我！':'喂，頭兩個彎跟得幾貼喎！');
   case 1:return !passed?rival('serious','過咗三秒。識掃地吖嘛？'):
    rival('smile',lead>0?'跑到我前面添。':'三秒之內。到你講規矩。');
   case 5:return passed?rival('worry','頭先，好彩你仲喺度。'):
    say('sho','worry',escortLoss==='far'?'我跑得太快，甩咗健哥。':'我守唔住前面個位，健哥跟唔到我條線。');
   case 6:return passed?rival('serious','停錶。……再睇清楚先。'):
    rival('serious',close?'就爭嗰一丁點。再嚟。':'過鐘。下一轉，早啲煞。');
   case 10:return say('fish',photo===2?'blink':'smile',
    photo===2?'一秒，兩道光，一齊入晒鏡！':photo===1?'一紅一白，影到喇！':'淨係影到啲雨，落次再試！');
   case 13:return passed?rival('smile',lead>0?'阿翔仔，快過我架貨 Van 喎！':'仲跟到？前面等我。'):
    rival('serious','三秒都追唔返？跟實啲！');
   case 14:
    if(opt.leg80===1)return say('ting',passed?'smile':'serious',passed?'阿翔，到你接棒！':'呢一棒，我自己追返。');
    return passed?say('ting','blink','兩棒都贏晒，師傅！'):rival('serious','仲差一棒，條匙留喺我度。');
   case 17:return !passed?rival('serious','等車頭擰返直先俾盡油，再試！'):hits?say('snow','worry','有碰過？等我睇吓個底。'):rival('smile','呢副波箱，啱你喇。');
   case 18:return passed?say('ting','worry','阿翔？應我一聲呀！'):say('man','serious','佢封咗線，我再幫你擋。');
   case 21:
    if(!passed)return rival('serious',opt.leg80===1?'第一場都過唔到我。':'第二場，唔到你話事。');
    return opt.leg80===1?rival('angry','仲有落山嗰程。'):say('sho','blink','德叔，我返嚟喇。')
  }
  if(close)return passed?rival('worry','咁近……係你先過線。'):say('sho','serious','差少少。再嚟。');
  if(!passed&&hits)return say('sho','worry','下次留多啲位，唔好再撞。');
  return rival(passed?'smile':'serious',lines[n][passed?0:1])
 }

 // Dial glass and pivot are registered to the original 1672 × 941 illustration.
 function tachometer(){
  if(dial)return dial;
  let marks='';
  for(let i=0;i<=80;i++){
   const a=i*3.2-128,t=a*Math.PI/180,major=i%10===0;
   const color=i>=68?'#ff5134':'#ffe8b3';
   marks+='<path transform="rotate('+a+')" d="M0 -361v'+(major?46:i%5?14:28)+'" stroke="'+color+'" stroke-width="'+(major?9:4)+'"/>';
   if(major)marks+='<text x="'+Math.round(257*Math.sin(t))+'" y="'+Math.round(25-257*Math.cos(t))+'" fill="'+color+'">'+i/10+'</text>'
  }
  dial='<svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+
   '<g transform="translate(832 451)" text-anchor="middle" font-family="Arial, sans-serif" font-size="72" font-weight="bold">'+marks+
   '<text fill="#d7bea4" font-size="33" y="172" letter-spacing="3">×1000 RPM</text>'+
   '<g class="rev85"><path fill="#ff3f13" d="M-3 -353h6l13 451h-32Z"/><path fill="#ffdf9d" d="M0 -352l4 350h-8Z"/></g>'+
   '<circle r="54" fill="#090a0f" stroke="#593526" stroke-width="5"/><circle r="41" fill="#131217" stroke="#221d1d" stroke-width="4"/></g>'+
   '<path fill="#ff6b26" d="M68 650l23 -170 -8 170ZM1588 650l-75 -151 89 151Z"/>'+
   '<circle cx="75" cy="650" r="19" fill="#090a0f"/><circle cx="1596" cy="650" r="19" fill="#090a0f"/></svg>';
  return dial
 }
 const photo=src=>'<img draggable="false" alt="" src="'+src+'">';
 function driver(id,other=false){
  const label=id==='ic'?'攔截車':name(id),number=id==='ic'?'IC 18':id==='tak'?'計時考核':plate(id);
  return '<div class="racer85 '+(other?'other85':'')+'" data-driver="'+id+'">'+
   photo(id==='ic'?Scenes80.art('np80/cg18'):face(id,'serious'))+
   '<div class="name85"><span>'+number+'</span><strong>'+label+'</strong></div></div>'
 }
 function shot(key,opt){
  if(key==='workshop'){
   const chassis=opt.chapter80===9;
   return '<div class="cut85" data-cut="workshop">'+photo(Scenes80.art('np80/cg'+(chassis?'09':'17')))+
    '<article class="setup88"><small>NP 0024　／　'+(chassis?'清水灣道':'東涌道')+'試車</small><strong>'+
    (chassis?'新底盤':'新波箱　＋　中冷')+'</strong><div>'+
    (chassis?'轉向反應　<b>＋6%</b>':'換檔時間　<b>82 ms</b>')+'</div><i></i><span>'+
    (chassis?'入彎輕扭軚，試吓個車頭。':'出彎加油，留意轉波嗰一下。')+'</span></article></div>'
  }
  const content=key==='eyes'?driver(opt.you80)+driver(opt.chapter80===18?'ic':opt.opp80,true):
   photo(Scenes80.art(key==='white'?'np80/cg14':'np85/cinema-'+key))+(key==='needle'?tachometer():'');
  return '<div class="cut85" data-cut="'+key+'">'+content+'</div>'
 }
 function answer(opt,result){
  const {id,mood,words}=reaction(opt,result);
  return '<div class="reply85" data-light="'+(opt.day?'day':opt.rain?'wet':'night')+'">'+
   photo(face(id,mood))+'<div class="words85"><span>'+name(id)+'</span><strong>'+words+'</strong></div></div>'
 }
 function play(el,opt,run,result,prefs={}){
  if(current?.el===el)return;
  current?.close();
  if(!el.isConnected||document.hidden)return;
  if(prefs.enabled===false||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
   run?.(true);return
  }
  const key=opt.chapter80+'.'+opt.leg80,retry=!result&&key===lastStart;
  const parent=el.parentNode,film=document.createElement('div');
  const state=current={el,close,result};
  let clock,watch,focus,locked=[],started=false,audible=false;
  function sound(cue,seconds){
   if(prefs.muted||!prefs.fx)return;
   audible=!!cue;
   prefs.fx(cue,seconds)
  }
  function close(advance=false,quick=false){
   if(state!==current)return;
   current=null;
   clearTimeout(clock);
   watch?.disconnect();
   window.removeEventListener('keydown',keydown,true);
   document.removeEventListener('visibilitychange',hide);
   if(audible)sound('',0);
   film.remove();
   for(const child of locked)child.inert=false;
   if(!el.isConnected)return;
   if(advance&&run&&!document.hidden){lastStart=key;run(quick)}
   else if(focus?.isConnected)focus.focus({preventScroll:true})
  }
  function hide(){if(document.hidden)close()}
  function keydown(e){
   if(!['Enter',' ','Escape','Tab'].includes(e.key))return;
   e.preventDefault();e.stopPropagation();
   if(!e.repeat&&e.key!=='Tab')close(e.key!=='Escape',true)
  }
  function start(){
   if(state!==current||started||!el.isConnected)return;
   if(document.hidden)return close();
   started=true;clearTimeout(clock);
   const cuts=result?[]:sequence(opt,retry);
   const ms=result?2260:retry?660:cuts.reduce((sum,k)=>sum+duration[k],0);
   film.className='cine85';
   film.style.setProperty('--time85',ms+'ms');
   film.setAttribute('role','dialog');
   film.setAttribute('aria-modal','true');
   film.setAttribute('aria-label',result?'衝線後':'準備出發');
   film.innerHTML='<div class="frame85">'+(result?answer(opt,result):cuts.map(k=>shot(k,opt)).join(''))+
    '</div><button type="button" data-skip85>'+(!result?'跳過':'成績')+' <span aria-hidden="true">››</span></button>';
   const skip=film.querySelector('button');
   skip.addEventListener('click',e=>{e.stopPropagation();close(true,true)});
   focus=el.contains(document.activeElement)?document.activeElement:null;
   locked=Array.from(el.children).filter(child=>!child.inert);
   for(const child of locked)child.inert=true;
   el.append(film);
   window.addEventListener('keydown',keydown,true);
   skip.focus({preventScroll:true});
   if(result){
    clock=setTimeout(()=>close(),ms);
    if(opt.chapter80===10&&result.photo)sound('camera',.52);
    return
   }
   const frames=film.querySelectorAll('.cut85');
   function cut(i){
    if(!el.isConnected)return close();
    if(i===cuts.length)return close(true,retry);
    const k=cuts[i];
    if(i)frames[i-1].classList.remove('lit85');
    frames[i].classList.add('lit85');
    clock=setTimeout(()=>cut(i+1),retry?ms:duration[k]);
    if(k==='workshop')sound('garage',2.2);
    if(k==='door'||k==='white')sound('impact',.4);
    if(k==='belt')sound('click',.36);
    if(k==='key')sound('ignition',(duration.key+duration.needle)/1000);
    if(k==='needle'&&cuts[i-1]!=='key')sound('pass',.85);
    if(k==='eyes'&&!retry)sound('duel',1.2)
   }
   cut(0)
  }
  // The existing 3D finish replay temporarily detaches the result node. Wait
  // for the same node to return, including when the replay is cut short.
  document.addEventListener('visibilitychange',hide);
  watch=new MutationObserver(()=>{
   if(el.isConnected)start();
   else if(started)close()
  });
  watch.observe(parent,{childList:true});
  if(result){
   clock=setTimeout(()=>close(),20000);
   queueMicrotask(start)
  }else start()
 }
 function back(){
  if(!current)return false;
  // A pending reaction must let the same Back also dismiss the 3D replay.
  const handled=current.el.isConnected;
  current.close();
  return handled
 }
 function dismissResult(){if(current?.result)current.close()}
 return {play,back,dismissResult}
})();
