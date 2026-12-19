// The storage fixture keeps quota and another tab's edits under test control.
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const file=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const src=file('night.js');
function part(start,end){
 const i=src.indexOf(start),j=src.indexOf(end,i+start.length);
 assert(i>=0&&j>i,start);return src.slice(i,j)
}
const save=new Function(file('saves.js')+';return NightSave47')();
const duo=new Function(file('tandem.js')+';return NightTandem57')();
// Exercise the existing ghost decoder, including geometry and route flags.
const ghost=new Function('W1','r2','p0','shareBase63',
 part('var ho=','function tQ(')+';const O0=(x,min,max)=>Math.min(max,Math.max(min,x)),O=(a,b,t)=>a+(b-a)*t;'+
 part('const A="np.g20.",',';let h=')+';'+part('function H(m){let L=""','function E1(m){try')+
 'return {o1,l3,'+part('valid71:(key,raw)=>',',online:T1')+'}')({},Array(13),Array(30),()=>{});
const len=ghost.l3(0,false).length,ghostKey='np.g20.0.0.0.1.0';
const lap={c:{route:0,reverse:false,rain:false,assist:true,day:0,sim:false},car:3,ms:310000,len,
 frames:Array.from({length:1201},(_,i)=>[i*len/1200,.25])};
const friend={...lap.c,car:lap.car,ms:lap.ms,kind:'link',token:ghost.o1(lap,true)};
delete friend.day;
const tandem={plan:'follow',time:40,hit:0,gates:[9.6,16.8,32],
 frames:Array.from({length:41},(_,i)=>[i,3260+25*i,.2,25,0,0,0])};
const split='np.split1.12.0.1.3.28.T1120G21213P121F41230.1.sim14';
const extras={
 'np.clean.69':'{"medals":4}','np.g20.enable':'0',[ghostKey]:ghost.o1(lap),
 'np.reading.29':'manual','np.localVoice.30':'yes','np.portrait.80.ting':'date/2',
 'np.split1.12.0.1.3':'0',[split]:JSON.stringify({ms:10000,t:Array.from({length:101},(_,i)=>i*100)}),
 'np.tandem57.run':JSON.stringify(tandem),'np.tandem57.swap':'{"rank":2,"total":87}',
 'np.rivals.80':JSON.stringify({v:1,next:0,from:null,drivers:[
  {games:2,wins:1,sets:0,crowns:0,score:'LW',last:null,notes:[{key:'call.12.0.2',side:0,draft:false,reads60:[]}]}]}),
 'np.rival.80.25.15.0.0.1.driver58.9.weather58':JSON.stringify({n:21,path:Array(24).fill(.929)}),
 'np.duel.22':'{"12.0.1.0.1.0":[43,41,53],"15.0.1.0.1.0":[135]}',
 'np.friends.laps.v20':JSON.stringify([friend]),'np.trials.80':'[[".sim141.0.0.1.0.2.0.T0101F11322",61.44]]'
};
const keys=['main','career','second','third'],undo='np.import.undo21',ignore={
 'np.story.previous80':'auto','np.works.prev80':'career','np.sunday.607.1.2.0':'4',
 'np.rival.14.25.0.0.0.1.driver58.9.weather58':'old line','np.socket.id':'ephemeral','account':'other site','np.invalid':'unknown', [undo]:'last undo'
};
const format='night-pass/save/1',v2='night-pass/save/2';
function fixture(items={},n=1){
 const rows=new Map(Object.entries({...ignore,main:JSON.stringify({ch:n}),...items}));
 const writes=[];
 const store={
  get length(){return rows.size},key:i=>Array.from(rows.keys())[i],
  getItem:k=>rows.get(k)??null,setItem(k,v){writes.push(k);rows.set(k,v)},
  removeItem(k){writes.push(k);rows.delete(k)}
 };
 const manager=save.create({keys,base:()=>({ch:0}),read:()=>store,
  hooks:{ghost:ghost.valid71,tandem:duo.valid},
  validate:pack=>{
   assert.equal(pack.format,format);
   if(!Number.isInteger(pack.slots[0].ch))throw Error('invalid');
   return pack
  }});
 return {manager,store,writes,rows,snap:()=>keys.map(store.getItem),
  apply(pack,records=manager.snapshot71()){manager.restore(keys.map(store.getItem),pack.slots,undo,false,pack.records,records)}}
}
const first=fixture(extras);
save.register71('np.clean.69',x=>Number.isInteger(x.medals)&&x.medals>=0);
const pack=first.manager.backup();
test('Portable save includes only durable records and works with a validator registered after startup',()=>{
 assert.equal(pack.format,v2);
 assert.equal(pack.check.length,8);
 assert.deepEqual(Object.fromEntries(pack.records),extras);
 assert.deepEqual(save.summary71(pack.records),[1,1,1,2]);
 assert.deepEqual(first.writes,[]);
 assert.throws(()=>save.register71('np.story.previous80',()=>true));
 assert.throws(()=>save.register71('np.g20.enable',()=>true))
});
test('Fresh device preview is read-only, replacement clears old extras, undo and redo restore both scopes',()=>{
 const old={'np.portrait.80.tak':'day/1','np.g20.enable':'1'},target=fixture(old,4);
 const preview=target.manager.decode71(JSON.stringify(pack));
 assert.deepEqual(target.writes,[]);
 target.apply(preview);
 assert.equal(target.writes[0],undo);
 assert.equal(JSON.parse(target.rows.get('main')).ch,1);
 assert.deepEqual(Object.fromEntries(target.manager.snapshot71()),extras);
 for(const [k,v] of Object.entries(ignore))if(k!==undo)assert.equal(target.rows.get(k),v);
 target.apply(target.manager.decode71(target.rows.get(undo)));
 assert.equal(JSON.parse(target.rows.get('main')).ch,4);
 assert.deepEqual(Object.fromEntries(target.manager.snapshot71()),old);
 target.apply(target.manager.decode71(target.rows.get(undo)));
 assert.deepEqual(Object.fromEntries(target.manager.snapshot71()),extras)
});
test('Legacy file or main-only restore never changes extra records, even after undo',()=>{
 const v1={format,time:123,slots:[{ch:3},null,null,null]};
 const f=fixture(extras),legacy=f.manager.decode71(JSON.stringify(v1));
 f.apply(legacy);
 assert.equal(JSON.parse(f.rows.get('main')).ch,3);
 const previous=f.manager.decode71(f.rows.get(undo));
 assert.equal(previous.format,format);f.apply(previous);
 assert.equal(JSON.parse(f.rows.get('main')).ch,1);
 assert.deepEqual(Object.fromEntries(f.manager.snapshot71()),extras)
});
test('Storage failure at any changed key recovers the prior slots, auxiliary values and prior undo',()=>{
 const start={'np.g20.enable':'1','np.portrait.80.man':'base/0'};
 for(const k of [undo,'main',...Object.keys(extras),'np.portrait.80.man']){
  const f=fixture(start,5),was=new Map(f.rows);
  const set=f.store.setItem,del=f.store.removeItem;
  f.store.setItem=(id,v)=>{if(id===k)throw Error('quota');set(id,v)};
  f.store.removeItem=id=>{if(id===k)throw Error('blocked');del(id)};
  assert.throws(()=>f.apply(pack),/quota|blocked/,k);
  assert.deepEqual(f.rows,was,k)
 }
});
test('Another tab adding, editing or removing a record after preview blocks the whole transaction',()=>{
 for(const [key,val] of [['np.reading.29','auto'],['np.g20.enable','0'],['np.g20.enable',null]]){
  const f=fixture({'np.g20.enable':'1'}),snapshot=f.manager.snapshot71();
  if(val)f.rows.set(key,val);else f.rows.delete(key);
  assert.throws(()=>f.apply(pack,snapshot),/stale/);
  assert.deepEqual(f.writes,[])
 }
});
test('Changed checksum, excessive payload, legacy smuggling and malformed input never reach storage',()=>{
 const f=fixture();
 for(const text of ['{',JSON.stringify({...pack,time:0}),JSON.stringify({...pack,slots:[]}),
   JSON.stringify({...pack,format}),JSON.stringify({...pack,storyOnly64:true}),' '.repeat(save.limit71+1)]){
  assert.throws(()=>f.manager.decode71(text))
 }
 // Direct calls also revalidate records independently of the file checksum.
 for(const row of [['account','1'],['np.story.previous80','{}'],['np.clean.69','{"medals":-1}'],
  ['np.clean.69','{"medals":3,"__proto__":{}}'],[ghostKey,'broken'],['np.g20.0.0.0.1.1',extras[ghostKey]],
  ['np.tandem57.run','{"frames":[]}'],[split,'{"ms":100,"t":[2,1]}'],['np.split1.12.0.1.3','4'],
  ['np.rivals.80','{"v":2}'],['np.portrait.80.ting','<img>'],
  ['np.friends.laps.v20',JSON.stringify([{...friend,ms:-1}])],['np.trials.80','[["x",-1]]']]){
  assert.throws(()=>f.apply({...pack,records:[row]}),row[0])
 }
 assert.throws(()=>f.apply({...pack,records:[pack.records[0],pack.records[0]]}));
 assert.deepEqual(f.writes,[])
});
test('A mid-commit concurrent change survives rollback; no remaining imported records are left in place',()=>{
 const f=fixture({'np.g20.enable':'1'},4),set=f.store.setItem;
 const old=Object.fromEntries(f.manager.snapshot71());
 f.store.setItem=(id,v)=>{
  set(id,v);
  if(id===ghostKey)f.rows.set('main','{"ch":6}')
 };
 assert.throws(()=>f.apply(pack),/stale/);
 assert.equal(f.rows.get('main'),'{"ch":6}');
 assert.deepEqual(Object.fromEntries(f.manager.snapshot71()),old)
});
