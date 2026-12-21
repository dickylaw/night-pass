// Chromium + Playwright, no external requests. Models Fullscreen feature availability, not iPhone hardware.
// node tools/iphone924.cjs . [missing|installed|display|reject|throw|prefix|baseline]
'use strict';
const {chromium,devices}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),mode=process.argv[3];
const base='https://dickylaw.github.io/night-pass/';
const engine=process.env.CHROMIUM_PATH||undefined;
const types={js:'application/javascript',html:'text/html',css:'text/css',ttf:'font/ttf',webp:'image/webp',png:'image/png',mp3:'audio/mpeg',svg:'image/svg+xml'};
async function scenario(browser,platform){
 const c=await browser.newContext({...devices['iPhone 13'],deviceScaleFactor:1,viewport:{width:390,height:844},serviceWorkers:'block'});
 let errors=[];
 try{
  await c.route('**/*',r=>{
    const url=r.request().url();
    if(!url.startsWith(base)){errors.push('Unexpected request outside game');return r.abort()}
    const key=url.slice(base.length).split('?')[0]||'index.html';
    const file=path.join(root,key);
    if(!/^[a-z0-9._/-]+$/i.test(key)||key.includes('..')||!fs.statSync(file,{throwIfNoEntry:false})?.isFile())return r.fulfill({status:404});
    return r.fulfill({path:file,contentType:types[key.split('.').pop()]||'application/octet-stream'})
  });
  await c.addInitScript(platform=>{
    const put=(a,k,v)=>Object.defineProperty(a,k,{configurable:true,value:v});
    const getter=(a,k,f)=>Object.defineProperty(a,k,{configurable:true,get:f});
    let active=null;
    window.callsQA=[];
    for(const [obj,keys] of [[Document.prototype,['fullscreenEnabled','fullscreenElement','exitFullscreen','webkitFullscreenEnabled','webkitFullscreenElement','webkitExitFullscreen','webkitCancelFullScreen','webkitIsFullScreen']],[Element.prototype,['requestFullscreen','webkitRequestFullscreen','webkitRequestFullScreen']]]){
     for(const k of keys)delete obj[k]
    }
    put(navigator,'standalone',platform==='installed');
    const native=window.matchMedia.bind(window);
    put(window,'matchMedia',q=>{const m=native(q);if(/display-mode\s*:\s*(?:fullscreen|standalone)/i.test(q))getter(m,'matches',()=>platform==='display'&&q.includes('standalone'));return m});
    if(platform==='reject'||platform==='throw'){
     put(document,'fullscreenEnabled',true);
     put(Element.prototype,'requestFullscreen',function(){window.callsQA.push('reject');if(platform==='throw')throw new DOMException('Disabled','SecurityError');return Promise.reject(new DOMException('Denied','NotAllowedError'))})
    }else if(platform==='prefix'){
     put(document,'webkitFullscreenEnabled',true);
     getter(document,'webkitFullscreenElement',()=>active);
     put(Element.prototype,'webkitRequestFullscreen',function(){window.callsQA.push('enter');active=this;document.dispatchEvent(new Event('webkitfullscreenchange'))});
     put(document,'webkitExitFullscreen',()=>{window.callsQA.push('exit');active=null;document.dispatchEvent(new Event('webkitfullscreenchange'))})
    }
  },platform);
  const p=await c.newPage();
  p.setDefaultTimeout(9000);
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(base,{waitUntil:'domcontentloaded'});
  await p.locator('[data-a=world92]').first().waitFor();
  const btn=p.locator('.homeTop [data-a="full"]');
  if(platform==='baseline'){
   console.log('Baseline iPhone Fullscreen API absent. Fullscreen buttons:',await btn.count());
   return
  }
  await btn.waitFor();
  assert.equal(await btn.count(),1);
  assert.match(await btn.getAttribute('aria-label')||await btn.getAttribute('title')||await btn.innerText(),/全螢幕|全屏|主畫面/);
  if(platform==='prefix'){
   await btn.tap(); await p.waitForTimeout(180); await btn.tap();
   assert.deepEqual(await p.evaluate(()=>window.callsQA),['enter','exit']);
   console.log('PASS prefix: enter, exit');return
  }
  const sizes=platform==='missing'?[[390,844],[844,390],[375,667],[667,375],[320,568],[568,320],[430,932],[932,430]]:[[390,844],[844,390]];
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});
   await p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok))));
   await btn.tap();
   const notice=p.locator('#over .panel'),close=p.locator('#over [data-a="close"]');
   await notice.waitFor();
   const text=await notice.innerText(),snapshot=await notice.evaluate(el=>{
    const box=el.getBoundingClientRect();const op=el.querySelector('button[data-a="close"]');const r=op.getBoundingClientRect();
    return {visible:box.left>=-1&&box.right<=innerWidth+1&&box.top>=-1&&box.bottom<=innerHeight+1,
      safe:op.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)),
      overflow:el.scrollHeight-el.clientHeight}
   });
   if(process.env.SHOTS)await p.waitForTimeout(340);if(process.env.SHOTS)await p.screenshot({path:path.join(process.env.SHOTS,platform+'-'+width+'.png')});
   if(platform==='installed'||platform==='display'){assert.match(text,/已從主畫面開啟/);assert.doesNotMatch(text,/加至主畫面/)}
   else for(const needle of [/Safari/,/分享/,/加至主畫面/,/開啟為網頁\s*App/])assert.match(text,needle);
   assert(snapshot.visible&&snapshot.safe&&snapshot.overflow<3,platform+' '+width+'×'+height+' '+JSON.stringify(snapshot));
   await close.tap(); await notice.waitFor({state:'hidden'}); await btn.waitFor();
  }
  const calls=await p.evaluate(()=>window.callsQA);
  assert.equal(calls.length,['throw','reject'].includes(platform)?sizes.length:0);assert.deepEqual(errors,[]);
  console.log('PASS',platform,sizes.length,'viewports');
 }finally{await c.close()}
}
(async()=>{
 const browser=await chromium.launch({executablePath:engine,args:['--disable-webgl','--disable-dev-shm-usage']});
 try{for (const platform of (mode?[mode]:['missing','installed','display','reject','throw','prefix'])){
   await scenario(browser,platform).catch(e=>{console.error('FAIL',platform,e.message.slice(0,460));process.exitCode=1});
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
