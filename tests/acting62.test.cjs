const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const code=['story-script.js','prologue.js','homecoming.js','wardrobe.js','story.js'].map(read).join('\n');
const source=read('night.js');
const a=source.indexOf('KA="\\u963F\\u7FD4",pA='),b=source.indexOf(',lp=[[w2(',a);
assert.ok(a>0&&b>a);
function script(reduced=false){
 return vm.runInNewContext(code+'\nconst '+source.slice(a,b)+'; [NightStory,NightPrologue,Je]',{
  document:{createElement:()=>({dataset:{}})},window:{},matchMedia:()=>({matches:reduced})
 })
}

test('00 and 01 echo the chosen promise in their expressions without changing the programme or old saves',()=>{
 const [story,opening,season]=script();
 const choices=Object.freeze([{promise34:0},{promise34:1},{}].map(v=>Object.freeze(v)));
 const before=JSON.stringify([opening.reel,season]);
 for(const choice of choices){
  const p=story.plan(opening.reel,'pre',opening.reel.pre,choice);
  assert.equal(p.length,23);
  assert.ok(!p[15].turn&&!p[15].listen);
  assert.equal(p[16].after,choice.promise34===1?'X1':'X5');
  assert.ok(p[16].turn&&p[3].turn);
  const ch=opening.chapter(season[0],0,choice);
  const cue=story.plan(ch,'post',ch.post,choice)[6];
  assert.equal(cue.after,['X5','X1'][choice.promise34]||'X6');
  assert.ok(cue.listen&&cue.single);
 }
 assert.equal(JSON.stringify([opening.reel,season]),before)
});

test('01–06 each have a speaker close-up with a separate, playable listener pose',()=>{
 const [story,,season]=script();
 const found=[];
 for(const [i,ch] of season.entries())for(const part of ['pre','post']){
  const rows=ch[part];
  const plan=story.plan(ch,part,rows);
  for(const [j,shot] of plan.entries()){
   if(!shot?.listen)continue;
   assert.ok(shot.single&&!shot.phone&&!shot.radio);
   assert.match(shot.after,/^[XT]\d+$/);
   const expected=(shot.after[0]==='X'?'xiang':'ting')+shot.after.slice(1)+'.webp';
   assert.ok(fs.existsSync(path.join(root,'assets',expected)));
   assert.notEqual(rows[j].who,shot.after[0]==='X'?'阿翔':'阿婷');
   found.push([i+1,part,j])
  }
 }
 assert.deepEqual(found,[[1,'post',6],[2,'pre',4],[3,'pre',2],[4,'pre',3],[5,'post',3],[6,'pre',4]])
});

function rig(reduced){
 const [story,,season]=script(reduced),ch=season[4],row=ch.post[3],text={};
 const classes=new Set(['later29','left29']);
 const stage={classList:{add:(...keys)=>keys.forEach(k=>classes.add(k))}};
 const actor={complete:true,naturalWidth:0,parentElement:stage,classList:{
  add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k)
 }};
 const film={
  classList:{add(){},remove(){},toggle(){}},dataset:{},style:{setProperty(){}},
  setAttribute(){},removeAttribute(){},insertBefore(){},
  querySelector(q){
   if(q==='strong')return text;
   if(q==='.later29')return classes.has('later29')?actor:null;
   return film
  }
 };
 const reel=story.mount(film,ch,'post',ch.post,false,{});
 const frame=reel.layers(3,row);
 assert.match(frame,/right29 active29[^>]*ting5\.webp/);
 assert.match(frame,/left29 later29[^>]*xiang6\.webp/);
 assert.doesNotMatch(frame,/xiang4\.webp/);
 reel.begin(3,row,row.words,false);
 return {classes,actor,reel,text,row}
}

test('CH05 waits for 等咗三年, honours immediate reveal and never cuts to an undecoded face',()=>{
 for(const reduced of [true,false]){
  const {classes,actor,reel,text,row}=rig(reduced);
  actor.naturalWidth=400;
  reel.tick(.39);
  assert.ok(!classes.has('reaction38'));
  reel.tick(.42);
  assert.equal(text.textContent,row.words);
  assert.ok(classes.has('reply62')&&!classes.has('later29'))
 }
 const {classes,actor,reel,text,row}=rig(false);
 assert.ok(reel.reveal());
 assert.equal(text.textContent,row.words);
 assert.ok(!classes.has('reaction38'));
 actor.naturalWidth=400;
 reel.tick(1);
 assert.ok(classes.has('reaction38')&&classes.has('listening38'));
 assert.equal(reel.reveal(),false);
 const ready=rig(false);
 ready.actor.naturalWidth=400;
 ready.reel.reveal();
 assert.ok(ready.classes.has('reply62'))
});

test('Split calls stay split, while the tape on side B changes listeners without replacing the recorded speakers',()=>{
 const [story,,season]=script();
 for(const hello of [0,1]){
  const plan=story.plan(season[0],'pre',season[0].pre,{hello});
  assert.ok(plan[15].phone&&!plan[15].turn&&!plan[15].reverse);
  assert.equal(plan[15].after,hello?'X12':'X13')
 }
 const tape=season[5],post=story.plan(tape,'post',tape.post);
 assert.ok(post[3].tape&&post[4].tape&&post[4].turn);
 assert.equal(post[4].after,'D0');
 assert.ok(post[6].turn&&post[6].after==='X4');
 assert.match(tape.post[4].who,/錄音帶/);
 assert.equal(tape.post[6].who,'德叔')
});
