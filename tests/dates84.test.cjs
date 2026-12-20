const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const complete81=require('./bond-fixture81.cjs');
const root=path.join(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const ids=['ting','man','snow','viv','fish','lam'];
const source=['night80.js','side-stories.js','bonds-data.js','wardrobe.js','bonds.js','dates84.js'].map(read).join('\n');
const load=new Function('document',source+'\nreturn {N:Night80,B:NightBonds,D:NightDates84,P:NightPromise73,S:NightSide604}');
function room(initial={},chapter=21){
 const element=()=>({dataset:{},isConnected:true,style:{setProperty(){}},focus(){},setAttribute(){},
  contains(){return true},querySelector(){return button},remove(){this.isConnected=false}});
 const button=element(),box=element(),page={...element(),after(el){assert.equal(el,box);box.isConnected=true}};
 const {D,N,B,P,S}=load({createElement:()=>box});
 const progress={rows:initial,chapter,writes:0};
 D.connect({read:()=>progress.rows,write:rows=>{progress.rows=rows;progress.writes++},done:()=>progress.chapter});
 N.connect({read:()=>({done:chapter,results:complete81.clean87(chapter)})});
 const slot=complete81(P,S),list=B.list(slot);
 const open=(id,people=list)=>D.open(page,people,people.find(p=>p.id===id));
 const hit=key=>{
  assert(box.isConnected&&box.innerHTML.includes('data-do84="'+key+'"'),key+' unavailable on '+box.dataset.screen84);
  let stopped=false;
  box.onclick({stopPropagation:()=>{stopped=true},target:{closest:()=>({dataset:{do84:key}})}});
  assert(stopped,'events must stop in the date dialog')
 };
 const lines=()=>{
  const seen=[];
  while(box.dataset.screen84==='play'&&seen.length<20){
   seen.push(box.innerHTML.match(/<\/strong><span>([^<]+)/)[1]);hit('next')
  }
  return seen
 };
 return {D,B,box,button,page,list,slot,open,hit,lines,progress}
}
test('date records keep one binary answer per known route, including zero',()=>{
 const {D}=room();
 for(const bad of [null,false,['ting'],'fish',NaN,Object.create({ting:1})])assert.deepEqual(D.normalise(bad),{});
 const rows={ting:0,man:'1',snow:-1,viv:false,fish:1,lam:{},sho:0};
 assert.deepEqual(D.normalise(rows),{ting:0,fish:1});
 assert.equal(rows.man,'1')
});
test('six invitations require both IV and the third outfit, even on import',()=>{
 const saved=Object.fromEntries(ids.map(id=>[id,0]));
 const {D,B,box,list,slot,open,hit}=room(saved);
 for(const p of list){
  if(!ids.includes(p.id)){assert.equal(D.entry(p,list),'');assert.equal(open(p.id),false);continue}
  assert.match(D.entry(p,list),/data-status84="kept"/);
  assert.equal(D.entry({...p,met:false},list),'');
  const low={...p,level:3,points:89,next:'<img onerror=bad>'};
  assert.match(D.entry(low,list),/data-status84="locked"/);
  assert.match(D.entry({...p,wardrobe81:{date:false}},list),/data-status84="locked"/)
 }
 const noJacket=list.map(p=>p.id==='sho'?{...p,wardrobe81:{date:false}}:p);
 assert.match(D.entry(list.find(p=>p.id==='ting'),noJacket),/data-status84="locked"/);
 const opening=B.list({});
 assert(open('ting',opening));
 assert.doesNotMatch(box.innerHTML,/casual\.webp|np85\/date-|data-do84="start"/);
 hit('shelf');
 assert.doesNotMatch(box.innerHTML,/<img|photo-ting/);
 assert.match(box.innerHTML,/0 \/ 6/);
 assert(D.back());assert(D.back());assert(!D.back());
 const earned=B.list({...slot,side604:{}});
 assert.equal(earned.find(p=>p.id==='ting').level,4);
 assert(open('ting',earned));
 assert.doesNotMatch(box.innerHTML,/casual\.webp|data-do84="start"/);
 hit('shelf');assert.match(box.innerHTML,/2 \/ 6/);
 assert.match(box.innerHTML,/photo-viv/);assert.match(box.innerHTML,/photo-lam/);
 assert.doesNotMatch(box.innerHTML,/photo-ting/)
});
test('every date has a unique opening and two full endings, only the first completed one persists',()=>{
 const all=new Set(),later=new Set();
 for(const choice of [0,1]){
  const {D,box,page,button,list,open,hit,lines,progress}=room(),snapshot=JSON.stringify(list);
  for(const id of ids){
   assert(open(id));assert(page.inert);assert.equal(open(id),false);
   assert.match(box.innerHTML,new RegExp('dialogue/'+id+'/casual.webp'));
   assert.doesNotMatch(box.innerHTML,/np85\/date-/);
   hit('start');
   assert(box.innerHTML.includes('dialogue/sho/'+(id==='ting'?'casual':'hero')+'.webp'));
   const intro=lines();assert(intro.length>=8);all.add(intro.join(''));
   assert.equal(box.dataset.screen84,'choice');assert(!box.innerHTML.includes('np85/date-'));
   hit('pick'+choice);
   assert(box.innerHTML.includes('np85/date-'+id+'.webp'));
   assert(!Object.hasOwn(progress.rows,id));
   hit('hide');assert.equal(box.dataset.screen84,'full');assert(D.back());
   assert.equal(box.dataset.screen84,'play');
   const end=lines();assert(end.length>=6);all.add(end.join(''));
   assert.equal(progress.rows[id],choice);
   const epilogue=box.innerHTML.match(/<p>([^<]+)/)[1];later.add(epilogue);
   assert.equal(box.dataset.screen84,'memory');
   hit('back');hit('start');assert.deepEqual(lines(),intro);hit('pick'+(1-choice));
   assert.notDeepEqual(lines(),end);
   assert(box.innerHTML.includes(epilogue));assert.equal(progress.rows[id],choice);
   hit('shelf');hit('photo-'+id);assert(box.innerHTML.includes(epilogue));
   assert(D.back());assert.equal(box.dataset.screen84,'album');
   assert(D.back());assert(D.back());assert(!D.back());assert(!page.inert);
   assert.equal(button.dataset.status84,'kept');
   for(const key of ['np85/date-'+id,'np80/dialogue/'+id+'/casual']){
    const bytes=fs.readFileSync(path.join(root,'assets',key+'.webp'));
    assert.equal(bytes.subarray(8,12).toString(),'WEBP',key)
   }
  }
  assert.equal(progress.writes,6);
  assert.equal(JSON.stringify(list),snapshot,'viewing dates never awards points or changes wardrobe')
 }
 assert.equal(all.size,18);assert.equal(later.size,12)
});
test('a paused date can resume or change the choice without writing, and post-CH.21 memories unlock independently',()=>{
 const {D,box,open,hit,lines,progress}=room();
 progress.chapter=20;
 assert(open('ting'));hit('start');lines();hit('pick0');hit('next');
 const text=box.innerHTML;
 hit('back');hit('resume');assert.equal(box.innerHTML,text);
 hit('prev');hit('prev');assert.equal(box.dataset.screen84,'choice');
 assert.equal(progress.writes,0);
 hit('pick1');lines();assert.equal(progress.rows.ting,1);
 assert.match(box.innerHTML,/完成 CH.21/);
 assert(!box.innerHTML.includes('《我哋收工》'));
 progress.chapter=21;hit('shelf');hit('photo-ting');
 assert(box.innerHTML.includes('《我哋收工》'));
 assert.equal(progress.writes,1);
 hit('hide');assert(D.back());assert.equal(box.dataset.screen84,'memory')
});
test('R91 album contains 47 independent prints and a sealed six-print supplement',()=>{
 const {D,list,progress}=room();
 const prints=list.flatMap(p=>p.art);
 assert.equal(prints.length,47);
 const art=prints.map(a=>a.src.split('?')[0]);
 assert.equal(new Set(art).size,47);
 assert.equal(art.filter(u=>u.includes('/np91/')).length,27);
 for (const row of prints) {
  assert(row.open&&row.src&&row.title);
  assert.deepEqual(row.layers,[]);
  assert.match(row.src,/^\.\/assets\/np(?:80|85|91)\//)
 }
 for(const id of ids){
  const p=list.find(p=>p.id===id);
  assert.equal(D.special91(p,list),null);
  progress.rows[id]=0;
  assert.equal(D.special91({...p,level:3},list),null);
  assert.equal(D.special91({...p,wardrobe81:{date:false}},list),null);
  const q=D.special91(p,list);
  assert(q.title&&q.caption&&!q.layers.length);
  assert.equal(q.src,'./assets/np91/'+id+'.webp');
  progress.rows[id]=1;
  assert.deepEqual(D.special91(p,list),q);
  art.push(q.src);
 }
 assert.equal(new Set(art).size,53);
 for(const url of art){
  const data=fs.readFileSync(path.join(root,url));
  assert.equal(data.subarray(8,12).toString(),'WEBP');
  assert(data.length>50000)
 }
 assert.equal(progress.writes,0)
});
test('R91 extra photos reveal on completion, hide and restore without changing the first choice',()=>{
 const {D,box,hit,open,lines,progress}=room();
 assert(open('ting'));hit('start');lines();hit('pick0');
 assert.doesNotMatch(box.innerHTML,/np91\/|限定寫真/);
 lines();assert.match(box.innerHTML,/限定寫真/);
 hit('swap');assert.match(box.innerHTML,/np91\/ting.webp/);
 hit('hide');assert.match(box.innerHTML,/np91\/ting.webp/);
 assert(D.back());assert.match(box.innerHTML,/np91\/ting.webp/);
 hit('swap');assert.match(box.innerHTML,/np85\/date-ting.webp/);
 assert.deepEqual(progress.rows,{ting:0});assert.equal(progress.writes,1);
});
