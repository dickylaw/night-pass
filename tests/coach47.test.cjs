// Practice is a separate chapter-01 session. Run the actual four lessons with
// both wear modes, auto throttle on/off and first vs. repeated practice.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i,'Missing '+a);
 return src.slice(i,j)
}
const setup=new Function('localStorage','W1',
 part('var ho=','function Z6(')+';const '+part('V3=[[',',_A=[{name:')+';'+
 part('function schoolReset47(', 'function schoolFail47(')+
 part('function tickSchool47(', 'function io(A=!1)')+ `
 const document={hidden:false},D4=new Set,Ni={throttle:0},$A=667,yA=320,q0='';
 const O0=(n,a,b)=>Math.max(a,Math.min(b,n));
 const s0=()=>({classList:{toggle(){}}});
 const L={route:l3(5,false),opts:{route:5,reverse:false,car:0,rival:1,ai:2,assist:true},
    el:{},speed:{},bar:{style:{}},go(n){this.step=n;this.dirty=true}};
 const lesson47=L,k0={frames:0,race(){this.frames++}};
 const ie=()=>{D4.clear();Ni.throttle=0};
 let input={};
 const U9=()=>({throttle:W1.auto?1:0,brake:0,steer:0,...input});
 const schoolFail47=()=>{throw Error('training tick failed')};
 return {lesson:L,reset:schoolReset47,sim(dt,data){
  input=data;Ni.throttle=data.throttle||0;tickSchool47(dt)
 },document,k0}
`);
for(const auto of [false,true])for(const sim14 of [false,true]){
 const save={auto,sim14,mark30:{index:0,part:'grid',frame:0}};
 const baseline=JSON.stringify(save);
 const {lesson:L,reset,sim,document,k0}=setup({getItem(){return null},setItem(){assert.fail('unexpected save')}},save);
 for(const dt of [1/60,1/30,.095]){
  reset(L);
  assert.equal(L.step,0);
  sim(dt,{});
  const before=k0.frames;
  for(let n=0;n<40;n++)sim(dt,{});
  assert.equal(k0.frames,before);
  assert.equal(L.run.time,0);
  document.hidden=true;
  sim(dt,{throttle:1});assert.equal(L.run.time,0);
  document.hidden=false;
  function advance(stage,data){
   assert.equal(L.step,stage);
   for(let i=0;L.step===stage&&i<800;i++)sim(dt,data);
   assert.equal(L.step,stage+1)
  }
  advance(0,{throttle:1});
  assert(L.run.p.speed>=40);
  const atBend=L.run.p.s;
  sim(dt,{throttle:1});assert.equal(L.run.p.s,atBend);
  advance(1,{brake:1});assert(L.run.p.speed<=25);
  advance(2,{steer:-1});
  sim(dt,{steer:-1});assert.equal(L.step,3);
  advance(3,{});advance(4,{throttle:1});
  assert(L.q.cleanPass>0);assert.equal(L.q.p.hit,0);
  reset(L,true);assert.equal(L.step,4);
  sim(dt,{throttle:1});L.q.p.hit=1;sim(dt,{throttle:1});assert.equal(L.step,6);
  reset(L,true);advance(4,{throttle:1});
  assert.equal(JSON.stringify(save),baseline)
 }
}
console.log('PASS CH.01 controls, braking, clean pass, retry, idle, hidden tab and original progress');
