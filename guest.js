'use strict';
window.NightGuest=(()=>{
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
 let ready;
 async function id(){
  const key=await (ready??=device());
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('night-pass/922/'+key));
  const h=hex(new Uint8Array(digest).slice(0,16));
  return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-')
 }
 async function call(op,data={}){
  if(!['profile','board','start','finish','ghost','erase'].includes(op))throw Error('無效操作');
  const key=await (ready??=device());
  const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),op==='finish'?40000:12000);
  try{
   const res=await fetch(endpoint+op,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',
    signal:ctrl.signal,cache:'no-store',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify(data)});
   const result=await res.json();
   if(!res.ok)throw Object.assign(Error(result.error||'計時站暫時未能連線'),{status:res.status});
   return result
  }catch(e){if(e.status)throw e;throw Error('連線中斷，請稍後再試')}
  finally{clearTimeout(timeout)}
 }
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
 return Object.freeze({id,call,host,
  enter(q){sessionStorage.setItem(tab,JSON.stringify(q));host('loading');location.replace('./race.html?v=92.4')},
  ticket(){try{return JSON.parse(sessionStorage.getItem(tab)||'null')}catch{return null}},
  clear(){try{sessionStorage.removeItem(tab)}catch{}}
 })
})();
