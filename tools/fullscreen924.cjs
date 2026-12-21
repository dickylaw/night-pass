// Run with Playwright and Chromium. Optionally pass a web directory as argv[2]
// and CHROMIUM_PATH to use a local browser. All requests are handled locally.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const base='https://dickylaw.github.io/night-pass/';
const types={html:'text/html',svg:'image/svg+xml',ttf:'font/ttf',webp:'image/webp',css:'text/css',js:'application/javascript',mp3:'audio/mpeg',png:'image/png',mp4:'video/mp4',webmanifest:'application/manifest+json'};
const sizes=[[844,390],[390,844],[737,690],[690,737]];

async function run(browser,[width,height]){
 const context=await browser.newContext({viewport:{width,height},screen:{width,height},
  isMobile:true,hasTouch:true,serviceWorkers:'block',
  userAgent:'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'});
 const page=await context.newPage();
 page.setDefaultTimeout(15000);
 const errors=[],calls=[];
 let driver;
 page.on('pageerror',e=>errors.push(e.message));
 await context.route('**/*',async route=>{
  const req=route.request(),url=new URL(req.url());
  if(url.hostname.endsWith('.supabase.co')&&url.pathname.startsWith('/functions/v1/np92-guest/')){
   const op=url.pathname.split('/').pop();
   const headers={'access-control-allow-origin':new URL(base).origin,
    'access-control-allow-methods':'POST,OPTIONS','access-control-allow-headers':'authorization, content-type'};
   if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});
   driver??=req.headers().authorization;
   if(!driver||driver!==req.headers().authorization)errors.push('guest identity missing or changed');
   calls.push(op);
   const data={profile:{name:'試車',region:'HK'},board:{rows:[],total:0,me:null,leaderMs:null},
    start:{raceId:'local-'+calls.length,course:req.postDataJSON().course},
    finish:{timeMs:81234,hits:0,bestMs:81234,improved:true}}[op];
   if(!data){errors.push('unexpected API '+op);return route.abort()}
   return route.fulfill({headers,json:data})
  }
  if(!url.href.startsWith(base)){errors.push('external request '+url.origin);return route.abort()}
  const file=url.pathname.slice(new URL(base).pathname.length)||'index.html',f=path.join(root,file);
  if(!/^[a-zA-Z0-9._/-]+$/.test(file)||file.includes('..')||!fs.statSync(f,{throwIfNoEntry:false})?.isFile())return route.fulfill({status:404});
  return route.fulfill({path:f,contentType:types[file.split('.').pop()]||'application/octet-stream'})
 });
 const host=page.locator('#worldFrame924'),world=page.frameLocator('#worldFrame924');
 const el=q=>world.locator(q),tap=q=>el(q).tap();
 const back=()=>page.goBack({waitUntil:'commit'});
 const check=async stage=>{
  assert.equal(page.url(),base,'host URL changed at '+stage);
  assert(await page.evaluate(()=>window.sameGame===document&&document.fullscreenElement===document.documentElement),
   'lost fullscreen or replaced host at '+stage);
  assert.deepEqual(await page.evaluate(()=>window.fullscreenChanges),[true],'unexpected fullscreen change at '+stage)
 };
 const board=async stage=>{
  await el('#start:enabled').waitFor();
  await check(stage);
  assert.equal(await page.evaluate(()=>sessionStorage.getItem('trial922')),null,'stale race ticket at '+stage)
 };
 const start=async()=>{
  await tap('#start');await el('#raceGo92').waitFor();await check('grid')
 };
 const drive=async()=>{
  await start();await tap('#raceGo92');await el('#timer').waitFor();await check('drive')
 };
 try{
  await page.goto(base);await page.locator('[data-a=world92]').waitFor();
  const save=await page.evaluate(()=>{
   window.sameGame=document;
   window.fullscreenChanges=[];
   document.addEventListener('fullscreenchange',()=>window.fullscreenChanges.push(!!document.fullscreenElement));
   return localStorage.getItem('np.night-pass.80')
  });
  // A real tap exercises the browser's user-activation check. No fullscreen API stub.
  await page.locator('[data-a=full]').tap();
  await page.waitForFunction(()=>window.fullscreenChanges.length>0);
  await check('home');
  await page.locator('[data-a=world92]').tap();await board('board');
  await tap('#manage');await el('#dismiss').waitFor();
  await back();await el('dialog[open]').waitFor({state:'hidden'});await check('profile Back');
  await tap('#route');await tap('[data-track="0"]');await tap('#wet');await tap('#back');
  await start();await back();await board('grid Back');
  await drive();await back();await el('[data-a=resume]').waitFor();await check('pause');
  await back();await board('pause Back');
  assert.match(await el('#group').innerText(),/大帽山全段.*上山.*雨天/);
  await drive();
  // Simulate crossing the finish line, then use the actual confirmation and submission UI.
  await el('#timer').evaluate(()=>window.Trial92.end({time:81.234,p:{hit:0}}));
  await el('#submit92').waitFor();await back();
  await el('#trial92 button:has-text("確定放棄成績")').waitFor();await check('unsent result');
  assert.equal(calls.includes('finish'),false);
  await tap('#submit92');await el('#submit92:has-text("查看排名")').waitFor();
  await check('submitted result');await tap('#submit92');await board('rankings');
  await tap('a.brand');await host.waitFor({state:'detached'});await check('menu');
  await page.locator('[data-a=world92]').tap();await board('re-entry');
  await back();await host.waitFor({state:'detached'});await check('board Back');
  assert.equal(await page.evaluate(()=>localStorage.getItem('np.night-pass.80')),save);
  assert.equal(calls.filter(x=>x==='start').length,3);
  assert.equal(calls.filter(x=>x==='finish').length,1);
  await page.locator('[data-a=full]').tap();await page.waitForFunction(()=>window.fullscreenChanges.length>1);
  assert.deepEqual(await page.evaluate(()=>window.fullscreenChanges),[true,false]);assert.deepEqual(errors,[]);
  console.log('PASS',width+'x'+height,'fullscreen, board, grid, pause, restart, finish, return and Back')
 }catch(e){
  console.error('FAIL',width+'x'+height,{calls,errors});throw e
 }finally{await context.close()}
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,
  args:['--disable-webgl','--disable-dev-shm-usage','--disable-background-networking']});
 try{for(const size of sizes)await run(browser,size)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
