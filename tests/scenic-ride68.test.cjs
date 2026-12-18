// Exercise the shipping route surveys and slow-tour driver without a renderer.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
function part(first,next){
 const i=src.indexOf(first),j=src.indexOf(next,i+first.length);
 assert(i>=0&&j>i,first);
 return src.slice(i,j)
}
function stops(key){
 const prefix='const '+key+'=';
 return JSON.parse(part(prefix,';').slice(prefix.length))
}
const routes={0:stops('u6'),...stops('stops68')};
const {l3,Z6,T6}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',tn=[')+
 ';const o5=[],Gi=[],zt=[],y7=[],r2=[],f9=[],r8=[],vA={},dc=["tung","lantau","taitam","repulse","taipo","paktam","luk"];'+
 part('function rm(A,e){const t=', ';var fc=()=>')+
 ';const Ct=true;'+part('function Z6(A,','var p0=[[')+
 ';return {l3,Z6,T6}')({getItem:()=>null,setItem(){assert.fail('save')}},{sim14:false});

test('scenic index covers 56 distinct places across all 13 routes',()=>{
 assert.equal(T6.length,13);
 assert.deepEqual(Object.keys(routes),T6.map((_,id)=>String(id)));
 assert.equal(Object.values(routes).flat().length,56);
 for(const [id,rows] of Object.entries(routes)){
  assert.equal(rows.length,id==='0'?8:4,'route '+id);
  assert.equal(new Set(rows.map(row=>row[1])).size,rows.length,'duplicate station on route '+id)
 }
});

// Each entry stores both approaches in forward survey coordinates. Only
// convert the reverse approach and its destination when changing direction.
for(const [id,rows] of Object.entries(routes)){
 test('route '+id+' reaches every scenic stop from both directions without contact',()=>{
  for(const reverse of [false,true]){
   const road=l3(+id,reverse),length=road.length;
   assert.equal(road.route,+id);
   for(const [name,station,forward,backward] of rows){
    const label=name+' ('+(reverse?'reverse':'forward')+')';
    assert(typeof name==='string'&&name.trim(),label);
    assert([station,forward,backward].every(Number.isFinite),label);
    assert(0<=forward&&forward<station&&station<backward&&backward<=length,label);
    const start=reverse?length-backward:forward;
    const target=reverse?length-station:station;
    const ride=Z6(road,{route:+id,reverse},start);
    assert.equal(ride.p.s,start,label);
    // Travel another six metres so stopping directly at the sign cannot pass.
    const beyond=Math.min(target+6,length);
    for(let frame=0;frame<15*60&&!ride.done&&ride.p.s<beyond;frame++){
     ride.step(1/60);
     for(const car of [ride.p,ride.bot]){
      assert.equal(car.hit,0,label+' collision');
      assert.equal(car.rail,0,label+' guardrail')
     }
    }
    assert(Number.isFinite(ride.p.s)&&ride.p.s>=beyond,label+' stopped at '+ride.p.s+' before '+beyond)
   }
  }
 })
}
