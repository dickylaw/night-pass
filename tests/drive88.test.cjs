const test = require('node:test');
const assert = require('node:assert/strict');
const {game, read, slice} = require('./story80-fixture.cjs');
const source = read('night.js');
const part = (from,to) => slice(source,from,to);
const {fo,l3,O3,Y4,f8,storyPace88,clearing88} = new Function('localStorage','W1',
  part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
  ';const p0=[],vA={};' + part('for(const[A,e]of XA.entries()){const t=A+10,','function g3(A={})')+
  ';return {fo,l3,O3,Y4,f8,storyPace88,clearing88}')({getItem:()=>null,setItem(){}},{sim14:false});
const {night} = game();
const mountain = l3(0);
const start = (n,leg=1,overrides={}) => fo(mountain,{
  ...night.plan(n,leg===2?{lead:3}:null),race608:'story',...overrides
});

test('CH09 chassis changes handling only on Sho’s story car and survives replay in any chapter order',()=>{
  const fitted = start(9).p.spec;
  const stock = O3(0,1,false);
  assert.ok(fitted.grip>stock.grip && fitted.agility>stock.agility);
  assert.equal(fitted.power,stock.power);
  assert.equal(fitted.top,stock.top);
  const relay = start(14);
  assert.deepEqual(relay.p.spec,O3(1,1,true));
  assert.ok(start(14,2).p.spec.chassis88);
  const finale = start(21,2);
  assert.deepEqual(finale.bot.spec,O3(16,1,true));
  assert.deepEqual(start(17,1,{race608:'duel'}).p.spec,stock);
  assert.deepEqual(start(17,1,{you80:'ting'}).p.spec,stock);
  assert.deepEqual(start(8).p.spec,stock);
  assert.deepEqual(start(9).p.spec,fitted);
});

test('CH17 gearbox shortens shifts and intercooler improves rolling acceleration without changing top speed',()=>{
  const before = start(16).p, after = start(17).p;
  assert.equal(before.spec.top,after.spec.top);
  const ground = {k:0,w:5,grade:0,dir:1};
  const speed = (car,rpm) => {
    Object.assign(car,{gear:3,v:25,shift:0,rpm});
    f8(car,{throttle:1},ground,1/120,false,false,false);
    return car.v;
  };
  assert.equal(speed(before,2300),speed(after,2300));
  assert.ok(speed(after,5300)>speed(before,5300));
  for(const car of [before,after]){
    car.gear=2;car.v=25;Y4(car,1/120);
    assert.equal(car.gear,3);
  }
  assert.ok(after.shift>0&&after.shift<before.shift);
});

test('CH21 plans a more aggressive second leg without raising the rival car’s physical limits',()=>{
  const a={},b={};
  storyPace88(a,21,1);storyPace88(b,21,2);
  assert.ok(b.read>a.read && b.brake>a.brake && b.limit>a.limit);
  assert.deepEqual(start(21,1).bot.spec,start(21,2).bot.spec);
});

test('Only story pursuits use the advertised grid gap, at rest with an untouched race clock',()=>{
  for (const [n,meters] of [[1,28],[13,44],[18,30]]) {
    const g=game({done:n-1});
    g.night.resume();g.scene.onDone();
    assert.ok(g.html.includes(meters+' 米起步'));
    const race=start(n);
    assert.deepEqual([race.p.s,race.bot.s,race.bot.v,race.time],[0,meters,0,0]);
    assert.equal(start(n,1,{race608:'duel'}).bot.s,0);
  }
  assert.equal(start(21,2,{gridLead91:30}).bot.s,0);
  assert.equal(start(5).bot.s,0);
});
test('Story pace choices only change target driving, not the car; partners keep their own pace',()=>{
  const unchanged={limit:140,grip:.808,power:.99,brake:8.1,delay:.175,read:.09};
  for(const n of [5,10]) {
    const p={...unchanged};
    storyPace88(p,n,1);
    assert.deepEqual(p,unchanged);
  }
  const early={},late={};
  storyPace88(early,0,1);storyPace88(late,21,2);
  assert.ok(late.read>early.read&&late.brake>early.brake&&late.delay<early.delay);
  assert.deepEqual(start(8).bot.spec,start(8,1,{race608:'duel'}).bot.spec);
  assert.equal(night.plan(8).ai,night.plan(11).ai);
});
test('The storm eases only on the return leg, both cars retain wet grip, replay follows position',()=>{
  const o=night.plan(21,{lead:1}),r=start(21,2);
  assert.equal(start(21,1).sky88,undefined);
  assert.equal(start(7).sky88,undefined);
  assert.equal(r.weather58,undefined); // Separate from dynamic-tyre mode
  const grip=()=>[r.p.spec.grip,r.bot.spec.grip];
  const startGrip=grip();
  const replay = new Function('O1','B0','clearing88',
    part('function replayWeather58(', 'function FU(')+';return replayWeather58')(o,mountain,clearing88);
  let rain=1,dawn=0;
  for(let i=0;i<=10;i++){
    r.p.s=mountain.length*i/10;
    r.step(1/120,{brake:1});
    assert.ok(r.sky88.rain<=rain && r.sky88.dawn88>=dawn);
    assert.equal(r.sky88.wet,1);
    assert.deepEqual(grip(),startGrip);
    assert.deepEqual(replay({},{p:{s:r.p.s}}).weather58,r.sky88);
    rain=r.sky88.rain;dawn=r.sky88.dawn88;
  }
  assert.ok(rain>0&&rain<.1);
  assert.equal(dawn,1);
  assert.equal(replay({},{p:{s:0}}).weather58.rain,1);
});
