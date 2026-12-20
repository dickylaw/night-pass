const {test}=require('node:test'),assert=require('node:assert/strict'),{existsSync}=require('node:fs'),path=require('node:path');
const {read,root,game,film}=require('./story80-fixture.cjs');
const {reel}=new Function(read('ending89.js')+';return NightEnding89')();

test('The camera waits for Fish, catches her running in, and fires once on the ten-person portrait',()=>{
 const f=film({n:21,part:'post',start:9}),plate=()=>f.find('.s80plate').dataset.photo;
 assert.match(f.line(),/少咗你/);assert.equal(plate(),'np90/timer');
 f.cmd('next');assert.equal(plate(),'np90/dash');assert.match(f.find('.s80actors').innerHTML,/timer89/);
 f.cmd('next');assert.equal(plate(),'np90/family');assert.match(f.line(),/齊人/);
 assert.equal(f.fx.filter(([cue])=>cue==='camera').length,1);
 f.cmd('prev');assert.equal(plate(),'np90/dash');
 f.dispose()
});

test('The reel is invisible before completing CH21 and reads but never modifies the driver’s choices',()=>{
 const base={story:{done:20,results:{},choices:{}}};
 assert.deepEqual(reel(base),[]);
 const n=game().night;
 for(const id of ['ting','man','snow','viv'])for(const grade of [0,1,2]){
  const row={story:{done:21,results:{10:{photo83:grade},21:{won:true,lead:4.12,lastLead86:.12,clean83:true}},choices:{20:id}},people:[{id:'ting',master81:true}],dates:{ting:0}};
  const before=structuredClone(row),list=reel(row);
  assert.deepEqual(row,before);assert.equal(list.length,7);
  for(const cut of list)assert.ok(existsSync(path.join(root,'assets',cut[4]+'.webp')));
  assert.equal(list[2][2],['雨地倒影','雙燈入鏡','完美合照'][grade]);
  assert.equal(list[4][2],n.roster[id]);assert.equal(list[4][4],'np80/cg20'+id);
  assert.equal(list[5][5],'末回合領先 0.120 秒');assert.match(list.at(-1)[5],/零碰撞 1 場.*羈絆Ⅴ 1 人.*約會 1 次/)
 }
 const legacy=reel({story:{done:21,results:{21:{lead:4.2}}}});
 assert.equal(legacy[5][5],'兩程勝出');assert.equal(legacy[4][4],'np80/cg20')
});
