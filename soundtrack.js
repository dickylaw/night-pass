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
 const offlineNow=()=>!globalThis.NightLocal75&&globalThis.navigator?.onLine===false;
 const saved=new Set(),saving=new Set();
 let inventory=0,usable=false;
 // A downloaded file alone does not mean the page can start offline.
 async function scan(){
  if(!globalThis.caches||globalThis.NightLocal75)return;
  const ticket=++inventory;
  try{
   const sw=globalThis.navigator?.serviceWorker?.controller;
   const version=globalThis.NightPWA55?.version;
   const worker=sw&&version&&sw.scriptURL===new URL('./sw.js?v='+version,location.href).href;
   const [keys,page]=await Promise.all([
    caches.open(bank).then(c=>c.keys()),
    worker&&caches.match('./index.html',{cacheName:'night-pass-'+version})
   ]);
   if(ticket!==inventory)return;
   const urls=new Set(keys.map(r=>r.url));
   saved.clear();
   for(const t of tracks)if(urls.has(new URL(file(t),location.href).href))saved.add(t.id);
   usable=!!page;
  }catch{if(ticket===inventory)usable=false}
  updateCache()
 }
 function connect(api){
  access=api;scan();
  globalThis.navigator?.serviceWorker?.addEventListener?.('controllerchange',scan);
  globalThis.addEventListener?.('offline',scan);
  globalThis.addEventListener?.('online',scan)
 }
 function attach(context,synth,bus){
  graph={context,synth,bus};
  sync()
 }
 function ramp(node,value,t=.055){
  if(!node||node.target75===value)return;
  node.target75=value;
  const p=node.gain,now=graph.context.currentTime;
  if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(now);
  else if(p.cancelScheduledValues){const v=p.value;p.cancelScheduledValues(now);p.setValueAtTime(v,now)}
  node.gain.setTargetAtTime(value,graph.context.currentTime,t)
 }
 function playable(d){
  if(!graph||document.hidden||quiet||!d||d.failed||!d.song||!volume())return false;
  if(d===next)return !!(d.intent&&playable(race));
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
  if(race)ramp(race.gain,live?bed(race):0,race.flag?.5:.09);
  if(sample)ramp(sample.gain,audition?volume()*sample.song.gain*.68:0,.045)
 }
 function dispose(d){
  d.media.pause();d.source?.disconnect();d.gain?.disconnect();
  d.media.removeAttribute('src');d.media.load();
  if(d.url)URL.revokeObjectURL(d.url)
 }
 function release(d,fade=.03){
  if(!d||d.dead)return;
  d.dead=true;
  if(!d.media)return;
  d.fetching?.abort();
  clearTimeout(d.timeout);
  ramp(d.gain,0,fade);
  setTimeout(()=>dispose(d),Math.round(4800*fade))
 }
 function fail(d){
  if(d.dead||d.failed)return;
  if(d===next){if(race)race.skip76=true;cancelNext();return}
  if(d===race){cancelNext();retire()}
  d.failed=true;d.intent=false;d.waiting=false;d.audible=false;
  d.fetching?.abort();
  clearTimeout(d.timeout);d.media?.pause();
  if(d===race&&!d.code&&d.choice==='mix'&&d.song){
   const missed=new Set(d.missed);missed.add(d.song.id);
   const possible=tracks.filter(t=>saved.has(t.id)&&!missed.has(t.id));
   if(possible.length){begin('',d.choice,possible,missed);return}
  }
  mix();
  if(d===sample)note('試聽未能播放，請檢查連線後再試。');
  if(d===race&&zone==='race')announce(offlineNow()?'沒有可播放的離線歌曲，已切回原配樂':'未能載入歌曲，已切回原配樂');
  refresh()
 }
 // Some embedded browsers and static servers do not expose a seekable
 // range on first load. Only an audition needs random access up front.
 async function seek(d,at){
  const m=d.media;
  d.at=at;
  if(!m?.readyState||d.fetching)return;
  if((d===sample||d===next)&&at>0&&!d.url&&!globalThis.NightLocal75&&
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
    if(d!==next)sync()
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
    if(d===next){segue(d);return}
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
   m.addEventListener('timeupdate',()=>{if(d===sample)counter();else if(d===race)tick()});
   m.addEventListener('error',()=>fail(d));
   m.addEventListener('ended',()=>{
    if(d.dead)return;
    if(d===sample){d.intent=false;d.audible=false;mix();refresh();return}
    if(d!==race)return;
    cancelNext();retire();d.skip76=false;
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
   if(d===next){fail(d);return}
   if(err?.name==='NotAllowedError'){
    clearTimeout(d.timeout);d.waiting=false;d.blocked=true;
    if(d===sample)note('請再按播放鍵開始試聽。');
    mix();refresh()
   }else fail(d)
  };
  try{d.blocked=false;d.media.play()?.catch(refused)}catch(err){refused(err)}
 }
 function sync(){
  if(!playable(race)){cancelNext();retire()}
  reconcile(race);reconcile(sample);mix()
 }
 function unlock(){if(race?.blocked||sample?.blocked)sync()}
 function mute(v){quiet=!!v;sync();refresh()}
 function scene(next){
  zone=next;
  if(next!=='race'&&next!=='pause'){
   cancelNext();retire();
   release(race,next==='finish'&&arranged()?.13:.03);race=null
  }
  sync()
 }
 function begin(code='',choice=preference(),pool,missed){
  cancelNext();retire();release(race);
  const d=race={code,choice,serial:0,at:0,missed};
  const choose=available=>{
   if(d!==race||d.dead)return;
   d.song=catalog.pick(code,choice,last,Math.random,available);
   if(d.song)last=d.song.id;
   else if(choice==='mix'){fail(d);return}
   sync()
  };
  // Use only explicit local downloads when offline. Story IDs always win.
  if(!code&&choice==='mix'&&offlineNow()&&!pool){
   scan().then(()=>choose(tracks.filter(t=>saved.has(t.id))))
  }else choose(pool)
 }
 // Two streaming decks. A standby deck never takes over until it actually
 // produces audio. Only the gain envelopes are automated, never the tempo.
 let next=null,tail=null,wake=0;
 const arranged=()=>settings().arrange76!==false;
 const bed=d=>volume()*d.song.gain*(d.code==='return43'?.38:.63)*(d.dynamics??1);
 function retire(){
  const t=tail;tail=null;
  if(t){clearTimeout(t.stop);dispose(t)}
 }
 function cancelNext(){
  clearTimeout(wake);wake=0;
  const n=next;next=null;
  if(n)release(n)
 }
 function envelope(node,level,up,seconds){
  const now=graph.context.currentTime,p=node.gain;
  const start=p.value;
  p.cancelScheduledValues(now);p.setValueAtTime(start,now);
  for(let i=1;i<=20;i++){
   const x=i/20,curve=up?Math.sin(x*Math.PI/2):Math.cos(x*Math.PI/2);
   p.linearRampToValueAtTime(level*curve,now+seconds*x)
  }
  node.target75=up?level:0
 }
 function segue(d){
  if(d!==next||!race||!playable(race))return;
  const old=race,plan=d.plan;
  if(!d.intent||d.media.seeking||d.media.readyState<2)return;
  if(d.at||Math.abs(d.media.currentTime-plan.into-(old.media.currentTime-plan.out))>.26){
   // A late seek or slow connection must not cut away from a good stream.
   old.skip76=true;cancelNext();return
  }
  next=null;clearTimeout(wake);clearTimeout(d.timeout);
  retire();
  race=d;last=d.song.id;tail=old;old.dead=true;
  clearTimeout(old.timeout);
  d.pending=false;d.audible=true;d.waiting=false;
  d.dynamics=old.dynamics;d.final=old.final;
  if(plan.type==='finish')d.final=true;
  const len=plan.fade;
  envelope(old.gain,old.gain.gain.value,false,len);
  envelope(d.gain,bed(d),true,len);
  old.stop=setTimeout(()=>{if(tail===old)retire()},len*1000+70);
  if(old.song!==d.song)announce('♫　'+d.song.title);
  mix()
 }
 function queue(plan,song){
  cancelNext();
  next={code:race.code,choice:race.choice,serial:0,at:plan.into,song,plan};
  create(next)
 }
 function planEnd(d){
  const edit=catalog.edits[d.song.id],m=d.media;
  const shuffle=!d.code&&d.choice==='mix';
  const pool=offlineNow()?tracks.filter(t=>saved.has(t.id)):tracks;
  const change=shuffle&&pool.some(t=>t.id!==d.song.id);
  if(!change&&edit&&!d.final){
   if(m.currentTime>=edit.out-6&&m.currentTime<=edit.out+.12)
    queue({type:'loop',out:edit.out,into:edit.into,fade:edit.fade},d.song);
   if(m.currentTime<edit.out+.12)return
  }
  const out=m.duration-3.3;
  if(out<4||m.currentTime<out-5||m.currentTime>out+.17)return;
  const song=change?catalog.pick('','mix',d.song.id,Math.random,pool):d.song;
  if(song)queue({type:'end',out,into:catalog.edits[song.id]?.start||0,fade:2.05},song)
 }
 function tick(){
  const d=race,m=d?.media;
  if(!m||!playable(d)||!arranged()||!d.audible||d.skip76||d.flag||m.paused||m.seeking||
     !Number.isFinite(m.duration)||!d.gain.gain.linearRampToValueAtTime)return;
  if(!next)planEnd(d);
  const n=next;
  if(!n||n.intent)return;
  const delta=m.currentTime-n.plan.out;
  if(delta<-.012){
   if(delta>-.6&&!wake)wake=setTimeout(()=>{wake=0;tick()},Math.max(10,-delta*1000-5));
   return
  }
  if(delta>.34){d.skip76=true;cancelNext();return}
  if(!n.media?.readyState||n.fetching||n.media.seeking)return;
  const expected=n.plan.into+Math.max(0,delta);
  if(Math.abs(n.media.currentTime-expected)>.055&&n.media.seekable.length)n.media.currentTime=expected;
  n.intent=true;reconcile(n)
 }
 function grid(){
  if(!race||!arranged())return;
  race.grid=true;race.dynamics=.055;mix()
 }
 function road(seconds,left,count,competition){
  const d=race;
  if(!d||!d.song||d.failed||d.flag||!arranged())return;
  // Open the mix on GO. The backing track and vocals keep their recorded pitch.
  if(d.grid){
   const mark=catalog.edits[d.song.id]?.launch;
   if(count>=-.9||!mark)d.grid=false;
   else if(d.media?.readyState&&d.media.seekable?.length&&d.media.seekable.end(0)>mark){
    d.grid=false;
    if(d.media.currentTime<mark+count-.2)d.media.currentTime=mark+count
   }
  }
  const gain=count<0?.57:1;
  if(d.dynamics!==gain){d.dynamics=gain;mix()}
  if(!competition||d.final||seconds<23||left>500||left<=0||!d.audible||!playable(d))return;
  d.final=true;
  const edit=catalog.edits[d.song.id],pos=d.media.currentTime;
  // Never cut out of a chorus, or jump again during an existing transition.
  if(!edit||next||tail||pos<20||pos>edit.finish-10||
     edit.choruses.some(([a,b])=>pos>=a-4&&pos<b))return;
  const bar=edit.beat*4;
  const out=edit.anchor+Math.ceil((pos+1.6-edit.anchor)/bar)*bar;
  queue({type:'finish',out,into:edit.finish,fade:edit.beat*1.5},d.song)
 }
 function flag(){
  if(!race||!arranged())return;
  cancelNext();race.flag=true;race.dynamics=.66;mix()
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
  if(!play&&sample){
   sample.intent=false;note('');sync();refresh();return
  }
  if(quiet||!volume()){
   note(quiet?'遊戲已靜音，按右上角「開啟音效」即可試聽。':'請先調高音樂音量。');return
  }
  // Keyboard activation inside the modal does not reach the game's document listener.
  if(!graph||graph.context.state==='suspended')globalThis.Sound?.unlock();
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
  el('arrange').textContent=panel.adaptive?'賽事編排':'原曲播放';
  el('arrange').setAttribute('aria-pressed',panel.adaptive);
  if(code)root.querySelector('[data-do=apply]').textContent=panel.paused&&race?.failed?'重試指定歌曲　›':'完成　›';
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
 function updateCache(){
  const b=el('cache');if(!b)return;
  const id=panel.track.id;
  const busy=saving.has(id),exists=saved.has(id);
  b.disabled=busy||exists||!!globalThis.NightLocal75;
  b.textContent=globalThis.NightLocal75?'已內置':busy?'儲存中…':exists?(usable?'已可離線':'已儲存'):'存至離線';
  for(const row of panel.root.querySelectorAll('[data-song]')){
   row.classList.toggle('stored78',!!globalThis.NightLocal75||usable&&saved.has(row.dataset.song))
  }
  const hint='已儲存，待遊戲離線包備妥。';
  if(exists&&!usable&&!el('note').textContent)note(hint);
  else if((!exists||usable)&&el('note').textContent===hint)note('')
 }
 async function offline(){
  const t=panel.track;
  if(saving.has(t.id)||saved.has(t.id))return;
  saving.add(t.id);updateCache();note('');
  try{
   const store=await caches.open(bank);
   const response=await fetch(file(t));
   if(response.status!==200||!response.headers.get('content-type')?.startsWith('audio/'))throw Error();
   await store.put(file(t),response);saved.add(t.id);await scan();
   if(panel?.track===t&&usable)note('此曲可離線播放。')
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
  if(save){
   if(old.adaptive!==arranged()){
    access.arrange(old.adaptive);
    if(race){cancelNext();race.dynamics=1;race.skip76=false}
   }
   if(!old.code)access.save(old.choice);
   if(old.paused&&race){
    if(race.failed)begin(race.code,race.code?race.choice:old.choice);
    else if(!race.code&&!old.code&&race.choice!==old.choice){
     // Switching shuffle to repeat on the current song must keep its cursor.
     if(race.song?.id===old.choice)race.choice=old.choice;
     else begin('',old.choice)
    }
   }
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
  panel={root,code,paused,track,choice,under,adaptive:arranged(),trigger:document.activeElement};
  root.innerHTML='<div class="deck75"><header><button data-do="cancel" aria-label="返回">‹　返回</button><h2>'+(code?'故事指定配樂':'賽事選曲')+'</h2><small>NIGHT PASS　/　SOUNDTRACK</small><button data-do="arrange" data-part="arrange" aria-label="自動銜接歌曲及衝線副歌"></button><button data-do="unmute" data-part="unmute">開啟音效</button></header>'+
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
   if(act==='arrange'){
    panel.adaptive=!panel.adaptive;
    note(panel.adaptive?'原速銜接段落，長途賽尾段可切入副歌。':'按原版次序播放全曲，保留自然結尾。');
    refresh()
   }
   if(act==='play')audition(undefined,!sample?.intent||sample.blocked);
   if(act==='first')audition(0);
   if(act==='hook')audition(panel.track.cue||0);
   if(act==='unmute'){access.unmute();audition()}
   if(act==='cache')offline();
   if(act==='cancel'||act==='apply')close(act==='apply')
  });
  el('volume').addEventListener('input',ev=>{
   access.level(+ev.target.value);
   if(volume()&&el('note').textContent==='請先調高音樂音量。')note('');
   sync();refresh()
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
  scan();
  sync();refresh();
  if(quiet)note('遊戲已靜音，可在右上角開啟音效。');
  else if(paused&&race?.failed)note(code?'歌曲未能載入，可在連線後重試。':'歌曲未能載入。套用選曲可再試。')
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
  globalThis.addEventListener?.('pagehide',()=>{cancelNext();retire();race?.media?.pause();sample?.media?.pause()});
  globalThis.addEventListener?.('pageshow',sync)
 }
 return {connect,attach,unlock,mute,scene,begin,open,close,route,caption,pauseText,current,credit,grid,road,flag,
  get visible(){return !!panel}}
})();
