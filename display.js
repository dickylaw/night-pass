'use strict';
// Fullscreen belongs to the document that received the tap. Keep it alive
// while the guest board and timed race replace each other inside one frame.
const NightDisplay924=(()=>{
 const active=()=>!!(document.fullscreenElement||document.webkitFullscreenElement||
  document.webkitCurrentFullScreenElement||document.webkitIsFullScreen);
 const matches=mode=>!!window.matchMedia?.('(display-mode: '+mode+')').matches;
 const standalone=()=>navigator.standalone||matches('standalone')||matches('fullscreen');
 const apple=()=>/iPhone|iPod|iPad/.test(navigator.userAgent)||
  (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 let pending=false,closeWorld=null;
 function toggle(notice){
  if(pending||closeWorld)return;
  const root=document.documentElement,exit=active();
  if(!exit&&standalone()){
   notice('全螢幕模式','已從主畫面開啟，遊戲正在獨立視窗中運行。');return
  }
  const api=exit?document.exitFullscreen||document.webkitExitFullscreen||document.webkitCancelFullScreen:
   (document.fullscreenEnabled!==false&&root.requestFullscreen)||
   (document.webkitFullscreenEnabled!==false&&(root.webkitRequestFullscreen||root.webkitRequestFullScreen));
  function help(){
   if(closeWorld)return;
   if(exit)notice('全螢幕模式','請使用瀏覽器的返回鍵或退出全螢幕手勢。');
   else if(apple())notice('全螢幕遊玩','在 Safari 點「分享」→「加至主畫面」。<br>如有「開啟為網頁 App」，請開啟，再點「加入」。<br>建議先匯出存檔，再從主畫面啟動遊戲。');
   else notice('全螢幕遊玩','瀏覽器未能切換全螢幕。請用瀏覽器直接開啟遊戲，或將遊戲加至主畫面。')
  }
  if(typeof api!=='function'){help();return}
  // Some WebKit versions return void. Handle asynchronous errors as well
  // as blocked requests, without postponing the user's original gesture.
  pending=true;
  const events=['fullscreenchange','webkitfullscreenchange','fullscreenerror','webkitfullscreenerror'];
  let done=false;
  function settle(){
   if(done)return;
   done=true;pending=false;clearTimeout(timer);
   for(const name of events)document.removeEventListener(name,settle);
   if(active()===exit)help()
  }
  const timer=setTimeout(settle,2500);
  for(const name of events)document.addEventListener(name,settle);
  try{api.call(exit?document:root)?.then?.(settle,settle)}catch{settle()}
 }
 function open(url,change,notice){
  if(closeWorld)return true;
  if(!active()&&!standalone())return false;
  const game=document.getElementById('game'),host=document.createElement('section');
  const frame=document.createElement('iframe'),cancel=document.createElement('button');
  host.id='worldHost924';frame.id='worldFrame924';frame.title='世界計時榜';
  frame.referrerPolicy='no-referrer';
  cancel.type='button';cancel.textContent='載入中　·　返回主選單';
  let loading,closing=false,failed=false,pushed=false;
  function mark(){
   try{history.pushState({...history.state,npWorld924:true},'');pushed=true}catch{pushed=false}
  }
  function cleanup(){
   clearTimeout(loading);
   window.removeEventListener('popstate',pop);
   window.removeEventListener('message',message);
   frame.removeEventListener('load',ready);
   // An aborted race navigation may have no child document left to
   // clear the pending ticket. This is session-only, never the driver ID.
   try{sessionStorage.removeItem('trial922')}catch{}
   host.remove();game.inert=false;closeWorld=null;
   change(false);
   document.querySelector('[data-a="world92"]')?.focus({preventScroll:true});
   if(failed)notice('世界計時榜','未能載入世界計時榜，請檢查網絡後再試。')
  }
  function leave(error=false){
   if(closing)return;
   closing=true;failed=error;
   if(pushed&&history.state?.npWorld924)history.back();
   else cleanup()
  }
  // A Back gesture during a run should pause it. At the finish use the
  // existing confirmation instead of losing an unsubmitted time.
  function pop(){
   if(!closing&&!host.hasAttribute('aria-busy')){
    const doc=frame.contentDocument,dialog=doc?.querySelector('dialog[open]');
    if(dialog){mark();dialog.close();return}
    if(doc?.getElementById('trial92')){
     mark();doc.querySelector('#trial92 footer button')?.click();return
    }
    if(doc&&frame.contentWindow.Trial92?.active()){
     mark();
     if(doc.querySelector('[data-a="resume"]'))frame.contentWindow.Trial92.back();
     else frame.contentWindow.nightPassPause?.();
     return
    }
   }
   cleanup()
  }
  function wait(){
   clearTimeout(loading);host.setAttribute('aria-busy','true');
   loading=setTimeout(()=>leave(true),30000)
  }
  function ready(){
   if(closing)return;
   const doc=frame.contentDocument;
   if(doc?.URL==='about:blank')return;
   // A retry can outlive the frame's first load event. Wait for its
   // verified grid or the loader's explicit failure, with the same timeout.
   const loader=doc?.getElementById('boot47');
   if(loader&&doc.getElementById('trial925')&&!loader.hasAttribute('data-error')&&!frame.contentWindow.npGameReady925)return;
   // A network error, missing script or stale redirect must not trap a
   // player in an empty frame. The race can also be waiting at its grid.
   if(!doc||!frame.contentWindow.NightGuest||!(doc.getElementById('pilot')?.onsubmit||frame.contentWindow.Trial92&&frame.contentWindow.nightPassBack)){
    leave(true);return
   }
   if(host.hasAttribute('aria-busy')){
    clearTimeout(loading);host.removeAttribute('aria-busy');frame.focus()
   }
  }
  function message(e){
   if(e.source!==frame.contentWindow||e.origin!==location.origin||closing)return;
   if(e.data==='np924:home')leave();
   if(e.data==='np924:failed')leave(true);
   if(e.data==='np924:loading')wait();
   if(e.data==='np924:ready')ready()
  }
  closeWorld=()=>leave();cancel.onclick=closeWorld;
  mark();change(true);game.inert=true;
  window.addEventListener('popstate',pop);window.addEventListener('message',message);
  frame.addEventListener('load',ready);
  wait();frame.src=url;host.append(frame,cancel);document.body.append(host);
  return true
 }
 return Object.freeze({toggle,open,back(){closeWorld?.();return true}})
})();
