const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
const code=src.slice(src.indexOf('const m2=(()=>{'),src.indexOf('function Ki(A){m2.online(A)}'));

// The same closure as the browser. Expose the room only to this fixture,
// never to the game UI. No real ICE candidates or invitation codes here.
function fixture(){
 const events={},cleared=new Set(),cfg={route:5,day:2,rain:false,reverse:false,assist:true,sim:false};
 const state={
  window:{addEventListener:(k,v)=>events[k]=v},queueMicrotask:()=>{},
  document:{getElementById:()=>({href:'https://example.test/game/night.js?v=63.0'})},
  location:{origin:'https://example.test',pathname:'/game/',search:'?hub=online',hash:'#invite=old'},
  clearTimeout:v=>cleared.add(v),clearInterval:v=>cleared.add(v),W1:{car:1}
 };
 const slice=code.replace('return{stepTime:b,accepted:G,',`
  let e0="race",z1;
  v1=()=>{e0="ghostHub"};
  return{
   enter(room,screen){
    f=room;e0=screen;R='ready';M={};J='old';z1={_g20:{live:room}};
    room.game=z1;room.config=${JSON.stringify(cfg)}
   },
   inspect:()=>({room:f,screen:e0,offer:M,copy:J,stage:R,notice:x}),
   lost:T,base:shareBase63,stepTime:b,accepted:G,`);
 const api=new Function(...Object.keys(state),slice+';return m2')(...Object.values(state));
 return {api,events,cleared}
}
function room(){
 const sent=[];
 const dc={readyState:'open',send:data=>sent.push(JSON.parse(data)),close(){this.readyState='closed'}};
 const pc={connectionState:'connected',close(){this.connectionState='closed'}};
 return {sent,pc,dc,active:true,joined:true,invite:'offer',reply:'reply',timeout2:1,timeout:2,ping:3,away:4,start:5,expiry:6}
}
function checkClosed(r){
 assert.equal(r.dc.readyState,'closed');
 assert.equal(r.pc.connectionState,'closed');
 assert.equal(r.invite,'');assert.equal(r.reply,'')
}
test('suspension closes both transports exactly once and keeps the solo simulation running',()=>{
 const {api,cleared}=fixture(),r=room();
 api.enter(r,'race');
 api.suspend();api.suspend();
 checkClosed(r);
 assert.deepEqual(r.sent,[['exit']]);
 assert.deepEqual([...cleared].sort(),[1,2,3,4,5,6]);
 assert.equal(api.inspect().room,null);
 assert.equal(api.inspect().screen,'race');
 assert.equal(api.stepTime(500,1/60),1/60);
 assert(r.game._g20.live.lost)
});
test('lost connection, send failure and late callbacks cannot close a newer room',()=>{
 const {api}=fixture(),old=room(),next=room();
 api.enter(old,'race');
 old.dc.send=()=>{throw Error('already closed')};
 api.suspend();
 checkClosed(old);
 api.enter(next,'race');
 api.lost(old);
 assert.equal(next.dc.readyState,'open');
 assert.equal(api.inspect().room,next);
 api.lost(next);
 checkClosed(next);
 assert.equal(next.sent.length,0)
});
test('a cached lobby returns without a stale host button or a discarded invitation',()=>{
 for(const joined of [false,true]){
  const {api,events}=fixture(),r={...room(),active:false,joined};
  api.enter(r,'ghostHub');
  events.pagehide({persisted:true});
  checkClosed(r);
  const {room:peer,screen,offer,copy,stage,notice}=api.inspect();
  assert.equal(peer,null);assert.equal(screen,'ghostHub');assert.equal(offer,null);
  assert.equal(copy,'');assert.equal(stage,'');assert.match(notice,/重新配對/)
 }
});
test('share uses the loaded bundle and no unrelated hash or launch parameters',()=>{
 const {api}=fixture();
 assert.equal(api.base(),'https://example.test/game/?v=63.0');
 assert.equal(api.share({_g20:{token:'run'}}),'https://example.test/game/?v=63.0#ghost=run')
});
