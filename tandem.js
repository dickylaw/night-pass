// Chuen Lung. Race physics has no synthetic opponent. The other car is a
// read-only recording and cannot push the player, rubber-band or set a PB.
const NightTandem57=(()=>{
 const start=3260,end=4260,lead=1.2,swapStart=3842,points=[3500,3680,4060],names=['入村','茶樓','闊路'];
 const key='np.tandem57.',round=n=>Math.round(n*1000)/1000,secs=t=>t.toFixed(2)+' s';
 const frame=(p,t)=>[round(t),round(p.s),round(p.x),round(p.v),round(p.yaw),round(p.steer),round(p.brake)];
 function valid(a){
  if(!a||!Array.isArray(a.frames)||a.frames.length<4||a.frames.length>2050||
    !Number.isInteger(a.hit)||a.hit<0||a.hit>1000||!['follow','swap'].includes(a.plan))return false;
  const rows=a.frames;
  const good=rows.every((row,i)=>{
   if(!Array.isArray(row)||row.length!==7||!row.every(Number.isFinite))return false;
   const [t,s,x,v,y,w,b]=row,prev=rows[i-1];
   return t<=120&&s<=end&&Math.abs(x)<15&&v>=0&&v<110&&Math.abs(y)<5&&Math.abs(w)<5&&Math.abs(b)<3&&
    (i===0?t===0&&s===start:t>prev[0]&&s>=prev[1]&&s-prev[1]<=.15+110*(t-prev[0]))
  });
  return good&&rows.at(-1)[1]===end&&rows.at(-1)[0]===a.time&&
   Array.isArray(a.gates)&&a.gates.length===3&&a.gates.every((t,i)=>Number.isFinite(t)&&t>(a.gates[i-1]||0)&&t<a.time&&Math.abs(t-at(rows,points[i],1,0))<.08)
 }
 function read(id){
  try{const v=localStorage.getItem(key+id);return v&&v.length<180000?JSON.parse(v):null}catch{return null}
 }
 function write(id,value){
  try{localStorage.setItem(key+id,JSON.stringify(value));return true}catch{return false}
 }
 function session(){
  const first=read('run'),ok=valid(first);
  return {plan:ok?first.plan:'follow',first:ok?first:null,saved:ok,bestSaved:true,result:null}
 }
 // Time -> position for playback, distance -> time for the live gap.
 function at(rows,value,index,out){
  let l=0,h=rows.length-1;
  while(l+1<h){let m=(l+h)>>1;if(rows[m][index]<value)l=m;else h=m}
  const a=rows[l],b=rows[h],f=Math.min(1,Math.max(0,(value-a[index])/(b[index]-a[index]||1)));
  if(out!=null)return a[out]+(b[out]-a[out])*f;
  return a.map((n,i)=>n+(b[i]-n)*f)
 }
 function pose(run,race){
  const p=race.bot;
  if(!p)return;
  const t=race.time+lead,[,s,x,v,yaw,steer,brake]=at(run.first.frames,t,0);
  Object.assign(p,{s,x,v,yaw,steer,brake,speed:v*3.6,spinDistance:s-start,rpm:1200+v*90,
   g20ghost:true,finishTime:t>=run.first.time?run.first.time:null})
 }
 function begin(state,race,second){
  const run={plan:state.plan,first:second?state.first:null,frames:[],gates:[],checks:[],swapped:false,
   prev:frame(race.p,0),lastGhost:null,feedback:'',until:0};
  if(second){pose(run,race);run.lastGhost={s:race.bot.s,x:race.bot.x}}
  else run.frames.push(run.prev);
  return run
 }
 function step(run,race){
  const {p,bot,time}=race,cur=frame(p,time),prev=run.prev;
  const frac=d=>(d-prev[1])/Math.max(.000001,cur[1]-prev[1]);
  const when=d=>round(prev[0]+frac(d)*(cur[0]-prev[0]));
  if(bot){
   pose(run,race);
   const old=run.lastGhost,a=old.s-prev[1],b=bot.s-cur[1];
   if(run.plan==='swap'&&a>0&&b<=0){
    const f=a/(a-b),s=prev[1]+f*(cur[1]-prev[1]);
    const dx=prev[2]-old.x+f*(cur[2]-prev[2]-bot.x+old.x);
    if(s>=swapStart&&s<=points[2]&&Math.abs(dx)>=1.8){
     run.swapped=true;run.feedback='接力成功　帶到闊路尾';run.until=time+1.2
    }
   }
   old.s=bot.s;old.x=bot.x
  }
  const i=run.gates.length;
  if(i<3&&cur[1]>=points[i]){
   const t=when(points[i]);
   run.gates.push(t);
   if(bot){
    const gap=round(t+lead-run.first.gates[i]),swap=run.plan==='swap'&&i===2;
    const ok=swap?run.swapped&&gap<=-.1&&gap>=-2.2:gap>=.2&&gap<=2.2;
    run.checks.push({gap,ok});
    run.feedback=names[i]+(ok?'  ✓  ':'  ×  ')+gapText(gap);run.until=time+1.6
   }
  }
  run.prev=cur;
  const finish=cur[1]>=end;
  if(time>=120&&(!finish||when(end)>120))return 'timeout';
  if(!bot){
   const rows=run.frames;
   if(finish){
    const f=frac(end),last=prev.map((n,j)=>round(n+(cur[j]-n)*f));
    last[1]=end;
    if(last[0]<=rows.at(-1)[0])rows.pop();
    rows.push(last)
   }else if(cur[0]-rows.at(-1)[0]>=.065)rows.push(cur)
  }
  if(finish){run.time=when(end);run.hit=p.hit;return 'finish'}
 }
 const gapText=gap=>(gap>=0?'落後 ':'領先 ')+secs(Math.abs(gap));
 function best(plan){
  const v=read(plan);
  return v&&Number.isFinite(v.total)&&v.total>0&&v.total<=5000&&[1,2,3].includes(v.rank)?v:null
 }
 function complete(state,run){
  if(!run.first){
   const {frames,plan,time,hit,gates}=run;
   state.first={frames,plan,time,hit,gates};state.result=null;
   state.saved=valid(state.first)&&write('run',state.first);
   return
  }
  const {checks,first,plan,time,swapped}=run,hit=run.hit+first.hit,total=round(first.time+time+hit*2);
  const n=checks.filter(g=>g.ok).length;
  const rank=n===3&&!hit&&total<=80?3:n>=2&&total<=90?2:n>=1&&total<=105?1:0;
  const old=best(plan),pb=rank>0&&(!old||rank>old.rank||rank===old.rank&&total<old.total);
  state.bestSaved=!pb||write(plan,{total,rank});
  state.result={time,hit,total,checks,n,rank,swapped,pb}
 }
 function cue(run,race,auto){
  const {p,bot,time}=race,s=p.s,i=run.gates.length;
  if(time<1.8)return bot?'跟住阿翔車影　遲 0.2–2.2 秒過門':'第一轉　記錄走線中';
  if(time<run.until)return run.feedback;
  if(p.speed<5)return '㩒住右邊油門起步';
  if(i===3)return '衝線　'+Math.ceil(end-s)+' m';
  if(run.plan==='swap'&&i===2&&s>=3750){
   if(!bot&&s<3910)return auto?'靠左　輕煞留位畀阿婷':'靠左　直路收油三秒';
   if(bot&&!run.swapped)return s<swapStart?(at(run.first.frames,3940,1,2)>.65?'靠左':'靠右')+'　仲有 '+Math.ceil(swapStart-s)+' m 先接力':'分線超前　餘 '+Math.ceil(points[2]-s)+' m';
   return bot?'保持領先　最多 2.2 秒':'畀油加速　守住走線'
  }
  const distance=Math.ceil(points[i]-s);
  if(!bot)return names[i]+'　'+distance+' m　／　保持節奏';
  const gap=time+lead-at(run.first.frames,s,1,0);
  return names[i]+'　'+distance+' m　'+(gap<.2?'收油讓位':gap>2.2?'追近啲':'保持車距')+'　'+(gap>=0?'慢 ':'快 ')+Math.abs(gap).toFixed(1)+' s'
 }
 const entry=()=>'<button class="tdEntry" data-a="tdOpen"><span>雙車挑戰</span><b>川龍拍檔</b><i>›</i></button>';
 const ranks=['完賽','銅牌','銀牌','金牌'];
 function advice(state,auto){
  const {first,plan,result:r}=state;
  if(r){
   if(r.rank===3)return '阿婷　「頭先嗰轉，連我收油你都估到。再快半秒，得唔得？」';
   if(r.hit)return '阿婷　「撞一次罰兩秒。入彎早啲收，出彎先畀油。」';
   const failed=r.checks.findIndex(g=>!g.ok);
   if(failed===2&&plan==='swap')return r.swapped?(r.checks[2].gap< -2.2?'阿翔　「過咗我就唔好走咁遠，留返盞尾燈畀我睇。」':'阿翔　「過咗我仲要帶多一段，去到闊路尾先收油。」'):'阿婷　「闊路嗰度要分開兩條線，第一轉記住留位。」';
   if(failed>=0)return '阿婷　「'+names[failed]+(r.checks[failed].gap<.2?'嗰度跟得太貼，早少少收油。」':'嗰度甩咗，上一個彎早啲畀油試吓。」');
   return '阿婷　「三度都啱拍。今次試吓兩轉加埋，壓入八十秒？」'
  }
  if(first&&plan==='swap'){
   const lane=at(first.frames,3940,1,2);
   return lane<-.65?'阿翔　「我留咗右邊畀你。等到闊路先過我，唔使急。」':
    lane>.65?'阿翔　「我行咗右邊，你出彎靠左。到闊路先過我。」':
    '阿翔　「頭先行得太出。你試吓貼右過，唔夠位我就再跑一次。」'
  }
  if(plan==='swap')return '阿婷　「過咗茶樓嗰個右彎，靠左'+(auto?'輕輕踩一腳煞車':'收三秒油')+'，畀我上嚟。」';
  return first?'阿翔　「到你揸喇。認住我架車，隔一秒跟我過就啱。」':
   '阿婷　「你平時成日話我走得快。今次你行頭，我睇吓跟唔跟得切。」'
 }
 function menu(state,auto,notice=''){
  const {plan,first,result:r}=state,swap=plan==='swap',pb=best(plan);
  const btn=(id,label,cls='')=>'<button data-a="td'+id+'" class="'+cls+'">'+label+'</button>';
  const car=(id,name,t)=>'<div class="tdCar"><img alt="" src="./assets/np85/icons/'+(id?'ting':'sho')+'-serious.webp"><div><b>'+name+'</b><span>'+(t?secs(t):id?'後發 1.2 s':'領放')+'</span></div></div>';
  const podium=r?'<div class="tdScore"><strong>'+ranks[r.rank]+'</strong><b>'+secs(r.total)+'</b><small>碰撞 +'+r.hit*2+' s</small></div>':'';
  const options=r?'<div class="tdChecks">'+r.checks.map(({gap,ok},i)=>'<span class="'+(ok?'yes':'')+'">'+(ok?'✓ ':'× ')+names[i]+'<b>'+gapText(gap)+'</b></span>').join('')+'</div>':
   '<div class="tdPlans">'+btn('Follow','一前一後',!swap?'sel':'')+btn('Swap','交換領放',swap?'sel':'')+'</div>';
  const note=notice||(!state.bestSaved?'儲存空間不足，今次成績只留在畫面。':first&&!state.saved?'車影只保留至關閉遊戲，請先跑第二轉。':
   r?.pb?'刷新個人最佳　／　'+ranks[pb.rank]+'　'+secs(pb.total):
   pb?'個人最佳　'+ranks[pb.rank]+'　'+secs(pb.total):first?'第一轉車影已儲存在本機':'單人雙車　／　不影響故事進度');
  const rules=swap?'頭兩門跟後 0.2–2.2 秒，闊路分線超車。第三門領先 0.1–2.2 秒。':'第二轉跟住第一轉嘅車影，三道門都遲 0.2–2.2 秒過。';
  return '<section class="td57 enter"><div class="tdTop">'+btn('Home','‹　首頁')+(r?btn('Plan','轉戰術','tdChange'):'')+'<span>大帽山　／　川龍下山　　1.00 KM × 2</span></div>'+
   '<div class="tdHero"><small>CHUEN LUNG　/　TANDEM</small><h1>川龍拍檔</h1><p>'+advice(state,auto)+'</p></div>'+
   '<div class="tdCard"><div class="tdHead"><b>'+(r?(swap?'交換領放':'一前一後')+'　'+r.n+' / 3':first?'第二轉　跟自己組隊':'第一轉　留下你的走線')+'</b><span>'+(r?'RESULT':first?'02 / 02':'01 / 02')+'</span></div>'+
   '<div class="tdGrid">'+car(0,'阿翔　T24',first?.time)+car(1,'阿婷　T25',r?.time)+'</div>'+podium+options+
   '<div class="tdRules">'+(r?'兩轉合計，已計入碰撞罰時，每次加 2 秒。':rules)+'<small>金牌　3 門 · 零碰撞 · 合計 ≤ 80 秒</small></div>'+
   '<div class="tdNote">'+note+'</div><div class="tdButtons">'+(first?btn('Start','重跑第一轉'):'')+
   btn(first?'Chase':'Start',(first?r?'再跑第二轉':'換阿婷出發':'阿翔出發')+'　›','go')+'</div></div></section>'
 }
 return {start,end,points,begin,step,pose,session,entry,valid,complete,at,cue,menu}
})();
