// R62. This viewer owns only its clock and its DOM. The race is never stepped here.
const NightFinish62=(()=>{
 const clamp=x=>Math.min(1,Math.max(0,x));
 const rates=[0,1,.5,.25],labels=['漸慢','1×','0.5×','0.25×'];
 const views=['導播','追車','迎面','俯瞰'];
 // The automatic cut holds the final frame for the last 24% of the shot.
 // Scrubbing and frame steps are in recorded race time, not animation time.
 function progress(u){
  const a=clamp(u/.76);
  return a*(1.71-.71*a)
 }
 function position(s){
  const p=clamp(s);
  return .76*2*p/(1.71+Math.sqrt(1.71**2-2.84*p))
 }
 function create(seconds,duration){
  return {
   rate:0,view:0,u:0,paused:false,dirty:true,last:0,
   seconds:Math.max(seconds,.000001),duration,
   get s(){return progress(this.u)},
   seek(s){this.u=position(s);this.paused=true;this.dirty=true},
   toggle(now){
    if(this.paused&&this.s>=1-1e-8)this.u=0;
    this.last=now;this.paused=!this.paused;this.dirty=true
   },
   tick(now){
    if(this.paused)return false;
    const ms=Math.max(0,now-this.last);
    this.last=now;
    if(!this.rate){
     this.u=clamp(this.u+ms/this.duration);
     this.paused=this.u>=1
    }else{
     const s=this.s+ms*rates[this.rate]/(1000*this.seconds);
     this.u=position(s);
     this.paused=s>=1
    }
    this.dirty=true;
    return this.paused
   }
  }
 }
 // Fixed cuts track the player's car. Bias high shots towards a close opponent,
 // then gently let it leave the frame. Use the road's own local coordinates.
 function angle(view,p,bot,roadWidth,side,lite){
  if(!view)return null;
  const lane=clamp((roadWidth-.48)/3.6)*3.6;
  const gap=bot?bot.s-p.s:0;
  const weight=bot&&bot.finishTime==null ? .5*clamp((12-Math.abs(gap))/6) : 0;
  const mid=p.x+weight*((bot?.x??p.x)-p.x);
  if(view===1)return [[p.s-6.9,p.x*.82+side*lane*.29,lite?1.9:1.16],
   [p.s+1.4,p.x,.64],39];
  if(view===2)return [[p.s+6.65,side*lane*.94,lite?2.06:1.12],
   [p.s+.2,p.x,.62],41];
  const s=p.s+gap*weight;
  return [[s-(lite?9.2:5.3),mid*.48-side*lane*.32,lite?4.15:11.8],
   [s+.3,mid,.28],lite?49:55]
 }
 // The array is ordered and can contain unevenly spaced samples. Step to the
 // adjacent captured pose even from the middle of an interpolated interval.
 function adjacent(times,s,dir){
  if(dir<0){
   for(let i=times.length-1;i>=0;i--)if(times[i]<s-1e-7)return times[i];
   return 0
  }
  return times.find(t=>t>s+1e-7)??1
 }
 // Find the last real change in running order, not just two similar
 // split times. Never count a clamped finisher, a ghost or a team-mate
 // as an overtake. A solo run can still have a braking or impact marker.
 function highlight(frames,end,seconds,team){
  let cross,close,impact,brake,last,previous;
  const start=end-seconds;
  const cue=(time,label)=>({s:clamp((time-start)/seconds),label});
  for(const f of frames){
   const {time,p,bot}=f;
   if(time>=start&&time<=end){
    if(previous&&p.hit>previous.p.hit)impact=cue(time,'碰撞');
    if(p.brake>=.4&&(!brake||p.brake>brake.amount))brake={...cue(time,'重煞'),amount:p.brake};
    if(bot&&!bot.g20ghost&&bot.finishTime==null){
     const gap=p.s-bot.s;
     if(!team&&last&&last.gap*gap<0){
      const alpha=last.gap/(last.gap-gap);
      const at=last.time+(time-last.time)*alpha;
      cross=cue(at,gap>0?'超前':'被超前')
     }
     if(gap!==0)last={gap,time};
     if(Math.abs(gap)<3.8&&(!close||Math.abs(gap)<close.distance))
      close={...cue(time,'並排'),distance:Math.abs(gap)}
    }else last=null
   }
   previous=f
  }
  return cross||impact||close||brake||null
 }
 const glyphs={
  play:'M8 4 20 12 8 20Z',pause:'M7 5h3v14H7zm7 0h3v14h-3z',
  again:'M4 11a8 8 0 1 1 1 5M4 5v6h6',
  prev:'M5 5v14M19 5 9 12l10 7Z',next:'M19 5v14M5 5l10 7-10 7Z',
  shot:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  clear:'M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5',
  cam:'M2 6h13v12H2zM15 10l7-4v12l-7-4'
 };
 function icon(name){
  return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(['play','pause'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="'+glyphs[name]+'"/></svg>'
 }
 function btn(key,label,body){
  return '<button type="button" data-a="cut'+key+'" aria-label="'+label+'" title="'+label+'">'+body+'</button>'
 }
 function mount(root,frames,end,seconds,duration,route,side,draw,photo,sound,team){
  const c=create(seconds,duration);
  const times=frames.map(f=>1-(end-f.time)/c.seconds).filter(t=>t>0&&t<1);
  times.unshift(0);times.push(1);
  const mark=highlight(frames,end,c.seconds,team);
  c.side=side;
  root.classList.add('cut62');
  const $=q=>root.querySelector(q);
  const done=$('.npFilmSkip');
  root.insertAdjacentHTML('beforeend',`
   <header class="cutHeader"><strong>終段重播</strong><span></span>
    ${btn('Clear','隱藏介面，輕觸畫面還原',icon('clear'))}
    ${btn('Save','儲存無介面相片',icon('shot'))}
   </header>
   <div class="cutNotice" role="status"></div>
   <div class="cutInfo">
    <b class="cutKph num"></b><small>km/h</small><b class="cutGear"></b>
    <span>油門<i><u></u></i></span><span>煞車<i><u></u></i></span>
    <strong class="cutMetres"></strong>
    ${mark?btn('Jump','跳至'+mark.label,'<em></em>'+mark.label):''}
   </div>
   <footer class="cutBar">
    ${btn('Prev','上一格',icon('prev'))}${btn('Play','暫停',icon('pause'))}${btn('Next','下一格',icon('next'))}
    <div class="cutSeek" role="slider" aria-label="重播時間" aria-valuemin="0" aria-valuemax="100" tabindex="0"><div><i></i><b></b></div></div>
    <output class="cutTime num"></output>
    ${btn('Rate','切換播放速度',labels[0])}${btn('View','切換鏡頭',icon('cam')+'<span>'+views[0]+'</span>')}
   </footer>`);
  $('.cutHeader span').textContent=route;
  $('.cutHeader').append(done);
  const seek=$('.cutSeek'),bar=seek.querySelector('i'),head=seek.querySelector('b');
  if(mark){
   const marker=document.createElement('em');
   marker.style.left=100*mark.s+'%';seek.firstElementChild.append(marker)
  }
  const play=$('[data-a=cutPlay]'),rate=$('[data-a=cutRate]'),view=$('[data-a=cutView] span');
  const time=$('.cutTime'),speed=$('.cutKph'),gear=$('.cutGear'),metres=$('.cutMetres');
  const [gas,brake]=root.querySelectorAll('.cutInfo u'),notice=$('.cutNotice');
  let prior='',pointer=null,noticeID;
  function update(p,left){
   const s=c.s,remaining=(1-s)*c.seconds;
   const type=c.paused?s>=1-1e-8?'again':'play':'pause';
   if(type!==prior){
    prior=type;play.innerHTML=icon(type);
    play.title=({again:'由頭重播',play:'播放',pause:'暫停'})[type];
    play.setAttribute('aria-label',play.title);
    root.classList.toggle('still62',c.paused)
   }
   speed.textContent=Math.round(p.speed);
   gear.textContent=p.gear+' 檔';
   gas.style.transform='scaleX('+clamp(p.throttle||0)+')';
   brake.style.transform='scaleX('+clamp(p.brake||0)+')';
   metres.textContent=left>.01?'距終點 '+Math.ceil(left)+' m':'衝線';
   time.textContent=(remaining<.0005?'':'−')+remaining.toFixed(3)+' s';
   bar.style.transform='scaleX('+s+')';head.style.left=s*100+'%';
   seek.setAttribute('aria-valuenow',(s*100).toFixed(2));
   seek.setAttribute('aria-valuetext',remaining<.0005?'衝線':'衝線前 '+remaining.toFixed(3)+' 秒');
   view.textContent=views[c.view];
   rate.textContent=labels[c.rate];
   c.dirty=false
  }
  function pauseAt(s){c.seek(s);sound(false)}
  function message(text){
   clearTimeout(noticeID);notice.textContent=text;
   noticeID=setTimeout(()=>notice.textContent='',2100)
  }
  function command(key){
   const now=performance.now();
   switch(key){
    case 'cutPlay':c.toggle(now);sound(!c.paused);break;
    case 'cutJump':if(mark){pauseAt(mark.s);if(c.view===0)c.view=3}break;
    case 'cutPrev':case 'cutNext':pauseAt(adjacent(times,c.s,key==='cutNext'?1:-1));break;
    case 'cutRate':c.rate=(c.rate+1)%rates.length;c.last=now;
     if(c.rate&&c.s>=1-1e-8)pauseAt(1);
     break;
    case 'cutView':c.view=(c.view+1)%views.length;break;
    case 'cutClear':root.classList.toggle('clear62');break;
    case 'cutSave':
     c.paused=true;sound(false);
     try{draw(c.u,0);photo();message('已送出相片下載')}
     catch{message('未能下載，請隱藏介面後截圖')}
     return;
    default:return
   }
   c.dirty=true
  }
  function scrub(e){
   if(e.pointerId!==pointer)return;
   const box=seek.firstElementChild.getBoundingClientRect();
   pauseAt(box.width>=box.height?(e.clientX-box.left)/box.width:(e.clientY-box.top)/box.height)
  }
  seek.addEventListener('pointerdown',e=>{
   if(pointer!==null||e.button!==0)return;
   pointer=e.pointerId;seek.setPointerCapture(pointer);scrub(e)
  });
  seek.addEventListener('pointermove',scrub);
  seek.addEventListener('lostpointercapture',e=>{if(pointer===e.pointerId)pointer=null});
  root.addEventListener('click',e=>{
   if(e.target===root&&root.classList.contains('clear62'))command('cutClear')
  });
  function key(e){
   if(e.altKey||e.metaKey||e.ctrlKey)return false;
   if(e.code==='Enter'&&e.target?.closest?.('button'))return true;
   const action=({Space:'cutPlay',KeyC:'cutView',KeyH:'cutClear',ArrowLeft:'cutPrev',
    ArrowRight:'cutNext',KeyP:'cutPlay'})[e.code];
   if(!action&&!['Home','End'].includes(e.code))return false;
   e.preventDefault();
   if(!action)pauseAt(e.code==='End'?1:0);
   else if(!e.repeat||action==='cutPrev'||action==='cutNext')command(action);
   return true
  }
  return Object.assign(c,{update,command,key})
 }
 function download(canvas,fx,route){
  const frame=document.createElement('canvas');
  frame.width=canvas.width;frame.height=canvas.height;
  const ctx=frame.getContext('2d',{alpha:false});
  ctx.drawImage(canvas,0,0);ctx.drawImage(fx,0,0,frame.width,frame.height);
  const link=document.createElement('a');
  link.download='NightPass-Finish-'+route+'-'+Date.now()+'.jpg';
  link.href=frame.toDataURL('image/jpeg',.96);
  if(!link.href.startsWith('data:image/'))throw Error('Frame unavailable');
  document.body.append(link);link.click();link.remove()
 }
 return {create,progress,position,angle,adjacent,highlight,mount,download}
})();
