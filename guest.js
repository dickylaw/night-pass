'use strict';
window.NightGuest=window.NightGuest||(()=>{
 const endpoint='https://ioorldngfyihbylocaok.supabase.co/functions/v1/np92-guest/';
 const hex=a=>Array.from(a,x=>x.toString(16).padStart(2,'0')).join('');
 const device=()=>new Promise((resolve,reject)=>{
  const req=indexedDB.open('night-pass-trials-922',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('local');
  req.onerror=req.onblocked=()=>reject(Error('請允許儲存訪客身分'));
  req.onsuccess=()=>{
   const db=req.result;
   const tx=db.transaction('local','readwrite'),store=tx.objectStore('local'),get=store.get('driver');
   let key;
   get.onsuccess=()=>{
    key=get.result;
    if(!key){key=hex(crypto.getRandomValues(new Uint8Array(32)));store.put(key,'driver')}
   };
   tx.oncomplete=()=>{db.close();resolve(key)};
   tx.onabort=()=>{db.close();reject(Error('請允許儲存訪客身分'))}
  }
 });
 const accountEndpoint=endpoint.replace('np92-guest/','np93-account/');
 const sessionKey='night-pass.93.session';
 let ready;
 function session(){
  try{
   const value=JSON.parse(localStorage.getItem(sessionKey));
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
  const key=await (ready??=device());
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('night-pass/922/'+key));
  const h=hex(new Uint8Array(digest).slice(0,16));
  return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-')
 }
 async function call(op,data={}){
  if(!['profile','board','start','finish','ghost','erase'].includes(op))throw Error('無效操作');
  const user=session();
  const key=user?.token||await (ready??=device());
  if(session()?.token!==user?.token)throw Error('帳戶已變更，請重新進入世界計時');
  return request(user?accountEndpoint:endpoint,op,data,key)
 }
 async function request(base,op,data,key){
  const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),['finish','save','state'].includes(op)?40000:18000);
  try{
   const res=await fetch(base+op,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',
    signal:ctrl.signal,cache:'no-store',headers:{'Content-Type':'application/json',...(key?{Authorization:'Bearer '+key}:{})},body:JSON.stringify(data)});
   const result=await res.json();
   if(!res.ok)throw Object.assign(Error(result.error||'服務暫時未能連線'),{status:res.status});
   return result
  }catch(e){if(e.status)throw e;throw Error('連線中斷，請稍後再試')}
  finally{clearTimeout(timeout)}
 }
 async function auth(op,data={}){
  const before=session(),opening=op==='register'||op==='login';
  if(!opening&&!['change','state','save','link','logout'].includes(op))throw Error('無效操作');
  if(!opening&&!before)throw Object.assign(Error('請重新登入'),{status:401});
  const payload=op==='link'?{guestKey:await (ready??=device())}:data;
  const unchanged=()=>before?.token===session()?.token;
  if(!unchanged())throw Error('帳戶已變更，請重試');
  if(op==='logout'){
   let revoked=true;
   try{await request(accountEndpoint,'logout',{},before.token)}catch(e){revoked=e.status===401}
   if(unchanged()){localStorage.removeItem(sessionKey);clear()}
   return {revoked}
  }
  const result=await request(accountEndpoint,op,payload,opening?null:before.token);
  if(!unchanged())throw Error('帳戶已變更，請重試');
  if(opening){
   try{
    localStorage.setItem(sessionKey,JSON.stringify({id:result.id,name:result.name,token:result.token}));
    if(session()?.token!==result.token)throw Error();
   }catch{throw Error('無法儲存登入狀態，請允許本機儲存後再登入')}
   clear();return account()
  }
  return result
 }
 function clear(){try{sessionStorage.removeItem(tab)}catch{}}
 const tab='trial922';
 // The parent owns fullscreen. Only signal the same-origin game hosting this view.
 function host(event){
  try{
   if(window.parent!==window&&window.frameElement?.id==='worldFrame924'&&parent.location.origin===location.origin){
    parent.postMessage('np924:'+event,location.origin);return true
   }
  }catch{}
  return false
 }
 return Object.freeze({id,call,host,account,auth,clear,
  enter(q){sessionStorage.setItem(tab,JSON.stringify(q));host('loading');location.replace('./race.html?v=93.0')},
  ticket(){try{return JSON.parse(sessionStorage.getItem(tab)||'null')}catch{return null}}
 })
})();
