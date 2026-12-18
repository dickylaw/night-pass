// The race and audition use separate streaming elements. Pausing the race
// never hands its cursor to the audition, even if both use the same file.
const NightScore75=typeof NightSongs75==='undefined'?null:(()=>{
 const catalog=NightSongs75, tracks=catalog.tracks, bank='night-pass-music-75';
 const file=t=>'./assets/music/'+t.id+'.mp3';
 // Isolate offline playback from partially buffered network streams in the same tab.
 const src=t=>globalThis.NightLocal75?.[file(t)]||file(t)+(globalThis.navigator?.onLine===false?'?offline75=1':'');
 const clamp=v=>Math.min(1,Math.max(0,v));
 const stamp=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const count=n=>String(n).padStart(2,'0');
 let access,graph,zone='menu',race=null,sample=null,panel=null,quiet=false,last='';
 const settings=()=>access?.read()||{};
 const preference=()=>catalog.preference(settings().song75);
 const volume=()=>clamp((settings().music28??100)/100);
 function connect(api){access=api}
 function attach(context,synth,bus){
  graph={context,synth,bus};
  sync()
 }
 function ramp(node,value,t=.055){
  if(!node||node.target75===value)return;
  node.target75=value;
  node.gain.setTargetAtTime(value,graph.context.currentTime,t)
 }
 function playable(d){
  if(!graph||document.hidden||quiet||!d||d.failed||!d.song||!volume())return false;
  return d===sample?!!(panel&&d.intent):d===race&&zone==='race'&&!panel
 }
 function mix(){
  if(!graph)return;
  const title=document.querySelector?.('.race .credit75');
  if(title&&title.textContent!==playingTitle())title.textContent=playingTitle();
  const audition=sample&&sample.audible&&playable(sample);
  const live=race&&race.audible&&playable(race);
  const held=race&&(zone==='pause'||zone==='race')&&!race.failed&&!race.blocked;
  ramp(graph.synth,audition||held?0:1,.065);
  if(race)ramp(race.gain,live?volume()*race.song.gain*(race.code==='return43'?.38:.63):0,.07);
  if(sample)ramp(sample.gain,audition?volume()*sample.song.gain*.68:0,.045)
 }
 function release(d){
  if(!d?.media)return;
  const m=d.media;
  d.dead=true;
  d.fetching?.abort();
  clearTimeout(d.timeout);
  ramp(d.gain,0,.03);
  setTimeout(()=>{
   m.pause();
   d.source?.disconnect();d.gain?.disconnect();
   m.removeAttribute('src');m.load();
   if(d.url)URL.revokeObjectURL(d.url)
  },145)
 }
 function fail(d){
  if(d.dead||d.failed)return;
  d.failed=true;d.intent=false;d.waiting=false;d.audible=false;
  d.fetching?.abort();
  clearTimeout(d.timeout);d.media?.pause();
  mix();
  if(d===sample)note('試聽未能播放，請檢查連線後再試。');
  if(d===race&&zone==='race')announce('未能載入歌曲，已切回原配樂');
  refresh()
 }
 // Some embedded browsers and static servers do not expose a seekable
 // range on first load. Only an audition needs random access up front.
 async function seek(d,at){
  const m=d.media;
  d.at=at;
  if(!m?.readyState||d.fetching)return;
  if(d===sample&&at>0&&!d.url&&!globalThis.NightLocal75&&
     (!m.seekable.length||m.seekable.end(m.seekable.length-1)<at)){
   d.fetching=new AbortController();
   d.serial++;d.pending=false;d.audible=false;
   m.pause();mix();
   clearTimeout(d.timeout);d.timeout=setTimeout(()=>fail(d),15000);
   try{
    const res=await fetch(file(d.song),{signal:d.fetching.signal});
    if(!res.ok)throw Error();
    const blob=await res.blob();
    if(d.dead||d.failed)return;
    d.fetching=null;
    m.src=d.url=URL.createObjectURL(blob);
    sync()
   }catch{fail(d)}
   return
  }
  m.currentTime=Math.min(at,Math.max(0,(m.duration||d.song.seconds)-.05));d.at=0
 }
 function create(d){
  try{
   const m=d.media=new Audio();
   m.preload='auto';m.playsInline=true;
   const ctx=graph.context;
   d.source=ctx.createMediaElementSource(m);d.gain=ctx.createGain();d.gain.gain.value=0;
   d.source.connect(d.gain);d.gain.connect(graph.bus);
   m.addEventListener('playing',()=>{
    if(d.dead||d.fetching)return;
    if(!playable(d)){m.pause();return}
    clearTimeout(d.timeout);d.waiting=false;d.audible=true;d.pending=false;
    mix();refresh()
   });
   m.addEventListener('loadedmetadata',()=>{
    if(!d.dead&&d.at>0)seek(d,d.at)
   });
   m.addEventListener('waiting',()=>{
    if(d.dead||!playable(d))return;
    if(!d.waiting){d.waiting=true;clearTimeout(d.timeout);d.timeout=setTimeout(()=>fail(d),12000)}
   });
   m.addEventListener('timeupdate',()=>{if(d===sample)counter()});
   m.addEventListener('error',()=>fail(d));
   m.addEventListener('ended',()=>{
    if(d.dead)return;
    if(d===sample){d.intent=false;d.audible=false;mix();refresh();return}
    if(d!==race)return;
    if(!d.code&&d.choice==='mix'){begin('',d.choice);return}
    m.currentTime=0;d.pending=false;sync()
   });
   m.src=src(d.song);
   return true
  }catch{fail(d);return false}
 }
 function reconcile(d){
  if(!d||d.dead||d.failed||d.fetching)return;
  if(!playable(d)){
   if(d.media){
    d.serial++;d.pending=false;clearTimeout(d.timeout);
    d.waiting=false;d.media.pause()
   }
   return
  }
  if(!d.media&&!create(d))return;
  if(!d.media.paused||d.pending)return;
  const serial=++d.serial;
  d.pending=true;clearTimeout(d.timeout);d.timeout=setTimeout(()=>fail(d),12000);
  const refused=err=>{
   if(d.dead||serial!==d.serial||!playable(d))return;
   d.pending=false;
   if(err?.name==='NotAllowedError'){
    clearTimeout(d.timeout);d.waiting=false;d.blocked=true;
    if(d===sample)note('請再按播放鍵開始試聽。');
    mix();refresh()
   }else fail(d)
  };
  try{d.blocked=false;d.media.play()?.catch(refused)}catch(err){refused(err)}
 }
 function sync(){
  reconcile(race);reconcile(sample);mix()
 }
 function unlock(){if(race?.blocked||sample?.blocked)sync()}
 function mute(v){quiet=!!v;sync();refresh()}
 function scene(next){
  zone=next;
  if(next!=='race'&&next!=='pause'){release(race);race=null}
  sync()
 }
 function begin(code='',choice=preference()){
  const song=catalog.pick(code,choice,last);
  if(song)last=song.id;
  release(race);
  race={code,choice,song,serial:0,at:0};
  sync()
 }
 function announce(text){
  if(!document.getElementById('game'))return;
  const el=document.createElement('div');el.className='songNote75';el.setAttribute('role','status');el.textContent=text;
  document.getElementById('game').append(el);setTimeout(()=>el.remove(),3000)
 }
 function name(id){
  return id==='off'?'只聽車聲':id==='mix'?'隨機播放':catalog.get(id)?.title||'隨機播放'
 }
 function caption(code){
  return code?'故事指定 · '+catalog.pick(code).title:name(preference())
 }
 function route(code){
  return '<button data-a="songs75" class="routeMusic75" aria-label="'+esc(caption(code))+'"><span>♫ '+(code?'指定':'選曲')+'</span><b>'+esc(code?catalog.pick(code).title:name(preference()))+'</b></button>'
 }
 function pauseText(){
  return race?.code?'故事指定':race?.failed?'原配樂':race?.song?'選曲':'只聽車聲'
 }
 const el=k=>panel?.root.querySelector('[data-part="'+k+'"]');
 function note(t){if(el('note'))el('note').textContent=t}
 function counter(){
  if(!panel)return;
  const t=panel.track,m=sample?.media;
  const seconds=m?.readyState&&!sample.fetching?m.currentTime:sample?.at??t.cue??0;
  const pos=100*clamp(seconds/t.seconds);
  const seek=el('seek');
  if(!seek)return;
  seek.value=String(Math.round(pos*10));seek.parentNode.style.setProperty('--at75',pos+'%');
  el('clock').textContent=stamp(seconds)+' / '+stamp(Math.round(t.seconds));
  seek.setAttribute('aria-valuetext',el('clock').textContent)
 }
 function audition(at,play=true){
  const t=panel.track;
  if(quiet||!volume()){
   note(quiet?'遊戲已靜音，按右上角「開啟音效」即可試聽。':'請先調高音樂音量。');return
  }
  if(!graph){note('目前的瀏覽器未能播放音訊。');return}
  if(!sample||sample.failed||sample.song!==t){
   release(sample);sample={song:t,serial:0,at:at??t.cue??0}
  }else if(at!==undefined){
   seek(sample,at)
  }else if(sample.media?.ended)sample.media.currentTime=0;
  sample.intent=play;
  note('');sync();refresh()
 }
 function refresh(){
  if(!panel)return;
  const {root,code,track,choice}=panel;
  root.style.setProperty('--song75',track.color||'#8fffe2');
  for(const b of root.querySelectorAll('[data-song]'))b.setAttribute('aria-pressed',b.dataset.song===track.id);
  for(const b of root.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',b.dataset.mode===(catalog.get(choice)?'single':choice));
  el('title').textContent=track.title;
  el('play').textContent=sample?.intent&&!sample.blocked?(sample.audible?'Ⅱ　暫停':'載入中…'):'▶　試聽';
  el('unmute').hidden=!quiet;
  root.querySelector('[data-do=hook]').disabled=!track.cue;
  el('level').textContent=Math.round(volume()*100)+'%';
  el('state').textContent=code?'本場由劇情指定，保留自由選曲設定。':choice==='mix'?'每場隨機起播，播完自動換歌。':choice==='off'?'自由賽事只播行車聲效，故事賽仍有指定歌曲。':'自由賽事循環播放所選單曲。';
  const wave=el('bars');
  if(wave.dataset.id!==track.id){
   wave.dataset.id=track.id;
   wave.innerHTML=(track.wave||Array(80).fill(48)).map(n=>'<i style="height:'+Math.max(9,n)+'%"></i>').join('')
  }
  counter();updateCache()
 }
 const saved=new Set(),saving=new Set();
 function updateCache(){
  const b=el('cache');if(!b)return;
  const id=panel.track.id;
  const busy=saving.has(id),exists=saved.has(id);
  b.disabled=busy||exists||!!globalThis.NightLocal75;
  b.textContent=globalThis.NightLocal75?'已內置':busy?'儲存中…':exists?'已可離線':'存至離線'
 }
 async function offline(){
  const t=panel.track;
  if(saving.has(t.id)||saved.has(t.id))return;
  saving.add(t.id);updateCache();note('');
  try{
   const store=await caches.open(bank);
   const response=await fetch(file(t));
   if(response.status!==200||!response.headers.get('content-type')?.startsWith('audio/'))throw Error();
   await store.put(file(t),response);saved.add(t.id);
   if(panel?.track===t)note(navigator.serviceWorker?.controller?'此曲可離線播放。':'歌曲已儲存，待遊戲離線包備妥即可使用。')
  }catch{if(panel?.track===t)note('儲存未完成，請檢查網絡及可用空間。')}
  finally{saving.delete(t.id);updateCache()}
 }
 function close(save=false){
  if(!panel)return false;
  const old=panel;panel=null;
  old.watcher?.destroy();
  old.root.remove();
  old.under.forEach(([node,value])=>node.inert=value);
  release(sample);sample=null;
  if(save&&!old.code){
   access.save(old.choice);
   if(old.paused&&race&&!race.code&&(race.choice!==old.choice||race.failed))begin('',old.choice)
  }
  if(old.trigger?.isConnected)old.trigger.focus({preventScroll:true});
  sync();access.changed();return true
 }
 function row(t,i){
  return '<button class="songRow75" data-song="'+t.id+'" aria-pressed="false" style="--row75:'+t.color+'"><i>'+count(i+1)+'</i><span><b>'+esc(t.title)+'</b><small>'+esc(t.tag)+'　'+t.bpm+' BPM</small></span><time>'+stamp(Math.round(t.seconds))+'</time></button>'
 }
 function open(code='',paused=false){
  if(panel||!access)return;
  if(paused)code=race?.code||code;
  const choice=preference(),track=code?catalog.pick(code):paused&&race?.song||catalog.get(choice)||tracks[0];
  const root=document.createElement('section');
  root.className='score75'+(code?' locked75':'');
  root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',code?'故事指定配樂':'自由選曲');
  const under=['app','over'].map(id=>document.getElementById(id)).map(n=>[n,n.inert]);
  panel={root,code,paused,track,choice,under,trigger:document.activeElement};
  root.innerHTML='<div class="deck75"><header><button data-do="cancel" aria-label="返回">‹　返回</button><h2>'+(code?'故事指定配樂':'賽事選曲')+'</h2><small>NIGHT PASS　/　SOUNDTRACK</small><button data-do="unmute" data-part="unmute">開啟音效</button></header>'+
   '<div class="body75"><div class="list75"><div class="modes75">'+(code?'<strong>本場指定　／　'+(code==='return43'?'川龍回程':esc(code))+'</strong>':'<button data-mode="single">單曲循環</button><button data-mode="mix">隨機播放</button><button data-mode="off">只聽車聲</button>')+'</div><div class="rows75">'+
   (code?row(track,tracks.indexOf(track))+'<p>這場比賽的歌曲會跟隨故事。<br>可調整音量，或將音量調到零。</p>':tracks.map(row).join(''))+'</div></div>'+
   '<div class="listen75"><div class="deckhead75"><span>'+(code?'STORY':paused?'PAUSED':'PREVIEW')+'</span><time data-part="clock"></time></div>'+
   '<h3 data-part="title"></h3><div class="wave75"><div data-part="bars"></div><input type="range" data-part="seek" min="0" max="1000" step="1" aria-label="試聽進度"></div>'+
   '<div class="transport75"><button data-do="play" data-part="play">▶　試聽</button><button data-do="first">從頭</button><button data-do="hook">副歌</button><button data-do="cache" data-part="cache">存至離線</button></div>'+
   '<label>音樂音量<input type="range" data-part="volume" aria-label="音樂音量" min="0" max="100" step="1" value="'+Math.round(volume()*100)+'"><output data-part="level"></output></label></div></div>'+
   '<footer><div><b data-part="state"></b><small data-part="note" role="status"></small></div><button data-do="apply">'+(code?'完成':'套用選曲')+'　›</button></footer></div>';
  document.getElementById('game').append(root);
  under.forEach(([n])=>n.inert=true);
  root.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b||!panel)return;
   const {song,mode,do:act}=b.dataset;
   if(song&&code){audition(panel.track.cue||0);return}
   if(song&&!code){
    const t=catalog.get(song);panel.choice=t.id;
    if(panel.track!==t){release(sample);sample=null}
    panel.track=t;refresh();audition(t.cue||0);return
   }
   if(mode&&!code){
    panel.choice=mode==='single'?panel.track.id:mode;
    if(mode==='off'){release(sample);sample=null;sync()}
    note('');refresh();return
   }
   if(act==='play')audition(undefined,!sample?.intent||sample.blocked);
   if(act==='first')audition(0);
   if(act==='hook')audition(panel.track.cue||0);
   if(act==='unmute'){access.unmute();audition()}
   if(act==='cache')offline();
   if(act==='cancel'||act==='apply')close(act==='apply')
  });
  el('volume').addEventListener('input',ev=>{
   access.level(+ev.target.value);sync();refresh()
  });
  el('volume').addEventListener('change',()=>access.persist());
  el('seek').addEventListener('input',ev=>audition(Math.min(panel.track.seconds-.1,+ev.target.value*panel.track.seconds/1000)));
  root.addEventListener('keydown',e=>{
   e.stopPropagation();
   if(e.key==='Escape'){e.preventDefault();close()}
  });
  try{panel.watcher=new CloseWatcher();panel.watcher.onclose=()=>close()}catch{}
  root.querySelector('button').focus({preventScroll:true});
  if(!globalThis.NightLocal75&&(!globalThis.caches||!navigator.serviceWorker))el('cache').hidden=true;
  if(!globalThis.NightLocal75&&globalThis.caches)caches.open(bank).then(c=>c.keys()).then(keys=>{
   const urls=new Set(keys.map(r=>r.url));saved.clear();for(const t of tracks)if(urls.has(new URL(file(t),location.href).href))saved.add(t.id);
   updateCache()
  }).catch(()=>{});
  sync();refresh();
  if(quiet)note('遊戲已靜音，可在右上角開啟音效。');
  else if(paused&&race?.failed)note('歌曲未能載入。套用選曲可再試。')
 }
 function credit(){
  return '<div class="credit75" aria-hidden="true">'+esc(playingTitle())+'</div>'
 }
 function playingTitle(){
  return race?.song&&!race.failed&&!quiet&&volume()?'♫　'+race.song.title:''
 }
 function current(){return race?.song?.title||''}
 if(typeof document!=='undefined'){
  document.addEventListener('visibilitychange',sync);
  globalThis.addEventListener?.('pagehide',()=>{race?.media?.pause();sample?.media?.pause()});
  globalThis.addEventListener?.('pageshow',sync)
 }
 return {connect,attach,unlock,mute,scene,begin,open,close,route,caption,pauseText,current,credit,
  get visible(){return !!panel}}
})();
