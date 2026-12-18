// R63. Record delivered animation intervals with a monotonic clock. Rendering
// and counters are separate from the race clock, career and leaderboard code.
const NightRoadTest63=(()=>{
 const qNames=['省電','平衡','細緻'];
 const scenes=[
  {name:'日間追車',wet:false,cam:0,mirror:false},
  {name:'雨夜車廂',wet:true,cam:3,mirror:false},
  {name:'雨夜車廂＋後視鏡',wet:true,cam:3,mirror:true}
 ];
 const route=(long,i)=>({...scenes[long?2:i],at:long?5:3430,seconds:long?300:20});
 const clock=ms=>[Math.floor(ms/60000),Math.floor(ms/1000)%60].map(v=>String(v).padStart(2,'0')).join(':');
 const fmt=n=>n<30&&n>=29.95?'<30':n.toFixed(1);
 // Upper-bound histogram with 1 ms bins. The mean includes the entire
 // duration of any long frame, even if the game limits its physics step.
 function counter(){
  const bins=new Uint32Array(2002);
  let count=0,elapsed=0,late=0,peak=0;
  return {
   add(ms){
    if(!Number.isFinite(ms)||ms<=0)return;
    count++;elapsed+=ms;
    if(ms>50.001)late++;
    bins[Math.min(2001,Math.ceil(ms-1e-6))]++;
    peak=Math.max(peak,ms)
   },
   read(){
    let p95=0,found=0;
    while(p95<2001&&found+bins[p95]<count*.95)found+=bins[p95++];
    return {frames:count,elapsed,fps:elapsed?1000*count/elapsed:0,p95,late,peak}
   }
  }
 }
 function timer(long){
  const total=long?300000:20000;
  let start=null,elapsed=0,windowMs=0,windowFrames=0,fps=null;
  let all=counter(),minutes=Array.from({length:long?5:1},counter);
  const samples=[];
  return {
   resetClock(){start=null;windowMs=windowFrames=0;fps=null},
   sample(now){
    if(start===null){start=now;return null}
    const dt=now-start;
    if(dt<=0||!Number.isFinite(dt)||elapsed>=total)return null;
    start=now;
    all.add(dt);
    minutes[Math.min(minutes.length-1,Math.floor(elapsed/60000))].add(dt);
    elapsed+=dt;windowMs+=dt;windowFrames++;
    const refresh=windowMs>=500||elapsed>=total;
    if(refresh){
     fps=windowFrames*1000/windowMs;
     if(samples.length>=42)samples.shift();
     samples.push(fps);
     windowMs=windowFrames=0
    }
    return {elapsed:Math.min(elapsed,total),dt,fps,refresh,done:elapsed>=total,samples}
   },
   result(){return {...all.read(),minutes:minutes.map(b=>b.read())}}
  }
 }
 const header=(title,back='返回')=>'<header><button data-a="roadBack63" class="back63"><span aria-hidden="true">‹</span>'+back+'</button><h2>'+title+'</h2><small>DE KEE　 /　ROAD TEST</small></header>';
 const button=(action,label,kind='')=>'<button data-a="road'+action+'63" class="'+kind+'">'+label+'</button>';
 const device=r=>[r.lite?'簡化畫面':'WebGL 2',qNames[r.quality],r.width+' × '+r.height].join('　·　');
 const labels=['第一分鐘','第二分鐘','第三分鐘','第四分鐘','第五分鐘'];
 function rows(report){
  return report.long?report.stats[0].minutes.map((v,i)=>[labels[i],v]):
   report.stats.map((v,i)=>[scenes[i].name,v])
 }
 function advice(r){
  const worst=Math.min(...rows(r).map(([,s])=>s.fps));
  if(rows(r).some(([,s])=>!s.frames))return '部分時段未能錄得畫格，請重新試跑。';
  const mirror=!r.long&&r.stats[1].fps>=30&&r.stats[2].fps<30;
  if(mirror)return '雨夜開鏡後低於 30 FPS。可在駕駛設定關閉車內後視鏡，再試同一路段。';
  if(worst<30)return r.quality?'有路段低於 30 FPS。建議把畫質調低一級，再用同一畫面尺寸試跑。':
   '部分路段低於 30 FPS。可試用追車視角，減少車廂及後視鏡的繪圖負擔。';
  if(rows(r).some(([,s])=>s.p95>50))return '平均達 30 FPS，仍有一段畫面較慢。可把畫質調低一級再比較。';
  return '各段平均均達 30 FPS。可保留目前畫質，實際對賽會隨車況及視角變化。'
 }
 function reportText(r){
  const rowsText=rows(r).map(([name,s])=>name+'　'+fmt(s.fps)+' FPS　P95 '+(s.p95>2000?'>2000':s.p95)+' ms　超過 50 ms 共 '+s.late+' 幀');
  return ['港山夜行 '+r.version+'　'+(r.long?'5 分鐘雨夜長跑':'60 秒分段測試'),device(r),
   '固定解像度 · T24 · 大帽山',...rowsText,advice(r)].join('\n')
 }
 function readings(r){
  return rows(r).map(([name,s],i)=>'<tr><th scope="row"><span>0'+(i+1)+'</span>'+name+'</th><td><i style="width:'+Math.min(100,s.fps/60*100)+'%"></i><b>'+fmt(s.fps).replace('<','&lt;')+'</b></td><td>'+(s.p95>2000?'&gt;2000':s.p95)+' ms</td><td>'+s.late+'</td></tr>').join('')
 }
 function mount(host,api){
  let mode='menu',index=0,long=false,pass=0,quality=api.quality;
  let current=null,meter=null,stage=null,stats=[],meta=null,phase=0,warm=0,frames=0,last=null,paused=false;
  let live=null,line=null,stat=null,remaining=null,dist=null,report=api.history();
  const $=name=>host.querySelector(name);
  const set=(cls,html)=>{host.className='rt63 '+cls;host.innerHTML=html};
  function release(){
   pass++;paused=false;current=null;meter=null;
   api.release()
  }
  function menu(error=''){
   mode='menu';release();
   set('setup63',header('效能試跑')+`
    <main>
     <div class="track63"><small>TAI MO SHAN　 /　T24</small><h1>大帽山<span>自動試跑</span></h1>
      <p>選擇試跑畫質。測試期間鎖定解像度，<br>不會更改駕駛設定或寫入比賽成績。</p>
      <div class="quality63" aria-label="試跑畫質">${qNames.map((name,i)=>button('Q'+i,name,i===quality?'chosen63':'')).join('')}</div>
     </div>
     <div class="plans63">
      ${button('Quick','<strong>60<small> 秒</small></strong><span>三段比較<small>日間追車、雨夜車廂、雨夜開鏡</small></span><b>›</b>','go63')}
      ${button('Long','<strong>5<small> 分鐘</small></strong><span>雨夜長跑<small>開啟後視鏡，逐分鐘比較</small></span><b>›</b>')}
     </div>
    </main>
    <footer><span role="status">${error||'結果只留在本頁。預熱和暫停時間不計入成績。'}</span>${report?button('Last','上次結果'):''}</footer>`);
   host.querySelectorAll('.quality63 button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===quality)))
  }
  function summary(){
   mode='summary';release();
   const r=report;
   set('summary63'+(r.long?' five63':''),header('試跑結果','選擇試跑')+`
    <main>
     <div class="device63"><strong>${r.long?'雨夜長跑　／　5 分鐘':'三段比較　／　60 秒'}</strong><span>${device(r)}</span></div>
     <table><thead><tr><th>大帽山　／　T24</th><th>平均 FPS</th><th>P95 幀時間</th><th>逾 50 ms</th></tr></thead><tbody>${readings(r)}</tbody></table>
     <div class="legend63">P95 代表 95% 畫格所需時間不超過此值，愈低愈順暢。最右欄是超過 50 毫秒的畫格數。</div>
    </main>
    <footer><span role="status">${advice(r)}</span>${button('Copy','複製結果')}${button('Exit','完成','go63')}</footer>`)
  }
  function interrupt(text,reset=false){
   if(!['warm','running','loading'].includes(mode))return;
   if(reset){menu(text);return}
   if(paused)return;
   paused=true;api.quiet();
   host.insertAdjacentHTML('beforeend','<div class="break63"><strong>試跑暫停</strong><p>'+text+'</p><div>'+button('Cancel','結束試跑')+button('Resume','繼續','go63')+'</div></div>')
  }
  function resume(){
   if(!paused||document.hidden)return;
   paused=false;$('.break63')?.remove();
   meter?.resetClock();last=null;
   if(mode==='warm'){frames=0;warm=0}
   api.sound()
  }
  function failed(e){
   console.error('Road test interrupted',e);
   menu('試跑中斷。請調低畫質或重新載入遊戲再試。')
  }
  async function begin(){
   const token=++pass;
   mode='loading';paused=false;stage=route(long,index);
   set('loading63','<div><small>ROAD TEST　 /　'+(index+1)+'</small><h2>'+stage.name+'</h2><p>準備路段中…</p>'+button('Cancel','取消')+'</div>');
   try{
    const prepared=await api.prepare(stage,quality,()=>token===pass);
    if(token!==pass)return;
    current=prepared;
    const {width,height,lite}=current;
    if(!index)meta={width,height,lite,quality,long,version:api.version};
    else if(width!==meta.width||height!==meta.height||lite!==meta.lite)return menu('畫面尺寸已更改，請重新試跑。');
    const hold=paused||document.hidden;
    paused=false;meter=timer(long);mode='warm';frames=0;warm=0;last=null;
    set('drive63'+(stage.cam===3?' inside63':''),`
     <div class="measure63">
      <small>${long?'05 MIN':('0'+(index+1)+' / 03')}　·　${stage.name}</small>
      <div><b class="fps63">–</b> FPS</div>
      <svg viewBox="0 0 164 32" aria-hidden="true"><path d="M0 16h164"/><polyline points=""/></svg>
      <span class="resolution63">${width} × ${height}　${lite?'簡化':'3D'}</span>
     </div>
     <div class="watch63"><strong>預熱中</strong><span></span></div>
     <button data-a="roadPause63" class="stop63" aria-label="暫停試跑">Ⅱ　暫停</button>
     <div class="progress63"><i></i></div>`);
    live=$('.progress63 i');line=$('polyline');stat=$('.fps63');remaining=$('.watch63 strong');dist=$('.watch63 span');
    if(hold)interrupt('返回遊戲後可繼續。');else api.sound()
   }catch(e){if(token===pass)failed(e)}
  }
  function draw(now){
   if(paused||!(mode==='warm'||mode==='running'))return;
   if(document.hidden)return interrupt('返回遊戲後可繼續。');
   try{
    if(!current.validSize())return menu('畫面尺寸已更改，請重新試跑。');
    if(mode==='warm'){
     current.draw(0,0,true);
     if(last!==null)warm+=Math.max(0,now-last);
     last=now;frames++;
     if(warm>=1500&&frames>=4){
      mode='running';remaining.textContent=clock(stage.seconds*1000);
      meter.resetClock()
     }
     return
    }
    const tick=meter.sample(now);
    if(!tick){current.draw(phase,0,false);return}
    phase=tick.elapsed;
    const metres=current.draw(phase,tick.dt,false);
    if(tick.refresh){
     stat.textContent=fmt(tick.fps);
     remaining.textContent=clock(Math.ceil((stage.seconds*1000-phase)/1000)*1000);
     dist.textContent=Math.round(metres)+' m';
     live.style.transform='scaleX('+phase/(stage.seconds*1000)+')';
     line.setAttribute('points',tick.samples.map((v,i,a)=>(164-4*(a.length-1-i))+','+(32-Math.min(32,v*32/60)).toFixed(1)).join(' '))
    }
    if(!tick.done)return;
    stats.push(meter.result());phase=0;
    if(!long&&++index<3){begin();return}
    report={...meta,stats};api.remember(report);summary()
   }catch(e){failed(e)}
  }
  function leave(){
   mode='exit';release();api.leave()
  }
  function back(){
   if(mode==='summary'&&$('.break63'))return $('.break63').remove();
   if(mode==='menu')return leave();
   if(mode==='summary'||paused||mode==='loading')return menu();
   interrupt('暫停時間不會計入結果。')
  }
  async function copy(){
   const output=$('footer span'),text=reportText(report);
   try{await navigator.clipboard.writeText(text);output.textContent='已複製試跑結果。'}
   catch{
    if(!output.isConnected)return;
    host.insertAdjacentHTML('beforeend','<div class="break63"><strong>長按複製結果</strong><textarea readonly aria-label="試跑結果"></textarea>'+button('Dismiss','返回')+'</div>');
    const area=$('textarea');area.value=text;area.focus();area.select()
   }
  }
  function act(key){
   if(key==='roadBack63')return back();
   if(key==='roadCancel63')return menu();
   if(key==='roadResume63')return resume();
   if(key==='roadPause63')return interrupt('暫停時間不會計入結果。');
   if(mode==='menu'){
    if(key==='roadLast63'&&report)return summary();
    if(/^roadQ[0-2]63$/.test(key)){quality=+key[5];return menu()}
    if(key==='roadQuick63'||key==='roadLong63'){
     long=key==='roadLong63';stats=[];index=0;phase=0;return begin()
    }
   }
   if(mode==='summary'){
    if(key==='roadCopy63')return copy();
    if(key==='roadDismiss63')return $('.break63')?.remove();
    if(key==='roadExit63')return leave()
   }
  }
  menu();
  return {draw,back,act,interrupt,resize(){interrupt('畫面尺寸已更改，請重新試跑。',true)}}
 }
 return {mount,route,counter,timer,advice,reportText}
})();
