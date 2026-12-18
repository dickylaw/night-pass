const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
const start=src.indexOf('function verge683('),end=src.indexOf('function qu()',start);
assert(start>=0&&end>start);
const {verge683,flare683}=new Function(src.slice(start,end)+';return {verge683,flare683}')();
const constant=n=>()=>n;
function surface(sign){
 const faces=[];
 return {
  faces,
  project(s,side,offset,h){
   return {x:sign*side*offset,y:h,z:-sign*s,a:sign>0?0:Math.PI};
  },
  quad(a,b,c,d,type,shade,uv=[0,0,1,0,1,1,0,1]){
   for(const p of [a,b,c,d]){
    assert(Number.isFinite(p.x+p.y+p.z));
    assert(Math.abs(p.x)>.38,'foliage crossed the verge');
   }
   assert.equal(uv.length,8);
   assert(uv.every(Number.isFinite));
   assert((Array.isArray(shade)?shade:[shade]).every(Number.isFinite));
   faces.push({a,b,c,d,type,uv})
  }
 };
}
test('the same verge is planted from either approach without a frame clock or road RNG',()=>{
 const sample=(sign,station,slope=.32,run=3.5)=>{
  const mesh=surface(sign);
  verge683(mesh,mesh.project,1,station,sign,(station+1)*sign,sign,constant(.85),constant(.16),constant(.85+run),constant(.16+slope*run));
  return mesh.faces
 };
 const kinds=new Set();let count=0;
 for(let s=2280;s<2580;s+=2){
  const forward=sample(1,s),back=sample(-1,s);
  assert.equal(forward.length,back.length);
  assert(forward.length<=37);
  if(forward.length)count++;
  for(let i=0;i<forward.length;i++){
   kinds.add(forward[i].type);
   assert.equal(forward[i].type,back[i].type);
   for(const key of ['a','b','c','d'])for(const dim of ['x','y','z'])
    assert(Math.abs(forward[i][key][dim]-back[i][key][dim])<1e-9)
  }
  assert.equal(sample(1,s,2).length,0);
  assert.equal(sample(1,s,.32,.5).length,0)
 }
 assert(count>0&&count<150);
 for(const type of [1.31,1.32,1.413,1.36,1.37])assert(kinds.has(type))
});
test('buttress roots stop before the kerb and skip steep or narrow inclines',()=>{
 function roots(slope,width=3.5){
  const mesh=surface(1);
  flare683(mesh,mesh.project,2512,-1,1.64,-.16,4,.34,-.22,constant(.85),constant(.16),constant(.85+width),constant(.16+slope*width));
  return mesh.faces
 }
 assert.equal(roots(2).length,0);
 assert.equal(roots(.3,.74).length,0);
 const rootsOnBank=roots(.41);
 assert.equal(rootsOnBank.length,10);
 for(const face of rootsOnBank){
  assert.equal(face.type,2.3);
  for(const p of [face.a,face.b])assert(Math.abs(p.y-(.12+Math.max(0,Math.abs(p.x)-.85)*.41))<1e-9)
 }
});
