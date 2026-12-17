// Constant-speed cornering rig. Re-establish the same entry speed before
// each tick to separate axle-load response from the effect of slowing down.
const test=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(first,last){
 const i=src.indexOf(first),j=src.indexOf(last,i+1);
 assert(i>=0&&j>i,first);
 return src.slice(i,j)
}
const {f8,w8,O3,fo,l3,qh,Y4,guard61}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';for(const {top,power,grip,agility} of XA)Q8.push({top,power,grip,agility});return {f8,w8,O3,fo,l3,qh,Y4,guard61}'
)({getItem:()=>null,setItem(){assert.fail('save')}},{sim14:false});
function hold(car,rain,assist,side,throttle,brake){
 const p=w8(0,O3(car,0,rain)),v=23;
 Object.assign(p,{steer:side,gear:3,rpm:5100});
 const road={w:20,k:.95*side*p.spec.grip/(v*v),grade:0};
 for(let i=0;i<60;i++){
  p.v=v;
  f8(p,{steer:side,throttle,brake,hand:false},road,1/120,rain,assist,false)
 }
 assert.equal(p.hit,0);
 return p
}
test('trail braking loads the front and improves turn-in until hard braking saturates it',()=>{
 for(const rain of [false,true])for(const assist of [true,false])for(let car=0;car<30;car++){
  const [on,coast,trail,hard]=[[1,0],[0,0],[0,.3],[0,1]].map(([t,b])=>hold(car,rain,assist,1,t,b));
  assert(on.frontLoad<coast.frontLoad&&coast.frontLoad<trail.frontLoad&&trail.frontLoad<hard.frontLoad);
  assert(trail.lateral>coast.lateral&&coast.lateral>hard.lateral);
  assert(hard.brakeSlip>trail.brakeSlip);
  const left=hold(car,rain,assist,-1,0,.3);
  assert(Math.abs(left.lateral+trail.lateral)<1e-9);
  assert(Math.abs(left.yaw+trail.yaw)<1e-9)
 }
});
test('loaded front drive pushes wide, AWD stays intermediate and rear drive rotates',()=>{
 for(const rain of [false,true])for(const assist of [true,false]){
  const [rear,four,front]=[0,2,3].map(id=>hold(id,rain,assist,1,1,0));
  assert.deepEqual([rear,four,front].map(p=>p.spec.layout),['FR','AWD','FF']);
  assert(rear.lateral>four.lateral&&four.lateral>front.lateral);
  assert(rear.yaw>four.yaw&&four.yaw>front.yaw)
 }
});

test('rail contact respects incidence, repeated pressure and throttle recovery on both sides',()=>{
 const ref={k:0,w:3.75,grade:0}
 function crash(speed,side,normal,id=0,hz=120) {
  let p=w8((ref.w-.985)*side,O3(id,0,false));
  Object.assign(p,{v:speed,lateral:normal*side,gear:3,rpm:5300,speed:speed*3.6});
  qh(p,ref,1/hz)
  return p
 }
 for(const side of [-1,1]) {
  for (const speed of [1,2.99,3,3.01,4,7,11,17,27,37]) {
   const values=[]
   for (let i=-5;i<=36;i++) {
    const normal=i*.01*speed,p=crash(speed,side,normal);
    assert(p.v>0&&p.v<=speed&&Math.abs(p.x)<=ref.w-.99&&p.lateral*side<=0)
    if(normal<=0)assert(p.lateral*side<=normal+.0000001)
    if(speed>3&&normal>=0){if(values.length)assert(p.v<=values.at(-1)+1e-7);values.push(p.v)}
   }
  }
  for(const id of [0,1,3,7,8,9,18,29]) {
   const graze=crash(30,side,.12,id),hit=crash(30,side,6,id);
   assert(graze.v>25&&graze.v>hit.v*1.7&&Math.abs(graze.lateral)<.1);
   assert(hit.v<14.5&&Math.abs(hit.lateral)<1);
   const last=hit.v;
   for(let i=0;i<15;i++){
    hit.x=side*(ref.w-.985);hit.lateral=side*.2;
    qh(hit,ref,1/120);
   }
   assert.equal(hit.hit,1);
   assert(hit.v>last*.86)
   hit.x=0;qh(hit,ref,1/120);assert.equal(hit.rail,0)
   let s=hit.s;
   for(let i=0;i<210;i++){
    f8(hit,{steer:0,throttle:1,brake:0,hand:false},ref,1/120,false,true,false);Y4(hit,1/120)
    assert.equal(hit.throttle,1)
    assert(hit.s>s); s=hit.s
   }
   assert(hit.v>last+2.1&&hit.hit===1)
  }
 }
});

test('a short brake beats riding the barrier at the first Tai Mo Shan left, wet or dry',()=>{
 const track=l3(5,false);
 function run(rain,hz,duration){
  const r=fo(track,{assist:true,rain,car:0,tune:0,ai:0}),p=r.p;
  let at;
  for(let i=0;i<20*hz&&p.s<170;i++){
   if(at==null&&p.s>=80)at=r.time;
   const brake=at!=null&&r.time-at<duration;
   r.step(1/hz,{throttle:+!brake,brake:+brake,steer:p.s>=68&&p.s<143?-1:0,hand:false})
  }
  assert(p.s>=170);
  return {time:r.time,hit:p.hit,throttle:p.throttle}
 }
 for(const rain of [false,true])for(const hz of [30,60,120]){
  const braked=run(rain,hz,rain ? .7 : .4),gas=run(rain,hz,0);
  assert.equal(braked.hit,0);
  assert.equal(gas.hit,1);
  assert.equal(gas.throttle,1);
  assert(braked.time+.5<gas.time,JSON.stringify({rain,hz,braked,gas}))
 }
});

test('grip cues hold briefly, give contact priority and clear when the car recovers',()=>{
 const label={},meter={},clock={time:1};
 const cue=new Function('s0','z1',part('function updateCue61(','function MU(')+';return updateCue61;')(
  id=>{assert.equal(id,'npGripCue');return label},clock);
 const wide={tyreUse:1.23,lateral:1.2,steer:-.9};
 function show(seconds,car,expected){
  clock.time=seconds;
  cue(meter,car);
  assert.equal(label.textContent,expected)
 }
 show(1,wide,'推頭');
 show(1.1,{},'推頭');
 show(1.2,{impact:.5,w14:{last:{kind:'rail',strength:.2}}},'擦欄');
 show(1.3,{impact:.4,w14:{last:{kind:'rail',strength:.6}}},'撞欄');
 show(1.7,{impact:.2,w14:{last:{kind:'side',strength:.7}}},'GRIP');
 show(2,{...wide,hand:.4},'GRIP');
 show(3,{...wide,brake:.8,brakeSlip:.19},'煞滑');
 show(4,{throttle:.9,wheelSpin:.28},'空轉');
 show(0,{},'GRIP');
 assert.equal(label.className,'')
});

test('a recovering leader can close a passing gap with yaw or lateral motion',()=>{
 const pilot={duel:{race608:{read:.2},track:{points:[{k:0,y:0,w:4},{k:0,y:0,w:4}]}}};
 for(const side of [-1,1]){
  const e={x:side*2.55,s:0,v:28,yaw:0,lateral:0,spec:{brakes:11}};
  const t={x:0,s:7,v:21,spec:{grip:10},yaw:0,lateral:0,scrub61:.3};
  assert.equal(guard61(pilot,e,t),0);
  assert(guard61(pilot,e,{...t,yaw:.21*side})>0);
  assert(guard61(pilot,e,{...t,lateral:side*3.5})>0);
  const sliding={...t,lateral:side*3.5};
  assert.equal(guard61(pilot,e,{...sliding,v:30}),0);
  assert.equal(guard61(pilot,e,{...sliding,s:2}),0);
  assert.equal(guard61(pilot,e,{...sliding,scrub61:0}),0);
  assert.equal(guard61({duel:{team39:true}},e,sliding),0)
 }
});

test('leave braking room before an overspeed bend without yielding a clear lane or altering formation',()=>{
 const e={s:0,x:0,v:25},t={s:15,x:0,v:25,spec:{grip:10}};
 for(const k of [.03,-.03]){
  const track={points:[{k,y:0,w:4},{k,y:0,w:4}]};
  const duel={track,race608:{read:.18}};
  assert(guard61({duel},e,t)>0);
  assert.equal(guard61({duel},e,{...t,v:16}),0);
  assert.equal(guard61({duel},e,{...t,s:45}),0);
  assert.equal(guard61({duel},{...e,x:-2},{...t,x:2}),0);
  assert.equal(guard61({duel:{...duel,overlap:true}},e,t),0);
  assert.equal(guard61({duel:{team39:true,track}},e,t),0)
 }
});
