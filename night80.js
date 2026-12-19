// 港山夜行 · 正式篇  /  one linear record with replay-only branches
const Night80=(()=>{
 'use strict';
 const chapters=typeof Scenes80==='undefined'?[]:Scenes80.chapters;
 const ids=['sho','ting','man','snow','viv','fish','lam','tak','ken','fire','jason','bin','dad','lei'];
 const roster=Object.fromEntries(ids.map((id,i)=>[id,
  ['阿翔','阿婷','嘉雯','藍雪','Vivienne','小魚','程若琳','德叔','阿健','火雞哥','Jason','鬼手彬','陳永傑','雷震'][i]]));
 const opponents=['fire','viv','ken','lei','ting','bin','jason','snow','man','fish'];
 const root='./assets/np80/',pic=name=>typeof Scenes80!=='undefined'&&Scenes80.art?Scenes80.art('np80/'+name):root+name+'.webp';
 // Matching square portraits for opponent lists, playback and career mode.
 const portrait=(id,alt=false)=>'./assets/np85/icons/'+id+(alt?'-smile':'-serious')+'.webp';
 const names=['回程留燈','第二條匙','少咗邊個'];
 const pad=n=>String(n).padStart(2,'0'),season=n=>n<8?0:n<15?1:2,span=[[0,7],[8,14],[15,21]];
 const keys={5:['ken','tak'],13:['ting','man'],20:['ting','man','snow','viv']};
 const art=chapters.map((_,n)=>'cg'+pad(n));
 // When the chapter card is narrow, frame the subject instead of the centre of the road.
 const focus=[50,27,77,68,68,50,73,75,83,48,69,68,66,56,90,64,78,50,60,50,25,57];
 const photoLabels=['雨地倒影','雙燈入鏡','完美合照'];
 const taglines=[
 '細個填手冊，第二格我寫咗荃灣德記車房個號碼。',
 '一架消光黑跑車停在閘口。車窗徐徐降下。','五年冇見，佢第一句問我，點解條匙喺我手上。',
 '海風穿過護欄，廿五號熄了火。','嘉雯在山上等第一線晨光。','師兄部車把聲，聽落有啲唔對路。',
 '德叔從衫袋取出一隻舊碼錶。','踏足港島之前，還有最後一場雨。',
 '過咗海，仲有幾多人認得廿四號？','葵涌工廈最頂嗰層，成晚都聽到扳手聲。','小魚等待兩道尾燈並排的那一刻。',
 'Jason 在海邊等着再跑一場。','紅線的領隊終於願意開口。','深井宵夜檔有人留下了一份名單。',
 '石澳道，廿五號領跑，廿四號接力。','夜渡的吧枱上，兩半張相終於拼在一起。','七年前跟在後面的灰車，今晚再度亮相。',
 '通宵趕工的廿四號，等天光才第一次落地。','對講機裡突然傳來陌生的聲音。','七年後，德記的鐵閘又開到最盡。',
 '出發前，還有半小時。你最想跟誰說話？','凌晨兩點。大帽山，暴雨。'];
 const garage={
  sho:[0,0xe40109,'NP 0024'],ting:[1,0xedeff1,'NP 0025'],man:[2,0x14171d,'NP 0032'],
  ken:[3,0xadb4bf,'K 16'],snow:[4,0x68836f,'S 30'],viv:[2,0x690e28,'RL 08'],
  fish:[9,0x74bbd9,'FY 10'],fire:[5,0xf7f2dc,'HK 13'],jason:[8,0xe3b85f,'RL 11'],
  lam:[5,0x31534d,'YL 15'],bin:[7,0x444953,'B 19'],lei:[16,0x101116,'L 21']};
 function vehicle(id){
  const [car,paint,plate]=garage[id]||garage.sho;
  return {car,look:{paint,plate,wrap:0,wing:id==='sho'||id==='man'?1:0}}
 }
 // route, reverse, dawn, wet, driver, skill. Keep the actual name of each driveable stage in the briefing.
 const roads=[
  [5,0,0,0,'ting',1],[5,0,0,1,'man',1],[0,1,0,0,'ken',2],[13,0,0,0,'ting',2],
  [0,1,1,0,'man',2],[10,0,0,1,'ken',2],[12,0,1,0,'tak',0],[0,0,0,1,'man',2],
  [8,0,0,0,'jason',2],[4,0,0,0,'snow',2],[14,1,0,1,'ting',2],[1,0,0,0,'jason',3],
  [15,0,0,1,'viv',3],[13,1,0,1,'fire',2],[1,0,0,1,'jason',2],
  [15,1,0,0,'lam',3],[2,1,0,0,'bin',3],[6,0,1,0,'ken',3],[14,0,0,1,'lei',3],
  [2,0,0,1,'bin',3],null,[0,0,0,1,'lei',3]
 ];
 const double=n=>n===14||n===21;
 const trackCode=n=>['S','W','P'][season(n)]+pad(Math.max(1,n-season(n)*7));
 let host,active=null;
 const moves={left:'左邊虛招',right:'右邊虛招',hit:'擦碰',swap:'多次交替領先',close:'半秒之內',pass:'超車',lost:'被反超',draft:'跟車破風',clean:'全程無碰撞',followed:'跟車',led:'領跑',together:'互相帶風'};
 const valid=n=>Number.isInteger(n)&&n>=0&&n<22;
 function normalize(data){
  const done=valid(data?.done)?data.done:-1,choices={},results={},favorites={};
  const checkpoint=data?.checkpoint;
  const mark=done<21&&checkpoint?.n===done+1&&['pre','grid','post'].includes(checkpoint.part)&&
   !(checkpoint.n===20&&checkpoint.part!=='pre')?{n:checkpoint.n,part:checkpoint.part,frame:Number.isSafeInteger(checkpoint.frame)&&checkpoint.frame>=0&&checkpoint.frame<40?checkpoint.frame:0}:null;
  for(const [n,allowed] of Object.entries(keys)){
   const key=data?.choices?.[n];
   if(+n<=done+1&&allowed.includes(key)){
    choices[n]=key;
    if(+n<=done)favorites[key]=(favorites[key]||0)+4
   }
  }
  for(let n=0;n<=Math.min(21,done+1);n++){
   const row=data?.results?.[n];
   if(row&&n!==20&&Number.isFinite(row.time)&&row.time>0&&row.time<=7200&&Number.isFinite(row.lead)){
    results[n]={won:row.won===true,time:row.time,lead:row.lead,best:row.best>0&&Number.isFinite(row.best)?Math.min(row.time,row.best):row.time};
    if(typeof row.move59==="string"&&Object.hasOwn(moves,row.move59))results[n].move59=row.move59;
    if(row.won===true&&row.clean83===true)results[n].clean83=true;
    if(n===10&&row.won===true&&[0,1,2].includes(row.photo83))results[n].photo83=row.photo83
   }
  }
  const first=data?.first;
  const leg=mark&&double(mark.n)&&mark.part==='grid'&&first?.n===mark.n&&Number.isFinite(first.time)&&first.time>0&&Number.isFinite(first.lead)&&first.lead>0?{n:mark.n,time:first.time,lead:first.lead}:null;
  if(leg&&first.clean83===true)leg.clean83=true;
  return {done,choices,results,favorites,checkpoint:mark,first:leg}
 }
 function state(){return normalize(host?.read())}
 function save(patch){const s=normalize({...state(),...patch});host.write(s);return s}
 function card(){
  const {done,checkpoint:m}=state(),n=Math.min(21,done+1);
  return {season:season(n)+1,number:pad(n),label:done===21?'重溫故事':m?.part==='grid'?'前往起點':m||done>=0?'繼續故事':'開始故事',detail:chapters[n].title}
 }
 function button(cmd,text,extra=''){return '<button type="button" data-np80="'+cmd+'" '+extra+'>'+text+'</button>'}
 function bind(el,cb){
  el.addEventListener('click',e=>{
   const b=e.target.closest('[data-np80]');
   if(!b||!b.isConnected||b.disabled)return;
   e.stopPropagation();host.tap();cb(b.dataset.np80)
  })
 }
 const nav=()=>button('home','‹　主頁')+'<div><button data-a="bonds">人物羈絆</button><button data-a="viewMail67">來信</button>'+button('side','人物支線')+'</div>';
 function book(selected){
  const replayBonus=active?.replayBonus;
  host.enter();active=null;
  const {done,checkpoint:m,results}=state(),next=Math.min(21,done+1);
  const n=valid(selected)&&selected<=next?selected:next,s=season(n),[a,b]=span[s],ch=chapters[n],finished=n<=done;
  const tabs=names.map((name,i)=>button('s'+i,'<small>0'+(i+1)+'</small> '+name,(s===i?'aria-pressed="true" ':'')+(span[i][0]>next?'disabled':''))).join('');
  const cards=chapters.slice(a,b+1).map((d,i)=>{
   const j=a+i;return button('c'+j,'<small>'+pad(j)+'</small><span>'+(j>next?'未解鎖':d.title)+'</span><i>'+(j<=done?'✓':j===next?'›':'')+'</i>',(j===n?'aria-pressed="true" ':'')+(j>next?'disabled':''))
  }).join('');
  const detail=m?.n===n?(m.part==='grid'?'已到起點':n===20?'道別　已儲存':(m.part==='post'?'賽後':'劇情')+'　'+(m.frame+1)+' / '+ch[m.part].length):finished?(results[n]?'最佳　'+host.time(results[n].best)+(n===10?'　／　'+photoLabels[results[n].photo83??1]:results[n].move59?'　／　首戰 '+moves[results[n].move59]:''):'已完成'):n===0?'序章':'下一章';
  const el=host.view('story29','<section class="np80 book80"><header>'+nav()+'</header><div class="spread80"><aside><nav>'+tabs+'</nav><div class="rail80">'+cards+'</div></aside><article style="--focus:'+focus[n]+'%;--art:url('+pic(art[n])+')"'+([0,5,17,19].includes(n)?' class="wide80"':'')+'>'+
   '<div class="info80"><small>CH.'+pad(n)+'　 /　'+detail+'</small><h1>'+ch.title+'</h1><p>'+taglines[n]+'</p><footer>'+
   (finished&&n!==20?button('race','重跑'):m?.n===n?button('restart','由頭看本章'):'')+
   button('go',finished?'重溫劇情':m?.n===n?'繼續本章':'開始本章','class="hot80"')+'</footer></div></article></div></section>');
  el.querySelector('.rail80 [aria-pressed]')?.scrollIntoView({block:'nearest'});
  bind(el,k=>{
   if(k==='home')host.home();
   else if(k==='side')host.side();
   else if(k==='go')go(n);
   else if(k==='restart')go(n,true);
   else if(k==='race')go(n,true,true);
   else if(k[0]==='s')book(Math.min(span[+k[1]][1],next));
   else if(k[0]==='c')book(+k.slice(1))
  });
  if(replayBonus)host.report(replayBonus)
 }
 function go(n,restart=false,race=false){
  const s=state();if(!valid(n)||n>s.done+1)return book();
  host.enter();
  const cp=!restart&&s.checkpoint?.n===n?s.checkpoint:null;
  active={n,watch:n<=s.done&&!race,replay:n<=s.done,choices:{...s.choices},first:cp?s.first:null};
  if(cp?.part==='grid'||race&&n<=s.done&&n!==20)return grid();
  scene(cp?.part||'pre',cp?.frame||0)
 }
 function resume(){const n=state().done+1;n<22?go(n):book(21)}
 function memo(part,frame=0){
  const {n,replay,choices,first}=active;
  if(!replay&&state().done===n-1)save({choices,checkpoint:{n,part,frame},first})
 }
 function scene(part,start=0){
  const a=active,{n,watch}=a,pre=part==='pre';
  if(!chapters[n][part].length)return complete();
  const el=host.view('dialogue','<div id="play80"></div>');
  memo(part,start);
  const finish=()=>{
   if(active!==a)return;
   if(!pre||n===20)return complete();
   if(watch)return scene('post');
   grid()
  };
  // A rerun can tell its own version while the album keeps the best photo.
  const results83=state().results,result83=(!pre&&a.rerun83)||results83[n];
  host.run({container:el,n,part,start,choices:a.choices,results83,result83,photo83:result83?.photo83??1,lead:result83?.lead,finalLabel:pre&&n!==20&&!watch?'前往起點':n===21?'第一部完':pre&&watch?'賽後劇情':'本章完成',
   onChoice:id=>{if(keys[n]?.includes(id))a.choices[n]=id},
   onFrame:i=>{if(active===a)memo(part,i)},onBack:()=>book(n),onDone:finish})
 }
 function complete(){
  const {n,choices,replay}=active;
  if(replay||state().done!==n-1)return book(n);
  const before=host.people();
  save({done:n,checkpoint:null,first:null,choices});
  if(n===21)credits();
  else book(n+1);
  host.report(before)
 }
 function credits(){
  active=null;
  const el=host.view('end','<section class="np80 credits80" style="--art:url('+pic('cg20')+')"><div class="info80"><small>NIGHT PASS　 /　第一部完</small><h1>返嚟就好。</h1><p>德記車房　·　清晨 05:45</p><footer>'+button('home','主頁')+button('book','重溫故事','class="hot80"')+'</footer></div></section>');
  bind(el,k=>k==='home'?host.home():book(21))
 }
 function plan(n,first=null){
  const [route,rev,dawn,rain,base,ai]=roads[n],driver=n===14&&first?'viv':base;
  const id=n===14&&!first?'ting':'sho',leg=first?2:1;
  const rival=vehicle(driver),own=vehicle(id);
  if(n===18){rival.car=8;rival.look.plate='IC 18'}
  return {chapter80:n,leg80:leg,kind26:n===21&&first?'lastDescent80':'',margin80:first?.lead||0,route,reverse:first&&n===14?!rev:!!rev,day:!!dawn,rain:!!rain,ai,
    driver30:n===18?'攔截車':roster[driver],opp80:driver,you80:id,...own,tune:n>=7?1:0,rival:rival.car,rivalLook:rival.look,
    tactics58:ai?{story:true}:null,title:chapters[n].title,drama:trackCode(n)}
 }
 function objective(n){
  if(n===0)return '跟阿婷跑到終點。左手輕按轉向，鬆手回正。'+(host.auto()?'自動加速，按右邊踏板下半部煞車。':'右手上推加速，下拉煞車。');
  if(n===10)return '影相區同阿婷並排，前後相距 6 米內入鏡。3 米內維持 1 秒得完美合照。完賽即可。';
  return ({1:'緊隨嘉雯，落後不超過 3 秒或率先衝線。',5:'陪阿健過積水彎，後半程保持 45 米內累計 5 秒。',6:'在德叔的限時內完成鹿頸路。',13:'追上火雞哥，落後不超過 3 秒或率先衝線。',14:'石澳接力，兩棒都要率先衝線。',17:'陪練試車，完成東涌道。',18:'擺脫追車，率先抵達終點。',21:'大帽山決戰，兩回合都要勝出。'})[n]||'率先衝過終點，繼續故事。'
 }
 function grid(){
  const {n,first,choices}=active;
  memo('grid');const opt=plan(n,first);
  const desc=host.road(opt);
  if(n===6||n===14)opt.guide83=choices[n===6?5:13];
  opt.limit80=n===6?Math.ceil(desc.length/21):0;
  const who=opt.opp80,leg=double(n)?'　／　第 '+opt.leg80+(n===14?' 棒':' 回合'):'';
  const el=host.view('brief','<section class="np80 grid80" style="--art:url('+desc.image+')"><header>'+button('exit','‹　選章')+'<b>CH.'+pad(n)+leg+'</b></header>'+
   '<div class="line80">'+[opt.you80,who].map((id,i)=>'<div class="driver80">'+(n===18&&i?'<div class="interceptor80"></div>':'<img src="'+pic('dialogue/'+id+'/hero')+'" alt="">')+'<span><small>'+(i?(n===18?'雷震派出':n===6?'考核官':[0,5,10,17].includes(n)?'拍檔':'對手'):'你')+'</small>'+(i?opt.driver30:roster[id])+'</span></div>').join('')+
   '<article><small>'+desc.date+' · '+(desc.length/1000).toFixed(2)+' km</small><h1>'+desc.road+'</h1><p>'+(n===21&&first?'尾場。雷震會遲煞搶入彎，守住內線，率先衝線。':objective(n))+(opt.limit80?'　限時 '+host.time(opt.limit80):'')+'</p>'+
   (first?'<b>'+(n===14?'阿婷首棒':'首回合')+'領先 '+first.lead.toFixed(2)+' 秒</b>':'')+'<div class="song80">♫　'+NightSongs75.get(NightSongs75.story[trackCode(n)])?.title+'</div>'+
   '<footer>'+button('auto',host.auto()?'自動油門':'手動油門')+button('drive','出發　›','class="hot80"')+'</footer></article></div></section>');
  bind(el,k=>{if(k==='exit')book(n);if(k==='auto'){host.auto(true);grid()}if(k==='drive'){
   const run=()=>host.race(opt);
   if(host.film85)host.film85(el,opt,run);else run()
  }})
 }
 // Markers are timed at each car's crossing. Comparing the same stretch avoids
 // turning a changing speed or a stopped car into a fictitious time advantage.
 function split83(r,length){
  const split=r.split83??={p:[],bot:[]};
  for(const id of ['p','bot']){
   const car=r[id],marks=split[id];
   const s=Math.min(length,car.s),t=car.finishTime??r.time;
   if(marks.s!==undefined&&s>marks.s&&t>=marks.t){
    let d=(Math.floor(marks.s/50)+1)*50;
    for(;d<=s;d+=50)marks[d/50]=marks.t+(t-marks.t)*(d-marks.s)/(s-marks.s)
   }
   marks.s=s;marks.t=t
  }
  const i=Math.min(split.p.length,split.bot.length)-1;
  if(!Number.isFinite(split.p[i])||!Number.isFinite(split.bot[i]))return null;
  return {meters:i*50,lead:split.bot[i]-split.p[i]}
 }
 const seconds83=sec=>sec>0&&sec<.01?'不足 0.01':sec.toFixed(2);
 const tenths83=sec=>(Math.floor(sec*10)/10).toFixed(1);
 function photo83(r,length,text){
  const {p,bot}=r,start=.34*length,end=.62*length;
  r.photo83??=0;
  if(p.s<start)return text('距離影相區　'+Math.ceil(start-p.s)+' m');
  if(r.photo83===2||p.s>end||bot.s>end)return text(photoLabels[r.photo83]+'　跑到終點',r.photo83>0);
  const gap=Math.abs(p.s-bot.s),beside=Math.abs(p.x-bot.x)>=1.6;
  const moving=p.v>5&&bot.v>5&&!(p.impact>.02||bot.impact>.02);
  const framed=moving&&beside&&gap<=6&&bot.s>=start;
  if(framed)r.photo83=1;
  // A perfect shot needs one continuous second. Pauses freeze the race clock.
  if(framed&&gap<=3){
   const dt=r.time-r.lastPhoto83;
   r.held83=dt>=0&&dt<=.15?r.held83+dt:0;
   r.lastPhoto83=r.time;
   if(r.held83>=1-1e-9){
    r.photo83=2;
    return text(photoLabels[2]+'　跑到終點',true)
   }
   return text('雙燈入鏡　並排 '+tenths83(r.held83)+' / 1 秒',true)
  }
  r.held83=0;r.lastPhoto83=undefined;
  const advice=gap>3?(p.s>bot.s?'等阿婷':'追近阿婷')+'　相距 '+Math.ceil(gap)+' m':!beside?'移到阿婷側邊':bot.s<start?'等阿婷入鏡':'穩住車速';
  text((r.photo83?'已入鏡':'影相區')+'　'+advice,!!r.photo83)
 }
 function observe(r,road,opt){
  const el=document.getElementById('goal80');
  function text(label,ok=false){
   if(!el)return;
   if(label!==el.textContent)el.textContent=label;
   const status=ok?'1':'0';
   if(el.dataset.ok!==status)el.dataset.ok=status
  }
  const n=opt.chapter80;
  if(n===6){
   const left=opt.limit80-Math.max(0,r.time);
   if(left<=0)return text('已超時　可暫停重試');
   const target=Math.ceil(3.6*Math.max(0,road.length-r.p.s)/left);
   const pace=left-opt.limit80*Math.max(0,1-r.p.s/road.length);
   const tip=opt.guide83==='ken'&&target<200?'阿健　需平均 '+target+' km/h':
    opt.guide83==='tak'?'德叔　較均速'+(pace>=0?'快 ':'慢 ')+tenths83(Math.abs(pace))+' 秒':'德叔考核';
   return text(tip+'　餘下 '+Math.ceil(left)+' 秒')
  }
  if(!r.bot)return;
  if(n===10)return photo83(r,road.length,text);
  if(n===1||n===13||n===14){
   const relay=n===14;
   if(relay&&opt.guide83!=='man'){
    if(opt.guide83!=='ting')return;
    const d=r.p.s-r.bot.s;
    return text('阿婷　'+(Math.abs(d)<3?'並排，留位過彎':(d>0?'守住領先 ':'追近對手 ')+Math.floor(Math.abs(d))+' m'),d>0)
   }
   if(!relay&&r.bot.finishTime!=null){
    const left=r.bot.finishTime+3-r.time;
    return text(left>0?'衝線倒數　'+tenths83(left)+' 秒':'超出 3 秒　可暫停重試')
   }
   const split=split83(r,road.length);
   if(!split)return text(relay?'嘉雯　每 50 米報時':'追趕　落後不超過 3 秒');
   const d=split.lead;
   text((relay?'嘉雯':split.meters+' m')+'　'+(d>=0?'領先 ':'落後 ')+seconds83(Math.abs(d))+(relay?' 秒':' / 3 秒'),relay?d>0:d>=-3);
   return
  }
  if(n!==5)return;
  if(r.p.s<.44*road.length)return text('護航區前　'+Math.ceil(.44*road.length-r.p.s)+' m');
  if((r.near80||0)>=5)return text('護航成功　跑到終點',true);
  const dt=Math.min(.1,Math.max(0,r.time-(r.prev80??r.time)));r.prev80=r.time;
  const gap=Math.abs(r.p.s-r.bot.s);
  if(gap<=45){
   r.near80=(r.near80||0)+dt;
   if(r.near80>=5-1e-9){
    r.near80=5;
    return text('護航成功　跑到終點',true)
   }
  }
  text((gap>45?(r.p.s>r.bot.s?'等一等阿健':'追近阿健'):'護航中')+'　'+tenths83(r.near80||0)+' / 5.0 秒',gap<=45)
 }
 function outcome83(n,r,opt,opp,lead,passed){
  if(n===10){
   const grade=r.photo83||0,best=state().results[10]?.photo83??grade;
   return photoLabels[grade]+'　／　'+(best>grade?'相簿保留'+photoLabels[best]:grade===2?'並排滿 1 秒':grade?'並排 3 米內滿 1 秒可升級':'下次試試並排入鏡')
  }
  if(n===5){
   if(passed)return '護航 5.0 / 5.0 秒';
   const ms=Math.max(1,Math.ceil((5-(r.near80||0))*1000-1e-7));
   return '護航 '+((5000-ms)/1000).toFixed(3)+' / 5 秒　尚欠 '+(ms/1000).toFixed(3)+' 秒'
  }
  if(n===1||n===13){
   const diff=Math.abs(lead);
   if(passed)return (lead>=0?'領先 ':'落後 ')+seconds83(diff)+' 秒　限差 3 秒';
   const exceeded=Math.max(1,Math.ceil((diff-3)*1000-1e-7));
   return '落後 '+(3+exceeded/1000).toFixed(3)+' 秒　限差 3 秒　超出 '+(exceeded/1000).toFixed(3)+' 秒'
  }
  return (opt.ai?opt.driver30:'限時')+'　'+host.time(opp)
 }
 function finish(r,opt){
  const a=active,{n,first}=a;
  const time=r.time,opp=r.bot?r.otherTime():opt.limit80;
  const lead=opp-time,passed=[0,10,17].includes(n)||([1,13].includes(n)?lead>=-3:n===5?(r.near80||0)>=5:lead>0);
  const relay=double(n)&&!first;
  let line=NightRadio606.finish80(r,passed,lead);
  if(n===14&&relay&&passed){
   line=a.choices[13]==='ting'?{who:'阿婷',words:'你親口叫我跑頭棒㗎！阿翔，接實喇！'}:
    a.choices[13]==='man'?{who:'嘉雯',words:'阿婷領先 '+seconds83(lead)+' 秒。阿翔，尾棒交畀你！'}:chapters[n].relay
  }
  r.won=passed;
  const clean=passed&&r.p?.hit===0&&(!first||first.clean83===true);
  if(passed){
   if(relay){
    a.first={n,time,lead};
    if(clean)a.first.clean83=true;
    memo('grid')
   }else{
    const {results,done}=state(),total=time+(first?.time||0),old=results[n];
    const row=old?.won?old:{won:true,time:total,lead:lead+(first?.lead||0),best:total,move59:host.move?.(r)};
    // An R80 owner already saw the regular photo. A retry never erases it.
    const priorGrade=old?.won?(old.photo83??1):0;
    // "Try again" can also be selected before this chapter is marked done.
    // Play this run's dialogue immediately, preserving earned rewards in storage.
    a.rerun83={...row,time:total,lead:lead+(first?.lead||0),clean83:clean};
    if(n===10)a.rerun83.photo83=r.photo83||0;
    if(a.replay&&((clean&&!row.clean83)||(n===10&&r.photo83>priorGrade)))a.replayBonus??=host.people();
    row.best=Math.min(row.best,total);
    if(clean)row.clean83=true;
    if(n===10)row.photo83=Math.max(priorGrade,r.photo83||0);
    results[n]=row;
    if(a.replay)save({results});
    else if(done===n-1)save({checkpoint:{n,part:'post',frame:0},first:null,results})
   }
  }
  const label=!passed?'再試一次':relay?(n===14?'第一棒完成':'第一回合完成'):n===5?'護航成功':'完成本章賽事';
  const note=!passed?objective(n):line?(line.who+'　'+(line.words||line.text)):chapters[n].title;
  const el=host.view('finish','<section class="np80 result80" style="--art:url('+pic(art[n])+')"><header class="top">'+button('exit','‹　選章')+'<div class="row"><button data-a="flagWatch">衝線重播</button></div></header><div class="info80">'+
    '<small>CH.'+pad(n)+'　'+(first?'總時間　'+host.time(first.time+time):chapters[n].title)+(clean?'　／　零碰撞':'')+'</small><h1>'+label+'</h1><div class="time80">'+host.time(time)+'</div>'+
    '<b>'+outcome83(n,r,opt,opp,lead,passed)+'</b><p>'+note+'</p>'+
    '<footer>'+button('again',n===10?'再影一次':n===14?'重跑這一棒':'重跑本回合')+(passed?button('continue',relay?(n===14?'交棒給阿翔　›':'第二回合　›'):'繼續劇情　›','class="hot80"'):'')+'</footer></div></section>');
  bind(el,k=>{
   if(k==='exit')book(n);
   else if(k==='again'){a.first=first;memo('grid');grid()}
   else if(k==='continue'&&passed){host.enter();relay?grid():scene('post')}
  });
  host.film85?.(el,opt,null,{passed,lead,relay,near:r.near80||0,hits:r.p?.hit||0,photo:r.photo83||0});
  return label
 }
 return {chapters,connect:api=>host=api,normalize,state,card,book,go,resume,grid,observe,finish,plan,roster,opponents,vehicle,portrait,trackCode,
   get current(){return active?.n},get playing(){return !!active}}
})();
