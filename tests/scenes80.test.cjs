const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync,existsSync}=require('node:fs');
const {join}=require('node:path');
const root=join(__dirname,'..');
const source=name=>readFileSync(join(root,name+'.js'),'utf8');
const {chapters}=new Function(source('scenes80')+';return Scenes80')();
const night=new Function('Scenes80',source('night80')+';return Night80')({chapters});
const frames=ch=>[...ch.pre,...(ch.relay?[ch.relay]:[]),...ch.post];
const dialogue=n=>frames(chapters[n]).map(d=>d.words).join(' ');

test('The three seasons keep all 365 numbered shots in order, including the relay cut',()=>{
 const sizes=[23,18,16,16,16,16,15,18,16,16,16,15,16,15,18,16,16,15,15,15,14,24];
 assert.equal(chapters.length,sizes.length);
 for(const [i,ch] of chapters.entries()){
  assert.equal(ch.n,i);
  assert.equal(ch.season,i<8?1:i<15?2:3);
  assert.deepEqual(frames(ch).map(d=>d.shot),Array.from({length:sizes[i]},(_,k)=>k+1));
  assert.equal(ch.radio.length,[0,20].includes(i)?0:5);
  assert.equal(Boolean(ch.relay),i===14);
  assert.equal(Boolean(ch.post.length),i!==20);
 }
 assert.equal(chapters[0].post[0].shot,20);
 assert.equal(chapters[14].relay.shot,9);
 assert.equal(chapters[14].relay.id,'man');
 assert.equal(chapters.flatMap(frames).length,365);
});

test('Dialogue fits the mobile script budget and every scene uses the current cast and assets',()=>{
 const speakers=new Set();
 for(const ch of chapters){
  for(const d of [...frames(ch),...ch.radio]){
   speakers.add(d.id);
   assert.ok(d.who && d.words);
   assert.ok([...d.words].length<=38,'CH.'+ch.n+' '+d.words);
   assert.doesNotMatch(d.words,/\*\*|__|<[^>]+>|undefined/);
   if(d.bg){
    const name=/^(cg|team|core)/.test(d.bg)?'np80/'+d.bg:d.bg;
    assert.ok(existsSync(join(root,'assets',name+'.webp')),name);
   }
  }
 }
 assert.deepEqual([...speakers].sort(),Object.keys(night.roster).sort());
});

test('Race briefings, alternate farewells and the unanswered disappearance stay consistent',()=>{
 assert.equal(night.plan(0).rain,false);
 assert.match(dialogue(0),/雨停/);
 assert.equal(night.plan(1).rain,true);
 assert.match(dialogue(1),/三秒/);
 assert.doesNotMatch(dialogue(2),/贏咗嘉雯/);
 assert.match(dialogue(5),/大埔滘/);
 assert.doesNotMatch(dialogue(5),/馬騮山/);
 assert.equal(night.plan(14).you80,'ting');
 assert.equal(night.plan(14,{lead:1}).you80,'sho');
 assert.equal(night.plan(16).reverse,true);
 assert.match(dialogue(16),/觀景台/);
 assert.equal(night.plan(17).opp80,'ken');
 assert.doesNotMatch(dialogue(17),/兩部車輪流/);
 assert.doesNotMatch(dialogue(15)+dialogue(16),/害死|遇害|亡父/);
 assert.match(dialogue(21),/老豆去咗邊，我仲未知/);
 const farewell=chapters[20].pre.filter(d=>d.shot>=5&&d.shot<=12);
 assert.deepEqual(farewell.map(d=>d.id),['ting','ting','man','man','snow','snow','viv','viv']);
 for(const {id} of farewell)assert.equal(night.normalize({done:19,choices:{20:id}}).choices[20],id);
});
