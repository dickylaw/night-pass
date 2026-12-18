// Contact tests exercise the production fixed step with unmodified pedal input.
const test=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i,a);
 return src.slice(i,j)
}
const {w8,O3,qh,f8,Y4}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';return {w8,O3,qh,f8,Y4}')({getItem:()=>null,setItem(){assert.fail('saved during impact')}},{sim14:false});

const road={w:3.75,k:0,grade:0},dt=1/120;
function strike(side,v,normal){
 const p=w8(side*3,O3(0,0,false));
 Object.assign(p,{v,speed:v*3.6,lateral:normal*side,gear:3,rpm:5100});
 qh(p,road,dt);
 assert.equal(p.hit,1);
 return p
}

test('fast angled strikes shed more of the entry speed, brushes still carry momentum',()=>{
 for(const side of [-1,1]){
  const medium=strike(side,20,5),fast=strike(side,32,5),graze=strike(side,32,.12);
  assert(fast.v/32<medium.v/20-.08);
  assert(fast.v>5&&fast.v<8.5);
  assert(graze.v/32>.85);
  assert(graze.scrub61<.04);
  assert(fast.lateral*side<0)
 }
});

test('lifting or unwinding after a strike releases tyre scrub, with steering and drive still live',()=>{
 for(const side of [-1,1]){
  const recover=(steer,throttle)=>{
   const p=strike(side,32,5);
   for(let i=0;i<60;i++){
    const s=p.s;
    f8(p,{steer,throttle,brake:0,hand:false},road,dt,false,true,false);
    Y4(p,dt);
    assert.equal(p.throttle,throttle);
    assert(p.s>s)
   }
   assert.equal(p.hit,1);
   assert.equal(p.railTime64,0);
   return p
  };
  const locked=recover(-side,1),lift=recover(-side,0),straight=recover(0,1);
  assert(lift.scrub61<locked.scrub61*.6);
  assert(straight.scrub61<locked.scrub61*.6);
  assert(locked.steer*side<-.9&&locked.lateral*side<-.6);
  assert(straight.v>locked.v&&locked.v>lift.v)
 }
});

test('two seconds of wall pressure drain momentum consistently, clearing the wall stops the drag',()=>{
 for(const side of [-1,1])for(const hz of [30,60,120]){
  const p=strike(side,35,.16);
  for(let n=0;n<2*hz;n++){
   p.x=3*side;
   qh(p,road,1/hz)
  }
  assert(p.v>5.8&&p.v<6.4);
  assert.equal(p.hit,1);
  p.x=0;
  const free=p.v;
  qh(p,road,1/hz);
  assert.equal(p.v,free);
  assert.equal(p.railTime64,0)
 }
});
