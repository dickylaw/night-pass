const {test}=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function code(from,to){
 const i=src.indexOf(from),j=src.indexOf(to,i+1);
 assert.ok(i>=0&&j>i);
 return src.slice(i,j)
}
test('The ridge map is a reproducible 64 KiB signed tile with no frame-time randomness',()=>{
 const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)+1));
 const make=new Function(part('function Ig(','function $r(')+part('function cover612(','function vM(')+';return cover612;')();
 const tile=make();
 assert(tile instanceof Int8Array);
 assert.equal(tile.byteLength,65536);
 assert.deepEqual(tile,make());
 assert(tile.some(x=>x>15)&&tile.some(x=>x< -15))
});
test('Upper Tai Mo outcrops follow the surveyed shoulder in both directions',()=>{
 const start=src.indexOf('function ridge612('),end=src.indexOf('function qu()',start);
 assert(start>=0&&end>start);
 const {ridge612,outcrop612}=new Function(src.slice(start,end)+';return {ridge612,outcrop612}')();
 const fixed=x=>()=>x;
 function sample(sign,span=3.5){
  const faces=[],mesh={quad:(a,b,c,d,type)=>{assert.equal(type,2.08);faces.push([a,b,c,d])}};
  const point=(s,side,z,y)=>({x:sign*s,z:sign*side*z,y});
  outcrop612(mesh,point,sign*271,sign,fixed(.73),fixed(.18),fixed(.73+span),fixed(2.18),1.42,sign);
  return faces
 }
 const bank=sample(1);
 assert.equal(bank.length,7);
 assert.deepEqual(bank,sample(-1));
 for(const {x,y,z} of bank.flat())assert(Number.isFinite(x+y+z)&&z>.73&&z<4.23);
 assert.equal(sample(1,1.7).length,0);
 const patches=Array.from({length:400},(_,i)=>ridge612(i*2+1,1)>.52);
 assert(patches.some(Boolean)&&patches.some(v=>!v))
});
test('Chuen Lung end walls mirror their fittings without repeating the nine lanterns',()=>{
 const front=new Function(code('function fronts37(','function minibus44(')+';return fronts37')();
 for(const night of [false,true])for(const reverse of [false,true]){
  let count=0,flipped=false;
  const labels=[];
  const ctx={save(){},restore(){},translate(){},scale(x){flipped=x<0},
   fillRect(){},beginPath(){},fill(){},stroke(){},arc(){},ellipse(){count++},
   fillText(label){labels.push(label)},createLinearGradient(){return {addColorStop(){}}},
   createRadialGradient(){return this.createLinearGradient()}};
  const canvas={getContext:()=>ctx,width:256,height:216};
  front(canvas,night,'teaEnd612',reverse);
  assert.equal(flipped,reverse);
  assert.deepEqual(labels,['彩龍茶樓','CHOI LUNG']);
  assert.equal(count,0);
  front(canvas,night,'tea',0);
  assert.equal(count,9)
 }
});

test('Choi Lung displays bamboo stacks during business hours and keeps the gates off the road',()=>{
 const build=new Function(code('function tu(','function iu(')+';return tu')();
 for(const day of [false,true]){
  const ignore=()=>{},stacks=new Set();
  build({day,wide:5.51,b:ignore,front:ignore,endcap:ignore,plant:ignore,
   tile:()=>[0,0,1,1],quad(a,b,c,d,col){
    for(const p of [a,b,c,d]){
     assert.ok(p.every(Number.isFinite));
     assert.ok(6.91+p[0]>2.4);
    }
    if(col===0xd69e63)stacks.add(Math.round((b[2]+d[2])*50))
   }});
  assert.equal(stacks.size,day?4:0)
 }
});

test('Tsuen Wan pavement leaves the lane open and sets the baffle behind the parapet',()=>{
 const verge=new Function(code('function verge612(','function fronts37(')+';return verge612')();
 for(const sign of [-1,1])for(const night of [true,false]){
  const faces=[],lines=[];
  const draw=(s,z)=>verge((...args)=>faces.push(args),(...args)=>lines.push(args),
   60,180,12,60,168,10,sign,s,night,z);
  draw(7908,26);
  const quads=faces.map(([x0,y0,x1,y1,x2,y2,x3,y3])=>[
   sign*(x0-60)/12,(180-y0)/12,sign*(x1-60)/10,(168-y1)/10,
   sign*(x2-60)/10,(168-y2)/10,sign*(x3-60)/12,(180-y3)/12]);
  assert(quads.length>8&&lines.length>=3);
  for(const [x,y,u,v,X,Y,U,V] of quads){
   assert(Math.min(x,u,X,U)>.25);
   assert(Math.abs(x-u)+Math.abs(X-U)+Math.abs(y-v)+Math.abs(Y-V)<1e-6);
   if(Math.max(y,Y)>1.3)assert(Math.min(x,X)>9)
  }
  assert(quads.some(([x,y])=>Math.abs(x-.42)<1e-6&&y>1));
  assert(quads.some(([x,y])=>x>9&&y>1));
  faces.length=0;lines.length=0;
  draw(8100,75);
  assert.equal(faces.length+lines.length,0)
 }
});

test('Estate lobby, stairwell and residential floors stay inside the cached texture',()=>{
 const estate=new Function(code('function estate612(','function verge612(')+';return estate612')();
 for(const night of [true,false]){
  const styles=new Set();
  for(let i=0;i<5;i++){
   const boxes=[];
   estate((x,y,w,h,color)=>{
    assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=214&&y+h<=752);
    boxes.push([x,y,w,h,color])
   },night,i);
   styles.add(JSON.stringify(boxes));
   assert.equal(boxes.filter(b=>b[2]===214&&b[3]===35).length,3)
  }
  assert.equal(styles.size,5)
 }
});

test('Route 85 four circular tyres rest on the spur without crossing the kerb',()=>{
 const mesh=new Function('van44','part44','paint44','t','n',
  'const red44=0x945147;'+code('const green44=0x078054','for(let y of[224,243,269,302]'));
 for(const day of [false,true]){
  const rims=new Map();
  mesh((...q)=>q,()=>{},(a,b,c,d,color)=>{
   for(const [x,y,z] of [a,b,c,d]){
    assert(Number.isFinite(x+y+z)&&x<.5&&y>=0&&Math.abs(z)<1.34);
    if(color!==0x111824)continue;
    const axle=x< -3?-5.17:-1.2,key=axle+':'+Math.sign(z);
    const points=rims.get(key)||new Set();
    assert(Math.abs(Math.hypot(x-axle,y-.345)-.345)<1e-6);
    points.add(y.toFixed(4));rims.set(key,points)
   }
  },{day},[]);
  assert.equal(rims.size,4);
  for(const ys of rims.values())assert(ys.has('0.0000')&&ys.size>=9)
 }
});

test('Lite Choi Lung keeps the sign, lanterns, day steamers and night gates in separate bands',()=>{
 const front=new Function(code('function fronts37(','function minibus44(')+';return fronts37')();
 for(const night of [false,true]){
  const labels=[],lamp=[],boxes=[];
  const ctx={
   fillRect(x,y,w,h){
    assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=256&&y+h<=216);
    boxes.push([x,y,w,h,this.fillStyle])
   },
   beginPath(){},fill(){},ellipse(x,y,rx,ry){lamp.push([x,y,rx,ry])},
   fillText(str,x,y,w){labels.push([str,x,y,w,parseFloat(this.font.split(' ')[1])])},
   createLinearGradient(){return {addColorStop(){}}},
   createRadialGradient(){return this.createLinearGradient()}
  };
  front({width:256,height:216,getContext:()=>ctx},night,'tea',0);
  assert.equal(lamp.length,9);
  const fascia=boxes.find(([,y,w,h])=>w>240&&h>40&&h<50&&y>40);
  assert.ok(fascia);
  const [,top,,height]=fascia;
  assert.equal(labels[0][0],'彩 龍 茶 樓');
  for(const [,x,y,w,f] of labels){
   assert(x-w/2>=0&&x+w/2<=256);
   assert(y-f/2>=54&&y+f/2<=top+height); // between Canvas strip seams
  }
  for(const [x,y,rx,ry] of lamp){
   assert(x-rx>=0&&x+rx<=256&&y-ry>top+height&&y+ry<140)
  }
  const stacks=boxes.filter(([,y,w,h])=>w===12&&h===6&&y>140);
  const slats=boxes.filter(([,y,w,h])=>w>55&&w<70&&h===2&&y>=124&&y%5===4);
  assert(night?stacks.length===0&&slats.length>30:stacks.length>30&&slats.length<5)
 }
});
