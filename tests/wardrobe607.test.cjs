const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const settings=new Map();
const {W,B,S,N}=vm.runInNewContext(['scenes80.js','night80.js','side-stories.js','bonds-data.js','wardrobe.js'].map(read).join('\n')+
 '\n;({W:NightWardrobe607,B:NightBonds,S:NightSide604,N:Night80})',{localStorage:{getItem:k=>settings.get(k)}});
const success={ms:5310,hits:0,cm:1420,won:true};
const loss={ms:2045,hits:2,cm:2620,won:false};
const slot=(done,best,promise34)=>{
 const state={saga80:{done},choices:{promise34},side604:{ting:{best}}};
 N.connect({read:()=>state.saga80});
 return state
};
const who=(list,id)=>list.find(p=>p.id===id);

test('14 cast members each own three distinct local costume cutouts',()=>{
 const keys=new Set(),list=B.list();
 assert.equal(list.length,14);
 for(const {id} of list){
  for(const [style,file] of Object.entries({base:'hero',day:'alt',date:'casual'})){
   const key=W.picture(id,style);
   assert.equal(key,'np80/'+id+'/'+file);
   keys.add(key);
  }
 }
 assert.equal(keys.size,42);
 for(const key of keys){
  const img=fs.readFileSync(path.join(root,'assets',key+'.webp'));
  assert.equal(img.subarray(8,12).toString(),'WEBP',key);
  assert(img.includes(Buffer.from('ALPH')),key);
 }
 assert.equal(W.picture('../test','day',1),'')
});
test('fresh, partial and legacy saves cannot reveal an unknown character or skip a season',()=>{
 for(const n of [-1,0,1,2]){
  const old=slot(n,[success,loss],1),before=JSON.stringify(old);
  const list=B.list(old);
  assert(!W.tickets(list).some(Boolean));
  for(const p of list){
   assert.equal(W.allowed(p,'base',list),p.met);
   assert.equal(W.allowed(p,'day',list),n>=0&&p.id==='sho'||n>=1&&p.id==='ting');
   assert.equal(W.allowed(p,'date',list),false);
  }
  assert.equal(JSON.stringify(old),before)
 }
 slot(-1,[]);
 assert.equal(B.list().filter(p=>W.allowed(p,'day',[])).length,0)
});
test('both CH03 keepsakes unlock the date independently and select their own outcome',()=>{
 for(const pick of [0,1])for(const run of [loss,success])for(const promise of [undefined,0,1]){
  const best=[null,null];best[pick]=run;
  const old=slot(3,best,promise),before=JSON.stringify(old);
  const list=B.list(old),p=who(list,'ting'),score=run===success?6:3;
  assert.equal(W.tickets(list)[pick],score);
  assert(W.allowed(p,'date',list));assert(W.allowed(who(list,'sho'),'date',list));
  assert(!W.allowed(who(list,'man'),'date',list));
  assert(!W.allowed(who(list,'snow'),'date',list));
  const lines=W.story(p,pick);
  assert.equal(lines.length,11);
  assert.equal(W.story(p,1-pick),null);
  assert.match(lines[4][3],pick?(score===6?/我請/:/你輸/):(score===6?/跟車/:/鬧鐘/));
  assert.match(lines[8][3],/泊/);
  assert.match(lines[9][3],/搭巴士/);
  assert.match(lines[10][3],/陪我行返去/);
  assert.equal(JSON.stringify(old),before)
 }
});
test('portrait preference accepts only active local outfits and cannot expose locked photos',()=>{
 const ready=B.list(slot(7,[success,null])),p=who(ready,'ting'),key='np.portrait.80.ting';
 const plain=B.list(slot(7,[])),q=who(plain,'ting');
 const before=JSON.stringify(ready);
 for(const value of ['../../a/2','date/-1','x/0','day/9','foo/1']){
  settings.set(key,value);assert.equal(W.chosen(p,ready),p.portrait)
 }
 settings.set(key,'date/0');
 assert.equal(W.chosen(p,ready),'./assets/np80/ting/casual.webp');
 assert.equal(W.chosen(q,plain),q.portrait);
 slot(-1,[]);
 assert.equal(W.chosen(who(B.list(),'ting'),B.list()),'');
 assert.equal(JSON.stringify(ready),before);
 settings.clear()
});
test('portrait preferences leave dialogue outfits, driver uniforms and keepsake cutouts intact',()=>{
 const state=slot(21,[success,loss]);
 for(const {id} of S.arcs)state.side604[id]={best:[success,loss]};
 const places=Array.from({length:13},()=>[0,490,'山路']);
 const people=B.list(state);
 for(const a of S.arcs){
  const id=a.id,person=who(people,id);
  settings.set('np.portrait.80.'+id,'date/0');
  assert.match(W.chosen(person,people),/casual\.webp$/);
  function view(phase,frame=0,card=null){
   state.side604[id]={best:[success,loss],phase,frame,pick:0};
   return S.mount({people,save:state,id,places,card})
  }
  const first=view('reply'),second=view('reply',1);
  for(const html of [first,second]){
   assert(html.includes('np80/dialogue/sho/hero.webp'));
   assert(html.includes('np80/dialogue/'+id+'/'+({ken:'hero',snow:'alt',bin:'alt'}[id]||'hero')+'.webp'));
   assert.match(html,/class="mood80"/)
  }
  assert(view('grid').includes('np80/'+id+'/'+(['ting','snow','bin'].includes(id)?'hero':'alt')+'.webp'));
  assert(view('',0,0).includes('np80/'+id+'/casual.webp'));
 }
 settings.clear()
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

test('The full-length view shows one unlocked look only, even with a stale portrait choice',()=>{
 const key='np.portrait.80.sho',saved=new Map([[key,'date/0']]);
 const detail={classList:{toggle(){}},setAttribute(){},focus(){},querySelector(){return detail}};
 const box={setAttribute(){},addEventListener(){},querySelector(){return detail}};
 const host={after(){box.isConnected=true}};
 const wardrobe=vm.runInNewContext(read('wardrobe.js')+';NightWardrobe607',{
  document:{createElement:()=>box},localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}
 });
 const click=dataset=>box.onclick({target:{closest:()=>({dataset})},stopPropagation(){}});
 const list=B.list(slot(-1,[]));
 wardrobe.open(host,list,who(list,'sho'));
 assert.doesNotMatch(box.innerHTML,/data-sheet|人物設定圖|原畫設定|\/sheet\.webp|\/casual\.webp|深藍飛行褸/);
 assert.match(box.innerHTML,/data-fit="date"[^>]*disabled/);
 assert.match(box.innerHTML,/data-fit="day"[^>]*disabled/);
 assert.doesNotMatch(box.innerHTML,/\/alt\.webp|紅黑皮褸/);
 assert.match(box.innerHTML,/data-detail[^>]*><img[^>]*\/sho\/hero\.webp/);
 click({detail:''});assert.equal(detail.textContent,'看介紹');
 click({fit:'date'});click({pin:''});
 assert.equal(saved.get(key),'base/0');
 assert.doesNotMatch(box.innerHTML,/\/casual\.webp/);
 const unlocked=B.list(slot(3,[success,null]));
 wardrobe.open(host,unlocked,who(unlocked,'sho'));
 click({fit:'date'});click({pin:''});
 assert.equal(saved.get(key),'date/0');
 assert.match(box.innerHTML,/\/sho\/casual\.webp/);
 assert.doesNotMatch(box.innerHTML,/data-sheet|\/sheet\.webp/);
});
