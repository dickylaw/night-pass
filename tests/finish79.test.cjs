// Test both shipping projectors against the same route samples as the race.
'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+a.length);
 assert(i>=0&&j>i,a);
 return src.slice(i,j)
}
const init=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';var o5=[],Gi=[],zt=[],y7=[],'+part('r2=[[',',M4=')+',f9=[],r8=[],vA={};'+
 part('function rm(A,e)','var fc=()=>a3')+';'+
 part('const storyRoadInfo80 =','function routeStops68(')+
 part('const exits79=[','var HD=class{')+
 'const C2=Math.PI,Q5=k4,ge=x0,de=x0,p7=Math.floor,C3=Math.cos,H2=Math.sin,bA=k4;'+
 part('function uA(A,e,','function _u(A)')+part('function p2(A,e,','var U7=')+
 ';return {l3,T6,finishRoad79,Xu,p2,uA}');
const {l3,T6,finishRoad79,Xu,p2,uA}=init({getItem(){return null},setItem(){assert.fail('save')}},{sim14:false});
const length=[8178,4046,3806,3774,4344,1976,7146,8408,4698,5646,4338,5552,2388,1492,7396,4072];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
const delta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
test('all 32 official finish positions and original samples survive repeat rendering',()=>{
 assert.equal(T6.length,length.length);
 for(const [id,n] of length.entries())for(const reverse of [false,true]){
  const race=l3(id,reverse);
  Xu(race);
  assert.equal(race.length,n);assert.equal(race.points.length,n/2+1);
  const snapshot=JSON.stringify(race);
  for(const gl of [false,true]){
   const view=finishRoad79(race,gl);
   assert.equal(view.length,n);assert.equal(view.passes,race.passes);
   assert.equal(view.points[n/2],race.points.at(-1));
   assert.equal(view.points.length*2-2,n+(gl&&id===0&&!reverse?0:id===11&&!reverse?92:320));
   for(const s of [0,n-140,n-4.5,n-.1,n])for(const lateral of [-2,0,2]){
    const project=gl?uA:p2;
    assert(dist(project(race,s,lateral),project(view,s,lateral))<1e-8)
   }
  }
  assert.equal(l3(id,reverse),race);
  assert.equal(JSON.stringify(race),snapshot)
 }
});
test('exit edges are continuous, correctly oriented, and free of folded road quads',()=>{
 for(let i=0;i<length.length*2;i++){
  const race=l3(i>>1,!!(i&1));Xu(race);
  const track=finishRoad79(race),p=track.points,j=race.length/2;
  for(let k=j+1;k<p.length;k++){
   const a=p[k-1],b=p[k],s=k*2;
   assert([b.dir,b.k,b.w,b.left,b.right].every(Number.isFinite));
   assert(Math.abs(dist(a,b)-2)<1e-8);
   const tangent=Math.atan2(b.x-a.x,a.z-b.z);
   assert(Math.abs(delta(tangent,a.dir))<(k===j+1?1e-6:.082));
   assert(Math.abs(b.y-a.y)<.42&&b.w>2.3&&Math.abs(a.w-b.w)<.5);
   for(const side of [-1,1]){
    const x=uA(track,s-2,a.w*side),y=uA(track,s,b.w*side);
    assert((y.x-x.x)*(b.x-a.x)+(y.z-x.z)*(b.z-a.z)>0);
    assert(dist(p2(track,s,b.w*side),y)<1e-8)
   }
  }
 }
});
test('upper Tai Mo Shan rejoins Route Twisk and both summit gates share the same approach',()=>{
 const a=l3(0),b=l3(5);Xu(a);Xu(b);
 const tail=finishRoad79(b);
 for(let s=b.length+18;s<=b.length+320;s+=2){
  const x=uA(a,s),y=uA(tail,s);
  assert(Math.abs(delta(x.a,y.a))<.002);
  assert(dist(x,y)<6)
 }
 const gate=[0,5].map(r=>{const t=l3(r,true);Xu(t);const view=finishRoad79(t);
  return [2,8,14,40,90].map(d=>{const a=uA(t,t.length),p=uA(view,t.length+d);
   if(d<16)assert(Math.abs(delta(p.a,a.a))<1e-6);
   return [p.x-a.x,p.y-a.y,p.z-a.z]})});
 assert(gate[0].flat().every((v,i)=>Math.abs(v-gate[1].flat()[i])<.02))
});
