'use strict';
window.Trial92=(()=>{
 if(!window.NightGuest)return null;
 const ticket=NightGuest.ticket(),id=ticket?.raceId,shadow=ticket?.ghost;
 // Older tickets are guest-only. Never submit a previous driver's run
 // under a different account, even after a sign-out in another tab.
 const owner93=ticket?.owner93??null;
 const sameDriver=()=>!!NightGuest.account&&(NightGuest.account()?.id??null)===owner93;
 const changed='車手身分已變更。請回主選單確認參賽身分。';
 const expired=owner93?'登入已過期。請回「主選單 → 帳戶登入」重新登入。':'未能核實訪客身分，請重新連線。';
 function remindGuest(note){
  const key='night-pass.guest-binding-hint.93';
  try{if(window.rc99local.getItem(key))return;window.rc99local.setItem(key,'1')}catch{}
  const tip=document.createElement('span');tip.className='bind93';
  tip.textContent='到「主選單 → 帳戶登入」合併訪客紀錄，即可跨裝置共用排名。';
  note.append(tip)
 }
 let rules=null,owned=null,history=[],ticks=0,target=null,started=false;
 const limit=108000;
 const fmt=ms=>[String(Math.floor(ms/60000)).padStart(2,'0'),String(Math.floor(ms/1000)%60).padStart(2,'0')].join(':')+'.'+String(ms%1000).padStart(3,'0');
 function back(){
  const q=rules?'?v=99.0&route='+rules.route+'&reverse='+(+rules.reverse)+'&rain='+(+rules.rain)+(rules.filter?'&region='+encodeURIComponent(rules.filter):''):'?v=99.0';
  NightGuest.clear();
  if(navigator.onLine===false&&NightGuest.host('home'))return;
  NightGuest.host('loading');
  location.replace(navigator.onLine===false?'./index.html':'./world.html'+q)
 }
 function panel(tag,heading,message){
  document.getElementById('trial92')?.remove();
  const box=document.createElement('aside');box.id='trial92';box.setAttribute('aria-label','計時挑戰');
  const make=(node,text,parent)=>{const el=document.createElement(node);el.textContent=text;parent.append(el);return el};
  const block=make('section','',box);
  const result=tag==='FINISH';
  box.dataset.stage=result?'finish':'grid';
  const caption=make('div',result?'完賽成績':'世界計時榜',block);
  caption.className='npTitle';make('small',tag,caption).className='en';
  const h=make('h2',heading,block);
  const note=make('p',message,block);note.setAttribute('aria-live','polite');
  const actions=make('footer','',block);
  function add(label,cb,accent=false){
   const button=make('button',label,actions);
   button.className=accent?'npGo go92':button.previousElementSibling?'manual92':'npBack';
   button.onclick=cb;return button
  }
  const leave=add(navigator.onLine===false?'返回主選單':'返回榜單',()=>{
   const send=document.getElementById('submit92');
   if(send&&document.getElementById('share92')){
    if(send.disabled)return;
    if(!leave.dataset.confirm){
     leave.dataset.confirm='yes';leave.textContent='確定放棄成績？';
     setTimeout(()=>{delete leave.dataset.confirm;leave.textContent='返回榜單'},5500);return
    }
   }
   back()
  });
  for(const ev of ['keydown','keyup','pointerdown','pointerup','click'])box.addEventListener(ev,e=>e.stopPropagation());
  document.body.append(box);return {box,h,note,add}
 }
 // Convert irregular last sample to the evenly spaced track expected by the original ghost renderer.
 function shadowOf(record){
  const a=record.ghost,last=a[a.length-1][0],count=Math.ceil(last/100),rows=[];
  for(let i=0,j=1;i<=count;i++){
   const cur=i*last/count;
   while(j<a.length-1&&cur>a[j][0])j++;
   const l=a[j-1],r=a[j],q=(cur-l[0])/(r[0]-l[0]);
   rows.push([l[1]+(r[1]-l[1])*q,l[2]+(r[2]-l[2])*q]);
  }
  return {ms:last,car:0,len:a[a.length-1][1],frames:rows}
 }
 async function load(start){
  panel('WORLD RANKING','檢錄中','正在核對組別及起跑設定');
  try{
   if(!id)throw Error('請先在世界計時榜選擇賽道，再按「出發計時」。');
   if(!sameDriver())throw Error(changed);
   rules=ticket;
   let opponent='';
   if(shadow){
    const rival=await NightGuest.call('ghost',{id:shadow});
    if(rival.course!==4*rules.route+2*Number(rules.reverse)+Number(rules.rain))throw Error('追影組別不同。請重新選擇對手。');
    target=shadowOf(rival);opponent='　追影　'+rival.name+'  '+fmt(target.ms)
   }
   const dialog=panel('WORLD RANKING',rules.group||'準備起跑',rules.name+'　／　T24 原裝　·　轉向輔助開啟'+opponent+'\n用方向鍵或畫面按鍵操控。衝線後可選擇上榜及分享走線。');
   const race=auto=>{
    if(!sameDriver()){dialog.note.textContent=changed;return}
    started=true;dialog.box.remove();start(rules,auto)
   };
   dialog.add('手動油門起跑',()=>race(false));
   dialog.add('自動油門起跑',()=>race(true),true).id='raceGo92';
  }catch(e){panel('WORLD RANKING','無法開賽',e.status===401?expired:e.message)}
 }
 function begin(run,options,mode){
  owned=null;history=[];ticks=0;
  if(!started||mode!=='clock'||options.car!==0||options.tune!==0||run.p.w14.sim||run.bot||!options.assist||run.p.s!==0||!['route','rain','reverse'].every(k=>rules[k]===options[k]))return;
  owned=run
 }
 function tick(run,cmd){
  if(!owned||run!==owned)return;
  if(++ticks>limit)return;
  const scale=1e8,s=Math.round(cmd.steer*scale),t=Math.round(cmd.throttle*scale),b=Math.round(cmd.brake*scale),h=+!!cmd.hand;
  const last=history[history.length-1];
  if(last&&last[1]===s&&last[2]===t&&last[3]===b&&last[4]===h)last[0]++;
  else history.push([1,s,t,b,h])
 }
 function end(run){
  const local=Math.round(run.time*1000);
  const d=panel('FINISH',fmt(local),ticks>limit?'超過 15 分鐘，這次成績僅供參考。':'碰撞 '+run.p.hit+' 次　·　尚未提交\n提交後將重演操作，並更新所有組別的公開暱稱和地區。');
  if(ticks>limit)return;
  const label=document.createElement('label'),share=document.createElement('input');
  share.type='checkbox';share.id='share92';label.append(share,'刷新個人最佳時，分享走線供其他車手追影');
  d.note.after(label);
  const send=d.add('核實並上榜',async()=>{
   if(navigator.onLine===false){d.note.textContent='目前已離線。恢復連線後，可在此頁再次提交。';return}
   if(!sameDriver()){d.note.textContent='尚未提交。'+changed;return}
   send.disabled=true;d.note.textContent='正在重演本次駕駛…';
   try{
    share.disabled=true;
    const r=await NightGuest.call('finish',{raceId:id,frames:history,shareGhost:share.checked});
    label.remove();
    NightGuest.clear();
    d.h.textContent=fmt(r.timeMs);
    d.note.textContent=(r.improved?'已刷新紀錄':'已核實，保留較快紀錄')+'\n個人最佳 '+fmt(r.bestMs)+(Math.abs(local-r.timeMs)>1?'　車上計時 '+fmt(local):'');
    if(!owner93)remindGuest(d.note);
    send.textContent='查看排名';send.onclick=back;send.disabled=false;send.parentNode.firstElementChild.remove()
   }catch(err){
    if(err.status===401){
     d.note.textContent='尚未提交。'+expired;
     send.disabled=false;share.disabled=false;return
    }
    d.note.textContent=err.message+'。請返回榜單核對紀錄。';send.remove();label.remove()
   }
   history=[]
  },true);send.id='submit92'
 }
 return {load,begin,tick,end,back,active:()=>started,owned:r=>!!owned&&owned===r,ghost:()=>target}
})();
