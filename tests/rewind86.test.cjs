const {test}=require('node:test'),assert=require('node:assert/strict');
const {read,slice}=require('./story80-fixture.cjs');
const src=read('night.js');
const code=['scenes80','night80','saves','dates84','bonds-data','bonds','side-stories','mail'].map(id=>read(id+'.js')).join('\n');
const base={ch:0,times:{},sectors:{},clears:{},car:0,cam:0,quality:1,plays:0,wins:0,choices:{},badges:{}};
const {save,night,validate,promises,sides}=new Function('V7','Mo','z3',code+'\n'+slice(src,'function A6(A){','const Sp=A=>')+
 ';return {save:NightSave47,night:Night80,validate:A6,promises:NightPromise73,sides:NightSide604}')(base,()=>{},x=>x);
const race=(patch={})=>({time:130,won:true,lead:1,best:112,...patch});
const pack=(done,results={},other={})=>({time:123,format:'night-pass/save/1',slots:[{
 ...structuredClone(base),saga80:{done,results},...other
},null,null,null]});
function fixture(here){
 const keys=['a','b','c','d'],rows=new Map([['a',JSON.stringify(here.slots[0])]]);
 const store={getItem:k=>rows.get(k)??null,setItem:(k,v)=>rows.set(k,v),removeItem:k=>rows.delete(k)};
 const manager=save.create({keys,base:()=>base,validate,read:()=>store});
 const disk=()=>JSON.parse(rows.get('a'));
 const restore=(target,keep=false)=>manager.restore(keys.map(store.getItem),target.slots,'undo',true,undefined,undefined,keep);
 return {restore,disk,manager,rows,keys}
}
test('R85 story rewind protects earned times, photos, clean runs and leads, without moving a chapter or rewriting the finish',()=>{
 const f=fixture(pack(21,{
  1:race({clean83:true,best:94}),10:race({photo83:2,clean83:true}),
  21:race({best:95,time:101,lead:4.1,lastLead86:.1})}));
 const old=pack(21,{
  1:race({lead:-1,best:102,move59:'swap'}),10:race({lead:-2,best:107,photo83:0}),
  21:race({lead:5,lastLead86:4})});
 const before=f.rows.get('a'),preview=f.manager.storyPreview(old);
 assert.equal(before,f.rows.get('a'));
 assert.equal(old.slots[0].saga80.results[10].photo83,0);
 f.restore(old);
 const now=f.disk();assert.deepEqual(now,preview.slots[0]);
 const r=now.saga80.results;
 assert.deepEqual(r[1],race({lead:-1,best:94,clean83:true,led86:true,move59:'swap'}));
 assert.deepEqual(r[10],race({lead:-2,best:107,photo83:2,led86:true,clean83:true}));
 assert.deepEqual(r[21],race({lead:5,lastLead86:4,best:95,led86:true}));
 assert.equal(now.trophy86,undefined);
 // A deliberately selected full restore is still an exact replacement.
 f.manager.restore(f.keys.map(k=>f.rows.get(k)??null),validate(old).slots,'undo');
 assert.equal(f.disk().saga80.results[10].photo83,0)
});
test('Rewinding before a race stores only the trophies, survives portable export, and awards them only on a genuine clear',()=>{
 const f=fixture(pack(21,{10:race({photo83:2,clean83:true}),21:race({lastLead86:.2})}));
 f.restore(pack(2));
 const now=f.disk();
 assert.equal(now.saga80.done,2);
 assert.deepEqual(now.saga80.results,{});
 assert.deepEqual(now.trophy86,{10:{best:112,photo83:2,clean83:true,led86:true},21:{best:112,led86:true}});
 const port=f.manager.decode71(JSON.stringify(f.manager.backup())).slots[0];
 assert.deepEqual(port.trophy86,now.trophy86);
 port.saga80=night.normalize({done:9,checkpoint:{n:10,part:'grid'},results:{10:race({won:false,lead:-2})}});
 save.merge86(port);
 assert.equal(port.saga80.results[10].won,false);
 assert.equal(port.saga80.checkpoint.part,'grid');
 assert.equal(port.trophy86[10].photo83,2);
 new Function('W1','NightSave47','K2','s',slice(src,'write:s=>{W1.saga80=s;',',\n time:WA,home:').split('=>')[1])(port,save,()=>{},
  night.normalize({done:9,results:{10:race({time:144,best:144,lead:-2,photo83:0})}}));
 assert.deepEqual(port.saga80.results[10],race({time:144,best:112,lead:-2,led86:true,clean83:true,photo83:2}));
 assert.equal(port.trophy86[10],undefined);
 assert.ok(port.trophy86[21]);
 assert.equal(port.saga80.results[21],undefined)
});
test('A missed shot plus a photograph while trailing cannot earn the same-run lead, even across repeated rewinds',()=>{
 const f=fixture(pack(21,{10:race({photo83:0})}));
 f.restore(pack(0));
 f.restore(pack(21,{10:race({photo83:2,lead:-1})}));
 f.restore(pack(21,{10:race({photo83:0})}));
 const row=night.normalize(f.disk().saga80).results[10];
 assert.equal(row.photo83,2);assert.equal(row.lead,1);assert.equal(row.led86,false)
});
test('A mixed rewind can keep all personal records or restore them together. Undo preserves later improvements',()=>{
 const full=require('./bond-fixture81.cjs')(promises,sides);
 const here=pack(21,{10:race({photo83:2})},{...full,dates84:{ting:0,fish:1},mail67:{rows:{tak:{at:1,pick:0}}}});
 const f=fixture(here),prior=pack(3,{},{dates84:{}});
 const preview=f.manager.storyPreview(prior,true).slots[0];
 f.restore(prior,true);
 assert.deepEqual(f.disk(),preview);
 assert.equal(preview.saga80.done,3);
 assert.deepEqual(preview.dates84,here.slots[0].dates84);
 assert.deepEqual(preview.promise73,here.slots[0].promise73);
 assert.equal(preview.side604.ting.best[0].won,true);
 assert.equal(preview.mail67.rows.tak.pick,0);
 f.restore(prior,false);
 assert.deepEqual(f.disk().dates84,{});
 assert.equal(f.disk().promise73,undefined);
 const changed=f.disk();changed.trophy86[10].best=85;changed.cam=2;
 f.rows.set('a',JSON.stringify(changed));
 const undo=f.manager.decode71(f.rows.get('undo'));
 assert.equal(undo.storyOnly64,true);
 f.restore(undo);
 assert.equal(f.disk().cam,2);assert.equal(f.disk().trophy86[10].best,85);
 assert.deepEqual(f.disk().dates84,here.slots[0].dates84)
});
test('Vault warns about changed replies even if both snapshots have 22 chapters and identical collection counts',()=>{
 const full=require('./bond-fixture81.cjs')(promises,sides);
 const f=fixture(pack(21,{},{...full,dates84:{ting:0,fish:1}}));
 const prior=pack(21,{},{dates84:{ting:1,fish:1}});
 const draw=new Function('Night80','NightSave47','safe47','u4','w3','i0','i2','s0',
  'let A9,q0;const UA={},eA=n=>String(n).padStart(2,"0");'+slice(src,'const Sp=A=>','function restoredURL44()')+
  ';return (p,keep)=>{H3("",p,"story64",false,keep);return {html:UA.innerHTML,keep:A9.keep86}}')(
   night,save,f.manager,f.keys,k=>f.rows.get(k)??null,(id,label)=>label,()=>'',()=>({}));
 const diff=draw(prior);
 assert.equal(diff.keep,false);
 assert.match(diff.html,/三季完成/);
 assert.match(diff.html,/阿婷約會　回應1 → 回應2/);
 assert.match(diff.html,/支線完賽/);assert.match(diff.html,/收車之約/);assert.match(diff.html,/loss86/);
 const mixed=pack(2);
 assert.equal(draw(mixed).keep,true);
 assert.match(draw(mixed).html,/一併回溯人物/);
 assert.match(draw(mixed,false).html,/阿婷約會　回應1 → 未收藏/);
 assert.match(draw(mixed,false).html,/回溯主線及人物/)
});
test('Untrusted archive fields cannot insert a story, stale leg, extra chapter, or negative best',()=>{
 const x=pack(0,{},{trophy86:{1:{best:77,won:true,lead:5,time:80,clean83:1},5:{best:-1},7:{best:'90'},20:{best:4},24:{best:10}}});
 const data=validate(x).slots[0];
 assert.deepEqual(data.trophy86,{1:{best:77,led86:false}});
 assert.deepEqual(data.saga80.results,{});
 assert.equal(data.saga80.checkpoint,null);
 assert.equal(data.saga80.done,0)
});
test('An older R80 photograph remains visible without inventing a leading photo. New saves do not inherit old wardrobe exemptions',()=>{
 const old=pack(10,{10:race()},{side604:{snow:{best:[{won:false,ms:3000,hits:2,cm:4000},null]}}});
 const legacy=validate(structuredClone(old)).slots[0];
 assert.equal(legacy.kept87.done,10);assert.deepEqual(legacy.kept87.side,['snow']);
 const latest=structuredClone(old);latest.slots[0].kept87={};
 assert.deepEqual(validate(latest).slots[0].kept87,{});
 const f=fixture(old);f.restore(pack(3),true);
 assert.equal(f.disk().trophy86[10].photo83,1);
 assert.equal(f.disk().trophy86[10].led86,false);
 assert.deepEqual(f.disk().kept87,legacy.kept87);
 const reloaded=f.manager.decode71(JSON.stringify(f.manager.backup()));
 assert.deepEqual(reloaded.slots[0].kept87,legacy.kept87)
});
