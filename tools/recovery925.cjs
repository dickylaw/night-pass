// node tools/recovery925.cjs [web-directory] [--baseline]
// Runs against local fixtures only. Set WEBKIT=1 for Playwright WebKit.
// Both browser engines use a mobile viewport, without a physical iPhone.
'use strict';
const {chromium,webkit,devices}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const base='https://dickylaw.github.io/night-pass/';
const types={html:'text/html',js:'application/javascript',css:'text/css',webp:'image/webp',ttf:'font/ttf',mp3:'audio/mpeg',png:'image/png',svg:'image/svg+xml'};
const save='np.night-pass.80';
const saved=JSON.stringify({muted:true,auto:true,plays:12,wins:4});
async function check(browser,resource,mode){
 const context=await browser.newContext({...devices['iPhone 13'],serviceWorkers:'block',deviceScaleFactor:1});
 // R92.4 checks the CSS too early in WebKit even though the request succeeds.
 const slowOriginal=mode==='original-delay';
 const fail=slowOriginal?!!process.env.WEBKIT:['baseline','unavailable','partial','executed'].includes(mode);
 const entry=base+'?source=pwa'+(fail&&!slowOriginal?'#invite=fixture':'');
 const errors=[];
 let attempts=0,navigations=0;
 const page=await context.newPage();
 page.setDefaultTimeout(14000);
 page.on('pageerror',e=>errors.push(e.message));
 try{
  // Count engine registrations independently from speculative preloads.
  await context.addInitScript(({save,saved})=>{
   try{delete Navigator.prototype.serviceWorker}catch{}
   if(!sessionStorage.getItem('seed')){
    sessionStorage.setItem('seed','done');localStorage.setItem(save,saved)
   }
   let back;
   window.bootCount=0;
   Object.defineProperty(window,'nightPassBack',{configurable:true,get(){return back},set(fn){back=fn;window.bootCount++}});
  },{save,saved});
  await context.route('**/*',async route=>{
   const req=route.request(),url=req.url();
   if(!url.startsWith(base)){errors.push('unexpected external request');return route.abort()}
   const name=new URL(url).pathname.slice(new URL(base).pathname.length)||'index.html';
   if(req.isNavigationRequest())navigations++;
   if(name===resource){
    attempts++;
    if(mode==='slow'||slowOriginal)await new Promise(resolve=>setTimeout(resolve,650));
    if(mode==='offline'&&attempts===1){
     await page.evaluate(()=>{
      let connected=false;
      Object.defineProperty(navigator,'onLine',{get:()=>connected});
      dispatchEvent(new Event('offline'));
      setTimeout(()=>{connected=true;dispatchEvent(new Event('online'))},650)
     });
     return route.abort('internetdisconnected')
    }
    if(mode==='unavailable'||mode==='busy'&&attempts<=2)return route.fulfill({status:503,body:'busy'});
    // A partially evaluated module with static bindings must never be run twice.
    if(mode==='executed')return route.fulfill({contentType:types.js,body:'window.npKitStarted925=true;const NightDisplay924={};'});
    if(mode==='partial')return route.fulfill({contentType:types.js,body:'/* missing game modules */'});
    if(mode==='invalid'&&attempts===1)return route.fulfill({contentType:types.css,body:'<!doctype html>'});
    if((mode==='drop'||mode==='baseline')&&attempts===1)return route.abort('connectionreset');
   }
   const file=path.join(root,name);
   if(!/^[a-z0-9_./-]+$/i.test(name)||name.includes('..')||!fs.statSync(file,{throwIfNoEntry:false})?.isFile())return route.fulfill({status:404});
   return route.fulfill({path:file,contentType:types[name.split('.').pop()]||'application/octet-stream'});
  });
  await page.goto(entry,{waitUntil:'domcontentloaded'});
  if(fail){
   await page.locator('#boot47[data-error] #bootRetry47').waitFor();
   const stop=attempts;
   await page.waitForTimeout(1300);
   assert.equal(attempts,stop,'retried after permanent error');
   assert.equal(await page.evaluate(()=>window.bootCount),0);
   assert.equal(await page.locator('[data-a=world92]').count(),0);
   const message=await page.locator('#boot47 [role=status]').innerText();
   if(mode==='baseline'||slowOriginal)assert.match(message,/未能載入完整遊戲/);
   else assert.match(message,resource.endsWith('.css')?/C1/:/J1/);
  }else{
   await page.locator('[data-a=world92]').waitFor();
   await page.locator('#boot47').waitFor({state:'detached'});
   assert.equal(await page.evaluate(()=>window.bootCount),1);
  }
  if(slowOriginal)assert(await page.evaluate(()=>[...document.querySelectorAll('link[data-core]')].every(link=>link.sheet?.cssRules.length)));
  assert.equal(page.url(),entry,'query or unconsumed invite changed');
  assert.equal(navigations,1,'unexpected page reload');
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),save),saved,'save changed');
  assert.equal(errors.length,0,errors.join(', '));
  const expected={'original-delay':1,busy:3,baseline:1,partial:3,unavailable:3,executed:1,slow:1}[mode]||2;
  assert.equal(attempts,expected,'unexpected request count');
  console.log('PASS',mode,resource,'requests',attempts);
 }catch(error){
  console.error('FAIL',mode,resource,{attempts,navigations,errors,screen:await page.locator('#boot47').allTextContents()});
  throw error
 }finally{await context.close()}
}
(async()=>{
 const browser=process.env.WEBKIT?await webkit.launch({executablePath:webkit.executablePath()}):await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--disable-webgl','--disable-dev-shm-usage']});
 try{
  const cases=process.argv.includes('--baseline')?
   [['night.css','original-delay'],['night.css','baseline'],['acting82.js','baseline'],['night.js','baseline']]:
   [['kit925.css','slow'],['kit925.css','drop'],['kit925.js','drop'],['night.js','drop'],['kit925.css','invalid'],
    ['night.js','busy'],['night.js','offline'],['kit925.js','partial'],['kit925.js','executed'],['kit925.css','unavailable']];
  for(const [name,mode] of cases)await check(browser,name,mode)
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
