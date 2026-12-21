// node tools/boot-webkit.cjs [web-root] with Playwright WebKit installed.
// All traffic is local. Delay the core stylesheet to reproduce the
// iPhone startup race even over a very fast local connection.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {webkit,devices}=require('playwright');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const types={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',ttf:'font/ttf',webp:'image/webp',png:'image/png',mp3:'audio/mpeg',mp4:'video/mp4',webmanifest:'application/manifest+json',json:'application/json'};
const base='https://game.test/night-pass/';
async function test(browser,mode){
 const c=await browser.newContext({...devices['iPhone 13'],serviceWorkers:'block'});
 const p=await c.newPage();
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(14000);
 let controlled=0;
 await c.addInitScript(mode=>{
  if(mode==='standalone')Object.defineProperty(navigator,'standalone',{value:true});
  if(mode==='grid')sessionStorage.setItem('trial922',JSON.stringify({raceId:'local-test',route:0,reverse:1,rain:1,name:'測試車手'}));
  document.addEventListener('DOMContentLoaded',()=>{
   window.unreadyCSS=[...document.querySelectorAll('link[data-core]')].filter(link=>!link.sheet).length
  },{once:true})
 },mode);
 await c.route('**/*',async r=>{
  const req=r.request(),url=new URL(req.url());
  if(url.hostname.endsWith('.supabase.co')&&url.pathname.startsWith('/functions/v1/np92-guest/')){
   const headers={'access-control-allow-origin':new URL(base).origin,'access-control-allow-methods':'POST,OPTIONS','access-control-allow-headers':'authorization, content-type'};
   if(req.method()==='OPTIONS')return r.fulfill({status:204,headers});
   const data={profile:{name:'試車',region:'HK'},board:{rows:[],total:0,me:null,leaderMs:null},start:{raceId:'test',course:0}}[url.pathname.split('/').pop()];
   if(!data){errors.push('Unexpected method');return r.abort()}
   return r.fulfill({headers,json:data})
  }
  if(!url.href.startsWith(base)){errors.push('Unexpected origin');return r.abort()}
  const name=url.pathname.slice('/night-pass/'.length)||'index.html',file=path.join(root,name);
  if(!/^[a-zA-Z0-9._/-]+$/.test(name)||name.includes('..')||!fs.statSync(file,{throwIfNoEntry:false})?.isFile())return r.fulfill({status:404});
  if(name==='night.css'||name==='kit925.css'){
   controlled++;
   await new Promise(ok=>setTimeout(ok,1200));
  }
  return r.fulfill({path:file,contentType:types[name.split('.').pop()]||'application/octet-stream'})
 });
 try{
  const check=async(frame,label,selector)=>{
   await frame.locator(selector+',#boot47[data-error]').first().waitFor();
   const state=await frame.evaluate(()=>({
    title:document.title,lateStyles:window.unreadyCSS,main:typeof window.nightPassBack,
    started:[...document.scripts].filter(s=>s.src.includes('/night.js?')).length,
    notReady:[...document.querySelectorAll('link[data-core]')].filter(link=>!link.sheet?.cssRules?.length).length,
    error:document.getElementById('boot47')?.innerText
   }));
   console.log(mode,label,state.title,'pending styles at DOMContentLoaded',state.lateStyles,'game script tags',state.started);
   assert.equal(state.error,undefined,state.error);
   assert.equal(state.notReady,0);assert.equal(state.main,'function');assert.equal(state.started,1);
  };
  await p.goto(base+(mode==='grid'?'race.html':''),{waitUntil:'commit'});
  if(mode==='grid')await check(p,'direct grid','#raceGo92');
  else{
   await check(p,'first','[data-a=world92]');
   if(mode==='standalone'){
    await p.locator('[data-a=world92]').tap();
    const view=p.frameLocator('#worldFrame924');
    await view.locator('#start:enabled').tap();
    const frame=await p.locator('#worldFrame924').elementHandle().then(e=>e.contentFrame());
    await check(frame,'embedded grid','#raceGo92');
    await view.locator('#raceGo92').tap();
    await view.locator('#timer').waitFor({state:'attached'});
    await frame.evaluate(()=>window.nightPassPause());
    await view.locator('[data-a=resume]').first().waitFor();
    console.log('PASS drive + pause')
   }else{
    await p.reload({waitUntil:'commit'});await check(p,'reload','[data-a=world92]');
    await p.locator('[data-a=full]').tap();
    await p.waitForFunction(()=>!!document.fullscreenElement||document.getElementById('over')?.innerText.includes('加至主畫面'));
    console.log('PASS fullscreen button')
   }
  }
  assert.equal(errors.length,0,errors.join(', '));assert.ok(controlled>=1);
 }catch(e){console.error('FAIL',mode,e.message.slice(0,420),errors.slice(0,2));process.exitCode=1}
 finally{await c.close()}
}
(async()=>{
 const browser=await webkit.launch({executablePath:webkit.executablePath()});
 try{for(const mode of ['browser','grid','standalone'])await test(browser,mode)}
 finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,300));process.exitCode=1});
