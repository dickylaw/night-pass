'use strict';
(() => {
 // Route IDs and coordinates follow r2, rm and O7 in the R91.1 race engine.
 const courses=[
  ['大帽山全段','TAI MO SHAN',8.178,'大帽山道閘口','荃錦交匯處'],
  ['石澳','SHEK O ROAD',4.046,'歌連臣角','土地灣'],
  ['飛鵝山','FEI NGO SHAN ROAD',3.806,'飛鵝山觀景台','茶寮坳'],
  ['山頂','PEAK ROAD',3.774,'山頂廣場','司徒拔道迴旋處'],
  ['清水灣','CLEAR WATER BAY ROAD',4.344,'坑口迴旋處','大坳門迴旋處'],
  ['大帽山上段','TAI MO SHAN ROAD',1.976,'大帽山道閘口','荃錦公路'],
  ['東涌道','TUNG CHUNG ROAD',7.146,'松仁路','嶼南道'],
  ['嶼南道','SOUTH LANTAU ROAD',8.408,'梅窩碼頭路','長沙大橋'],
  ['大潭道','TAI TAM ROAD',4.698,'石澳道','赤柱峽道'],
  ['淺水灣道','REPULSE BAY ROAD',5.646,'黃泥涌峽','赫蘭道'],
  ['大埔滘','TAI PO KAU',4.338,'赤泥坪','雍宜路'],
  ['北潭路','PAK TAM ROAD',5.552,'鯽魚湖','黃石碼頭'],
  ['鹿頸路','LUK KENG ROAD',2.388,'石涌凹','新娘潭路']
 ];
 const $=id=>document.getElementById(id);
 const params=new URLSearchParams(location.search);
 let route=/^([0-9]|1[0-2])$/.test(params.get('route'))?Number(params.get('route')):5;
 let reverse=params.get('reverse')==='1', rain=params.get('rain')==='1';
 let request=0, pending=false, timer, touched=false;
 let connected=false,epoch=0,device='',erasing=false;
 if(!window.NightGuest?.account){
  $('start').disabled=true;$('identity').textContent='未連線';$('note').textContent='計時站未能載入，請重新整理頁面。';return
 }
 // Bind this page to one identity. A sign-out in another tab must never
 // redirect an action (especially erase) to a different driver.
 const currentOwner=()=>NightGuest.account()?.id??null;
 const owner93=currentOwner();
 async function api(op,data){
  const check=()=>{
   if(currentOwner()!==owner93)throw Object.assign(Error('車手身分已變更'),{status:401,changed:true})
  };
  check();
  const result=await NightGuest.call(op,data);
  check();
  return result
 }
 const standard=$('note').textContent;
 const eraseLabel=$('wipe').textContent;
 const pad=n=>String(n).padStart(2,'0');
 const time=ms=>pad(Math.floor(ms/60000))+':'+pad(Math.floor(ms/1000)%60)+'.'+String(ms%1000).padStart(3,'0');
 const delta=(ms,lead)=>ms===lead?'領先':'+'+((ms-lead)/1000).toFixed(3);
 const text=(el,str)=>{el.textContent=str;return el};
 const part=(tag,str)=>text(document.createElement(tag),str);
 function identity(state,label,hint){
  text($('identity'),label).dataset.state=state;
  text($('infoTitle'),'車手資料 · '+label);
  text($('identityHint'),hint)
 }
 function driver(){
  if(owner93)identity('account','已登入','登入同一帳戶即可共用排名。公開代號由系統分配，登入名稱不會上榜。');
  else identity('guest','訪客','不同裝置的訪客身分各自獨立。清除資料前，請到「主選單 → 帳戶登入」註冊或登入，合併訪客紀錄。')
 }
 function note(msg=standard,bad=false){
  text($('note'),msg);
  $('note').classList.toggle('error',bad);
 }
 function status(caption,hint=''){
  $('list').hidden=true;
  $('list').replaceChildren();
  $('empty').hidden=false;
  text($('caption'),caption); text($('hint'),hint);
  for(const id of ['position','mytime','gap'])text($(id),'—');
  text($('count'),'');
 }
 // Fit whole leaderboard rows between the heading and the fixed personal best.
 // Writes only affect the items, never the observed viewport.
 function fitRows(){
  const list=$('list'),h=list.clientHeight;
  if(!h)return;
  const rem=parseFloat(getComputedStyle(document.documentElement).fontSize);
  const n=Math.max(1,Math.floor(h/Math.max(39,rem*5.1)));
  list.style.setProperty('--rowH',100/n+'%')
 }
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(fitRows).observe($('list'));
 else window.addEventListener('resize',fitRows);
 function show({rows,total,me,leaderMs}){
  if(!rows.length)status('這組還未有紀錄','跑畢全程，留下第一個時間。');
  else{
   $('list').hidden=false;
   $('empty').hidden=true;
   const items=document.createDocumentFragment();
   for(const row of rows){
    const line=document.createElement('div');
    line.setAttribute('role','listitem');
    line.dataset.rank=String(row.rank);
    line.className='row cols'+(row.mine?' mine':'');
    const driver=document.createElement('div');
    driver.className='driver';
    const name=part('div',row.name);
    name.title=row.name;
    name.dir='auto';
    driver.append(name,part('small',[row.region,row.mine?'我':''].filter(Boolean).join(' · ')));
    const gap=part('span',delta(row.timeMs,leaderMs));gap.className='delta';
    const button=part('button','追影');
    button.type='button';
    button.setAttribute('aria-label','挑戰 '+row.name+' 的走線');
    button.onclick=()=>start(row.id);
    const none=part('span','—');none.className='none';
    line.append(part('b',pad(row.rank)),driver,part('time',time(row.timeMs)),gap,row.hasGhost?button:none);
    items.append(line);
   }
   $('list').replaceChildren(items);
   $('list').scrollTop=0;fitRows();
  }
  text($('count'),total+' 位車手');
  if(me){
   text($('position'),'#'+me.rank);
   text($('mytime'),time(me.timeMs));
   text($('gap'),delta(me.timeMs,leaderMs));
  }
 }
 // Use the road book numbers. The full and upper Tai Mo Shan have
 // separate records but share road 01 in the solo route picker.
 const roadNumber=i=>i===5?'01':pad(i>5?i:i+1);
 const photo=i=>'./assets/'+(i===5?'mo10upper':i===0?'mo10full':'course9'+i)+'n.webp';
 function update(){
  const track=courses[route], mountain=[0,2,3,5].includes(route);
  $('route').setAttribute('aria-label','選擇賽道，現時為'+track[0]);
  for(const [i,b] of Array.from($('choices').children).entries())b.setAttribute('aria-pressed',String(i===route));
  const scene=photo(route);
  if($('coursePhoto').getAttribute('src')!==scene)$('coursePhoto').src=scene;
  text($('title'),track[0]);
  text($('english'),roadNumber(route)+' / '+track[1]);
  text($('length'),track[2].toFixed(3)+' KM');
  text($('direction'),[track[reverse?4:3],track[reverse?3:4]].join(' → '));
  text($('out'),mountain?'下山':'去程');
  text($('back'),mountain?'上山':'回程');
  for(const [id,on] of [['out',!reverse],['back',reverse],['dry',!rain],['wet',rain]])$(id).setAttribute('aria-pressed',String(on));
  text($('group'),[track[0],$(reverse?'back':'out').textContent,rain?'雨天':'乾地'].join(' · '));
  const q=new URLSearchParams({v:"99.0",route,reverse:+reverse,rain:+rain});
  if($('filter').value)q.set('region',$('filter').value);
  history.replaceState(null,'','./world.html?'+q);
  if(!connected)return;
  clearTimeout(timer);const token=++request;
  const region=$('filter').value;
  if(region&&!/^[A-Z]{2}$/.test(region)){
   status('請輸入兩個英文字母','例如 HK、JP。留空顯示所有地區。');return;
  }
  status('正在讀取成績');
  api('board',{course:4*route+2*Number(reverse)+Number(rain),region}).then(data=>{if(token===request)show(data)})
    .catch(e=>{if(token!==request)return;if(e.status===401||e.status===403)unavailable(e);else status('暫時未能讀取計時榜',e.message)});
 }
 async function start(ghost){
  if(pending||!connected)return;
  const region=$('region').value.trim().toUpperCase();
  if(region&&!/^[A-Z]{2}$/.test(region)){
   note('地區可留空，或填兩個英文字母，例如 HK。',true);
   $('region').focus();return;
  }
  pending=true;text($('start').querySelector('span'),'準備賽道中…');
  document.querySelectorAll('button,select,input').forEach(b=>b.disabled=true);
  note('正在準備賽道…');
  try{
   const course=4*route+2*Number(reverse)+Number(rain);
   const {raceId,name}=await api('start',{region,course});
   if(!raceId)throw Error('未收到場次，請再出發。');
   NightGuest.enter({raceId,owner93,route,reverse,rain,name,group:$('group').textContent,filter:/^[A-Z]{2}$/.test($('filter').value)?$('filter').value:'',ghost:ghost||null});
  }catch(e){
   pending=false;text($('start').querySelector('span'),'出發計時');
   document.querySelectorAll('button,select,input').forEach(b=>b.disabled=false);
   if(e.status===401||e.status===403)return unavailable(e);
   note(e.status===429?'出發次數較多，請稍候再試。':e.message,true);
  }
 }
 // Keep the picker in the same landscape coordinate system as the race.
 courses.forEach(([label,,km,from,to],i)=>{
  const b=document.createElement('button');
  b.type='button';b.dataset.track=String(i);
  const image=document.createElement('img');image.alt='';image.loading='lazy';image.src=photo(i);
  b.setAttribute('aria-label',label+'，'+km.toFixed(3)+' 公里');
  b.append(image,part('b',roadNumber(i)),part('span',label),part('small',km.toFixed(2)+' KM'));
  if(i!==0&&i!==5)b.append(part('em',from+'　›　'+to));
  b.onclick=()=>{$('tracks').close();if(route!==i){route=i;update()}};
  $('choices').append(b);
 });
 $('route').onclick=()=>{
  $('tracks').showModal();
  $('choices').children[route].focus({preventScroll:true})
 };
 $('cancelTrack').onclick=()=>$('tracks').close();
 $('prev').onclick=()=>{route=(route+courses.length-1)%courses.length;update()};
 $('next').onclick=()=>{route=(route+1)%courses.length;update()};
 $('back').onclick=()=>{reverse=true;update()};
 $('out').onclick=()=>{reverse=false;update()};
 $('wet').onclick=()=>{rain=true;update()};
 $('dry').onclick=()=>{rain=false;update()};
 $('pilot').onsubmit=e=>{e.preventDefault();start()};
 $('pilot').oninput=()=>{touched=true;if(connected)note()};
 $('refresh').onclick=()=>connected?update():connect();
 $('filter').value=/^[A-Z]{2}$/.test(params.get('region'))?params.get('region'):'';
 $('filter').oninput=()=>{clearTimeout(timer);$('filter').value=$('filter').value.toUpperCase();timer=setTimeout(update,180)};
 for(const id of ['filter','name','region']){
  $(id).onkeydown=e=>{
   if(e.key!=='Enter'||e.isComposing)return;
   e.preventDefault();$(id).blur();if(id==='filter')update()
  }
 }
 $('region').oninput=()=>{$('region').value=$('region').value.toUpperCase()};
 function lock(on){
  connected=!on;
  $('start').disabled=on;
  $('wipe').hidden=on;$('unshare').hidden=on;
  $('start').querySelector('span').textContent=on?'暫未連線':'出發計時';
 }
 function unavailable(e){
  lock(true);++request;
  if(e.status===401){
   const reason=e.changed?'身分變更':owner93?'登入過期':'驗證失敗';
   const hint=e.changed?'請回主選單確認身分，再開啟計時榜。':owner93?'請回「主選單 → 帳戶登入」重新登入。':'請重新連線，或回主選單登入帳戶。';
   identity('expired',reason,hint);
   status(reason,hint);note(hint,true);
   if($('info').open)text($('infoNote'),'暫停操作，未能核實車手身分。')
  }else if(e.status===403){
   status('世界計時榜暫時無法使用','請稍後重新連線，或返回主選單玩單機模式。');
   $('wipe').hidden=false;
   note('請稍後再試。');
  }else{status('暫時未能連線',e.message);note('可按更新重試，或返回主選單玩單機模式。')}
 }
 async function connect(){
  const n=++epoch;++request;lock(true);text($('start').querySelector('span'),'連線中…');status('正在連接世界計時榜');
  try{
   device=await NightGuest.id();
   $('name').placeholder='出發時分配';
   const p=await api('profile');
   if(n!==epoch)return;
   $('name').value=p.name||'';if(!touched)$('region').value=p.region||''
   driver();lock(false);note();update()
  }catch(e){if(n===epoch)unavailable(e)}
 }
 let revoke=false;
 const cancelShare=()=>{revoke=false;text($('unshare'),'撤回所有公開走線')};
 $('unshare').onclick=async()=>{
   if(!revoke){erasing=false;text($('wipe'),eraseLabel);revoke=true;text($('unshare'),'確認撤回走線');text($('infoNote'),'其他車手將不能再下載這些走線。你的時間及排名會保留。');return}
   $('unshare').disabled=$('wipe').disabled=true;
   try{const r=await api('unshare',{confirm:true});text($('infoNote'),'已撤回 '+r.unshared+' 條走線。時間及排名已保留。');update()}
   catch(e){if(e.status===401)unavailable(e);else text($('infoNote'),e.message)}
   finally{cancelShare();$('unshare').disabled=$('wipe').disabled=false}
 };
 $('manage').onclick=()=>{cancelShare();erasing=false;text($('wipe'),eraseLabel);text($('infoNote'),'');$('info').showModal()};
 $('dismiss').onclick=()=>$('info').close();
 $('retry').onclick=()=>{$('info').close();connect()};
 $('wipe').onclick=async()=>{
  cancelShare();
  if(!erasing){erasing=true;text($('wipe'),'確定永久刪除？');text($('infoNote'),'所有組別成績將無法復原。帳戶及雲端存檔會保留。');return}
  $('unshare').disabled=$('wipe').disabled=true;
  try{await api('erase',{confirm:true});$('info').close();touched=false;$('name').value='';$('region').value='';note('已刪除全部成績、走線及公開資料。');update()}
  catch(e){if(e.status===401)unavailable(e);else text($('infoNote'),e.message)}
  finally{erasing=false;$('unshare').disabled=$('wipe').disabled=false;text($('wipe'),eraseLabel)}
 };
 document.querySelector('a.brand').addEventListener('click',e=>{
  if(NightGuest.host('home'))e.preventDefault()
 });
 NightGuest.clear();
 driver();update();connect();
 NightGuest.host('ready');
})();
