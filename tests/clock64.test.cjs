// Replay real rAF timestamps into the shipping input queue and physics.
// Rendering, audio and the player's storage are intentionally absent.
const test=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+a.length);
 assert.ok(i>=0&&j>i,a);return src.slice(i,j)
}
const {fo,l3}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';return {fo,l3}')({getItem:()=>null,setItem(){assert.fail('unexpected save')}},{sim14:false});
const bind=new Function('z1','auto','start','online',
 'const window={},W1={auto,assist:true,sim14:false},Ni={brake:0,throttle:0},ot=new Map,D4=new Set;'+
 'const fake={classList:{toggle(){}},firstElementChild:{lastChild:{}}},s0=()=>fake,KB={update(){}},requestAnimationFrame=()=>{};'+
 'let e0="race",c0="duel",d3=10000,o2=-start,ao=d3+start*1000,i3=null;'+
 'const resetTouches44=()=>{Ni.brake=Ni.throttle=0},f=online?{}:null,O0=(x,l,h)=>Math.min(h,Math.max(l,x));'+
 'if(f)z1._g20={live:f};'+
 part('let at=[],bi=null,X7=null;','const m2=(()=>{')+
 part('function U9(','function gm(')+
 part('function b(m,L){if(!z1?._g20?.live','function W(){const m=z1?._g20?.live')+
 'const m2={stepTime:b};'+part('function Rc(A){requestAnimationFrame(Rc);','if(z1.side604){')+'};'+
 'return {Rc,Qp,reset:ie,queued:at,fire(time,key,held){if(held)D4.add(key);else D4.delete(key);hp({type:held?"keydown":"keyup",timeStamp:time})}}');
const fakeRace=()=>{
 const ticks=[];
 return {time:0,ticks,step(dt,u){assert.equal(dt,1/120);this.time+=dt;ticks.push({...u})}}
};
const rates=[30,50,60,90,120,144];
function play(race,hz,edges=[],ms=2000,start=0,online=false){
 const api=bind(race,true,start,online);
 let next=0;
 for(let i=1;i<=Math.round(hz*ms/1000)&&!race.done;i++){
  const now=10000+1000*i/hz;
  // Some pointer samples arrive between rAF's timestamp and its callback.
  while(next<edges.length&&10000+edges[next][0]<=now+2){
   const [at,key,down]=edges[next++];api.fire(10000+at,key,down)
  }
  api.Rc(now)
 }
 return race
}
test('A wet Fei Ngo Shan duel finishes identically at 30/50/60/90/120 Hz',()=>{
 const route=l3(2,false),results=[];
 for(const hz of rates.slice(0,5)){
  const r=play(fo(route,{car:0,rival:1,ai:1,race608:'duel',assist:true,rain:true}),hz,[],360000);
  assert.ok(r.done);
  results.push([r.time,r.otherTime(),r.p.hit,r.bot.hit,r.won])
 }
 for(const r of results)assert.deepEqual(r,results[0]);
 assert.equal(results[0][4],false,'leaving the steering untouched must not beat a novice')
});
test('Steering reversals, braking, handbrake and short taps survive frame grouping and the start signal',()=>{
 const events=[[60,'KeyA',true],[314,'KeyS',true],[317,'KeyS',false],[321,'KeyA',false],
  [321,'KeyD',true],[398,'Space',true],[399,'Space',false],[456,'KeyD',false],
  [1014,'KeyS',true],[1141,'KeyS',false]];
 const expected=play(fakeRace(),120,events,2000,.3).ticks;
 assert.equal(expected.length,204);
 assert.equal(expected[0].steer,-1);
 assert.ok(expected[1].brake>0&&expected[1].brake<1);
 assert.ok(expected.some(t=>t.hand)&&expected.some(t=>t.steer>0));
 assert.ok(expected.every(t=>!t.brake||!t.throttle));
 for(const hz of rates)assert.deepEqual(play(fakeRace(),hz,events,2000,.3).ticks,expected,'rate '+hz)
});
test('The same timed steering and pedal inputs produce the same tyre and chassis state on a wet road',()=>{
 const track=l3(5,false);
 const edges=[];
 for(let i=0;i<15;i++){
  const t=4300+i*817,key=i%2?'KeyD':'KeyA';
  edges.push([t,key,true],[t+192,key,false],[t+221,'KeyS',true],[t+293,'KeyS',false])
 }
 const snapshot=hz=>{
  const {p,time}=play(fo(track,{assist:true,rain:true}),hz,edges,20000);
  return [time,p.s,p.x,p.v,p.steer,p.lateral,p.brake,p.slip,p.hit,p.gear,p.w14]
 };
 const reference=snapshot(120);
 for(const hz of rates)assert.deepEqual(snapshot(hz),reference,'rate '+hz)
});
test('Private peers account for pending fractional ticks once, independent of display refresh',()=>{
 for(const hz of rates){
  const r=play(fakeRace(),hz,[],2000,0,true);
  assert.equal(r.ticks.length,240,'rate '+hz)
 }
});
test('No held input or partial tick survives a pause; background gaps cannot produce unbounded catch-up',()=>{
 const r=fakeRace(),a=bind(r,false,0,false);
 a.fire(10001,'KeyW',true);a.Rc(10007);assert.equal(r.ticks.length,0);
 a.reset();a.Rc(10014);assert.equal(r.ticks.length,0);
 a.Rc(10018);assert.equal(r.ticks.length,1);assert.equal(r.ticks[0].throttle,0);
 a.Rc(10018);assert.equal(r.ticks.length,1);
 a.Rc(16018);assert.ok(r.ticks.length<=13)
});
test('Sector sampling stops at the first crossing even on a long render frame',()=>{
 const r=fakeRace(),api=bind(r,true,0,false);
 r.sectorTick64=()=>r.ticks.length===4;
 api.Rc(10080);assert.equal(r.ticks.length,4)
});
