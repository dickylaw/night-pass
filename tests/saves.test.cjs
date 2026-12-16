// No real browser data. Inject storage failures at every slot boundary.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(path.join(__dirname,'..','saves.js'),'utf8');
const {create}=vm.runInNewContext(script+'\nNightSave47');
const keys=['first','career','second','third'];
function setup(){
 const initial=keys.map((k,i)=>JSON.stringify({ch:1,choices:{},mark30:{frame:3,index:i},runs:[i]}));
 const rows=new Map(keys.map((k,i)=>[k,initial[i]]));
 const writes=[],states=[],blocked=new Set(),silent=new Set();
 const storage={
  getItem:key=>rows.get(key)??null,
  setItem(key,text){
   writes.push(key);
   if(blocked.has(key))throw Error('quota');
   if(!silent.has(key))rows.set(key,text)
  },
  removeItem:key=>{writes.push(key);rows.delete(key)}
 };
 const manager=create({keys,base:()=>({ch:0}),validate:g=>g,read:()=>storage,notify:data=>states.push(data.size)});
 return {manager,initial,rows,blocked,silent,writes,states}
}
const snapshot=n=>({ch:1,choices:{rain:1},mark30:{index:1,frame:n},runs:[10]});
const raw=n=>JSON.stringify(snapshot(n));
for(const mode of ['silent','blocked'])for(let i=0;i<4;i++){
 const f=setup(),{manager,initial,rows,states}=f,slot=keys[i];
 const replies=[];
 f[mode].add(slot);
 for(const frame of [4,5])assert.equal(manager.write(i,raw(frame),initial[i],result=>replies.push(result)),false);
 assert.equal(rows.get(slot),initial[i]);
 assert.equal(manager.has(i),true);
 assert.equal(manager.backup().slots[i].mark30.frame,5);
 assert.equal(manager.retry(),false);
 assert.throws(()=>manager.restore(initial,keys.map(()=>null),'undo'),/pending/);
 assert.equal(replies.length,0);
 f[mode].clear();
 assert.equal(manager.retry(),true);
 assert.equal(rows.get(slot),raw(5));
 assert.deepEqual(replies,[raw(5)]);
 assert.equal(states.at(-1),0);
 if(i!==1){
  const copy=manager.previousSave();
  assert.equal(copy.slots[i].mark30.frame,3);
  manager.write(i,raw(6),raw(5),()=>{});
  assert.equal(manager.previousSave().slots[i].mark30.frame,3);
 }
}
for(const pos of [0,1,2,3]){
 const {manager,initial,rows,blocked,writes}=setup();
 rows.set('undo','previous undo');
 blocked.add(keys[pos]);
 assert.throws(()=>manager.restore(initial,keys.map((_,idx)=>snapshot(idx)),'undo'),/quota/);
 assert.deepEqual(keys.map(k=>rows.get(k)),initial);
 assert.equal(rows.get('undo'),'previous undo');
 for(const untouched of keys.slice(pos+1))assert(!writes.includes(untouched))
}
{
 const {manager,initial,rows,blocked}=setup();
 blocked.add('first');
 assert(!manager.write(0,raw(6),initial[0],()=>assert.fail()));
 rows.set('first',raw(9));
 assert(manager.onExternal('first'));
 blocked.clear();
 assert.equal(manager.retry(),false);
 assert.equal(rows.get('first'),raw(9));
 assert.equal(manager.snapshot().slots[0].mark30.frame,6)
}
{
 const {manager,initial,rows,blocked}=setup();
 blocked.add('np.story.previous47');
 assert(manager.write(0,raw(4),initial[0],()=>{}));
 assert(!manager.has());
 assert.equal(rows.get('first'),raw(4))
}
{
 // Partial saves from before the prologue have no camera or garage fields.
 const compact={ch:3,mark30:{part:'pre',index:3,frame:2},choices:{hello:1}};
 const text=JSON.stringify(compact);
 const m=new Map([['first',text]]);
 const defaults={cam:0,times:{},choices:{}};
 const state=create({keys,base:()=>({}),defaults,validate:g=>g,
  read:()=>({getItem:key=>m.get(key)??null,setItem:(k,v)=>m.set(k,v)})});
 const main=state.backup().slots[0];
 assert.equal(main.cam,0);
 assert.equal(main.mark30.frame,2);
 assert.equal(main.choices.hello,1);
 assert.equal(m.get('first'),text);
 state.write(0,raw(9),text,()=>{});
 assert.equal(state.previousSave().slots[0].cam,0);
 assert.equal(state.previousSave().slots[0].mark30.index,3)
}
console.log('PASS R47 retry, silent loss, live export, undo, snapshots, old saves and concurrent tabs');
