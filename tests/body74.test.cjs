const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)+1));
const {aero74,section74}=new Function('const XA=[],p0=Array(30).fill([0,0,0,0xf00]);'+part('const section74=','function d7(A=0')+'return {aero74,section74}')();
test('All 30 chassis accept lip, splitter, diffuser and twin foil combinations within the rolling envelope',()=>{
 assert.equal(section74.length,30);
 for(let i=0;i<30;i++){
  const [axle,w,nose,tail]=section74[i];assert(axle>1&&w>.8&&nose<-1.8&&tail>1.75);
  for(let kit=2;kit<=4;kit++)for(let wing=3;wing<=5;wing++){
   let n=0,parts=0;
   const point=([x,y,z])=>{
    assert(Number.isFinite(x+y+z));
    assert(Math.abs(x)<1.23&&y>.033&&y<1.92&&z>=nose-.3&&z<=tail+.3);
    n++
   };
   const builder=()=>({strip:rows=>rows.forEach(row=>row.forEach(point)),pipe:row=>row.forEach(point),mesh:()=>({})});
   const body={children:[{geometry:{attributes:{shine:{},position:{count:12000}}}}],add(part){assert.equal(part.name,'night-aero-74');parts++}};
   aero74(builder,body,i,{kit,wing,stripe74:3});assert.equal(parts,1);assert(n>1100)
  }
 }
});
test('Legacy looks keep the same keys, new A/B body fields survive a save and invalid combinations reset',()=>{
 const U3=new Function('const ho=[1],q6=x=>x||"",je=(v,max=2)=>Number.isInteger(v)&&v>0&&v<=max?v:0;'+part('function U3(A={})','function z3(')+'return U3')();
 const legacy={wrap:4,wing:2,kit:1,rims:3,plate:'HK 3'},newer={...legacy,rims:5,wing:5,kit:4,stripe74:3};
 assert.deepEqual(U3(legacy),legacy);assert.deepEqual(U3(U3(newer)),newer);
 assert.deepEqual(U3({kit:5,wing:6,rims:6,stripe74:'1'}),U3())
});
