// Install support is deliberately limited to the static game. Saves and
// private invite payloads stay in the browser and are never sent by this code.
const pwaNavigator=typeof navigator==='undefined'?{}:navigator;
const pwa55=window.NightPWA55={
 version:'67.0',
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
    if(await caches.match('./index.html',{cacheName:'night-pass-'+version})){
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
 pwaNavigator.serviceWorker.addEventListener('controllerchange',refresh);
 addEventListener('offline',refresh);
 addEventListener('online',refresh);
 addEventListener('load',async()=>{
  try{
   const registration=await pwaNavigator.serviceWorker.register('./sw.js?v=67.0',{
    scope:'./',updateViaCache:'none'
   });
   pwa55.registration=registration;
   const watch=()=>{
    const worker=registration.installing;
    if(!worker)return;
    failed=false;
    worker.addEventListener('statechange',()=>{
     failed=worker.state==='redundant';
     refresh()
    });
   };
   registration.addEventListener('updatefound',watch);
   watch();refresh();
   // Pages can remain open for a whole race. Check for an update without
   // forcing a disruptive mid-race reload; the next navigation gets it.
   registration.update().catch(()=>{});
  }catch(error){
   failed=true;refresh();
   console.warn('離線安裝暫時不可用',error)
  }
 },{once:true})
})();
