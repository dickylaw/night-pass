const test=require('node:test'),assert=require('node:assert/strict');
const {game,slice,read}=require('./story80-fixture.cjs');

test('Every pre- and post-race chapter restores the exact frame. Restart discards that checkpoint, not a completed chapter',()=>{
 for(const ch of game().night.chapters)for(const part of ['pre','post']){
  if(!ch[part].length)continue;
  const n=ch.n,frame=ch[part].length-1;
  const g=game({done:n-1,checkpoint:{n,part,frame},choices:{5:'ken',13:'man',20:'ting'}});
  g.night.resume();assert.equal(g.scene.start,frame);assert.equal(g.scene.part,part);
  const old=g.scene;old.onBack();assert.equal(g.screen,'story29');
  g.click('restart');assert.equal(g.scene.part,'pre');assert.equal(g.scene.start,0);
  old.onFrame(frame);old.onDone();
  assert.deepEqual(g.save.checkpoint,{n,part:'pre',frame:0});assert.equal(g.save.done,n-1)
 }
});

test('The first ride, timed test, pursuit and escort use their actual goals including the boundary values',()=>{
 for(const [n,lead,time,escort,expected] of [
  [0,-30,100,0,true],[10,-30,100,0,true],[17,-30,100,0,false],[17,0,100,0,false],[17,.001,100,0,true],
  [1,-3,90,0,true],[13,-3,100,0,true],[1,-3.001,100,0,false],[13,-3.001,100,0,false],
  [5,2,100,{complete:false,loss:'behind'},false],[5,-2,100,{complete:true,gap:10},false],[5,2,100,{complete:true,gap:45},true],[6,0,175,0,false],[6,0,174.999,0,true],
  [7,0,100,0,false],[7,.001,100,0,true]]){
  const g=game({done:n-1});g.night.resume();g.scene.onDone();
  assert.equal(g.finish(lead,time,escort),expected,'CH '+n+' lead '+lead);
  assert.equal(g.save.checkpoint.part,expected?'post':'grid');
  assert.equal(Boolean(g.save.results[n]),expected)
 }
 const g=game({done:4});g.night.resume();g.scene.onDone();
 const r={time:10,p:{s:410,v:20},bot:{s:400,v:20},escort91:{start:440}};
 const tick=()=>g.night.observe(r,{length:1000},{chapter80:5});
 tick();assert.match(g.goal.textContent,/距護航 30 m/);
 r.p.s=440;r.bot.s=420;r.escort91.active=true;
 tick();assert.match(g.goal.textContent,/護航　領先 20 m/);
 r.p.s=999;r.bot.s=962;tick();assert.match(g.goal.textContent,/收油/);
 r.escort91.loss='behind';tick();assert.match(g.goal.textContent,/失敗/)
});

test('Release physics reaches the upper gate and full return under both wear settings',()=>{
 const src=read('night.js');
 const make=new Function('localStorage','W1',slice(src,'var ho=','function tQ(')+';const '+
  slice(src,'V3=[[',',_A=[{name:')+';return {l3,fo,j6,z6,X2};');
 for(const sim14 of [false,true]){
  const s=make({getItem(){return null},setItem(){assert.fail('unexpected write')}},{sim14});
  const upper=s.l3(5,false),road=s.l3(0,false);
  assert.equal(upper.length,1976);assert.equal(road.length,8178);
  for(const [track,start] of [[upper,0],[road,0],[road,upper.length]]){
   const race=s.fo(track,{car:sim14?5:0,ai:0,rain:false});
   race.p.s=start;
   const pilot=s.j6(track,race.p,2,false);
   for(let f=0;f<36000&&!race.done;f++)
    race.step(1/60,s.z6(pilot,race.p,null,s.X2(track,race.p.s),race.time));
   assert(race.done&&Number.isFinite(race.time)&&race.p.s>=track.length-.01);
   assert.equal(race.bot,null)
  }
 }
});
