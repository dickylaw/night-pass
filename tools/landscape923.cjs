// Run with Playwright and Chromium. No live leaderboard data is read or written.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const base=fs.existsSync(path.join(root,'android90.js'))?'https://appassets.androidplatform.net/':'https://dickylaw.github.io/night-pass/';
const sizes=[[844,390],[390,844],[360,800],[320,640],[640,320],[690,737],[737,690],[382,900],[900,382],[480,320],[320,480],[280,620],[568,320],[512,512],[360,360],[500,640],[768,1024],[1024,768],[1280,720],[1440,900],[915,412],[412,915],[852,320],[344,882],[882,344]];
const log=[];
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--disable-webgl','--disable-dev-shm-usage']});
const page=await browser.newPage({isMobile:true,hasTouch:true,serviceWorkers:'block',viewport:{width:390,height:844}});
page.setDefaultTimeout(15000);
page.on('pageerror',e=>log.push(e.message));
const shot=async name=>{if(process.env.SHOTS)await page.screenshot({path:path.join(process.env.SHOTS,name+'.png')})};
const tap=q=>page.locator(q).first().tap();
const types={js:'application/javascript',html:'text/html',css:'text/css',ttf:'font/ttf',webp:'image/webp',png:'image/png',mp3:'audio/mpeg',svg:'image/svg+xml'};
const set=async ([width,height])=>{
 await page.setViewportSize({width,height});
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
};
async function scan(mode){
 const {width,height}=page.viewportSize();
 const report=await page.evaluate(mode=>{
  const w=innerWidth,h=innerHeight,portrait=w<h;
  const errors=[],rect=q=>document.querySelector(q).getBoundingClientRect();
  const selector=({main:'main',tracks:'#tracks',info:'#info',trial:'#trial92',keyboard:'main'})[mode];
  const node=document.querySelector(selector);
  const t=new DOMMatrix(getComputedStyle(node).transform);
  if(t.a!==+(!portrait)||t.b!==+portrait)errors.push('incorrect rotation');
  if(document.documentElement.scrollHeight>h+1||document.documentElement.scrollWidth>w+1)errors.push('page scroll');
  if(mode==='main'){
   const l=rect('#pilot'),r=rect('.board');
   if(portrait?l.bottom>r.top:l.right>r.left)errors.push('stacked panels');
   if(document.querySelector('#list').clientHeight<25)errors.push('list too short');
   for(const q of ['.art','#pilot','.board','.route','.fields','.details','.boardhead','.context','footer']){
    const e=document.querySelector(q);
    if(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2)errors.push(q+' clipped '+(e.scrollWidth-e.clientWidth)+','+(e.scrollHeight-e.clientHeight))
   }
  }
  for(const e of document.querySelectorAll(({main:'header a,header button,#pilot button,#pilot input,.filter input,#refresh,.row:first-child button',tracks:'#tracks button',info:'#info button',trial:'#trial92 button,#trial92 label',keyboard:'#name,#region,#filter'})[mode])){
   const r=e.getBoundingClientRect();
   if(r.left<-.5||r.right>w+.5||r.top<-.5||r.bottom>h+.5||r.width===0||r.height===0)errors.push('out '+(e.id||e.textContent));
   else if(!e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))errors.push('blocked '+(e.id||e.textContent));
  }
  return errors;
 },mode);
 if(report.length)log.push([width,height,mode,...report]);
}
try{
 await page.route('**/*',async r=>{
  const req=r.request(),url=req.url();
  if(new URL(url).hostname.endsWith('.supabase.co')){
   const op=url.split('/').pop(),q=req.postDataJSON();
   const rows=Array.from({length:100},(_,n)=>({id:String(n),rank:n+1,name:'山道車手'+n,region:'HK',timeMs:84000+n*1123,hasGhost:n===0,mine:n===3}));
   const data={profile:{name:'夜行者',region:'HK'},board:{rows,total:100,me:rows[3],leaderMs:84000},start:{raceId:'local',course:q.course}}[op];
   assert(data);
   return r.fulfill({json:data,headers:{'access-control-allow-origin':new URL(base).origin}});
  }
  if(!url.startsWith(base))return r.abort();
  const key=url.slice(base.length).split('?')[0]||'index.html';
  const f=path.join(root,key);
  if(!/^[a-zA-Z0-9._/-]+$/.test(key)||key.includes('..')||!fs.statSync(f,{throwIfNoEntry:false})?.isFile())return r.fulfill({status:404});
  return r.fulfill({path:f,contentType:types[key.split('.').pop()]||'application/octet-stream'})
 });
 await page.goto(base+'world.html');await page.locator('.row').first().waitFor();
 await page.evaluate(()=>document.fonts.ready);
 // The game and this separate frame must both retain the shared paint.
 const menuCheck=async (area,back,go)=>{
  const result=await page.evaluate(([area,back,go])=>{
   const node=document.querySelector(area);
   const paint=q=>getComputedStyle(node.querySelector(q),'::before');
   const paper=getComputedStyle(node).getPropertyValue('--np48-paper').trim();
   return [paper,paint(back).backgroundColor,paint(back).clipPath,paint(go).backgroundImage];
  },[area,back,go]);
  assert.equal(result[0],'#fff5e7');
  assert.match(result[1],/255, 245, 231/);
  assert.match(result[2],/polygon/);
  assert.match(result[3],/linear-gradient/);
 };
 await menuCheck('main','a.brand','#start');
 await tap('#wet');await tap('#back');
 for(const id of ['wet','back']){
  assert.equal(await page.locator('#'+id).getAttribute('aria-pressed'),'true');
  assert.match(await page.locator('#'+id).evaluate(e=>getComputedStyle(e).backgroundImage),/linear-gradient/);
 }
 await page.locator('.row').first().waitFor();
 for(const mode of ['main','tracks','info']){
  if(mode==='tracks'){await tap('#route');assert.equal(await page.locator('#choices button').count(),13)}
  if(mode==='info')await tap('#manage');
  for(const pair of sizes){
   await set(pair);await scan(mode);
   if([390,844,360,480,737,568,690].includes(pair[0]))await shot(mode+pair.join('x'));
  }
  await set([390,844]);
  if(mode==='tracks'){await tap('[data-track="0"]');assert.equal(await page.locator('#title').innerText(),'大帽山全段')}
  if(mode==='info')await tap('#dismiss')
 }
 await page.locator('#name').focus();
 for(const h of [155,195,232,266]){await set([800,h]);await scan('keyboard')}
 await set([390,844]);await page.locator('#name').fill('大帽山計時測試車手0123456');
 await page.locator('#name').blur();await tap('#start');await page.locator('#raceGo92').waitFor();
 await menuCheck('#trial92','.npBack','#raceGo92');
 assert.match(await page.locator('#trial92 h2').innerText(),/大帽山全段.*上山.*雨天/);
 for(const dims of sizes){await set(dims);await scan('trial');if([390,568,737].includes(dims[0]))await shot('grid'+dims.join('x'))}
 await page.evaluate(()=>Trial92.end({time:89.678,p:{hit:1}}));
 for(const dims of sizes){await set(dims);await scan('trial');if([390,568,737].includes(dims[0]))await shot('result'+dims.join('x'))}
 await menuCheck('#trial92','.npBack','#submit92');
 await set([390,844]);await tap('#share92');assert(await page.locator('#share92').isChecked());
 await tap('#trial92 button');await tap('#trial92 button');await page.locator('.row').first().waitFor();
 assert.match(await page.locator('#group').innerText(),/大帽山全段.*上山.*雨天/);
 if(log.length){console.error(log);process.exitCode=1}else console.log('PASS',base,sizes.length,'viewports; leaderboard, picker, profile, grid, finish, keyboard and return')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
