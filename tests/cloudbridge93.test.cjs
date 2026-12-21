const {test}=require('node:test'),assert=require('node:assert/strict');
const {game,read,slice}=require('./story80-fixture.cjs');
const src=read('night.js'),Night80=game().night;
const keys=['np.night-pass.80','np.works.80','np.night-pass.80.reserve2','np.night-pass.80.reserve3'];
const undo='np.import.undo80',previous='np.works.prev80';
const base={ch:0,times:{},sectors:{},clears:{},car:0,cam:0,quality:1,plays:0,wins:0,
 choices:{},badges:{},saga80:Night80.normalize(null)};
const {save,validate}=new Function('V7','Night80','Mo','z3',read('saves.js')+'\n'+
 slice(src,'function A6(A){','const Sp=A=>')+';return {save:NightSave47,validate:A6}')(base,Night80,()=>{},x=>x);
const bridge=new Function('safe47','Night80','localStorage','u4','qa','zi','window','button',`
 let e0='home',q0='';
 const NightScore75={visible:false},YA={querySelector:()=>button},ie=()=>{},he=n=>n.toLocaleString('en-US')+' CR';
 `+slice(src,'function accountLabel93(){','NightDates84.connect({')+`
 return {api:window.NightSaveBridge93,view:(screen,modal='')=>{e0=screen;q0=modal},music:NightScore75}
`);
const ghost='np.g20.0.0.0.1.0';
const team={ver:1,crew:0,cash:34000,rep:3,starts:1,race:{},garage:{car:0},cars:[0,1]};
const privateRows={'np.account93':'private account','np.session93':'secret session','trial922':'private ticket'};
function fixture(data={}){
 const rows=new Map(Object.entries({...privateRows,...data}));
 const store={get length(){return rows.size},key:n=>[...rows.keys()][n],getItem:k=>rows.get(k)??null,
  setItem:(k,v)=>rows.set(k,v),removeItem:k=>rows.delete(k)};
 const controller=save.create({keys,defaults:base,base:()=>base,validate,read:()=>store,
  // The codec itself has separate tests in vault71. Exercise the validated path here.
  hooks:{ghost:(k,v)=>k===ghost&&v==='valid ghost'}});
 const win={},button={};
 return {...bridge(controller,Night80,store,keys,undo,previous,win,button),win,button,controller,rows,store}
}
const remote=()=>fixture({[keys[0]]:JSON.stringify({saga80:{done:6},plays:19}),
 [keys[1]]:JSON.stringify(team),[ghost]:'valid ghost','np.trials.80':'[["trial",71]]'}).api.snapshot();
test('R93 full saves restore game and records with undo, excluding device identities',()=>{
 const text=remote(),{api,rows}=fixture({'np.g20.enable':'0',[previous]:'old garage'});
 assert.equal(api.summary(text),'已完成 7 / 22 章 · 34,000 CR · 2 部車');
 assert.doesNotMatch(text,/private account|secret session|private ticket/);
 const old=api.snapshot();
 assert.equal(api.snapshot(),old);
 api.restore(text,old);
 assert.equal(JSON.parse(rows.get(keys[0])).plays,19);
 assert.deepEqual(JSON.parse(rows.get(keys[1])),team);
 assert.equal(rows.get(ghost),'valid ghost');
 assert.equal(rows.has('np.g20.enable'),false);
 assert.equal(rows.has(previous),false);
 assert.deepEqual(JSON.parse(rows.get(undo)).records,[['np.g20.enable','0']]);
 for(const [key,value] of Object.entries(privateRows))assert.equal(rows.get(key),value);
});
test('Only an untouched game installation is pristine. Settings, progress, records and recovery copies count',()=>{
 const {api,rows,store}=fixture();
 assert.equal(api.pristine(),true);
 for(const k of [...keys,undo,previous,'np.story.previous80','np.g20.enable',ghost]){
  rows.set(k,'0');assert.equal(api.pristine(),false,k);rows.delete(k)
 }
 store.getItem=()=>{throw Error('storage blocked')};
 assert.equal(api.pristine(),false);
 assert.throws(api.snapshot,/storage blocked/);
});
test('Stale main saves and new lap records block changes while a cloud choice is open',()=>{
 const text=remote();
 for(const [key,value] of [[keys[0],'{"plays":8}'],['np.trials.80','[["other",33]]']]){
  const {api,rows}=fixture(),before=api.snapshot();
  rows.set(key,value);
  assert.throws(()=>api.restore(text),/stale/);
  api.snapshot(); // a polling pass cannot invalidate the explicit guard
  assert.throws(()=>api.restore(text,before),/stale/);
  assert.equal(rows.get(key),value);
  assert.equal(rows.has(undo),false)
 }
});
test('Invalid or partial saves never overwrite local data. Pending writes block upload and download',()=>{
 const text=remote(),{api,store,rows,controller}=fixture();
 for(const bad of [text.replace('34000','35000'),JSON.stringify(controller.core71()),'null']){
  assert.throws(()=>api.summary(bad));
  assert.throws(()=>api.restore(bad));
 }
 assert.equal(rows.has(undo),false);
 store.setItem=()=>{throw Error('quota')};
 assert.equal(controller.write(0,JSON.stringify(base),null,()=>{}),false);
 assert.equal(api.pristine(),false);
 assert.equal(api.canSync(),false);
 assert.throws(api.snapshot,/pending/);
 assert.throws(()=>api.restore(text),/pending/)
});
test('Account modal permits sync. Other menus, music overlays and active races prevent restore',()=>{
 const {api,win,button,view,music,rows}=fixture(),text=remote();
 api.setOpen(true);assert.equal(api.canSync(),true);assert.equal(button.textContent,'帳戶登入');
 win.NightGuest={account:()=>({name:'driver'})};
 api.setOpen(false);assert.equal(button.textContent,'車手帳戶');
 win.NightGuest.account=()=>{throw Error('storage blocked')};
 api.setOpen(false);assert.equal(button.textContent,'帳戶登入');
 assert.equal(api.canSync(),true);
 music.visible=true;assert.equal(api.canSync(),false);
 music.visible=false;
 for(const args of [['home','world924'],['home','settings'],['race'],['brief']]){
  view(...args);api.setOpen(false);assert.equal(api.canSync(),false);
  assert.throws(()=>api.restore(text),/busy/)
 }
 assert.equal(rows.has(undo),false)
});
