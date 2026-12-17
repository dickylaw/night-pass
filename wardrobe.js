// Clothing belongs to a scene. A player's selected portrait affects only
// the relationship map. Never use imported strings as filenames or HTML.
const NightWardrobe607=(()=>{
 'use strict';
 // Regular portrait, off-duty look, place and the detail the wearer notices.
 const looks={
  xiang:['德記工裝','水洗丹寧','set3','塊錶行快五分鐘。德叔較㗎，話我次次都踩正。'],
  ting:['廿五號紅白褸','士多啤梨針織衫','sunday607','今日唔使戴頭盔，終於可以放低把頭髮喇。'],
  wen:['車會風褸','捲袖恤衫','set6','戴紅色錶帶，埋單嗰陣一舉手就見到我。'],
  de:['車房工衣','舊格仔恤衫','pass5','件衫洗到咁腍，買過件新嘅都冇咁舒服。'],
  ken:['東峰隊褸','黑色反領短袖','set3','隻錶有個掣壞咗。計到時間，停唔到。'],
  zhuo:['晨光隊褸','街場波衫','set7','我兩個徒弟打波，次次都話我唔准同佢哋一隊。'],
  luo:['淺藍運動褸','多袋工裝背心','set3','索帶、電筒、萬字夾。你估仲有邊樣我冇帶？'],
  qing:['杏色西裝','墨綠裹身裙','set6','對耳環係阿女揀㗎。佢話我自己揀實又買返同一對。'],
  sen:['炭灰西裝','幼紋針織衫','set7','眼鏡布喺西裝袋。換咗衫，唯一唔記得拎就係佢。'],
  qian:['墨綠飛行褸','山系斜孭袋','set7','袋仔啱啱好，放得落一本簿同一支筆。'],
  qiao:['紫色運動褸','霧紫攝影日','set6','相機孭喺心口，見到你笑就撳得切。'],
  xi:['白色賽車褸','橙色棒球恤衫','set7','今日咁光猛，張大合照今次實搵到我。'],
  jia:['黃色雨褸','小雛菊開襟衫','set7','冇落雨呀。條裙上面啲黃花，夠唔夠你認返我？'],
  pei:['深藍背心','晨運唐裝','sunday607','你老竇成日笑我，着得咁紅，去飲茶定去飲宴？']
 };
 const names=['日常','放假','星期日'];
 const date={
  ting:['櫻桃紅碎花裙','條絲帶係舊嗰條。今日特登綁低啲，你睇唔睇得出？'],
  xiang:['湖藍幼紋恤衫','熨完件衫先發現，今日其實唔使揸車。']
 };
 const three=['ting','xiang','wen','qing','qiao','jia'];
 const file=k=>'./assets/'+k+'.webp';
 const regular=id=>id==='ken'?'ken43':id+(id==='ting'?6:0);
 const count=id=>three.includes(id)?3:2;
 function picture(id,style,pose=0){
  if(!Object.hasOwn(looks,id))return '';
  if(style==='date'&&date[id])return id+'-date'+(pose%3);
  if(style==='day')return id+'-day'+(pose%count(id));
  return regular(id)
 }
 function tickets(list){
  const p=list.find(p=>p.id==='ting'&&p.met);
  return [0,1].map(i=>p?.events.find(e=>e.id==='side604'+i)?.points||0)
 }
 function allowed(p,style,list){
  return !!(p?.met&&Object.hasOwn(looks,p.id)&&(style==='base'||style==='day'||(style==='date'&&date[p.id]&&tickets(list).some(Boolean))))
 }
 // The profile is a device setting, independent of the three save slots.
 const prefKey=id=>'np.portrait.607.'+id;
 const temp=new Map();
 function preference(p,list){
  let raw=temp.get(p.id);
  try{raw??=localStorage.getItem(prefKey(p.id))}catch{}
  const [style,n]=(raw||'').split('/');
  if(!allowed(p,style,list)||!['0','1','2'].includes(n)||Number(n)>=count(p.id))return null;
  return {style,n:+n}
 }
 function chosen(p,list){
  const v=preference(p,list);
  return v&&v.style!=='base'?file(picture(p.id,v.style,v.n)):p.portrait
 }
 function savePortrait(id,style,n){
  const value=style+'/'+n;
  try{localStorage.setItem(prefKey(id),value);temp.delete(id);return true}
  catch{temp.set(id,value);return false}
 }
 // Restore a safe original when an optional costume is unavailable.
 function fallback(e){
  const el=e.target;
  if(!el?.dataset?.stock607)return;
  const id=el.dataset.stock607;
  delete el.dataset.stock607;
  if(!Object.hasOwn(looks,id))return;
  el.classList.remove('day607');el.classList.add('stock607');
  el.src=file(id==='ken'?'ken43':id+'0')
 }
 // The protagonist and his friends change at scene boundaries, including
 // reaction shots. Keep rain gear, garage work and prop shots intact.
 function film(key,place,code){
  if(!code)return '';
  const id={X:'xiang',T:'ting',D:'de',W:'wen',Z:'zhuo',Q:'qing',L:'luo',S:'sen',M:'qian',J:'qiao',H:'xi',K:'jia',P:'pei'}[code[0]];
  const n=+code.slice(1);
  const set=({
   23:'S',24:'XT',25:'J',27:'D',28:'D',29:'D',32:'JT',33:'P',34:'L',35:'Q',39:'XD'
  })[key];
  if(!set?.includes(code[0]))return '';
  if(key===24&&place!=='s6'||key===39&&place!=='s1'||key>=27&&key<=29&&place!=='s5')return '';
  const pose=id==='xiang'?([1,5].includes(n)?1:n===4?2:0):
    id==='ting'?([0,1,5,6,8].includes(n)?1:[3,4,11].includes(n)?2:0):n===1?1:n===2&&count(id)>2?2:0;
  return picture(id,'day',pose)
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
  const won=score===6,tea=event('promise34')===6,photo=event('promise34')===5;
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
    [1,0,2,won?'咁你仲揀呢間？行兩步就到。':'我都係。最後揀返第一條裙。'],
    [0,1,1,won?'食完我哋行返去，唔搭車。':'咁啱嘅。我都係第一件。']
   ]));
  script.push([1,0,0,photo?'一陣去晒相，我想加多張。':tea?'上次去川龍，你幫我留咗窗邊個位。':'你今日架車泊咗喺邊呀？'],
   [0,0,0,photo?'仲差邊個未影呀？':tea?'今日你早到，輪到你幫我留。':'我搭巴士嚟㗎。你呢？'],
   [1,1,1,photo?'我同你。今日部相機有得校十秒，唔准再匿喺後面。':tea?'下個禮拜我都幫你留。九點，唔好遲呀。':'我都冇揸車。咁啱喇，陪我行返去吖。']);
  return script
 }
 function episode(box,ting,pick,exit){
  const lines=story(ting,pick);
  if(!lines)return null;
  // Keep a short, tab-local bookmark, never advance a chapter or a race.
  const key='np.sunday.607.'+[pick,...['side604'+pick,'promise34'].map(id=>ting.events.find(e=>e.id===id)?.points||0)].join('.');
  let i=0;
  try{const n=Number(sessionStorage.getItem(key));if(Number.isInteger(n)&&n>=0&&n<lines.length)i=n}catch{}
  box.setAttribute('aria-label','星期日，九點');
  box.innerHTML='<div class="morning607"><div class="sunPair607"><img data-stock607="xiang" alt="阿翔"><img data-stock607="ting" alt="阿婷"></div>'+
   '<header><button data-leave>'+prev+'返回</button><b>星期日，九點</b><small>荃灣　／　'+(pick?'早餐之約':'兩個人行')+'</small></header>'+
   '<button data-more aria-label="下一句"></button><button data-earlier>'+prev+'上一句</button>'+
   '<div class="sunText607" aria-live="polite"><b></b><p></p><div><i></i></div><small></small></div></div>';
  const stage=box.firstChild;
  function step(delta){
   i=Math.max(0,i+delta);
   try{if(i===lines.length)sessionStorage.removeItem(key);else sessionStorage.setItem(key,String(i))}catch{}
   if(i===lines.length){exit();return}
   const [side,x,y,line]=lines[i];
   stage.dataset.speaker=side?'ting':'xiang';
   stage.dataset.angle=([2,5,10].includes(i)?'close':'two');
   for(const [k,id] of ['xiang','ting'].entries()){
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
    const canonical=style==='base',romance=style==='date',tall=three.includes(id);
    const title=s=>s==='date'?date[id][0]:card[+(s==='day')];
    const tip=romance?date[id][1]:canonical?p.quote:card[3];
    const bg=canonical?'set0':romance?'sunday607':card[2];
    const rows=options.map((s,i)=>{
     const locked=s==='date'&&!dateOpen;
     return '<button data-fit="'+s+'" aria-pressed="'+(s===style)+'" '+(locked?'disabled':'')+'>'+
      (locked?'<i>◇</i>':pic(id,s,0,'swatch607'))+'<span><b>'+names[i]+'</b><small>'+(locked?'阿婷支線完賽解鎖':title(s))+'</small></span>'+
      (locked?'':current.style===s?'<em>使用中</em>':'')+'</button>'
    }).join('');
    const glasses=dates.map((v,k)=>v?'<button data-episode="'+k+'">'+(k?'早餐之約':'兩個人行')+'　›</button>':'').join('');
    const total=canonical?1:count(id);
    box.setAttribute('aria-label','人物衣櫥');
    box.innerHTML='<div class="room607" data-who="'+id+'" data-style="'+style+'">'+
     '<div class="portrait607'+(clear?' clear607':'')+'" style="background-image:url('+file(bg)+')">'+
     '<button data-pose aria-label="切換表情" '+(canonical?'disabled':'')+'>'+pic(id,style,pose,canonical?(id==='ken'?'still607':'standard607'):tall?'long607':'')+'</button>'+
     '<div class="voice607"><span>'+title(style)+'</span><p>「'+tip+'」</p></div>'+
     '<button class="detail607" data-detail aria-pressed="'+clear+'">'+(clear?'看介紹':'看全圖')+'</button>'+
     (canonical?'':'<button data-pose class="pose607">表情　'+(pose+1)+' / '+total+'　›</button>')+'</div>'+
     '<header><button data-leave>'+prev+'羈絆</button><b>'+icon+'人物衣櫥</b></header>'+
     '<section class="rail607"><div class="who607"><button data-move="-1" aria-label="上一位" '+(cast.length<2?'disabled':'')+'>'+prev+'</button>'+
     '<div><h2>'+p.name+'</h2><small>'+(idx+1)+' / '+cast.length+'　'+p.role+'</small></div>'+
     '<button data-move="1" aria-label="下一位" '+(cast.length<2?'disabled':'')+'>'+prev+'</button></div>'+
     '<div class="rack607">'+rows+'</div>'+
     '<div class="finish607">'+(romance?'<div>'+glasses+'</div>':'<small>'+(date[id]&&!dateOpen?'第一季 07 後完成阿婷支線':'劇情按場合換裝　·　人物照用於羈絆')+'</small>')+
     '<button data-pin aria-pressed="'+selected+'">'+(selected?'✓　已用作人物照':'設為羈絆人物照')+'</button></div></section></div>';
    box.querySelector(focus)?.focus({preventScroll:true})
   }
   draw();
   return {move,back(){if(player)player.back();else close()},click(d){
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
    if('pose'in d&&style!=='base'){
     pose=(pose+1)%count(person.id);
     const img=box.querySelector('.portrait607 img');
     img.dataset.stock607=person.id;
     img.src=file(picture(person.id,style,pose));
     box.querySelector('.pose607').textContent='表情　'+(pose+1)+' / '+count(person.id)+'　›';
     const pinned=preference(person,list),same=pinned?.style===style&&pinned.n===pose;
     const button=box.querySelector('[data-pin]');
     button.setAttribute('aria-pressed',String(same));button.textContent=same?'✓　已用作人物照':'設為羈絆人物照';
    }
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
 return {entry,open,back,sunday,chosen,fallback,film,story,tickets,picture,allowed}
})();
