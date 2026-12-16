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
