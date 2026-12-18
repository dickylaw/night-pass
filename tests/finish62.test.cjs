const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const replay=new Function(read('finish-replay.js')+';return NightFinish62')();
const src=read('night.js');
const code=(start,end)=>{
 const i=src.indexOf(start),j=src.indexOf(end,i+1);
 assert.ok(i>=0&&j>i);return src.slice(i,j)
};
const near=(i,j)=>assert.ok(Math.abs(i-j)<1e-7,i+' ≠ '+j);
test('Recorded time and the cinematic clock are reversible, including a short finish clip',()=>{
 for(let i=0;i<=1000;i++){
  const s=i/1000;near(replay.progress(replay.position(s)),s)
 }
 const c=replay.create(2.37,6200);
 assert.equal(c.tick(4000),false);assert.equal(c.tick(6200),true);
 near(c.s,1);assert(c.paused);
 c.toggle(7210);near(c.s,0);
 c.tick(7450);c.toggle(7450);const stop=c.s;
 c.dirty=false;c.tick(9000);near(c.s,stop);assert(!c.dirty);
 c.toggle(9091);c.tick(9101);assert(c.s>stop&&c.s<stop+.01)
});
test('Constant replay rates track seconds after seeking in either direction, without advancing a pause',()=>{
 for(const seconds of [4.8,3.314,1.184])for(const [i,rate] of [1,.5,.25].entries()){
  const c=replay.create(seconds,6200);c.rate=i+1;
  for(const s of [.15,.37,.005]){
   c.seek(s);c.tick(91002);near(c.s,s);
   c.toggle(92000);c.tick(92500);near(c.s,s+.5*rate/seconds)
  }
  c.tick(150000);near(c.s,1);assert(c.paused);
  c.seek(-.4);near(c.s,0);c.seek(1.3);near(c.s,1)
 }
});
test('Previous and next step through uneven sample times at both ends',()=>{
 const times=[0,.001,.24,.312,.316,1];
 for(const [i,s] of times.entries())for(const d of [-1,1]){
  near(replay.adjacent(times,s+1e-10,d),times[i+d]??s)
 }
 assert.equal(replay.adjacent(times,.3,-1),.24);
 assert.equal(replay.adjacent(times,.3,1),.312)
});
const frame=(t,gap,hit=0,brake=0)=>({time:t,p:{s:20*t,hit,brake},bot:{s:20*t-gap,finishTime:null}});
test('Race highlight selects the last pass and resolves level running between samples',()=>{
 const points=[frame(25,9),frame(26,-1),frame(26.25,1),frame(27,2),frame(27.5,-2),frame(28,-4)];
 const original=JSON.stringify(points);
 const jump=replay.highlight(points,28,2,false);
 assert.equal(jump.label,'被超前');near(jump.s,.625);
 assert.equal(replay.highlight(points,28,2,true).label,'並排');
 assert.equal(replay.highlight(points,28,.2,false),null);
 assert.equal(JSON.stringify(points),original)
});
test('No false overtake after a rival finished, in a ghost, or when passing a team-mate',()=>{
 for(const key of ['finishTime','g20ghost']){
  const f=[frame(0,-9),frame(1,7),frame(2,20)];f[1].bot[key]=1;f[2].bot[key]=1;
  assert.equal(replay.highlight(f,2,2,false),null)
 }
 const solo=[frame(0,-18),frame(1,-9,0,.7),frame(2,-4,0,.82)].map(f=>({...f,bot:null}));
 const stop=replay.highlight(solo,2,2,false);
 assert.equal(stop.label,'重煞');near(stop.s,1);
 solo[1].p.hit=1;assert.equal(replay.highlight(solo,2,2,false).label,'碰撞')
});
test('All fixed camera cuts accept solo, side-by-side and reverse runs, in both renderers',()=>{
 const p=Object.freeze({s:250,x:1.4});
 for(const bot of [null,{s:250,x:-1.3},{s:232,x:1.1},{s:253,x:0,finishTime:2}])
 for(const side of [1,-1])for(const lite of [true,false])for(const id of [1,2,3]){
  const [eye,aim,fov]=replay.angle(id,p,bot,3.6,side,lite);
  assert([...eye,...aim,fov].every(Number.isFinite));
  assert(Math.abs(eye[1])<3.6&&Math.abs(eye[0]-aim[0])>=5);
  assert.equal(eye[0]>aim[0],id===2);
  if(lite)assert(eye[2]<=4.15)
 }
});
test('Seeking interpolates individual wheel slip and brake temperatures without rewriting race data',()=>{
 const tyre=n=>({rotationOffset:n,rotor:50+n*4});
 const p=n=>({s:n,w14:{sim:true,tyres:[n,n+2,n+3,n+7].map(tyre)}});
 const t=[{time:3,p:p(6),bot:null},{time:5,p:p(30),bot:null}];
 const sample=new Function('F4','O0',code('function FU(A){','function Ac()')+';return FU')(t,(s,l,h)=>Math.min(h,Math.max(l,s)));
 const before=JSON.stringify(t);
 for(const [time,n] of [[5,30],[4,18],[3,6],[4.5,24],[3.5,12]]){
  const r=sample(time);assert.equal(r.bot,null);near(r.p.s,n);
  assert.deepEqual(r.p.w14,p(n).w14)
 }
 assert.equal(JSON.stringify(t),before);
 const block=code('function B9(A,e=!1)','function oc(');
 assert(!/\.step\(|K2\(\)|localStorage|m2\.raced\(/.test(block));
 assert(src.includes('A.repeat||m2.raced(z1)'))
});
test('Either car can light the vehicle ahead, while crests, hairpins, ghosts and daylight block the beam',()=>{
 const beam=new Function('uA',code('function followBeam62(', 'function updateCarLight613(')+';return followBeam62')(
  (track,s,x=0)=>({x,y:track.crest&&s===5?1:0,z:-s,a:track.angle||0}));
 const a={s:10,x:0},b={s:0,x:0};
 const shoot=(p,q,track={})=>beam(track,p,q,{x:p.x,y:0,z:-p.s});
 near(shoot(a,b).power,.75);
 assert.equal(shoot(b,a),0);
 assert.equal(shoot(a,{...b,x:5}),0);
 assert.equal(shoot(a,b,{crest:true}),0);
 assert.equal(shoot(a,b,{angle:Math.PI}),0);
 assert.equal(shoot({...a,g20ghost:true},b),0);
 assert.equal(shoot(a,{...b,g20ghost:true}),0);
 assert.equal(shoot({...a,s:40},b),0);
 assert(src.includes('beam:g?0:followBeam62(l,$,V===this.rival?r:n,r1)'))
});
