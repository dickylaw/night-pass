const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');

test('Fu Yung Shan spur joins nine textured panels on both approaches and leaves the minibus wheels clear',()=>{
 const start=src.indexOf('if(W&&v<0&&l1>=7842&&l1<=8010)');
 const end=src.indexOf('\nif(n1){if(O(',start);
 assert.ok(start>0&&end>start);
 const draw=new vm.Script('for(const v of [-1]){'+src.slice(start,end)+'}');
 for(const I of [-1,1])for(const B of [false,true]){
  const panels=[],wheels=[],polys=[],labels=[];
  const noop=()=>{};
  const ctx={W:true,I,B,l1:7898,a:1,g1:{x:0,y:0,z:0,d:0,w:3.5},F:0,K:0,x1:0,N1:0,Y:-I,T:1,H1:1,
   n:{beginPath:noop,fill:noop,arc:noop,ellipse:(...q)=>wheels.push(q),save:noop,restore:noop,fillText:t=>labels.push(t)},
   x:({x,y,z})=>({x:x*20,y:-y*20,z:20-z,k:20}),
   O:(...q)=>polys.push(q),fuPanel47:(_,night,m,dir,...q)=>{assert.equal(night,B);panels.push(q)}
  };
  draw.runInNewContext(ctx);
  assert.equal(panels.length,9);
  for(let j=1;j<panels.length;j++)assert.deepEqual(panels[j-1].slice(3),panels[j].slice(0,3));
  assert.ok(panels.at(-1)[4]<panels[0][1]);
  assert.equal(wheels.length,2);
  assert.deepEqual(labels,['85　荃灣']);
  for(const [x,y,r] of wheels){
   assert.ok(Math.abs(x/20)-ctx.g1.w<Math.abs(polys[0][6]));
   assert.ok(Math.abs((y+r)/20-polys[0][7])<.01);
  }
  panels.length=0;
  ctx.x=()=>({x:0,y:0,z:-1,k:1});
  draw.runInNewContext(ctx);
  assert.equal(panels.length,0,'hide the wall behind the camera');
 }
});
