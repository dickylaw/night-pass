const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const sources=['scenes80','night80','wardrobe','side-stories','mail','bonds-data','bonds']
 .map(f=>fs.readFileSync(path.resolve(__dirname,'..',f+'.js'),'utf8')).join('\n');
const {B,N,S,P,W,M}=new Function(sources+
 '\nreturn {B:NightBonds,N:Night80,S:NightSide604,P:NightPromise73,W:NightWardrobe607,M:NightMail67}')();
const full=()=>require('./bond-fixture81.cjs')(P,S);
const race={won:true,time:82,lead:0},clean={...race,clean83:true};
const who=(rows,id)=>rows.find(p=>p.id===id);
function play(done=21,save={},results={},choices={}){
 const journal={done,results,choices},before=JSON.stringify([save,journal]);
 N.connect({read:()=>journal});
 const rows=B.list(save);
 assert.equal(JSON.stringify([save,journal]),before,'bond inspection must not alter any saved branch');
 return rows
}
test('story, broad route choices, race mastery and even a perfect CH10 picture do not replace personal effort',()=>{
 const plain=play();
 assert.deepEqual(plain.map(p=>p.points),plain.map(p=>['sho','dad'].includes(p.id)?60:57));
 assert.deepEqual(plain.filter(P.ready).map(p=>p.id),['dad']);
 assert.equal(plain.flatMap(p=>p.art.filter(a=>a.open)).length,34);
 for(const first of ['ken','tak'])for(const second of ['ting','man'])for(const ending of ['ting','man','snow','viv']){
  const choices={5:first,13:second,20:ending};
  const results=Object.fromEntries(Array.from({length:22},(_,n)=>[n,{...clean,lead:1,photo83:2}]));
  const rows=play(21,{},results,choices);
  for(const p of rows){
   assert.equal(p.level,3,p.id);assert(!p.master81);
   assert.equal(p.events.filter(e=>e.id.startsWith('choice80_')).reduce((s,e)=>s+e.points,0),
    Object.values(choices).filter(id=>id===p.id).length*4);
   assert.equal(p.events.filter(e=>e.id==='clean81').length,1,p.id);
   assert.ok(p.next);assert.ok(!W.allowed(p,'date',rows))
  }
  assert.equal(B.diff(rows,play(21,{},results,choices)).length,0)
 }
});
test('all 13 contacts can reach III, earn two independent trophies, then reach V with their exact clean run',()=>{
 const {promise73}=full(),save={};
 for(const id of M.ids){
  assert(M.answer(save,play(21,save),id,0));
  const list=play(21,save);
  assert.deepEqual(M.finish(save,list,M.grid(list,'duel',1),{done:true,won:true,bot:{}}),[id])
 }
 const rows=play(21,save);
 assert.equal(rows.filter(P.ready).length,13);
 for(const p of rows.filter(P.ready)){
  const {id,cleanAt}=p,one={...save,promise73:{[id]:[null,promise73[id][1]]}},two={...save,promise73:{[id]:promise73[id]}};
  assert.notEqual(cleanAt,20);
  const halfway=play(21,one),q=who(halfway,id);
  assert.equal(q.points,75,id);assert.equal(q.kept73,1);assert.equal(q.level,3);
  assert.equal(q.wardrobe81.date,!S.get(id));assert(!q.master81);
  assert.equal(who(halfway,'sho').points,63);
  const complete=play(21,two),r=who(complete,id);
  assert.equal(who(complete,'sho').points,63);
  assert.equal(r.points,90);assert.equal(r.level,4);assert.equal(r.kept73,2);
  assert.ok(!r.master81);assert.ok(r.next.includes('CH.'+String(cleanAt).padStart(2,'0')));
  const achieved=play(21,two,{[cleanAt]:clean}),v=who(achieved,id);
  assert(v.master81,id);assert.equal(v.points,100,id);
  assert.equal(v.events.filter(e=>e.id==='master81').length,1);
  assert.equal(B.diff(complete,achieved).find(e=>e.id===id).delta,10);
  assert.equal(B.diff(achieved,play(21,two,{[cleanAt]:clean})).length,0);
  assert(!who(play(21,two,{[cleanAt]:{...clean,won:false}}),id).master81)
 }
});
test('all six side stories grant a modest first finish, a one-time improvement and one token per person',()=>{
 const clear=full(),miss={ms:20,won:false,hits:2,cm:3660};
 for(const {id} of S.arcs){
  const side={best:[miss,null]},slot={side604:{[id]:side}};
  const first=play(21,slot);
  assert.equal(who(first,id).points,60);assert.equal(who(first,'sho').points,62);
  assert.deepEqual(first.filter(p=>W.allowed(p,'date',first)),[]);
  side.best[0]=clear.side604[id].best[0];
  const better=play(21,slot);
  assert.deepEqual(better.filter(p=>W.allowed(p,'date',better)).map(p=>p.id),id==='ting'?['sho','ting']:[id]);
  assert.equal(who(better,id).points,63);assert.equal(who(better,'sho').points,62);
  assert.equal(B.diff(first,better).length,1);assert.equal(B.diff(first,better)[0].delta,3);
  side.after614={saved:{pick:0,answer:1,both:false}};
  const kept=play(21,slot);
  assert.equal(who(kept,id).points,65);
  side.after614.saved.answer=0;
  assert.equal(B.diff(kept,play(21,slot)).length,0);
  side.best[1]=clear.side604[id].best[1];
  assert.equal(who(play(21,slot),id).points,71);
  const passed=who(play(21,{...slot,promise73:{[id]:clear.promise73[id]}}),id);
  assert(passed.master81);assert.equal(passed.points,100)
 }
});
test('chapter gates reject orphaned saves and restore legitimate earlier keepsakes even below 60 story points',()=>{
 const {promise73,side604}=full();
 const fresh=play(-1,{promise73,side604});
 assert(!fresh.some(p=>p.pactReady||p.kept73||p.wardrobe81.day||p.wardrobe81.date));
 assert.equal(who(fresh,'sho').points,5);
 for(const p of play().filter(p=>P.ids.includes(p.id))){
  const {id,invitation}=p,one={promise73:{[id]:[promise73[id][0],null]}};
  assert.equal(who(play(invitation-1,one),id).kept73,0);
  const old=who(play(invitation,one),id);
  assert.equal(old.kept73,1);assert(P.ready(old));
  assert.equal(old.points,who(play(invitation),id).points+15);
  assert.equal(who(play(invitation,{promise73:{[id]:[{...promise73[id][0],hits:1},{won:true}]}}),id).kept73,0)
 }
 const early=who(play(6,{promise73:{tak:promise73.tak}}),'tak');
 assert.equal(early.points,80);assert.equal(early.kept73,2);assert.match(early.next,/CH\.19/);
 const choice={5:'ken',20:'ting'};
 assert.deepEqual(play(4,{}, {},choice),play(4));assert.deepEqual(play(19,{}, {},{20:'ting'}),play(19))
});
test('a story response counts after the first race only, regardless of its result or read flag',()=>{
 const row={pick:0,at:3},slot={mail67:{rows:{ting:row}}};
 assert.equal(who(play(21,slot),'ting').points,57);
 row.next={mode:'story',route:3,result:'bad',read:false};
 const first=play(21,slot);
 assert.equal(who(first,'ting').points,60);
 row.next.read=true;row.next.result='good';assert.equal(B.diff(first,play(21,slot)).length,0);
 assert(!who(play(2,slot),'ting').events.find(e=>e.id==='letter67'))
});
test('all 42 looks and 47 photos are earned without choice dependencies, with no locked art leaking through layers',()=>{
 const day={sho:0,tak:3,ting:1,man:4,ken:5,snow:10,viv:11,fire:14,jason:11,fish:14,lam:16,bin:17,dad:16,lei:20};
 for(let n=-1;n<=21;n++)for(const save of [{},{promise73:full().promise73},full()]){
  const rows=play(n,save,require('./bond-fixture81.cjs').clean87(n));
  for(const p of rows){
   assert.equal(W.allowed(p,'day',rows),n>=day[p.id]&&p.level>=2,p.id+' @ '+n);
   if(n===21&&save.side604){
    for(const kind of ['base','day','date'])assert.ok(W.allowed(p,kind,rows),p.id+' '+kind);
    assert(p.art.every(a=>a.open),p.id);
    if(p.id==='sho')assert.equal(p.points,100);
   }
   for(const a of p.art){
    if(!a.open){assert.ok(a.lock);assert(!a.title&&!a.caption&&!a.src&&!a.layers.length);continue}
    if(a.level===4)assert(p.points>=90);
    for(const src of a.layers){
     const [,actor,look]=src.match(/np80\/(\w+)\/(\w+)\.webp/);
     // Lam identifies Bin in the CH15 archive before Sho meets him in person.
     if(actor==='bin'&&n===15&&a.title==='完整合照'){assert.equal(look,'hero');continue}
     assert.ok(W.allowed(who(rows,actor),{hero:'base',alt:'day',casual:'date'}[look],rows),src+' @ '+n)
    }
   }
  }
 }
 const snow=who(play(21,{promise73:full().promise73},{9:clean}),'snow');
 assert.equal(snow.points,100);assert(!snow.art.at(-1).open);assert.match(snow.art.at(-1).lock,/支線/);
 const all=play(21,full(),require('./bond-fixture81.cjs').clean87()).flatMap(p=>p.art);
 assert.equal(new Set(all.map(a=>a.title)).size,47);assert.equal(all.filter(a=>a.level===4).length,13);
 assert.equal(who(play(21,full(),require('./bond-fixture81.cjs').clean87()),'ting').art.at(-1).title,'回程留燈')
});
test('CH10 imperfect captures preserve evidence, recover on a retry and never duplicate the perfect bonus',()=>{
 const photo=(n,grade)=>play(n,{}, {10:{...race,photo83:grade}});
 assert.deepEqual(photo(9,2),play(9));
 const [rain,hit,best,legacy]=[0,1,2,undefined].map(v=>photo(10,v));
 assert.deepEqual(hit,legacy);
 for(const rows of [rain,hit,best]){
  const fish=who(rows,'fish');
  assert.equal(fish.art[1].title,'七年前舊菲林');
  assert(fish.art.every(a=>a.open));assert.equal(fish.art.length,3)
 }
 const picture=rows=>who(rows,'fish').art.at(-1);
 assert.match(picture(rain).src,/np85\/rain\.webp$/);assert.equal(picture(rain).title,'雨地倒影');
 assert.match(picture(hit).src,/cg10gift/);assert(!picture(hit).limited);assert(picture(best).limited);
 assert.match(picture(best).src,/np85\/perfect\.webp$/);assert.equal(picture(best).title,'並肩一秒');
 const recovery=B.diff(rain,hit);
 assert.equal(recovery.length,1);assert.equal(recovery[0].delta,0);assert.deepEqual(recovery[0].newArt,[picture(hit)]);
 assert.equal(B.diff(hit,best)[0].delta,6);assert.equal(B.diff(hit,best)[0].newArt.length,1);
 assert.equal(B.diff(best,photo(10,2)).length,0)
});
