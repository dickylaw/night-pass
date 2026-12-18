const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const save=new Function(read('saves.js')+';return NightSave47')();
const keys=['main','career','second','third'],format='night-pass/save/1';
const season=i=>({path:[0,i],phase:'race',runs:[{time:140,win:true}],album:[],ending:-1});
const rewind=()=>({format,time:123,slots:[
 {ch:0,end:false,choices:{},mark30:{part:'prologue',index:0,frame:15},
  clears:{},cam:0,car:0,plays:1,wins:0,times:{},sectors:{}},null,null,null
]});
function fixture(){
 const main={
  ch:6,end:true,choices:{promise34:1},clears:{0:{won:true,geo10Time:150},1:{won:false,geo9Time:161}},
  team30:{goal:8000},side604:{ting:{pick:1}},mark30:null,
  car:9,bank:{9:{engine:2}},slots:[0,1],look:{rims:3},cam:3,quality:2,assist:true,auto:true,
  history603:{cars:[{races:34}]},times:{road:190},dash600:{road:32},sectors:{road:[12,34]},
  plays:30,wins:19,muted:true,customSetting:[11,27]
 };
 const rows=new Map([['main',JSON.stringify(main)],['career','{ "cash": 8000 }'],
  ['second',JSON.stringify(season(1))],['third',JSON.stringify(season(2))],['undo','old undo']]);
 const writes=[];
 const store={
  getItem:k=>rows.get(k)??null,
  setItem(k,v){writes.push(k);rows.set(k,v)},
  removeItem(k){writes.push(k);rows.delete(k)}
 };
 const check=pack=>{
  assert.equal(pack.format,format);
  // Validation is allowed to normalize the snapshot in place.
  if(pack.slots[1])pack.slots[1].normalized=true;
  delete pack.slots[0].customSetting;
  return pack
 };
 const manager=save.create({keys,base:()=>({}),read:()=>store,validate:check});
 return {manager,rows,store,writes,main,snap:()=>keys.map(store.getItem)}
}
test('Story preview and restore use all three narrative slots and never write career, driving settings or records',()=>{
 const {manager,rows,main,writes,snap}=fixture(),pack=rewind();
 const preview=manager.storyPreview(pack);
 assert.deepEqual(writes,[]);
 assert.equal(preview.time,123);
 assert.equal(preview.slots[1].cash,8000);
 assert.deepEqual(pack,rewind());
 manager.restore(snap(),pack.slots,'undo',true);
 const next=JSON.parse(rows.get('main'));
 assert.deepEqual(next,preview.slots[0]);
 assert.equal(next.mark30.frame,15);
 assert.deepEqual(next.choices,{});
 assert.equal(next.team30,undefined);
 assert.equal(next.side604,undefined);
 assert.equal(next.end,false);
 assert.deepEqual(next.clears,{});
 assert.deepEqual(next.pbStory64,{0:{geo10Time:150},1:{geo9Time:161}});
 for(const key of ['car','bank','slots','look','cam','quality','assist','auto','history603','times',
  'dash600','sectors','plays','wins','muted','customSetting'])assert.deepEqual(next[key],main[key],key);
 assert(!rows.has('second')&&!rows.has('third'));
 assert.equal(rows.get('career'),'{ "cash": 8000 }');
 assert(!writes.includes('career'));
 assert.equal(writes[0],'undo')
});
test('Undoing a story rewind keeps a subsequent purchase, personal best and control change',()=>{
 const {manager,rows,writes,main,snap}=fixture();
 manager.restore(snap(),rewind().slots,'undo',true);
 const undo=JSON.parse(rows.get('undo'));
 assert.equal(undo.storyOnly64,true);
 rows.set('career','{"cash":7000}');
 const now=JSON.parse(rows.get('main'));
 now.auto=false;now.car=12;now.times.road=179;
 now.clears={0:{geo10Time:138,won:false}};
 rows.set('main',JSON.stringify(now));
 manager.restore(snap(),undo.slots,'undo',undo.storyOnly64);
 const next=JSON.parse(rows.get('main'));
 assert.equal(next.car,12);assert.equal(next.auto,false);
 assert.equal(next.times.road,179);
 assert.deepEqual(next.clears[0],{geo10Time:138,won:true});
 assert.equal(rows.get('career'),'{"cash":7000}');assert(!writes.includes('career'));
 for(const key of ['ch','end','choices','team30','side604'])assert.deepEqual(next[key],main[key]);
 assert.deepEqual(JSON.parse(rows.get('second')),season(1));
 assert.deepEqual(JSON.parse(rows.get('third')),season(2))
});
test('A later-season storage failure rolls back the story, season keys and previous undo',()=>{
 const {manager,rows,store,snap,writes}=fixture(),before=snap();
 store.removeItem=k=>{if(k==='third')throw Error('blocked');rows.delete(k)};
 assert.throws(()=>manager.restore(before,rewind().slots,'undo',true),/blocked/);
 assert.deepEqual(snap(),before);
 assert.equal(rows.get('undo'),'old undo');
 assert(!writes.includes('career'))
});
test('A stale preview or unreadable slot cannot silently erase newer data',()=>{
 const {manager,rows,snap,writes}=fixture(),before=snap();
 rows.set('career','{"cash":9100}');
 assert.throws(()=>manager.restore(before,rewind().slots,'undo',true),/stale/);
 rows.set('main','{');
 assert.throws(()=>manager.restore(snap(),rewind().slots,'undo',true));
 assert.deepEqual(writes,[]);
 assert.equal(rows.get('main'),'{')
});
test('The explicit full restore and its undo retain full scope',()=>{
 const {manager,rows,snap,main}=fixture();
 manager.restore(snap(),rewind().slots,'undo');
 assert(!rows.has('career'));
 const undo=JSON.parse(rows.get('undo'));
 assert.equal(undo.storyOnly64,undefined);
 manager.restore(snap(),undo.slots,'undo');
 assert.deepEqual(JSON.parse(rows.get('main')),main);
 assert.equal(JSON.parse(rows.get('career')).cash,8000)
});
test('Chapter bests keep route versions separate without carrying forward a result or extra keys',()=>{
 const records=save.chapterBests(
  {0:{geo10Time:130,won:true},1:{geo9Time:147},7:{geo9Time:1}},
  {0:{geo10Time:129,geo9Time:120},1:{geo10Time:NaN},2:{geo9Time:-25},3:{geo9Time:'123'}}
 );
 assert.deepEqual(records,{0:{geo10Time:129,geo9Time:120},1:{geo9Time:147}})
});
