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
  [2,0,0,1,'bin',3],null,[0,1,0,1,'lei',3]
 ];
 const double=n=>n===14||n===21;
 const trackCode=n=>['S','W','P'][season(n)]+pad(Math.max(1,n-season(n)*7));
 let host,active=null;
 const moves={left:'左邊虛招',right:'右邊虛招',hit:'擦碰',swap:'多次交替領先',close:'半秒之內',pass:'超車',lost:'被反超',draft:'跟車破風',clean:'全程無碰撞',followed:'跟車',led:'領跑',together:'互相帶風'};
 const valid=n=>Number.isInteger(n)&&n>=0&&n<22;
 function normalize(data){
  const done=valid(data?.done)?data.done:-1,choices={},results={},favorites={};
  const checkpoint=data?.checkpoint;
  let mark=done<21&&checkpoint?.n===done+1&&['pre','grid','post'].includes(checkpoint.part)&&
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
    if(n===10&&row.won===true&&[0,1,2].includes(row.photo83))results[n].photo83=row.photo83;
    if(row.won===true){
     // An explicit false must survive. An earlier lead and a later picture
     // cannot earn the same-run CH.10 award together.
     results[n].led86=(row.led86===true||row.led86===undefined&&row.lead>0)&&(n!==10||results[n].photo83>0);
     if(n===21&&Number.isFinite(row.lastLead86)&&row.lastLead86>0&&row.lastLead86<=row.lead)
      results[n].lastLead86=row.lastLead86;
     // R85 could overwrite a pending victory with a grid checkpoint on retry.
     if(n===done+1&&mark?.part!=='post')mark={n,part:'post',frame:0}
    }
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
  const {done,checkpoint:m,first}=state(),n=Math.min(21,done+1);
  return {season:season(n)+1,number:pad(n),label:done===21?'重溫故事':first?(n===14?'接力第二棒':'山頂整備'):m?.part==='grid'?'前往起點':m||done>=0?'繼續故事':'開始故事',detail:chapters[n].title}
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
  const {done,checkpoint:m,results,first}=state(),next=Math.min(21,done+1);
  const n=valid(selected)&&selected<=next?selected:next,s=season(n),[a,b]=span[s],ch=chapters[n],finished=n<=done;
  const tabs=names.map((name,i)=>button('s'+i,'<small>0'+(i+1)+'</small> '+name,(s===i?'aria-pressed="true" ':'')+(span[i][0]>next?'disabled':''))).join('');
  const cards=chapters.slice(a,b+1).map((d,i)=>{
   const j=a+i;return button('c'+j,'<small>'+pad(j)+'</small><span>'+(j>next?'未解鎖':d.title)+'</span><i>'+(j<=done?'✓':j===next?'›':'')+'</i>',(j===n?'aria-pressed="true" ':'')+(j>next?'disabled':''))
  }).join('');
  const atGrid=first?(n===14?'首棒已完成':'上山已完成'):'已到起點';
  const detail=m?.n===n?(m.part==='grid'?atGrid:n===20?'道別　已儲存':(m.part==='post'?'賽後':'劇情')+'　'+(m.frame+1)+' / '+ch[m.part].length):finished?(results[n]?'最佳　'+host.time(results[n].best)+(n===10?'　／　'+photoLabels[results[n].photo83??1]:results[n].move59?'　／　首戰 '+moves[results[n].move59]:''):'已完成'):n===0?'序章':'下一章';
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
  if(replay)return;
  const s=state();
  if(s.done!==n-1)return;
  // A retry is provisional until it succeeds. Leaving it must return to
  // the saved handover or the saved post-race frame, even after a reload.
  if(part!=='post'&&(s.results[n]?.won||s.first&&!first))return;
  save({choices,checkpoint:{n,part,frame},first})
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
  host.run({container:el,n,part,start,choices:a.choices,results83,result83,photo83:result83?.photo83??1,lead:n===21?result83?.lastLead86:result83?.lead,finalLabel:pre&&n!==20&&!watch?'前往起點':n===21?'第一部完':pre&&watch?'賽後劇情':'本章完成',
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
  if(host.ending89)return host.ending89();
  const el=host.view('end','<section class="np80 credits80" style="--art:url('+pic('cg20')+')"><div class="info80"><small>NIGHT PASS　 /　第一部完</small><h1>返嚟就好。</h1><p>德記車房　·　清晨 05:45</p><footer>'+button('home','主頁')+button('book','重溫故事','class="hot80"')+'</footer></div></section>');
  bind(el,k=>k==='home'?host.home():book(21))
 }
 const chase91={1:28,13:44,18:30};
 function plan(n,first=null){
  const [route,rev,dawn,rain,base,ai]=roads[n],driver=n===14&&first?'viv':base;
  const id=n===14&&!first?'ting':'sho',leg=first?2:1;
  const rival=vehicle(driver),own=vehicle(id);
  if(n===18){rival.car=8;rival.look.plate='IC 18'}
  return {chapter80:n,leg80:leg,kind26:n===21&&first?'lastDescent80':'',margin80:first?.lead||0,route,reverse:first&&double(n)?!rev:!!rev,day:!!dawn,rain:!!rain,ai:driver==='jason'?3:ai,
    gridLead91:chase91[n]||0,
    chassis88:n>=9&&id==='sho',power88:n>=17&&id==='sho',
    driver30:n===18?'攔截車':roster[driver],opp80:driver,you80:id,...own,tune:n>=7?1:0,rival:rival.car,rivalLook:rival.look,
    tactics58:ai?{story:true}:null,title:chapters[n].title,drama:trackCode(n)}
 }
 function objective(n){
  if(n===0)return '跟阿婷跑到終點。左手輕按轉向，鬆手回正。'+(host.auto()?'自動加速，按右邊踏板下半部煞車。':'右手上推加速，下拉煞車。');
  if(n===10)return '影相區同阿婷並排，前後相距 6 米內入鏡。3 米內維持 1 秒得完美合照。完賽即可。';
  return ({1:'嘉雯在前方 '+chase91[n]+' 米起步。衝線時最多落後 3 秒。',5:'入積水區前先帶頭。阿健甩尾後，保持領先 45 米內直至衝線。被追平或拋離太遠即失敗。',6:'在德叔的限時內完成鹿頸路。',9:'試新底盤，在清水灣道率先衝線。',13:'火雞哥在前方 '+chase91[n]+' 米起步。衝線時最多落後 3 秒。',14:'石澳接力，兩棒都要率先衝線。',17:'東涌道試車。用新波箱突破阿健的封線，率先衝線。',18:'攔截車在前方 '+chase91[n]+' 米起步。突破封鎖，率先衝線。',21:'先上山，再下山。兩回合都要率先衝線。'})[n]||'率先衝過終點，繼續故事。'
 }
 function briefing88(n,first,choices){
  const line=(id,words)=>'<div class="radio88"><img alt="" src="'+portrait(id)+'"><div><b>'+roster[id]+'</b>　'+words+'</div></div>';
  if(n===9)return line('snow','頭一個彎，輕輕扭一扭，試吓車頭係咪跟手咗。');
  if(n===17)return line('ken','出髮夾彎順住加油，聽吓轉波之後副偈接得幾快！');
  if(n!==21||!first)return '';
  const replies={
   ting:'廿五號喺終點等你。十隻燒鵝脾，記住呀！',
   man:'副駕個位留畀我。你欠我嗰場，唔准走數。',
   snow:'波箱油溫正常！你話車我兜嗰個圈，我揀路呀。',
   viv:'中環張枱仲留住。等你過線，我先叫佢沖咖啡。'
  };
  const id=choices[20];
  return line('tak',first.clean83?'架車一條花痕都冇，胎壓穩。落山小心積水。':'四條胎氣壓冇跌。試一腳迫力先，唔使急。')+
   (replies[id]?line(id,replies[id]):line('fish','山腳啲雨開始細喇。阿翔，我預埋你影相㗎！'))
 }
 function grid(){
  const {n,first,choices}=active;
  memo('grid');const opt=plan(n,first);
  const desc=host.road(opt);
  if(n===6||n===14)opt.guide83=choices[n===6?5:13];
  opt.limit80=n===6?Math.ceil(desc.length/24):0;
  const radio=briefing88(n,first,choices),summit=n===21&&first;
  const weather=n===21?(summit?'破曉 · 雨勢漸弱':'深夜 · 暴雨'):desc.date;
  const who=opt.opp80,leg=double(n)?'　／　第 '+opt.leg80+(n===14?' 棒':' 回合'):'';
  const el=host.view('brief','<section class="np80 grid80" style="--art:url('+desc.image+')"><header>'+button('exit','‹　選章')+'<b>CH.'+pad(n)+leg+'</b></header>'+
   '<div class="line80">'+[opt.you80,who].map((id,i)=>'<div class="driver80">'+(n===18&&i?'<div class="interceptor80"></div>':'<img src="'+pic('dialogue/'+id+'/hero')+'" alt="">')+'<span><small>'+(i?(n===18?'雷震派出':n===6?'考核官':[0,5,10,17].includes(n)?'拍檔':'對手'):'你')+'</small>'+(i?opt.driver30:roster[id])+'</span></div>').join('')+
   '<article'+(radio?' class="service88"':'')+'><small>'+weather+' · '+(desc.length/1000).toFixed(2)+' km</small><h1>'+desc.road+'</h1>'+
   (first?'<b>'+(n===14?'阿婷首棒':'山頂整備　／　首回合')+'領先 '+seconds83(first.lead)+' 秒</b>':'')+radio+
   '<p>'+(summit?'重新起步，守住內線，率先衝線。':objective(n))+(opt.limit80?'　限時 '+host.time(opt.limit80):'')+'</p>'+
   '<div class="song80">♫　'+NightSongs75.get(NightSongs75.story[trackCode(n)])?.title+'</div>'+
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
 function escortAdvice91(run){
  return (run.loss==='far'?'拋離阿健超過 45 米':run.lostAt?'阿健追平了你':'進入積水區時未能帶頭')+
   '<br>入積水區前先帶頭，保持約 20 米距離直到衝線。'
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
  const run=r.escort91;
  const gap=r.p.s-r.bot.s;
  const delta=Math.ceil(Math.abs(gap))+' m';
  const hint=gap>=34?'收油等佢':gap<=0?'超前阿健':gap<10?'拉開少少':'守住車距';
  const highlight=state=>{if(el&&el.dataset.escort!==state)el.dataset.escort=state};
  if(run?.loss){
   highlight('lost');
   return text('護航失敗　'+(run.loss==='far'?'拋離過遠':'被追平')+'　／　練習中')
  }
  if(run?.complete)return text('護航成功　領先 '+Math.ceil(run.gap)+' m',true);
  highlight(gap>=34||gap<10?'warn':'on');
  if(el?.style){
   const pos=Math.round(Math.max(0,Math.min(45,gap))*100/45)+'%';
   if(el.style.getPropertyValue('--lead91')!==pos)el.style.setProperty('--lead91',pos)
  }
  if(!run?.active){
   const left=Math.ceil((run?.start??.44*road.length)-Math.max(r.p.s,r.bot.s));
   const advice=gap>=34?'等阿健　+':gap<0?'追前 ':gap===0?'先帶頭':'領先 ';
   return text('距護航 '+Math.max(0,left)+' m　'+advice+(gap?delta:''),gap>=10&&gap<34)
  }
  text('護航　領先 '+delta+'　'+hint,gap>=10&&gap<34)
 }
 function outcome83(n,r,opt,opp,lead,passed){
  if(n===10){
   const grade=r.photo83||0,best=state().results[10]?.photo83??grade;
   return photoLabels[grade]+'　／　'+(best>grade?'相簿保留'+photoLabels[best]:grade===2?'並排滿 1 秒':grade?'並排 3 米內滿 1 秒可升級':'下次試試並排入鏡')
  }
  if(n===5){
   const run=r.escort91;
   if(passed)return '全段護航成功　衝線領先 '+Math.ceil(run.gap)+' 米';
   return (run?.loss==='far'?'拋離超過 45 米':'未能保持領先')+'　／　護送了 '+(run?.lostAt||0)+' 米'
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
  const lead=opp-time,passed=[0,10].includes(n)||([1,13].includes(n)?lead>=-3:n===5?!!(r.escort91?.complete&&!r.escort91.loss&&r.escort91.gap>0&&r.escort91.gap<=45&&lead>0):lead>0);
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
    a.handoff86=a.first;
    memo('grid')
   }else{
    const {results,done}=state(),total=time+(first?.time||0),old=results[n];
    const row=old?.won?old:{won:true,time:total,lead:lead+(first?.lead||0),best:total,move59:host.move?.(r)};
    if(n===21&&!old?.won)row.lastLead86=lead;
    // An R80 owner already saw the regular photo. A retry never erases it.
    const priorGrade=old?.won?(old.photo83??1):0;
    // "Try again" can also be selected before this chapter is marked done.
    // Play this run's dialogue immediately, preserving earned rewards in storage.
    const led86=lead>0&&(n!==10||r.photo83>0);
    a.rerun83={...row,time:total,lead:lead+(first?.lead||0),clean83:clean,led86};
    if(n===21)a.rerun83.lastLead86=lead;
    if(n===10)a.rerun83.photo83=r.photo83||0;
    if(a.replay&&((clean&&!row.clean83)||(led86&&!row.led86)||(n===10&&r.photo83>priorGrade)))a.replayBonus??=host.people();
    row.best=Math.min(row.best,total);
    row.led86=!!row.led86||led86;
    if(clean)row.clean83=true;
    if(n===10)row.photo83=Math.max(priorGrade,r.photo83||0);
    results[n]=row;
    if(a.replay)save({results});
    else if(done===n-1)save({checkpoint:{n,part:'post',frame:0},first:null,results})
   }
  }
  const retained=!passed&&(a.rerun83||!a.replay&&state().results[n]?.won);
  const handoff=!passed&&!retained&&relay&&(a.handoff86||!a.replay&&state().first);
  const keep=retained?'沿用成績，繼續劇情':handoff?(n===14?'沿用首棒，交棒給阿翔':'沿用首回合，繼續下山'):'';
  const label=!passed?'再試一次':relay?(n===14?'第一棒完成':'第一回合完成'):n===5?'護航成功':'完成本章賽事';
  const note=!passed?objective(n):line?(line.who+'　'+(line.words||line.text)):chapters[n].title;
  const el=host.view('finish','<section class="np80 result80" style="--art:url('+pic(art[n])+')"><header class="top">'+button('exit','‹　選章')+'<div class="row"><button data-a="flagWatch">衝線重播</button></div></header><div class="info80">'+
    '<small>CH.'+pad(n)+'　'+(first?'總時間　'+host.time(first.time+time):chapters[n].title)+(clean?'　／　零碰撞':'')+'</small><h1>'+label+'</h1><div class="time80">'+host.time(time)+'</div>'+
    '<b>'+outcome83(n,r,opt,opp,lead,passed)+'</b><p>'+note+'</p>'+
    '<footer>'+button('again',n===10?'再影一次':n===14?'重跑這一棒':'重跑本回合')+(passed?button('continue',relay?(n===14?'交棒給阿翔　›':'山頂整備　›'):'繼續劇情　›','class="hot80"'):keep?button('keep',keep+'　›','class="hot80"'):'')+'</footer></div></section>');
  bind(el,k=>{
   if(k==='exit')book(n);
   else if(k==='again'){a.first=first;grid()}
   else if(k==='keep'&&keep){
    host.enter();
    if(handoff){a.first=handoff;grid()}
    else scene('post')
   }
   else if(k==='continue'&&passed){host.enter();relay?grid():scene('post')}
  });
  host.film85?.(el,opt,null,{passed,lead,relay,escortLoss:r.escort91?.loss,hits:r.p?.hit||0,photo:r.photo83||0});
  return label
 }
 return {chapters,escortAdvice91,connect:api=>host=api,normalize,state,card,book,go,resume,grid,observe,finish,plan,roster,opponents,vehicle,portrait,trackCode,
   get current(){return active?.n},get playing(){return !!active}}
})();
