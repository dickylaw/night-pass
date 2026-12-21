// Embedded in index.html and race.html by tools/pack925.cjs. The loader itself
// needs no network request, even when other resources are missing.
(()=>{
 'use strict';
 const byId=id=>document.getElementById(id);
 const card=byId('boot47'),retry=byId('bootRetry47'),here=location.href;
 const line=card.querySelector('[role=status]'),hint=card.querySelector('[data-hint]');
 const pause=ms=>new Promise(ok=>setTimeout(ok,ms));
 const codeName={C1:'介面樣式',C2:'計時畫面',J1:'遊戲選單',J2:'車手資料',J3:'計時模式',G1:'遊戲主程式'};
 const status=text=>{line.textContent=text};
 let failed=false;
 retry.dataset.bound='1';
 retry.addEventListener('click',event=>{
  event.preventDefault();
  if(location.href!==here){
   try{history.replaceState(history.state,'',here)}
   catch{location.replace(here);return}
  }
  location.reload()
 });
 // A resource may finish downloading after DOMContentLoaded on WebKit.
 // Wait for its own load event AND a property from the last rule. Reading
 // link.sheet.cssRules at DOMContentLoaded can reject an entirely healthy page.
 function style(url,marker){
  return new Promise((resolve,reject)=>{
   const link=document.createElement('link');
   link.rel='stylesheet';link.href=url;link.dataset.core='';
   let finished=false,checks=0;
   const done=ok=>{
    if(finished)return;
    finished=true;clearTimeout(timer);link.onerror=link.onload=null;
    if(ok)resolve();
    else{link.remove();reject(new Error('stylesheet'))}
   };
   const verify=()=>{
    if(finished)return;
    if(getComputedStyle(card).getPropertyValue(marker).trim()==='ready')done(true);
    else if(++checks<30)setTimeout(verify,50);
    else done(false)
   };
   const timer=setTimeout(()=>done(false),30000);
   link.onerror=()=>done(false);link.onload=verify;
   document.head.append(link)
  })
 }
 function modulesReady(){
  if(typeof NightRoadTest63==='undefined')return false;
  return !!window.NightGuest?.account&&!!window.NightAccount93?.attach&&!!window.NightDriver93?.render&&
   typeof NightDisplay924!=='undefined'&&typeof NightSongs75!=='undefined'&&
   typeof NightScore75!=='undefined'&&!!NightScore75&&typeof Night80!=='undefined'&&typeof Scenes80!=='undefined'&&
   typeof Acting82!=='undefined'&&typeof NightDates84!=='undefined'&&typeof NightCinema85!=='undefined'&&
   typeof NightEnding89!=='undefined'&&typeof NightJournal90!=='undefined'&&
   typeof NightMail67!=='undefined'&&typeof MailView67!=='undefined'&&typeof NightBonds!=='undefined'&&typeof BondRoom45!=='undefined'&&
   typeof NightSide604!=='undefined'&&typeof NightWardrobe607!=='undefined'&&typeof NightRadio606!=='undefined'&&
   typeof NightGarage603!=='undefined'&&typeof NightSave47!=='undefined'&&typeof NightTandem57!=='undefined'&&
   typeof NightFinish62!=='undefined'&&typeof NightStart47!=='undefined'
 }
 function script(url,ready,started){
  return new Promise((resolve,reject)=>{
   const tag=document.createElement('script');tag.src=url;
   let crashed=false;
   const onError=event=>{if(event.filename===tag.src)crashed=true};
   window.addEventListener('error',onError);
   tag.onload=tag.onerror=event=>{
    tag.onload=tag.onerror=null;
    window.removeEventListener('error',onError);
    if(event.type==='load'&&!crashed&&ready()){resolve();return}
    // Never evaluate partially executed code again in the same document.
    const problem=new Error('script');
    problem.executed=started()||crashed;
    tag.remove();reject(problem)
   };
   document.head.append(tag)
  })
 }
 async function load(id,code,attempt){
  const path=byId(id).href;
  for(let n=0;n<3;n++){
   if(failed)return;
   try{
    const url=new URL(path);
    if(n)url.searchParams.set('retry925',n);
    await attempt(url.href);return
   }catch(err){
    if(failed)return;
    if(err.executed||n===2)throw {code,executed:err.executed};
    const offline=navigator.onLine===false;
    status(offline?'等候網絡連線…':'正在重試載入'+codeName[code]+'…');
    if(offline)await new Promise(ok=>window.addEventListener('online',ok,{once:true}));
    else await pause(n?1100:350)
   }
  }
 }
 async function launch(){
  const race=!!byId('trial925');
  async function styles(){
   if(race)await load('panel925','C2',url=>style(url,'--np-trial925'));
   await load('skin925','C1',url=>style(url,'--np-kit925'))
  }
  async function scripts(){
   await load('modules925','J1',url=>script(url,modulesReady,()=>!!window.npKitStarted925));
   if(race){
    await load('guest925','J2',url=>script(url,()=>!!window.NightGuest,()=>!!window.NightGuest));
    await load('trial925','J3',url=>script(url,()=>!!window.Trial92,()=>!!window.Trial92))
   }
  }
  // The main bundle may be prefetched but must not consume an invite, read
  // saves or start a trial until all dependencies have been verified.
  await Promise.all([styles(),scripts()]);
  status('正在啟動遊戲…');
  await load('bundle47','G1',url=>script(url,()=>typeof window.nightPassBack==='function'&&window.npGameReady925,()=>!!window.npGameStarted925));
  card.remove();
  if(race)window.NightGuest.host('ready');
  window.dispatchEvent(new Event('np-ready925'))
 }
 launch().catch(problem=>{
  failed=true;
  const code=problem.code||'B1';
  card.dataset.error=code;
  if(byId('trial925')&&window.parent!==window)parent.postMessage('np924:failed',location.origin);
  status((codeName[code]||'遊戲')+(problem.executed?'啟動失敗':'未能載入')+'（'+code+'）');
  hint.textContent=problem.executed?'請重新載入。如仍有問題，請保留此畫面。':'請檢查網絡連線，再按「重新載入」。'
 })
})();
