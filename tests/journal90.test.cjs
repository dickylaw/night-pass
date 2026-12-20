const test=require('node:test'),assert=require('node:assert/strict');
const {read}=require('./story80-fixture.cjs'),complete=require('./bond-fixture81.cjs');
const files=['scenes80','night80','side-stories','bonds-data','wardrobe','bonds','dates84','journal90'];
const load=new Function(files.map(n=>read(n+'.js')).join('\n')+';return {J:NightJournal90,N:Night80,D:NightDates84,P:NightPromise73,S:NightSide604}');
const roads=Array.from({length:13},(_,i)=>['路段'+i,'ROAD '+i,3.45]);
const key=i=>'geo'+(i===0||i===5?10:9)+'.clock.'+i+'.0.0.0.0.0.1.0';
function room(done=-1,all=false){
 const {J,N,D,P,S}=load();
 const results=all?Object.fromEntries(Array.from({length:22},(_,n)=>[n,{won:true,time:130,lead:1,clean83:true,photo83:2}])):{};
 const save={saga80:{done,results},times:{}};
 if(all){
  Object.assign(save,complete(P,S));save.dates84=Object.fromEntries(D.ids.map((id,i)=>[id,i%2]));
  roads.forEach((_,i)=>save.times[key(i)]=123.9999)
 }
 N.connect({read:()=>save.saga80});
 const el={isConnected:true,setAttribute(){},focus(){},querySelector(){return null}};
 const calls=[],api={read:()=>save,roads};
 for(const k of ['person','story','side','clock','credits','home'])api[k]=(...args)=>calls.push([k,...args]);
 const click=k=>{
  assert(el.innerHTML.includes('data-j90="'+k+'"'),k);
  el.onclick({target:{closest:()=>({dataset:{j90:k},isConnected:true})},stopPropagation(){}})
 };
 return {J,save,el,api,calls,click,open:start=>J.open(el,api,start),project:()=>J.project(save,roads)}
}
test('nothing in a fresh journal reveals a locked person, chapter or still',()=>{
 const r=room(),m=r.project();assert.equal(m.count,0);
 assert.deepEqual(m.groups.map(g=>g.rows.length),[22,12,6,13,13,47,2]);
 r.open('family');
 for(const [i,g] of m.groups.entries()){
  r.click('group'+i);
  for(const _ of g.rows){
   assert.doesNotMatch(r.el.innerHTML,/np80\/|np85\/|family\.webp|data-j90="view"|德記全員|嘉雯|阿婷|藍雪|Vivienne|undefined|NaN/);
   r.click('next')
  }
 }
});
test('a leg or post-race save is not a finished chapter, side story success needs its actual goal',()=>{
 const r=room(9,true);r.save.saga80.checkpoint={n:10,part:'post',frame:0};
 r.save.side604.snow.best[0]={won:false,ms:18000,hits:3,cm:3000};
 const m=r.project();
 assert.equal(m.groups[0].count,10);assert.equal(m.groups[0].at,10);
 assert.equal(m.groups[1].count,7);assert.equal(m.groups[6].count,0);
 assert.equal(m.groups[1].rows[m.groups[1].at].arg,'snow');
 r.open();r.click('go');r.click('group1');r.click('go');
 assert.equal(r.calls[0][1],10);assert.equal(r.calls[1][1],'snow')
});
test('midstory rewinds never expose future date records or the full group photo',()=>{
 const r=room(1,true);r.open('family');assert.equal(r.project().groups[2].count,0);
 r.click('group2');assert.doesNotMatch(r.el.innerHTML,/date-ting|casual\.webp/);
 r.save.saga80.done=21;r.open('family');assert.match(r.el.innerHTML,/family\.webp/);
 r.save.saga80.done=20;r.J.refresh();assert.doesNotMatch(r.el.innerHTML,/family\.webp|重溫片尾|全員合照/)
});
test('time attacks accept both wear modes and count a course once regardless of settings',()=>{
 const r=room();
 r.save.times={[key(0)]:150,['.sim14'+key(0).replace('clock.0.0','clock.0.1')]:123.9999,
  [key(5)]:98,[key(1)]:0,[key(2)]:-42,[key(3)]:Infinity,[key(4)]:'12',
  [key(7).replace('clock','duel')]:80,[key(8).replace('geo9','geo10')]:80,[key(9).replace('clock','story')]:50};
 const g=r.project().groups[4];assert.equal(g.count,2);
 assert.match(g.rows[0].hint,/02:04.000　上山/);assert.match(g.rows[5].hint,/01:38.000/);
 r.open();r.click('group4');r.click('go');assert.equal(r.calls[0][1],1)
});
test('private dates, rank V and hidden photos stay separate from the normal 47-picture album',()=>{
 const r=room(21,true);delete r.save.dates84.ting;r.save.saga80.results[10].photo83=1;
 const m=r.project();assert.equal(m.groups[2].count,5);assert.equal(m.groups[3].count,13);
 assert.equal(m.groups[5].count,47);assert.equal(m.groups[6].count,1);
 assert.equal(m.count,113);assert.equal(m.percent,98);
 r.open();r.click('go');assert.deepEqual(r.calls[0],['person','ting','date']);
 r.click('group6');assert.doesNotMatch(r.el.innerHTML,/perfect\.webp/);
 r.click('go');assert.equal(r.calls[1][1],10)
});
test('all 115 objectives can be obtained, the journal and lightbox do not change the active save',()=>{
 const r=room(21,true),before=JSON.stringify(r.save),m=r.project();
 assert.equal(m.count,115);assert.equal(m.percent,100);
 r.open('family');assert.match(r.el.innerHTML,/role="dialog".*family.webp/);
 assert(r.J.back());r.click('go');assert.equal(r.calls[0][0],'credits');
 r.click('group5');r.click('view');assert.match(r.el.innerHTML,/role="dialog"/);r.click('close');
 r.click('group6');r.click('prev');assert.match(r.el.innerHTML,/perfect\.webp/);
 assert(r.J.back());assert.equal(r.calls[1][0],'home');assert.equal(JSON.stringify(r.save),before)
});
test('home opens the travel journal before the generic numbered-action dispatcher',()=>{
 const source=read('night.js'),start=source.indexOf('function no(A){'),end=source.indexOf('if(trial63){trial63.act(A)',start);
 assert(start>=0&&end>start);
 // A trailing 90 would otherwise be interpreted as a route/settings index.
 const click=new Function('showJournal90','const e0="home",q0="",Sound={unlock(){},fx(){}};'+source.slice(start,end)+'throw Error("went to race settings")} return no');
 let opened=0;click(()=>opened++)('journal90');assert.equal(opened,1)
});
