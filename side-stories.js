// Private character stories. State is part of slot 0 so rescue, import and
// undo cover the decision, both best runs, and the current line together.
const NightSide604=(()=>{
'use strict';

const arcs=[
 {id:'ting',title:'星期日得唔得閒',venue:4,set:2,faces:[2,11,1,6],
  intro:[
   [1,'你個鬧鐘響咗三次喇。趕住去邊呀？'],
   [0,'冇。提自己有嘢要問你。'],
   [1,'問咩呀？'],
   [0,'你星期日……'],
   [1,'阿翔，由山腳上到嚟，你淨係講咗呢四個字。']
  ],
  choices:[
   {label:'你帶路，我想跟你學入彎',goal:'follow',
    reply:[[1,'約我教車呀？大帽山仲封緊路，而家咪得囉。'],[0,'學車就而家。星期日想約你去街。']],
    good:[[1,'頭先跟得幾好喎。星期日幾點呀？'],[0,'九點。你想去邊？'],[1,'行吓囉。今次到我跟你行。']],
    bad:[[1,'一轉彎就跟甩咗。你諗緊乜呀？'],[0,'諗緊你肯唔肯同我去街。'],[1,'肯呀。仲使唔使我幫你校埋鬧鐘？']],
    keepsake:'星期日九點。今次兩個人都唔使戴頭盔。'},
   {label:'我行先，睇你追唔追到我',goal:'lead',
    reply:[[1,'追到你，星期日你請我食早餐。'],[0,'等陣，咁即係你得閒喇？']],
    good:[[1,'真係追唔到你添。好啦，腸粉我請。落咩醬？'],[0,'甜醬、麻醬，唔要辣。'],[1,'傻仔，嗰份係我食嘅。你嗰份呢？']],
    bad:[[1,'你請喇。使唔使提你我食開乜？'],[0,'腸粉，甜醬、麻醬，唔要辣。'],[1,'咦，呢樣又唔使校鬧鐘嘅？']],
    keepsake:'嗰朝佢記得我食乜，反而唔記得叫自己嗰份。'}
  ]},
 {id:'wen',title:'最後一個名',venue:2,set:6,faces:[0,2,1,0],
  intro:[
   [1,'廿四號，你喺我張點名紙加咗邊個呀？'],
   [0,'有個人成晚喺川龍，次次都漏咗佢。'],
   [1,'卓仔？佢陪你試車，簽咗名㗎喇。'],
   [0,'你呀。個個返到終點你都剔，邊個剔你嗰格？'],
   [1,'……咁我揸咪報時間，最後嗰個名交畀你。']
  ],
  choices:[
   {label:'穩穩陣陣，等你準時收咪',goal:'clean',
    reply:[[1,'嗱，封路練習最後一節，唔好撞到要我寫報告呀。'],[0,'支筆借定畀我。一陣淨係要打個剔。']],
    good:[[0,'車身冇花，報告慳返。嘉雯？'],[1,'到！……咦，你做乜唔剔？'],[0,'等你坐低飲啖茶先。你杯嘢啲冰都未溶。']],
    bad:[[1,'支筆還返畀我，頭先撞嗰吓要記低。'],[0,'我陪你寫埋佢。嘉雯？'],[1,'到。你幫我攞住杯茶吖。']],
    keepsake:'名單最尾嗰個剔，係廿四號幫我打嘅。'},
   {label:'同卓仔一齊返，試吓你把口有幾快',goal:'photo',
    reply:[[1,'兩架車隔廿米內，我一啖氣報晒兩個時間畀你聽。'],[0,'留返啖氣答到喎。']],
    good:[[1,'兩個時間，一個字都冇甩。仲有邊個未到？'],[0,'川龍計時站，嘉雯！'],[1,'到！嘩，原來答到咁過癮㗎。']],
    bad:[[1,'隔咁遠，中間夠我飲啖茶再報呀。'],[0,'飲完未呀？到你喇，嘉雯！'],[1,'到！差啲噴到成張紙都係。']],
    keepsake:'支咪交咗畀阿翔三秒，成晚最大聲就係嗰三秒。'}
  ]},
 {id:'zhuo',title:'兩份功課',venue:2,set:5,faces:[0,2,1,0],
  intro:[
   [1,'翔哥，川龍張路線圖，幫我印多份吖。'],
   [0,'你兩個徒弟又爭嘢呀？'],
   [1,'上次叫佢哋畫低我喺邊度收油，兩張一模一樣。'],
   [0,'咁都好準吖。'],
   [1,'連我個名都寫錯同一隻字呀！今次分開坐。']
  ],
  choices:[
   {label:'你帶頭，叫佢哋估我喺邊度過你',goal:'catch',
    reply:[[1,'唔使估喇。兩個都話你過我唔到。'],[0,'睇嚟要教埋佢哋點擦鞋先得。']],
    good:[[1,'兩個估錯晒，仲笑得咁開心。'],[0,'你睇，一個圈咗入彎，一個圈咗出彎。'],[1,'借支筆嚟。翔哥，你幾時開始諗住過我㗎？']],
    bad:[[1,'守得住。睇嚟佢哋真係識貨喎。'],[0,'咁兩張咪都係白紙？'],[1,'你睇清楚，佢哋畫晒你下次可以過我嘅位呀。']],
    keepsake:'嗰日收咗三份功課。多嗰份係卓仔交嘅。'},
   {label:'我示範點留位，成程唔掂到嘢',goal:'clean',
    reply:[[1,'咁我照跑㗎。唔會就住你嚟做戲。'],[0,'啱喇。叫佢哋畫低邊度要收油讓一讓。']],
    good:[[0,'跑完冇穿冇爛，點解有張交白卷嘅？'],[1,'你反轉張紙睇吓。'],[0,'「師傅，你頭先有冇驚？」我都想知喎。']],
    bad:[[1,'你掂到嘢嗰吓，兩個一齊舉手。'],[0,'想問我點解會撞？'],[1,'想問你肯唔肯播返嗰段畀佢哋睇。']],
    keepsake:'張路線圖背脊，留咗條最難答嘅問題畀師傅。'}
  ]},
 {id:'qiao',title:'畀阿媽睇嗰張',venue:9,set:7,faces:[0,1,1,0],
  intro:[
   [1,'你睇唔睇到終點後面嗰部相機？我校咗連拍。'],
   [0,'淺水灣個海咁靚，你支鏡頭對住條白線嘅？'],
   [1,'尋晚我阿媽揭勻成本相簿，問咗我一句。'],
   [0,'咩話？'],
   [1,'「你成日話自己有份跑，點解張張都冇你嘅？」']
  ],
  choices:[
   {label:'一齊過線，影張合照畀伯母',goal:'photo',
    reply:[[1,'我試過個鏡頭，前後差廿米都影得晒。'],[0,'好。淨係望路，影相交畀部機。']],
    good:[[1,'有喇！兩架車、後面個海，仲有……'],[0,'隻雀？'],[1,'我阿媽覆咗喇。佢話隻雀先係第一。']],
    bad:[[1,'一張得你，一張得我。隔得太遠喇。'],[0,'兩張拼埋一齊囉。'],[1,'唔得呀，咁咪有兩條終點線囉！']],
    keepsake:'阿媽話要晒大張啲，等佢睇清楚隻雀。'},
   {label:'你行頭，我由後面追上嚟',goal:'catch',
    reply:[[1,'畀你過咗，我阿媽實問點解。'],[0,'咪話後面嗰個係高手囉。']],
    good:[[0,'畀我追過咗喇。你點同伯母講呀？'],[1,'我照你教嗰句講。你睇佢點覆。'],[0,'「叫個高手下次讓吓我個女。」']],
    bad:[[1,'張相影到我喺前面，阿媽好滿意。'],[0,'有冇問起後面個高手呀？'],[1,'有呀。佢問你學咗幾耐。']],
    keepsake:'嗰位「高手」，阿媽話下次想見吓你。'}
  ]},
 {id:'jia',title:'爭一劃',venue:7,set:4,faces:[0,1,1,0],
  intro:[
   [1,'阿翔，你睇吓把士巴拿個柄。'],
   [0,'個翔字爭一劃……我細個刻㗎。你喺邊度搵到？'],
   [1,'你托我收好嗰個工具箱，最底嗰層。'],
   [0,'畀我磨走佢啦，肉酸到。'],
   [1,'我包咗三層報紙幫你留住，你話磨就磨呀？']
  ],
  choices:[
   {label:'照舊留低，連架車都唔整花',goal:'clean',
    reply:[[1,'把士巴拿我幫你睇住。大潭道嗰程，架車靠你喇。'],[0,'好。返到嚟你慢慢驗。']],
    good:[[1,'車身冇花，合格。咦，你又包多層紙？'],[0,'今次唔用報紙喇。'],[1,'龜背灣張成績表？呢層唔准拆呀。']],
    bad:[[1,'頭先撞嗰度要唔要幫手睇吓？'],[0,'要呀。借把士巴拿嚟先。'],[1,'嗱，認住個錯字，用完唔好又擺錯箱。']],
    keepsake:'第四層紙，寫住我哋喺龜背灣嗰日嘅時間。'},
   {label:'跟你跑一段，返嚟補返一劃',goal:'follow',
    reply:[[1,'跟得切我先講。支刻字筆仲喺我度。'],[0,'你連支筆都幫我留起咗？']],
    good:[[1,'頭先跟得幾貼。嗱，支筆畀你。'],[0,'補好喇。仲有位，你都刻埋個名吖。'],[1,'琪字幾多劃呀？……唔准笑！']],
    bad:[[0,'跟唔切你。個翔字又要等多陣喇。'],[1,'等咗咁多年，爭在嗰一陣咩？'],[0,'咁下次記住帶埋支筆嚟。']],
    keepsake:'把士巴拿上面，一個翔字，一個琪字。'}
  ]},
 {id:'pei',title:'門口嗰張櫈',venue:5,set:1,faces:[0,1,1,0],
  intro:[
   [1,'阿翔，坐門口吖。你細個飲茶指定坐呢張櫈。'],
   [0,'我知呀。阿爸話我鍾意睇車。'],
   [1,'巴士、小巴、的士，幾多架過你都唔抬頭。'],
   [0,'咁我睇緊咩呀？'],
   [1,'荃灣山腳今日有節封路練習。陪我跑轉先。']
  ],
  choices:[
   {label:'我跟你跑，你講埋下半截',goal:'follow',
    reply:[[1,'好，認住我架車。你細個認車叻過我。'],[0,'車牌都未睇清，邊有咁叻呀？']],
    good:[[1,'頭先跟得咁實，仲使唔使睇車牌呀？'],[0,'聽到把聲就知係你喇。'],[1,'嗱，你細個就係咁。聽到你老竇架車就跳落櫈。']],
    bad:[[1,'頭先跟甩咗，有冇聽到我架車把聲？'],[0,'淨係聽到自己嗰架。'],[1,'你細個隔住成間茶樓，都聽得出你老竇返嚟㗎。']],
    keepsake:'成條街咁多架車，我淨係等緊一把聲。'},
   {label:'穩陣跑一轉，返嚟慢慢飲茶',goal:'clean',
    reply:[[1,'你老竇以前都係咁講。估吓佢最怕整花乜？'],[0,'車頭個泵把？我今轉邊度都唔掂。']],
    good:[[1,'你架車就冇花。嗱，你摸吓張櫈底。'],[0,'咦，包咗兩截膠喉？'],[1,'你一見佢就跳落嚟。佢怕張櫈刮花你對腳呀。']],
    bad:[[0,'撞咗添。阿爸以前係咪好錫架車㗎？'],[1,'你睇吓櫈底嗰兩截膠喉，佢包㗎。'],[1,'你成日跳落櫈撲埋去，佢最怕刮花你對腳。']],
    keepsake:'櫈底兩截舊膠喉，原來都係阿爸嘅手工。'}
  ]}
];

const doors={
 wen:['第一季 03 完賽','form'],ting:['第一季 07 完賽','final'],
 zhuo:['完成車會盃首戰','mo'],qiao:['跑完《開門嗰個》或《失焦》','25run','32run'],
 jia:['完成第三季《水壩嗰邊》','31run'],pei:['完成第三季《唔好郁》','33run']
};
arcs.sort((a,b)=>Object.keys(doors).indexOf(a.id)-Object.keys(doors).indexOf(b.id));
const get=id=>arcs.find(a=>a.id===id);
const ready=p=>!!p&&p.events.some(e=>doors[p.id]?.slice(1).includes(e.id));
const goals={
 follow:[0,'跟車','落後 3 至 32 米，累積跟車 5 秒'],
 catch:[0,'追越','從後追上，搶先過線'],
 clean:[1,'零碰撞','跑畢全程，碰撞 0 次'],
 lead:[1,'領跑','帶頭起步，搶先過線'],
 photo:[2,'合照','首車過線一刻，相距 20 米內']
};
function pass(goal,r){
 if(!r)return false;
 switch(goal){
  case 'follow':return r.ms>=5000;
  case 'photo':return r.cm<=2000;
  case 'clean':return r.hits===0;
  case 'lead':case 'catch':return r.won===true;
  default:return false
 }
}
const num=(v,cap)=>Number.isInteger(v)&&v>=0&&v<=cap;
const record=r=>r&&typeof r.won==='boolean'&&num(r.ms,3600000)&&num(r.cm,60000)&&num(r.hits,9999)?
 {won:r.won,ms:r.ms,cm:r.cm,hits:r.hits}:null;
function row(a,data){
 const d=data?.[a.id],best=[0,1].map(i=>record(d?.best?.[i]));
 const pick=num(d?.pick,1)?d.pick:0,frame=num(d?.frame,20)?d.frame:0;
 const last=record(d?.last),choice=a.choices[pick];
 let phase=['intro','reply','grid','post'].includes(d?.phase)?d.phase:'';
 if(phase==='post'&&(!last||!best[pick]))phase='';
 const size=phase==='intro'?a.intro.length+1:phase==='reply'?choice.reply.length:
  phase==='post'?(pass(choice.goal,last)?choice.good:choice.bad).length:1;
 return {phase,frame:Math.min(size-1,frame),pick,best,last:phase==='post'?last:null}
}
function normalise(data){
 const out={};
 for(const a of arcs){
  const d=row(a,data);
  if(d.phase||d.best.some(Boolean))out[a.id]=d
 }
 return out
}
// A best result survives retries, including a slower result on a second tab.
function better(goal,prev,next){
 if(!prev)return next;
 if(!next)return prev;
 const score=r=>goal==='follow'?r.ms:goal==='clean'?-r.hits:goal==='photo'?-r.cm:r.won?r.cm:-r.cm;
 return pass(goal,next)!==pass(goal,prev)?pass(goal,next)?next:prev:score(next)>score(prev)?next:prev
}
function merge(local,remote,base){
 const out=normalise(remote),here=normalise(local),then=normalise(base);
 for(const [id,d] of Object.entries(here)){
  if(JSON.stringify(d)===JSON.stringify(then[id]))continue;
  d.best=d.best.map((v,i)=>better(get(id).choices[i].goal,out[id]?.best[i],v));
  out[id]=d
 }
 return out
}
function credit(id,events,data){
 const a=get(id);
 if(!a||!data?.[id]||!ready({id,events}))return [];
 const d=row(a,data);
 return d.best.flatMap((r,i)=>{
  if(!r)return [];
  const c=a.choices[i],ok=pass(c.goal,r);
  return [{id:'side604'+i,points:ok?6:3,label:a.title+' · '+c.label+(ok?'　達成':'　同行')}]
 })
}
function step(d,action){
 const a=get(d.id),c=a.choices[d.pick],state={...d,frame:0};
 if(action==='start')return {...state,phase:'intro'};
 if(action==='retry'&&d.phase==='post')return {...state,phase:'grid',last:null};
 if(action==='choose'&&['reply','grid','post'].includes(d.phase))return {...state,phase:'intro',frame:a.intro.length,last:null};
 if(d.phase==='intro'&&d.frame===a.intro.length){
  if(action==='p0'||action==='p1')return {...state,phase:'reply',pick:+action[1]};
  return d
 }
 if(action!=='next')return d;
 if(d.phase==='intro')return {...d,frame:d.frame+1};
 if(d.phase==='reply')return d.frame+1<c.reply.length?{...d,frame:d.frame+1}:{...state,phase:'grid'};
 if(d.phase==='post'){
  const lines=pass(c.goal,d.last)?c.good:c.bad;
  return d.frame+1<lines.length?{...d,frame:d.frame+1}:{...state,phase:'',last:null}
 }
 return d
}
// Use simulation time, never wall time. Freeze the gap at the first finish.
// Continuing to drive after the other car stops cannot improve either goal.
function observe(r){
 const m=r.side604;
 if(!m||m.gap!=null)return;
 const diff=r.bot.s-r.p.s,dt=Math.max(0,r.time-m.at);
 if(diff>=3&&diff<=32&&r.p.v>0)m.follow+=dt;
 m.at=r.time;
 if(r.done||r.bot.finishTime!=null)m.gap=Math.abs(diff)
}
function settle(r){
 const m=r.side604,d=m?.ticket;
 if(!r.done||!d||d.phase!=='grid'||m.settled)return null;
 observe(r);
 const last=record({won:r.won,ms:Math.min(3600000,Math.floor(m.follow*1000+1e-6)),
  cm:Math.min(60000,Math.ceil(m.gap*100-1e-6)),hits:Math.min(9999,r.p.hit)});
 if(!last)return null;
 m.settled=true;
 const best=d.best.slice(),goal=get(d.id).choices[d.pick].goal;
 best[d.pick]=better(goal,best[d.pick],last);
 return {...d,phase:'post',frame:0,best,last}
}
function gauge(goal,r){
 return goal==='follow'?'跟車 '+(Math.floor(r.ms/100)/10).toFixed(1)+' 秒':goal==='clean'?'碰撞 '+r.hits+' 次':
 goal==='photo'?'相距 '+(Math.ceil(r.cm/10)/10).toFixed(1)+' 米':r.won?'率先過線':'第二名過線'
}
function hud(r){
 const m=r.side604,g=m.goal,dist=r.bot.s-r.p.s;
 if(g==='follow')return m.follow>=5?'跟車達成':(m.gap!=null?'跟車':dist<3?'收油':dist>32?'追近':'跟車')+' '+(Math.floor(m.follow*10)/10).toFixed(1)+'/5s';
 if(g==='photo')return '合照 '+Math.ceil(m.gap??Math.abs(dist))+'/20m';
 if(g==='clean')return '碰撞 '+r.p.hit+' 次';
 return dist>0?'落後 '+Math.ceil(dist)+'m':'領先 '+Math.floor(-dist)+'m'
}

// Only cast IDs, artwork keys and script strings come from the authored
// catalogue. No strings from the imported save become markup or URLs.
const button=(k,label,css='')=>'<button class="'+css+'" data-a="arc'+k+'">'+label+'</button>';
const photo=(asset,css,cover='')=>'<img draggable="false" alt="" class="'+css+'" src="./assets/'+asset+'.webp" data-backup="'+cover+'">';
const actor=(id,n,css)=>photo(id+n,css,id+'0');
// The drive briefing keeps the uniform. The meeting, afterword and
// keepsake have their own outfits and expressions.
const casual=(id,n,css)=>photo(id+'-day'+n,css+' day607',id+'0');
function fallback(e){
 const img=e.target;
 if(img.tagName!=='IMG'||!img.hasAttribute('data-backup'))return;
 const backup=img.dataset.backup;
 if(backup&&!img.src.endsWith('/'+backup+'.webp')){
  img.classList.remove('day607');img.dataset.backup='';img.src='./assets/'+backup+'.webp'
 }else img.hidden=true
}
function echo(a,save){
 if(a.id==='ting'){
  const prom=save.choices?.promise34;
  if(prom===0)return '約定　／　返德記影全家福';
  if(prom===1)return '約定　／　川龍飲頭啖茶';
  return '第一季　／　德記雙人組'
 }
 return '同行　／　'+doors[a.id][0]
}
const unfinished={
 ting:['鬧鐘改咗名。下次響，記住直接問佢。','早餐到我請。佢仲記得我唔食辣。'],
 wen:['報告寫到最後一行，仲有個人陪我。','嗰晚差啲要重抄成張點名紙。'],
 zhuo:['兩個徒弟話，下次想睇翔哥點過師傅。','佢哋想睇多次嗰下，今次識得問點解。'],
 qiao:['兩張相，阿媽話留返個位畀下次。','阿媽問後面嗰個學咗幾耐車。'],
 jia:['有個錯字做記認，把士巴拿終於冇再擺錯箱。','下次見面，記住拎埋支刻字筆。'],
 pei:['喺茶樓聽到引擎聲，忽然好掛住阿爸。','嗰日淨係顧住睇架車，差啲睇漏櫈底。']
};
// A brief cutaway is tied to a line, so a restored checkpoint keeps its shot.
const inserts={wen:[3,'pass4'],ting:[3,'ins3'],zhuo:[2,'set5'],qiao:[0,'ins18'],jia:[2,'ins17'],pei:[1,'pass5']};
function line604(a,d,text,save){
 if(d.phase!=='post')return text;
 if(d.last.won&&d.last.ms<5000&&d.frame===0){
  if(a.id==='jia'&&d.pick===1)return '一心急就過咗你，個翔字又要等多陣喇。';
  if(a.id==='pei'&&d.pick===0)return '一早衝咗去前面，有冇聽到我架車把聲？'
 }
 if(a.id!=='ting')return text;
 if(!d.pick&&d.frame===0&&d.last.ms<5000&&d.last.won)return '叫你跟我，又走咗去前面。心急問我嘢呀？';
 if(d.frame!==2||d.pick||d.last.ms<5000)return text;
 if(save.choices?.promise34===1)return '川龍吖。今次唔使留位，一齊行入去。';
 if(save.choices?.promise34===0)return '去晒相吖。今次影張得我哋兩個嘅。';
 return text
}
function mount(args){
 const {people,save,places,car,id,album,card}=args;
 const person=a=>people.find(p=>p.id===a.id);
 const entry=a=>row(a,save.side604);
 const open=a=>ready(person(a));
 const done=a=>open(a)&&entry(a).best.some(Boolean);
 const count=arcs.reduce((n,a)=>n+(open(a)?entry(a).best.filter(Boolean).length:0),0);
 const header=(back,title,side)=>'<header>'+button('Back','‹　'+back)+'<b>'+title+'</b>'+side+'</header>';
 const board=()=>{
  const n=arcs.filter(done).length;
  const tiles=arcs.map((a,i)=>{
   const p=person(a),d=entry(a),locked=!open(a),total=d.best.filter(Boolean).length;
   const progress={intro:'續看',reply:'續看',grid:'待出發',post:'賽後'}[d.phase];
   const name=p.met?p.name:'未相識';
   const line=locked?doors[a.id][0]:places[a.venue][2]+'　·　600 m';
   return '<button class="arcTile '+(locked?'locked':progress?'resume':'')+'" '+(locked?'disabled':'data-a="arcOpen'+i+'"')+'>'+
    photo('set'+a.set,'arcBg')+(p.met?casual(a.id,0,'arcLead'):'')+
    '<em>0'+(i+1)+'　/　'+name+'</em><strong>'+(p.met?a.title:'未解鎖')+'</strong><small>'+line+'</small>'+
    '<i>'+(locked?'鎖定':progress||(!total?'開始　›':total+' / 2　↻'))+'</i></button>'
  }).join('');
  const action=arcs.some(open)?button('Album','同行手記　'+count+' / 12　›','gold'):button('Story','前往故事模式　›','gold');
  return header('人物羈絆','人物支線　'+n+' / 6',action)+'<div class="arcGrid">'+tiles+'</div>'+
   '<footer>'+(arcs.some(open)?'每段故事有兩個選擇　·　完賽留下手記，達標加深羈絆':'跟主線相識，再約角色上路。完成第一季 03 即可赴約。')+'</footer>'
 };
 const gallery=()=>{
  const tiles=arcs.map((a,i)=>{
   const d=entry(a),p=person(a);
   return '<article><div><b>'+ (p.met?p.name:'未相識')+'</b><span>'+(open(a)?a.title:doors[a.id][0])+'</span></div>'+
    a.choices.map((c,j)=>{
     const run=open(a)&&d.best[j];
     return run?button('Card'+(i*2+j),'<b>'+c.label+'</b><span>'+(pass(c.goal,run)?'★ 達成':'已完賽')+'　›</span>','memo'):
      open(a)?button('Open'+i,'<b>'+goals[c.goal][1]+'</b><span>未收錄　›</span>','empty'):'<div class="empty">—</div>'
    }).join('')+'</article>'
  }).join('');
  return header('人物支線','同行手記　'+count+' / 12','')+'<section class="arcShelf">'+tiles+'</section>'
 };
 if(album&&card==null)return gallery();
 const a=get(id);
 if(!a||!open(a))return board();
 const d=entry(a),p=person(a),c=a.choices[card??d.pick],goal=goals[c.goal],place=places[a.venue][2];
 const post=d.phase==='post',grid=d.phase==='grid',reply=d.phase==='reply';
 const pick=d.phase==='intro'&&d.frame===a.intro.length;
 const run=card==null?d.last:d.best[card],ok=pass(c.goal,run);
 const play=post?(ok?c.good:c.bad):reply?c.reply:a.intro;
 const [she,text]=play[d.frame]||[1,''];
 const backdrop=a.id==='ting'?'pass2':a.id==='wen'&&post?'set1':a.id==='pei'&&!post?'pass5':'set'+a.set;
 const bg=photo(backdrop,'arcBg'),face=a.faces[card!=null||post?(ok?2:3):reply||grid||pick?1:0];
 const title=p.name+'　／　'+a.title;
 if(card!=null&&run){
  return bg+header(album?'同行手記':'人物支線','同行手記',button('Replay',d.phase?'續看支線　›':'再選一次　›','gold'))+
   '<article class="arcCard">'+casual(a.id,ok?1:0,'arcPrint')+'<div><small>最佳記錄　／　'+place+'　·　600 m</small><h1>'+title+'</h1>'+
   '<p>'+(ok?c.keepsake:unfinished[a.id][card])+'</p><strong>'+(ok?'★ 達成':'已完賽')+'　'+gauge(c.goal,run)+'</strong><span>'+c.label+'　·　羈絆 '+(ok?'6':'3')+' 點</span></div>'+
   (a.id==='ting'?button('Sunday','星期日，九點　›','gold sunday607'):'')+'</article>'
 }
 const back=header('人物支線',title,'<small>'+(post?'賽後　／　'+place:grid?'封路練習　／　600 m':echo(a,save))+'</small>');
 if(grid){
  return bg+actor(a.id,face,'arcDriver')+back+
   '<section class="arcBrief"><small>'+place+'　／　'+car+'</small><h1>'+goal[1]+'</h1><p>'+goal[2]+'</p><span>完賽得 3 點，達標共 6 點。每個選擇只計最佳成績。</span>'+
   '<div>'+button('Choose','重新選擇')+button('Drive','出發　›','gold')+'</div></section>'
 }
 const last=d.frame===play.length-1;
 const response=post?'<div class="arcResult">'+(ok?'★ 達成':'未達標')+'　'+gauge(c.goal,run)+'　·　'+p.rank+' '+p.points+' / 100</div>':'';
 const talk=pick?'<section class="arcPicks"><b>阿翔，你點揀？</b><div>'+a.choices.map((v,j)=>
   button('Pick'+j,'<strong>'+v.label+'</strong><small>'+goals[v.goal][2]+'</small>')).join('')+'</div></section>':
   '<section class="arcSpeech">'+response+'<div><b>'+(she?p.name:'阿翔')+'</b><small>'+ (post?'賽後':reply?'約定':'碰面')+'　'+(d.frame+1)+' / '+play.length+'</small></div>'+
    '<p>'+line604(a,d,text,save)+'</p>'+(post&&last?button('Retry','再跑一次','reRun'):'')+
    button('Next',post&&last?'查看手記　›':last?reply?'準備出發　›':'選擇　›':'下一句　›','gold')+'</section>';
 const [frame,insert]=inserts[a.id];
 if(!pick&&d.phase==='intro'&&d.frame===frame)return bg+photo(insert,'arcCut')+back+talk;
 const react=['ting','qiao','jia','wen'].includes(a.id);
 const f=post?(ok?[1,0,1]:[react?2:0,0,1])[d.frame]:
  pick?0:reply?(d.frame?1:0):a.id==='ting'?[2,0,2,0,1,1][d.frame]:
  (react?[0,0,2,2,1,1]:[0,0,1,0,1,1])[d.frame];
 const x=post?(ok?[0,1,1]:[2,0,1])[d.frame]:[0,2,0,2,0,1][d.frame];
 return bg+'<div class="arcPair '+(pick?'pair':she?'right':'left')+'">'+casual('xiang',x??0,'arcX')+
  casual(a.id,f??0,'arcY')+'</div>'+back+talk
}
return {arcs,get,goals,ready,row,normalise,merge,step,settle,observe,hud,credit,pass,mount,fallback}
})();
