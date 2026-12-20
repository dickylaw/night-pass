const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const src=read('night.js');
const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)+a.length));
const closet=new Function(read('wardrobe.js')+';return NightWardrobe607')();
const P=new Function('NightWardrobe607',read('bonds.js')+';return NightPromise73')(closet);
const {B,N}=new Function(read('night80.js')+'\n'+read('bonds-data.js')+
 '\nreturn {B:NightBonds,N:Night80}')();
function cast(done,choices={}){
 N.connect({read:()=>({done,choices,results:require('./bond-fixture81.cjs').clean87(done)})});
 return B.list()
}
const people=cast(21);

test('all 13 relationships can make promises, at III after their invitation chapter, and real choices shape invitations',()=>{
 assert.equal(P.ids.length,13);
 assert(people.every(p=>p.level===3&&p.points===(['sho','dad'].includes(p.id)?63:60)));
 assert.deepEqual(people.filter(P.ready).map(p=>p.id).sort(),[...P.ids].sort());
 assert(!cast(1).some(P.ready));
 assert(!P.ready({id:'ting',met:true,level:3}));
 assert(!P.ready({id:'sho',met:true,level:4}));
 for(const target of ['ting','man','snow','viv']){
  for(const p of cast(21,{20:target}).filter(p=>['ting','man','snow','viv'].includes(p.id)))
   assert.equal(P.echo(p).includes('出發嗰晚'),p.id===target);
 }
 assert.match(P.echo(people.find(p=>p.id==='dad')),/舊錄音/);
 assert.match(P.echo(people.find(p=>p.id==='lei')),/重播對決/);
 for(let done=-1;done<=21;done++){
  const list=cast(done);
  for(const p of list.filter(P.ready)){
   const partner=N.opponents[P.book[p.id][0]];
   assert.ok(list.some(v=>v.id===partner&&v.met),p.id+' should know '+partner+' at '+done);
   if(!['tak','lam','dad'].includes(p.id))assert.equal(partner,p.id);
  }
 }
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
 const levels={ting:[2,3],man:[3,2],ken:[3,3],tak:[2,2],fire:[2,3],lam:[2,2],
  viv:[2,2],lei:[4,4],fish:[3,2],dad:[2,2],jason:[3,3],snow:[1,2],bin:[2,2]};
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
 const beat=P.slot('viv',0);
 for(const ms of [26999,27000,31000,31001])assert.equal(P.pass(beat,{...r,ms}),ms>=27000&&ms<=31000);
 assert(!P.ticket('constructor',1));assert(!P.ticket('ting',2))
});

test('all twelve story outings are achievable with the actual rival and a stock T24',()=>{
 const side=new Function('Night80',read('side-stories.js')+';return NightSide604')(N);
 const pace={follow:2,lead:4,catch:4,clean:1,photo:2};
 for(const arc of side.arcs)for(const [pick,choice] of arc.choices.entries()){
  const {goal}=choice;
  const {race:r,road,opt}=bout602(arc.venue,side.goals[goal][0],0,0,true);
  assert.equal(N.roster[arc.id],drivers[arc.venue].name);
  const pilot=j6(road,r.p,pace[goal],opt.rain);
  const ticket={id:arc.id,pick,phase:'grid',frame:0,best:[null,null],last:null};
  r.side604={goal,follow:0,at:0,ticket};
  for(let frame=0;frame<60*45&&!r.done;frame++){
   r.step(1/60,z6(pilot,r.p,r.bot,X2(road,r.p.s),r.time));
   side.observe(r)
  }
  assert.ok(r.done);
  assert.equal(r.p.s,r.call602.end);
  const state=side.settle(r);
  assert.ok(side.pass(goal,state.last),arc.id+' '+goal+' '+JSON.stringify(state.last));
  assert.equal(side.settle(r),null)
 }
});
