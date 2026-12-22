'use strict';
window.NightGuest=window.NightGuest||(()=>{
 const endpoint='https://ioorldngfyihbylocaok.supabase.co/functions/v1/np99-guest/';
 const hex=a=>Array.from(a,x=>x.toString(16).padStart(2,'0')).join('');
 const device=()=>new Promise((resolve,reject)=>{
  const req=indexedDB.open('night-pass-rc-99',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('local');
  req.onerror=req.onblocked=()=>reject(Error('請允許儲存訪客身分'));
  req.onsuccess=()=>{
   const db=req.result;
   const tx=db.transaction('local','readwrite'),store=tx.objectStore('local'),get=store.get('driver');
   let key;
   get.onsuccess=()=>{
    key=get.result;
    if(!key&&!bound){key=hex(crypto.getRandomValues(new Uint8Array(32)));store.put(key,'driver')}
   };
   tx.oncomplete=()=>{db.close();resolve(key)};
   tx.onabort=()=>{db.close();reject(Error('請允許儲存訪客身分'))}
  }
 });
 const accountEndpoint=endpoint.replace('np99-guest/','np99-account/');
 const sessionKey='night-pass.99.session';
 // Read the current proof from IndexedDB every time. Never reuse a proof
 // after another tab has removed it or let a stale tab act for a new driver.
 const resetKey='night-pass.99.guest-reset';
 let bound=null,changed=false;
 const changedDriver=()=>Object.assign(Error('訪客身分已變更，請重新載入遊戲。'),{status:401,changed:true});
 window.addEventListener?.('storage',e=>{
  if(e.key===resetKey||e.key===null){changed=true;clear()}
  if(e.key===sessionKey)clear()
 });
 async function withDevice(run,exclusive=false){
  const task=async()=>{
   if(changed)throw changedDriver();
   const proof=await device();
   if(changed||!proof||(bound&&bound!==proof)){clear();throw changedDriver()}
   bound=proof;
   return run(proof)
  };
  // Serialize deletion and migration across tabs on supporting platforms.
  const locks=globalThis.navigator?.locks;
  return locks?.request?locks.request('night-pass-99-visitor',{mode:exclusive?'exclusive':'shared'},task):task()
 }
 function session(){
  try{
   const value=JSON.parse(window.rc99local.getItem(sessionKey));
   if(value&&/^[a-z0-9_]{3,24}$/.test(value.name)&&/^[a-f0-9-]{36}$/.test(value.id)&&/^[a-f0-9]{64}$/.test(value.token))return value
  }catch{}
  return null
 }
 function account(){
  const s=session();
  return s?{id:s.id,name:s.name}:null
 }
 async function id(){
  const user=account();if(user)return user.id;
  const key=await withDevice(key=>key);
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('night-pass/922/'+key));
  const h=hex(new Uint8Array(digest).slice(0,16));
  return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-')
 }
 async function call(op,data={}){
  if(!['profile','board','start','finish','ghost','erase','unshare'].includes(op))throw Error('無效操作');
  const user=session();
  const submit=async key=>{
   if(session()?.token!==user?.token)throw changedDriver();
   const result=await request(user?accountEndpoint:endpoint,op,data,key);
   if(session()?.token!==user?.token||(!user&&changed))throw changedDriver();
   return result
  };
  return user?submit(user.token):withDevice(submit,op==='erase'||op==='unshare')
 }
 async function request(base,op,data,key){
  const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),['finish','save','state'].includes(op)?40000:18000);
  try{
   const res=await fetch(base+op,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',
    signal:ctrl.signal,cache:'no-store',headers:{'Content-Type':'application/json',...(key?{Authorization:'Bearer '+key}:{})},body:JSON.stringify(data)});
   if(res.status===401&&base===accountEndpoint&&key&&session()?.token===key){
    // A late rejection from an older session must not log out a new login.
    window.rc99local.removeItem(sessionKey);clear()
   }
   const result=await res.json();
   if(!res.ok)throw Object.assign(Error(result.error||'服務暫時未能連線'),{status:res.status});
   return result
  }catch(e){if(e.status)throw e;throw Error('連線中斷，請稍後再試')}
  finally{clearTimeout(timeout)}
 }
 async function auth(op,data={}){
  const before=session(),opening=op==='register'||op==='login';
  if(!opening&&!['change','state','save','link','logout','recovery','delete'].includes(op))throw Error('無效操作');
  if(!opening&&!before)throw Object.assign(Error('請重新登入'),{status:401});
  const unchanged=()=>before?.token===session()?.token;
  if(op==='link')return withDevice(async guestKey=>{
   if(!unchanged())throw changedDriver();
   const linked=await request(accountEndpoint,op,{guestKey},before.token);
   if(!unchanged())throw changedDriver();
   return linked
  },true);
  if(op==='logout'){
   let revoked=true;
   try{await request(accountEndpoint,'logout',{},before.token)}catch(e){revoked=e.status===401}
   if(unchanged()){window.rc99local.removeItem(sessionKey);clear()}
   return {revoked}
  }
  const result=await request(accountEndpoint,op,data,opening?null:before.token);
  if(!unchanged())throw Error('帳戶已變更，請重試');
  if(op==='delete'&&result.deleted===true){
   window.rc99local.removeItem(sessionKey);window.rc99local.removeItem('night-pass.99.synced');window.rc99local.setItem('np99.detached','1');clear()
  }
  if(opening){
   try{
    window.rc99local.setItem(sessionKey,JSON.stringify({id:result.id,name:result.name,token:result.token}));
    if(session()?.token!==result.token)throw Error();
   }catch{throw Error('無法儲存登入狀態，請允許本機儲存後再登入')}
   clear();return {...account(),...(result.recoveryCode?{recoveryCode:result.recoveryCode}:{})}
  }
  return result
 }
 function clear(){try{window.rc99session.removeItem(tab)}catch{}}
 const tab='trial99';
 // The parent owns fullscreen. Only signal the same-origin game hosting this view.
 function host(event){
  try{
   if(window.parent!==window&&window.frameElement?.id==='worldFrame924'&&parent.location.origin===location.origin){
    parent.postMessage('np924:'+event,location.origin);return true
   }
  }catch{}
  return false
 }
 // The browser-only deletion page never installs a login session.
 async function removeRemote(name,password){
  const login=await request(accountEndpoint,'login',{name,password},null);
  if(!login.token)throw Error('請重新核對登入資料');
  try{
   const result=await request(accountEndpoint,'delete',{password,confirm:true},login.token);
   if(!result.deleted)throw Error('未收到刪除確認');
   if(session()?.id===login.id){
    window.rc99local.removeItem(sessionKey);window.rc99local.removeItem('night-pass.99.synced');window.rc99local.setItem('np99.detached','1');clear()
   }
   return result
  }catch(e){await request(accountEndpoint,'logout',{},login.token).catch(()=>{});throw e}
 }
 async function resetPassword(name,recoveryCode,password){
  const result=await request(accountEndpoint,'reset',{name,recoveryCode,password},null);
  if(result.ok&&session()?.name===name.toLowerCase()){window.rc99local.removeItem(sessionKey);clear()}
  return result
 }
 async function forgetGuest(){
  if(session())throw Error('請先登出帳戶。');
  return withDevice(eraseGuest,true)
 }
 async function eraseGuest(proof){
  if(session())throw Error('登入狀態已變更');
  const r=await request(endpoint,'erase',{confirm:true},proof);
  if(!r.erased)throw Error('未收到刪除確認');
  clear();
  await new Promise((resolve,reject)=>{
   const req=indexedDB.open('night-pass-rc-99',1);
   req.onerror=req.onblocked=()=>reject(Error('已清除雲端紀錄，請關閉其他分頁再試。'));
   req.onsuccess=()=>{const db=req.result,tx=db.transaction('local','readwrite'),store=tx.objectStore('local'),get=store.get('driver');
    get.onsuccess=()=>{if(get.result===proof)store.delete('driver')};
    tx.oncomplete=()=>{db.close();resolve()};tx.onabort=()=>{db.close();reject(Error('請關閉其他分頁再試'))}}
  });
  bound=null;
  try{window.rc99local.setItem(resetKey,hex(crypto.getRandomValues(new Uint8Array(12))))}catch{}
  return r
 }
 return Object.freeze({id,call,host,account,auth,clear,removeRemote,resetPassword,forgetGuest,
  enter(q){window.rc99session.setItem(tab,JSON.stringify(q));host('loading');location.replace('./race.html?v=99.0')},
  ticket(){try{return JSON.parse(window.rc99session.getItem(tab)||'null')}catch{return null}}
 })
})();
