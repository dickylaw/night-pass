// Install support is deliberately limited to the static game. Saves and
// private invite payloads stay in the browser and are never sent by this code.
const pwaNavigator=typeof navigator==='undefined'?{}:navigator;
const pwa55=window.NightPWA55={
 version:'56.0',
 supported:'serviceWorker' in pwaNavigator,
 registration:null
};
(()=>{
 if(!pwa55.supported)return;
 const local=/^(localhost|127(?:\.\d+){3}|\[::1\])$/.test(location.hostname);
 if(location.protocol!=='https:'&&!local)return;
 addEventListener('load',async()=>{
  try{
   const registration=await pwaNavigator.serviceWorker.register('./sw.js?v=56.0',{
    scope:'./',updateViaCache:'none'
   });
   pwa55.registration=registration;
   // Pages can remain open for a whole race. Check for an update without
   // forcing a disruptive mid-race reload; the next navigation gets it.
   registration.update().catch(()=>{});
  }catch(error){
   console.warn('離線安裝暫時不可用',error)
  }
 },{once:true})
})();
