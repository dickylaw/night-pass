const test=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i,a);
 return src.slice(i,j)
}
const {qh,w8,O3,fo,l3,j6,X2,z6,sh}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';return {qh,w8,O3,fo,l3,j6,X2,z6,sh}'
)({getItem:()=>null,setItem(){assert.fail('unexpected write')}},{sim14:false});

for(const side of [-1,1])test('Only sustained rail pressure adds drag, side '+side,()=>{
 const road={w:3.4,k:0,grade:0},dt=1/120;
 const p=w8(0,O3(0,0,true));
 Object.assign(p,{v:28,rail:side});
 let reference=p.v;
 for(let n=0;n<180;n++){
  p.x=side*(road.w-.98);
  qh(p,road,dt);
  reference-=dt*Math.max(0,reference-7)*1.12;
  if(n<90)assert.ok(Math.abs(p.v-reference)<1e-8)
 }
 assert.ok(p.v<reference-.75);
 assert.equal(p.hit,0);
 assert.ok(p.railTime64>1.49);
 const coast=p.v;
 p.x=0;
 qh(p,road,dt);
 assert.equal(p.v,coast);
 assert.equal(p.railTime64,0);
 assert.equal(p.rail,0)
});

test('Wet Fei Ngo Shan: following the road beats a novice, holding the barrier loses',()=>{
 const course=l3(2,false);
 function finish(drive){
  const race=fo(course,{car:0,ai:1,rival:1,assist:true,rain:true,race608:'duel'});
  const {p}=race,pilot=j6(course,p,2,true);
  for(let i=0;i<120*300&&!race.done;i++){
   const input=drive?z6(pilot,p,null,X2(course,p.s),race.time):{throttle:1,steer:0,brake:0};
   race.step(1/120,input)
  }
  assert(race.done);
  return race
 }
 const coast=finish(false),clean=finish(true);
 assert.equal(coast.won,false);
 assert(coast.time-coast.otherTime()>5);
 assert(coast.bot.hit<7);
 assert.equal(clean.won,true);
 assert.equal(clean.p.hit,0);
 assert.equal(clean.bot.hit,0);
 assert(clean.time<coast.time-10)
});

test('Wet narrow pass commits to the clear side only with time to make the move',()=>{
 const road={w:2.75,y:0,k:0};
 const track={length:160,points:Array(81).fill(road),passes:[]};
 function lane(side,wet,dt,gap){
  const duel={track,intent:1,take:0,cover:0,lockedUntil:0,regroup:0,
   nextCover:0,race608:{read:0},style:{wet,kind:1,braking:0}};
  const ai={duel,side,room:new Float32Array(81).fill(1.46)};
  const car={s:28,x:.2*side,v:18,lateral:0};
  const leader={s:28+gap,x:1.4*side,v:15,lateral:0,railTime64:dt};
  const aim=sh(ai,car,leader,road,0,4);
  return {side:ai.side,aim,locked:duel.lockedUntil}
 }
 for(const side of [-1,1]){
  const open=lane(side,true,.35,12);
  assert.equal(open.side,-side);
  assert.equal(open.aim,-side*1.4);
  assert.ok(open.locked>4);
  for(const options of [[false,.35,12],[true,.1,12],[true,.35,4]]){
   assert.equal(lane(side,...options).side,side)
  }
 }
});
