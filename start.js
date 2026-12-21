// The home card only reads checkpoints already validated by the story engines.
// No additional storage key, no claim on a save before a player actually taps.
const NightStart47=(()=>{
 // Keep the address (including private invite hash) if boot.js itself failed.
 const retry=typeof document!=='undefined'&&document.getElementById?.('bootRetry47');
 if(retry&&!retry.dataset.bound){
  const card=retry.closest('#boot47');
  card.dataset.error='';
  card.querySelector('[role=status]').textContent='未能載入完整遊戲。';
  retry.addEventListener('click',e=>{e.preventDefault();location.reload()})
 }
 function button({season,number,label,detail}){
  const key=season?'CH':'S';
  const tag='第 '+number+' 章';
  return '<button data-a="continueStory" class="next47" aria-label="'+label+' '+detail+' '+tag+'">'+
   '<span class="ticket47 en"><small>'+key+'</small>'+number+'</span>'+
   '<span class="title47"><b>'+label+'</b><small>'+detail+'</small></span>'+
   '<span class="go47" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></span></button>'
 }
 return {next:()=>Night80.card(),button}
})();

// The opening owns no story state. Four stills, ten bars at the original
// tempo. The visual clock also runs when audio is muted, blocked or offline.
const NightOpening48=(()=>{
 const beat=60/155, duration=40*beat;
 const cuts=[
  [0,'cg00','德叔','天光前要同我泊返入嚟。','德叔把紅車匙遞給阿翔。'],
  [8,'cg03','阿婷','我只係驚……德叔已經等咗七年。','阿婷在深井海旁遞出一罐檸茶。'],
  [16,'cg01','嘉雯','贏埋我，帶你過海。','嘉雯向廿四號下戰書。'],
  [22,'cg07','阿翔','今晚，落埋荃灣。','紅黑雙車穿過大帽山雨霧。'],
  [30,'cg07','','回程留燈','港山夜行']
 ];
 function automatic(card,intro,reduce,saveData){
  return card.season===1&&card.number==='00'&&intro.mode==='start'&&!reduce&&!saveData
 }
 function show({first,poster,volume=1,muted=false,onExit}){
  const game=document.getElementById('game'),focus=document.activeElement,inert=game.inert;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el=document.createElement('section');
  el.id='opening48';el.className='opening80';
  el.setAttribute('role','dialog');
  el.setAttribute('aria-modal','true');
  el.setAttribute('aria-label','港山夜行　片頭《回程留燈》');
  el.tabIndex=-1;
  el.innerHTML=`
   <div class="opScreen80">
    <div class="opFrames80" aria-hidden="true"></div>
    <div class="opWords80" aria-hidden="true"><small></small><strong></strong></div>
    <div class="opTitle80" aria-hidden="true"><small>NIGHT PASS</small><b>港山夜行</b><em>回程留燈</em></div>
    <span class="opReader80" aria-live="polite"></span>
   </div>
   <button class="opExit">${first?'略過片頭':'返回首頁'} <span aria-hidden="true">›</span></button>
   <button class="opStart" hidden>▶　播放片頭</button>
   <div class="opBar">
    <button class="opToggle" aria-label="暫停">Ⅱ</button>
    <button class="opRewind80" aria-label="從頭播放">↺</button>
    <input type="range" aria-label="片頭進度" min="0" max="${duration}" step="0.01" value="0">
    <button class="opMute"></button>
   </div>`;
  const pick=s=>el.querySelector(s);
  const frames=pick('.opFrames80'),words=pick('.opWords80'),title=pick('.opTitle80'),
   reader=pick('.opReader80'),exit=pick('.opExit'),start=pick('.opStart'),
   toggle=pick('.opToggle'),sound=pick('.opMute'),slider=pick('input');
  const music=new Audio(),images=new Map(),ready=new Set(),level=Math.min(1,Math.max(0,volume));
  let closed=false,playing=false,onCover=!!poster,silent=!!muted||!level;
  let at=0,anchor=0,raf=0,idle=0,shot=-1,token=0;
  const clamp=v=>Math.max(0,Math.min(1,v));
  function load(key){
   if(images.has(key))return;
   const img=document.createElement('img');
   img.alt='';img.decoding='async';img.draggable=false;
   images.set(key,img);frames.append(img);
   const reveal=()=>{if(!closed&&img.naturalWidth){ready.add(key);paint()}};
   img.onload=()=>{if(img.decode)img.decode().then(reveal,reveal);else reveal()};
   img.onerror=()=>{if(!closed){img.remove();load('core');paint()}}
   img.src=Scenes80.art('np80/'+key)
  }
  function paint(){
   const now=at/beat;
   let index=cuts.length-1;
   while(!onCover&&index>0&&now<cuts[index][0])index--;
   const [from,key,name,line,description]=cuts[index];
   const before=now-from,after=(cuts[index+1]?.[0]??40)-now;
   if(index!==shot){
    shot=index;
    words.firstElementChild.textContent=name;
    words.lastElementChild.textContent=line;
    reader.textContent=description+' '+name+' '+line;
   }
   let prior=index-1;
   while(prior>=0&&!ready.has(cuts[prior][1]))prior--;
   const prev=cuts[prior]?.[1]||'core';
   const visible=onCover?'core':ready.has(key)?key:prev;
   const fade=onCover||reduced||visible===prev?1:clamp(before/(index===2 ? .45 : 1.15));
   for(const [k,img] of images){
    img.style.opacity=k===visible?fade:k===prev&&fade<1?1:0;
    img.style.zIndex=k===visible?'1':'0';
   }
   const strength=onCover||reduced?1:Math.min(clamp((before-.4)/.86),clamp((after-.18)/.76));
   words.style.opacity=name?strength:0;
   title.style.opacity=name?0:strength;
   frames.style.opacity=onCover||reduced?1:clamp(40-now);
   if(!slider.matches(':active'))slider.value=at;
   if(!silent)music.volume=(level||.6)*.55*clamp((duration-at)/1.35)
  }
  function controls(){
   el.classList.remove('quiet');
   clearTimeout(idle);
   if(playing&&!reduced)idle=setTimeout(()=>el.classList.add('quiet'),2000)
  }
  function soundLabel(){
   sound.textContent=silent?'開聲':'靜音';
   sound.setAttribute('aria-label',silent?'開啟片頭聲音':'暫停片頭聲音')
  }
  function sync(){
   const id=++token;
   if(silent||!playing){music.pause();return}
   if(!music.getAttribute('src'))music.src='./assets/music/ride-the-silver-line.mp3';
   try{music.currentTime=at}catch{}
   music.play().catch(()=>{
    if(closed||id!==token)return;
    silent=true;soundLabel()
   })
  }
  function close(){
   if(closed)return;
   closed=true;++token;
   document.removeEventListener('visibilitychange',hidden);
   window.removeEventListener('keydown',keys,true);
   window.removeEventListener('pagehide',pause);
   cancelAnimationFrame(raf);clearTimeout(idle);
   music.pause();music.removeAttribute('src');music.load();
   for(const img of images.values())img.onload=img.onerror=null;
   el.remove();game.inert=inert;
   if(focus?.isConnected)focus.focus({preventScroll:true});
   onExit()
  }
  function tick(){
   if(!playing||closed)return;
   at=Math.max(0,(performance.now()-anchor)/1000);
   if(at>=duration)return close();
   paint();raf=requestAnimationFrame(tick)
  }
  function play(){
   if(closed||playing)return;
   onCover=false;playing=true;
   el.classList.remove('cover48');start.hidden=true;
   toggle.textContent='Ⅱ';toggle.setAttribute('aria-label','暫停');
   if(at>=duration)at=0;
   anchor=performance.now()-at*1000;
   for(const c of cuts)load(c[1]);
   controls();paint();sync();raf=requestAnimationFrame(tick)
  }
  function pause(){
   if(!playing||closed)return;
   playing=false;cancelAnimationFrame(raf);
   toggle.textContent='▶';toggle.setAttribute('aria-label','播放');
   controls();sync()
  }
  function seek(t){
   at=Math.max(0,Math.min(duration,t));anchor=performance.now()-at*1000;
   controls();paint();sync()
  }
  function togglePlay(){if(playing)pause();else play()}
  function hidden(){if(document.hidden)pause()}
  function keys(e){
   if(e.code==='Space'&&e.target.matches?.('button:focus-visible'))return;
   if(e.code==='Escape'||e.code==='Space'){
    e.preventDefault();e.stopImmediatePropagation();
    if(!e.repeat)(e.code==='Escape'?close:togglePlay)()
   }else if(e.key==='Tab'){
    controls();
    const items=[...el.querySelectorAll('button,input:enabled')].filter(b=>b.offsetWidth);
    if(e.shiftKey&&(document.activeElement===items[0]||document.activeElement===el)){
     e.preventDefault();items[items.length-1].focus()
    }else if(!e.shiftKey&&document.activeElement===items[items.length-1]){
     e.preventDefault();items[0].focus()
    }
   }
  }
  soundLabel();
  slider.oninput=()=>seek(+slider.value);
  start.onclick=()=>{el.focus();play()};
  sound.onclick=()=>{silent=!silent;soundLabel();paint();sync()};
  toggle.onclick=togglePlay;exit.onclick=close;
  pick('.opRewind80').onclick=()=>{seek(0);play()};
  pick('.opScreen80').onclick=()=>{if(!el.classList.contains('quiet'))togglePlay()};
  el.onpointermove=e=>{if(e.pointerType==='mouse')controls()};
  el.onclick=e=>{e.stopPropagation();if(!closed)controls()};
  el.onfocusin=controls;
  document.addEventListener('visibilitychange',hidden);
  window.addEventListener('keydown',keys,true);
  window.addEventListener('pagehide',pause);
  document.body.append(el);game.inert=true;
  if(poster){load('core');el.classList.add('cover48');start.hidden=false;paint();start.focus()}
  else{el.focus();play()}
  return close
 }
 return {automatic,show}
})();

// The start screen only reads progress. Opening a drawer must not create a
// career save or consume an invitation from a rival.
const NightMenu65=(()=>{
 const paths={
  school65:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM3 10q9-4 18 0M3 11q7 1 8 10m10-10q-7 1-8 10M13 12a1 1 0 1 0-2 0 1 1 0 1 0 2 0',
  story:'M3 5l3-2h14v16H6a2 2 0 0 0-2 2M4 21h16M4 5v16M8 3v15m4-10h5m-5 4h3',
  side65:'M12 21l-8-8C-2 6 7 .5 12 7c5-6.5 14-1 8 6Z',
  duel:'M4 22V3m0 1q4-3 8 0t9 0v11q-4 3-9 0t-8 0m0-5q4-3 8 0t9 0M9 3v11m7-9v11',
  world92:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2a16 16 0 0 0 0 20 16 16 0 0 0 0-20Z',
  clock:'M20.5 13a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0ZM10 1h4m-2 0v3m7 3 2-2m-9 8 4-5',
  clubHub:'M7 3h10v7a5 5 0 0 1-10 0ZM7 5H2q0 7 5 7M17 5h5q0 7-5 7M12 15v5m-5 1h10M10 7h4',
  meets65:'M3 7l6-3 6 3 6-3m-18 8 6-3 6 3 6-3M3 17l6-3 6 3 6-3M3 21l6-3 6 3 6-3',
  motor65:'M2 20V7L12 2l10 5v13M5 20v-7l2-4h10l2 4v7h-2v-2H7v2zM5 13h14M8 15.5h1m6 0h1'
 };
 function icon(code){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[code]+'"/></svg>'
 }
 function crewLabel(save,crews,rounds){
  const valid=save?.ver===1&&Array.isArray(save.cars)&&save.cars.includes(0)&&Number.isInteger(save.crew);
  const team=valid&&crews[save.crew];
  if(!team)return '選擇車隊簽約';
  const next=rounds.findIndex(r=>!save.race?.[r[0]]?.clear);
  return team[0]+' · '+(next<0?'完成':(next+1)+'/'+rounds.length)
 }
 function switcher(card){
  const key=card.season?'story':'side65';
  return '<button data-a="'+key+'">'+icon(key)+'<b>'+(card.season?'故事選章':'人物支線')+'</b></button>'
 }
 function dock(crew,car){
  return [['duel','山路對決','自選對手、天氣'],['clock','計時挑戰','刷新個人最佳'],['world92','世界計時榜','免註冊挑戰'],
   ['clubHub','車隊生涯',crew],['meets65','更多賽事','宿敵・拍檔・好友'],['motor65','我的車房',car]]
   .map(([key,label,detail])=>'<button data-a="'+key+'"'+(key.endsWith('65')?' aria-haspopup="dialog"':'')+'>'+
    '<span>'+icon(key)+'<span><b>'+label+'</b><small>'+detail+'</small></span></span></button>').join('')
 }
 function body(card,crew,car){
  return '<nav class="gate65" aria-label="故事及練習">'+NightStart47.button(card)+
   '<div class="actions65"><button data-a="school65" aria-label="駕駛練習，手動油門，不計成績">'+icon('school65')+
   '<b>駕駛練習</b></button>'+switcher(card)+'</div></nav>'+
   '<nav class="dock65" aria-label="賽事及車房">'+dock(crew,car)+'</nav>'
 }
 function panel(mode,car,classic,rival,face,online){
  const garage=mode==='motor65';
  const cards=garage?[
   ['garage','選車改裝',car,'workshop','01'],
   ['cabin','3D 駕駛席','坐進車廂看內裝','drive28','02'],
   ['book603','德記車歷','戰績、里數及工單','ins17','03'],
   ['classic','山路經典','查看 '+classic,'model5','04']
  ]:[
   ['league','車手挑戰','逐一擊敗各路車手','mo10uppern','01'],
   ['rvOpen','宿敵約戰',rival,'pass4','02'],
   ['tdOpen','川龍拍檔','跟自己的走線合作','set3','03'],
   ...(online?[['ghHome17','好友競速','好友走線、即時對戰','pass0','04']]:[])
  ];
  return '<section id="panel65" role="dialog" aria-modal="true" aria-labelledby="panelTitle65" data-root="'+mode+'">'+
   '<div class="sheet65"><div class="head65"><h2 id="panelTitle65"><i class="slashes"></i>'+
    (garage?'我的車房':'更多賽事')+'</h2><button class="round" aria-label="關閉" data-a="closePanel65">'+
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5"/></svg></button></div>'+
   '<div class="cards65">'+cards.map(([key,title,desc,art,no])=>{
    const url='./assets/'+art+'.webp'+(art==='model5'?'?v=32.0':'');
    return '<button data-a="'+key+'"><span class="photo65" style="background-image:url('+url+')">'+
      (key==='rvOpen'?face:'')+'<i class="en">'+no+'</i></span><span class="legend65"><b>'+title+
      '</b><small>'+desc+'</small></span></button>'
   }).join('')+'</div></div></section>'
 }
 return {body,dock,switcher,panel,crewLabel}
})();

// Android browsers that expose the system close gesture as CloseWatcher can
// dismiss a game menu without adding a fake page to the browser's history.
function NightClose65(read,back){
 const idle=()=>{};
 if(typeof CloseWatcher!=='function'||typeof MutationObserver!=='function')return idle;
 const entry=location.href,url=new URL(entry);
 if(url.hash||[...url.searchParams].some(([k,v])=>k!=='v'&&(k!=='source'||v!=='pwa')))return idle;
 const menus=new Set(['story29','selector','album44','league','brief','garage','club','bonds45','mail67','side604','rivals602','tandem57','coach47']);
 const dialogs=new Set(['home65','settings','mix28','book603','vault']);
 const screen=()=>{
  if(location.href!==entry)return '';
  const [page,layer,tab]=read();
  return (page==='home'?dialogs.has(layer):menus.has(page))?page+'/'+layer+'/'+tab:''
 };
 let watcher;
 const observer=new MutationObserver(()=>{if(!screen())detach()});
 function detach(){
  observer.disconnect();
  watcher?.destroy();
  watcher=null
 }
 function attach(){
  if(watcher||!screen())return;
  try{
   const w=watcher=new CloseWatcher();
   observer.observe(document.getElementById('app'),{childList:true});
   observer.observe(document.getElementById('over'),{childList:true});
   w.onclose=()=>{
    if(watcher!==w)return;
    const from=screen();
    detach();
    if(from&&back()&&screen()!==from)attach()
   }
  }catch{detach()}
 }
 addEventListener('pagehide',detach);
 addEventListener('hashchange',detach);
 addEventListener('popstate',detach);
 return attach
}
