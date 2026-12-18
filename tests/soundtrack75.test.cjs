// Run both shipped scripts with an instrumented Audio graph. No network or timers.
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const F='full-speed',E='run-it-to-the-edge',S='ride-the-silver-line';
function player(pref='mix'){
 const media=[],events={},later=new Map(),settings={song75:pref,music28:100};
 const node=()=>({connect(out){this.to=out},disconnect(){this.to=null},gain:{setTargetAtTime(v){this.value=v}}});
 const synth=node(),bus=node();
 const document={hidden:false,addEventListener:(name,cb)=>events[name]=cb,getElementById:()=>null};
 const wait=(fn,ms)=>{later.set(fn,ms);return fn};
 const tick=ms=>{for(const [f,t] of later)if(t<=ms){later.delete(f);f()}};
 class Audio {
  paused=true; currentTime=0; listeners={};
  constructor(){media.push(this)}
  addEventListener(k,fn){this.listeners[k]=fn}
  emit(k){this.listeners[k]()}
  play(){this.paused=false;this.emit('playing');return Promise.resolve()}
  pause(){this.paused=true}
  removeAttribute(k){delete this[k]}
  load(){}
 }
 const ctx=vm.createContext({document,Audio,setTimeout:wait,clearTimeout:k=>later.delete(k)});
 const [lib,p]=vm.runInContext([read('songs.js'),read('soundtrack.js'),'[NightSongs75,NightScore75]'].join('\n'),ctx);
 p.connect({read:()=>settings});
 p.attach({currentTime:0,createGain:node,createMediaElementSource:m=>m.source=node()},synth,bus);
 const start=code=>{p.begin(code);p.scene('race')};
 return {lib,p,media,synth,bus,settings,start,tick,
  hide(value){document.hidden=value;events.visibilitychange()}}
}
test('the complete tracks are linked by stable ids and loaded only when needed',()=>{
 const {lib,media}=player();
 assert.equal(media.length,0);
 assert.equal(new Set(lib.tracks.map(t=>t.id)).size,lib.tracks.length);
 for(const t of lib.tracks){
  assert.match(t.id,/^[a-z0-9]+(-[a-z0-9]+)*$/);
  assert.ok(t.seconds>0&&t.gain>0);
  assert.ok(!t.cue||t.cue<t.seconds);
  assert.ok(fs.statSync(path.join(root,'assets/music/'+t.id+'.mp3')).size>0)
 }
 for(const [id,seconds] of [[F,181.92],[E,221.96],[S,210]]){
  const t=lib.get(id);
  assert.ok(Math.abs(t.seconds-seconds)<.1&&t.cue>40&&t.cue<55);
  const bytes=fs.readFileSync(path.join(root,'assets/music/'+t.id+'.mp3'));
  assert.ok(bytes.length>3500000);
  assert.equal(bytes[0],255);
  assert.equal(t.wave.length,94)
 }
});
test('both story branches, all 21 grids and the return trip override free preference without editing it',()=>{
 const {lib,p,settings,start}=player('off');
 const ids={F,E,S};
 for(const [season,order] of Object.entries({S:'FESEFSF',W:'FEESEEF',P:'FESFEES'})){
  [...order].forEach((c,i)=>{
   const code=season+'0'+(i+1);
   assert.equal(lib.chapter(season==='S'?'story':'drama',i,{drama:code}),code);
   assert.equal(lib.story[code],ids[c]);
   start(code);assert.equal(p.current(),lib.get(ids[c]).title);p.scene('menu')
  })
 }
 const k=lib.chapter('story',0,{home43:true});
 assert.equal(k,'return43');start(k);assert.equal(p.current(),lib.get(S).title);
 assert.equal(settings.song75,'off');p.scene('menu');start();assert.equal(p.current(),'')
});
test('mix avoids a repeat on track end and invalid or older preferences resolve safely',()=>{
 const {lib,media,p,start}=player();
 for(const key of [null,{},undefined,'old-song','__proto__'])assert.equal(lib.preference(key),'mix');
 assert.equal(lib.chapter('duel',0,{drama:'S01'}),'');
 for(const t of lib.tracks)for(const r of [0,.9999])assert.notEqual(lib.pick('','mix',t.id,()=>r).id,t.id);
 start();let first=p.current();media[0].emit('ended');
 assert.notEqual(p.current(),first);assert.equal(media.length,2)
});
test('a single song and a fixed story repeat, pause keeps their exact playhead, exit releases the stream',()=>{
 for(const code of ['','P07']){
  const {p,media,hide,start,synth,bus,tick}=player(F);
  start(code);const m=media[0];assert.equal(synth.gain.value,0);
  assert.equal(m.source.to.to,bus);assert.ok(m.source.to.gain.value>0);
  m.currentTime=29;p.scene('pause');assert.ok(m.paused);
  hide(true);p.scene('race');assert.ok(m.paused);
  hide(false);assert.ok(!m.paused);assert.equal(m.currentTime,29);
  p.mute(true);assert.ok(m.paused);p.mute(false);assert.ok(!m.paused);
  m.paused=true;m.emit('ended');assert.equal(m.currentTime,0);assert.equal(media.length,1);
  assert.ok(!m.paused);p.scene('result');tick(150);
  assert.ok(m.paused);assert.equal(m.src,undefined);assert.equal(synth.gain.value,1)
 }
});
test('engine-only takes no stream, and zero music level or global mute prevents a new stream',()=>{
 const {settings,start,p,media,synth}=player('off');
 start();assert.equal(synth.gain.value,0);assert.equal(media.length,0);
 settings.music28=0;start('W03');assert.equal(media.length,0);
 p.mute(true);settings.music28=50;p.scene('race');assert.equal(media.length,0);
 p.mute(false);assert.equal(media.length,1);assert.match(media[0].src,/run-it-to-the-edge/);
 assert.ok(media[0].source.to.gain.value<.32)
});
test('unavailable audio and a stalled stream restore the original score, late events cannot affect the next race',()=>{
 for(const event of ['waiting','error']){
  const {p,media,start,synth,tick}=player(E);
  start();media[0].emit(event);tick(13000);
  assert.equal(synth.gain.value,1);assert.ok(media[0].paused);
  p.scene('menu');start('S03');media[0].emit('ended');media[0].emit('playing');
  assert.equal(p.current(),'Ride the Silver Line');assert.equal(synth.gain.value,0)
 }
});
