// Player correspondence, three story slots, paid races, rewinds and the radio.
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=name=>fs.readFileSync(path.resolve(__dirname,'..',name),'utf8');
const {B,M,T,S}=vm.runInNewContext(['mail.js','bonds-data.js','saves.js'].map(read).join('\n')+
 '\n;({B:NightBonds,M:NightMail67,T:MailText67,S:NightSave47})');
const routes=Array.from({length:13},(_,n)=>['路段'+n]);
function story(n=7){
 const clears=Object.fromEntries(Array.from({length:n},(_,i)=>[i,{geo10Time:105,won:true}]));
 return {end:n===7,clears,ch:Math.min(6,n),choices:{promise34:0,bet:1,meal:1}}
}
const race=(win=true)=>({win,time:165,hits:1});
function season(a=1,b=4,won=true){
 return {path:[0,a,3,b,6],phase:'credit',album:[0],ending:0,runs:Array.from({length:5},()=>race(won))}
}
const cast=(p,...seasons)=>B.list(p,...seasons);
const inbox=(p,...s)=>M.items(cast(p,...s),routes);
const who=(list,id)=>list.find(v=>v.id===id);
const msg=(p,id,...s)=>who(inbox(p,...s),id);
const clone=v=>JSON.parse(JSON.stringify(v));
test('Only genuine story events unlock correspondence, including archived forks and gated seasons',()=>{
 const a=season(),b=season(2,5);
 assert.equal(inbox(story(0),a,a).length,0);
 for(const [n,count] of [[1,1],[2,2],[3,3],[6,3],[7,4]])assert.equal(inbox(story(n)).length,count);
 assert.equal(msg(story(1),'de').intro,T.de.neutral);
 assert.equal(msg(story(3),'wen').intro,T.wen.neutral);
 const pending={phase:'race',path:[0,2],runs:[race()],album:[]};
 assert.ok(who(cast(story(),pending),'qing').met);
 assert.equal(msg(story(),'qing',pending),undefined);
 assert.equal(msg(story(),'xi',pending,a),undefined);
 const all={...b,trail45:B.trail(a)};
 assert.equal(inbox(story(),all,all).length,13);
 assert.equal(msg(story(),'qian',all,all).intro,T.qian.win);
 assert.equal(msg(story(),'luo',a,b).source.includes('第二季'),true);
 assert.equal(msg(story(),'luo',b,a).source.includes('第三季'),true);
 assert.equal(msg(story(),'zhuo',{album:[0],phase:'credit',runs:[]}).intro,T.zhuo.neutral);
 const best=season(1,4,false);best.trail45=B.trail(a);
 assert.equal(msg(story(),'sen',best).intro,T.sen.loss)
});
test('Real promises, latest results and the final draw survive a later replay without invented answers',()=>{
 const p=story();p.clears[1]={won:false,won45:true,geo9Time:127};
 p.team30={xiang:1900,ting:2000,goal:3900};
 assert.equal(msg(p,'ting').intro,T.ting.loss);
 assert.equal(msg(p,'ken').intro,T.ken.draw);
 const before=msg(p,'ting');
 assert.ok(M.answer(p,cast(p),'ting',1));
 p.choices.bet=0;p.clears[1].won=true;
 assert.equal(msg(p,'ting').previous,before.previous);
 assert.equal(msg(p,'ting').intro,before.intro);
 assert.notEqual(msg(story(),'ting').previous,msg({...story(),choices:{bet:0}},'ting').previous);
 const legacy=story(2);legacy.choices={};delete legacy.clears[1].won;
 assert.equal(msg(legacy,'ting').previous,'');
 assert.equal(msg(legacy,'ting').intro,T.ting.neutral)
});
test('All 26 answers have their own immediate reaction, radio and four different follow-ups',()=>{
 const both={...season(),trail45:B.trail(season(2,5))};
 const lines=new Set();
 for(const id of M.ids){
  for(const [pick,path] of T[id].paths.entries()){
   for(const k of ['say','now','radio','good','bad','tie','finish']){
    assert.ok(path[k]&&!lines.has(path[k])&&path[k].length<=({say:16,radio:18}[k]||34),id+' '+k);
    lines.add(path[k])
   }
   for(const [result,extra] of Object.entries({good:{won:true},bad:{won:false},tie:{won:true,teamDelta30:0},finish:{bot:null}})){
    let p=story();
    const people=()=>cast(p,both,both);
    assert.ok(M.answer(p,people(),id,pick));
    assert.ok(!M.answer(p,people(),id,1-pick));
    assert.equal(msg(p,id,both,both).now,path.now);
    const ticket=M.grid(people(),'story',2);
    assert.deepEqual(clone(ticket.radio),{id,text:path.radio});
    const original=who(people(),id).points;
    assert.equal(M.finish(p,people(),ticket,{done:false}).length,0);
    const r={done:true,bot:{},...extra};
    assert.deepEqual(clone(M.finish(p,people(),ticket,r)),[id]);
    assert.equal(M.finish(p,people(),ticket,r).length,0);
    p=clone(p);
    const out=msg(p,id,both,both);
    assert.equal(out.points,Math.min(100,original+2));
    assert.equal(out.after,path[result]);assert.equal(out.unread,true);
    assert.ok(M.read(p,id));assert.ok(!M.read(p,id));
    assert.equal(msg(p,id,both,both).unread,false);
    assert.equal(M.grid(people(),'duel',1),null);
    assert.equal(who(people(),id).events.filter(e=>e.id==='letter67').length,1)
   }
  }
 }
 assert.equal(lines.size,182)
});
test('Race start freezes the recipient set, inactive modes and locked profiles cannot collect',()=>{
 const p=story(3),people=()=>cast(p);
 assert.equal(M.answer(p,people(),'xi',0),false);
 M.answer(p,people(),'ting',1);M.answer(p,people(),'de',0);
 for(const tag of ['clock','test','side604','rivals602','read58','tandem57','__proto__'])assert.equal(M.grid(people(),tag,1),null);
 for(const tag of ['story','duel','career','drama','league'])assert.equal(M.grid(people(),tag,5).radio.id,'de');
 const t=M.grid(people(),'career',5);
 M.answer(p,people(),'wen',0);
 const event={done:true,bot:{},won:true};
 assert.equal(M.finish(p,cast(story(0)),t,event).length,0);
 assert.equal(M.finish(p,people(),t,event).length,2);
 assert.equal(msg(p,'wen').after,'');assert.equal(msg(p,'wen').active,true);
 assert.match(msg(p,'de').result,/車隊生涯.*路段5.*勝出/)
});
test('Malformed records, merges, read receipts and a concurrent rollback preserve the committed path',()=>{
 const bad={at:12,pick:0,out:'win'};
 for(const item of [{...bad,at:17},{...bad,pick:2},{...bad,out:'evil'},{...bad,out:'draw'}])
  assert.equal(M.normalise({rows:{ting:item}}).rows.ting,undefined);
 assert.equal(M.normalise({rows:{ting:{...bad,next:{mode:'story',route:13,result:'good'}}}}).rows.ting.next,undefined);
 const left=story(),right=story();
 M.answer(left,cast(left),'de',1);M.answer(left,cast(left),'ting',1);
 M.answer(right,cast(right),'de',0);
 const merged=M.merge(left.mail67,right.mail67,null);
 assert.equal(merged.rows.de.pick,0);assert.equal(merged.rows.ting.pick,1);
 const base=clone(left.mail67);
 M.finish(left,cast(left),M.grid(cast(left),'duel',2),{done:true,bot:{},won:true});
 assert.equal(M.merge(left.mail67,{},base).rows.ting,undefined);
 const copy=clone(left.mail67);M.read(left,'ting');
 assert.equal(M.merge(left.mail67,copy,copy).rows.ting.next.read,true)
});
test('Auto-backup tracks the answer and the race, without replacing a backup on reading alone',()=>{
 const keys=['a','b','c','d'],p=story(2),data=new Map([['a',JSON.stringify(p)],['b',JSON.stringify({cash:13800})]]);
 const store={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
 const slots=S.create({keys,base:()=>story(0),validate:x=>x,read:()=>store});
 function save(){assert.ok(slots.write(0,JSON.stringify(p),data.get('a'),()=>{}))}
 M.answer(p,cast(p),'ting',1);save();
 const pre=slots.previousSave();
 assert.equal(pre.slots[0].mail67,undefined);
 M.finish(p,cast(p),M.grid(cast(p),'duel',1),{done:true,won:true,bot:{}});save();
 const snap=data.get('np.story.previous47');
 M.read(p,'ting');save();
 assert.equal(data.get('np.story.previous47'),snap);
 const old=slots.storyPreview(JSON.parse(snap));
 assert.equal(old.slots[0].mail67.rows.ting.pick,1);
 assert.equal(old.slots[0].mail67.rows.ting.next,undefined);
 assert.equal(old.slots[1].cash,13800);
 assert.equal(slots.storyPreview(pre).slots[0].mail67,undefined)
});
