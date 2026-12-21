// The browser fetches the main bundle in parallel, but only runs it once
// the whole kit is present. A partial start must not consume an invite.
(() => {
 const card=document.getElementById('boot47');
 const retry=document.getElementById('bootRetry47');
 const here=location.href;
 let failed=false;
 function fail(){
  if(failed)return;
  failed=true;
  card.dataset.error='';
  card.querySelector('[role=status]').textContent='未能載入完整遊戲。';
 }
 retry.dataset.bound="1";
 retry.addEventListener('click',event=>{
  event.preventDefault();
  if(location.href!==here){
   try{history.replaceState(history.state,'',here)}
   catch{location.replace(here);return}
  }
  location.reload()
 });
 document.addEventListener('DOMContentLoaded',()=>{
  // A stylesheet or script request can fail before a deferred listener
  // runs. Check the resulting sheets and globals, not just error events.
  // Chromium may expose a non-null sheet that throws on access after
  // a network interruption. Only check our own same-origin styles.
  for(const link of document.querySelectorAll('link[data-core]')){
   try{if(!link.sheet?.cssRules.length)return fail()}
   catch{return fail()}
  }
  if(typeof NightDisplay924==='undefined'||typeof NightSongs75==='undefined'||typeof NightScore75==='undefined'||!NightScore75||typeof Night80==='undefined'||typeof Scenes80==='undefined'||
     typeof Acting82==='undefined'||typeof NightDates84==='undefined'||typeof NightCinema85==='undefined'||
     typeof NightEnding89==='undefined'||typeof NightJournal90==='undefined'||
     typeof NightMail67==='undefined'||typeof MailView67==='undefined'||typeof NightBonds==='undefined'||typeof BondRoom45==='undefined'||
     typeof NightSide604==='undefined'||typeof NightWardrobe607==='undefined'||typeof NightRadio606==='undefined'||typeof NightGarage603==='undefined'||typeof NightSave47==='undefined'||typeof NightTandem57==='undefined'||
     typeof NightRoadTest63==='undefined'||typeof NightFinish62==='undefined'||typeof NightStart47==='undefined')return fail();
  const main=document.createElement('script');
  main.src=document.getElementById('bundle47').href;
  const crash=e=>{if(e.filename===main.src)fail()};
  window.addEventListener('error',crash);
  main.onerror=main.onload=event=>{
   window.removeEventListener('error',crash);
   main.onload=main.onerror=null;
   if(failed||event.type==='error'||typeof window.nightPassBack!=='function')return fail();
   card.remove()
  };
  document.head.append(main)
 },{once:true})
})();
