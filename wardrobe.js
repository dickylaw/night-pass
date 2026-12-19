// Each costume follows the artwork sheet from left to right. The chosen
// portrait is local to the character room and never changes a race costume.
const NightWardrobe607=(()=>{
 'use strict';
 const looks={
  sho:['德記炭灰工裝','紅黑皮褸','set0','擰條匙嗰陣，我隻手仲震緊。','深藍飛行褸'],
  ting:['廿五號紅白褸','牛仔工人褲','set0','扳手掛喺右邊。你要借就自己攞。','紅白露肩上衣'],
  man:['黑影皮褸','紅黑連身賽衣','pass1','落完場先知，條拉鏈卡住咗。','黑色晚裝'],
  tak:['捲袖工衣','工場外套','pass5','隻錶仲行得。幫我撳一下試吓。','格仔恤衫'],
  ken:['深灰風褸','銀箭賽衣','set4','著起呢件衫，我就記得第一次上山。','修車恤衫'],
  snow:['方格旗手','葵涌工裝','set5','手上有把扳手，我先至放心。','白背心牛仔褲'],
  viv:['酒紅晚裝','黑色西裝','pass0','散咗會就上車，冇時間換衫。','緞面黑裙'],
  jason:['深藍西裝背心','藍白賽衣','pass4','我仲欠廿五號一場。','砂岩色高領衫'],
  fire:['宵夜檔圍裙','綠白運動褸','set6','呢件衫洗完，仲有陣乾炒牛河味。','棗紅恤衫'],
  fish:['海藍衛衣','油站制服','pass7','影完先睇，沖菲林嗰晚最心急。','薰衣草色連身裙'],
  lam:['夜渡緞裙','象牙白外套','set6','有啲人，拎住條匙先肯開口。','墨綠旗袍'],
  bin:['黑色皮褸','深藍工裝','set2','呢個盒，跟咗我足足七年。','捲袖深灰恤衫'],
  dad:['老廿四號紅褸','橄欖綠工裝','pass2','每次揸完車，寫低邊度要執。','車房便服'],
  lei:['深灰西裝','夜雨長褸','set4','有冇戴錶？我唔等人。','暗紅禮服']
 };
 const names=['人物造型','第二套','第三套'];
 const date=Object.fromEntries(Object.entries(looks).map(([id,look])=>[id,[look[4],id==='ting'?'條絲帶都係舊嗰條。你仲認得呀？':id==='sho'?'今日我搭巴士嚟，想同你行多陣。':null]]));
 const file=k=>'./assets/'+k+'.webp';
 function picture(id,style){
  if(!Object.hasOwn(looks,id))return '';
  return 'np80/'+id+'/'+(style==='day'?'alt':style==='date'?'casual':'hero')
 }
 function tickets(list){
  const p=list.find(p=>p.id==='ting'&&p.met);
  return [0,1].map(i=>p?.events.find(e=>e.id==='side604'+i)?.points||0)
 }
 function allowed(p,style,list){
  return !!(p?.met&&Object.hasOwn(looks,p.id)&&(style==='base'||style==='day'||
   style==='date'&&(!['sho','ting'].includes(p.id)||tickets(list).some(Boolean))))
 }
 const prefKey=id=>'np.portrait.80.'+id;
 const temp=new Map();
 function preference(p,list){
  let raw=temp.get(p.id);
  try{raw??=localStorage.getItem(prefKey(p.id))}catch{}
  const [style,n]=(raw||'').split('/');
  return allowed(p,style,list)&&n==='0'?{style,n:0}:null
 }
 function chosen(p,list){
  const v=preference(p,list);
  return v?file(picture(p.id,v.style)):p.portrait
 }
 function savePortrait(id,style,n){
  const value=style+'/'+n;
  try{localStorage.setItem(prefKey(id),value);temp.delete(id);return true}
  catch{temp.set(id,value);return false}
 }
 function fallback(e){
  const el=e.target,id=el?.dataset?.stock607;
  if(!id||!Object.hasOwn(looks,id))return;
  delete el.dataset.stock607;
  el.classList.add('stock607');
  el.src=file(picture(id,'base'))
 }
 const prev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4L7 12l8 8"/></svg>';
 const icon='<svg viewBox="0 0 32 26" aria-hidden="true"><path d="M12 6a4 4 0 1 1 5 3.8V12L30 21v1H2v-1l13-9h2"/></svg>';
 const entry='<button data-closet>'+icon+'人物衣櫥</button>';
 let active=null;
 function overlay(host,render,finish){
  const last=document.activeElement,box=document.createElement('section');
  box.id='look607';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
  box.setAttribute('aria-label','人物衣櫥');box.addEventListener('error',fallback,true);
  host.inert=true;host.after(box);
  function close(){
   if(!box.isConnected)return;
   box.remove();host.inert=false;active=null;finish?.();
   if(last?.isConnected)last.focus({preventScroll:true})
  }
  const api=render(box,close);
  active={box,back:api.back};
  box.onclick=e=>{
   const b=e.target.closest('button');if(!b||b.disabled)return;
   e.stopPropagation();api.click(b.dataset)
  };
  box.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','Escape'].includes(e.key))return;
   e.preventDefault();e.stopPropagation();
   if(e.key==='Escape')api.back();else api.move(e.key==='ArrowRight'?1:-1)
  }
 }
 function back(){
  if(!active?.box.isConnected){active=null;return false}
  active.back();return true
 }
 function story(ting,pick){
  const event=id=>ting.events.find(e=>e.id===id)?.points;
  const score=event('side604'+pick);
  if(!score||!ting.met)return null;
  const won=score===6;
  const script=[
   [1,0,0,'喂，阿翔。行過龍喇，呢度呀。'],
   [0,2,1,'頭先隔住塊玻璃，我淨係掛住搵件紅白褸。'],
   [1,0,2,'咁而家認唔認得我呀？'],
   [0,1,0,'認得。你一笑就認得。']
  ];
  script.push(...(pick===1?[
    [1,0,1,won?'講好咗我請㗎。你嗰碟腸粉落咩醬？':'嗱，你輸咗，今日早餐你請。幫我叫埋吖。'],
    [0,0,0,'甜醬、麻醬，唔要辣。'],
    [1,2,1,'嗰碟係我嘅。你自己呢？'],
    [0,2,2,'……唔記得叫添。']
   ]:[
    [1,2,1,won?'嗰日跟車跟得咁貼，今日點解行慢我成條街？':'個鬧鐘今日有冇響夠三次呀？'],
    [0,2,0,won?'行快兩步就到車站。我想同你行耐啲。':'八點鐘就醒咗。換咗三次衫。'],
    [1,0,2,won?'咁你仲揀呢間？行兩步就到。':'我都係。最後揀返第一件。'],
    [0,1,1,won?'食完我哋行返去，唔搭車。':'咁啱嘅。我都係第一件。']
   ]));
  script.push([1,0,0,'你今日架車泊咗喺邊呀？'],[0,0,0,'我搭巴士嚟㗎。你呢？'],
   [1,1,1,'我都冇揸車。咁啱喇，陪我行返去吖。']);
  return script
 }
 function episode(box,ting,pick,exit){
  const lines=story(ting,pick);
  if(!lines)return null;
  // Keep a short, tab-local bookmark, never advance a chapter or a race.
  const key='np.sunday.80.'+[pick,...['side604'+pick].map(id=>ting.events.find(e=>e.id===id)?.points||0)].join('.');
  let i=0;
  try{const n=Number(sessionStorage.getItem(key));if(Number.isInteger(n)&&n>=0&&n<lines.length)i=n}catch{}
  box.setAttribute('aria-label','星期日，九點');
  box.innerHTML='<div class="morning607"><div class="sunPair607"><img data-stock607="sho" alt="阿翔"><img data-stock607="ting" alt="阿婷"></div>'+
   '<header><button data-leave>'+prev+'返回</button><b>星期日，九點</b><small>荃灣　／　'+(pick?'早餐之約':'兩個人行')+'</small></header>'+
   '<button data-more aria-label="下一句"></button><button data-earlier>'+prev+'上一句</button>'+
   '<div class="sunText607" aria-live="polite"><b></b><p></p><div><i></i></div><small></small></div></div>';
  const stage=box.firstChild;
  function step(delta){
   i=Math.max(0,i+delta);
   try{if(i===lines.length)sessionStorage.removeItem(key);else sessionStorage.setItem(key,String(i))}catch{}
   if(i===lines.length){exit();return}
   const [side,x,y,line]=lines[i];
   stage.dataset.speaker=side?'ting':'sho';
   stage.dataset.angle=([2,5,10].includes(i)?'close':'two');
   for(const [k,id] of ['sho','ting'].entries()){
    const img=stage.querySelectorAll('img')[k],src=file(picture(id,'date',k?y:x));
    if(img.getAttribute('src')!==src){img.dataset.stock607=id;img.src=src}
   }
   stage.querySelector('.sunText607 b').textContent=side?'阿婷':'阿翔';
   stage.querySelector('p').textContent=line;
   stage.querySelector('[data-earlier]').disabled=!i;
   const next=i===lines.length-1?'完　›':'下一句　›';
   stage.querySelector('[data-more]').setAttribute('aria-label',next);
   stage.querySelector('.sunText607 small').textContent=(i+1)+' / '+lines.length+'　　'+next;
   stage.querySelector('.sunText607 i').style.width=100*(i+1)/lines.length+'%';
   if(!delta)stage.querySelector('[data-more]').focus({preventScroll:true})
  }
  step(0);
  return {back:exit,move:step,click:d=>'leave'in d?exit():step('earlier'in d?-1:1)}
 }
 function sunday(host,list,pick){
  if(!tickets(list)[pick])return false;
  overlay(host,(box,close)=>episode(box,list.find(p=>p.id==='ting'),pick,close));return true
 }
 function open(host,list,chosen,finish){
  const cast=list.filter(p=>allowed(p,'day',list));
  if(!cast.length)return;
  const dates=tickets(list),ting=cast.find(p=>p.id==='ting');
  let person=cast.includes(chosen)?chosen:cast[0],style='day',pose=0,player=null,clear=false;
  overlay(host,(box,close)=>{
   const pic=(id,s,n,cls)=>'<img class="'+cls+'" alt="" draggable="false" data-stock607="'+id+'" src="'+file(picture(id,s,n))+'">';
   function choose(s,frame=0){
    if(!allowed(person,s,list))return;
    style=s;pose=frame;draw()
   }
   function move(delta){
    if(player)return player.move(delta);
    person=cast[(cast.indexOf(person)+delta+cast.length)%cast.length];
    choose('day')
   }
   function draw(focus='[data-fit="'+style+'"]'){
    const p=person,id=p.id,card=looks[id],idx=cast.indexOf(p);
    const current=preference(p,list)||{style:'base',n:0};
    const selected=current.style===style&&current.n===pose;
    const dateOpen=allowed(p,'date',list);
    const options=date[id]?['base','day','date']:['base','day'];
    const canonical=style==='base',romance=style==='date'&&['sho','ting'].includes(id);
    const title=s=>s==='date'?date[id][0]:card[+(s==='day')];
    const tip=romance?date[id][1]:style==='day'?card[3]:p.quote;
    const bg=canonical?'set0':romance?'sunday607':card[2];
    const rows=options.map((s,i)=>{
     const locked=s==='date'&&!dateOpen;
     return '<button data-fit="'+s+'" aria-pressed="'+(s===style)+'" '+(locked?'disabled':'')+'>'+
      (locked?'<i>◇</i>':pic(id,s,0,'swatch607'))+'<span><b>'+names[i]+'</b><small>'+(locked?'阿婷支線完賽解鎖':title(s))+'</small></span>'+
      (locked?'':current.style===s?'<em>使用中</em>':'')+'</button>'
    }).join('');
    const glasses=dates.map((v,k)=>v?'<button data-episode="'+k+'">'+(k?'早餐之約':'兩個人行')+'　›</button>':'').join('');

    box.setAttribute('aria-label','人物衣櫥');
    box.innerHTML='<div class="room607" data-who="'+id+'" data-style="'+style+'">'+
     '<div class="portrait607'+(clear?' clear607':'')+'" style="background-image:url('+file(bg)+')">'+
     '<button data-sheet aria-label="查看原畫設定">'+pic(id,style,pose,'long607')+'</button>'+
     '<div class="voice607"><span>'+title(style)+'</span><p>「'+tip+'」</p></div>'+
     '<button class="detail607" data-detail aria-pressed="'+clear+'">'+(clear?'看介紹':'看全圖')+'</button>'+
     '<button data-sheet class="pose607">人物設定圖　›</button></div>'+
     '<header><button data-leave>'+prev+'羈絆</button><b>'+icon+'人物衣櫥</b></header>'+
     '<section class="rail607"><div class="who607"><button data-move="-1" aria-label="上一位" '+(cast.length<2?'disabled':'')+'>'+prev+'</button>'+
     '<div><h2>'+p.name+'</h2><small>'+(idx+1)+' / '+cast.length+'　'+p.role+'</small></div>'+
     '<button data-move="1" aria-label="下一位" '+(cast.length<2?'disabled':'')+'>'+prev+'</button></div>'+
     '<div class="rack607">'+rows+'</div>'+
     '<div class="finish607">'+(romance?'<div>'+glasses+'</div>':'<small>'+(date[id]&&!dateOpen?'第 03 章後完成阿婷支線':'劇情按場合換裝　·　人物照用於羈絆')+'</small>')+
     '<button data-pin aria-pressed="'+selected+'">'+(selected?'✓　已用作人物照':'設為羈絆人物照')+'</button></div></section></div>';
    box.querySelector(focus)?.focus({preventScroll:true})
   }
   draw();
   function hideSheet(){
    const sheet=box.querySelector('.model80');
    if(!sheet)return false;
    sheet.remove();box.querySelector('.room607').inert=false;
    box.querySelector('.pose607').focus({preventScroll:true});return true
   }
   return {move(delta){if(!box.querySelector('.model80'))move(delta)},back(){if(hideSheet())return;if(player)player.back();else close()},click(d){
    if('sheet'in d){
     if(hideSheet())return;
     box.querySelector('.room607').inert=true;
     box.insertAdjacentHTML('beforeend','<button data-sheet class="model80"><img src="'+file('np80/'+person.id+'/sheet')+'" alt="'+person.name+' 人物設定圖"><span>‹　返回衣櫥</span></button>');
     box.querySelector('.model80').focus({preventScroll:true});return
    }
    if(player)return player.click(d);
    if('leave'in d)return close();
    if('detail'in d){
     clear=!clear;
     const b=box.querySelector('[data-detail]');
     box.querySelector('.portrait607').classList.toggle('clear607',clear);
     b.setAttribute('aria-pressed',String(clear));b.textContent=clear?'看介紹':'看全圖';return
    }
    if('move'in d)return move(+d.move);
    if('fit'in d)return choose(d.fit);
    if('pin'in d){
     const saved=savePortrait(person.id,style,pose);draw('[data-pin]');
     if(!saved)box.querySelector('[data-pin]').textContent='已套用至本次遊戲'
    }
    if('episode'in d&&style==='date'&&dates[d.episode]){
     player=episode(box,ting,+d.episode,()=>{player=null;draw('[data-episode="'+d.episode+'"]')})
    }
   }}
  },()=>finish(person))
 }
 return {entry,open,back,sunday,chosen,fallback,story,tickets,picture,allowed}
})();
