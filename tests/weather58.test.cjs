const assert=require('node:assert/strict');
const {test}=require('node:test');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(from,to){
 const i=src.indexOf(from),j=src.indexOf(to,i+1);
 assert.ok(i>=0&&j>i,from);
 return src.slice(i,j)
}
const storage=new Map();
const {fo,l3,sky58,w8,f8,O3,sessionRain58,setupRain58,driver58,reading58,pb}=
 new Function('localStorage','W1',part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';const o5=[],Gi=[],zt=[],y7=[],r2=[],f9=[],r8=[],vA={},dc=["tung","lantau","taitam","repulse","taipo","paktam","luk"];'+
 part('function rm(A,e){const t=', ';var fc=()=>')+';const '+part('Ai=[["engine"',',q6=A=>')+';'+
 part('function g3(A={})','function oQ(')+
 ';const _A=Object.keys(Hh).map(name=>({name}));'+part('const lane60=','function rivalButton58(')+
 'const c9=()=>true,c0="duel",M4=a=>!a.route||a.route===5;'+part('var ZB=A=>',',ct=null;')+';'+
 part('const sessionRain58=','function stormBrief58(')+
 'return {fo,l3,sky58,w8,f8,O3,sessionRain58,setupRain58,driver58,reading58,pb:x5}')(
 {getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},{sim14:false});
const mountain=l3(0);
test('shower follows the race clock, clears the air before the road, and supports seeking',()=>{
 const r=fo(mountain,{dynamic58:true}),w=r.weather58;
 assert.deepEqual(w.sample(231),{wet:0,puddle:0});
 r.step(8,{brake:1});assert.ok(w.rain>w.wet&&w.wet>0);
 const time=r.time,wet=w.wet;
 for(const dt of [0,-1,NaN])r.step(dt);
 assert.equal(r.time,time);assert.equal(w.wet,wet);
 for(const hz of [30,60,120]){
  const a=fo(mountain,{dynamic58:true});
  for(let i=0;i<8*hz;i++)a.step(1/hz,{brake:1});
  assert.ok(Math.abs(a.weather58.wet-wet)<1e-10)
 }
 w.update(.62*w.duration);
 assert.equal(w.rain,0);assert.ok(w.wet>.75&&w.pool(231)>.5);
 w.update(w.duration);assert.equal(w.wet+w.standing+w.puddle,0);
 w.update(time);assert.equal(w.wet,wet)
});
test('standing water stays at the same physical location in both directions on all roads',()=>{
 for(let route=0;route<=12;route++){
  const normal=l3(route),reverse=l3(route,true);
  assert.equal(normal.route,route);
  const one=sky58(normal).update(26),two=sky58(reverse).update(26);
  let max=0;
  for(let s=0;s<normal.length;s+=5){
   assert.equal(one.pool(s),two.pool(reverse.length-s));max=Math.max(max,one.pool(s));
   if(route===5)assert.equal(one.pool(s),sky58(mountain).update(26).pool(s))
  }
  assert.ok(max>.9)
 }
});
test('the same compound stays mounted, including through standing water and on the rival',()=>{
 const loss=[];
 for(let tyres=0;tyres<3;tyres++){
  const r=fo(mountain,{car:0,tune:{tyres},rival:0,ai:2,dynamic58:true});
  const w=r.weather58,p=r.p,b=r.bot;
  p.s=231;b.s=0;p.v=b.v=34;w.update(26);
  const base=O3(0,{tyres},true);
  assert.equal(b.spec.grip,O3(0,0,true).grip);
  assert.ok(p.spec.grip<base.grip&&p.spec.brakes<base.brakes);
  loss.push(1-p.spec.grip/base.grip);
  p.v=7;w.update(26);assert.ok(Math.abs(p.spec.grip-base.grip)<1e-9);
  w.update(w.duration);assert.equal(p.spec.compound14,tyres);
  assert.equal(p.spec.grip,O3(0,{tyres},false).grip)
 }
 assert.ok(loss[1]>loss[0]&&loss[0]>loss[2])
});
test('100 km/h level braking reverses the dry tyre advantage and recovers progressively',()=>{
 const ground={k:0,w:5,grade:0,dir:1};
 function stop(tyres,time){
  const r=fo(mountain,{car:0,tune:{tyres},dynamic58:true});
  const w=r.weather58.update(time);
  const p=w8(0,{...r.p.spec});Object.assign(p,{v:100/3.6,gear:4,rpm:4500});
  for(let i=0;i<1200&&p.v>0;i++)f8(p,{brake:1},ground,1/120,w.wet,false,false);
  assert.equal(p.v,0);return p.s
 }
 assert.ok(stop(1,0)<stop(0,0)&&stop(0,0)<stop(2,0));
 assert.ok(stop(1,25)>stop(0,25)&&stop(0,25)>stop(2,25));
 assert.ok(stop(1,25)>stop(1,160)&&stop(1,160)>stop(1,280));
 assert.equal(stop(1,0),stop(1,280))
});
test('borrowed tyres preserve garage and legacy presets, PB and rematch keys stay separate',()=>{
 const tune={engine:2,tyres:1,brakes:1,gears:2,geo15:[1,2,1,2,2],p25:[1,1,0]};
 const dry={route:0,day:2,car:0,rain:false,tune,ai:3,assist:true,reverse:false};
 sessionRain58.enabled=true;sessionRain58.tyre=2;reading58.selected=2;
 const wet={...dry,rain:true},storm={...dry};
 setupRain58(storm);
 assert.equal(tune.tyres,1);
 assert.deepEqual(storm.tune,{...tune,tyres:2});
 assert.equal(new Set([dry,wet,storm].map(pb)).size,3);
 for(const item of [dry,wet,storm])driver58(item,false);
 assert.equal(new Set([dry,wet,storm].map(o=>o.tactics58)).size,3);
 for(const preset of [1,2]){
  const opt={...dry,tune:preset};setupRain58(opt);
  const race=fo(mountain,opt);
  assert.equal(race.p.spec.power,O3(0,preset,false).power);
  assert.notEqual(pb(opt),pb({...opt,tune:{tyres:2}}))
 }
 assert.equal(fo(mountain,{...storm,team39:true,tow46:true}).weather58,undefined);
 assert.equal(fo(mountain,dry).weather58,undefined)
});
test('the AI slows on wet corners and projected finish time never moves the race clock',()=>{
 const r=fo(mountain,{dynamic58:true,ai:3,rival:1,driver30:'卓仔'});
 r.step(32,{brake:1});
 assert.ok(r.bot.pace58<1&&r.bot.s>200);
 Object.assign(r.p,{s:mountain.length-.05,x:0,v:26,gear:4});
 r.step(1/60,{throttle:1});
 assert.ok(r.done&&r.won);
 const snapshot=()=>JSON.stringify([r.weather58,r.p,r.bot,r.time]);
 const before=snapshot(),predicted=r.otherTime();
 assert.ok(predicted>r.time&&predicted<600);
 assert.equal(r.otherTime(),predicted);assert.equal(snapshot(),before)
});
