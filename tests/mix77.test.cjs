// Exercise the real Web Audio scheduler and routing without a sound card.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const game=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
const first=game.lastIndexOf('(function(){"use strict";',game.indexOf('window.Sound='));
const source=game.slice(first,game.indexOf('})();var{sin:te',first)+5);
function run({enabled=true,position=445,drive=80,mp3=true}={}){
 const notes=[],levels=[],loops=[];
 const param=(value=0)=>({value,setValueAtTime(v){this.value=v},linearRampToValueAtTime(v){this.value=v},setTargetAtTime(v){assert.ok(Number.isFinite(v));this.value=v}});
 const node=()=>({out:[],connect(to){this.out.push(to);return to}});
 let ctx,synth,clock;
 class Context {
  constructor(){ctx=this;this.currentTime=0;this.state='running';this.destination=node()}
  createBuffer(n,len,rate){
   const data=Array.from({length:n},()=>new Float32Array(len));
   return {length:len,duration:len/rate,getChannelData:j=>data[j]}
  }
  createBufferSource(){return {...node(),playbackRate:param(1),start(at){this.at=at;(this.loop?loops:notes).push(this)},stop(){}}}
  createDynamicsCompressor(){return {...node(),threshold:param(),ratio:param(),knee:param(),attack:param(),release:param()}}
  createBiquadFilter(){return {...node(),frequency:param(),gain:param(),Q:param()}}
  createDelay(){return {...node(),delayTime:param()}}
  createStereoPanner(){return {...node(),pan:param()}}
  createGain(){const n={...node(),gain:param(1)};levels.push(n);return n}
 }
 const window={AudioContext:Context},env={
  window,document:{hidden:false,addEventListener(){}},setInterval(f){clock=f;return 1},clearInterval(){},
  W1:{finale28:enabled},e0:'race',$0:-1,z1:{time:3,bot:{s:40},p:{s:position}},B0:{length:900},
  ch(){},Pe:()=>0,p3:()=>[2,2,2,2,2,0],S5:name=>name==='drive28'?drive/100:.85,
  NightScore75:{attach(context,gate){synth=gate;if(mp3)gate.gain.value=0},scene(){},unlock(){},mute(){}}
 };
 vm.runInNewContext(source,env);
 const sound=window.Sound;
 sound.scene('race');sound.unlock();
 const ticks=n=>{for(let j=0;j<n;j++){ctx.currentTime+=.075;clock()}};
 const chain=src=>{let out=[];for(let n=src;n;n=n.out[0])out.push(n);return out};
 const keys=()=>notes.filter(n=>n.buffer.length===38400&&!chain(n).includes(synth));
 const score=()=>notes.filter(n=>chain(n).includes(synth)).map(n=>[n.at,n.buffer.length,n.playbackRate.value]);
 return {env,sound,notes,loops,keys,score,chain,ticks,levels}
}
test('500 m cue bypasses the muted synth once, obeys the drive slider and respects the switch',()=>{
 const race=run();race.ticks(10);
 const keys=race.keys();
 assert.equal(keys.length,4);
 keys.forEach((n,index)=>{
  assert.equal(n.playbackRate.value,2**(([62,65,69,74][index]-60)/12));
  assert.ok(Math.abs(n.at-keys[0].at-index*.047)<1e-6);
  assert.equal(race.chain(n)[2].gain.value,.8)
 });
 race.sound.scene('pause');race.ticks(5);race.sound.scene('race');race.ticks(20);
 assert.equal(race.keys().length,4);
 race.env.z1={...race.env.z1};race.ticks(6);
 assert.equal(race.keys().length,8);
 const disabled=run({enabled:false});disabled.ticks(8);
 assert.equal(disabled.keys().length,0);
 const silent=run({drive:0});silent.ticks(4);
 assert.equal(silent.chain(silent.keys()[0])[2].gain.value,0)
});
test('fixed fallback beat and arrangement, including a close duel inside 500 metres',()=>{
 const far=run({position:10,mp3:false}),near=run({position:456,mp3:false});
 near.env.z1.bot.s=454;
 far.ticks(80);near.ticks(80);
 assert.ok(far.score().length>12);
 assert.deepEqual(near.score(),far.score())
});
test('engine pulses feed pipe resonance without another loop, contact strength changes the panned crash',()=>{
 const r=run();
 const drive=throttle=>r.sound.drive({car:0,rpm:4300,throttle,speed:103,slip:.23,ownCar:{latG:.75,gear:3},rival:null});
 drive(0);
 const engine=r.loops.find(n=>n.buffer.length===12800);
 assert.equal(engine.out[0].out.length,2);
 const pipe=engine.out[0].out[1];
 assert.equal(pipe.type,'bandpass');
 const level=pipe.out[0].gain.value,count=r.loops.length;
 r.ticks(3);drive(1);
 assert.equal(r.loops.length,count);
 assert.ok(pipe.out[0].gain.value>level);
 function hit(strength,side){
  r.env.z1.p.w14={last:{strength,side}};
  const i=r.notes.length;
  r.sound.fx('hit');
  const path=r.chain(r.notes[i]);
  assert.equal(path[3].gain.value,.8);
  assert.equal(Math.sign(path[2].pan.value),side);
  return path[1].gain.value
 }
 assert.ok(hit(.9,1)>hit(.1,-1))
});
