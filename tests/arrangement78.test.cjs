// Actual catalog and streaming controller, with a deterministic clock.
// Make any attempt to change a playback rate fail the test immediately.
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const load=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const [F,E,S]=['full-speed','run-it-to-the-edge','ride-the-silver-line'];
function rig(song75=F,arrange76=true){
 const media=[],timers=new Map();
 function node(){
  return {connect(n){this.output=n},disconnect(){this.output=null},
   gain:{value:1,points:[],setValueAtTime(x){this.value=x},setTargetAtTime(x){this.value=x},
    cancelScheduledValues(){this.points=[]},linearRampToValueAtTime(x,t){this.points.push([t,x]);this.value=x}}}
 }
 class Audio{
  constructor(){this.currentTime=0;this.readyState=4;this.seekable={length:1,end:()=>this.duration};
   this.listeners={};this.paused=true;media.push(this)}
  set src(value){this.file=value;this.duration=c.get(path.basename(value,'.mp3')).seconds}
  get playbackRate(){return 1}
  set playbackRate(x){assert.fail('changed playback speed to '+x)}
  removeAttribute(){this.file=''}
  addEventListener(k,f){this.listeners[k]=f}
  emit(k){this.listeners[k]()}
  play(){this.paused=false;this.emit('playing');return Promise.resolve()}
  pause(){this.paused=true}
  load(){}
  at(t){this.currentTime=t;this.emit('timeupdate')}
 }
 const document={hidden:false,addEventListener(){},getElementById(){return null}};
 const [c,p]=vm.runInNewContext([load('songs.js'),load('soundtrack.js'),'[NightSongs75,NightScore75]'].join('\n'),
  {Audio,document,setTimeout:(f,ms)=>{timers.set(f,ms);return f},clearTimeout:f=>timers.delete(f)});
 const synth=node();
 p.connect({read:()=>({song75,arrange76,music28:100})});
 p.attach({currentTime:1,createGain:node,createMediaElementSource:m=>m.node=node()},synth,node());
 const play=(code='')=>{p.begin(code);p.grid();p.scene('race');return media.at(-1)};
 return {c,p,play,synth,media,flush(ms){for(const [f,t] of timers)if(t<=ms){timers.delete(f);f()}}}
}
test('offline shuffle never leaves the downloaded pool, including a single cached track',()=>{
 const {c}=rig();
 for(const song of c.tracks){
  for(const last of [null,...c.tracks.map(t=>t.id)])assert.equal(c.pick('','mix',last,()=>.997,[song]),song);
  assert.equal(c.pick('','mix',song.id,()=>0,[]),null)
 }
 assert.equal(c.pick('P07','off',S,()=>0,[c.get(F)]).id,S)
});
for(const [title,code] of [[F,'S01'],[E,'W03'],[S,'P07']]){
 test(title+' maintains original tempo from launch through a matched loop and a pause',()=>{
  const {p,c,media,play,synth}=rig('off'),a=play(code),edit=c.edits[title];
  p.road(0,2500,-3,true);assert.equal(a.currentTime,edit.launch-3);
  p.road(2,2300,1,true);a.at(edit.out-4);
  assert.equal(media.length,2);
  const b=media[1];b.emit('loadedmetadata');assert.equal(b.currentTime,edit.into);
  assert.ok(b.paused&&!a.paused);
  a.at(edit.out);assert.ok(!a.paused&&!b.paused);
  const out=a.node.output.gain.points,into=b.node.output.gain.points;
  assert.equal(out.length,20);assert.equal(into.length,20);
  for(let i=0;i<20;i++){
   const energy=out[i][1]**2+into[i][1]**2;
   assert.ok(Math.abs(energy-into[19][1]**2)<1e-6)
  }
  assert.equal(synth.gain.value,0);
  p.scene('pause');assert.ok(a.paused&&b.paused);
  p.scene('race');assert.ok(a.paused&&!b.paused);assert.equal(b.currentTime,edit.into);
  assert.equal(p.current(),c.get(title).title)
 })
}
test('the last 500 m can cue a chorus at the original tempo exactly once',()=>{
 const {media,p,c,play}=rig(E),a=play();
 a.at(84);p.road(84,501,1,true);assert.equal(media.length,1);
 p.road(84,498,1,true);
 const b=media[1],edit=c.edits[E];b.emit('loadedmetadata');
 assert.equal(b.currentTime,edit.finish);
 const out=edit.anchor+Math.ceil((84+1.6-edit.anchor)/(4*edit.beat))*4*edit.beat;
 a.at(out);assert.ok(!b.paused);
 p.road(86,425,1,true);assert.equal(media.length,2);
 p.flag();assert.ok(b.node.output.gain.value<.5)
});
test('an original playthrough keeps its intro, chorus and outro, with no standby stream',()=>{
 const {p,c,media,play}=rig(S,false),a=play();
 p.road(0,2500,-3,true);assert.equal(a.currentTime,0);
 a.at(84);p.road(84,498,1,true);a.at(c.edits[S].out-.3);a.at(a.duration-5);
 assert.equal(media.length,1);assert.ok(!a.paused)
});
test('failed standby does not interrupt the lead, late events cannot steal the next race',()=>{
 const {c,p,media,play,synth}=rig(),a=play('S01');
 a.at(c.edits[F].out-2);const b=media[1];b.emit('error');
 assert.ok(!a.paused);assert.equal(synth.gain.value,0);
 p.scene('menu');const fresh=play('P07');
 b.emit('playing');a.emit('ended');
 assert.equal(p.current(),c.get(S).title);assert.ok(!fresh.paused)
});
test('shuffle dissolves to a different title and never preloads an album at launch',()=>{
 const {media,play,p,flush}=rig('mix'),a=play(),title=p.current();
 assert.equal(media.length,1);
 a.at(a.duration-7);const b=media[1];b.emit('loadedmetadata');
 assert.notEqual(a.file,b.file);a.at(a.duration-3.3);flush(2300);
 assert.notEqual(p.current(),title);assert.ok(!b.paused&&a.paused);
 p.scene('menu');flush(200);assert.ok(b.paused)
});
