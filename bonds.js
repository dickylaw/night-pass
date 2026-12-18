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
 let root,people,gates,leave,click,page,chosen,mode,index,hidden,side,post67,pact73;
 const main=()=>people.find(p=>p.id==='xiang');
 const roster=()=>people.filter(p=>p.season===page&&p.id!=='xiang');
 const openCount=p=>p.art.filter(a=>a.open).length;
 function open(el,list,unlocked,exit,fx,start=1,person="",personal=null,post=null,invite=null){
  side=personal;post67=post;pact73=invite;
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
    '<span class="kinFace45">'+face(p,true)+'</span><b>'+p.name+(p.met&&!center?'<i>'+(p.kept73?'Ⅴ':stages[p.level])+'</i>':'')+'</b></button>'
 }
 function map(){
  const crew=roster(),xy=pads[page-1];
  const rays=crew.map((p,i)=>{
   const [x,y]=xy[i];
   return '<line x1="50" y1="50" x2="'+x+'" y2="'+y+'" stroke-width="'+(p===chosen?3:p.met?1+p.level*.32:1)+'" vector-effect="non-scaling-stroke" class="'+(p===chosen?'lit':p.met?'seen':'dim')+'"/>'
  }).join('');
  return '<div class="kinMap45"><div class="kinTabs45">'+[1,2,3].map(n=>'<button data-chapter="'+n+'" aria-pressed="'+(n===page)+'" '+(gates[n-1]?'':'disabled')+'>'+(gates[n-1]?'':lock)+season[n]+'</button>').join('')+
   (pact73?'<button data-pact73>收車之約</button>':'')+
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
 function rank73(p){
  return p.kept73?'Ⅴ　'+NightPromise73.title(p.id,p.kept73):stages[p.level]+'　'+p.rank
 }
 function profile(){
  const p=chosen;
  const who='<div class="kinId45"><small>'+(p.role||season[p.season])+'</small><h2>'+p.name+'</h2>'+
   (p.met?'<p>'+p.relation+'</p>':'')+'</div>';
  const status='<div class="kinRank45"><b>'+rank73(p)+'</b><span>'+p.points+' <em>/ 100</em></span></div>'+points(p);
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
  const next=pact73&&p.id!=='xiang'&&p.level===4?
   '<button data-pact73 class="trail73">Ⅴ　收車之約　'+(p.kept73||0)+' / 2　·　'+(p.kept73===2?'重溫尾聲':p.kept73?'再約一次':'接受邀約')+'　›</button>':
   '<p class="kinNext52"><b>'+(p.next?'下一步':'里程完成')+'</b><span>'+(p.next?p.next:'相簿已集齊　・　'+p.rank)+'</span></p>';
  root.querySelector('.bondDetail45').innerHTML='<div class="kinTrail45"><header><button data-return>'+left+p.name+'</button><b>羈絆足跡</b></header>'+
   '<div class="kinRank45"><b>'+rank73(p)+'</b><span>'+p.points+' / 100</span></div>'+points(p)+
   milestones52(p)+next+'<ol tabindex="0">'+p.events.slice().reverse().map(e=>'<li><em>'+eventKind52(e)+'</em><span>'+e.label+'</span><b>+'+e.points+'</b></li>').join('')+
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
  else if('pact73' in d&&pact73)pact73(chosen.id);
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

// 收車之約 · 兩個回答各有一段試車及一段夜話。成績只來自已完賽的
// 600 m 路段。既有相簿、來信、星期日與 100 點羈絆的解鎖條件不變。
const NightPromise73=(()=>{
 'use strict';
 // 場地、場景、邀約、雙線尾聲。每個回答指定排位、課題、門檻、紀念物及對白。
 const book={
  ting:[4,'sunday607','收車之後，留唔留低陪我？',['吓？你喺月曆度圈晒成個月嘅星期日？','唔使次次約。邊日你冇空，先至話我知。'],
   ['我跟你，今次你揀路。',0,'tail',8,'手畫路線',
    ['你有冇發覺，我哋頭先兜咗個大圈？','發覺。過咗兩次同一個巴士站。','我仲諗緊，點開口叫你陪我行多陣。','咁就唔好上車住。下個站，行過去。']],
   ['一齊過線，影低今日。',2,'pair',15,'銀包相',
    ['我揀咗張最矇嗰張，晒兩張細嘅。','呢張？我個頭擰咗去你嗰邊喎。','咁你睇真啲，我望緊邊個？','……畀張我。張車牌相要搬去第二格喇。']]],
  wen:[9,'set6','計時掣借你。今晚幾時可以收咪？',['點解今個禮拜張當值表冇我個名嘅？','你睇漏咗一欄。嘉賓，第一個。'],
   ['約準時間，一齊熄機。',1,'beat',25,'停咗嘅秒錶',
    ['零點零一秒，我平時都會追住人問。','頭先你遲咗五分鐘，我都冇催你。','咪住，我要寫低先。你幾點到㗎？','你落到嚟嗰刻，啱啱好。']],
   ['你慢慢點名，我等你。',0,'even',14,'兩張尾班車飛',
    ['廿三、廿四、廿五……齊晒。','漏咗一個。嘉雯呢？','我係點名嗰個，點會有我份㗎？','下次你報完廿五，我就嗌你。你要應我呀。']]],
  ken:[2,'pass2','張起步紙仲有兩行吉嘅。點填？',['等陣。有一欄未填，兩個人都要簽。','車隊名？……東峰同德記，打個斜棟得唔得？'],
   ['我包尾起步，追返上嚟。',0,'pass',0,'廿三號的紅筆',
    ['卓仔話你追過佢嗰陣，完全冇掂到。','你支紅筆又喺邊個彎畫咗個交叉？','畫星呀。聽朝借條線畀我試吓。','得。不過下次你做示範，我抄你。']],
   ['我帶頭，你喺終點計。',1,'clock',26,'兩份時間紙',
    ['呢張畀你。背脊仲有一行數。','三年前嗰個時間？嗰日我冇嚟喎。','我由驗車等到收檔，撳咗幾耐，就記低幾耐。','今日嗰行寫零啦。下次我早過你到。']]],
  de:[5,'set0','架車交到畀你，間舖呢？',['條匙你袋好。聽朝我晏啲先落嚟。','得。你瞓到自然醒，我開好舖先去買腸粉。'],
   ['我試車，你坐低聽吓。',1,'even',13,'褪色工單',
    ['聽到未？有把聲一路跟住你。','唔通又係尾箱嗰盒士巴拿？','係我呀。你細個推架膠車出門口，我都係咁嗌慢啲。','咁聽日我企門口。你推，我嗌。']],
   ['我準時返，陪你落閘。',1,'beat',26,'半截鉛筆',
    ['支筆仔短到咁，點解仲擺喺度？','細個你幫我度高，次次都用佢畫喺牆。','聽朝帶把尺嚟。幅牆就拆，啲記號點算？','我畫落條木方度。新舖都知我點大。']]],
  zhuo:[2,'set5','兩個徒弟啱啱放學。教邊樣先？',['啱啱佢哋叫我師傅，你聽到吖嘛？','聽到。仲叫我問你，聽日可唔可以加堂。'],
   ['輪流行頭，等佢哋睇清楚。',1,'lead',0,'湊更紙',
    ['你贏咗，我兩個徒弟反而拍晒手。','佢哋話終於見到你跟人。','跟人有咩咁好睇呀？','佢哋想學識輸咗，點樣行返嚟同人握手。']],
   ['唔鬥快，先教佢哋望遠。',0,'tail',7,'第一張功課',
    ['兩張功課一模一樣。','我叫佢哋畫低前面架車，緊係一樣啦。','連車尾隻花貓都畫埋？','你自己架車貼咗咩，你唔知㗎？']]],
  luo:[0,'pass0','今晚尾箱清空。你話擺咩好？',['兩個人，一人拎一邊，係咪輕好多？','係呀。下次有嘢要搬，記住打畀我先。'],
   ['一張櫈，畀你坐低抖吓。',1,'even',12,'摺櫈邊的名牌',
    ['點解張櫈底寫住我個名？','唔寫低，轉頭又畀你借咗畀人。','咁你坐邊呀？','隔籬。你估得你一個識帶多張櫈咩？']],
   ['搭多個人？我陪你返。',2,'pair',12,'後座車票',
    ['好耐冇試過坐後座，望啲燈一路向後走。','頭先係邊個話五分鐘就換手？','嘈醒咗你？我係咪打鼻鼾？','冇。只係聽到有人發夢都話，等我嚟。']]],
  qing:[1,'set6','阿女整咗兩條題目，揀一條。',['佢話你兩題都啱，想頒個獎畀你。','呢張貼紙我貼喺錶板度。第一個滿分呀！'],
   ['落雨嗰陣，跟幾遠先好？',0,'tail',8,'格仔簿',
    ['佢畫咗兩架車，中間留晒白。','中間嗰度，係咪要我填答案？','佢話要畀啲雨落，唔可以畫到咁逼。','呢個答案靚過我嗰個喎。']],
   ['條路咁濕，可唔可以準時？',1,'beat',30,'蓋印手冊',
    ['阿女話準時就有印仔。伸隻手出嚟。','我以為手冊先至有得蓋？','佢話返到屋企先洗得甩，等你記得。','咁你都伸手。陪我淋雨，有兩個印。']]],
  sen:[3,'set7','教完一輪，仲有咩想試？',['頭先你講漏咗一句。','我知。多謝你，森哥。呢句想等佢哋走晒先講。'],
   ['試吓收慢，逐個彎講。',0,'even',14,'紅粉筆',
    ['你講到第三隻彎嗰陣，停咗好耐。','我諗緊，你會點講。','我會話，等我諗吓先。','原來呢句都教得。等我寫低。']],
   ['同一個彎，我做一次畀你睇。',2,'pair',12,'一條弧線',
    ['我哋條線疊埋，差咁少，你估點解？','我一路照你嗰套跑囉。','弊。頭先我又一路學緊你。','好彩冇學生喺度，唔係點解釋呀？']]],
  qian:[8,'pass0','今次唔准偷睇我本簿。你先寫。',['咦，兩本簿啲字調轉晒？','冇攞錯。交換睇一個禮拜，星期三還。'],
   ['寫點樣守住你。',1,'lead',0,'後鏡草圖',
    ['你今次淨係望咗一次鏡。','你又知嘅？','估㗎。我顧住搵位，邊得閒數。','嗱，第一行寫低。阿謙原來都會緊張。']],
   ['寫你幾時會追到我。',1,'beat',24,'摺角筆記',
    ['你連過線時間都估中。點計㗎？','我睇返你試車嗰日張紙。','你話唔偷睇㗎喎！','張紙你貼喺車窗，全場都睇到呀。']]],
  qiao:[9,'set6','仲有兩格菲林。影快啲定慢啲？',['張相入面有三個人喎。','玻璃倒影嗰個？你阿媽企咗喺度等你收工呀。'],
   ['影兩架車，一齊入鏡。',2,'pair',14,'兩條光軌',
    ['兩條光好似綁鞋帶咁。','我仲以為張相影矇咗。','嗰個位我差啲伸手，想打個蝴蝶結。','下次用條紅色鞋帶，綁喺相架度。']],
   ['你慢慢影，我跟住你。',0,'tail',12,'第一張試相',
    ['有張影到你等我收工，企到挨住支燈柱。','原來嗰陣你已經喺度？','隔住玻璃影㗎。唔知點解，呢張先係最清。','借畀我。下次輪到我等你，跟返呢個位企。']]],
  xi:[6,'set7','今次到我揸機。你想企邊？',['點解你企咗去最後排？','你一擰轉頭搵我，我就知幾時撳快門。'],
   ['企喺你隔籬。',2,'pair',10,'未裁的相紙',
    ['晒相舖問我，兩邊咁多吉位，裁唔裁？','你唔係最想影大啲咩？','忽然諗起，下年仲有師弟妹。','留返位畀佢哋。年年駁落去。']],
   ['企頭排，同你鬥快。',0,'pass',0,'反轉的名牌',
    ['頭先我追唔切你，張相淨係影到你個背脊。','背脊咪有我個名囉。','有咩？我件衫個名喺心口㗎喎。','咁你頭先影到嗰個，係幫你拎衫嘅德叔。']]],
  jia:[7,'set4','個箱有兩個扣。你開邊邊先？',['個箱右邊嗰格點解空咗？','擺你副手套。以後一人一邊，唔使再問邊個看住。'],
   ['開左邊，搵返舊工具。',0,'tail',10,'刻錯字的套筒',
    ['又係個翔字，今次隻羊下面少咗一劃。','細個驚唔夠位，寫寫吓縮細晒。','點解啲工具越大，個名反而越細？','因為大個咗，知你會認得。']],
   ['開右邊，放張新相。',2,'pair',12,'防水相套',
    ['嗰日袋住張相，我成晚都唔敢除雨褸。','而家套咗兩層，落大雨都唔怕。','咁借把遮嚟做乜？','張相唔怕濕，你怕凍吖嘛。']]],
  pei:[5,'set1','成枱點心，你估你老竇叫邊樣？',['提你一句。你老竇次次都叫兩份。','我知。留起嗰份，等我放學落嚟。'],
   ['腸粉。要等佢慢慢蒸。',0,'tail',9,'點心紙',
    ['你老竇嗌親腸粉，豉油都另外上。','我細個唔食豉油，淨係食齋腸。','你而家夾完，又將碟豉油推咗過嚟。','你咪又係？仲係淨係點少少。']],
   ['燒賣。夠鐘就要搶。',1,'clock',27,'一粒青豆',
    ['嗰粒青豆你唔食就畀我。','我老竇都係咁講。','傻仔，佢最憎食青豆。','……咁畀返我啦。今日我食。']]]
 };
 const ids=Object.keys(book);
 const titles={ting:'兩心知',de:'德記傳人',wen:'收咪知己',ken:'亦敵亦友',
  zhuo:'同門師傅',luo:'有難同當',qing:'滿分拍檔',sen:'教學相長',qian:'交換筆記',
  qiao:'鏡頭知己',xi:'同窗老友',jia:'並肩開工',pei:'兩代知交'};
 const title=(id,n)=>n===2?titles[id]:'守約';
 const retry={ting:'我喺終點等你，慢慢試。',de:'入嚟抹把面，再出去試。',wen:'未收咪呀。再畀你一轉。',
  ken:'唔好畀張時間紙嚇親，仲有位寫。',zhuo:'兩個徒弟仲未走，等你再嚟。',luo:'嚟啦，我仲有大把時間。',
  qing:'阿女話可以改正，唔使擦走。',sen:'你諗到下次點改未？',qian:'記低呢次，下一轉有得比。',
  qiao:'我仲有菲林。再影過呀。',xi:'等埋你，唔會走先㗎。',jia:'把遮仲喺度，等你。',pei:'茶未凍，唔使急。'};
 const slot=(id,pick)=>Object.hasOwn(book,id)&&(pick===0||pick===1)?book[id][pick+4]:null;
 const ready=p=>!!p?.met&&p.level===4&&Object.hasOwn(book,p.id);
 const earned=(data,id)=>data?.[id]?.filter(Boolean).length||0;
 // The position gap is captured by the stepper at the first crossing.
 // Even pace counts moving time inside the band until the player's line.
 const task=([,,kind,n])=>({
  tail:'首車過線前，落後 3 至 32 米累積 '+n+' 秒',
  pair:'首車過線一刻，相距不超過 '+n+' 米',
  lead:'領跑起步，守住頭位率先過線',
  pass:'從後起步，超越對手率先過線',
  even:'時速 60 至 100 公里累積 '+n+' 秒',
  beat:'在 '+(n-2)+' 至 '+(n+2)+' 秒之間過線',
  clock:'在 '+n+' 秒內過線'
 })[kind];
 function pass(branch,r){
  if(!branch||!r||r.hits!==0)return false;
  const [,,kind,n]=branch;
  switch(kind){
   case 'lead':case 'pass':return r.won;
   case 'pair':return r.cm<=n*100;
   case 'tail':return r.tail>=n*1000;
   case 'even':return r.even>=n*1000;
   case 'beat':return Math.abs(r.ms-n*1000)<=2000;
   case 'clock':return r.ms<=n*1000;
   default:return false
  }
 }
 function record(r){
  const ok=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max;
  if(typeof r?.won!=='boolean'||!ok(r.ms,3600000)||!r.ms||!ok(r.cm,60000)||
   !ok(r.hits,9999)||!ok(r.tail,r.ms)||!ok(r.even,r.ms))return null;
  return {won:r.won,ms:r.ms,cm:r.cm,tail:r.tail,even:r.even,hits:r.hits}
 }
 function better(branch,a,b){
  if(!b)return a;
  if(!a)return b;
  const [,,kind,n]=branch;
  const cost=r=>kind==='tail'?-r.tail:kind==='even'?-r.even:kind==='pair'?r.cm:
   kind==='beat'?Math.abs(r.ms-n*1000):r.ms;
  return cost(a)===cost(b)?a.ms<=b.ms?a:b:cost(a)<cost(b)?a:b
 }
 function merge(...sources){
  const out={};
  for(const id of ids)for(const pick of [0,1]){
   const br=slot(id,pick);
   for(const data of sources){
    const r=record(data?.[id]?.[pick]);
    if(pass(br,r)){
     const pair=out[id]??=[null,null];
     pair[pick]=better(br,pair[pick],r)
    }
   }
  }
  return out
 }
 function ticket(id,pick){
  if(!slot(id,pick))return;
  return {id,pick,venue:book[id][0],round:slot(id,pick)[1],follow:0,even:0,at:0}
 }
 function settle(r){
  const m=r?.promise73;
  if(!m||m.settled||!slot(m.id,m.pick)||!r.done||!Number.isFinite(m.gap))return null;
  const ms=Math.round(1000*r.time);
  const result=record({won:r.won,ms,cm:Math.ceil(m.gap*100-1e-6),hits:r.p.hit,
   tail:Math.min(ms,Math.floor(m.follow*1000+1e-6)),even:Math.min(ms,Math.floor(m.even*1000+1e-6))});
  if(!result)return;
  m.settled=true;
  return result
 }
 const seconds=ms=>(ms/1000).toFixed(3)+' 秒';
 function score(branch,r){
  const kind=branch[2];
  return kind==='pair'?'相距 '+(r.cm/100).toFixed(2)+' 米':kind==='tail'?'跟車 '+seconds(r.tail):
   kind==='even'?'定速 '+seconds(r.even):kind==='lead'||kind==='pass'?(r.won?'率先過線':'第二名')+' · '+seconds(r.ms):seconds(r.ms)
 }
 function hud(r){
  const m=r.promise73,[,,kind,n]=slot(m.id,m.pick),d=r.bot.s-r.p.s;
  if(r.p.hit)return '碰撞 '+r.p.hit+' 次 · 可重試';
  const timer=t=>(Math.floor(t*10)/10).toFixed(1)+'/'+n+'s';
  if(kind==='tail')return (m.follow>=n?'達成 ':m.gap!=null?'跟車 ':d<3?'收油 ':d>32?'追近 ':'跟車 ')+timer(m.follow);
  if(kind==='even')return (m.even>=n?'達成 ':r.p.speed<60?'加速 ':r.p.speed>100?'收油 ':'穩住 ')+timer(m.even);
  if(kind==='pair')return '相距 '+Math.ceil(m.gap??Math.abs(d))+'/'+n+'m';
  if(kind==='beat')return (n-2)+'–'+(n+2)+'s · '+r.time.toFixed(1);
  if(kind==='clock')return r.time.toFixed(1)+'/'+n+'s';
  return (d>0?'落後 ':'領先 ')+Math.ceil(Math.abs(d))+'m'
 }
 function echo(p){
  const has=id=>p.events.find(e=>e.id===id)?.points;
  if(p.id==='ting'){
   if(has('promise34')===6)return '上次川龍飲茶，你留咗件蝦餃畀我。';
   if(has('promise34')===5)return '上次影全家福，你差啲趕唔切入鏡。';
   if(has('rain')===13)return '土地灣嗰晚，多謝你肯講畀我聽。'
  }
  if(p.id==='ken')return {win:'上次德記贏咗，我仲未服氣。',draw:'上次一毫秒都唔差喎。',loss:'上次我哋贏。今次到你揀。'}[p.outcome]||'';
  if(p.id==='wen'&&has('result'))return '德記兩個時間，我仲記得。';
  if(p.id==='de'&&has('face0'))return '你上次話要氹我笑吖嘛。';
  if(p.id==='de'&&has('tape'))return '部錄音機拎返嚟，仲識轉喎。';
  if(p.id==='zhuo'&&has('wait'))return '上次多謝你肯等佢哋。';
  if(p.id==='qiao'&&has('32run'))return '黃泥涌峽嗰筒仲未曬。';
  if(p.id==='qing'&&has('35run'))return '你企後排嗰張相，佢好鍾意。';
  if(p.id==='jia'&&has('31clean'))return '大潭落咁大雨，你都冇撞花架車。';
  if(p.id==='luo'&&has('34run'))return '副腳架還咗畀德叔。';
  return ''
 }
 const btn=(key,label,css='')=>'<button data-a="pact'+key+'" class="'+css+'">'+label+'</button>';
 const img=(id,style,pose)=>'<img draggable="false" alt="" src="./assets/'+NightWardrobe607.picture(id,style,pose)+'.webp" data-stock607="'+id+'">';
 function scene(p,branch,frame,both,looks,saved){
  const [,place,,extra]=book[p.id],name=branch[4],lines=branch[5].concat(both?extra:[]);
  frame=Math.min(Math.max(frame,0),lines.length-1);
  const who=frame%2?'阿翔':p.name,pose=frame<2?0:1;
  // Recall the recorded run, even after story replays and different tail times.
  if(frame===0&&p.id==='ting'&&branch[2]==='pair')lines[0]=saved.won?
   '你過線快過我，揀相就讓吓我啦。最矇嗰張，晒兩張細嘅。':'今次我先到，張相我揀。最矇嗰張，晒兩張細嘅。';
  if(frame===0&&p.id==='de'&&branch[2]==='beat')lines[0]=saved.ms<26000?
   '早咗返嚟，幫我執吓。支短鉛筆仲要唔要？':'啱啱好，趕得切執嘢。支短鉛筆仲要唔要？';
  if(frame===0&&p.id==='wen'&&branch[2]==='beat')lines[0]=saved.ms<25000?
   '你早到喎。平時早一秒，我都要再對錶。':'零點零一秒，我平時都會追住人問。';
  const style=p.id==='ting'&&looks?'date':'day';
  return '<div class="cut73" style="--scene:url(./assets/'+place+'.webp)">'+
   '<div class="pair73 '+(frame%2?'me':'you')+'">'+img('xiang',style,pose)+img(p.id,style,pose)+'</div>'+
   '<header>'+btn('Back','‹　收車之約')+'<b>'+name+'</b><em>'+(frame>=4?'兩約達成　／　尾聲':'收車夜話')+'</em></header>'+
   '<footer>'+(frame?btn('Prev','‹　上一句'):'<span></span>')+'<b>'+who+'</b><small>'+(frame+1)+'　／　'+lines.length+'</small>'+
   '<p aria-live="polite">'+lines[frame]+'</p><strong>'+(frame===lines.length-1?'收好紀念物':'下一句')+'　›</strong></footer>'+
   '<button data-a="pactNext" aria-label="'+(frame===lines.length-1?'收好紀念物':'下一句')+'" class="advance73"></button></div>'
 }
 function markup({people,id,data,places,drivers,car,pick,last,frame}){
  const p=people.find(x=>x.id===id),open=ready(p),wins=open?earned(data,id):0;
  if(id==='xiang')return '<div class="desk73" style="--scene:url(./assets/set0.webp)"><header>'+btn('Back','‹　人物羈絆')+
   '<b>收車之約</b><em>紀念物　0 / 26</em></header><aside>'+img(id,'day',1)+
   '<div><small>德記　·　24 號</small><b>阿翔</b></div></aside><article><small>三季　／　13 位車友</small>'+
   '<h2>收車之後，仲有個約。</h2><p>從第一季《兩格空白》開始，結識第一位車友。</p>'+
   '<p>羈絆達到 Ⅳ 階後，為對方跑一段 600 米試車。守約一次升至 Ⅴ 階，兩個約定都完成，就能看到專屬尾聲。</p>'+
   btn('Back','返回人物羈絆','gold73')+'</article></div>';
  const [venue,place,invitation]=book[id],br=slot(id,pick),saved=br&&data?.[id]?.[pick];
  if(open&&saved&&Number.isInteger(frame))return scene(p,br,frame,wins===2,
   p.id==='ting'&&NightWardrobe607.allowed(p,'date',people),saved);
  const total=people.filter(ready).reduce((n,x)=>n+earned(data,x.id),0);
  const rank=wins?'Ⅴ　'+title(id,wins):open?'Ⅳ　'+p.rank:'Ⅳ 階開放';
  const name=drivers[venue].name;
  const list=people.filter(v=>v.met&&Object.hasOwn(book,v.id));
  const nav=list.length>1;
  let text;
  if(!open){
   text='<small>第一份約定</small><h2>先收齊個人相片</h2><p>'+p.points+' / 90 點　·　'+p.next+'</p>'+
    '<p>達到 Ⅳ 階後，接受對方的試車邀請。完成任何一約升至 Ⅴ 階，兩約都完成，再看夜話就有尾聲。</p>'+btn('Back','返回人物羈絆','gold73')
  }else if(!br){
   const choices=[0,1].map(i=>{
    const b=slot(id,i),done=data?.[id]?.[i];
    return btn('Pick'+i,'<span>'+(done?'✓':'0'+(i+1))+'</span><b>'+b[0]+'</b><small>'+(done?'已收藏　·　'+b[4]:task(b))+'</small><strong>›</strong>','answer73'+(done?' got':''))
   }).join('');
   text='<small>'+places[venue][2]+'　／　600 m　·　全程零碰撞</small><p class="invite73">'+echo(p)+invitation+'</p>'+choices+
    '<small>'+(wins===2?'兩份紀念物已集齊　·　重溫夜話可看尾聲':wins?'再完成另一約，解鎖雙線尾聲。':'守約一次升至 Ⅴ 階　·　可再選另一約')+'</small>'
  }else{
   const ok=last&&pass(br,last);
   const status=last?ok?'約定達成　／　'+br[4]:'未達成　·　'+retry[id]:saved?'已收藏　／　'+br[4]:'阿翔　／　你的回答';
   const record=last?score(br,last)+'　·　碰撞 '+last.hits+' 次':saved?'最佳　'+score(br,saved):'試車拍檔　'+name+'　·　'+car;
   text='<small>'+status+'</small><h2>'+br[0]+'</h2><div class="stub73">'+
    '<small>'+places[venue][2]+'　／　600 m　·　'+['後追','領跑','並排'][br[1]]+'　·　零碰撞</small>'+
    '<b>'+task(br)+'</b><p class="'+(last&&!ok?'miss':'')+'">'+record+'</p></div>'+
    '<div class="row73">'+(saved?btn('Watch',ok?'收車夜話　›':'重溫夜話','gold73'):'')+
    btn('Go',last||saved?'再跑一次':'出發　›',saved?'':'gold73')+'</div>'
  }
  return '<div class="desk73" style="--scene:url(./assets/'+place+'.webp)">'+
   '<header>'+btn('Back',br?'‹　再揀回答':'‹　人物羈絆')+'<b>收車之約</b><em>紀念物　'+total+' / 26</em></header>'+
   '<aside>'+img(id,'day',wins?1:0)+'<div><small>'+rank+'</small><b>'+p.name+'</b></div>'+
   (nav&&!br?btn('Left','‹')+btn('Right','›'):'')+'</aside><article>'+text+'</article></div>'
 }
 return {book,ids,title,ready,earned,slot,pass,task,merge,normalise:merge,ticket,settle,score,hud,echo,markup}
})();
