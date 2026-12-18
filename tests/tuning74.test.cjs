// Use the same calibration, routes and fixed-step integrator as the garage
// and the races. No browser, network or user save data are needed.
const test=require("node:test"),assert=require("node:assert/strict");
const read=name=>require("node:fs").readFileSync(require("node:path").join(__dirname,"..",name),"utf8");
const src=read("night.js");
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+a.length);
 assert(i>=0&&j>i,a);
 return src.slice(i,j)
}
const {g3,ei,dials74,edit74,O3,w8,f8,Y4,jh,band74,grip74,bench74,course74,l3,p0,install603,work603}=
 new Function("W1","localStorage",
  part("var ho=","function tQ(")+
  ';const o5=[],Gi=[],zt=[],y7=[],r2=[],f9=[],r8=[],vA={},dc=["tung","lantau","taitam","repulse","taipo","paktam","luk"];'+
  part("function rm(A,e){const t=",";var fc=()=>")+";"+
  part("var p0=[[","function U3(")+
  read("garage-book.js")+";const work603=NightGarage603;"+
  part("function fitValue66(","function confirm603(")+
  'const Pp=x=>Math.round(.88*x),U3=()=>({plate:"",wrap:0,rims:0,wing:0,kit:0});'+
  "return {g3,ei,dials74,edit74,O3,w8,f8,Y4,jh,band74,grip74,bench74,course74,l3,p0,install603,work603}"
 )({sim14:false},{getItem(){return null},setItem(){assert.fail("unexpected write")}});
const trim=(...fine74)=>({fine74});
const original={engine:1,tyres:2,gears:1,brakes:2,geo15:[1,3,2,3,4,1],p25:[2,1,2]};

test("stock, legacy presets, exhaust and all 3125 calibrations retain distinct record keys",()=>{
 for(const id of [0,1,2])assert.equal(ei(id),id);
 assert.equal(ei({}),0);
 assert.equal(ei({geo15:[2,2,2,2,2,2]}),0);
 assert.equal(ei(original),"T1212G13234P212");
 assert.deepEqual(g3({...original,...trim(2,2,2,2,2)}),original);
 assert.equal(ei(trim(2,2,2,2,1)),"T0000F22221");
 assert.equal(ei({...original,...trim(0,1,2,3,4)}),"T1212G13234P212F01234");
 assert.deepEqual(dials74(trim(-9,0,7,3.1,"1")),[2,0,2,2,2]);
 for(const value of [[],null,{},[1,2],"00000",[1,2,3,4,5,6]])assert.equal(ei({fine74:value}),0);
 const codes=new Set(Array.from({length:3125},(_,n)=>ei(trim(...n.toString(5).padStart(5,"0").split("").map(Number)))));
 assert.equal(codes.size,3125);assert(codes.has(0))
});

test("A/B editing copies only the five trims and restores the unmodified source",()=>{
 const base=[{...original,...trim(0,2,4,3,1)},{brakes:1,tyres:1}];
 const lab={slot:1,base,tunes:base.slice()},before=JSON.stringify(base);
 edit74(lab,dials74(base[0]));
 assert.deepEqual(lab.tunes[1],g3({...base[1],...trim(0,2,4,3,1)}));
 assert.equal(lab.tunes[0],base[0]);
 edit74(lab,dials74(null));
 assert.equal(lab.tunes[1],base[1]);assert.equal(JSON.stringify(base),before)
});

test("course advice measures the selected road, changes for direction and rain, and never edits its survey",()=>{
 for(let i=0;i<13;i++){
  const a=course74(i,false,false),b=course74(i,true,false),wet=course74(i,true,true);
  assert.equal(l3(i).route,i);
  assert.equal(a.delta,-b.delta);assert.equal(a.tight,b.tight);
  assert.equal(a.path.split(" ").length,85);
  assert.equal(a.path.includes("NaN"),false);
  assert.notDeepEqual(wet.values,b.values);
  assert.deepEqual(dials74(trim(...a.values)),a.values)
 }
 assert.notDeepEqual(course74(0,false,false).values,course74(0,true,false).values);
 assert.notDeepEqual(course74(2,false,false).values,course74(4,false,false).values)
});

test("torque mapping trades low rpm thrust for high rpm and alters actual boost on three turbo models",()=>{
 const make=(id,v)=>w8(0,O3(id,{engine:2,...trim(v,2,2,2,2)},false));
 for(const id of [0,6,7,10]){
  const a=make(id,0),b=make(id,4);
  a.v=b.v=14;a.rpm=b.rpm=3000;
  assert(band74(a)>band74(b));
  for(const car of [a,b])jh(car,1,1/60);
  assert(a.boost>b.boost,"turbo "+id);
  a.rpm=b.rpm=7600;
  assert(band74(a)<band74(b))
 }
});

test("final drive stacks with fitted parts across all 30 cars, with finite dry and wet corner motion",()=>{
 assert.equal(p0.length,30);
 for(let id=0;id<p0.length;id++)for(const rain of [false,true]){
  const spec=n=>O3(id,{...original,...trim(4,n,4,0,4)},rain);
  const short=spec(4),long=spec(0);
  assert(short.ratio<long.ratio&&short.power>long.power&&short.top<long.top);
  const car=w8(0,short);car.v=18;car.speed=64.8;
  for(let k=0;k<120;k++){
   f8(car,k<60?{steer:.62,brake:.25}:{steer:.6,throttle:.95},{k:.014,w:24,grade:k<50?.04:-.04},1/60,rain,false,false);
   Y4(car,1/60)
  }
  assert([car.speed,car.s,car.yaw,car.x,car.heave,car.pitch,car.roll].every(Number.isFinite));
  assert(car.s>10)
 }
});

test("off-throttle locking, bias, rebound and axle heat change physical results",()=>{
 const bench=(...dials)=>bench74(0,trim(...dials),false);
 const loose=bench(2,2,0,2,2),tight=bench(2,2,4,2,2);
 assert(loose[3]>tight[3]+.1);
 assert.equal(loose[1],tight[1]);
 const rear=bench(2,2,2,0,2),front=bench(2,2,2,4,2);
 assert(front[3]<rear[3]&&front[2]!==rear[2]);
 const make=(bias,rebound)=>w8(0,O3(0,trim(2,2,2,bias,rebound),false));
 const a=make(0,0),b=make(4,4);
 a.latG=b.latG=.8;
 assert(grip74(a,0)<grip74(b,0)&&grip74(a,1)>grip74(b,1));
 for(const car of [a,b]){
  car.v=22;car.roll=.02;car.rollV=-.08;
  f8(car,{brake:1},{w:24,k:0,grade:0},1/60,false,false,false)
 }
 assert(a.rollV<b.rollV);
 assert(a.w14.tyres[0].rotor<b.w14.tyres[0].rotor);
 assert(a.w14.tyres[2].rotor>b.w14.tyres[2].rotor)
});

test("billing and stored fit history preserve both slots, leading zeros, team discount and free reset",()=>{
 const slots=(...tunes)=>({bank:{0:tunes.map(tune=>({tune,look:{}}))}});
 const old=slots({},{}),next=slots(trim(0,0,0,0,0),trim(2,2,4,2,1));
 const jobs=install603(old,next,[0],true),owner={cars:[0],crew:1};
 assert.deepEqual(jobs.map(([,e])=>[e.slot,e.mask,e.cost]),[[0,16,352],[1,16,141]]);
 for(const [id,e] of jobs)work603.append(owner,id,e);
 const log=work603.normalise(JSON.parse(JSON.stringify(owner.history603))).cars[0].log;
 assert.equal(log[1].parts[4],100000222220);assert.equal(log[0].parts[4],122421222220);
 for(const [,e] of [...install603(next,old,[0],true),...install603(old,next,[0],false)])assert.equal(e.cost,0);
 assert.deepEqual(install603(next,next,[0],true),[])
});
