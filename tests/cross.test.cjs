const test=require('node:test'),assert=require('node:assert/strict');
const {game,slice,read}=require('./story80-fixture.cjs');
const src=read('night.js');
const base={ch:0,times:{},sectors:{},clears:{},car:0,cam:0,quality:0,plays:0,wins:0,choices:{},badges:{}};
const validate=new Function('V7','Night80','Mo','z3',slice(src,'function A6(A){','const Sp=A=>')+';return A6')(
 base,game().night,()=>{},x=>x);
const pack=saga80=>({format:'night-pass/save/1',slots:[{...base,saga80},null,null,null]});
test('Imported story is normalized by the same code as a local read. Legacy seasons do not replace it',()=>{
 for(const n of [0,7,8,14,15,20,21]){
  const saga={done:n-1,choices:{5:'tak',13:'man',20:'viv'},checkpoint:{n,part:'pre',frame:1},
   results:{5:{time:93,best:95,lead:-1,won:true}},favorites:{sho:900}};
  const incoming=validate(pack(structuredClone(saga))).slots[0].saga80;
  assert.deepEqual(incoming,game(saga).night.state());
  assert.equal(incoming.favorites.sho,undefined);
  assert.equal(incoming.choices[20],n>=20?'viv':undefined);
  if(n>=5)assert.equal(incoming.results[5].best,93);
  const restored=game(incoming);restored.night.resume();
  assert.equal(restored.scene.n,n);assert.equal(restored.scene.start,1)
 }
 for(const saga of [undefined,null,1,[],{done:4,choices:{5:'<script>'}}])
  assert.throws(()=>validate(pack(saga)),/invalid/);
 for(const i of [2,3]){
  const old=pack({done:8});old.slots[i]={phase:'credit',runs:[]};
  assert.throws(()=>validate(old),/invalid/)
 }
});
test('Malformed times, stale relay legs, bad frames and impossible choices cannot restore phantom progress',()=>{
 const {normalize}=game().night;
 for(const done of [22,3.5,'19',Infinity,-2,null])assert.equal(normalize({done}).done,-1);
 for(const patch of [{time:0},{time:-1},{time:7201},{lead:NaN},{time:Infinity},{lead:'1'}]){
  assert.deepEqual(normalize({done:4,results:{3:{time:22,lead:1,...patch}}}).results,{})
 }
 for(const n of [14,21]){
  const x={done:n-1,checkpoint:{n,part:'grid',frame:0},first:{n,time:21,lead:2}};
  assert.deepEqual(normalize(x).first,x.first);
  for(const change of [{n:n-1},{time:-1},{lead:0},{lead:NaN},{lead:-1}])
   assert.equal(normalize({...x,first:{...x.first,...change}}).first,null);
  for(const part of ['pre','post','missing'])assert.equal(normalize({...x,checkpoint:{n,part}}).first,null)
 }
 for(const frame of [-1,2.2,'3',40,Infinity])
  assert.equal(normalize({done:7,checkpoint:{n:8,part:'pre',frame}}).checkpoint.frame,0);
 for(const checkpoint of [{n:20,part:'grid'},{n:20,part:'post'},{n:19,part:'pre'},{n:21,part:'pre'}])
  assert.equal(normalize({done:19,checkpoint}).checkpoint,null);
 const x=normalize({done:19,choices:{5:'lei',13:'ting',20:'ting',1:'tak'},results:{20:{time:30,lead:5}}});
 assert.deepEqual(x.choices,{13:'ting',20:'ting'});assert.deepEqual(x.favorites,{ting:24});
 assert.deepEqual(x.results,{});assert.deepEqual(normalize(x),x)
});
test('After restore, keep only a numeric release parameter and clear stale links and invites',()=>{
 const url='https://example.test/night-pass/';
 const clean=new Function('location','document',slice(src,'function restoredURL44()','function kp(A){')+';return restoredURL44()');
 for(const version of ['80.0','80.0.1','oops',null])
  assert.equal(clean({href:url+'?v=2&chapter=21#invite'},{querySelector:()=>version&&{src:'night.js?v='+version}}),
   url+(version?.startsWith('80')?'?v='+version:''))
});
