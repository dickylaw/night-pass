const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const settings=new Map();
const {W,B,S}=vm.runInNewContext(['side-stories.js','bonds-data.js','wardrobe.js'].map(read).join('\n')+
 '\n;({W:NightWardrobe607,B:NightBonds,S:NightSide604})',{localStorage:{getItem:k=>settings.get(k)}});
const success={ms:5310,hits:0,cm:1420,won:true};
const loss={ms:2045,hits:2,cm:2620,won:false};
const slot=(n,best,promise34)=>({clears:Array.from({length:n},()=>({won:true,geo10Time:152})),
 choices:{promise34},side604:{ting:{best}},mark30:{part:'grid',index:n,frame:0}});
const who=(list,id)=>list.find(p=>p.id===id);

test('14 everyday sets and two Sunday outfits use 40 distinct local cutouts',()=>{
 const keys=new Set(),list=B.list();
 for(const p of list){
  const id=p.id,base=W.picture(id,'base'),day=new Set([0,1,2].map(i=>W.picture(id,'day',i)));
  assert.equal(day.size,['xiang','ting','qing','wen','jia','qiao'].includes(id)?3:2);
  assert(!day.has(base));
  for(const key of day)keys.add(key);
 }
 for(const id of ['xiang','ting'])for(const n of [0,1,2])keys.add(W.picture(id,'date',n));
 assert.equal(keys.size,40);
 for(const key of keys){
  const img=fs.readFileSync(path.join(root,'assets',key+'.webp'));
  assert.equal(img.subarray(8,12).toString(),'WEBP',key);
  assert(img.includes(Buffer.from('ALPH')),key);
 }
 assert.equal(W.picture('../test','day',1),'')
});
test('fresh, partial and legacy saves cannot reveal an unknown character or skip a season',()=>{
 for(const n of [0,1,3,6]){
  const old=slot(n,[success,loss],1),before=JSON.stringify(old);
  const list=B.list(old);
  assert(!W.tickets(list).some(Boolean));
  for(const p of list){
   assert.equal(W.allowed(p,'day',list),p.met);
   assert(!W.allowed(p,'date',list));
  }
  assert.equal(JSON.stringify(old),before)
 }
 assert.deepEqual(B.list().filter(p=>W.allowed(p,'day',[])).map(p=>p.id).join(','),'xiang')
});
test('both old keepsakes unlock the date independently and select their own outcome',()=>{
 for(const pick of [0,1])for(const run of [loss,success])for(const promise of [undefined,0,1]){
  const best=[null,null];best[pick]=run;
  const old=slot(7,best,promise),before=JSON.stringify(old);
  const list=B.list(old),p=who(list,'ting'),score=run===success?6:3;
  assert.equal(W.tickets(list)[pick],score);
  assert(W.allowed(p,'date',list));assert(W.allowed(who(list,'xiang'),'date',list));
  assert(!W.allowed(who(list,'wen'),'date',list));
  const lines=W.story(p,pick);
  assert.equal(lines.length,11);
  assert.equal(W.story(p,1-pick),null);
  assert.match(lines[4][3],pick?(score===6?/我請/:/你輸/):(score===6?/跟車/:/鬧鐘/));
  assert.match(lines[8][3],promise===0?/晒相/:promise===1?/川龍/:/泊/);
  assert.equal(JSON.stringify(old),before)
 }
});
test('portrait preference accepts only active local outfits and cannot expose locked photos',()=>{
 const ready=B.list(slot(7,[success,null])),p=who(ready,'ting'),key='np.portrait.607.ting';
 const plain=B.list(slot(7,[])),q=who(plain,'ting');
 const before=JSON.stringify(ready);
 for(const value of ['../../a/2','date/-1','x/0','day/9','foo/1']){
  settings.set(key,value);assert.equal(W.chosen(p,ready),p.portrait)
 }
 settings.set(key,'date/2');
 assert.equal(W.chosen(p,ready),'./assets/ting-date2.webp');
 assert.equal(W.chosen(q,plain),q.portrait);
 assert.equal(W.chosen(who(B.list(),'ting'),B.list()),'');
 assert.equal(JSON.stringify(ready),before);
 settings.clear()
});
test('a change of expression keeps costume and important props, rain and phone scenes stay intact',()=>{
 assert.equal(W.film(32,'s7','J0'),'qiao-day0');
 assert.equal(W.film(32,'s7','J1'),'qiao-day1');
 assert.equal(W.film(32,'s7','X9'),'');
 assert.equal(W.film(24,'s4','T10'),'');
 assert.equal(W.film(24,'s6','T6'),'ting-day1');
 assert.equal(W.film(39,'s1','D1'),'de-day1');
 assert.equal(W.film(39,'s3','D1'),'');
 assert.equal(W.film(31,'p4','K0'),'');
 assert.equal(W.film(10,'p3','T12'),'');
 assert.equal(W.film(9,'s0','T10'),'');
 assert.equal(W.film(22,'p1','Q2'),'')
});
test('side-story award and existing dialogue checkpoints survive replay of the new memory',()=>{
 const a=S.get('ting'),state=slot(7,[success,loss],0);
 state.side604.ting={best:[success,loss],pick:0,phase:'reply',frame:1};
 const old=JSON.stringify(state),people=B.list(state);
 const card=S.mount({people,save:state,id:'ting',places:{4:[0,490,'大帽山道']},card:0});
 assert.match(card,/arcSunday/);
 assert.match(card,/arcReplay/);
 for(const pick of [0,1])W.story(who(people,'ting'),pick);
 assert.deepEqual(JSON.stringify(state),old);
 assert.equal(S.row(a,state.side604).frame,1);
 assert.equal(B.list(state).flatMap(p=>p.art).length,47)
});
test('back returns from Sunday to the same open keepsake before leaving the album',()=>{
 const game=read('night.js'),start=game.indexOf('window.nightPassBack=');
 const name=game.slice(start).match(/^window\.nightPassBack=(\w+)/)[1];
 const src=game.slice(game.lastIndexOf('function '+name+'(){',start),start);
 const calls=[];
 const ctx={trial63:null,e0:'side604',q0:'',NightWardrobe607:{back:()=>{calls.push('sunday');return calls.length===1}},back604:()=>calls.push('card')};
 const back=vm.runInNewContext(src+';'+name,ctx);
 back();assert.deepEqual(calls,['sunday']);
 back();assert.deepEqual(calls,['sunday','sunday','card'])
});
