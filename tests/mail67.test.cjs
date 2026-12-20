// Player correspondence, three story slots, paid races, rewinds and the radio.
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=name=>fs.readFileSync(path.resolve(__dirname,'..',name),'utf8');
const {B,M,T,S,N,V}=vm.runInNewContext(['scenes80.js','night80.js','mail.js','bonds-data.js','saves.js'].map(read).join('\n')+
 '\n;({B:NightBonds,M:NightMail67,T:MailText67,S:NightSave47,N:Night80,V:MailView67})');
const arrival={tak:5,ting:3,ken:5,man:7,snow:14,fish:14,jason:11,viv:12,fire:14,lam:16,bin:17,lei:20};
const routes=Array.from({length:13},(_,n)=>['路段'+n]);
function story(done=21){
 return {saga80:{done},clears:{},choices:{}}
}
function cast(p,...seasons){
 N.connect({read:()=>p.saga80});
 return B.list(p,...seasons)
}
const inbox=(p,...s)=>M.items(cast(p,...s),routes);
const who=(list,id)=>list.find(v=>v.id===id);
const msg=(p,id,...s)=>who(inbox(p,...s),id);
const clone=v=>JSON.parse(JSON.stringify(v));
test('Only completed chapters unlock correspondence, including the three season boundaries',()=>{
 const legacy={phase:'credit',path:[0,1,3,4,6],album:[0],runs:[{win:true}]};
 const gates={tak:1,ting:3,ken:5,man:7,snow:9,fish:10,jason:11,viv:12,fire:13,lam:15,bin:16,lei:18};
 for(let n=-1;n<=21;n++){
  const p=story(n);
  p.saga80.checkpoint={part:'post',n:n+1,frame:0};
  const rows=inbox(p,legacy,legacy);
  assert.deepEqual(Array.from(rows,m=>m.id).sort(),Object.keys(gates).filter(id=>arrival[id]<=n).sort());
  for(const row of rows){
   const at=gates[row.id];
   assert.equal(row.intro,T[row.id].neutral);
   assert.equal(row.source,'CH.'+String(at).padStart(2,'0')+'　'+N.chapters[at].title);
   assert.equal(row.pick,null);
  }
 }
 assert.ok(who(cast(story(2)),'ting').met);
 assert.equal(msg(story(2),'ting'),undefined);
 assert.equal(msg(story(),'dad'),undefined);
});
test('Opening, answering and rereading every letter respects the current wardrobe',()=>{
 for(const id of M.ids){
  const p=story(arrival[id]),get=()=>who(cast(p),id);
  const check=(person,mood,look)=>{
   const panel={},root={contains:()=>true,querySelector:()=>panel};
   V.render(root,M.items([person],routes),id,()=>{});
   const src=[...root.innerHTML.matchAll(/<img [^>]*src="([^"]+)"/g)].map(m=>m[1]);
   assert.deepEqual(src,['./assets/np85/mood/'+id+'-'+mood+'.webp','./assets/np80/dialogue/'+id+'/'+look+'.webp']);
   for(const file of src)assert.ok(fs.existsSync(path.resolve(__dirname,'..',file)),file);
   if(person.mail67.pick!==null){
    const toggle=()=>root.onclick({detail:1,target:{closest:()=>({dataset:{mail67:'toggle'}})}});
    toggle();assert.ok(panel.outerHTML.includes('/dialogue/'+id+'/hero.webp'));
    toggle();assert.ok(panel.outerHTML.includes(src[1]));
   }
  };
  check(get(),'serious','hero');
  assert.ok(M.answer(p,cast(p),id,0));
  const look=get().wardrobe81.day?'alt':'hero';
  check(get(),'smile',look);
  check({...get(),wardrobe81:undefined},'smile','hero');
  M.finish(p,cast(p),M.grid(cast(p),'duel',0),{done:true,bot:{},won:false});
  check(get(),'worry',look);
  p.saga80.done=21;
  check(get(),'worry','alt');
 }
});
test('Choices, earlier finishes and later replays cannot overwrite the chosen reply or its next race',()=>{
 const p=story(13);
 p.saga80.choices={13:'ting'};
 p.saga80.results={3:{time:127,lead:-1,won:true}};
 assert.equal(msg(p,'ting').intro,T.ting.neutral);
 assert.ok(M.answer(p,cast(p),'ting',1));
 const before=msg(p,'ting');
 assert.equal(before.after,'');
 assert.equal(before.now,T.ting.paths[1].now);
 p.saga80.choices[13]='man';p.saga80.results[3].lead=1;
 assert.equal(msg(p,'ting').now,before.now);
 const ticket=M.grid(cast(p),'story',13);
 M.finish(p,cast(p),ticket,{done:true,bot:{},time:84,otherTime:()=>84,won:true});
 const out=msg(p,'ting');
 assert.equal(out.after,T.ting.paths[1].tie);
 assert.match(out.result,/深井段.*平手/);
 const replay=clone(p);
 replay.saga80.done=2;
 assert.equal(msg(replay,'ting'),undefined);
 replay.saga80.done=3;
 assert.equal(msg(replay,'ting').after,out.after);
 assert.equal(M.answer(replay,cast(replay),'ting',0),false);
 assert.equal(msg(story(3),'ting').now,'')
});
test('All 24 answers have their own immediate reaction, radio and four different follow-ups',()=>{
 assert.equal(M.ids.length,12);
 const lines=new Set();
 for(const id of M.ids){
  for(const [pick,path] of T[id].paths.entries()){
   for(const k of ['say','now','radio','good','bad','tie','finish']){
    assert.ok(path[k]&&!lines.has(path[k])&&path[k].length<=({say:16,radio:18}[k]||34),id+' '+k);
    lines.add(path[k])
   }
   for(const [result,extra] of Object.entries({good:{won:true},bad:{won:false},tie:{won:true,teamDelta30:0},finish:{bot:null}})){
    let p=story();
    const people=()=>cast(p);
    assert.ok(M.answer(p,people(),id,pick));
    assert.ok(!M.answer(p,people(),id,1-pick));
    assert.equal(msg(p,id).now,path.now);
    const ticket=M.grid(people(),'story',2);
    assert.deepEqual(clone(ticket.radio),{id,text:path.radio});
    const original=who(people(),id).points;
    assert.equal(M.finish(p,people(),ticket,{done:false}).length,0);
    const r={done:true,bot:{},...extra};
    assert.deepEqual(clone(M.finish(p,people(),ticket,r)),[id]);
    assert.equal(M.finish(p,people(),ticket,r).length,0);
    p=clone(p);
    const out=msg(p,id);
    assert.equal(out.points,Math.min(100,original+3));
    assert.equal(out.after,path[result]);assert.equal(out.unread,true);
    assert.ok(M.read(p,id));assert.ok(!M.read(p,id));
    assert.equal(msg(p,id).unread,false);
    assert.equal(M.grid(people(),'duel',1),null);
    assert.equal(who(people(),id).events.filter(e=>e.id==='letter67').length,1)
   }
  }
 }
 assert.equal(lines.size,168)
});
test('Race start freezes the recipient set, inactive modes and locked profiles cannot collect',()=>{
 const p=story(7),people=()=>cast(p);
 assert.equal(M.answer(p,people(),'lei',0),false);
 M.answer(p,people(),'ting',1);M.answer(p,people(),'tak',0);
 for(const tag of ['clock','test','side604','rivals602','read58','tandem57','__proto__'])assert.equal(M.grid(people(),tag,1),null);
 for(const tag of ['story','duel','career','drama','league'])assert.equal(M.grid(people(),tag,5).radio.id,'tak');
 const t=M.grid(people(),'career',5);
 M.answer(p,people(),'man',0);
 const event={done:true,bot:{},won:true};
 assert.equal(M.finish(p,cast(story(0)),t,event).length,0);
 assert.equal(M.finish(p,people(),t,event).length,1);
 assert.equal(msg(p,'man').after,'');assert.equal(msg(p,'man').active,true);
 assert.match(msg(p,'tak').result,/車隊生涯.*路段5.*勝出/);
 assert.equal(who(M.items(people(),[]),'tak').result,'車隊生涯　勝出')
});
test('Malformed records, merges, read receipts and a concurrent rollback preserve the committed path',()=>{
 const bad={at:3,pick:0};
 for(const item of [{...bad,at:17},{...bad,pick:2},{...bad,at:'3'},{...bad,pick:false}])
  assert.equal(M.normalise({rows:{ting:item}}).rows.ting,undefined);
 for(const next of [{mode:'story',route:16,result:'good'},{mode:'duel',route:13,result:'good'},
    {mode:'story',route:5,result:'win'},{mode:'evil',route:5,result:'good'}])
  assert.equal(M.normalise({rows:{ting:{...bad,next}}}).rows.ting.next,undefined);
 const left=story(),right=story();
 M.answer(left,cast(left),'tak',1);M.answer(left,cast(left),'ting',1);
 M.answer(right,cast(right),'tak',0);
 const merged=M.merge(left.mail67,right.mail67,null);
 assert.equal(merged.rows.tak.pick,0);assert.equal(merged.rows.ting.pick,1);
 const base=clone(left.mail67);
 M.finish(left,cast(left),M.grid(cast(left),'duel',2),{done:true,bot:{},won:true});
 assert.equal(M.merge(left.mail67,{},base).rows.ting,undefined);
 const copy=clone(left.mail67);M.read(left,'ting');
 assert.equal(M.merge(left.mail67,copy,copy).rows.ting.next.read,true)
});
test('Auto-backup tracks the answer and the race, without replacing a backup on reading alone',()=>{
 const keys=['a','b','c','d'],p=story(3),data=new Map([['a',JSON.stringify(p)],['b',JSON.stringify({cash:13800})]]);
 const store={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
 const slots=S.create({keys,base:()=>story(0),validate:x=>x,read:()=>store});
 function save(){assert.ok(slots.write(0,JSON.stringify(p),data.get('a'),()=>{}))}
 M.answer(p,cast(p),'ting',1);save();
 const pre=slots.previousSave();
 assert.equal(pre.slots[0].mail67,undefined);
 M.finish(p,cast(p),M.grid(cast(p),'duel',1),{done:true,won:true,bot:{}});save();
 const snap=data.get('np.story.previous80');
 M.read(p,'ting');save();
 assert.equal(data.get('np.story.previous80'),snap);
 const old=slots.storyPreview(JSON.parse(snap));
 assert.equal(old.slots[0].mail67.rows.ting.pick,1);
 assert.equal(old.slots[0].mail67.rows.ting.next,undefined);
 assert.equal(old.slots[1].cash,13800);
 assert.equal(slots.storyPreview(pre).slots[0].mail67,undefined)
});
