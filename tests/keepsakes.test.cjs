// node tests/keepsakes.test.cjs
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const file=name=>path.join(__dirname,'..',name);
const [H,P,S]=vm.runInNewContext(['homecoming.js','prologue.js','story-script.js','story.js'].
 map(k=>fs.readFileSync(file(k),'utf8')).join('\n')+'\n[NightHomecoming,NightPrologue,NightStory]');
const frame=Object.freeze({image:12,words:'原版'});
const source=Object.freeze({title:'留盞燈',post:Object.freeze(Array(14).fill(frame))});
const result={ting:192929,xiang:180902,goal:389934};
for(const pick of [0,1]){
 const choices=Object.freeze({promise34:pick});
 const ep=H.chapter(P.chapter(source,6,choices),6,result,choices);
 assert.equal(ep.post.length,14);
 const plan=S.plan(ep,'post',ep.post,choices);
 assert.match(ep.post[3].words,/恭喜/);
 assert.equal(ep.post[7].action,pick?'steam44':'snapshot44');
 assert.equal(plan[7].plate,'./assets/'+(pick?'tea44':'family44')+'.webp');
 for(const i of [3,4,5,6,8,10,11,12])assert.equal(plan[i].plate,'./assets/garage44.webp');
 for(const i of [3,7])assert(fs.statSync(file(plan[i].plate)).size>7500);
 assert.equal(ep.post[8],frame);
 assert.equal(source.post[7],frame);
 assert.equal(choices.promise34,pick);
}
for(const invalid of [null,undefined,true,3,'1']){
 const c=H.chapter(source,6,result,{promise34:invalid});
 assert.equal(c.post[7].promise44,undefined);
 assert.match(c.post[7].words,/恭喜/);
}
for(const pick of [0,1,undefined]){
 const lines=H.radio(pick);
 for(const [metres] of H.stops){
  // All previous sectors appear in the log. The first live message on
  // resuming is always an opener, never the second half of an exchange.
  const rx=H.receiver(lines,metres),n=rx.heard;
  assert(!lines[n][3]);
  assert.equal(rx.read(metres,0),null);
  const opening=rx.read(lines[n][0],1);
  assert.equal(opening,lines[n]);
  for(let t=0;t<12;t++)assert.equal(rx.read(8177,1.1),opening);
  assert.equal(rx.heard,n+1);
  if(lines[n+1]?.[3])assert.equal(rx.read(lines[n][0],8),lines[n+1]);
 }
 for(const speed of [7,23,56]){
  const rx=H.receiver(lines,1976);
  let active=null,seen=0,start=-10;
  for(let sec=0;sec<6202/speed;sec+=.05){
   const row=rx.read(1976+speed*sec,sec);
   if(row&&row!==active){
    assert.ok(sec-start>2.5);
    assert.equal(row,lines[seen++]);
    start=sec;
   }
   active=row;
  }
  assert.equal(seen,lines.length);
 }
}
console.log('PASS: two interactive keepsakes, legacy finale, 8 radio checkpoints per script, pause and speed sweep');
