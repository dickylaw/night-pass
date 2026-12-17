const assert=require('node:assert/strict');
const {test}=require('node:test');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','garage-book.js'),'utf8');
// No browser, game bundle, network or real save data.
const G=require('node:vm').runInNewContext(src+'\nNightGarage603');
const copy=x=>JSON.parse(JSON.stringify(x));
const event=(extra={})=>({kind:'duel',slot:0,route:0,ms:90500,m:4310,clean:true,...extra});
const car=(owner,id=0)=>owner.history603.cars[id];
const canonical=({tune,look})=>({tune:{engine:0,tyres:0,gears:0,brakes:0,...tune},look:{plate:'',...look}});
const garage=()=>({bank:{0:[{},{}],29:[{},{}]}});

test('the rounded workshop bill is split once across changed cars and A/B setups',()=>{
 const old=garage(),next=garage(),before=copy(old);
 next.bank[0][0]={tune:{geo15:[1]}};
 next.bank[0][1]={tune:{geo15:[2]}};
 next.bank[29][1]={tune:{geo15:[3]}};
 const discount=n=>Math.round(n*.88);
 const jobs=G.changes(old,next,[0,29,0],canonical,()=>180,discount);
 assert.deepEqual(copy(jobs).map(([id,e])=>[id,e.slot,e.mask,e.cost]),
  [[0,0,16,158],[0,1,16,159],[29,1,16,158]]);
 const team={crew:2,cars:[0,29],cash:6000};
 for(const [id,e] of jobs)G.append(team,id,e);
 assert.equal(car(team).spent+car(team,29).spent,discount(3*180));
 assert.equal(car(team).mods,2);assert.equal(car(team,29).mods,1);
 assert.equal(car(team).runs,0);assert.equal(team.cash,6000);
 assert.deepEqual(old,before);
 assert.equal(G.changes(next,copy(next),[0,29],canonical,()=>assert.fail(),discount).length,0)
});

test('all twelve job categories distinguish actual changes from harmless preset differences',()=>{
 const old=garage(),next=garage();
 old.bank[0][1]={look:{plate:' HK 1 ',paint:0},tune:{engine:0,tyres:0}};
 next.bank[0][1]={tune:{tyres:0},look:{paint:0,plate:'HK 1'}};
 const keys=['engine','tyres','gears','brakes','geo15','p25','paint','wrap','rims','wing','trim','plate'];
 assert.equal(G.partNames.length,keys.length);
 for(const [i,key] of keys.entries()){
  const value=i===11?'HK 2':i===4||i===5?[1]:1;
  next.bank[29][0]={[i<6?'tune':'look']:{[key]:value}};
  const jobs=G.changes(old,next,[0,29],canonical,()=>0,x=>x);
  assert.equal(jobs.length,1);
  assert.deepEqual(copy(jobs[0]),[29,{kind:'fit',slot:0,mask:1<<i,cost:0}])
 }
});

test('free and contracted garages keep separate origins, earnings, cars and slots',()=>{
 const free={},team={crew:1,cars:[0,29],cash:8500};
 G.append(free,0,event({slot:1,win:true}));
 G.append(team,0,{kind:'sign',slot:0,crew:1,cost:0});
 G.append(team,29,{kind:'buy',slot:1,crew:1,cost:7200});
 assert.equal(G.append(team,29,{kind:'buy',slot:0,cost:999}),undefined);
 assert.equal(G.append(team,7,event()),undefined);
 assert.equal(G.append({cars:[0],crew:-1},0,event()),undefined);
 G.append(team,0,event({kind:'career',paid:2170,slot:0}));
 assert.equal(car(free).wins,1);assert.equal(car(free).first.slot,1);
 assert.equal(car(team).wins,0);assert.equal(car(team).earned,2170);
 assert.equal(car(team).origin.kind,'sign');assert.equal(car(team).first.slot,0);
 assert.equal(car(team,29).spent,7200);assert.equal(car(team,29).runs,0);
 assert.equal(team.cash,8500);
 const restored=G.normalise(copy(team.history603),[29]);
 assert.deepEqual(Object.keys(restored.cars),['29']);
 assert.deepEqual(copy(restored.cars[29]),copy(car(team,29)))
});

test('the latest twelve entries rotate without losing the purchase, first finish or first win',()=>{
 const owner={};
 G.append(owner,0,{kind:'buy',slot:0,cost:12000});
 for(let i=1;i<=18;i++)G.append(owner,0,event({ms:90000+i,win:i===2||i===6,paid:320,m:4000}));
 owner.history603=G.normalise(copy(owner.history603));
 const r=car(owner);
 assert.equal(r.log.length,12);
 assert.deepEqual(copy(r.log).map(e=>e.ms),Array.from({length:12},(_,i)=>90018-i));
 assert.equal(r.origin.cost,12000);assert.equal(r.first.ms,90001);assert.equal(r.victory.ms,90002);
 assert.deepEqual([r.runs,r.wins,r.clean,r.metres,r.earned,r.spent],[18,2,18,72000,5760,12000])
});

test('each paint unlocks once per car, with three distinct roads and a clean wet finish for gold',()=>{
 assert.equal(G.assignments.length,3);
 assert.equal(new Set(G.assignments.map(x=>x.paint)).size,3);
 for(const wet of [1,2]){
  const owner={},run=extra=>G.append(owner,0,event(extra)).medal;
  assert.equal(run({clean:false}),1);
  assert.equal(run({route:5,reverse:true}),0);
  assert.equal(run({route:1}),2);
  assert.equal(G.count(car(owner).roads),2); // Both Tai Mo Shan layouts count once.
  assert.equal(run({route:12}),0);
  assert.equal(run({route:12,weather:wet,clean:false}),0);
  assert.equal(run({route:12,weather:wet}),3);
  owner.history603=G.normalise(copy(owner.history603));
  assert.equal(G.level(car(owner)),3);
  assert.equal(run({route:1,weather:wet}),0);
  assert.equal(G.append(owner,29,event()).medal,1)
 }
});

test('career receipts supply actual net pay and objective status exactly once, independent of a win',()=>{
 for(const kind of ['career','cup','grudge','tour43']){
  const opt={car:29,route:12,reverse:true,dynamic58:true,career:4};
  if(kind!=='career')Object.assign(opt,{kind26:kind,ix26:2});
  const ticket=G.ticket('career',opt,1,true);
  const race={carLog603:{...ticket,crew:1},done:true,time:93.4567,p:{hit:0},bot:{},won:false};
  assert.equal(G.finish(race,opt,2388.2,7),undefined);
  assert.ok(!race.logged603);
  race.npClubReceipt={pay:5230,prize:1500,fee:3200,bill:320,bonus:850,ok:true};
  const [id,e]=G.finish(race,opt,2388.2,7);
  assert.deepEqual([id,e.kind,e.slot,e.crew,e.rival,e.reverse,e.weather,e.ms,e.m],
   [29,kind,1,1,7,true,2,93456,2388] // Race HUD uses floor(seconds * 1000).
  );
  assert.deepEqual([e.paid,e.met,e.win,e.clean],[5230,true,false,true]);
  assert.equal(e.round,kind==='career'?5:3);
  assert.equal(G.finish(race,opt,2388.2,7),undefined);
  const owner={crew:1,cars:[29]};
  G.append(owner,id,e);
  assert.equal(car(owner,29).earned,5230);assert.equal(car(owner,29).wins,0)
 }
});

test('only completed eligible races produce a history entry, solo runs cannot claim a win',()=>{
 const opt={car:0,route:5,rain:true};
 for(const mode of ['clock','duel','league','story','drama']){
  const race={carLog603:G.ticket(mode,opt,0,true),done:true,time:105,p:{hit:1},won:true};
  for(const patch of [{done:false},{carLog603:null},{logged603:true},{passDrill:true},{trial58:{}},
   {ns22:true},{call602:{}},{time:NaN},{time:0}]){
   assert.equal(G.finish({...race,...patch},opt,3000),undefined)
  }
  assert.equal(G.finish(race,opt,0),undefined);
  const [id,e]=G.finish(race,opt,3000);
  assert.deepEqual([id,e.slot,e.kind,e.win,e.clean,e.weather,e.paid],[0,0,mode,false,false,1,0])
 }
 for(const args of [['clock',opt,0,false],['duel',opt,2,true],['story',{car:30},0,true],['practice',opt,0,true]]){
  assert.equal(G.ticket(...args),undefined)
 }
 for(const kind26 of ['buy','sign','duel','fit']){
  assert.equal(G.ticket('career',{...opt,kind26},0,true),undefined)
 }
 for(const [kind,id] of [['buy',0],['sign',0],['duel',30]]){
  const race={carLog603:{kind,id,slot:0},p:{hit:0},done:true,time:90};
  assert.equal(G.finish(race,opt,3000),undefined);
  assert.ok(!race.logged603)
 }
});

test('malformed history and out-of-range events cannot corrupt the totals or create new cars',()=>{
 for(const raw of [null,{},'bad',{v:2,cars:{0:{runs:9}}}])assert.deepEqual(copy(G.normalise(raw)),{v:1,cars:{}});
 const invalid=[null,{},event({route:13}),event({ms:-1}),event({m:0}),event({slot:2}),
  event({kind:'unknown'}),{kind:'fit',slot:0,mask:4096}];
 const owner={};
 for(const e of invalid)assert.equal(G.append(owner,0,e),undefined);
 for(const id of [-1,1.5,30,'3'])assert.equal(G.append(owner,id,event()),undefined);
 assert.deepEqual(owner,{});
 const bad={runs:2,clean:99,wetClean:4,wins:7,metres:-50,earned:'7',spent:Infinity,roads:8192,
  origin:event(),first:{kind:'buy',slot:1},log:[...invalid,event({paid:-10,rival:11})]};
 const {cars}=G.normalise({v:1,cars:{0:bad,30:bad}}),r=cars[0];
 assert.equal(cars[30],undefined);
 assert.deepEqual([r.clean,r.wetClean,r.wins,r.metres,r.earned,r.spent,r.roads],[2,2,2,0,0,0,0]);
 assert.equal(r.origin,undefined);assert.equal(r.first,undefined);
 assert.equal(r.log.length,1);assert.equal(r.log[0].paid,0);assert.equal(r.log[0].rival,null);
 const bothLayouts=G.row({runs:3,clean:3,wetClean:1,roads:(1<<5)|3});
 assert.equal(bothLayouts.roads,3);assert.equal(G.level(bothLayouts),2);
 assert.equal(G.level(G.row({runs:2,clean:2,wetClean:1,roads:7})),2)
});

test('work orders keep bounded part codes across an export without storing a plate or free text',()=>{
 const a={},b=Array.from([2,1,0,2,222222,310,0x097773,3,2,21,123,1]);
 G.append(a,1,{kind:'fit',slot:1,mask:4095,cost:740,parts:b,plate:'PRIVATE'});
 const item=car(a,1).log[0];
 assert.deepEqual(copy(item.parts),b);
 assert.equal(item.plate,undefined);
 assert.deepEqual(copy(G.normalise(copy(a.history603))),copy(a.history603));
 const bad=copy(a.history603);bad.cars[1].log[0].parts=['UNKNOWN',-1,4,...b.slice(3)];
 assert.deepEqual(copy(G.normalise(bad).cars[1].log[0].parts.slice(0,3)),[0,0,0])
});
