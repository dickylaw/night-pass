const test=require('node:test'),assert=require('node:assert/strict');
const {game,film}=require('./story80-fixture.cjs');
function start(n,props={}){
 const g=game({done:n-1,...props});
 g.night.resume();g.scene.onDone();
 return g
}

test('A failed retry cannot erase a pending victory, including a saved second leg',()=>{
 for(const n of [7,14,21]){
  const g=start(n);
  if(n!==7){assert(g.finish(1,86));g.click('continue')}
  assert(g.finish(.125,90));
  const before=structuredClone(g.save);
  g.click('again');
  assert.deepEqual(g.save,before);
  assert.equal(g.finish(-1,92),false);
  assert.deepEqual(g.save,before);
  assert.match(g.html,/沿用成績/);
  const reload=game(g.save);reload.night.resume();
  assert.equal(reload.scene.part,'post');
  assert.deepEqual(reload.save.results,before.results);
  g.click('keep');assert.equal(g.scene.part,'post');
  g.scene.onDone();assert.equal(g.save.done,n);
  assert.equal(g.save.results[n].time,n===7?90:176);
 }
});

test('A failed handover retry keeps leg one available on the result page, in the book and after reload',()=>{
 for(const n of [14,21]){
  const g=start(n);
  assert(g.finish(1.75,81));g.click('again');
  assert.equal(g.opt.leg80,1);
  assert.deepEqual(g.save.first,{n,time:81,lead:1.75});
  assert(!g.finish(-4));
  assert.match(g.html,/沿用首/);
  const reload=game(g.save);reload.night.resume();
  assert.match(reload.html,/1\.75 秒/);
  assert(!reload.finish(-.1));assert.equal(reload.opt.leg80,2);
  assert.doesNotMatch(reload.html,/沿用|data-np80="continue"/);
  g.click('keep');assert.match(g.html,/1\.75 秒/);
  g.click('exit');assert.match(g.html,/首棒已完成|上山已完成/);
  assert.equal(g.start.next().label,n===14?'接力第二棒':'山頂整備');
  g.click('go');assert(g.finish(.25,90));
  assert.equal(g.opt.leg80,2);
  assert.equal(g.save.results[n].time,171);
  assert.equal(g.save.results[n].lead,2);
 }
});

test('The R85 retry grid recovers to the post-race scene without auto-completing it',()=>{
 const n=8,results={8:{won:true,time:222,lead:1}};
 const g=game({done:n-1,results,checkpoint:{n,part:'grid',frame:0}});
 g.night.resume();assert.equal(g.scene.part,'post');
 assert.equal(g.save.done,7);assert.equal(g.save.results[8].led86,true);
 g.scene.onFrame(3);g.scene.onBack();g.click('restart');g.scene.onDone();
 assert(!g.finish(-1));
 g.click('exit');g.click('go');assert.equal(g.scene.start,3);
 g.scene.onDone();assert.equal(g.save.done,n)
});

test('CH10 requires a photo and a positive gap on the same run, across retries, reloads and legacy data',()=>{
 const g=start(10);
 const attempt=(lead,photo83)=>{
  g.click('drive');
  g.night.finish({time:51,p:{hit:1},bot:{},otherTime:()=>51+lead,photo83},g.opt);
  return game(g.save).night.state().results[10]
 };
 assert.equal(attempt(2,0).led86,false);
 g.click('again');
 const mixed=attempt(-3,2);
 assert.equal(mixed.photo83,2);assert.equal(mixed.lead,2);assert.equal(mixed.led86,false);
 g.click('again');assert.equal(attempt(1,1).led86,true);
 g.click('again');assert.equal(attempt(-1,0).led86,true);
 const legacy=photo83=>game({done:10,results:{10:{won:true,time:52,lead:2,photo83}}}).night.state();
 assert.equal(legacy(0).results[10].led86,false);
 assert.equal(legacy(1).results[10].led86,true);
 assert.equal(legacy(undefined).results[10].led86,false)
});

test('A later winning replay earns a lead without overwriting the original run or a later checkpoint',()=>{
 const checkpoint={n:21,part:'grid',frame:0},first={n:21,time:155,lead:1.4};
 const g=game({done:20,checkpoint,first,results:{1:{won:true,time:60,lead:-2}}},{report(){}});
 g.night.go(1,true,true);assert(g.finish(2,64));g.click('exit');
 const s=game(g.save).night.state();
 assert.equal(s.results[1].lead,-2);assert.equal(s.results[1].led86,true);
 assert.deepEqual(s.checkpoint,checkpoint);assert.deepEqual(s.first,first)
});

test('CH21 finish narration always uses the final leg, and older totals receive a neutral line',()=>{
 const g=start(21);assert(g.finish(4,330));g.click('continue');
 assert(g.finish(.1,337));g.click('continue');
 const caption=scene=>film({n:21,part:'post',lead:scene.lead}).line();
 assert.match(caption(g.scene),/一齊收油/);
 assert(Math.abs(g.save.results[21].lead-4.1)<1e-9);
 const restored=game(g.save);restored.night.resume();
 assert.match(caption(restored.scene),/一齊收油/);
 restored.scene.onDone();
 restored.night.go(21,true,true);assert(restored.finish(.1,327));restored.click('continue');
 assert(restored.finish(4,330));restored.click('continue');
 assert.match(caption(restored.scene),/過咗幾秒/);
 restored.night.go(21);restored.scene.onDone();
 assert.match(caption(restored.scene),/一齊收油/);
 delete restored.save.results[21].lastLead86;
 restored.night.go(21);restored.scene.onDone();
 assert.doesNotMatch(caption(restored.scene),/一齊收油|過咗幾秒/)
});

test('CH21 climbs first then descends, with a weather change and a reply to each farewell',()=>{
 for(const [id,reply] of [['ting','燒鵝脾'],['man','副駕'],['snow','油溫'],['viv','咖啡']]){
  const g=start(21,{choices:{20:id}});
  assert.match(g.html,/深夜 · 暴雨/);
  assert(g.finish());assert.equal(g.opt.reverse,true);assert.equal(g.opt.rain,true);
  g.click('continue');
  assert.match(g.html,/山頂整備/);assert.match(g.html,/德叔/);assert.ok(g.html.includes(reply));
  assert.match(g.html,/雨勢漸弱/);
  const saved=game(g.save);saved.night.resume();assert.ok(saved.html.includes(reply));
  assert(saved.finish());assert.equal(saved.opt.reverse,false);
  assert.equal(saved.opt.kind26,'lastDescent80');assert.equal(saved.opt.leg80,2)
 }
});

test('Only 24 has the new chassis and intercooler, starting on their test drives',()=>{
 const {plan}=game().night;
 for(const [n,second,chassis,power] of [
  [8,0,false,false],[9,0,true,false],[14,0,false,false],[14,1,true,false],
  [16,0,true,false],[17,0,true,true],[21,0,true,true],[21,1,true,true]]){
  const p=plan(n,second?{lead:2}:null);
  assert.equal(p.chassis88,chassis);assert.equal(p.power88,power)
 }
 assert.match(start(9).html,/跟手/);assert.match(start(17).html,/轉波/);
 assert.match(start(5).html,/領先 45 米內直至衝線/)
});
