const test=require('node:test'),assert=require('node:assert/strict');
const {game}=require('./story80-fixture.cjs');

test('Primary card is a pure read and plays the opening only on a fresh launch',()=>{
 const g=game(),card=g.start.next();
 assert.deepEqual(card,{number:'00',season:1,label:'開始故事',detail:'兩格空白'});
 assert.match(g.start.button(card),/data-a="continueStory".*開始故事 兩格空白 第 00 章/);
 for(const mode of ['start','resume'])for(const reduce of [true,false])for(const data of [true,false])
  assert.equal(g.opening.automatic(card,{mode},reduce,data),mode==='start'&&!reduce&&!data);
 assert.equal(g.writes,0);
 assert.deepEqual(g.save,{});
 g.night.resume();
 assert.equal(g.scene.n,0);assert.equal(g.scene.part,'pre');assert.equal(g.scene.start,0)
});

test('Every saved frame, briefing and season resolves to the correct card without overwriting the save',()=>{
 const g=game();
 for(const ch of g.night.chapters){
  const n=ch.n;
  for(const part of ['pre','grid','post']){
   if(n===20&&part!=='pre')continue;
   const length=part==='grid'?1:ch[part].length;
   for(let frame=0;frame<length;frame++){
    const checkpoint={n,part,frame};
    g.save={done:n-1,checkpoint};
    const card=g.start.next();
    assert.deepEqual(card,{number:String(n).padStart(2,'0'),season:ch.season,detail:ch.title,
     label:part==='grid'?'前往起點':'繼續故事'});
    assert.ok(g.start.button(card).includes(ch.title));
    assert.deepEqual(g.save,{done:n-1,checkpoint});
   }
  }
 }
 assert.equal(g.writes,0);
 g.save={done:21};
 assert.equal(g.start.next().label,'重溫故事');
 g.night.resume();assert.equal(g.screen,'story29');assert.match(g.html,/重溫劇情/);
 assert.equal(g.writes,0)
});

test('Locked tabs, chapter buttons and direct entry cannot jump over an unfinished chapter',()=>{
 for(let done=-1;done<21;done++){
  const g=game({done});g.night.book();
  const html=g.html;
  for(const [i,n] of [0,8,15].entries()){
   const tag=html.match(new RegExp('data-np80="s'+i+'"[^>]*>'))[0];
   assert.equal(tag.includes('disabled'),n>done+1);
   if(n>done+1){g.click('s'+i);assert.equal(g.html,html)}
  }
  for(const [,n,flags] of html.matchAll(/data-np80="c(\d+)"([^>]*)>/g)){
   assert.equal(flags.includes('disabled'),+n>done+1);
   assert.equal(flags.includes('aria-pressed'),+n===done+1);
  }
  for(const bad of [done+2,-1,'0',.5,null,999]){
   g.night.go(bad);assert.equal(g.screen,'story29');assert.equal(g.night.playing,false)
  }
  g.click('go',false);assert.equal(g.writes,0);
  g.click('go');assert.equal(g.scene.n,done+1)
 }
});
