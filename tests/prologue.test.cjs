// node tests/prologue.test.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const [P,S]=vm.runInNewContext(['story-script.js','prologue.js','story.js'].map(read).join('\n')+'\n;[NightPrologue,NightStory]');
const {pre}=P.reel;
const plan=S.plan(P.reel,'pre',pre);
assert.equal(plan.length,23);
assert.equal(pre[15].options.length,2);
assert.equal(pre[15].id,'promise34');
assert.equal(pre[16].words.k,pre[15].id);
assert.equal(pre[20].action,'flip');
assert.match(P.dressing(pre[21]),/阿翔/);
assert.equal(P.dressing(pre[21]).match(/aria-label="空白"/g).length,2);
const assets=new Set();
for(const [i,d] of plan.entries()){
 assert.ok(d?.plate,'Missing shot '+i);
 assert.equal(d.key,9);
 assets.add(d.plate);
 const names={T:'ting',D:'de',X:'xiang'};
 for(const pose of [d.left,d.right,d.after].filter(Boolean)){
   assets.add('./assets/'+names[pose[0]]+pose.slice(1)+'.webp');
 }
 if(d.after)assert.ok([d.left[0],d.right[0]].includes(d.after[0]));
 if(d.single)assert.ok(pre[i].who);
}
for(const file of assets)assert.ok(fs.statSync(path.join(root,file)).size>1000,file);
const sheet=Object.freeze({post:Object.freeze(Array.from({length:14},(_,i)=>Object.freeze({image:i,words:'R33',fx:'old'})))});
for(const index of [0,6]){
 for(const v of [undefined,null,'1',-1,2])assert.equal(P.chapter(sheet,index,{promise34:v}),sheet);
 const [a,b]=[0,1].map(pick=>P.chapter(sheet,index,{promise34:pick}));
 assert.match(a.post[5].words,index===0?/腳架/:/入鏡/);
 assert.match(b.post[5].words,index===0?/川龍/:/第一籠/);
 assert.equal(a.post.length,sheet.post.length);
 for(const episode of [a,b]){
   assert.equal(episode.post[0],sheet.post[0]);
   for(const [i,f] of episode.post.entries()){
    assert.equal(f.image,i);assert.equal(f.fx,'old');
   }
 }
 assert.equal(sheet.post[5].words,'R33');
}
assert.equal(P.chapter(sheet,3,{promise34:1}),sheet);
console.log('PASS: 23 prologue frames, '+assets.size+' assets, two promises, skipped and old saves, chapter 1/7 callbacks.');
