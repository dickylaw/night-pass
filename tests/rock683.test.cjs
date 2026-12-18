const {test}=require('node:test');
const assert=require('node:assert/strict');
const source=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
const start=source.indexOf('function ledge683('),stop=source.indexOf('function ep(A){',start);
assert.ok(start>=0&&stop>start);
const ledge=new Function(source.slice(start,stop)+';return ledge683')();

function build({station,side=1,direction=1,base=1.24,span=3.5,height=3.2,bend=0}){
 const rows=[];
 const points=(s,f)=>{
   const distance=base+f*(span+s*bend),width=3.55+.08*s;
   return {x:side*(distance+width),y:.34+s*.08+f*height,z:station+s,
    d:side*direction*(distance+width),s:direction*(station+s),w:width}
 };
 const insert=(a,b,c,d,kind,tone)=>{
   assert.equal(kind,2.08);
   assert(tone.every(v=>Number.isFinite(v)&&v>0));
   const face=[a,b,c,d];
   for(const p of face){
     assert(Object.values(p).every(Number.isFinite));
     assert(p.s*direction>station-1&&p.s*direction<station+1);
     assert(p.d*direction*side-p.w>=base-.0001);
   }
   rows.push(face.map(p=>[p.x,p.y,p.z]));
 };
 ledge({quad:insert},points(-direction,0),points(direction,0),points(direction,1),points(-direction,1),station,side,11,direction);
 return rows
}

test('ledge placement follows the surveyed side and station on the return leg',()=>{
 let n=0;
 for(let station=1;station<321;station+=2)for(const side of [-1,1]){
   const a=build({station,side}),b=build({station,side,direction:-1});
   assert.equal(a.length,b.length);
   if(!a.length)continue;
   n++;
   assert.equal(a.length,8);
   const original=a.flat(2),reverse=b.flat(2);
   original.forEach((v,i)=>assert(Math.abs(v-reverse[i])<1.e-8));
 }
 assert(n>40&&n<240)
});

test('slabs stay above the kerb, skip flat ground, pinched cuts and wide turnouts',()=>{
 for(let station=1;station<141;station+=2){
   for(const options of [{base:2.21},{height:.22},{span:.74},{bend:1.81},{height:-3}]){
     assert.equal(build({station,...options}).length,0)
   }
   for(const side of [-1,1])for(const direction of [-1,1])build({station,side,direction,bend:.59})
 }
});
