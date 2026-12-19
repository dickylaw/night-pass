const test=require('node:test'),assert=require('node:assert/strict');
const {game,film}=require('./story80-fixture.cjs');

test('All choices require a valid answer even on skip, with no accidental changes to script IDs or source data',()=>{
 for(const [n,part,options] of [[5,'post',['ken','tak']],[13,'post',['ting','man']],[20,'pre',['ting','man','snow','viv']]]){
  for(const id of options){
   const choices=Object.freeze({});
   const f=film({n,part,choices});
   const original=JSON.stringify(f.api.chapters);
   f.cmd('skip');f.cmd('confirm');assert.equal(f.done,0);
   const modal=f.find('aside');
   assert.equal(modal.className,'s80choice');assert.equal(modal.hidden,false);
   assert.deepEqual([...modal.innerHTML.matchAll(/data-s80id="(\w+)"/g)].map(m=>m[1]),options);
   f.cmd('pick','bad');assert.deepEqual(f.picks,[]);
   f.cmd('pick',id);assert.deepEqual(f.picks,[id]);assert.equal(modal.hidden,true);
   if(n===5)assert.match(f.line(),id==='ken'?/一前一後/:/電話/);
   if(n===13){
    const follow=film({n:14,choices:{13:id}});
    assert.match(follow.line(),id==='man'?/嘉雯報時/:/阿婷應承/);follow.dispose()
   }
   f.cmd('log');assert.match(modal.innerHTML,/對白回顧/);
   f.cmd('close');f.cmd('skip');f.cmd('confirm');assert.equal(f.done,1);
   assert.equal(JSON.stringify(f.api.chapters),original);assert.deepEqual(choices,{})
  }
 }
});

test('Each farewell shows exactly two personal shots, a matching illustration and no leaked dialogue in the recap',()=>{
 const rows=game().night.chapters[20].pre;
 for(const id of ['ting','man','snow','viv']){
  const f=film({n:20});
  while(f.shot()<4)f.cmd('next');
  f.cmd('pick',id);
  for(const row of rows.filter(r=>r.shot>=5&&r.shot<=12&&r.id===id)){
   assert.equal(f.shot(),row.shot);assert.equal(f.line(),row.words);
   assert.equal(f.find('.s80plate').dataset.photo,'np80/cg20'+id);f.cmd('next')
  }
  assert.equal(f.shot(),13);f.cmd('log');
  for(const row of rows.slice(4,12))
   assert.equal(f.find('aside').innerHTML.includes(row.words),row.id===id);
  f.cmd('close');f.cmd('next');assert.equal(f.find('.s80who span').textContent,'08 / 08');
  f.cmd('next');assert.equal(f.done,1);assert.equal(f.frames.length,8);
  const resume=film({n:20,start:rows.findIndex(r=>r.id===id&&r.shot>=5),choices:{20:id}});
  assert.equal(resume.line(),rows.find(r=>r.id===id&&r.shot>=5).words);
  resume.cmd('prev');assert.equal(resume.shot(),4);resume.cmd('close');assert.equal(resume.shot(),3);
  resume.dispose()
 }
});

test('Live split is identical in the scene and recap. Invalid timing does not invent a margin',()=>{
 for(const lead of [.001,12.3454,0,null,NaN]){
  const f=film({n:6,part:'post',lead});
  const expected=lead>0?lead.toFixed(3):'快過佢喇';
  assert.ok(f.line().includes(expected));f.cmd('log');
  assert.ok(f.find('aside').innerHTML.includes(f.line()));f.dispose()
 }
});

test('R80.1 separates physical evidence from the souvenir and keeps the same shot on rewind',()=>{
 const f=film({n:10,part:'post'});
 const photo=()=>f.find('.s80plate').dataset.photo;
 assert.equal(f.shot(),9);assert.equal(photo(),'np80/cg10film');
 f.cmd('next');f.cmd('next');assert.equal(f.shot(),11);assert.equal(photo(),'np80/cg10film');
 assert.match(f.line(),/金錶/);
 for(let i=0;i<3;i++)f.cmd('next');
 assert.equal(photo(),'np80/cg10gift');
 f.cmd('prev');assert.equal(photo(),'station80');
 f.cmd('next');assert.equal(photo(),'np80/cg10gift');
 const {chapters,art}=f.api;
 assert.equal(chapters[0].post.find(d=>d.shot===22).bg,chapters[1].pre[1].bg);
 assert.equal(art('np80/cg01'),'./assets/np80/cg01.webp?v=80.1');
 assert.equal(chapters[15].pre[1].bg,'cg15');
 assert.equal(chapters[15].pre.find(d=>d.stage==='old').shot,5);
 assert.equal(chapters[21].post.at(-1).bg,'cg21end');
 f.dispose()
});

test('Only radio overlays appear in the cockpit and the photographer is outside the mentor shot',()=>{
 const f=film({n:6,part:'post',start:5});
 assert.equal(f.shot(),13);
 const actors=f.find('.s80actors').innerHTML;
 assert.match(actors,/tak\/alt\.webp/);assert.match(actors,/sho\/alt\.webp/);assert.doesNotMatch(actors,/ting\//);
 for(const ch of f.api.chapters)for(const shot of [...ch.pre,...ch.post]){
  if(shot.bg==='pass3')assert.match(shot.stage,/^(?:-|~[a-z])$/,ch.n+' / '+shot.shot);
 }
 f.dispose()
});
