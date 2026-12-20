// 港山夜行 · 同行者。The room is a read-only projection of the live chapter journal.
const BondRoom45 = (() => {
 const waiting67=list=>list.filter(p=>p.mail67&&(p.mail67.pick===null||p.mail67.unread)).length;
 const stages=['','Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'], season=['','第一季','第二季','第三季'];
 const scenes=[0,2,4,1];
 const link='<svg viewBox="0 0 32 26" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><circle cx="8" cy="13" r="6"/><circle cx="24" cy="13" r="6"/><path d="M8 13h16"/></svg>';
 const lock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3"/><rect x="4" y="10" width="16" height="12" rx="2"/><path d="M12 14v4"/></svg>';
 const left='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 4-8 8 8 8"/></svg>';
 function entry(where='',list=[]){
  if(where!=='home')return '<button data-a="bonds" class="kinEntry45 '+where+'46">'+link+'人物羈絆</button>';
  const album=list.flatMap(p=>p.art),news=waiting67(list);
  return '<button data-a="bonds" class="bondHome46" aria-label="人物羈絆，查看角色及相簿"><span><img src="./assets/np85/mood/sho-serious.webp" alt=""><img src="./assets/np85/mood/ting-smile.webp" alt=""></span><b>人物羈絆<small'+(news?' class="newMail67"':'')+'>'+(news?'車手來信　'+news:'相片圖鑑　'+album.filter(a=>a.open).length+' / '+album.length)+'</small></b><i>›</i></button>'
 }
 const face=(p,personal=false,compact=false)=>{
  const src=personal&&p.met?NightWardrobe607.chosen(p,people):p.portrait;
  if(compact&&src===p.portrait&&p.met){
   const which=['man','lei','viv','bin'].includes(p.id)?'serious':'smile';
   return '<img alt="" draggable="false" class="face45 mug80" src="./assets/np85/mood/'+p.id+'-'+which+'.webp">'
  }
  // Use the close-up in the profile. Pinned full-body portraits keep their own costume.
  const detail=!compact&&p.met&&src===p.portrait?'./assets/'+NightWardrobe607.dialogue(p.id,'base')+'.webp':src;
  return p.met?'<img alt="" draggable="false" class="face45 '+p.id+(src===p.portrait?'':' day607')+'" data-stock607="'+p.id+'" src="'+detail+'">':lock
 };
 const points=p=>'<div class="kinBar45"><i style="width:'+p.points+'%"></i><b></b><b></b><b></b></div>';
 const corners=[[24,23],[76,23],[24,77],[76,77]];
 const pads=[corners,[[50,14],[19,38],[81,38],[26,79],[74,79]],corners];
 let root,people,gates,leave,click,page,chosen,mode,index,hidden,side,post67,pact73;
 const main=()=>people.find(p=>p.id==='sho');
 const roster=()=>people.filter(p=>p.season===page&&p.id!=='sho');
 const openCount=p=>p.art.filter(a=>a.open).length;
 function open(el,list,unlocked,exit,fx,start=1,person="",personal=null,post=null,invite=null){
  side=personal;post67=post;pact73=invite;
  const {done}=NightBonds.progress();
  root=el;people=list;gates=[true,done>=7,done>=14];leave=exit;click=fx;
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
  const center=p.id==='sho',is=p===chosen;
  return '<button class="kinNode45 '+(p.met?'seen':'unknown')+(center?' centre':'')+'" data-person="'+p.id+'" '+
    'style="left:'+x+'%;top:'+y+'%" aria-label="'+p.name+' '+p.rank+'" aria-pressed="'+is+'">'+
    '<span class="kinFace45">'+face(p,true,true)+'</span><b>'+p.name+(p.met&&!center?'<i>'+(p.master81?'Ⅴ':stages[p.level])+'</i>':'')+'</b></button>'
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
 // This extra scene follows the original CH.20 choice. Rewatching
 // another farewell never changes which memory the driver keeps.
 const partings={
  ting:['個結','郁吓隻手。條繩緊唔緊呀？','啱啱好。個結使唔使打兩次呀？','驚你拆咗，話唔記得欠我幾多隻。','十隻。阿婷，條繩我唔拆㗎。'],
  man:['兩架車','再跑嗰晚，唔使帶個錶嚟。','你連時間都唔計，點知邊個贏？','落到山，睇吓邊個想再跑囉。','咁我而家就輸咗喇。'],
  snow:['兜風','喂，講好兜風，唔好又話嚟試車呀。','咁你都唔准拎架生上車。','一把十號都唔得？','你攞住杯嘢飲，另一隻手幫我揀歌。'],
  viv:['留位','杯啡唔加糖，估啱冇？','啱。你點知㗎？','你上次飲完，兩包糖都留咗喺枱面。','咁下次預兩隻杯。另一杯，我記住你點飲。']
 };
 function vignette(p){
  if(!p.met||p.level<2||p.id==='sho')return null;
  const lines={
   ting:['熱檸茶','pass0','你杯檸茶仲熱唔熱？','幫我拎住先，兩隻手凍到冇晒感覺。','咁呢罐都畀埋你。','一人一罐啦。你對手凍過我。'],
   tak:['開飯','pass5','你個飯盒喺枱底呀。','今日冇叫飯喎。','我知。買兩盒平三蚊。','德叔，今日我洗碗。'],
   man:['後鏡','pass4','你頭先慌咩？望咗三次鏡。','睇你追到邊。','得嗰三次？','其他時間，淨係望到你對尾燈。'],
   ken:['工具櫃','set4','個櫃把鎖幾時換過？','冇換。','咁順手？','有人得閒就幫你落兩滴油。'],
   snow:['走音','set5','聽唔聽到多咗把聲？','又係尾鼓？','我個肚呀！','好，過深井。嗌定兩碟河。'],
   viv:['埋單','set6','今晚中環呢餐，我請。','下餐到我揀。','深井呀？','荃灣。德叔話煲湯，預埋你。'],
   fire:['鑊氣','set6','呢碟點呀？','冇以前咁鹹喎。','而家你唔使餸住三碗白飯。','唔得，慣咗。加多碗呀！'],
   jason:['半個車位','pass1','你估我輸咗幾多？','半個車位。','三分一咋。我架車長過你。','下次帶把尺，度埋先收車。'],
   fish:['快門','pass7','頭先張相我冇對焦。','咁再影囉。','算啦，矇到睇唔到對眼。','但係睇到你笑喎。'],
   lam:['無冰','set6','今次你想飲咩？','水，唔該。','你老豆以前都係咁答。','佢會唔會都坐呢個位？'],
   bin:['耳仔','set2','閉埋眼，你聽到咩？','風聲，樹葉，仲有水滴落鐵。','開眼啦。','彬叔，你架車有條喉漏水。'],
   dad:['筆記邊角','set15','落雨，早半拍鬆油。','呢行字我細個睇過。','收車之前，記住打個電話。','仲有一行……買包糖返去畀阿翔。'],
   lei:['一格','set2','你以為贏咗一隻彎就贏晒？','前面仲有好多隻。','你老豆以前都係咁答。','我估，你同好多人都講過呢句。']
  };
  if(p.id==='bin'&&p.level===4&&NightBonds.progress().done>=19)lines.bin=['七年','np80/cg19','老德，對唔住，遲到咗七年。','師傅問你罐茶夠唔夠沖多次。','佢唔係飲開普洱咩？','佢想你聽日再嚟。'];
  const [title,place,...script]=lines[p.id];
  const coda=partings[p.id]&&NightBonds.progress().done>=20&&p.events.some(e=>e.id==='choice80_20')?partings[p.id]:null;
  if(coda)script.push(...coda.slice(1));
  const close=p.level===4&&p.art.at(-1).level===4&&p.art.at(-1).open;
  return {title,place,script,close,coda,echo:p.id==='dad'?'舊筆記　／　回憶':p.id==='lei'?'賽前　／　對峙':'故事　／　羈絆片段'}
 }
 function print80(a){
  const layers=a.layers.map(src=>'<img alt="" draggable="false" src="'+src+'">').join('');
  return '<span class="frame80 cast'+a.layers.length+' '+(a.archive?'archive80':'')+'"><img class="set80" alt="'+a.title+'" draggable="false" src="'+a.src+'">'+
   (layers?'<span class="actors80">'+layers+'</span>':'')+'</span>'
 }
 const extraLook=p=>p.wardrobe81.date&&['bin','fish','ken','lam','man','snow','ting','viv'].includes(p.id)?
  'date':p.wardrobe81.day?'day':'base';
 function perform(frame=0){
  const gift=chosen.collection87;
  const extra=mode==='bonus87'&&gift;
  const cut=extra?{title:gift.title,place:NightPromise73.book[chosen.id][1],script:gift.lines,
   echo:'Ⅴ　／　'+(chosen.id==='dad'?'後日談 · 舊筆記':chosen.id==='lei'?'後日談 · 錄音':'專屬後日談')}:vignette(chosen);
  if(!cut)return;
  const {script,title,place,echo}=cut;
  if(frame>=script.length){
   if(extra)return keepsake();
   back();
   if(cut.close){hidden=false;photo(chosen.art.length-1)}
   return
  }
  const id=chosen.id,first=frame%2===0;
  const actor=chosen.name,me=main().name;
  const steps=script.map((s,i)=>'<i class="'+(i<=frame?'on':'')+'"></i>').join('');
  const scene=(root.querySelector('.kinDuet45')||document.createElement('section'));
  if(!root.querySelector('.kinDuet45')){
   for(const el of root.children)el.inert=true;
   scene.className='kinDuet45'+(place.startsWith('np80/')?' cg80':'');scene.setAttribute('role','dialog');
   scene.innerHTML='<div class="duoBackdrop45" style="background-image:url(./assets/'+place+'.webp)"></div>'+
    '<div class="duoPair45"><img class="player45" alt="阿翔"><img alt="'+actor+'" class="other45 '+id+'"></div>'+
    '<div class="duoTitle45"><strong>'+title+'</strong><small class="duoEcho53">'+echo+'</small><span>'+me+'　'+link+'　'+actor+'　·　'+rank73(chosen)+'</span></div>'+
    '<button data-return>'+left+'人物羈絆</button><button class="duoAdvance45" data-advance aria-label="下一句"></button>'+
    '<div class="duoDialogue45" aria-live="polite"></div><button data-prev>'+left+'上一句</button>';
   root.appendChild(scene);
   scene.querySelector('[data-advance]').focus({preventScroll:true});
  }
  mode=extra?'bonus87':'duet';index=frame;
  if(cut.coda){
   const later=frame>=4,backdrop=later?'np80/cg20'+id:place;
   scene.classList.toggle('cg80',later);
   scene.querySelector('.duoBackdrop45').style.backgroundImage='url('+Scenes80.art(backdrop)+')';
   scene.querySelector('.duoTitle45 strong').textContent=later?cut.coda[0]:title;
   scene.querySelector('.duoEcho53').textContent=later?'CH.20　／　道別':echo
  }
  scene.dataset.line=String(frame);
  scene.querySelector('.duoPair45').classList.toggle('speaking45',first);
  // Off-duty interludes stay in costume through both sides of a cut.
  for(const [selector,k] of [['.player45','sho'],['.other45',id]]){
   const img=scene.querySelector(selector);
   img.dataset.stock607=k;
   img.src='./assets/'+NightWardrobe607.dialogue(k,k==='sho'?'base':extra?extraLook(chosen):chosen.wardrobe81.day?'day':'base')+'.webp'
  }
  scene.querySelector('[data-prev]').disabled=frame===0;
  const last=frame===script.length-1,end=last?(extra?'查看收藏':cut.close?'珍藏相片':'返回圖鑑'):'下一句';
  scene.querySelector('[data-advance]').setAttribute('aria-label',end);
  scene.querySelector('.duoDialogue45').innerHTML='<b>'+(first?actor:me)+'</b><p>'+script[frame]+'</p><div>'+steps+'<span>'+end+'　›</span></div>'
 }
 function keepsake(){
  const gift=chosen.collection87;
  if(!gift)return;
  const total=people.filter(p=>p.collection87).length;
  root.querySelector('.kinDuet45')?.remove();
  for(const el of root.children)el.inert=true;
  mode='gift87';
  const src=NightWardrobe607.dialogue(chosen.id,extraLook(chosen));
  root.insertAdjacentHTML('beforeend','<section class="keeps87" role="dialog" aria-label="Ⅴ 階專屬收藏">'+
   '<img alt="" data-stock607="'+chosen.id+'" src="./assets/'+src+'.webp">'+
   '<article><small>Ⅴ　專屬收藏　'+total+' / 13</small><h2>'+gift.item+'</h2><p>'+gift.text+'</p>'+
   '<b>'+chosen.name+'　／　'+NightPromise73.title(chosen.id,2)+'</b>'+
   '<button data-epilogue87>▶　後日談 · '+gift.title+'</button></article>'+
   '<button data-return>'+left+'人物羈絆</button></section>');
  root.querySelector('[data-epilogue87]').focus({preventScroll:true})
 }
 function rank73(p){
  return p.master81?'Ⅴ　'+NightPromise73.title(p.id,p.kept73):stages[p.level]+'　'+p.rank
 }
 function profile(){
  const p=chosen;
  const who='<div class="kinId45"><small>'+(p.role||season[p.season])+'</small><h2>'+p.name+'</h2>'+
   (p.met?'<p>'+p.relation+'</p>':'')+'</div>';
  const status='<div class="kinRank45"><b>'+rank73(p)+'</b><span>'+p.points+' <em>/ 100</em></span></div>'+points(p);
  const intro=p.met?'<button class="kinLevel45" data-trail>'+status+'<small>羈絆足跡　›</small></button>':'';
  const farewell=p.events.some(e=>e.id==='choice80_20')&&NightBonds.progress().done>=20;
  const cards=p.art.map((a,i)=>'<button data-art="'+i+'" aria-label="'+(a.open?a.title:a.lock+' 解鎖')+'" '+(a.open?'':'disabled')+'>'+(a.open?print80(a)+(a.limited?'<em class="limited53">限定</em>':'')+'<b>'+a.title+'</b>':lock+'<b>'+(a.lock.startsWith('CH.')?a.lock.slice(3):a.lock==='羈絆 90'?'Ⅳ':a.lock.includes('Ⅱ')?'Ⅱ':a.lock.includes('支線')?'支線':'衣櫥')+'</b>')+'</button>').join('');
  const date=p.met&&typeof NightDates84!=='undefined'?NightDates84.entry(p,people):'';
  return '<article class="bondDetail45 '+(p.met?'known':'secret')+'"><div class="kinScene45" style="background-image:url(./assets/set'+scenes[page]+'.webp)">'+
    (p.met?face(p,true):'<span>'+lock+'</span>')+'</div>'+who+intro+
    (p.met&&p.id!=='sho'?'<div class="kinActs81"><button class="kinPlay45" data-duet '+(p.level<2?'disabled':'')+'>'+(p.level<2?lock+'Ⅱ 階片段':farewell?'▶　片段與道別':'▶　羈絆片段')+'</button>'+date+'</div>':'')+
    '<div class="kinCopy45">'+(p.met?'<p>'+p.bio+'</p><q>'+p.quote+'</q>':'<h3>尚未結識</h3><p>'+p.next+'</p>')+'</div>'+
    '<div class="kinPhotos45"><header>相簿　<span>'+openCount(p)+' / '+p.art.length+'</span>'+
     (p.collection87?'<button class="gift87" data-gift87>Ⅴ　後日談與收藏　›</button>':'')+'<small>'+(p.met?(openCount(p)===p.art.length?'已收齊':p.art.find(a=>!a.open).lock+' 解鎖'):'結識後開放')+'</small></header><div>'+cards+'</div></div></article>'
 }
 // One collection, independent of which relationship is selected.
 // All three seasons share the same gated entries as the portraits.
 let collection=null,shelfPage=0,filter46='all',focus46=null;
 function allPhotos(){
  return people.flatMap(p=>p.art.map((a,i)=>({a,p,i}))).filter(row=>row.a.open)
 }
 function specialList91(){
  if(typeof NightDates84==='undefined'||!NightDates84.special91)return [];
  return NightDates84.ids.map(id=>{
   const p=people.find(p=>p.id===id);
   return {p,i:-1,a:NightDates84.special91(p,people)}
  })
 }
 function shelf(list,at=0){
  const unlocked=allPhotos();
  if(!list){
   filter46='all';focus46=chosen;
   list=unlocked
  }
  const bonus=filter46==='date91',slots=specialList91(),earned=slots.filter(q=>q.a);
  if(bonus)list=earned;
  if(!list.length&&!bonus)return;
  collection=list;
  const pages=Math.max(1,Math.ceil(list.length/8));
  shelfPage=(at+pages)%pages;
  const floor=shelfPage*8,privateCount=unlocked.filter(q=>q.a.level===4).length;
  mode='shelf';
  const button=(kind,title)=>'<button data-group="'+kind+'" aria-pressed="'+(kind===filter46)+'"'+(kind==='IV'&&!privateCount?' disabled':'')+'>'+title+'</button>';
  const cards=(bonus?slots:list.slice(floor,floor+8)).map(({p,a},j)=>{
   const name=p?.met?p.name:'未結識';
   if(!a)return '<div class="unseen91">'+lock+'<b>'+name+'</b><span>完成私人約會</span></div>';
   const pos=bonus?earned.findIndex(row=>row.p===p):floor+j;
   const tag=bonus?'限定　0'+(j+1):a.level===4?'珍藏':'CH.'+String(a.chapter).padStart(2,'0');
   return '<button class="pic46" data-pic="'+pos+'">'+print80(a)+'<small class="'+(a.limited?'limited53':'')+'">'+tag+'</small><b>'+p.name+'　<span>'+a.title+'</span></b></button>'
  }).join('');
  const hint=bonus?(earned.length?'點相片可看全圖，再點一下隱藏文字':'羈絆 Ⅳ 及第三套造型開放約會，赴約後收藏限定寫真'):privateCount?'點相片放大　·　左右翻閱':'羈絆達到 90 點，解鎖人物珍藏';
  const tally=bonus?earned.length+' / 6':unlocked.length+' / '+people.reduce((n,p)=>n+p.art.length,0);
  root.innerHTML='<div class="kinSky45"></div><header class="kinHead45 shelfHead91"><button data-return>'+left+'羈絆</button><h1>相片圖鑑</h1><span>'+tally+'</span>'+
   '<nav class="filters46">'+button('all','已收藏')+button('IV','珍藏　'+privateCount)+(slots.length?button('date91','約會別冊　'+earned.length):'')+'</nav></header>'+
   '<section class="pins46'+(bonus?' plates91':'')+'">'+cards+(!bonus&&filter46==='all'&&unlocked.length===1&&list[0].p.id==='sho'?'<aside><b>第一張相，係阿翔。</b><p>在荃灣德記車房，接過廿四號的車匙。</p></aside>':'')+'</section>'+
   '<footer class="pages46"><span>'+hint+'</span>'+(bonus?'':'<button data-turn="-1" aria-label="上一頁" '+(pages<2?'disabled':'')+'>'+left+'</button><b>'+(shelfPage+1)+' / '+pages+'</b><button data-turn="1" aria-label="下一頁" '+(pages<2?'disabled':'')+'>'+left+'</button>')+'</footer>'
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
  root.innerHTML='<div class="kinSky45"></div><header class="kinHead45"><button data-return>'+left+'返回</button><h1>人物羈絆<small class="met67" aria-label="已相識人數">'+people.filter(p=>p.met).length+' / '+people.length+'</small></h1>'+(post67?'<button data-inbox67>車手來信'+(waiting67(people)?'　'+waiting67(people):'')+'</button>':'')+NightWardrobe607.entry+(side?'<button data-side>人物支線　›</button>':'')+'<button data-shelf '+(album.some(a=>a.open)?'':'disabled')+'>相片圖鑑　'+album.filter(a=>a.open).length+' / '+album.length+'　›</button></header>'+map()+profile()
 }
 function eventKind52(e){
  if(e.id==='clean81')return '無碰撞';
  if(e.id==='photo83')return '合影';
  if(e.id==='master81')return '升階';
  if(e.id.startsWith('pact81')||e.id.startsWith('team81'))return '守約';
  if(e.id.startsWith('crew81'))return '同行';
  if(e.id==='letter67')return '來信';
  if(e.id==='evening614')return '信物';
  if(e.id.startsWith('side604'))return '支線';
  if(e.id.startsWith('choice80'))return '選擇';
  if(e.id.startsWith('result80'))return '賽果';
  if(e.id.startsWith('story80_')&&e.id!=='story80_-1')return 'CH.'+e.id.slice(8).padStart(2,'0');
  return '故事'
 }
 function milestones52(p){
  const hero=p.id==='sho';
  const labels=hero?['啟程','重返','並肩','旅程']:['初識','熟悉','信任','知己','羈絆'];
  const rank=p.rank87??p.level;
  return '<div class="kinMilestones52'+(hero?'':' five87')+'" aria-label="羈絆里程碑">'+labels.map((title,i)=>
   '<div class="'+(rank>=i+1?'done52':'')+(rank===i+1?' current52':'')+'"><i>'+stages[i+1]+'</i><b>'+[1,30,60,90,'兩約'][i]+'</b><span>'+title+'</span></div>').join('')+'</div>'
 }
 function trail(){
  const p=chosen;
  if(!p.met)return;
  mode='trail';
  const canInvite=pact73&&p.pactReady&&(p.kept73<2||!p.next);
  const canDrive=side&&p.sideAt!=null&&NightBonds.progress().done>=p.sideAt&&p.next.includes('支線');
  const next=canInvite||canDrive?
   '<button '+(canInvite?'data-pact73':'data-side')+' class="trail73">'+(p.next||'兩約達成　·　重溫尾聲')+'　›</button>':
   '<p class="kinNext52"><b>'+(p.next?'下一步':'里程完成')+'</b><span>'+(p.next||p.rank)+'</span></p>';
  const tip=p.id==='sho'?'每位車友首次支線完賽 ＋2，首次守約 ＋3。':
   p.master81?'Ⅴ 階達成　·　返回人物頁查看專屬後日談與收藏。':
   'Ⅴ 階　90 點、兩約達成、'+p.goal81+'。每項只計一次。';
  root.querySelector('.bondDetail45').innerHTML='<div class="kinTrail45"><header><button data-return>'+left+p.name+'</button><b>羈絆足跡</b></header>'+
   '<div class="kinRank45"><b>'+rank73(p)+'</b><span>'+p.points+' / 100</span></div>'+points(p)+
   milestones52(p)+(p.id==='sho'?'':'<div class="guide87">Ⅱ　第二套'+(p.id==='dad'?'':'、來信')+
    '　·　Ⅲ　'+(p.sideAt!=null?'支線達標':'首次守約')+'開第三套<br>Ⅳ　'+(p.art.some(a=>a.level===4)?'珍藏相片':'合影留念')+
    (typeof NightDates84!=='undefined'&&NightDates84.ids.includes(p.id)?'、私人約會（需第三套）':'')+'　·　Ⅴ　後日談與收藏</div>')+next+'<ol tabindex="0">'+p.events.slice().reverse().map(e=>'<li><em>'+eventKind52(e)+'</em><span>'+e.label+'</span><b>+'+e.points+'</b></li>').join('')+
   '</ol><small>'+tip+'</small></div>'
 }
 function photo(n){
  const a=n===-1?collection?.find(row=>row.p===chosen&&row.i===-1)?.a:chosen.art[n];
  if(!a?.open)return;
  index=n;mode='art';
  const count=collection?.length||openCount(chosen);
  const active=collection?currentPic():chosen.art.slice(0,n+1).filter(a=>a.open).length-1;
  root.querySelector('.kinView45')?.remove();
  root.insertAdjacentHTML('beforeend','<section class="kinView45" role="dialog" aria-label="'+a.title+'"><button data-hide aria-label="切換相片說明">'+print80(a)+'</button><div class="kinCaption45"><h2>'+a.title+'</h2><p>'+chosen.name+'　「'+a.caption+'」</p></div><button data-return>'+left+'相簿</button>'+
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
  if((mode==='duet'||mode==='bonus87')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();perform(Math.max(0,index+(e.key==='ArrowRight'?1:-1)));return}
  if(mode!=='art'||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();step(e.key==='ArrowLeft'?-1:1)
 }
 function back(){
  if(mode==='shelf'){
   chosen=focus46;collection=focus46=null;draw();
   root.querySelector('[data-shelf]').focus({preventScroll:true})
  }else if(mode==='bonus87')keepsake();
  else if(mode==='gift87'){
   root.querySelector('.keeps87')?.remove();
   for(const el of root.children)el.inert=false;
   mode='map';root.querySelector('[data-gift87]')?.focus({preventScroll:true})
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
    chosen=p;page=p.id==='sho'?page:p.season;draw();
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
  else if('date84' in d&&typeof NightDates84!=='undefined')NightDates84.open(root,people,chosen);
  else if('pact73' in d&&pact73)pact73(chosen.id);
  else if('side' in d&&side)side(chosen.id);
  else if('shelf' in d)shelf(null);
  else if('pic' in d)showPic(+d.pic);
  else if('turn' in d)shelf(collection,shelfPage+Number(d.turn));
  else if('group' in d){filter46=d.group;shelf(allPhotos().filter(q=>filter46==='all'||q.a.level===4))}
  else if(d.chapter)select(+d.chapter);
  else if(d.person){chosen=people.find(p=>p.id===d.person);draw()}
  else if('gift87' in d&&mode==='map')keepsake();
  else if('epilogue87' in d&&mode==='gift87'){
   root.querySelector('.keeps87')?.remove();mode='bonus87';perform()
  }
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
  if(!app||!changes.length||document.getElementById('bonds45'))return;
  const first=changes.find(c=>c.id!=='sho')||changes[0];
  const rest=changes.filter(c=>c!==first&&c.id!=='sho');
  const level=first.level>first.from;
  const race=kind==='race';
  const flash=document.createElement(race?'button':'aside');
  flash.className='kinCue45 for45-'+kind+(level?' up45':'');flash.setAttribute('role','status');
  flash.innerHTML='<div>'+face(first,false,true)+'</div><section><strong>'+first.name+' <i>'+(first.delta>0?'+'+first.delta:'')+'</i>　'+
   (first.master81?rank73(first):level?(first.from?stages[first.from]+' → ':'')+stages[first.level]+' '+first.rank:'羈絆 '+first.points)+
   (level&&first.level===2&&first.id!=='sho'?'　<span>新片段</span>':first.newArt.length?'　<span>新相片</span>':'')+'</strong><p>'+first.reason+'</p>'+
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
// 600 m 路段。角色、紀念物與對講機回應均與人物手帳對應。
const NightPromise73=(()=>{
 'use strict';
 // 場地、場景、邀約、雙線尾聲。每個回答指定排位、課題、門檻、紀念物及對白。
 // The first two replies each unlock a separate epilogue and keepsake.
 const reply=(choice,round,goal,n,object,radio,...lines)=>Object.assign([choice,round,goal,n,object,lines],{radio});
 const book={
  ting:[4,'sunday607','收車之後，留唔留低陪我？',['吓？你喺月曆度圈晒成個月嘅星期日？','唔使次次約。邊日你冇空，先至話我知。'],
   reply('我跟你，今次你揀路。',0,'tail',8,'手畫路線','跟住我，唔好又掛住望個錶。','有冇發覺，我哋兜咗個大圈？','過咗兩次同一個巴士站。','我仲諗緊，點開口叫你陪我行多陣。','咁就唔好上車住。下個站，行過去。'),
   reply('一齊過線，影低今日。',2,'pair',15,'銀包相','兩架車一齊返德記呀。','我揀咗張最矇嗰張，晒兩張細嘅。','呢張？我個頭擰咗去你嗰邊喎。','咁你睇真啲，我望緊邊個？','……畀張我。張車牌相要搬去第二格喇。')],
  tak:[4,'pass5','夠鐘落閘未？',['條匙你袋好。聽朝我晏啲先落嚟。','你瞓到自然醒，我開好舖先去買腸粉。'],
   reply('我試車，你坐低聽吓。',1,'even',13,'褪色工單','轉數唔好忽高忽低，畀我聽清楚。','聽到未？有把聲一路跟住你。','唔通又係尾箱嗰盒士巴拿？','係我呀。你細個推架膠車出門口，我都係咁嗌慢啲。','咁聽日我企門口。你推，我嗌。'),
   reply('我準時返，陪你落閘。',1,'beat',26,'半截鉛筆','落閘之前，記住返嚟。','支筆仔短到咁，點解仲擺喺度？','細個你幫我度高，次次都用佢畫喺牆。','聽朝帶把尺，度多次。','仲有得高？你唔好踎低扮矮呀。')],
  man:[8,'pass1','今晚唔計人情，點跑？',['下次唔使你請我。','咁你自己嚟。條路我記得。'],
   reply('你守，我追。',0,'pass',0,'黑色手套','嚟呀，搶到先講。','你頭先收油喎。','怕你出彎唔夠位。','你以後唔好咁。','知道。你要贏一個出盡力嘅我。'),
   reply('我哋一齊入彎。',2,'pair',14,'雙線拓印章','今次唔鬥快，睇吓我哋夾唔夾。','原來你肯同我並排。','我想睇清楚你幾時笑。','睇到未？','睇到。依家。')],
  ken:[2,'set0','你想同師兄學咩？',['你明朝幾點返？','早過你。張枱有兩份早餐。'],
   reply('遲煞，睇準先過。',0,'pass',0,'舊迫力皮','阿翔，睇實我煞車燈。','過得靚。','你當年都係咁教我。','仲記得？','唔記得邊個成日教到唔食飯。'),
   reply('我行頭，睇吓我守唔守得住。',1,'lead',0,'工具櫃名牌','師弟，今日你行先。','個櫃點解有張新牌？','德叔話舊嗰張甩色。','舊嗰張呢？','我同你收埋咗。')],
  snow:[7,'set5','新避震裝好喇。試直路定試彎？',['對手咁污糟，你都同我拍手？','一齊整，一齊洗囉。'],
   reply('定住油門，試震。',1,'even',12,'銀色套筒','唔好大腳，聽清楚條避震。','嘈唔嘈？','有啲聲，好似鐵撞鐵。','弊，少咗個套筒。','下次你自己上車，拎住佢。'),
   reply('計一次出彎時間。',1,'clock',27,'手寫調校紙','今次試埋出彎嗰吓。','你快咗，我又要改。','改乜？','我張試車紙呀。','留低你個名，功勞有你份。')],
  viv:[1,'pass0','今晚我放咗工。你話事。',['今晚唔傾生意，淨係飲杯咖啡。','你請？我帶埋凳。'],
   reply('留個準確時間。',1,'beat',29,'咖啡杯套','講好幾點到，就幾點到。','你準時過我啲客。','你有計息㗎嘛。','今次我唔計。','咁畀我留耐少少。'),
   reply('並排，睇港島夜色。',2,'pair',14,'中環窗邊位','留個位畀我，唔好拋離。','中環有邊度睇夜景靚？','我淨係睇住前面條路。','泊好車，跟我行。','你慢慢行，我等你。')],
  fire:[0,'set6','落單喇，幾時返到？',['下次叫定幾多碟？','連埋你，人人有份。'],
   reply('啱啱好，唔好攤凍。',1,'beat',26,'走青單','你夾好時間，我開火。','河粉啱啱上。','冇葱？','你細個一路食一路挑走，我知。','唔怪得之後都冇葱。'),
   reply('跟住貨車送外賣。',0,'tail',8,'紙皮外賣牌','記住我架貨車盞燈呀。','新界啲路我識晒。','咁今次點解兜路？','我想去睇吓德記盞燈。','仲開緊，入去坐吖。')],
  fish:[9,'pass7','仲有兩格菲林，影邊度？',['下次部機擺喺邊？','腳架上面。你過嚟，一齊影。'],
   reply('影兩架車，一齊入鏡。',2,'pair',14,'兩條光軌','唔好甩開呀，兩架都要入鏡！','兩條光好似綁鞋帶咁。','我仲以為張相影矇咗。','嗰個位我差啲伸手，想打個蝴蝶結。','下次用條紅色鞋帶，綁喺相架度。'),
   reply('你慢慢影，我跟住你。',0,'tail',12,'第一張試相','試影你跟車嗰下，唔使急。','有張影到你等我收工，企到挨住支燈柱。','你嗰陣喺度？','隔住玻璃影㗎。','借畀我，等我記住嗰個位。')],
  jason:[6,'pass4','我話過會同你再跑。你想邊個行先？',['今次我認輸。','好，唔好再講大潭條路窄。'],
   reply('我先。',1,'lead',0,'銀色車章','今晚唔會畀你走甩。','你副偈咁舊都拖得住？','有班好師傅。','我可唔可以嚟睇？','先洗手，然後幫手。'),
   reply('你先，我追。',0,'pass',0,'紅線賽證','追到就過，唔好俾面我。','頭先你見唔見我打燈？','見。你畀我過？','我話下一轉再追呀。','你識講下轉，算係朋友喇。')],
  lam:[1,'set6','夜渡今晚留枱。點樣過嚟？',['一個人位？','加多兩張凳，德叔同彬叔都嚟。'],
   reply('等齊人先到。',2,'pair',12,'夜渡杯墊','啲人未齊，等多陣。','原來你真係肯等。','你都等咗咁多年。','咁坐低飲啖水。','呢張枱，幫我留到收舖。'),
   reply('慢慢嚟，等你收工。',1,'even',13,'冰杯','慢啲，啲冰未溶。','聽到咩聲？','冰撞杯。','以前你老豆一聽到就催我收工。','今日輪到我。')],
  bin:[5,'set1','你記得阿德飲咩茶？',['一壺，三隻杯？','四隻。留返一隻喺度。'],
   reply('慢慢行，等佢沖好。',0,'tail',9,'茶紙','聽到前面架車未？','茶淡咗。','師傅話焗得耐會苦。','你老豆講㗎。','下次我沖，好唔好？'),
   reply('跟個時間返去。',1,'beat',26,'舊茶罐','今次我唔想再遲。','今次準時。','夠鐘撳鐘喇。','幫我拎住罐茶。','我拎。道門你開。')],
  dad:[4,'set15','舊筆記入面夾住兩張路線紙。',['條路點行，自己揀。','得。等我喺下面寫埋我嗰行。'],
   reply('跟舊路，一寸一寸認。',0,'tail',9,'山路筆記','第一隻彎，留半拍。','行完呢段，先聽胎聲。','係你把聲。','路肩有水，記住揀乾地。','同你本簿寫嘅一樣。'),
   reply('自己試一次。',1,'clock',28,'摺角路線圖','記得留位，返嚟食飯。','細路，記得留半拍。','今次我有。','留畀下一個彎。','仲有下一程。')],
  lei:[3,'set4','重播最後一次挑戰，先行定後追？',['今次你贏。','我只係想返去食碗粥。'],
   reply('守住第一個彎。',1,'lead',0,'撕下的收據','你守得住幾多個彎？','你老豆都係咁守。','係德叔教我嘅。','德記仲有幾多人？','你永遠數唔晒。'),
   reply('等你露出破綻。',0,'pass',0,'雨夜紀錄','你以為我會留條罅畀你？','最後嗰下，你仲敢收油？','我記得下個彎。','邊個提你？','你聽唔到嗰班人。')]
 };
 const ids=Object.keys(book);
 const titles={ting:'兩心知',tak:'德記傳人',man:'黑影知己',ken:'亦敵亦友',fire:'老街坊',snow:'調校默契',viv:'紅線之交',lam:'夜渡留座',fish:'鏡頭知己',jason:'公平對手',bin:'兩代知交',dad:'薪火相傳',lei:'舊賬已清'};
 const title=(id,n)=>n===2?titles[id]:'守約';
 const retry=Object.fromEntries(ids.map(id=>[id,id==='dad'?'翻回筆記，再試一次。':id==='lei'?'再聽一次挑戰。':'試多轉，我喺度等你。']));
 const slot=(id,pick)=>Object.hasOwn(book,id)&&(pick===0||pick===1)?book[id][pick+4]:null;
 const ready=p=>!!p?.met&&!!p.pactReady&&Object.hasOwn(book,p.id);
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
  if(p.id==='dad')return '舊錄音　／　';
  if(p.id==='lei')return '重播對決　／　';
  return p.events.some(e=>e.id==='choice80_20')?'仲記得出發嗰晚，你同我講嘅嘢。':''
 }
 const btn=(key,label,css='')=>'<button data-a="pact'+key+'" class="'+css+'">'+label+'</button>';
 const img=(id,style,pose,talking=false)=>'<img draggable="false" alt="" src="./assets/'+(talking?NightWardrobe607.dialogue(id,style):NightWardrobe607.picture(id,style,pose))+'.webp" data-stock607="'+id+'">';
 function scene(p,branch,frame,both,looks,saved){
  const [,place,,extra]=book[p.id],name=branch[4],lines=branch[5].concat(both?extra:[]);
  frame=Math.min(Math.max(frame,0),lines.length-1);
  const who=frame%2?'阿翔':p.name,pose=frame<2?0:1;
  const style=p.id==='ting'&&looks?'date':p.wardrobe81.day?'day':'base';
  const heading=p.id==='dad'?'舊錄音　／　回憶':p.id==='lei'?'重播對決':'收車夜話';
  return '<div class="cut73" style="--scene:url(./assets/'+place+'.webp)">'+
   '<div class="pair73 '+(frame%2?'me':'you')+'">'+img('sho',style,pose,true)+img(p.id,style,pose,true)+'</div>'+
   '<header>'+btn('Back','‹　收車之約')+'<b>'+name+'</b><em>'+(frame>=4?'兩約達成　／　尾聲':heading)+'</em></header>'+
   '<footer>'+(frame?btn('Prev','‹　上一句'):'<span></span>')+'<b>'+who+'</b><small>'+(frame+1)+'　／　'+lines.length+'</small>'+
   '<p aria-live="polite">'+lines[frame]+'</p><strong>'+(frame===lines.length-1?'收好紀念物':'下一句')+'　›</strong></footer>'+
   '<button data-a="pactNext" aria-label="'+(frame===lines.length-1?'收好紀念物':'下一句')+'" class="advance73"></button></div>'
 }
 function markup({people,id,data,places,drivers,car,pick,last,frame}){
  const p=people.find(x=>x.id===id),open=ready(p),wins=open?earned(data,id):0;
  if(id==='sho')return '<div class="desk73" style="--scene:url(./assets/set0.webp)"><header>'+btn('Back','‹　人物羈絆')+
   '<b>收車之約</b><em>紀念物　0 / 26</em></header><aside>'+img(id,p.wardrobe81.day?'day':'base',1,true)+
   '<div><small>德記　·　24 號</small><b>阿翔</b></div></aside><article><small>三季　／　13 位車友</small>'+
   '<h2>收車之後，仲有個約。</h2><p>從序章《兩格空白》開始，結識第一位車友。</p>'+
   '<p>羈絆達到 Ⅲ 階並完成指定章節，就可以接受 600 米試車邀請。每約首次達成 ＋15 點，兩約達成解鎖專屬尾聲。</p>'+
   btn('Back','返回人物羈絆','gold73')+'</article></div>';
  const [venue,place,invitation]=book[id],br=slot(id,pick),saved=br&&data?.[id]?.[pick];
  if(open&&saved&&Number.isInteger(frame))return scene(p,br,frame,wins===2,
   p.id==='ting'&&NightWardrobe607.allowed(p,'date',people)&&NightWardrobe607.allowed(people.find(v=>v.id==='sho'),'date',people),saved);
  const total=people.filter(ready).reduce((n,x)=>n+earned(data,x.id),0);
  const rank=p.master81?'Ⅴ　'+title(id,wins):open?(p.level===4?'Ⅳ':'Ⅲ')+'　'+p.rank:'Ⅲ 階開放';
  const name=drivers[venue].name;
  const list=people.filter(v=>v.met&&Object.hasOwn(book,v.id));
  const nav=list.length>1;
  let text;
  if(!open){
   text='<small>第一份約定</small><h2>Ⅲ 階羈絆　·　CH.'+String(p.invitation).padStart(2,'0')+'</h2><p>'+p.points+' / 60 點　·　'+p.next+'</p>'+
    '<p>每約首次達成 ＋15 點，滿 90 點升 Ⅳ 階。<br>升 Ⅴ 階還需完成兩約，並達成以下目標。<br>'+p.goal81+'</p>'+btn('Back','返回人物羈絆','gold73')
  }else if(!br){
   const choices=[0,1].map(i=>{
    const b=slot(id,i),done=data?.[id]?.[i];
    return btn('Pick'+i,'<span>'+(done?'✓':'0'+(i+1))+'</span><b>'+b[0]+'</b><small>'+(done?'已收藏　·　'+b[4]:task(b))+'</small><strong>›</strong>','answer73'+(done?' got':''))
   }).join('');
   text='<small>'+places[venue][2]+'　／　600 m　·　全程零碰撞</small><p class="invite73">'+echo(p)+invitation+'</p>'+choices+
    '<small>'+(wins===2?p.next||'兩份紀念物已集齊　·　重溫夜話可看尾聲':p.next)+'</small>'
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
   '<aside>'+img(id,p.wardrobe81.day?'day':'base',wins?1:0,true)+'<div><small>'+rank+'</small><b>'+p.name+'</b></div>'+
   (nav&&!br?btn('Left','‹')+btn('Right','›'):'')+'</aside><article>'+text+'</article></div>'
 }
 return {book,ids,title,ready,earned,slot,pass,task,merge,normalise:merge,ticket,settle,score,hud,echo,markup}
})();
