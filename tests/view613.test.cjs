const test=require('node:test'),assert=require('node:assert/strict');
const read=name=>require('node:fs').readFileSync(require('node:path').join(__dirname,'..',name),'utf8');
const src=read('night.js');
function part(first,last){
 const i=src.indexOf(first),j=src.indexOf(last,i+1);
 assert(i>=0&&j>i,first);
 return src.slice(i,j)
}
const {w8,O3,Y4,rev613,AQ,eQ,XA}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';for(const {top,power,grip,agility} of XA)Q8.push({top,power,grip,agility});return {w8,O3,Y4,rev613,AQ,eQ,XA}'
)({getItem:()=>null,setItem(){assert.fail('save')}},{sim14:false});
test('The rev bar follows the engine limiter, while lamps anticipate the actual automatic shift',()=>{
 for(let car=0;car<30;car++)for(const gears of [0,1,2]){
  const p=w8(0,O3(car,{engine:0,tyres:0,gears,brakes:0},false)),limit=XA[car-10]?.redline||8250;
  const cluster={dataset:{}},bar={style:{},closest(q){assert.equal(q,'.gauges');return cluster}};
  function check(stage){
   const before=JSON.stringify(p);
   rev613(p,bar);
   assert.equal(cluster.dataset.rev613,stage);
   assert.equal(JSON.stringify(p),before)
  }
  for(const rpm of [0,limit/2,limit,limit+25]){
   p.rpm=rpm;check(0);
   assert.equal(parseFloat(bar.style.width),Math.min(100,rpm*100/limit))
  }
  for(let gear=1;gear<=5;gear++){
   const target=(eQ[p.spec.model]||AQ)[gear]*p.spec.ratio;
   Object.assign(p,{gear,throttle:1,shift:0});
   for(const [pct,stage] of [[.86,0],[.90,1],[.95,2],[.98,3]]){
    p.v=target*pct/3.6;Y4(p,1/60);
    assert.equal(p.gear,gear);check(gear===5?0:stage)
   }
   for(const [key,value] of [['brake',.22],['hand',.5],['throttle',0]]){
    const old=p[key];p[key]=value;check(0);p[key]=old
   }
   p.v=target*1.001/3.6;Y4(p,1/60);
   assert.equal(p.gear,Math.min(gear+1,5));check(0)
  }
 }
 assert.equal((src.match(/rev613\([ep],s0\("rpm"\)\)/g)||[]).length,2)
});
test('Cockpit radio leaves the central dials clear and passing notices have their own row',()=>{
 assert.match(read('race-radio.css'),/\.race\.driversEye \.air606\{[^}]*transform:none;[^}]*width:min\(33%,39rem\)/);
 assert.ok(read('night.css').includes('#overtake:not(:empty):not(.voiced606)~#split.split'))
});
test('All bodywork families bind and clear their sky and trailing headlight uniforms',()=>{
  const start = src.indexOf('function updateCarLight613(');
  const end = src.indexOf('function l7(A,e,t=0)', start);
  assert(start > 0 && end > start);
  for (const [family, target] of [['dD','g'],['fD','n'],['d7','B']]) {
    const factory = src.indexOf('function '+ family +'(A');
    const begin = src.indexOf('userData.update=', factory) + 'userData.update='.length;
    const finish = src.indexOf(target+'.uniforms.npPilot.value=',begin);
    assert(factory > 0 && begin>factory && finish>begin && finish-begin<400);
    const uniforms = {horizon:{},outdoors:{},trailing:{}}, sky = {};
    const update = new Function(target, src.slice(start,end)+'; return '+src.slice(begin,finish).replace(/[,;]$/,'')+';}')({uniforms});
    const check = (args, h, b)=>{
      update(args);
      assert.equal(uniforms.horizon.value,h);
      assert.equal(uniforms.outdoors.value, +!!h);
      assert.equal(uniforms.trailing.value,b);
    };
    check({sky,beam:.67,night:true},sky,.67);
    check({sky,night:false},sky,0);
    check({},null,0);
  }
});
test("Peak taxi bay is off the carriageway in both renderers",()=>{
 const cab=new Function(src.slice(src.indexOf('function peakCab613('),src.indexOf('const peakViews613'))+';return peakCab613')();
 for(const at of [55,65])for(const view of [0,1,-1]){
  const faces=[];
  cab((...face)=>faces.push(face),at,view);
  assert.ok(faces.length>100&&faces.length<196);
  for(const face of faces)for(const [s,d,h] of face.slice(0,4)){
   assert.ok(Math.abs(s-at)<2.5&&d>5&&d<7.6&&h>=.169&&h<1.9)
  }
  const plates=faces.filter(face=>face[4]===0xf5f5df||face[4]===0xf2b82a);
  assert.equal(plates.length,view?1:2);
  if(view)assert.equal(plates[0][4],view>0?0xf5f5df:0xf2b82a)
 }
})
test('Repulse Bay arcade stays on the land side in both directions and retains its opening',()=>{
 const a=src.indexOf('function bayFront613('),b=src.indexOf('function Cu(A,e,t,i){',a);
 assert.ok(a>0&&b>a);
 const {bayFront613,bayLite613}=new Function(src.slice(a,b)+';return {bayFront613,bayLite613}')();
 const faces=[];
 bayFront613({quad:(p,q,r,s,col,alpha,kind)=>{
  for(const pt of [p,q,r,s])assert.ok(pt.every(Number.isFinite)&&pt[0]>=1.18);
  faces.push([col,kind]);
 },box:(x,y,z,w)=>assert.ok(x-w/2>1.1)});
 assert.ok(faces.length<410&&faces.some(([c])=>c===0x146050));
 assert.equal(faces.filter(([,k])=>k===-1).length,7);
 assert.equal(faces.filter(([,k])=>k===4||k===5).length,12);
 assert.ok(src.includes('S===9&&v<0&&l1+a*I>3496&&l1+a*I<3566'));
 for(const dir of [-1,1])for(const night of [false,true]){
  const colors=new Set();
  for(let m=3497;m<3566;m+=2){
   const ys=[];
   bayLite613((...args)=>{
    colors.add(args.pop());
    assert.ok(args.every(Number.isFinite));
    for(let i=0;i<8;i+=2){assert.ok((300-args[i])*dir>=0);ys.push((220-args[i+1])/5)}
   },()=>{},300,220,5,300,220,5,-dir,m-dir,dir,night,24);
   assert.ok(ys.length>0);
   if(Math.abs(m-3540)<6)assert.ok(ys.every(y=>y<7||y>25));
   if(m===3529||m===3555)assert.ok(ys.some(y=>y>10&&y<20));
  }
  assert.ok(colors.has(night?'#ffd893':'#efdbab')&&colors.has(night?'#0c3635':'#19634d'));
 }
});
test("Fei Ngo Shan villas share seven road plots in both directions and keep gates outside the kerb",()=>{
 const strip=src.slice(src.indexOf('2:[[14,1,"shelter"'),src.indexOf('4:[[16,-1,"road"'));
 const sites=[...strip.matchAll(/\[(\d+),(-?1),"wall",(\d+)\]/g)].map(([,m,v,w])=>[+m,+v,"wall",+w]);
 assert.deepEqual(sites.map(s=>s[0]),[3179,3241,3303,3301,3468,3504,3538]);
 const cache=new Map(),canvas=(width,height)=>({width,height,getContext(){return {fillRect(){}}}});
 const f=Function("zt","B5","jt",src.slice(src.indexOf("function villaGarden613("),src.indexOf("function shingFace46("))+";return {villaSite613,villaGarden613,villaPrint613,villaPanel613}")({2:sites},canvas,cache);
 for (const [m,v,,w] of sites){
  const style=(m+1)%3,box=(x,y,z,width,h,d)=>{assert.ok(x-width/2>.72&&Math.abs(z)+d/2<w/2&&h>0&&y>0)};
  f.villaGarden613(box,box,()=>{},5.58+style*.58,1.2+(2+m%2)*2.94,style);
  for(let s=3164;s<3554;s+=2){
   const a=f.villaSite613(s+1,v);
   assert.equal(a?.[0]===m,Math.abs(s+1-m)<w/2);
   if(Math.abs(s+1-m)<w/2){
    assert.equal(a[0],m);
    const left=(s+1-m+13)*24;
    assert.ok(left>=0&&left+48<=672)
   }
  }
 }
 for(const night of [false,true])for(const style of [0,1,2])for(const gate of [false,true]){
  const texture=f.villaPrint613(night,style,gate);
  assert.equal(texture,f.villaPrint613(night,style,gate));
  const project=dir=>{
   const commands=[],transforms=[];
   let depth=0;
   const ctx={canvas:{width:720},save(){depth++},restore(){depth--},
    transform(...p){transforms.push(p)},
    drawImage(image,x,y,w,h,...dest){
     assert.equal(depth,1);
     assert.ok(x>=0&&x+w<=image.width&&h===image.height&&dest.every(Number.isFinite));
     commands.push([x,w,...dest])
    }
   };
   const near=[30,70,170],far=[120,81,94];
   f.villaPanel613(ctx,dir,...(dir===1?near:far),...(dir===1?far:near),texture,24,48);
   assert.ok(commands.length>0&&commands.length<=96);
   assert.equal(depth,0);
   assert.equal(transforms.length,1);
   assert.equal(transforms[0][1],0);
   return [transforms,commands]
  };
  assert.deepEqual(project(1),project(-1))
 }
 assert.equal(cache.size,12)
});
