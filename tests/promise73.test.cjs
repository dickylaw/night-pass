const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const src=read('night.js');
const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)+a.length));
const closet=new Function(read('wardrobe.js')+';return NightWardrobe607')();
const P=new Function('NightWardrobe607',read('bonds.js')+';return NightPromise73')(closet);
const B=new Function(read('bonds-data.js')+';return NightBonds')();
const first={end:true,clears:Array.from({length:7},()=>({won:true,geo10Time:166})),
 choices:{promise34:1,meal:1,rain:1,hello:1,bet:1}};
const season={trail45:{won:127,met:127,clean:127,reply:3,face:3},seen29:true,phase:'credit',album:[0]};
const people=B.list(first,season,season);

test('all 13 relationships can make promises, only at IV, and real choices shape invitations',()=>{
 assert.equal(P.ids.length,13);
 assert.deepEqual(people.filter(P.ready).map(p=>p.id).sort(),[...P.ids].sort());
 assert(!B.list({clears:first.clears.slice(0,2)},season,season).some(P.ready));
 assert(!P.ready({id:'ting',met:true,level:3}));
 assert(!P.ready({id:'xiang',met:true,level:4}));
 const line=choices=>P.echo(B.list({...first,choices}).find(p=>p.id==='ting'));
 assert.match(line({promise34:0}),/全家福/);
 assert.match(line({promise34:1}),/川龍/);
 assert.doesNotMatch(line({}),/全家福|川龍/);
 for(const [outcome,match] of [['win',/德記贏/],['draw',/一毫秒/],['loss',/我哋贏/]])
  assert.match(P.echo({id:'ken',outcome}),match)
});

// Run the shipping engine on the actual roads, with a stock car and no
// hidden score adjustments. Pilot variations use the same steering inputs.
const {bout602,j6,z6,X2,places,drivers}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',tn=[')+
 ';const o5=[],Gi=[],zt=[],y7=[],r2=[],f9=[],r8=[],vA={},dc=["tung","lantau","taitam","repulse","taipo","paktam","luk"];'+
 part('function rm(A,e){const t=', ';var fc=()=>')+';'+part('const lane60=','function rivalButton58(')+
 part('function memory602(','const calls602=[')+
 'return {bout602,j6,z6,X2,places:venues602,drivers:_A}')({getItem:()=>null,setItem(){assert.fail('unrelated save')}},{sim14:false});
function drive(id,pick,level){
 const m=P.ticket(id,pick);
 const {race:r,road,opt}=bout602(m.venue,m.round,0,0,true);
 r.promise73=m;
 const pilot=j6(road,r.p,level,opt.rain);
 assert.equal(r.call602.end-r.call602.start,600);
 assert(P.hud(r));
 assert.equal(P.settle(r),null);
 for(let i=0;i<60*45&&!r.done;i++){
  r.step(1/60,z6(pilot,r.p,r.bot,X2(road,r.p.s),r.time))
 }
 assert(r.done);
 const result=P.settle(r);
 assert(result);
 assert.equal(P.settle(r),null);
 return result
}
test('all 26 choices are earnable in stock T24. Each keeps its own photo, record and two-branch coda',()=>{
 const levels={ting:[2,2],wen:[3,2],ken:[3,3],de:[2,2],zhuo:[3,1],luo:[2,3],
  qing:[2,2],sen:[1,2],qian:[3,2],qiao:[2,2],xi:[2,3],jia:[2,2],pei:[2,2]};
 let data={};
 const keeps=new Set();
 for(const id of P.ids){
  const mount=props=>P.markup({people,id,places,drivers,data,car:'T24',...props});
  assert.match(mount(),/pactPick0/);
  assert.match(mount(),/pactPick1/);
  assert.match(mount({pick:0}),/pactGo/);
  assert.doesNotMatch(mount({pick:1,frame:0}),/pactWatch|pactNext/);
  for(const pick of [0,1]){
   const branch=P.slot(id,pick),r=drive(id,pick,levels[id][pick]);
   assert(P.pass(branch,r),id+' '+pick+' '+JSON.stringify(r));
   assert(!P.pass(branch,{...r,hits:1}));
   data=P.merge(data,{[id]:{[pick]:r}});
   assert.deepEqual(P.normalise(JSON.parse(JSON.stringify(data))),data);
   assert.equal(P.earned(data,id),pick+1);
   assert.match(mount({pick}),/pactWatch/);
   assert(mount({pick,frame:0}).includes(branch[4]));
   assert.match(mount({pick,frame:0}),pick?/／　6/:/／　4/);
   if(pick)assert.match(mount({pick:0,frame:4}),/尾聲/);
   keeps.add(branch[4])
  }
 }
 assert.equal(keeps.size,26)
});

test('immutable bests, exact boundaries, safe round-trips and simultaneous choices',()=>{
 const r={won:true,hits:0,tail:8000,even:18000,ms:24000,cm:1500};
 const a={ting:[r,null]},b={ting:[null,r]};
 assert.deepEqual(P.merge(a,b),{ting:[r,r]});
 assert.deepEqual(P.merge(a,{ting:[{...r,tail:7000}]}),a);
 assert.deepEqual(P.merge(a,{ting:[{...r,tail:11000}]}).ting[0].tail,11000);
 assert.deepEqual(P.normalise({ting:[{...r,tail:7999},{...r,cm:1501}],unknown:[r,r]}),{});
 assert.deepEqual(P.normalise({ting:[{...r,hits:1},{...r,won:'true'}]}),{});
 assert.deepEqual(P.normalise({ting:[{...r,ms:NaN},{...r,even:30000}]}),{});
 const beat=P.slot('wen',0);
 for(const ms of [22999,23000,27000,27001])assert.equal(P.pass(beat,{...r,ms}),ms>=23000&&ms<=27000);
 assert(!P.ticket('constructor',1));assert(!P.ticket('ting',2))
});
