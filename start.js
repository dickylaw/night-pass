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
 const two=n=>String(n).padStart(2,'0');
 const card=(season,number,label,detail)=>({season,number,label,detail});
 function next({intro,mark,count,titles,stops,second,third}){
  if(!second){
   if(intro.required){
    const resumable=intro.mode==='resume';
    return card(1,'00',resumable?'繼續序章':'開始故事',
     resumable?'兩格空白　'+intro.counter:'序章　兩格空白')
   }
   const idx=mark?.index??Math.min(count,titles.length-1);
   const chapter=two(idx+1);
   if(mark?.part==='return43')return card(1,chapter,'繼續回程','大帽山　'+stops[mark.frame][1]);
   const end=count===titles.length;
   const action=mark?.part==='grid'?'前往起點':end?'繼續結局':
    mark?.part==='post'?'繼續賽後':'繼續故事';
   return card(1,chapter,action,'第一季　'+titles[idx])
  }
  // Previous versions store seasons separately without timestamps. Continue
  // an active run ahead of untouched or completed seasons. Prefer the later
  // unlocked story when both runs are in progress.
  const active=s=>s&&s.phase!=='credit';
  const started=s=>s.mark30||s.phase!=='before'||s.path.length>1;
  const s=active(third)&&(started(third)||!active(second))?third:active(second)?second:null;
  if(!s)return card(0,'03','重溫故事','三季完成　選擇章節');
  const season=s===second?2:3,stage=season===2?'第二季':'第三季';
  const label=({race:'前往起點',choose:'繼續選擇',after:'繼續賽後',epilogue:'繼續結局'})[s.phase]
    ||(started(s)?'繼續故事':'開始故事');
  return card(season,two(s.path.length),label,stage+'　'+
   (s.phase==='epilogue'?'結局':!started(s)?(season===2?'第二條匙':'少咗邊個'):'第 '+s.path.length+' 場'))
 }
 function button({season,number,label,detail}){
  const key=season===1?'CH':season?'RD':'S';
  const tag=season===1?'第 '+number+' 章':season?'第 '+number+' 場':'';
  return '<button data-a="continueStory" class="next47" aria-label="'+label+' '+detail+' '+tag+'">'+
   '<span class="ticket47 en"><small>'+key+'</small>'+number+'</span>'+
   '<span class="title47"><b>'+label+'</b><small>'+detail+'</small></span>'+
   '<span class="go47" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></span></button>'
 }
 return {next,button}
})();

// No request for the film until the player starts it. Replay doesn't own a
// checkpoint. The normal story dispatcher re-reads progress when we finish.
const NightOpening48=(()=>{
 function automatic(card,intro,reduce,saveData){
  return card.season===1&&card.number==='00'&&intro.mode==='start'&&!reduce&&!saveData
 }
 function show({first,poster,volume,muted,onExit}){
  const el=document.createElement('section'),focus=document.activeElement;
  el.id='opening48';
  el.setAttribute('role','dialog');
  el.setAttribute('aria-modal','true');
  el.setAttribute('aria-label','港山夜行　片頭《半秒》');
  el.innerHTML='<video preload="none" playsinline disablepictureinpicture aria-label="德記錄音帶、儀錶、阿翔與阿婷、紅黑雙車夜跑山路。純音樂，無對白。"></video>'+
   '<div class="opPoster"><img src="./assets/logo.webp" alt="港山夜行"><button class="opStart">▶　播放片頭</button><span>半秒　/　00:16</span></div>'+
   '<span role="status"></span><button class="opExit">'+(first?'略過片頭 ›':'返回首頁')+'</button>'+
   '<div class="opBar"><button class="opToggle" aria-label="暫停">Ⅱ</button>'+
   '<input type="range" aria-label="片頭進度" min="0" max="16" value="0" step="0.05">'+
   '<button class="opMute"></button></div>';
  const pick=s=>el.querySelector(s),film=pick('video'),msg=pick('[role=status]'),
   toggle=pick('.opToggle'),sound=pick('.opMute'),slider=pick('input'),
   start=pick('.opStart'),exit=pick('.opExit'),game=document.getElementById('game');
  let closed=false,waiting=0,idle=0,loaded=false;
  const clear=()=>{clearTimeout(waiting);waiting=0;msg.textContent=''};
  function close(){
   if(closed)return;
   closed=true;
   document.removeEventListener('visibilitychange',hidden);
   window.removeEventListener('keydown',keys,true);
   clear();clearTimeout(idle);
   film.pause();film.removeAttribute('src');film.load();
   el.remove();game.inert=false;
   if(focus?.isConnected)focus.focus({preventScroll:true});
   onExit()
  }
  function controls(){
   el.classList.remove('quiet');
   clearTimeout(idle);
   if(!film.paused&&!waiting)idle=setTimeout(()=>el.classList.add('quiet'),1850)
  }
  function updateSound(){
   sound.textContent=film.muted?'開聲':'靜音';
   sound.setAttribute('aria-label',film.muted?'開啟片頭聲音':'暫停片頭聲音')
  }
  function error(){
   if(closed||!loaded)return;
   clear();loaded=false;
   film.pause();
   if(first)return close();
   el.classList.add('cover48');
   start.textContent='↻　重新播放';
   msg.textContent='未能播放片頭，請稍後再試。';
   start.focus()
  }
  function waitingForData(){
   if(closed||!loaded)return;
   clear();
   msg.textContent='正在載入片頭…';
   waiting=setTimeout(error,8000)
  }
  function paused(){
   clear();controls();
   toggle.textContent='▶';
   toggle.setAttribute('aria-label','播放');
  }
  function play(){
   el.classList.remove('cover48');
   if(!loaded){loaded=true;film.src='./assets/opening48.mp4'}
   waitingForData();
   film.play().catch(err=>{
    if(closed||err.name==='AbortError')return;
    if(err.name!=='NotAllowedError')return error();
    paused();el.classList.add('cover48');start.focus()
   })
  }
  function togglePlay(){if(film.paused)play();else film.pause()}
  function hidden(){if(document.hidden)film.pause()}
  function keys(e){
   if(e.code==='Space'&&e.target.matches?.('button:focus-visible'))return;
   if(e.code==='Escape'||e.code==='Space'){
    e.preventDefault();e.stopImmediatePropagation();
    if(!e.repeat)(e.code==='Escape'?close:togglePlay)()
   }else if(e.key==='Tab'){
    controls();
    const items=[...el.querySelectorAll('button,input:enabled')].filter(b=>b.offsetWidth);
    if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1).focus()}
    else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0].focus()}
   }
  }
  film.volume=volume;film.muted=muted||!volume;
  updateSound();
  film.addEventListener('ended',close);
  film.addEventListener('error',error);
  film.addEventListener('waiting',()=>{if(!film.paused)waitingForData()});
  film.addEventListener('playing',()=>{
   clear();controls();toggle.textContent='Ⅱ';toggle.setAttribute('aria-label','暫停')
  });
  film.addEventListener('pause',paused);
  // Some static servers don't support byte ranges. Never rewind to zero
  // when a viewer drags the slider on a non-seekable connection.
  slider.disabled=true;
  function syncProgress(){
   const ranges=film.seekable;
   slider.disabled=!ranges.length||ranges.end(ranges.length-1)<=0;
   if(!slider.matches(':active'))slider.value=film.currentTime
  }
  for(const event of ['loadedmetadata','timeupdate','progress'])film.addEventListener(event,syncProgress);
  slider.oninput=()=>{
   const ranges=film.seekable,target=+slider.value;
   for(let i=0;i<ranges.length;i++){
    if(target>=ranges.start(i)&&target<=ranges.end(i)){film.currentTime=target;break}
   }
   controls()
  };
  start.onclick=()=>{exit.focus();play()};
  sound.onclick=()=>{if(!volume)film.volume=1;film.muted=!film.muted;updateSound()};
  toggle.onclick=togglePlay;exit.onclick=close;
  film.onclick=()=>el.classList.contains('quiet')?controls():togglePlay();
  el.onpointermove=e=>{if(e.pointerType==='mouse')controls()};
  el.onclick=e=>{e.stopPropagation();if(!closed)controls()};
  el.onfocusin=controls;
  document.addEventListener('visibilitychange',hidden);
  window.addEventListener('keydown',keys,true);
  document.body.append(el);
  game.inert=true;
  if(poster){el.classList.add('cover48');start.focus()}
  else{exit.focus();play()}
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
  return [['duel','山路對決','自選對手、天氣'],['clock','計時挑戰','刷新個人最佳'],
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
   ['garage','選車改裝',car,'frame12','01'],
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
