const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const closet=new Function(read('wardrobe.js')+';return NightWardrobe607')();
const P=new Function('NightWardrobe607',read('bonds.js')+';return NightPromise73')(closet);
const {B,N}=new Function(read('night80.js')+'\n'+read('bonds-data.js')+
 '\nreturn {B:NightBonds,N:Night80}')();
function cast(done,choices={}){
 N.connect({read:()=>({done,choices,results:require('./bond-fixture81.cjs').clean87(done)})});
 return B.list()
}
const people=cast(21);

test('legacy character keys cannot award promises and do not leak into the 26 current slots',()=>{
 const win={won:true,hits:0,ms:25000,tail:18000,even:16000,cm:0};
 const old=Object.fromEntries(['xiang','wen','de','zhuo','qing','xi','sen','luo','qian','pei','jia','qiao'].map(k=>[k,[win,win]]));
 assert.deepEqual(P.normalise(old),{});
 assert.deepEqual(P.merge(old,{ting:[win,null]}),{ting:[win,null]});
 for(const key in old)assert(!P.ticket(key,1));
});
test('every goal type is checked at its exact boundary and collisions always void the result',()=>{
 const seen=new Set();
 for(const id of P.ids)for(const pick of [0,1]){
  const branch=P.slot(id,pick),[,,kind,n]=branch;
  const r={won:true,hits:0,tail:n*1000,even:n*1000,ms:n*1000,cm:n*100};
  seen.add(kind);
  assert(P.pass(branch,r));
  assert(!P.pass(branch,{...r,hits:1}));
  const fail={lead:{won:false},pass:{won:false},tail:{tail:r.tail-1},even:{even:r.even-1},beat:{ms:r.ms-2001},clock:{ms:r.ms+1},pair:{cm:r.cm+1}};
  assert(!P.pass(branch,{...r,...fail[kind]}));
  if(kind==='beat')assert(!P.pass(branch,{...r,ms:r.ms+2001}));
 }
 assert.deepEqual([...seen].sort(),['beat','clock','even','lead','pair','pass','tail'])
});
test('all keepsakes can be restored without changing the original choice or replay lines',()=>{
 const data={};
 for(const id of P.ids)for(const pick of [0,1]){
  const [,,kind,n]=P.slot(id,pick),ms=kind==='beat'||kind==='clock'?n*1000:31000;
  const win={won:true,hits:0,ms,tail:ms,even:ms,cm:0};
  (data[id]??=[null,null])[pick]=win;
 }
 const save=P.normalise(JSON.parse(JSON.stringify(data)));
 assert.deepEqual(save,data);
 for(const id of P.ids){
  const place=P.book[id][1];
  assert.ok(fs.existsSync(path.resolve(__dirname,'../assets/'+place+'.webp')));
  assert.equal(P.earned(save,id),2);
  for(const pick of [0,1]){
   const lines=P.slot(id,pick)[5].concat(P.book[id][3]);
   assert.equal(lines.length,6);
   for(let frame=0;frame<6;frame++){
    const html=P.markup({people,id,data:save,pick,frame});
    assert.ok(html.includes(lines[frame]));
    assert.equal(html.includes('兩約達成'),frame>=4)
   }
  }
 }
 assert.deepEqual(save,data)
});
