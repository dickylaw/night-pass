// Race the shipped physics at the normal 120 Hz internal step. Only the
// inputs are scripted. No rendering, speed overrides or player save required.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
function part(first,next){
 const i=src.indexOf(first),j=src.indexOf(next,i+first.length);
 assert(i>=0&&j>i,first);
 return src.slice(i,j)
}
const {fo,l3,j6,z6,X2,pace608}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';return {fo,l3,j6,z6,X2,pace608}')({getItem:()=>null,setItem(){}},{sim14:false});
const upper=l3(5,false);
function run(opts,style,hz=60){
 const r=fo(upper,{car:0,tune:0,rival:1,assist:true,...opts});
 const p=r.p,b=r.bot,pilot=j6(upper,p,2,false);
 for(let i=0;i<200*hz&&!r.done;i++){
  const curve=X2(upper,p.s);
  const turn=curve.k*p.v*p.v/p.spec.grip-.55*p.x-.11*p.lateral;
  const steer=style==='keys'&&Math.abs(turn)>=.08?Math.sign(turn):0;
  const u=style==='learner'?z6(pilot,p,null,curve,r.time):
   {steer,throttle:style==='park'?0:1,brake:style==='park'?1:0,hand:false};
  r.step(1/hz,u);
  if(style==='park'&&b.finishTime!=null)break
 }
 if(style==='park'){
  assert(b.finishTime>0);assert.equal(b.hit,0);return b.finishTime
 }
 assert(r.done);
 return {win:r.won,lead:r.otherTime()-r.time,hits:p.hit+b.hit}
}
test('CH02 needs steering but a clean novice line still beats Ting',()=>{
 const opts={race608:'story',driver30:'阿婷',ai:1,tactics58:{story:true}};
 assert(!run(opts,'straight').win);
 const novice=run(opts,'learner');
 assert(novice.win&&novice.hits===0,JSON.stringify(novice))
});
test('Tai Mo Shan upper: full throttle is a close contest on advanced and loses on ace',()=>{
 const advanced=run({race608:'duel',ai:2},'keys');
 assert(Math.abs(advanced.lead)<4,JSON.stringify(advanced));
 assert(!run({race608:'duel',ai:4},'keys').win)
});
test('the four grids are ordered without the player moving, even in the rain',()=>{
 for(const rain of [false,true]){
  const times=[1,2,3,4].map(ai=>run({race608:'duel',ai,rain},'park'));
  for(let i=1;i<4;i++)assert(times[i]<times[i-1],times)
 }
});
test('formation, drills, private events and solo modes retain their original pacing',()=>{
 assert.match(src,/fo\(B0,\{\.\.\.O1,race608:kA\?"":c0\}\)/);
 for(const mode of ['','clock','read58','tandem57','side604','career','test'])assert.equal(pace608(mode,3,false),null);
 for(const more of [{team39:true,tow46:true},{tactics58:{practice:true}},{tactics58:{call602:true}}]){
  const opts={ai:3,driver30:'阿婷',rival:1,...more};
  const a=fo(upper,opts),b=fo(upper,{...opts,race608:'story'});
  assert.equal(a.estimate22(),b.estimate22());
  for(let i=0;i<600;i++)for(const r of [a,b])r.step(1/60,{throttle:.8});
  assert.deepEqual([a.bot.s,a.bot.v,a.bot.x],[b.bot.s,b.bot.v,b.bot.x])
 }
});
test('race targets respect car limits and are independent of player parts',()=>{
 for(const mode of ['story','drama','league','duel']){
  const opts={ai:2,rival:1};
  const old=fo(upper,opts),stock=fo(upper,{...opts,race608:mode});
  const tuned=fo(upper,{...opts,race608:mode,car:3,tune:{engine:2,tyres:1}});
  assert.deepEqual(stock.p.spec,old.p.spec);
  assert.deepEqual(stock.bot.spec,old.bot.spec);
  assert.equal(stock.estimate22(),tuned.estimate22());
  assert(stock.estimate22()<old.estimate22())
 }
});

test('Crown events use league attack profiles and other career events stay on their original pace',()=>{
 for(const wet of [false,true])for(const level of [2,3,4]){
  const profile=pace608('career',level,wet,'crown72');
  assert.deepEqual(profile,pace608('league',level,wet));
  assert(profile.read>0);
  assert.equal(pace608('career',level,wet,'grudge'),null)
 }
 assert(src.includes('c.duel.race608=pace608(race608,n,o,kind26)'))
});
