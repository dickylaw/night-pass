const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const source=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function code(from,to){
 const i=source.indexOf(from),j=source.indexOf(to,i+1);
 assert.ok(i>=0&&j>i);
 return source.slice(i,j)
}

test('the two Fu Yung Shan views share the gate and keep its roof outside both kerbs',()=>{
 const run=vm.runInNewContext(code('function pavilion605(','function fuWall47(')+'\n({pavilion605,gateLite605})');
 const geometry=[];
 run.pavilion605((a,b,c,d,col,lit)=>geometry.push({points:[a,b,c,d],col,lit}));
 assert.ok(geometry.length>100&&geometry.some(f=>f.lit));
 for(const face of geometry)for(const p of face.points){
  assert.ok(p.every(Number.isFinite));
  assert.ok(p[0]<1.08&&Math.abs(p[2])<3.5);
 }
 for(const dir of [1,-1])for(const night of [false,true]){
  let count=0;
  const ctx={beginPath(){},moveTo(){},lineTo(){},fill(){count++;assert.match(this.fillStyle,/^#[0-9a-f]{6}$/)}};
  const center={x:0,y:0,z:0,d:0,w:3.6};
  run.gateLite605(ctx,(p,q)=>{
   assert.ok(-p.x*dir>center.w+1);
   q.x=p.x;q.y=p.y;q.z=p.z+30
  },center,dir,night);
  assert.equal(count,geometry.length);
  run.gateLite605(ctx,(p,q)=>{q.z=-3},center,dir,night);
  assert.equal(count,geometry.length,'skip faces behind the camera')
 }
 assert.match(source,/entrance605=Q\(294,-1,3.28\)/);
 assert.match(source,/p2\(l,I===1\?7884:l.length-7884\)/)
});

test('Chuen Lung paints the complete two-row stencil in the correct directions',()=>{
 const draw=vm.runInNewContext('('+code('function busMark605(','function vD(')+')',{jt:new Map([['bus605',{}]])});
 for(const side of [-1,1]){
  const slices=[];
  const ctx={globalAlpha:1,save(){},restore(){},setTransform(a,b,c,d,x,y){
   assert.equal(Math.sign(a),-side);
   assert.equal(Math.sign(d),-side);
   assert.ok((x-360)*side>0)
  },drawImage(label,x,y){slices.push(y)}};
  const edge=i=>({x:360+side*(100-20*i),y:200-20*i,k:25-i,z:10+i*2});
  for(let i=0;i<2;i++)draw(ctx,edge(i),edge(i+1),side,side===1?i:1-i,side===1,.9,false);
  const rows=Array.from({length:8},(_,i)=>i*40);
  assert.deepEqual(slices,side===1?rows:rows.reverse());
  draw(ctx,{z:.2},edge(1),side,1,false,0,true);
  assert.equal(slices.length,8)
 }
});

test('Chuen Lung walkers stay on the pavement, reusing the same sprite through steady weather',()=>{
 const jt=new Map(),noop=()=>{};
 const brush=new Proxy({},{get:()=>noop});
 const draw=vm.runInNewContext('('+code('function queue605(','function busMark605(')+')',
  {jt,B5:()=>({getContext:()=>brush})});
 for(const side of [-1,1])for(const night of [true,false])for(const rain of [true,false])for(let id=0;id<4;id++){
  const ctx={drawImage(sprite,x,y,w,h){
   assert.ok(side===1?x>0:x+w<0);
   assert.ok(y+h<0)
  }};
  draw(ctx,0,0,20,side,id,night,rain)
 }
 assert.equal(jt.size,12)
});

test('the meadow uses adjoining slope heights and a world-space texture phase in both directions',()=>{
 const paint=vm.runInNewContext('(function(a,I,l1,calls){const r1={z:20},o=336,u2=Math.abs,F=24,K=80,x1=20,N1=76,T=8,H1=6,n={globalAlpha:1},O=(...args)=>calls.push(args);const y='+
  code('function(k1,w1,F1,v1=0,T1=w1,far605=T1)',',i1=Y===-1?')+
  ';y({setTransform:m=>calls.push(m)},1,.66,9,2,3);return n.globalAlpha})');
 for(const sign of [-1,1]){
  const calls=[];
  assert.equal(paint(1,sign,260,calls),1);
  assert.equal(calls.length,2);
  const [m,quad]=calls;
  assert.equal(quad[7],80-8*2);
  assert.equal(quad[5],76-6*3);
  assert.equal(m.a*((260+sign*2)%12)*32+m.e,20)
 }
});
