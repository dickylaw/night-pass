// Exercise the live road sampler, race step and car constraints. The
// scenario starts are scripted, no position/speed edits during a race.
const test=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i,a);
 return src.slice(i,j)
}
const {fo,l3,X2,counter70,guard61}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';return {fo,l3,X2,counter70,guard61}'
)({getItem:()=>null,setItem(){assert.fail('save')}},{sim14:false});

function scene(side=1,habit='charge'){
 const points=Array.from({length:100},()=>({w:2.8,k:0,y:0}));
 const style={level:4,kind:4,pilot30:{habit},braking:0};
 const duel={track:{points},race608:{read:.34},style,lockedUntil:0,regroup:0};
 const ai={duel,side:-side};
 const car={s:60,x:0,v:20,lateral:0};
 const front={s:72,x:0,v:20,lateral:0,spec:{grip:10}};
 return {ai,duel,points,car,front,aim:(at=4)=>counter70(ai,car,front,points[30],at)}
}
for(const side of [-1,1]){
 test('Read a fast entry before the leader drifts wide, side '+side,()=>{
  const {ai,points,front,car,aim}=scene(side);
  assert.equal(aim(),0);
  points[40].k=.04*side;
  assert.equal(front.lateral,0);
  assert.equal(guard61(ai,car,front)>0,true);
  assert(side*aim()>1.4);
  assert.equal(ai.side,side);
  const before={...front};
  front.v=13;
  assert.equal(aim(),0);
  Object.assign(front,before,{brake:1});
  assert.equal(aim(),0)
 });

 test('A block changes the attack once, never across overlapping cars, side '+side,()=>{
  const {ai,front,car,points,aim,duel}=scene(side,'switch');
  for(const p of points)p.w=3.9;
  front.lateral=-side*1.5;
  assert(side*aim()>1.4);
  assert.equal(ai.side,side);
  front.lateral=side*1.5;
  assert.equal(aim(4.1),0);
  assert.equal(ai.side,side);
  assert(side*aim(4.5)<-1.4);
  front.lateral=-side*1.5;
  car.x=-side;
  front.s=65;
  assert.equal(aim(6),0);
  duel.overlap=true;
  front.s=65.4;
  assert.equal(aim(6),0);
  assert.equal(ai.side,-side)
 })
}
test('A charger prepares earlier than a steady driver at the same opening',()=>{
 const setup=habit=>{
  const state=scene(1,habit);
  for(let k=43;k<state.points.length;k++)state.points[k].w=3.8;
  return state
 };
 const bold=setup('charge'),patient=setup('steady');
 assert(Math.abs(bold.aim())>1.4);
 assert.equal(patient.aim(),0);
 patient.front.s+=5;patient.car.s+=5;
 assert(Math.abs(patient.aim())>1.4);
 for(const level of [1,2]){
  bold.duel.style.level=level;
  assert.equal(bold.aim(),0)
 }
 bold.duel.style.level=4;
 delete bold.duel.race608;
 assert.equal(bold.aim(),0)
});

for(const [name,route,start] of [['Fei Ngo Shan',2,1470],['Peak',3,125]])
 for(const rain of [false,true])test(name+' passes a slower leader in open space, wet='+rain,()=>{
  const road=l3(route,false);
  const race=fo(road,{ai:4,rival:1,car:0,rain,assist:true,race608:'duel'});
  const {p,bot}=race;
  Object.assign(p,{s:start,x:0,v:14});
  Object.assign(bot,{s:start-10,x:0,v:16});
  let closest=Infinity,approach=0;
  for(let frame=0;frame<480&&bot.s-p.s<8;frame++){
   const steer=X2(road,p.s).k*p.v*p.v/p.spec.grip-.55*p.x-.11*p.lateral;
   race.step(1/60,{throttle:Number(p.v<15),steer,brake:0,hand:false});
   if(Math.abs(p.s-bot.s)<4.6)closest=Math.min(closest,Math.abs(p.x-bot.x));
   if(bot.s<1500)approach=Math.max(approach,Math.abs(bot.x))
  }
  if(route===2)assert(approach>.8,'set up before the first passing zone');
  assert(bot.s-p.s>=8);
  assert(closest>2.1&&Number.isFinite(closest));
  assert.equal(p.hit+bot.hit,0)
 });

test('Only show a switch when the driver actually reaches the other lane',()=>{
 const {points,front,car,aim}=scene(1,'switch');
 for(const p of points)p.w=3.9;
 Object.assign(front,{x:.5,lateral:-3});
 assert(aim()>1.4);
 assert(!car.cutback22);
 Object.assign(front,{x:0,lateral:0});
 car.x=1.8;
 assert(aim(5)>1.4);
 assert.equal(car.tactic,'attack');
 assert.equal(car.laneSide,1);
 assert.equal(car.cutback22,1)
});

test('Peak grid start: take back the lead after a wide exit without a speed override',()=>{
 const road=l3(3,false);
 const race=fo(road,{ai:4,rival:1,car:0,assist:true,race608:'duel'});
 const {p,bot}=race;
 let led=false,passed=false;
 for(let frame=0;frame<60*32&&!passed;frame++){
  const turn=X2(road,p.s).k*p.v*p.v/p.spec.grip-.55*p.x-.11*p.lateral;
  race.step(1/60,{steer:Math.abs(turn)<.08?0:Math.sign(turn),throttle:1,brake:0,hand:false});
  if(p.s-bot.s>10)led=true;
  if(led&&p.hit&&bot.s-p.s>8)passed=true
 }
 assert(passed);
 assert(bot.hit<=1)
});
