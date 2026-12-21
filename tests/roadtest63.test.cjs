const {test}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const source=read('road-test.js');
const run=new Function(source+';return NightRoadTest63')();
const result=(fps,p95=34)=>({frames:600,fps,p95,late:0});
const report=(a,b,c)=>({version:'R63.0',quality:1,stats:[a,b,c].map(n=>result(n)),width:1234,height:568,long:false});
test('R63 uses the same section, cockpit and weather to isolate mirror cost',()=>{
 const day=run.route(false,0),off=run.route(false,1),on=run.route(false,2);
 assert.deepEqual([day.wet,off.wet,on.wet],[false,true,true]);
 assert.deepEqual([day.cam,off.cam,on.cam],[0,3,3]);
 assert.equal(day.at,off.at);
 assert.equal(off.at,on.at);
 assert.equal(off.mirror,false);
 assert.equal(on.mirror,true);
 assert.equal(on.seconds+off.seconds+day.seconds,60);
 assert.equal(run.route(true,0).seconds,300)
});
test('Frame statistics count long stalls at full duration and round P95 up',()=>{
 const c=run.counter();
 for(const value of [-3,NaN,Infinity,0])c.add(value);
 for(let i=0;i<94;i++)c.add(16.667);
 c.add(33.33);c.add(50);c.add(50.05);c.add(100);c.add(180);c.add(2450);
 const s=c.read();
 assert.equal(s.frames,100);assert.equal(s.late,4);
 assert.equal(s.p95,34);assert.equal(s.peak,2450);
 assert.ok(Math.abs(s.fps-100000/(94*16.667+33.33+50+50.05+100+180+2450))<1e-8);
 const stall=run.counter();stall.add(2180);
 assert.equal(stall.read().p95,2001)
});
test('Returning to a trial discards hidden time without resetting completed work',()=>{
 const t=run.timer(false);
 assert.equal(t.sample(0),null);
 for(let i=1;i<=200;i++)t.sample(i*25);
 assert.equal(t.sample(4999),null);
 t.resetClock();
 assert.equal(t.sample(755000),null);
 let tick;
 for(let i=1;i<=600;i++)tick=t.sample(755000+i*25);
 assert.equal(tick.done,true);
 assert.equal(tick.elapsed,20000);
 assert.equal(t.result().fps,40);
 assert.equal(t.result().frames,800);
 assert.equal(t.sample(790000),null)
});
test('Five minute report has independent minute buckets and a bounded graph',()=>{
 const t=run.timer(true);let now=0,tick;
 t.sample(now);
 for(const dt of [20,25,40,50,60])
  for(let i=0;i<60000/dt;i++)tick=t.sample(now+=dt);
 const s=t.result();
 assert.equal(tick.done,true);
 assert.equal(tick.samples.length,42);
 assert.equal(s.elapsed,300000);
 assert.deepEqual(s.minutes.map(n=>n.frames),[3000,2400,1500,1200,1000]);
 assert.deepEqual(s.minutes.map(n=>n.late),[0,0,0,0,1000]);
 assert.equal(s.frames,9100);
 const r={...report(50,50,25),long:true,stats:[s]};
 assert.ok(run.reportText(r).includes('第五分鐘'));
 assert.ok(!run.reportText(r).includes('日間追車'))
});
test('Report explains mirror costs at 29.97 FPS without claiming a 30.0 result',()=>{
 const r=report(60,31,29.97);
 assert.match(run.advice(r),/後視鏡/);
 assert.match(run.reportText(r),/<30 FPS/);
 assert.doesNotMatch(run.reportText(r),/30\.0 FPS/);
 assert.match(run.advice(report(60,30,30)),/均達/);
 assert.match(run.advice(report(28,26,24)),/調低/);
 r.stats[2].frames=0;
 assert.match(run.advice(r),/未能錄得/)
});
test('The trial is locally rendered, with no storage, requests or online submissions',()=>{
 const main=read('night.js');
 const hook=main.slice(main.indexOf('function openRoad63()'),main.indexOf('function bB(){q0="mix28"'));
 assert.ok(hook.includes('run.step(1/120)')&&hook.includes('k0.race(run'));
 assert.ok(hook.includes('isContextLost')&&hook.includes('validSize'));
 assert.ok(hook.includes('k0.resize($A,yA,W1.quality)'));
 assert.doesNotMatch(source+hook,/localStorage|sessionStorage|fetch\(|sendBeacon|K2\(|m2\.|W1\.\w+\s*=(?!=)/);
 assert.ok(read('boot.js').includes("typeof NightRoadTest63==="))
});
test('Late preparation cannot take over a new run; resizing invalidates its results',async()=>{
 const document={hidden:false};
 const mod=new Function('document',source+';return NightRoadTest63')(document);
 let resolve,draws=0,reports=0,valid=true;
 const element={setAttribute(){},remove(){}};
 const host={querySelector:()=>element,querySelectorAll:()=>[]};
 const scene={width:720,height:330,lite:false,validSize:()=>valid,draw:()=>{draws++;return 13}};
 const ui=mod.mount(host,{
  history:()=>null,remember(){reports++},quality:1,
  prepare:()=>new Promise(r=>resolve=r),
  release(){},sound(){},quiet(){}
 });
 const a=ui.act('roadLong63'),old=resolve;
 ui.act('roadCancel63');
 const b=ui.act('roadQuick63');
 old(scene);await a;
 assert.ok(host.className.includes('loading63'));
 resolve(scene);await b;
 ui.draw(0);ui.draw(500);ui.draw(1000);ui.draw(1500);
 ui.draw(1600);ui.draw(1700);
 assert.equal(draws,6);
 valid=false;ui.draw(1800);
 assert.equal(draws,6);
 assert.ok(host.className.includes('setup63'));
 assert.match(host.innerHTML,/尺寸已更改/);
 assert.equal(reports,0)
});
test('Offline badge requires current controller and completed shell, even on an offline reload',async()=>{
 const label={dataset:{}},document={getElementById:()=>label};
 let cached=false,asked;
 const caches={match:async(path,options)=>{asked=options.cacheName;return cached}};
 const window={isSecureContext:true,caches};
 const location=new URL('https://example.test/play/?v=local');
 const sw={controller:{scriptURL:'https://example.test/play/sw.js?v=old'},addEventListener(){}};
 const navigator={onLine:true,serviceWorker:sw};
 const api=new Function('document','window','location','navigator','caches','addEventListener',read('pwa.js')+';return pwa55')(document,window,location,navigator,caches,()=>{});
 await api.checkOffline();
 assert.equal(label.dataset.state,'waiting');
 sw.controller.scriptURL='https://example.test/play/sw.js?v='+api.version;
 await api.checkOffline();
 assert.equal(asked,'np92-static:https://example.test/play/:'+api.version);
 assert.equal(label.dataset.state,'off');
 cached=true;navigator.onLine=false;
 await api.checkOffline();
 assert.equal(label.dataset.state,'ready');
 sw.controller=null;
 await api.checkOffline();
 assert.equal(label.dataset.state,'off')
});
