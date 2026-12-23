// Install support is deliberately limited to the static game. Saves and
// private invite payloads stay in the browser and are never sent by this code.
const pwaNavigator=typeof navigator==='undefined'?{}:navigator;
const pwa55=window.NightPWA55={
 version:'99.1',
 supported:'serviceWorker' in pwaNavigator,
 registration:null
};
(()=>{
 // The app icon can be installed before the matching offline bundle finishes.
 // Require both the right controller and the index written after cache.addAll.
 let failed=false;
 pwa55.checkOffline=async()=>{
  const label=document.getElementById('mxOffline63');
  if(!label)return;
  const show=(status,text)=>{
   label.dataset.state=status;
   label.textContent=text
  };
  if(!pwa55.supported||!window.isSecureContext||!window.caches)
   return show('off','未能離線使用');
  const sw=pwaNavigator.serviceWorker;
  const version=pwa55.version;
  if(sw.controller?.scriptURL===new URL('./sw.js?v='+version,location.href).href){
   try{
    if(await caches.match('./index.html',{cacheName:'np92-static:'+new URL('./',location.href).href+':'+version})){
     const pending=await caches.match('./__missing-art-71',{cacheName:'np92-static:'+new URL('./',location.href).href+':'+version});
     if(pending?.json){
      const n=(await pending.json()).length;
      if(n)return show('partial','可離線 · 尚欠 '+n+' 張圖片')
     }
     return show('ready','離線包已備妥')
    }
   }catch{}
   return show('off','離線包未備妥')
  }
  if(failed||!pwaNavigator.onLine)return show('off','離線包未備妥');
  show('waiting','離線包準備中…')
 };
 if(!pwa55.supported)return;
 const local=/^(localhost|127(?:\.\d+){3}|\[::1\])$/.test(location.hostname);
 if(location.protocol!=='https:'&&!local)return;
 const refresh=()=>pwa55.checkOffline();
 const sw=pwaNavigator.serviceWorker;
 let retry,attempt=0;
 function repair(){
  refresh();
  if(!pwaNavigator.onLine)return;
  if(sw.controller?.scriptURL===new URL('./sw.js?v='+pwa55.version,location.href).href){
   sw.controller.postMessage({type:'np-repair71'})
  }else if(failed&&!pwa55.registration?.installing)install()
 }
 function again(){
  if(!pwaNavigator.onLine||attempt>=3)return;
  clearTimeout(retry);
  retry=setTimeout(repair,[12000,45000,120000][attempt++])
 }
 sw.addEventListener('controllerchange',repair);
 sw.addEventListener('message',e=>{
  if(e.data?.type!=='np-art71')return;
  refresh();
  if(e.data.left)again()
 });
 addEventListener('offline',refresh);
 addEventListener('online',()=>{clearTimeout(retry);attempt=0;repair()});
 const seen=new WeakSet();
 async function install(){
  try{
   const registration=await pwaNavigator.serviceWorker.register('./sw.js?v=99.1',{
    scope:'./',updateViaCache:'none'
   });
   pwa55.registration=registration;
   const watch=()=>{
    const worker=registration.installing;
    if(!worker||seen.has(worker))return;
    seen.add(worker);
    failed=false;
    worker.addEventListener('statechange',()=>{
     failed=worker.state==='redundant';
     if(failed)again();
     refresh()
    });
   };
   if(!seen.has(registration))registration.addEventListener('updatefound',watch);
   seen.add(registration);
   watch();refresh();
   if(!registration.installing&&sw.controller)repair();
   // Pages can remain open for a whole race. Check for an update without
   // forcing a disruptive mid-race reload; the next navigation gets it.
   registration.update().catch(()=>{});
  }catch(error){
   failed=true;refresh();again();
   console.warn('離線安裝暫時不可用',error)
  }
 }
 // The installer must not compete with a browser recovering a failed download.
 const afterGame=()=>{
  if(document.readyState==='complete')install();
  else addEventListener('load',install,{once:true})
 };
 if(window.npGameReady925)afterGame();
 else addEventListener('np-ready925',afterGame,{once:true})
})();
