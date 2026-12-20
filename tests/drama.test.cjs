const test=require('node:test'),assert=require('node:assert/strict');
const {game}=require('./story80-fixture.cjs');

test('One unbroken campaign advances only after the post-race scene, with a race-free farewell and one credits roll',()=>{
 const g=game({done:-1}),choices={5:'tak',13:'man',20:'viv'};
 for(let n=0;n<=21;n++){
  g.night.resume();
  assert.equal(g.scene.n,n);assert.equal(g.scene.part,'pre');
  if(n!==20){
   g.scene.onDone();assert.equal(g.screen,'brief');assert.doesNotMatch(g.html,/undefined/);
   if(n===14||n===21){assert(g.finish());g.click('continue')}
   assert(g.finish());assert.equal(g.save.done,n-1);assert.equal(g.save.checkpoint.part,'post');
   g.click('continue');assert.equal(g.scene.part,'post')
  }
  if(choices[n])g.scene.onChoice(choices[n]);
  const scene=g.scene;
  scene.onDone();assert.equal(g.save.done,n);assert.equal(g.save.checkpoint,null);
  assert.equal(g.screen,n===21?'end':'story29');assert.equal(g.reports,n+1);
  scene.onDone();assert.equal(g.reports,n+1)
 }
 assert.equal(g.races.length,23);assert.equal(Object.keys(g.save.results).length,21);
 assert.deepEqual(g.save.choices,choices);assert.match(g.html,/第一部完/);
 g.click('book');assert.equal(g.screen,'story29');assert.match(g.html,/重溫劇情/)
});

test('A failed leg cannot be rescued by an earlier lead. Restoring or retrying leg two keeps the right driver and cumulative time',()=>{
 for(const n of [14,21]){
  let g=game({done:n-1});g.night.resume();g.scene.onDone();
  assert.equal(g.finish(0),false);assert.doesNotMatch(g.html,/data-np80="continue"/);
  assert.equal(g.save.first,null);g.click('again');
  assert(g.finish(12,83));assert.equal(g.opt.you80,n===14?'ting':'sho');
  if(n===14)assert.ok(g.html.includes(g.night.chapters[n].relay.words));
  assert.deepEqual(g.save.first,{n,time:83,lead:12});assert.equal(g.save.results[n],undefined);
  g=game(g.save);g.night.resume();assert.match(g.html,/12\.00/);
  assert.equal(g.finish(-.01),false);assert.equal(g.opt.leg80,2);
  assert.equal(g.opt.you80,'sho');assert.equal(g.opt.opp80,n===14?'viv':'lei');
  assert.equal(g.opt.reverse,n===14);assert.equal(g.save.first.lead,12);
  g.click('again');assert(g.finish(2,85));assert.equal(g.save.first,null);
  assert.deepEqual(g.save.results[n],{time:168,lead:14,best:168,won:true,led86:true,...(n===21?{lastLead86:2}:{})});
  g=game(g.save);g.night.resume();assert.equal(g.scene.part,'post');
  assert.equal(g.scene.lead,n===21?2:14);g.scene.onDone();assert.equal(g.save.done,n)
 }
});

test('Watching earlier scenes is read-only. Reracing only improves the best time and keeps the live checkpoint',()=>{
 const g=game({done:20,choices:{5:'tak',13:'man',20:'snow'},results:{14:{time:180,best:175,lead:1,won:true}},
  checkpoint:{n:21,part:'grid',frame:0},first:{n:21,time:125,lead:2}});
 const initial=g.night.state();
 for(let n=0;n<=20;n++){
  g.night.go(n);assert.equal(g.scene.part,'pre');g.scene.onChoice('ting');g.scene.onDone();
  if(n!==20){assert.equal(g.scene.part,'post');g.scene.onChoice('ken');g.scene.onDone()}
  assert.equal(g.screen,'story29');assert.equal(g.writes,0);assert.equal(g.races.length,0)
 }
 for(const time of [95,80,90]){
  g.night.go(14,true,true);assert(g.finish(1,time));g.click('continue');assert(g.finish(1,time));g.click('continue');
  g.scene.onDone();
  initial.results[14].best=Math.min(initial.results[14].best,time*2);
  assert.deepEqual(g.night.state(),initial);assert.equal(g.reports,0)
 }
});
