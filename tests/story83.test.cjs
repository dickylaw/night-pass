const test=require('node:test'),assert=require('node:assert/strict');
const {game,film,read,slice}=require('./story80-fixture.cjs');
const road={length:1000};
function start(n,data={},overrides){
 const g=game({done:n-1,...data},overrides);
 g.night.resume();g.scene.onDone();g.click('drive');
 return g
}
function finish(g,{time=100,lead=2,hit=0,...other}={}){
 const r={time,p:{hit},bot:{},otherTime:()=>time+lead,...other};
 g.night.finish(r,g.opt);
 return r
}

test('First drive explains each throttle mode and the grid uses the full-resolution base outfit',()=>{
 const g=game();
 g.night.resume();g.scene.onDone();
 assert.match(g.html,/左手輕按轉向/);assert.match(g.html,/右手上推加速，下拉煞車/);
 g.click('auto');assert.match(g.html,/自動加速/);assert.doesNotMatch(g.html,/上推加速/);
 assert.match(g.html,/np80\/dialogue\/ting\/hero\.webp/);
 for(const id of Object.keys(g.night.roster)){
  assert.equal(g.night.portrait(id),'./assets/np85/icons/'+id+'-serious.webp');
  assert.equal(g.night.portrait(id,true),'./assets/np85/icons/'+id+'-smile.webp');
 }
});

test('CH05 cannot bank five seconds or recover a lost lead at the finish',()=>{
 const g=start(5);
 assert.equal(finish(g,{near80:60,lead:3}).won,false);
 assert.doesNotMatch(g.html,/護航成功|data-np80="continue"/);
 const k=start(5);
 assert.equal(finish(k,{lead:3,escort91:{complete:false,loss:'far',lostAt:2240}}).won,false);
 assert.match(k.html,/拋離超過 45 米.*2240 米/);
 assert.equal(k.save.checkpoint.part,'grid');
 assert.equal(k.save.results[5],undefined);
});

test('CH05 uses clipped physics ticks at the wet patch and finish, independent of rendering',()=>{
 const src=read('night.js'),api=new Function(slice(src,'function escortStep91(', 'function fo(A,')+';return escortStep91')();
 const track=()=>({start:440}),step=(run,p0,b0,p1,b1)=>api(run,p0,b0,p1,b1,1000);
 const ok=track();step(ok,200,0,420,350);assert.equal(ok.active,undefined);
 step(ok,420,350,460,440); // gap at first crossing is exactly 45
 assert.ok(ok.active);assert.equal(ok.loss,undefined);
 step(ok,460,440,980,960);assert.equal(ok.complete,undefined);
 step(ok,980,960,1020,960); // legal at 1000, illegal after the finish
 assert.equal(ok.complete,true);assert.equal(ok.gap,40);
 const late=track();step(late,420,400,460,500);assert.equal(late.loss,'behind');
 const caught=track();step(caught,440,418,600,600);assert.equal(caught.loss,'behind');
 step(caught,600,600,1000,987);assert.ok(!caught.complete);assert.equal(caught.lostAt,160);
 const wide=track();step(wide,439,392,441,395);assert.equal(wide.loss,'far');
 const short=track();step(short,440,420,999,953.99);assert.equal(short.loss,'far');
 const tied=track();step(tied,998,997,1002,1003);assert.equal(tied.loss,'behind');
 const g=start(5);assert.equal(finish(g,{lead:1,escort91:ok}).won,true);
 assert.match(g.html,/全段護航成功/);
});

test('CH01 and CH13 interpolate the shared split and give an exact deficit at the line',()=>{
 for(const n of [1,13]){
  const g=start(n),r={p:{},bot:{}};
  for(const [t,p,b] of [[0,0,0],[4,40,80],[6,60,120]]){
   r.time=t;r.p.s=p;r.bot.s=b;g.night.observe(r,road,g.opt)
  }
  // The cars reached 50 m at 5 s and 2.5 s respectively.
  assert.match(g.goal.textContent,/50 m　落後 2\.50 \/ 3 秒/);
  r.bot.finishTime=62;r.time=63;g.night.observe(r,road,g.opt);
  assert.match(g.goal.textContent,/衝線倒數　2\.0 秒/);
  assert.equal(finish(g,{lead:-3.001}).won,false);
  assert.match(g.html,/落後 3\.001 秒　限差 3 秒　超出 0\.001 秒/);
  g.click('again');g.click('drive');
  assert.equal(finish(g,{lead:-3}).won,true);assert.match(g.html,/落後 3\.00 秒　限差 3 秒/)
 }
});

test('The CH10 camera needs moving cars side by side, then a continuous second for the perfect shot',()=>{
 for(const hz of [30,60,120]){
  const g=start(10);
  const r={p:{s:260,x:-1,v:20},bot:{s:260,x:1,v:21},time:0};
  function drive(frames=1){
   for(let i=0;i<frames;i++){r.time+=1/hz;g.night.observe(r,road,g.opt)}
  }
  drive();assert.equal(r.photo83,0);assert.match(g.goal.textContent,/距離影相區/);
  r.p.s=370;r.bot.s=366;r.bot.x=-1;
  drive();assert.equal(r.photo83,0); // Same lane.
  r.bot.x=1;r.bot.v=0;drive();assert.equal(r.photo83,0);
  r.bot.v=22;r.p.impact=.1;drive();assert.equal(r.photo83,0);
  r.p.impact=0;r.bot.s=363;drive();assert.equal(r.photo83,0);
  r.bot.s=364;drive();assert.equal(r.photo83,1);
  r.bot.s=367;drive(hz);assert.equal(r.photo83,1);
  r.bot.s=366;drive();r.bot.s=367;drive(hz);assert.equal(r.photo83,1);
  drive();assert.equal(r.photo83,2);assert.match(g.goal.textContent,/完美合照/);
  r.p.s=700;r.bot.s=650;drive();assert.equal(r.photo83,2)
 }
});

test('Every CH10 outcome continues the story. The souvenir, rewind and saved result agree',()=>{
 for(const [photo83,caption,asset] of [[0,'雨地倒影','np85/rain'],[1,'雙燈入鏡','np80/cg10gift'],[2,'完美合照','np85/perfect']]){
  const g=start(10);
  const r=finish(g,{lead:-22,photo83});
  assert.equal(r.won,true);assert.ok(g.html.includes(caption));
  assert.match(g.html,/再影一次/);assert.match(g.html,/繼續劇情/);
  const restored=game(g.save);restored.night.resume();
  assert.equal(restored.scene.photo83,photo83);
  assert.equal(restored.scene.result83.photo83,photo83);
  const f=film({n:10,part:'post',photo83});
  assert.equal(f.find('.s80plate').dataset.photo,'np80/cg10film');
  for(let i=0;i<5;i++)f.cmd('next');
  assert.equal(f.shot(),14);assert.equal(f.find('.s80plate').dataset.photo,asset);
  const words=f.line();
  if(photo83===0)assert.match(words,/雨地/);
  if(photo83===2)assert.match(words,/油站/);
  f.cmd('prev');f.cmd('next');assert.equal(f.line(),words);
  assert.equal(f.find('.s80plate').dataset.photo,asset);f.dispose();
  restored.scene.onDone();assert.equal(restored.save.done,10);
  restored.night.book(10);assert.ok(restored.html.includes(caption));
 }
});

test('Retries keep photo and clean achievements without replacing a first result or a later checkpoint',()=>{
 const first=start(10);
 finish(first,{time:90,photo83:0,hit:1});
 first.click('again');first.click('drive');finish(first,{time:95,photo83:1,hit:1});
 first.click('continue');assert.equal(first.scene.photo83,1);first.scene.onDone();
 const checkpoint={n:14,part:'grid',frame:0},leg={n:14,time:91,lead:2,clean83:true};
 const saved={...first.save,done:13,checkpoint,first:leg};
 let reports=0;
 const g=game(saved,{people:()=>[g.save.results[10].photo83],report:v=>{assert.deepEqual(v,[1]);reports++}});
 for(const [grade,time,hit] of [[2,101,0],[0,85,1],[2,90,0]]){
  g.night.go(10,true,true);g.click('drive');
  finish(g,{photo83:grade,time,hit});
  if(grade===0){
   assert.match(g.html,/相簿保留完美合照/);
   g.click('continue');assert.equal(g.scene.photo83,0);g.scene.onDone()
  }else g.click('exit');
  assert.equal(reports,1);
  const state=g.night.state();
  assert.deepEqual(state.checkpoint,checkpoint);assert.deepEqual(state.first,leg);
  assert.equal(state.results[10].time,90);
  assert.equal(state.results[10].photo83,2);assert.equal(state.results[10].clean83,true)
 }
 assert.equal(g.save.results[10].best,85);
 g.night.go(10);g.scene.onDone();assert.equal(g.scene.photo83,2);g.scene.onDone();
 // An R80 completion without a grade had already seen the two-car shot.
 const old=game({done:10,results:{10:{time:99,lead:1,won:true}}});
 old.night.go(10,true,true);old.click('drive');finish(old,{photo83:0,hit:1});
 assert.equal(old.save.results[10].photo83,1)
});

test('Zero contact is awarded only when both legs are clean, even across a reload',()=>{
 for(const n of [14,21])for(const [first,second] of [[0,0],[1,0],[0,1]]){
  const g=start(n);
  finish(g,{hit:first});
  const resume=game(g.save);resume.night.resume();resume.click('drive');
  finish(resume,{hit:second});
  assert.equal(!!resume.save.results[n].clean83,first+second===0);
  assert.equal(resume.save.first,null)
 }
 const {normalize}=game().night;
 const row={time:80,lead:1,won:true,photo83:2,clean83:true};
 for(const bad of [-1,3,1.5,'2',[],true]){
  const data=normalize({done:10,results:{8:row,10:{...row,photo83:bad,clean83:'true'}}});
  assert.equal(data.results[8].photo83,undefined);
  assert.equal(data.results[10].photo83,undefined);
  assert.equal(data.results[10].clean83,undefined)
 }
});

test('Choices affect the next race HUD and relay handover',()=>{
 for(const id of ['ken','tak']){
  const g=start(6,{choices:{5:id}});
  g.night.observe({p:{s:42},time:2},{length:4200},g.opt);
  assert.match(g.goal.textContent,id==='ken'?/阿健　需平均 87 km\/h/:/德叔　較均速/)
 }
 for(const id of ['ting','man']){
  const g=start(14,{choices:{13:id}});
  g.night.observe({p:{s:1},bot:{s:20},time:2},road,g.opt);
  assert.match(g.goal.textContent,id==='ting'?/阿婷　追近對手 19 m/:/嘉雯　每 50 米報時/);
  finish(g,{lead:1.24});
  assert.match(g.html,id==='ting'?/你親口叫我跑頭棒/:/阿婷領先 1\.24 秒/)
 }
});

test('Radio uses the measured grade and waits through heavy braking or steering unless urgent',()=>{
 const scripts=new Function(read('scenes80.js')+';return Scenes80')();
 const api=new Function('Night80',read('race-radio.js')+';return NightRadio606')(scripts);
 for(const [grade,phrase] of [[0,/倒影/],[1,/紅白兩道/],[2,/成秒/]]){
  const r={p:{s:420,x:0},bot:{s:420,x:0},photo83:grade};
  const c=api.controller({mode:'story',chapter80:10,end:1000},r);
  const shot=c.tick(32);
  if(grade===2){assert.match(shot.text,phrase);continue}
  assert.equal(shot,null);r.p.s=630;r.p.brake=.9;
  assert.equal(c.tick(40),null);r.p.brake=0;r.p.steer=-.8;
  assert.equal(c.tick(41),null);r.p.steer=.1;
  assert.match(c.tick(42).text,phrase);
 }
 const r={p:{s:445,brake:1},bot:{s:420}};
 const call=api.controller({mode:'story',chapter80:5,end:1000},r).tick(32);
 assert.equal(call.tag,'護航');
 assert.match(call.text,/甩尾/);
 assert.match(api.portrait(call)[0],/-worry$/)
});

test('Radio callbacks are local to the save and never rewrite another playthrough’s script',()=>{
 const scripts=new Function(read('scenes80.js')+';return Scenes80')();
 const rows=JSON.stringify(scripts.chapters);
 const api=new Function('Night80',read('race-radio.js')+';return NightRadio606')(scripts);
 for(const [a,b] of [['ken','man'],['tak','ting']]){
  scripts.state=()=>({choices:{5:a,13:b},results:{1:{won:true,lead:a==='ken'?1:-1}}});
  const messages=n=>api.controller({mode:'story',chapter80:n,leg80:1,end:1000},{p:{s:10},bot:n===6?null:{s:30}}).script.rows;
  assert.equal(messages(6)[0].id,a);
  assert.equal(messages(14)[1].id,b);
  assert.match(messages(2)[0].words,a==='ken'?/快過嘉雯/:/跟得貼嘉雯/);
 }
 assert.equal(JSON.stringify(scripts.chapters),rows)
});

test('A repeat from the first finish page reacts to this attempt while protecting the earlier photo',()=>{
 const g=start(10);
 finish(g,{photo83:2});
 g.click('again');g.click('drive');
 finish(g,{photo83:0,hit:1});
 assert.match(g.html,/相簿保留完美合照/);
 g.click('continue');
 assert.equal(g.scene.photo83,0);
 assert.equal(g.scene.result83.clean83,false);
 assert.equal(g.save.results[10].photo83,2);
 assert.equal(g.save.results[10].clean83,true);
 g.scene.onDone();
 g.night.go(10);g.scene.onDone();
 assert.equal(g.scene.photo83,2)
});

test('The last photograph and the close finish follow the actual events, including a restored run',()=>{
 const final=cfg=>film({n:21,part:'post',...cfg});
 for(const [lead,line] of [[.23,/兩副引擎/],[1.4,/後視鏡/],[4,/幾秒/]]){
  const f=final({lead,results83:{10:{photo83:2}}});
  assert.match(f.line(),line);
  for(let i=0;i<5;i++)f.cmd('next');
  assert.match(f.line(),/兩對尾燈/);
  f.dispose()
 }
 const legacy=final({});
 for(let i=0;i<5;i++)legacy.cmd('next');
 assert.doesNotMatch(legacy.line(),/兩對尾燈/);
 legacy.dispose()
});
