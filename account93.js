// R93. Only the portable save crosses devices. The revision and content
// fingerprint belong to this installation, not to the exported game data.
window.NightAccount93=(()=>{
 'use strict';
 const anchorKey='night-pass.93.synced',sessionKey='night-pass.93.session';
 const api=()=>window.NightGuest,bridge=()=>window.NightSaveBridge93,ui=()=>window.NightDriver93;
 const user=()=>api().account();
 const fingerprint=text=>{
  const {slots,records}=JSON.parse(text);
  return JSON.stringify([slots,records])
 };
 async function hash(text){
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(fingerprint(text)));
  return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
 }
 function anchor(){
  try{return JSON.parse(localStorage.getItem(anchorKey))}catch{return null}
 }
 function stamp(date){
  if(!date)return '';
  const t=new Date(date),pad=n=>String(n).padStart(2,'0');
  return [t.getFullYear(),pad(t.getMonth()+1),pad(t.getDate())].join('/')+' '+pad(t.getHours())+':'+pad(t.getMinutes())
 }
 let checked=0,previous='';
 let attached=false,busy=false,expired=false,choice=null,dirty=false,waitHome=false;
 let message='',error=false,status='等待同步',defer=0,repeat=false,autoPrompt=false;
 function reset(){
  expired=dirty=waitHome=error=autoPrompt=false;
  choice=null;message='';status='等待同步'
 }
 function checkUser(id){if(!id||user()?.id!==id)throw Error('登入狀態已改變，請重試')}
 function remember(data,digest){
  checkUser(data.id);
  const {id,rev,stamp}=data;
  localStorage.setItem(anchorKey,JSON.stringify({id,rev,hash:digest,stamp}));
  choice=null;dirty=waitHome=autoPrompt=false;status='已同步'
 }
 function short(text){
  try{return bridge().summary(text)}catch{return '暫時未能讀取進度'}
 }
 function view(){
  const account=user(),saved=anchor();
  let local='';
  if(account)try{local=short(choice?.local||bridge().snapshot())}catch{local='等待本機存檔'}
  const active=account&&saved?.id===account.id?saved:null;
  const mode=!account?'auth':expired?'expired':choice?'conflict':'connected';
  const date=stamp(choice?.remote.stamp||active?.stamp);
  ui().render({account,mode,busy,message,error,status:busy?'處理中…':status,
   local,remote:choice?.remote.save?short(choice.remote.save):'',stamp:date,
   dirty:dirty||!!choice||!active,canLink:true},act)
 }
 function open(){
  if(!bridge()||ui().isOpen())return;
  if(user()&&!expired&&!choice&&!busy&&!error){run('sync');return}
  view()
 }
 function close(){return ui().back()}
 function warn(e){
  error=true;
  if(e?.status===401&&user()){
   expired=true;choice=null;status='需要重新登入'
  }else if(user())status='尚未完成同步';
  const known={pending:'本機存檔未寫入，請先儲存進度',stale:'本機進度已改變，請重新比較',busy:'請返回主選單後再同步'};
  message=known[e?.message]||e?.message||'請稍後再試'
 }
 function conflict(local,remote){
  const fresh=!choice||remote.rev!==choice.remote.rev||local!==choice.local;
  choice={local,remote};dirty=true;status='請選擇存檔';
  message=remote.stamp?'雲端更新於 '+stamp(remote.stamp):'此帳戶尚未有雲端存檔';
  if(fresh)autoPrompt=true
 }
 async function compare(id,force='',attempt=0){
  checkUser(id);
  const b=bridge(),saved=anchor(),base=saved?.id===id?saved:null;
  const local=b.snapshot(),digest=await hash(local);
  checkUser(id);
  const decision=choice;
  previous=local;checked=Date.now();
  if(force&&(!decision||decision.local!==local||decision.remote.id!==id))force='';
  // Always fetch a conflicting version afresh before applying either choice.
  const remote=await api().auth('state',base&&!decision?{since:base.rev}:{});
  checkUser(id);
  if(remote.id!==id||!Number.isSafeInteger(remote.rev))throw Error('請重新登入以確認帳戶');
  if(local!==b.snapshot()){
   dirty=true;repeat=true;status='本機進度已改變';return
  }
  if(force&&remote.rev!==decision.remote.rev)force='';
  if(remote.save){
   try{b.summary(remote.save)}catch{throw Error('雲端存檔驗證失敗，已保留本機存檔')}
   if(fingerprint(remote.save)===fingerprint(local)){remember(remote,digest);return}
  }
  const unchanged=base?.hash===digest;
  const remoteChanged=remote.rev>0&&remote.rev!==base?.rev;
  if(!force&&unchanged&&!remoteChanged&&remote.rev){remember(remote,digest);return}
  if(force==='remote'||!force&&remoteChanged&&(unchanged||!base&&b.pristine())){
   if(!remote.save)throw Error('雲端未有存檔，請選擇保留本機');
   if(!b.canSync()||document.hidden){
    waitHome=true;status='返回主選單後同步';return
   }
   b.restore(remote.save,local);
   remember(remote,await hash(b.snapshot()));
   location.reload();return
  }
  if(!force&&(remoteChanged||!remote.rev&&saved&&saved.id!==id&&!b.pristine())){
   conflict(local,remote);return
  }
  dirty=true;
  try{
   const updated=await api().auth('save',{rev:remote.rev,save:local});
   checkUser(id);
   if(updated.id!==id||updated.rev!==remote.rev+1)throw Error('雲端進度未能確認，請稍後再試');
   remember(updated,digest);
   if(b.snapshot()!==local){dirty=true;repeat=true;status='等待同步'}
  }catch(e){
   if(e.status!==409||attempt)throw e;
   return compare(id,'',attempt+1)
  }
 }
 async function link(){
  const result=await api().auth('link');
  return result.linked?'已合併訪客計時紀錄，同一賽道保留最快成績。':'本機沒有可合併的訪客成績。'
 }
 async function run(type,data={},manual=true){
  if(busy){if(!manual)repeat=true;return}
  if(!manual&&(!user()||expired||choice||ui().isOpen()||document.hidden||navigator.onLine===false))return;
  busy=true;error=false;message='';
  if(manual)view();
  try{
   if(navigator.onLine===false&&type!=='logout')throw Error('目前離線，請連線後再試。');
   if(type==='login'||type==='register'){
    const {name,password}=data;
    const current=await api().auth(type,{name,password});
    reset();bridge().setOpen(true);
    let note='';
    if(type==='register'&&data.link){
     try{note=await link()}catch{note='帳戶已建立。請稍後按「合併訪客紀錄」再試。'}
    }
    await compare(current.id);
    if(!choice)message=note
   }else if(type==='logout'){
    const result=await api().auth('logout');
    reset();bridge().setOpen(true);
    message=result.revoked?'已登出，本機進度已保留。':'已在本機登出，伺服器未確認撤銷登入。'
   }else if(type==='change'){
    await api().auth('change',{name:user().name,...data});
    message='密碼已更新，其他裝置須重新登入。'
   }else if(type==='link'){
    message=await link()
   }else{
    await compare(user()?.id,['local','remote'].includes(type)?type:'')
   }
  }catch(e){warn(e)}
  finally{
   busy=false;
   if(manual||ui().isOpen()||autoPrompt&&bridge().canSync()&&!document.hidden){
    autoPrompt=false;view()
   }
   if(repeat){repeat=false;schedule()}
  }
 }
 function act(type,data){
  if(type==='close'){ui().close();return}
  return run(type,data)
 }
 function schedule(delay=1800){
  clearTimeout(defer);
  if(!user()||expired||choice)return;
  defer=setTimeout(()=>run('sync',{},false),delay)
 }
 function attach(){
  if(attached||!bridge())return;
  attached=true;
  window.addEventListener('np-save93',()=>{dirty=true;schedule()});
  window.addEventListener('online',()=>schedule(300));
  window.addEventListener('pageshow',event=>{if(event.persisted)schedule(350)});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(350)});
  window.addEventListener('storage',event=>{
   if(event.key===sessionKey||event.key===null){
    if(ui().isOpen())ui().close();
    reset();bridge().setOpen(false);api().clear();schedule(500)
   }else if(event.key?.startsWith('np.'))schedule()
  });
  // No polling during a race, in a hidden tab, in the form or as a guest.
  setInterval(()=>{
   if(document.hidden||!user()||expired||busy||ui().isOpen()||!bridge().canSync())return;
   if(autoPrompt){autoPrompt=false;view();return}
   if(choice)return;
   try{
    const next=bridge().snapshot(),now=Date.now();
    if(waitHome||next!==previous||now-checked>=90000){
     checked=now;previous=next;schedule(100)
    }
   }catch{}
  },5000);
  schedule(250)
 }
 return Object.freeze({open,close,attach})
})();
