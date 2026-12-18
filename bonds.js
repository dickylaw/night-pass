// 港山夜行 · 同行者。The room is a read-only projection of three story slots.
const BondRoom45 = (() => {
 const waiting67=list=>list.filter(p=>p.mail67&&(p.mail67.pick===null||p.mail67.unread)).length;
 const stages=['','Ⅰ','Ⅱ','Ⅲ','Ⅳ'], season=['','第一季','第二季','第三季'];
 const scenes=[0,2,4,1];
 const link='<svg viewBox="0 0 32 26" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><circle cx="8" cy="13" r="6"/><circle cx="24" cy="13" r="6"/><path d="M8 13h16"/></svg>';
 const lock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3"/><rect x="4" y="10" width="16" height="12" rx="2"/><path d="M12 14v4"/></svg>';
 const left='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 4-8 8 8 8"/></svg>';
 function entry(where='',list=[]){
  if(where!=='home')return '<button data-a="bonds" class="kinEntry45 '+where+'46">'+link+'人物羈絆</button>';
  const album=list.flatMap(p=>p.art),news=waiting67(list);
  return '<button data-a="bonds" class="bondHome46" aria-label="人物羈絆，查看角色及相簿"><span><img src="./assets/xiang0.webp" alt=""><img src="./assets/ting0.webp" alt=""></span><b>人物羈絆<small'+(news?' class="newMail67"':'')+'>'+(news?'車手來信　'+news:'相片圖鑑　'+album.filter(a=>a.open).length+' / '+album.length)+'</small></b><i>›</i></button>'
 }
 const face=(p,personal=false)=>{
  const src=personal&&p.met?NightWardrobe607.chosen(p,people):p.portrait;
  return p.met?'<img alt="" draggable="false" class="face45 '+p.id+(src===p.portrait?'':' day607')+'" data-stock607="'+p.id+'" src="'+src+'">':lock
 };
 const points=p=>'<div class="kinBar45"><i style="width:'+p.points+'%"></i><b></b><b></b><b></b></div>';
 const pads=[[ [25,22],[76,22],[25,76],[76,76] ],
  [[17,29],[50,14],[83,29],[17,69],[50,85],[83,69]],[[22,28],[78,28],[50,83]]];
 let root,people,gates,leave,click,page,chosen,mode,index,hidden,side,post67;
 const main=()=>people.find(p=>p.id==='xiang');
 const roster=()=>people.filter(p=>p.season===page&&p.id!=='xiang');
 const openCount=p=>p.art.filter(a=>a.open).length;
 function open(el,list,unlocked,exit,fx,start=1,person="",personal=null,post=null){
  side=personal;post67=post;
  root=el;people=list;gates=unlocked;leave=exit;click=fx;
  root.addEventListener('click',action);
  root.addEventListener('error',NightWardrobe607.fallback,true);
  root.addEventListener('keydown',arrows);
  collection=null;focus46=null;hidden=false;
  const actor=list.find(p=>p.id===person&&p.met&&gates[p.season-1]);
  if(actor){page=actor.season;chosen=actor;draw()}
  else select(gates[start-1]?start:1)
 }
 function select(n){
  if(!gates[n-1])return;
  page=n;chosen=roster().find(p=>p.met)||(n===1?main():roster()[0]);draw()
 }
 function node(p,x,y){
  const center=p.id==='xiang',is=p===chosen;
  return '<button class="kinNode45 '+(p.met?'seen':'unknown')+(center?' centre':'')+'" data-person="'+p.id+'" '+
    'style="left:'+x+'%;top:'+y+'%" aria-label="'+p.name+' '+p.rank+'" aria-pressed="'+is+'">'+
    '<span class="kinFace45">'+face(p,true)+'</span><b>'+p.name+(p.met&&!center?'<i>'+stages[p.level]+'</i>':'')+'</b></button>'
 }
 function map(){
  const crew=roster(),xy=pads[page-1];
  const rays=crew.map((p,i)=>{
   const [x,y]=xy[i];
   return '<line x1="50" y1="50" x2="'+x+'" y2="'+y+'" stroke-width="'+(p===chosen?3:p.met?1+p.level*.32:1)+'" vector-effect="non-scaling-stroke" class="'+(p===chosen?'lit':p.met?'seen':'dim')+'"/>'
  }).join('');
  return '<div class="kinMap45"><div class="kinTabs45">'+[1,2,3].map(n=>'<button data-chapter="'+n+'" aria-pressed="'+(n===page)+'" '+(gates[n-1]?'':'disabled')+'>'+(gates[n-1]?'':lock)+season[n]+'</button>').join('')+
   '</div><div class="kinWheel45"><svg class="rays45" viewBox="0 0 100 100" preserveAspectRatio="none">'+rays+'</svg>'+node(main(),50,50)+crew.map((p,i)=>node(p,...xy[i])).join('')+'</div></div>'
 }
 // Each interlude is performed from the speakers' own portrait sets.
 // One complete exchange at stage II. Stage IV adds the memento after it.
 function vignette(p){
  if(!p.met||p.level<2||p.id==='xiang')return null;
  const event=id=>p.events.find(e=>e.id===id),close=p.level===4;
  const promise=event('promise34')?.points,rain=event('rain')?.points,final=event('final')?.points;
  const recent=p.outcome;
  const teamWon=recent==='win'||(!recent&&final===15);
  const kenWon=recent==='win'||(!recent&&event('duel')?.points===38);
  const tingResult=recent==='draw'?'賽果 · 追平東峰':recent==='loss'||recent==='unknown'?'賽果 · 一起完賽':final===15?'賽果 · 德記勝出':final===10?'賽果 · 一起完賽':'';
  const tingRain=rain===13?['雨停之前','set4',
   '土地灣嗰晚，你話驚我又一次唔喺度。','講完先知，原來我一直記住。',
   '下次驚就講。唔好又替我揀。',teamWon?'咁下場由你揀路，我跟住你。':'咁今晚你行頭。我唔再一個人慢慢返。']:
   rain===7?['你冇問過我','set4',
   '你仲記唔記得，土地灣嗰晚你講咗乜？','我話當年架車未整好，唔想你落場。',
   '我知你想保護我。但你冇問過我。',teamWon?'今次我問。下一程，你想行頭定跟車？':'而家問返。下一程，一齊跑唔跑？']:null;
  const lines={
   ting:tingRain||(promise===5?['留個位','set0','你又走去揸機？','我影完你哋，即刻企返埋嚟。','咁我數到二就撳㗎喇。','喂，等埋我呀！']:
    promise===6?['窗邊張枱','set1','咦，你件蝦餃點解仲喺度嘅？','留畀你㗎。你話鍾意食。','我話鍾意嚟呢度咋，幾時話鍾意食蝦餃？','咁……下個禮拜，仲嚟唔嚟？']:
    ['紅燈','pass4','頭先停燈，你做乜搖低隻窗？','想問你肚唔肚餓。','隔住條馬路，邊聽到㗎。','咁而家問。食唔食宵夜？']),
   de:['兩餸飯','set0','你個飯盒喺枱底呀。','今日冇叫飯喎。','我知。買兩盒平三蚊。','德叔，今日我洗碗。'],
   wen:['試咪','pass4','廿四號，聽唔聽到？','收到。仲有咩要補簽？','冇。問你杯茶走唔走甜咋。','少甜。你嗰杯我請。'],
   ken:recent==='draw'?['同一格','pass4','兩隊加埋，真係一毫秒都唔差？','嘉雯計咗三次，都係一樣。','咁張成績表放你度定我度？','影印兩張啦。一隊一張。']:
    kenWon?['慢鏡','pass4','你哋兩段片，我尋晚睇咗成廿次。','想知德記喺邊度追返啲時間？','我想知你哋幾時開始咁夾。','下次你揾個拍檔嚟，我哋再跑。']:
    ['起步紙','pass4','呢張紙，仲有冇用？','三年前張起步紙？你仲留住？','想你自己喺個名隔籬打返個剔。','畀支筆我。阿婷嗰格，留返畀佢。'],
   zhuo:['師傅','set5','頭先嗰兩個叫你做乜？','師傅囉。做咩？','我教咗成年，佢哋仲叫緊我卓仔。','卓師傅，收唔收多個徒弟呀？'],
   luo:['車尾箱','pass0','你望住個車尾箱做咩？','想借條索帶。你有冇？','黑定白？長定短？','……借埋你返去幫手得唔得？'],
   qing:['功課簿','set5','阿女叫我問你，呔紋點解要有坑？','等啲水有路走。佢做緊常識功課？','佢話考吓你，啱先准你教我喎。','咁麻煩小老師畀個剔我。'],
   sen:['第一課','set7','頭先嗰隻彎，你會點教？','我會叫佢望遠啲。','幾遠？','坐低先。我畫張圖畀你睇。'],
   qian:['半秒','pass0','你話我仲有半秒可以慳？','有，睇返第二段。','我記低先。你講慢啲。','支筆借嚟，呢個位我都成日錯。'],
   qiao:['收工未','set6','你仲喺度？唔係話唔使等咩？','我排緊隊買雞蛋仔。','間舖頭一個人都冇喎。','……咁你想食原味定朱古力？'],
   xi:['企過少少','pass1','你向左行半步。','影車咋喎，我行開啲啦。','你一行開，張相又淨係得架車。','咁你校自拍，一齊入鏡。'],
   jia:['個翔字','set4','個箱擺返喺工位未呀？','擺好喇，入面啲嘢我抹乾淨晒。','把士巴拿上面個名，仲睇唔睇到？','睇到。我細個刻㗎，個翔字仲寫錯咗。'],
   pei:['茶位','set1','你細個飲茶，次次要坐門口。','我阿爸話我鍾意睇車。','睇車？佢一泊好架車，你就衝出去喇。','原來我係等緊佢。']
  };
  const [title,place,...script]=lines[p.id];
  const echo=p.id==='ting'?[rain===13?'選擇 · 講出害怕':rain===7?'選擇 · 解釋當年':promise===5?'選擇 · 全家福':promise===6?'選擇 · 川龍飲茶':'故事 · 紅燈',tingResult].filter(Boolean).join('　／　'):
   p.id==='ken'?(recent==='draw'?'賽果 · 平手':kenWon?'賽果 · 反超東峰':event('duel')?'賽果 · 跑完約戰':'故事 · 起步紙'):'故事 · 羈絆片段';
  return {title,place,script,close,echo}
 }
 function perform(frame=0){
  const cut=vignette(chosen);
  if(!cut)return;
  const {script,title,place,echo}=cut;
  if(frame>=script.length){
   back();
   if(cut.close){hidden=false;photo(chosen.art.length-1)}
   return
  }
  const id=chosen.id,first=frame%2===0;
  const actor=chosen.name,me=main().name;
  const steps=script.map((s,i)=>'<i class="'+(i<=frame?'on':'')+'"></i>').join('');
  const poses={ting:[6,2,1,5],de:[0,2,1,1],wen:[2,0,1,1],zhuo:[0,2,1,1],qing:[0,2,1,1]};
  const portrait=id==='ken'?'ken43':id+(poses[id]||[0,0,1,1])[frame];
  const boy='xiang'+(id==='pei'?[0,4,6,5]:[0,6,5,1])[frame];
  const scene=(root.querySelector('.kinDuet45')||document.createElement('section'));
  if(!frame&&mode!=='duet'){
   for(const el of root.children)el.inert=true;
   scene.className='kinDuet45';scene.setAttribute('role','dialog');
   scene.innerHTML='<div class="duoBackdrop45" style="background-image:url(./assets/'+place+'.webp)"></div>'+
    '<div class="duoPair45"><img class="player45" alt="阿翔"><img alt="'+actor+'" class="other45 '+id+'"></div>'+
    '<div class="duoTitle45"><strong>'+title+'</strong><small class="duoEcho53">'+echo+'</small><span>'+me+'　'+link+'　'+actor+'　·　'+stages[chosen.level]+' '+chosen.rank+'</span></div>'+
    '<button data-return>'+left+'人物羈絆</button><button class="duoAdvance45" data-advance aria-label="下一句"></button>'+
    '<div class="duoDialogue45" aria-live="polite"></div><button data-prev>'+left+'上一句</button>';
   root.appendChild(scene);
   scene.querySelector('[data-advance]').focus({preventScroll:true});
  }
  mode='duet';index=frame;
  scene.dataset.line=String(frame);
  scene.querySelector('.duoPair45').classList.toggle('speaking45',first);
  // Off-duty interludes stay in costume through both sides of a cut.
  const casual=id!=='ting'||place!=='set4';
  for(const [selector,k,standard,pose] of [
   ['.player45','xiang',boy,[0,2,0,1][frame]],
   ['.other45',id,portrait,id==='ting'?[0,2,1,1][frame]:[0,0,1,1][frame]]
  ]){
   const img=scene.querySelector(selector);
   img.classList.toggle('day607',casual);
   img.dataset.stock607=k;
   img.src='./assets/'+(casual?NightWardrobe607.picture(k,'day',pose):standard)+'.webp'
  }
  scene.querySelector('[data-prev]').disabled=frame===0;
  const last=frame===script.length-1,end=last?(cut.close?'珍藏相片':'返回圖鑑'):'下一句';
  scene.querySelector('[data-advance]').setAttribute('aria-label',end);
  scene.querySelector('.duoDialogue45').innerHTML='<b>'+(first?actor:me)+'</b><p>'+script[frame]+'</p><div>'+steps+'<span>'+end+'　›</span></div>'
 }
 function profile(){
  const p=chosen;
  const who='<div class="kinId45"><small>'+(p.role||season[p.season])+'</small><h2>'+p.name+'</h2>'+
   (p.met?'<p>'+p.relation+'</p>':'')+'</div>';
  const status='<div class="kinRank45"><b>'+stages[p.level]+'　'+p.rank+'</b><span>'+p.points+' <em>/ 100</em></span></div>'+points(p);
  const intro=p.met?'<button class="kinLevel45" data-trail>'+status+'<small>羈絆足跡　›</small></button>':'';
  const cards=p.art.map((a,i)=>'<button data-art="'+i+'" aria-label="'+(a.open?a.title:'第 '+a.level+' 階解鎖')+'" '+(a.open?'':'disabled')+'>'+(a.open?'<img alt="" draggable="false" src="'+a.src+'">'+(a.limited?'<em class="limited53">限定</em>':'')+'<b>'+a.title+'</b>':lock+'<b>'+stages[a.level]+'</b>')+'</button>').join('');
  return '<article class="bondDetail45 '+(p.met?'known':'secret')+'"><div class="kinScene45" style="background-image:url(./assets/set'+scenes[page]+'.webp)">'+
    (p.met?face(p,true):'<span>'+lock+'</span>')+'</div>'+who+intro+
    (p.met&&p.id!=='xiang'?'<button class="kinPlay45" data-duet '+(p.level<2?'disabled':'')+'>'+(p.level<2?lock+'Ⅱ 階片段':'▶　羈絆片段')+'</button>':'')+
    '<div class="kinCopy45">'+(p.met?'<p>'+p.bio+'</p><q>'+p.quote+'</q>':'<h3>尚未結識</h3><p>'+p.next+'</p>')+'</div>'+
    '<div class="kinPhotos45"><header>相簿　<span>'+openCount(p)+' / '+p.art.length+'</span><small>'+(p.met?(p.level===4?'已收齊':'下一階　'+p.target+' 點'):'結識後開放')+'</small></header><div>'+cards+'</div></div></article>'
 }
 // One collection, independent of which relationship is selected.
 // All three seasons share the same gated entries as the portraits.
 let collection=null,shelfPage=0,filter46='all',focus46=null;
 function allPhotos(){
  return people.flatMap(p=>p.art.map((a,i)=>({a,p,i}))).filter(row=>row.a.open)
 }
 function shelf(list,at=0){
  const unlocked=allPhotos();
  if(!list){
   filter46='all';focus46=chosen;
   list=unlocked
  }
  if(!list.length)return;
  collection=list;
  const pages=Math.ceil(list.length/8);
  shelfPage=(at+pages)%pages;
  const floor=shelfPage*8,privateCount=unlocked.filter(q=>q.a.level===4).length;
  mode='shelf';
  const button=(kind,title)=>'<button data-group="'+kind+'" aria-pressed="'+(kind===filter46)+'"'+(kind==='IV'&&!privateCount?' disabled':'')+'>'+title+'</button>';
  const cards=list.slice(floor,floor+8).map(({p,a},j)=>
    '<button class="pic46" data-pic="'+(floor+j)+'"><img alt="" draggable="false" src="'+a.src+'"><small class="'+(a.limited?'limited53':'')+'">'+(a.limited?'限定':stages[a.level])+'</small><b>'+p.name+'　<span>'+a.title+'</span></b></button>').join('');
  const hint=privateCount?'點相片放大　·　左右翻閱':'羈絆到 Ⅳ 階可收藏珍藏相片';
  root.innerHTML='<div class="kinSky45"></div><header class="kinHead45"><button data-return>'+left+'羈絆</button><h1>相片圖鑑</h1><span>'+unlocked.length+' / '+people.reduce((n,p)=>n+p.art.length,0)+'</span>'+
   '<nav class="filters46">'+button('all','已收藏')+button('IV','珍藏　'+privateCount)+'</nav></header>'+
   '<section class="pins46">'+cards+(unlocked.length===1&&list[0].p.id==='xiang'?'<aside><b>第一張相，係阿翔。</b><p>從第一季 00《兩格空白》開始，跟阿婷重返三年前的飛鵝山。遇見新車友，相簿就會多一張相。</p></aside>':'')+'</section>'+
   '<footer class="pages46"><span>'+hint+'</span><button data-turn="-1" aria-label="上一頁" '+(pages<2?'disabled':'')+'>'+left+'</button><b>'+(shelfPage+1)+' / '+pages+'</b><button data-turn="1" aria-label="下一頁" '+(pages<2?'disabled':'')+'>'+left+'</button></footer>'
 }
 function showPic(n){
  const item=collection[n];
  if(!item)return;
  chosen=item.p;hidden=false;photo(item.i)
 }
 const currentPic=()=>collection?.findIndex(q=>q.p===chosen&&q.i===index)??-1;
 function draw(){
  mode='map';
  const album=people.flatMap(p=>p.art);
  root.innerHTML='<div class="kinSky45"></div><header class="kinHead45"><button data-return>'+left+'返回</button><h1>人物羈絆<small class="met67" aria-label="已相識人數">'+people.filter(p=>p.met).length+' / '+people.length+'</small></h1>'+(post67?'<button data-inbox67>車手來信'+(waiting67(people)?'　'+waiting67(people):'')+'</button>':'')+NightWardrobe607.entry+(side?'<button data-side>人物支線　›</button>':'')+'<button data-shelf>相片圖鑑　'+album.filter(a=>a.open).length+' / '+album.length+'　›</button></header>'+map()+profile()
 }
 function eventKind52(e){
  if(e.id==='letter67')return '來信';
  if(e.id==='evening614')return '信物';
  if(e.id.startsWith('side604'))return '支線';
  if(/^(promise34|hello|bet|rain|meal|reply\d|face\d)$/.test(e.id))return '選擇';
  if(/^(mo|duel|rainRace|pair|final|keys|tape|fei|home|practice|return|result|ready|dawn|wednesday|grad)$/.test(e.id)||/\d+(run|clean|end)$/.test(e.id))return '賽果';
  if(/(start|meet|reunion)$/.test(e.id))return '相遇';
  return '故事'
 }
 function milestones52(p){
  const labels=p.id==='xiang'?['啟程','重返','並肩','旅程']:['相識','片段','信任','珍藏'];
  return '<div class="kinMilestones52" aria-label="羈絆里程碑">'+[1,30,60,90].map((need,i)=>
   '<div class="'+(p.points>=need?'done52':'')+(p.level===i+1?' current52':'')+'"><i>'+stages[i+1]+'</i><b>'+need+'</b><span>'+labels[i]+'</span></div>').join('')+'</div>'
 }
 function trail(){
  const p=chosen;
  if(!p.met)return;
  mode='trail';
  root.querySelector('.bondDetail45').innerHTML='<div class="kinTrail45"><header><button data-return>'+left+p.name+'</button><b>羈絆足跡</b></header>'+
   '<div class="kinRank45"><b>'+stages[p.level]+'　'+p.rank+'</b><span>'+p.points+' / 100</span></div>'+points(p)+
   milestones52(p)+'<p class="kinNext52"><b>'+(p.next?'下一步':'里程完成')+'</b><span>'+(p.next?p.next:'相簿已集齊　・　'+p.rank)+'</span></p><ol tabindex="0">'+p.events.slice().reverse().map(e=>'<li><em>'+eventKind52(e)+'</em><span>'+e.label+'</span><b>+'+e.points+'</b></li>').join('')+
   '</ol><small>'+(p.id==='ting'?'賽事成績與故事選擇分開記錄；同一件事只計一次。':'同一件事只計一次，羈絆上限 100。')+'</small></div>'
 }
 function photo(n){
  const a=chosen.art[n];
  if(!a?.open)return;
  index=n;mode='art';
  const count=collection?.length||openCount(chosen);
  const active=collection?currentPic():chosen.art.slice(0,n+1).filter(a=>a.open).length-1;
  root.querySelector('.kinView45')?.remove();
  root.insertAdjacentHTML('beforeend','<section class="kinView45" role="dialog" aria-label="'+a.title+'"><button data-hide aria-label="切換相片說明"><img src="'+a.src+'" alt="'+a.title+'"></button><div class="kinCaption45"><h2>'+a.title+'</h2><p>'+chosen.name+'　「'+a.caption+'」</p></div><button data-return>'+left+'相簿</button>'+
   (count>1?'<button data-step="-1" aria-label="上一張">'+left+'</button><button data-step="1" aria-label="下一張">'+left+'</button>':'')+
   '<span>'+(active+1)+' / '+count+'</span></section>');
  for(const el of root.children)el.inert=!el.classList.contains('kinView45');
  root.querySelector('.kinView45').classList.toggle('uncaptioned',hidden);
  root.querySelector('.kinView45 [data-hide]').focus({preventScroll:true})
 }
 function step(d){
  if(collection)return showPic((currentPic()+d+collection.length)%collection.length);
  const indices=chosen.art.map((a,i)=>a.open?i:-1).filter(i=>i>=0);
  if(indices.length>1)photo(indices[(indices.indexOf(index)+d+indices.length)%indices.length])
 }
 function arrows(e){
  if(mode==='shelf'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();shelf(collection,shelfPage+(e.key==='ArrowLeft'?-1:1));return}
  if(mode==='duet'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();perform(Math.max(0,index+(e.key==='ArrowRight'?1:-1)));return}
  if(mode!=='art'||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();step(e.key==='ArrowLeft'?-1:1)
 }
 function back(){
  if(mode==='shelf'){
   chosen=focus46;collection=focus46=null;draw();
   root.querySelector('[data-shelf]').focus({preventScroll:true})
  }else if(mode==='duet'){
   root.querySelector('.kinDuet45')?.remove();
   for(const el of root.children)el.inert=false;
   mode='map';root.querySelector('[data-duet]').focus({preventScroll:true})
  }else if(mode==='art'){
   root.querySelector('.kinView45')?.remove();
   for(const el of root.children)el.inert=false;
   if(collection){
    const pos=currentPic();
    shelf(collection,Math.floor(pos/8));
    root.querySelector('[data-pic="'+pos+'"]')?.focus({preventScroll:true})
   }else{mode='map';root.querySelector('[data-art="'+index+'"]')?.focus({preventScroll:true})}
  }else if(mode==='trail')draw();else{root=null;leave()}
 }
 function action(e){
  const btn=e.target.closest('button');if(!btn||btn.disabled)return;
  click();
  const d=btn.dataset;
  if('return' in d)back();
  else if('closet' in d){
   const known=people.filter(p=>gates[p.season-1]&&p.met);
   NightWardrobe607.open(root,known,chosen,p=>{
    chosen=p;page=p.id==='xiang'?page:p.season;draw();
    root.querySelector('[data-closet]').focus({preventScroll:true})
   })
  }
  else if('inbox67' in d&&post67){
   const who=chosen.mail67&&!people.some(p=>p.mail67?.unread&&p!==chosen)?chosen.id:'';
   post67(who,fresh=>{
    const id=chosen.id;
    people=fresh;chosen=people.find(p=>p.id===id)||main();
    draw();root.querySelector('[data-inbox67]')?.focus({preventScroll:true})
   })
  }
  else if('side' in d&&side)side(chosen.id);
  else if('shelf' in d)shelf(null);
  else if('pic' in d)showPic(+d.pic);
  else if('turn' in d)shelf(collection,shelfPage+Number(d.turn));
  else if('group' in d){filter46=d.group;shelf(allPhotos().filter(q=>filter46==='all'||q.a.level===4))}
  else if(d.chapter)select(+d.chapter);
  else if(d.person){chosen=people.find(p=>p.id===d.person);draw()}
  else if('duet' in d)perform();
  else if('advance' in d)perform(index+1);
  else if('prev' in d)perform(Math.max(0,index-1));
  else if('trail' in d)trail();
  else if('art' in d){hidden=false;photo(+d.art)}
  else if('step' in d)step(+d.step);
  else if('hide' in d){hidden=!hidden;root.querySelector('.kinView45').classList.toggle('uncaptioned',hidden)}
 }
 // Only the race results card is interactive. The film notice belongs to its
 // current scene, so skipping or leaving immediately disposes of the cue.
 function cue(changes,kind){
  const app=document.getElementById('app');
  if(!app||document.getElementById('bonds45'))return;
  const first=changes.find(c=>c.id!=='xiang')||changes[0];
  const rest=changes.filter(c=>c!==first&&c.id!=='xiang');
  const level=first.level>first.from;
  const race=kind==='race';
  const flash=document.createElement(race?'button':'aside');
  flash.className='kinCue45 for45-'+kind+(level?' up45':'');flash.setAttribute('role','status');
  flash.innerHTML='<div>'+face(first)+'</div><section><strong>'+first.name+' <i>+'+first.delta+'</i>　'+
   (level?(first.from?stages[first.from]+' → ':'')+stages[first.level]+' '+first.rank:'羈絆 '+first.points)+
   (level&&first.level===2&&first.id!=='xiang'?'　<span>新片段</span>':first.newArt.length?'　<span>新相片</span>':'')+'</strong><p>'+first.reason+'</p>'+
   (rest.length?'<small>'+rest.map(p=>p.name+' +'+p.delta).join('　')+'</small>':'')+'</section>';
  app.querySelector('.kinCue45')?.remove();
  if(race){
   flash.dataset.a='bonds';flash.dataset.person46=first.id;
   flash.removeAttribute('role');flash.insertAdjacentHTML('beforeend','<b>羈絆　›</b>')
  }
  app.appendChild(flash);
  if(!race)setTimeout(()=>flash.remove(),3950)
 }
 return {open,entry,back,cue}
})();
