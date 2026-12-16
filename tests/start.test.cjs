// The primary button may route through an existing checkpoint, never own it.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name+'.js'),'utf8');
const [H,P,S]=vm.runInNewContext(['homecoming','prologue','start'].map(read).join('\n')+'\n[NightHomecoming,NightPrologue,NightStart47]');
const first=(count,mark,second,third)=>S.next({intro:P.entry(count,mark),mark,count,
 titles:Array.from({length:7},(_,n)=>'章節'+(n+1)),stops:H.stops,second,third});
assert.equal(first(0).number,'00');
assert.match(S.button(first(0)),/data-a="continueStory"/);
for(let frame=0;frame<P.reel.pre.length;frame++){
 const ct=first(0,Object.freeze({index:0,part:'prologue',frame}));
 assert.equal(ct.number,'00');
 assert.equal(ct.label,'繼續序章');
 assert(ct.detail.includes((frame+1)+' / 23'))
}
for(let n=0;n<7;n++){
 for(const part of ['pre','grid','post']){
  const cp=first(n+Number(part==='post'),Object.freeze({part,index:n,frame:0}));
  assert.equal(cp.number,'0'+(n+1));
  if(part==='grid')assert.equal(cp.label,'前往起點')
 }
}
for(const [frame,[,name]] of H.stops.entries()){
 const cp=first(1,{part:'return43',frame,index:0});
 assert.equal(cp.number,'01');
 assert(cp.detail.includes(name))
}
const before=Object.freeze({phase:'before',path:[0]});
const done=Object.freeze({phase:'credit',path:[0,1,3,5,6]});
const active=Object.freeze({...before,mark30:{index:1,frame:4}});
assert.equal(first(7).label,'繼續結局');
assert.equal(first(7,null,before).season,2);
assert.equal(first(7,null,active,before).season,2);
assert.equal(first(7,null,done,before).season,3);
assert.equal(first(7,null,done,active).season,3);
assert.equal(first(7,null,active,done).season,2);
assert.equal(first(7,null,done,done).season,0);
console.log('PASS: home, 23 prologue frames, seven chapters, eight road checkpoints, two later seasons');
