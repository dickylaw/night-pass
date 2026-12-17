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
 const state={phase,frame:Math.min(size-1,frame),pick,best,last:phase==='post'?last:null};
 const after=afterData(d?.after614,best);
 if(after)state.after614=after;
 return state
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
  const a=get(id);
  out[id]=mergeSide(a,d,row(a,out),row(a,then))
 }
 return out
}
function credit(id,events,data){
 const a=get(id);
 if(!a||!data?.[id]||!ready({id,events}))return [];
 const d=row(a,data);
 const awards=d.best.flatMap((r,i)=>{
  if(!r)return [];
  const c=a.choices[i],ok=pass(c.goal,r);
  return [{id:'side604'+i,points:ok?6:3,label:a.title+' · '+c.label+(ok?'　達成':'　同行')}]
 });
 const saved=d.after614?.saved;
 if(saved){
  const e=evenings[id];
  awards.push({id:'evening614',points:2,label:e.object+' · '+e.answers[saved.answer].label})
 }
 return awards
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
 const {people,save,places,car,id,album,card,after,fromCard}=args;
 const person=a=>people.find(p=>p.id===a.id);
 const entry=a=>row(a,save.side604);
 const open=a=>ready(person(a));
 const done=a=>open(a)&&entry(a).best.some(Boolean);
 const count=arcs.reduce((n,a)=>n+(open(a)?entry(a).best.filter(Boolean).length:0),0);
 const header=(back,title,side)=>'<header>'+button('Back','‹　'+back)+'<b>'+title+'</b>'+side+'</header>';
 if(after==='shelf')return shelf614(header,open,entry,person);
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
  const collected=arcs.filter(a=>open(a)&&entry(a).after614?.saved).length;
  const evening=button('Evenings','散場之後　'+collected+' / 6','show614');
  return header('人物羈絆','人物支線　'+n+' / 6',evening+action)+'<div class="arcGrid">'+tiles+'</div>'+
   '<footer>'+(arcs.some(open)?'完賽留下手記　·　到「散場之後」赴約，收集信物':'跟主線相識，再約角色上路。完成第一季 03 即可赴約。')+'</footer>'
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
 if(after&&d.best[card])return evening614(a,p,d,card,header,after,fromCard);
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
   button('After',d.after614?.watch[card]?'續看散場之後　›':'散場之後　›','meet614')+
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

const evenings={
wen:{
 title:'尾車之後',place:'川龍',object:'紅帶手錶',
 open:[
  '份報告簽好喇。咦，我隻錶仲計緊時。',
  '冇報告寫，今晚可以早啲停錶喇。',
  '你哋隔咁遠，杯茶飲完，隻錶仲行緊。',
  '我一啖氣報晒兩個時間，你估隻錶停咗未？'
 ],
 lines:[
  '尾車都返咗嚟，仲計緊邊個呀？',
  '我囉。由尾車過線，到收咪、摺枱、鎖門。',
  '晚晚都係我包尾。今晚有冇計快啲呀？'
 ],
 answers:[
  {label:'我摺枱，你收咪。',lines:[
    '你識唔識摺㗎？枱底有粒掣……',
    '撳住，向入推。搞掂，鎖門啦。',
    '停錶！嘩，原來我趕得切尾班車㗎！'
   ],note:'第一次趕得切尾班車，仲有時間揀個窗邊位。',radio:'廿四號，留力摺枱呀！'},
  {label:'咁我陪你包尾囉。',lines:[
    '你唔係約咗人食宵夜咩？',
    '係呀。嗰個人戴住隻紅色錶，仲未收工。',
    '……等我除低隻錶先。食嘢唔好催我。'
   ],note:'隻錶擺咗喺糖罌隔籬。嗰餐食咗幾耐，真係唔知。',radio:'今晚食咩？過線先講。'}
 ]
},
zhuo:{
 title:'師傅份功課',place:'川龍',object:'走線簿',
 open:[
  '嗰兩個仲畫緊你下次可以點過我呀。',
  '你過我嗰吓，兩個徒弟畫咗兩個版本。',
  '播到你撞嗰吓，兩個一齊嗌停。',
  '問我驚唔驚嗰張紙，我黐咗落本簿度。'
 ],
 lines:[
  '紅線、藍線……呢頁又係邊個畫㗎？',
  '我。佢哋話師傅都要交功課，仲出埋題目。',
  '「隔籬有架車，你仲行唔行到條紅線？」'
 ],
 answers:[
  {label:'畫埋我架車落去吖。',lines:[
    '吓？你擺架車喺度，我點行紅線呀？',
    '你啱啱答咗佢哋喇。',
    '係喎。成晚兩架車，我淨係畫咗自己。'
   ],note:'翔哥畫咗個細方格，我成條紅線要畫過。',radio:'望到你個方格喇！'},
  {label:'你揀藍線，我行紅線。',lines:[
    '出彎嗰度兩條線會撞埋㗎喎。',
    '咁我早啲收油，等你過咗先。',
    '慢住，呢句你自己寫。聽日你同我一齊交。'
   ],note:'交咗半頁功課，另外半頁有翔哥個簽名。',radio:'翔哥，今日你行邊條線？'}
 ]
},
pei:{
 title:'門口個位',place:'荃灣',object:'舊木櫈',
 open:[
  '頭先掛住聽車聲，而家考吓你眼力。',
  '聽聲你就叻喇。睇吓你眼力又點。',
  '架車花咗少少，呢張櫈仲花過佢呀。',
  '架車冇花。張櫈就畀你刮花晒喇。'
 ],
 lines:[
  '櫈底兩截膠喉中間……有個「培」字？',
  '你老竇怕你刮親腳，搵我張櫈嚟包膠喉。',
  '借嚟畀你坐一朝咋。幾時還畀我呀？'
 ],
 answers:[
  {label:'即刻還。培叔，請坐。',lines:[
    '咦，坐呢度望到成條街㗎喎。',
    '你自己張櫈，你唔知咩？',
    '嗰陣背脊向街，對住你餵粥㗎嘛。'
   ],note:'阿翔搬埋自己張櫈過嚟，兩個一齊望街。',radio:'今日門口個位我坐㗎。'},
  {label:'下星期再借多朝，得唔得？',lines:[
    '得。照舊我六點半嚟幫你霸位。',
    '下次我霸。你七點先嚟，瞓多陣。',
    '好呀。咁多年，終於輪到有人等我飲茶。'
   ],note:'七點先到。阿翔已經幫我洗好咗隻杯。',radio:'下次飲茶，到你霸位喇。'}
 ]
},
 ting:{title:'隔籬嗰個位',place:'荃灣街市街',object:'兩張戲飛',
  open:[
   '上次叫你跟實我。今晚行街，得唔得呀？',
   '揸車就跟得咁貼，行街就跟唔切我？',
   '嗰朝你請早餐，今晚輪到我請喇。',
   '上次我請腸粉，今次連戲飛都買埋喇。'
  ],
  lines:['兩張飛？廿四、廿五，咁啱嘅？','我特登揀㗎。你有冇發覺，每次一齊出車……','你望住我車尾，我望住塊鏡。幾時試過坐埋一齊？'],
  answers:[
   {label:'今晚坐你隔籬，部電話都熄埋。',lines:['咁散場點叫車呀？','行返去囉。行慢啲，唔使追。','好呀。咁散場行大路吖，嗰邊遠啲。'],
    note:'行到街尾，佢問我可唔可以行多轉。',radio:'今晚行慢啲，而家跟實呀。'},
   {label:'下次我買飛。你揀邊套？',lines:['仲有下次㗎？','你連下個星期嘅場次都圈埋喇。','……背面嗰套呀。前面嗰套我驚。'],
    note:'下星期嗰兩張飛，我又揀咗廿四、廿五。',radio:'下場戲你買飛，記住呀。'}
  ]},
 qiao:{title:'數到十先笑',place:'淺水灣海旁',object:'小喬的相機',
  open:[
   '兩架車影唔到同一張，阿媽話佢有辦法。',
   '阿媽話，影到兩架車都唔算合照喎。',
   '嗰張我贏你嘅相，阿媽攞去印咗兩份。',
   '阿媽問個高手幾時嚟。我話你今日喺度。'
  ],
  lines:['伯母嚟咗？','坐喺嗰邊食雪糕呀。佢叫我哋企埋啲。','我一擺低部機，雙手就唔知擺邊。點算呀？'],
  answers:[
   {label:'攞住我杯雪糕，唔好畀佢溶。',lines:['喂，滴咗落你隻鞋度呀！','唔好郁。三、二……','咔嚓。慘喇，我笑到對眼都冇埋。'],
    note:'阿媽話就揀呢張。難得我笑成咁。',radio:'過線先食雪糕，今次我請！'},
   {label:'叫埋伯母，企喺我哋中間。',lines:['阿媽！借你十秒，過嚟吖！','攬住伯母，咪唔使諗對手擺邊囉。','哎呀，十秒咁快嘅？再影張，我未攬夠。'],
    note:'同阿媽隔咗七年，終於又有張合照。',radio:'阿媽聽緊呀，同佢打招呼啦！'}
  ]},
 jia:{title:'借到幾時',place:'德記車房',object:'舊士巴拿',
  open:[
   '嗰日你撞完車，借咗嗰把士巴拿。仲未還喎。',
   '你張成績表包住把士巴拿，我點捨得拆呀？',
   '上次跟唔足五秒，支刻字筆仲等緊你呀。',
   '刻完個琪字，搵咗塊布抹咗成晚。'
  ],
  lines:['做乜擺晒啲工具出嚟？','舊舖聽日交鎖匙，得返呢箱未搬。','我喺新舖執咗個空櫃桶出嚟。你話寫邊個名好？'],
  answers:[
   {label:'寫家琪。我要用，親自嚟借。',lines:['下一次你又借成年，我點算？','你行過嚟追我還囉。','得。我而家就過嚟。唔該幫我抬埋呢箱。'],
    note:'借條第一行，阿翔寫咗「隨傳隨到」。',radio:'跑完唔好走呀，有箱嘢搬。'},
   {label:'寫我哋兩個。鎖匙一人一條。',lines:['咁如果我夜晚趕住交車呢？','打畀我。我過嚟幫你，唔使自己捱。','好，今晚試吓。八點，唔好食飯住。'],
    note:'櫃桶裏面，兩條鎖匙旁邊多咗兩對筷子。',radio:'今晚八點，新舖等你開飯。'}
  ]}

};
// R61.4. A card can have its own reading position without consuming a
// second sprint or moving the driver's existing intro, grid or post-race save.
function afterData(value,best){
 if(!value||typeof value!=='object')return;
 const saved=value.saved;
 const last=saved&&num(saved.pick,1)&&best[saved.pick]&&num(saved.answer,1)?
  {pick:saved.pick,answer:saved.answer,both:saved.both===true}:null;
 const watch=best.map((r,i)=>{
  const v=value.watch?.[i];
  if(!r||!num(v?.at,7)||v.at>4&&!num(v.answer,1))return null;
  return {at:v.at,answer:v.at>4?v.answer:null}
 });
 if(last||watch.some(Boolean))return {saved:last,watch}
}
function afterPick(d){
 const pending=d.after614?.watch.findIndex(Boolean)??-1;
 return pending>=0?pending:d.best[d.pick]?d.pick:d.best[0]?0:1
}
function afterStep(d,pick,action){
 if(!num(pick,1)||!d.best[pick])return d;
 const data=d.after614||{saved:null,watch:[null,null]},watch=data.watch.slice();
 const prev=watch[pick];
 let saved=data.saved;
 if(action==='start'){
  if(prev)return d;
  watch[pick]={at:0,answer:null}
 }else if(action==='change'&&saved&&saved.pick===pick&&!prev){
  watch[pick]={at:4,answer:null}
 }else if(!prev)return d;
 else if(action==='prev'&&prev.at){
  watch[pick]={at:prev.at-1,answer:prev.at>5?prev.answer:null}
 }else if(prev.at===4){
  if(action!=='yes'&&action!=='alt')return d;
  watch[pick]={at:5,answer:action==='yes'?0:1}
 }else if(action==='next'){
  if(prev.at<7)watch[pick]={...prev,at:prev.at+1};
  else{
   saved={pick,answer:prev.answer,both:!!saved&&(saved.both||saved.answer!==prev.answer)};
   watch[pick]=null
  }
 }else return d;
 return {...d,after614:{saved,watch}}
}
function afterRadio(ticket){
 const v=ticket?.after614?.saved;
 if(!v||!get(ticket.id)||!ticket.best?.[v.pick]||!num(v.answer,1))return '';
 return evenings[ticket.id].answers[v.answer].radio
}
// A concurrent sprint can update the best result without closing the book.
// A reader moving just one bookmark must leave the other card untouched.
function mergeSide(a,here,there,base){
 const same=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 const {after614:l,...race}=here,{after614:r,...other}=there,{after614:b,...prior}=base;
 const result=same(race,prior)?other:race;
 result.best=race.best.map((v,i)=>better(a.choices[i].goal,other.best[i],v));
 const select=(x,y,z)=>same(x,z)?y:x;
 const saved=select(l?.saved,r?.saved,b?.saved);
 const watch=[0,1].map(i=>select(l?.watch[i]??null,r?.watch[i]??null,b?.watch[i]??null));
 const progress=afterData({saved,watch},result.best);
 if(progress){
  if(l?.saved&&r?.saved&&(l.saved.both||r.saved.both||l.saved.answer!==r.saved.answer))progress.saved.both=true;
  result.after614=progress
 }
 return result
}

// Hand-drawn story inserts. Each design is self-contained for offline play.
function prop614(id){
 const type=['wen','ting','zhuo','qiao','jia','pei'].indexOf(id);
 if(type<0)return '';
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 let defs='',art='';
 function paint(k,colors,axis='x'){
  const radial=axis==='r',tag=radial?'radialGradient':'linearGradient';
  const dir=radial?'cx=".36" cy=".24" r=".78"':axis==='y'?'x2="0" y2="1"':axis==='d'?'x2="1" y2="1"':'';
  defs+='<'+tag+' id="~'+k+'" '+dir+'>'+many(colors.length,i=>'<stop offset="'+(i/(colors.length-1))+'" stop-color="#'+colors[i]+'"/>')+'</'+tag+'>'
 }
 paint('steel',['474854','e5ceaf','fffef0','817e7e','3f4247','bbc7cc','fff9de','a39280','3a3e41'],'d');
 paint('rim',['fff8dc','c7bcae','f7f6e9','80878b','494950','242732','e9c69c'],'y');
 paint('ink',['464955','252831','0c121d','151822'],'y');
 const C=(r,fill,stroke='none',w=1)=>'<circle r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const ticks=(n,r,h,color,w)=>many(n,i=>'<path transform="rotate('+(i*360/n)+')" d="M0 -'+r+'v'+h+'" stroke="'+color+'" stroke-width="'+w+'"/>');
 const checks=(n,w)=>many(n,i=>'<path d="M'+(i*w)+' '+(i%2*w)+'h'+w+'v'+w+'h-'+w+'Z"/>');
 if(type===0){
  paint('red',['460f19','b72c28','ea4c37','cf342d','951922','500d19'],'y');
  paint('dial',['474750','222834','0f1420','050912'],'r');
  art=`<g transform="translate(180 119)">
   <g transform="rotate(-27)">
    <path d="M-151-29L-43-36H49L149-29Q177 4 148 36L42 43H-45L-151 35Z" fill="#020817" opacity=".5" transform="translate(1 5)"/>
    <path d="M-145-30L-42-36H49L149-28Q173 0 149 28L42 36H-45L-145 30Z" fill="url(#~red)" stroke="#551820" stroke-width="3"/>
    <path d="M-142-24L-56-29M65-29L147-22Q164 0 147 22L65 29M-142 24L-56 29" fill="none" stroke="#ffb78f" stroke-dasharray="4 3" stroke-width="1.2"/>
    <rect x="-153" y="-34" width="43" height="68" rx="8" stroke="#23202c" stroke-width="10" fill="none"/>
    <rect x="-153" y="-35" width="43" height="68" rx="8" stroke="url(#~steel)" stroke-width="8" fill="none"/>
    <path d="M-156 0H-130" stroke="url(#~rim)" stroke-width="7"/>
    <rect x="-104" y="-35" width="17" height="70" rx="4" fill="url(#~red)" stroke="#521923" stroke-width="2"/>
    ${many(4,i=>'<rect x="'+(91+i*15)+'" y="-5" width="7" height="11" rx="3" fill="#370e15" stroke="#ff8254"/>')}
    ${[-1,1].map(d=>'<path transform="scale('+d+' 1)" d="M47-51L84-41V-32H70V32H84V41L47 51Z" stroke="#2d3034" stroke-width="2" fill="url(#~rim)"/>').join('')}
    <g transform="rotate(90)">
     <rect x="68" y="-11" width="15" height="22" rx="4" fill="url(#~rim)" stroke="#202127" stroke-width="2"/>
     ${many(5,i=>'<path d="M71 '+(-7+i*3.5)+'h11" stroke="#4a4644" stroke-width="1.6"/>')}
     ${[-27,27].map(a=>'<rect transform="rotate('+a+')" x="71" y="-8" width="10" height="16" rx="2" stroke="#221f25" fill="url(#~rim)"/>').join('')}
    </g>
   </g>
   ${C(76,'#040710','url(#~steel)',6)}${C(71,'url(#~rim)')}${C(68,'url(#~dial)','#151623',2)}
   ${ticks(60,65,3,'#bdb6af',1)}${ticks(12,65,6,'#fff3ce',2)}
   <path d="M0-63A63 63 0 0 1 60-19" fill="none" stroke="#fc5136" stroke-width="4"/>
   ${C(56,'url(#~dial)','#818083',1.3)}${ticks(12,53,8,'#fff1cf',3.6)}
   ${[-26,26,0].map((x,i)=>'<g transform="translate('+x+' '+(i===2?26:0)+')">'+C(13,'#1b2027','#978d7f',1.3)+ticks(12,12,2,'#ccc4ae',.9)+'<path transform="rotate('+(75*i-20)+')" d="M0 3V-9" stroke="#ff6547" stroke-width="2"/></g>').join('')}
   <g fill="#dd4333" transform="translate(-10 -36)">${checks(6,3)}</g>
   <path d="M-3 3L-36-20L-30-21L3-3Z M-2-3L38-30L4 3Z" fill="#fff4d9" stroke="#9e9284" stroke-width="1"/>
   <path d="M-5 14L18-49" stroke="#fa372d" stroke-width="2.3"/>${C(5,'url(#~steel)','#0b131c',1)}
   <path d="M-61-4A61 61 0 0 1 40-46Q-26-36-51 30Z" fill="#fff9df" opacity=".07"/>
  </g>`
 }
 if(type===1){
  paint('paper',['fff3d4','ffdfa2','ffefbb','efb476'],'d');
  const shape='M3 0H246V31A10 10 0 0 0 246 51V82H0V51A10 10 0 0 0 0 31V0Z';
  art=many(2,i=>`<g transform="translate(${41+i*30} ${34+i*78}) rotate(${i?9:-9} 123 41)">
   <path d="${shape}" fill="#070b12" opacity=".46" transform="translate(2 8)"/>
   <path d="${shape}" fill="#a86b42" transform="translate(0 3)"/>
   <path d="${shape}" fill="url(#~paper)" stroke="#ffe9bc"/>
   <path d="M175 0V82" stroke="#845039" stroke-width="1.6" stroke-dasharray="4 4"/>
   <path d="M16 7H167V75H16Z" fill="${i?'#b83f29':'#223849'}"/>
   <circle cx="90" cy="39" r="24" fill="#ffbd64"/>
   <path d="M17 59V45H31V38H41V47H51V32L55 26L59 32V51H66V40L72 34V25H74V42H79V47H88V34H94V43H99V28L102 19L105 28V47H116V36H120V24L128 32V47H134V42H146V51H154V43H166V60Z" fill="${i?'#55232b':'#0c1d2d'}"/>
   <path d="M20 61H160M46 64H74M90 64H145" stroke="#ffce81" stroke-width="2"/>
   ${many(2,j=>'<path d="M18 '+(j?71:11)+'h147" stroke="#ffe2a7" stroke-dasharray="5 4" stroke-width="4"/>')}
   <g fill="${i?'#982721':'#193244'}">
    <text x="206" y="52" font-size="38" font-family="Arial,sans-serif" font-weight="900" text-anchor="middle">${24+i}</text>
    <path d="M185 13H228M185 57H228" stroke="currentColor" color="#663e31" stroke-width="1.6"/>
    ${many(13,j=>'<rect x="'+(185+3.4*j)+'" y="61" width="'+(j%3?1.3:2.7)+'" height="10"/>')}
   </g>
   <path d="M4 2H244M4 80H244" stroke="#d5955f" opacity=".7"/>
  </g>`)
 }
 if(type===2){
  paint('book',['fffbee','ead7b5','fff2d1'],'d');
  art=`<g transform="rotate(-8 173 116)">
   <rect x="57" y="27" width="226" height="193" rx="10" fill="#060c15" opacity=".5"/>
   <rect x="53" y="20" width="226" height="193" rx="10" fill="#163549" stroke="#487183" stroke-width="2"/>
   <rect x="60" y="25" width="210" height="181" rx="5" fill="#b9976a"/>
   <rect x="58" y="21" width="211" height="181" rx="5" fill="#e2c795"/>
   <path d="M58 20H268V168L237 198H58Z" fill="url(#~book)"/>
   <g stroke="#568590" stroke-width=".7" opacity=".34">
    ${many(13,i=>'<path d="M78 '+(31+12*i)+'h177"/>')}
    ${many(15,i=>'<path d="M'+(81+12*i)+' 25v155"/>')}
   </g>
   <path d="M92 23V195" stroke="#cd7663"/>
   ${many(11,i=>'<g transform="translate(68 '+(33+i*15)+')">'+C(4,'#5a4431')+'<path d="M-18 3Q-21-8-1 0" stroke="#29252a" stroke-width="5" fill="none"/><path d="M-18 2Q-19-7-1-1" stroke="#fbefd1" stroke-width="2" fill="none"/></g>')}
   <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M115 161L136 85C150 30 234 49 208 110L190 152" stroke="#484649" stroke-width="36"/>
    <path d="M115 161L136 85C150 30 234 49 208 110L190 152" stroke="#f2e8d8" stroke-width="32"/>
    <path d="M130 166L149 89C159 52 211 61 194 103L175 147" stroke="#9f8771" stroke-width="3" stroke-dasharray="6 7"/>
    <path d="M106 168L124 97Q140 38 182 54Q215 66 198 106L182 138M177 123L182 138L195 133" stroke="#176894" stroke-width="4"/>
    <path d="M119 174L143 89Q156 49 193 72Q220 86 210 117L199 160M194 147L199 160L211 153" stroke="#d13f35" stroke-width="4"/>
   </g>
   <g transform="translate(207 31)" fill="#38404b">${checks(7,6)}</g>
   <path d="M237 198L232 165L268 168Z" fill="#a07856"/><path d="M237 198L236 168H268Z" fill="#fffcea"/>
  </g>
  <g transform="translate(306 45) rotate(14)">
   <rect x="-6" y="3" width="14" height="131" fill="#130a10" opacity=".4"/>
   <path d="M-7 0H7V126L0 149L-7 126Z" fill="#f0be80"/>
   <path d="M-7 0H7V126L0 123L-7 126Z" fill="#b52e23"/><path d="M-5 0H-2V124H-5Z" fill="#ff835b"/>
   <path d="M-7 9H7V22H-7Z" fill="url(#~steel)"/><path d="M-3 140H3L0 149Z" fill="#302d30"/>
  </g>`
 }
 if(type===3){
  paint('lens',['51aeaa','22516a','171935','0b1328','573061'],'r');
  paint('strap',['332443','764781','c398cf','714b8c','452450'],'d');
  art=`<g transform="translate(5 4) scale(.97) rotate(6 180 120)">
   <g fill="none">
    <path d="M69 100C-24 117 22 204 66 206Q191 227 298 194C362 175 342 74 286 88" stroke="#281732" stroke-width="19"/>
    <path d="M69 100C-24 117 22 204 66 206Q191 227 298 194C362 175 342 74 286 88" stroke="url(#~strap)" stroke-width="15"/>
    <path d="M69 100C-24 117 22 204 66 206Q191 227 298 194C362 175 342 74 286 88" stroke="#daaadc" stroke-width="1.5" stroke-dasharray="3 3" opacity=".78"/>
   </g>
   <rect x="61" y="61" width="243" height="131" rx="16" fill="#080711" opacity=".63"/>
   ${[84,140,238].map((x,i)=>'<g transform="translate('+x+' '+(i===1?46:40)+')"><rect width="'+(i===1?19:37)+'" height="19" rx="3" fill="url(#~steel)" stroke="#201d21"/>'+many(i===1?4:10,j=>'<path d="M'+(3+3*j)+' 2v12" stroke="#403e43" stroke-width="1"/>')+'</g>').join('')}
   <rect x="59" y="54" width="242" height="131" rx="13" fill="url(#~steel)" stroke="#141321" stroke-width="3"/>
   <rect x="57" y="55" width="244" height="37" rx="8" fill="url(#~steel)"/>
   <path d="M62 56H297M61 90H299" stroke="#fff5d6" stroke-width="2"/>
   <rect x="57" y="93" width="246" height="82" rx="6" fill="url(#~ink)" stroke="#0b0d19" stroke-width="2"/>
   <rect x="76" y="63" width="36" height="20" rx="4" fill="#151824" stroke="#373437" stroke-width="3"/>
   <rect x="82" y="67" width="24" height="11" rx="2" fill="url(#~lens)"/>
   <path d="M259 65h24v16h-24z" fill="#22232a"/><path d="M262 68h12l-7 9h-5z" fill="#7c8e8c"/>
   <rect x="220" y="64" width="29" height="15" rx="2" fill="#fbf0cf" stroke="#57504b" stroke-width="2"/>
   ${many(6,i=>'<path d="M'+(224+i*4)+' 65v12" stroke="#a79f94"/>')}
   <rect x="69" y="97" width="41" height="74" rx="9" fill="url(#~ink)" stroke="#060910" stroke-width="2"/>
   ${many(7,i=>'<path d="M'+(75+i*5)+' 108v51" stroke="#555256" stroke-width="1.5"/>')}
   <circle cx="261" cy="111" r="8" fill="#c33529" stroke="#ece3cc" stroke-width="2"/>
   ${[56,304].map(x=>'<circle cx="'+x+'" cy="98" r="8" stroke="#e8b36c" stroke-width="3.5" fill="#453338"/>').join('')}
   <g transform="translate(183 129)">
    ${C(63,'#0f1116','url(#~steel)',7)}${C(58,'url(#~rim)','#252633',2)}
    ${ticks(72,57,5,'#1c202b',2)}${C(51,'#111721','#e6cca0',2)}
    ${ticks(36,47,3,'#74737a',1.5)}${C(40,'#0b0e14','url(#~steel)',2)}
    ${C(35,'url(#~lens)','#16111e',2)}${C(25,'none','#8d93b5')}${C(19,'#090f20','#323c59',3)}
    <path d="M-30-12A32 32 0 0 1 12-29L-8-13Z" fill="#96f3ee" opacity=".55"/>
    <ellipse cx="-8" cy="-11" rx="8" ry="5" fill="#fff9eb" opacity=".88"/>
    <circle cx="18" cy="16" r="5" fill="#bd71a7" opacity=".75"/>
   </g>
  </g>`
 }
 if(type===4){
  paint('alloy',['554945','d4ccc0','fcf4df','c2bcae','7a7879','bba788','ffe6ba'],'y');
  const shape='M-97-17L72-17Q85-18 94-33Q117-59 149-40L118-28L111-4L132 13L164 2Q158 44 115 42Q98 41 85 24L72 17H-97A32 32 0 1 1-97-17Z M-125-19L-108-10V10L-125 19L-142 10V-10Z';
  art=`<g transform="translate(178 116) rotate(-28)">
   <path d="${shape}" fill-rule="evenodd" fill="#070b13" opacity=".54" transform="translate(-3 12)"/>
   <path d="${shape}" fill-rule="evenodd" fill="#55473a" stroke="#211f25" stroke-width="3" transform="translate(-2 6)"/>
   <path d="${shape}" fill-rule="evenodd" fill="url(#~alloy)" stroke="url(#~steel)" stroke-width="3"/>
   <path d="M-94-15H73Q86-16 96-31Q115-51 141-41M-92 13H74L87 20" fill="none" stroke="#fff6e2" stroke-width="2.4"/>
   <path d="M-99-8H79L85 0L79 9H-99L-94 0Z" fill="#5a534b" stroke="#fff0bf" stroke-width="1.4"/>
   <path d="M-96-5H77L81 0L77 8H-96Z" fill="url(#~steel)"/>
   <g transform="translate(-125)">
    ${C(26,'none','#625e58',3)}${C(24,'none','#fbf0e3',1.7)}
    ${ticks(24,29,3,'#745e48',1.4)}
   </g>
   <path d="M-87-19H-5L7 19H-80Z" fill="#45261e" stroke="#352021" stroke-width="2"/>
   ${many(7,i=>'<path transform="translate('+(-87+i*12)+' 0)" d="M0-19H11L22 19H10Z" fill="'+['#855039','#a26341','#734834'][i%3]+'" stroke="#392119" stroke-width="1.5"/><path transform="translate('+(-87+i*12)+' 0)" d="M2-13L13-12M3-9L14-8M9 12L18 13" stroke="#e4a169" opacity=".67"/>')}
   <path d="M19 2L42-6L33 1L42 3L28 6Z M66-5L50-1L43 5H55Z" fill="#564439"/>
   <path d="M85-19L108 16L103 13L112 31" fill="none" stroke="#6e3423" stroke-width="4"/>
   <path d="M86-19L109 16L104 13L113 31" fill="none" stroke="#ffb445" stroke-width="2"/>
   <path d="M95 14L107 34M113 26L127 20M48 12L58 14M-92 7L-90 13M136 28L144 21" fill="none" stroke="#fff8e3" stroke-width="1.5"/>
  </g>`
 }
 if(type===5){
  paint('lacquer',['402115','b05a2b','e5a05e','8a411f','532718','351918']);
  paint('seat',['ffcb79','d97a3f','b45625','7c341e'],'r');
  paint('hose',['11271f','38776b','558e7a','29584d','0d261d']);
  const leg=(x,y,lean,sleeve)=>`<g transform="translate(${x} ${y}) rotate(${lean})">
   <rect x="-11" y="-3" width="22" height="131" rx="4" fill="url(#~lacquer)" stroke="#44231b" stroke-width="2"/>
   <path d="M-6 5V117M3 13L1 50L4 113" stroke="#5d2818" stroke-width="1.4" fill="none"/>
   ${sleeve?`<rect x="-14" y="78" width="28" height="51" rx="5" fill="url(#~hose)" stroke="#0a211b" stroke-width="2"/>
    <path d="M-13 82H13M-13 124H13" stroke="#96b09a" stroke-width="1.5"/>
    <path d="M-14 90L14 94M-14 95L14 89M-14 97H14" stroke="#edb862" stroke-width="2.5"/>`:''}
  </g>`;
  art=`<ellipse cx="180" cy="194" rx="103" ry="21" fill="#030815" opacity=".34"/>
  ${leg(150,48,3,false)}${leg(243,53,-7,false)}
  <path d="M149 136L252 141M106 166L149 136M210 172L251 141" stroke="#46241b" stroke-width="16"/>
  <path d="M149 133L252 138M106 163L149 133M210 169L251 138" stroke="#94441f" stroke-width="6"/>
  ${leg(118,82,8,true)}${leg(202,91,-5,true)}
  <path d="M110 155L203 166" stroke="#421a12" stroke-width="18"/>
  <path d="M110 152L203 163" stroke="#bd6936" stroke-width="9"/>
  <path d="M110 149L203 160" stroke="#ecaa67" stroke-width="2"/>
  <path d="M94 71V111L119 118L128 107Q168 105 190 122L202 128L228 120L242 94L266 89V61Z" fill="url(#~lacquer)" stroke="#482113" stroke-width="3"/>
  <path d="M76 54A104 34 0 0 0 284 54V73A104 35 0 0 1 76 73Z" fill="url(#~lacquer)" stroke="#431d14" stroke-width="3"/>
  <path d="M77 64A103 35 0 0 0 283 64" stroke="#602411" stroke-width="3" fill="none"/>
  <ellipse cx="180" cy="54" rx="104" ry="34" fill="url(#~seat)" stroke="#74361d" stroke-width="3"/>
  <ellipse cx="180" cy="54" rx="96" ry="28" stroke="#ffd68c" stroke-width="2" fill="none"/>
  <g fill="none" stroke="#863a1e" stroke-width="1.5" opacity=".7">
   <path d="M100 42L237 74M124 33L264 65M93 58L189 81M167 29L265 52"/>
   <path d="M113 49Q150 65 174 61T224 75M145 41Q162 43 182 54T248 68"/>
   <ellipse cx="178" cy="46" rx="10" ry="3"/>
  </g>
  <path d="M82 49Q102 25 169 23M95 72Q116 85 172 86" fill="none" stroke="#ffe4a5" stroke-width="3" stroke-linecap="round"/>
  <path d="M225 45L233 35M232 47L238 41M110 62L126 65" stroke="#ffcc7b" stroke-width="2.3"/>`
 }
 return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240" aria-hidden="true" focusable="false"><defs>'+defs+'</defs>'+art+'</svg>').replaceAll('~','np614-'+type+'-')
}

// Shot order, expression and object are determined by the saved line.
const scenery614={wen:'pass4',ting:'set6',zhuo:'pass5',qiao:'pass1',jia:'set0',pei:'sunday607'};
const accent614={wen:'#ffad93',ting:'#ffb9c6',zhuo:'#9adaf5',qiao:'#d4c0ff',jia:'#ffd683',pei:'#9ee6cf'};
function shelf614(header,open,entry,person){
 const collected=arcs.filter(a=>open(a)&&entry(a).after614?.saved).length;
 const tiles=arcs.map((a,i)=>{
  const p=person(a),d=entry(a),e=evenings[a.id],ready=open(a)&&d.best.some(Boolean),last=ready&&d.after614?.saved;
  const unread=ready&&d.after614?.watch.find(Boolean);
  const label=!open(a)?doors[a.id][0]:!ready?'先跑完一場支線':unread?'續看　'+(unread.at+1)+' / 8':last?e.object:'赴約　›';
  const action=ready?'data-a="arcMeet'+i+'"':open(a)?'data-a="arcOpen'+i+'"':'disabled';
  const art=last?prop614(a.id):p.met?casual(a.id,1,'arcLead'):'';
  return '<button class="box614 '+(ready?'free':'locked')+'" style="--ink614:'+accent614[a.id]+'" '+action+'>'+
   photo(scenery614[a.id],'arcBg')+art+'<em>0'+(i+1)+'　/　'+(p.met?p.name:'未相識')+'</em>'+
   '<strong>'+(ready?e.title:p.met?a.title:'未解鎖')+'</strong><small>'+label+'</small></button>'
 }).join('');
 return header('人物支線','散場之後','<small>信物　'+collected+' / 6</small>')+
  '<section class="arcGrid collection614">'+tiles+'</section><footer>跑完人物支線即可赴約　·　每人首次收下信物，羈絆 +2</footer>'
}
function evening614(a,p,d,pick,header,after,fromCard){
 const id=a.id,e=evenings[id],at=d.after614?.watch[pick],last=d.after614?.saved;
 const back=fromCard?'同行手記':'散場之後',title=p.name+'　／　'+e.title;
 const object='<figure class="object614">'+prop614(id)+'<figcaption>'+e.object+'</figcaption></figure>';
 const bg=photo(scenery614[id],'arcBg');
 const tint=' style="--ink614:'+accent614[id]+'"';
 const portrait=(who,n,css)=>id==='ting'?photo(who+'-date'+n,css,who+'0'):casual(who,n,css);
 if((after==='kept'||after==='other')&&last){
  const other=after==='other'&&last.both;
  const reply=e.answers[other?1-last.answer:last.answer];
  const flip=last.both?button('Flip',other?'看最新一頁':'看另一頁'):'';
  const cue=other?'之前的回答　·　不影響下一場':'下次出車　「'+reply.radio+'」';
  return '<section class="film614 kept614"'+tint+'>'+bg+header(back,title,flip+button('After','重溫　›'))+
   portrait(id,1,'solo614')+'<article>'+object+'<div><small>羈絆足跡　／　'+p.rank+'　'+p.points+' / 100</small>'+
   '<h2>'+e.object+'</h2><q>'+reply.note+'</q>'+
   '<p>'+cue+'</p></div></article>'+
   '<footer>'+button('Change','換個回答')+button('Back',fromCard?'返回手記　›':'返回收藏　›','gold')+'</footer></section>'
 }
 if(!at)return '';
 const i=at.at,ok=pass(a.choices[pick].goal,d.best[pick]),choice=i===4;
 const side=i===1||i===6?'left':'right';
 const line=i===0?e.open[pick*2+Number(ok)]:i<=3?e.lines[i-1]:choice?e.lines[2]:e.answers[at.answer].lines[i-5];
 const angle=['near','wide','insert','reverse','ask','near','wide','close'][i];
 const mood=['zhuo','pei'].includes(id)?[0,0,1,0,0,1,0,1]:[ok?1:0,0,0,2,0,at.answer?2:0,0,1];
 const x=[0,2,0,0,1,2,1,1][i];
 const stage='<div class="actors614">'+portrait('xiang',x,'me614')+portrait(id,mood[i],'you614')+(i===2?object:'')+'</div>';
 const top=header(back,title,'<small>'+e.place+'　·　0'+(i+1)+' / 08</small>');
 const actions=choice?'<div class="options614">'+e.answers.map((v,j)=>button(j?'Alt':'Yes',v.label)).join('')+'</div>':
  button('More',i===7?(last?'記低回答　›':'收下信物　›'):i===3?'回答　›':'下一句　›','gold');
 const prev=i?button('Prev','‹　上一句','prev614'):'';
 return '<section class="film614 '+side+' '+angle+'"'+tint+'>'+bg+stage+top+
  (i===0?'<span class="tag614">'+goals[a.choices[pick].goal][1]+'　／　'+(ok?'達成':'完賽')+'</span>':'')+
  '<div class="speech614" aria-live="polite"><b>'+(side==='right'?p.name:'阿翔')+'</b>'+
  '<p>'+line+'</p>'+prev+actions+'<i style="width:'+((i+1)*12.5)+'%"></i></div></section>'
}
return {arcs,get,goals,ready,row,normalise,merge,step,settle,observe,hud,credit,pass,mount,fallback,
 evenings,afterStep,afterRadio,afterPick}
})();
