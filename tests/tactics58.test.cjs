const {test}=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(from,to){
 const a=src.indexOf(from),b=src.indexOf(to,a+1);
 assert.ok(a>=0&&b>a,from);
 return src.slice(a,b)
}
const writes=[];
const game=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';return {l3,fo,j6,z6,X2,Y4,Hh,fight58,observe58,sampleGap58,chart58}')(
 {getItem:()=>null,setItem:(k,v)=>writes.push(k)},{sim14:false});
const drivers=Object.keys(game.Hh),road=game.l3(0,false);
assert.equal(drivers.length,10);
assert.deepEqual(drivers,['火雞哥','Vivienne','阿健','雷震','阿婷','鬼手彬','Jason','藍雪','嘉雯','小魚']);
const approach={s:3842,delta:18,v:20,closing:1,gas:.36,duration:5};
const corner={s:3725,delta:-12,v:20,pilot:true,duration:3};
const exit={s:4070,delta:-15,v:25,pilot:true,duration:4};
function scene(driver30,spec,{wet=false,hz=60,legacy=false}={}){
 const {s,delta,v,duration}=spec;
 const race=game.fo(road,{car:0,rival:1,ai:3,rain:wet,driver30,assist:true,tune:0,tactics58:legacy?null:{}});
 const {p,bot}=race;
 Object.assign(p,{x:spec.px??0,s:s+delta,v:v-(spec.closing??0),gear:3});
 Object.assign(bot,{x:spec.bx??0,s,v,gear:3});
 for(const car of [p,bot]){
  for(let i=0;i<16;i++)game.Y4(car,1/60);
  car.shift=0
 }
 const pilot=game.j6(road,p,2,wet);
 let first=null,flip=null,cover=null;
 for(let i=0;i<hz*duration;i++){
  const t=game.X2(road,p.s);
  const steer=t.k*p.v*p.v/p.spec.grip+.65*((spec.px||0)-p.x)-.12*p.lateral;
  const controls=spec.pilot?game.z6(pilot,p,null,t,race.time):{
   steer:Math.max(-1,Math.min(1,steer)),throttle:spec.gas||0,brake:spec.brake||0,hand:false
  };
  race.step(1/hz,controls);
  if(bot.tactic==='attack'){
   first??={side:bot.laneSide,time:race.time};
   if(bot.cutback22&&bot.laneSide!==first.side)flip??=race.time
  }
  if(bot.tactic==='defend')cover??=race.time;
  assert.ok(Number.isFinite(p.s+bot.s+p.x+bot.x))
 }
 return {driver30,first,flip,cover,hits:p.hit+bot.hit}
}

test('one same-car approach distinguishes a feint, a direct attack and a patient driver',()=>{
 const legacy=drivers.map(name=>scene(name,approach,{legacy:true}));
 assert.equal(legacy.filter(r=>r.flip).length,7);
 const drivers58=drivers.map(name=>scene(name,approach));
 assert.deepEqual(drivers58.filter(r=>r.flip).map(r=>r.driver30),['Vivienne']);
 assert.ok(drivers58.find(r=>r.driver30==='鬼手彬').first.time>1);
 assert.ok(drivers58.find(r=>r.driver30==='Jason').first.time<.1);
 assert.equal(drivers.map(name=>scene(name,corner,{legacy:true})).filter(r=>r.cover).length,10)
});
test('360 short encounters, including stops and overlap, are clean across 30, 60 and 120 Hz',()=>{
 const stop={s:3842,delta:28,v:25,duration:4,brake:1};
 const slow={...stop,delta:20,closing:20/3.6};
 const overlap={s:3842,delta:1,v:23,duration:2,px:-1.4,bx:1.4,gas:.7};
 let count=0;
 for(const hz of [30,60,120])for(const wet of [false,true]){
  for(const setup of [approach,corner,exit,stop,slow,overlap]){
   const rows=drivers.map(name=>scene(name,setup,{hz,wet}));count+=rows.length;
   assert.equal(rows.filter(r=>r.hits).length,0,JSON.stringify({hz,wet,setup,rows}));
   if(setup===approach)assert.deepEqual(rows.filter(r=>r.flip).map(r=>r.driver30),['Vivienne']);
   if(setup===corner||setup===exit){
    assert.ok(rows.find(r=>r.driver30==='阿健').cover);
    assert.equal(rows.find(r=>r.driver30==='阿婷').cover,null);
    assert.equal(rows.filter(r=>r.cover).length,wet?4:3)
   }
  }
 }
 assert.equal(count,360)
});
function practice(name,lead,session,hz=60,pilotLevel=3){
 const {race:r,opt}=game.fight58(road,name,lead,session,true);
 const {p,bot:b}=r;
 assert.equal(p.s-b.s,lead?18:-14);
 assert.equal(r.rival58,name);assert.equal(opt.rival,1);assert.equal(opt.car,0);
 const d=game.j6(road,p,pilotLevel,false);
 for(let i=0;i<45*hz&&!r.done;i++){
  r.step(1/hz,game.z6(d,p,null,game.X2(road,p.s),r.time));
  game.observe58(r)
 }
 assert.equal(r.done,true);
 assert.equal(p.s,4242);
 assert.ok(Number.isFinite(r.otherTime()));
 assert.equal(r.trial58.marks.length,2);
 assert.equal(r.trial58.trace.length,101);
 assert.ok(r.trial58.trace.every(Number.isFinite));
 assert.doesNotMatch(game.chart58(r.trial58),/NaN|Infinity/);
 return r
}
test('all twenty starts finish and admit a clean win without touching story, PB or rival storage',()=>{
 const before=writes.slice();
 for(const name of drivers)for(const lead of [true,false]){
  const r=practice(name,lead,{practice:true});
  const race=r.won&&!r.p.hit?r:practice(name,lead,{practice:true},60,4);
  assert.ok(race.won&&!race.p.hit,name+' '+lead);
 }
 assert.deepEqual(writes,before);
 assert.equal(road.length,8178)
});
test('reader studies rematches only for that practice role',()=>{
 const one={practice:true},two={practice:true};
 practice('嘉雯',false,one);
 assert.equal(one.memo.n,1);assert.equal(one.memo.path.length,24);
 assert.equal(practice('嘉雯',false,one).bot.reads14,1);
 assert.equal(one.memo.n,2);assert.equal(two.memo,undefined);
 practice('阿婷',true,two);assert.equal(two.memo,undefined)
});
test('formation training never acquires rival behaviour, even with conflicting options',()=>{
 const co=game.fo(game.l3(2,true),{ai:3,car:0,rival:1,driver30:'阿婷',team39:true,tow46:true,tactics58:{}});
 assert.ok(co.duo46);assert.equal(co.rival58,undefined)
});
