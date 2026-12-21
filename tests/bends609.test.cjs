// Run the shipping integrator and Tai Mo Shan survey without a renderer.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
function part(first,next){
 const i=src.indexOf(first),j=src.indexOf(next,i+first.length);
 assert(i>=0&&j>i,first);
 return src.slice(i,j)
}
const {fo,l3,X2,f8,w8,O3,T6}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',tn=[')+
 ';const o5=[],Gi=[],zt=[],y7=[],r2=[],f9=[],r8=[],vA={},dc=["tung","lantau","taitam","repulse","taipo","paktam","luk"];'+
 part('function rm(A,e){const t=', ';var fc=()=>')+
 ';return {fo,l3,X2,f8,w8,O3,T6}')({getItem:()=>null,setItem(){assert.fail('save')}},{sim14:false});
const upper=l3(5,false);

// Repro from the start line, before any contact. Use identical physical
// sections at every frame rate. In rain the rail is reached earlier.
test('steady full throttle through the first left does not repeatedly catch and slide',()=>{
 for(const hz of [30,60,120])for(const assist of [true,false])for(const rain of [false,true]){
  const r=fo(upper,{assist,rain}),p=r.p,speeds=[];
  const end=rain?108:118;
  for(let i=0;i<hz*15&&p.s<135;i++){
   const s=p.s;
   r.step(1/hz,{steer:s>=68?-1:0,throttle:1,brake:0,hand:false});
   if(s>=94&&s<end){
    assert.equal(p.hit,0);
    assert.equal(p.rail,0);
    assert.equal(p.throttle,1);
    speeds.push(p.lateral)
   }
  }
  const lo=Math.min(...speeds),hi=Math.max(...speeds);
  assert(speeds.length>hz*.4&&lo>1&&hi-lo<1.3,JSON.stringify({hz,assist,rain,lo,hi}));
  assert(p.hit>0,'overdriving the corner still runs wide')
 }
});

test('held right at the fast double apex stays outward without a snap or early rail strike',()=>{
 for(const hz of [30,60,120]){
  const r=fo(upper,{assist:true}),p=r.p;
  Object.assign(p,{s:1380.1,x:-.033,v:129.4/3.6,speed:129.4,yaw:.008,gear:4,steer:.37,lateral:.277,throttle:1,rpm:6200});
  for(let i=0;i<hz;i++){
   const before=p.lateral;
   r.step(1/hz,{steer:1,throttle:1,brake:0,hand:false});
   assert.equal(p.hit,0);
   if(p.s>=1395&&p.s<=1413){
    assert(p.lateral<-.4,'sudden inward catch at '+p.s);
    assert(Math.abs(p.lateral-before)*hz<=16.01)
   }
  }
  assert(p.s>=1413)
 }
});

test('the edge assist is continuous through the tyre limit on both verges',()=>{
 function speed(side,load){
  const p=w8(-side*2.8,O3(0,0,false));
  p.v=23;p.steer=side*.52;
  const section={k:side*load*p.spec.grip/p.v**2,w:4.15,grade:0};
  f8(p,{steer:p.steer,throttle:1},section,1/120,false,true,false);
  assert.equal(p.hit,0);
  return p.lateral
 }
 for(const side of [-1,1]){
  assert(Math.abs(speed(side,.999999)-speed(side,1.000001))<.00001);
  assert(side*speed(side,1.35)<side*speed(side,.8))
 }
});

test('survey geometry and the direction of each switchback survive reversal',()=>{
 for(let id=0;id<T6.length;id++){
  const down=l3(id,false),up=l3(id,true);
  assert.equal(down.length,up.length);
  for(let pos=0;pos<=down.length;pos+=.5){
   const a=X2(down,pos),b=X2(up,up.length-pos);
   assert.equal(Math.sign(a.bend609),Math.sign(a.k));
   assert(Math.abs(a.k+b.k)<1e-12);
   assert(Math.abs(a.bend609+b.bend609)<1e-12)
  }
 }
});

test('straight steering and AI do not inherit an adjacent corner from the filter',()=>{
 for(const ai of [true,false]){
  const p=w8(0,O3(0,0,false)),q=w8(0,O3(0,0,false));
  p.v=q.v=25;
  const road={k:ai?.017:0,w:10,grade:0},input={steer:ai?1:0,throttle:1};
  for(let i=0;i<30;i++){
   f8(p,input,road,1/120,false,!ai,ai);
   f8(q,input,{...road,bend609:.04},1/120,false,!ai,ai)
  }
  assert.deepEqual(p,q)
 }
});

test('lifting, braking and changing lock still work mid-slide on dry and wet roads',()=>{
 for(const rain of [false,true]){
  function approach(action){
   const r=fo(upper,{rain,assist:true}),p=r.p;
   Object.assign(p,{s:72,v:21,speed:75.6,steer:-1,rpm:5000,gear:2});
   let at;
   for(let i=0;i<360&&p.s<108;i++){
    if(p.s>=92)at??=r.time;
    const active=at!==undefined;
    r.step(1/120,{
     steer:active&&action==='counter'?1:-1,
     throttle:active&&action==='lift'?0:1,
     brake:active&&action==='brake'?1:0,
     hand:active&&action==='hand'
    });
    assert.equal(p.hit,0);
    if(active&&action==='counter'&&r.time-at>=.12)return p
   }
   assert(p.s>=108);
   return p
  }
  const gas=approach('hold'),lift=approach('lift'),brake=approach('brake');
  assert(gas.lateral>lift.lateral&&lift.lateral>brake.lateral);
  assert(gas.speed>lift.speed&&lift.speed>brake.speed);
  assert(approach('counter').steer>0);
  assert(approach('hand').hand>.95)
 }
});

test('Fu Yung Shan Rd has no short high-load reversal in either direction',()=>{
 for(const uphill of [true,false]){
  const road=l3(0,uphill);
  for(let s=236;s<=328;s+=2){
   const p=road.points[(uphill?s:road.length-s)/2];
   assert(Math.abs(p.k)<.007,'unexpected kink at '+s)
  }
  for(const assist of [true,false])for(const rain of [true,false])
   for(const hz of [30,60,120])for(const speed of [60,80,100])for(const throttle of [0,1]){
    const r=fo(road,{assist,rain}),p=r.p,end=uphill?320:road.length-245;
    Object.assign(p,{s:uphill?245:road.length-325,x:0,v:speed/3.6,speed,gear:3,rpm:4000});
    let lo=0,hi=0;
    for(let i=0;i<15*hz&&p.s<end;i++){
     r.step(1/hz,{steer:0,throttle,brake:0,hand:false});
     assert.equal(p.steer,0);assert.equal(p.hit,0);
     lo=Math.min(lo,p.x);hi=Math.max(hi,p.x)
    }
    assert(p.s>=end);
    assert(hi-lo<(assist?.9:1.85),JSON.stringify({uphill,hz,assist,rain,speed,throttle,lo,hi}))
   }
 }
});

test('a neutral cockpit wheel stays centred while the body rolls',()=>{
 const wheel=new Function(part('function Jg(A)','function wD(')+';return Jg')();
 for(const roll of [-.065,.065])for(const pitch of [-.02,0,.02])for(const tyreUse of [0,1.3]){
  const pose={roll,pitch,tyreUse};
  assert.equal(wheel({...pose,steer:0}),0);
  for(const steer of [-1,-.03,.03,1])assert.equal(Math.sign(wheel({...pose,steer})),Math.sign(steer))
 }
});
