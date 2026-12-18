const test=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(from,to){
 const a=src.indexOf(from),b=src.indexOf(to,a+1);
 assert(a>=0&&b>a,from);
 return src.slice(a,b)
}
// Execute the shipping calendar, time limits, contract and receipt calculations.
// Each race is rebuilt from a reloaded team save.
const setup=new Function('crew',[
 'const '+part('_A=[{name:','],tn=')+'];',
 part('const D5=[[',';let u5=0')+';',
 part('var b9=[[','const K9='),
 'b9.push(...'+part('b9[s]=[[','][a],vA[').slice('b9[s]='.length)+']);',
 part('function e6()','function storyCard47('),
 part('function e9(A)','function xB('),
 part('let choice66=','function Ue('),
 part('function he(A)','function rt('),
 part('const nt=[[0,','function bp('),
 part('function TB(','function zp('),
 `const W1={assist:true},N2=()=>({look:{},tune:0}),U3=x=>x,p0=[["T24",null,null,1],["R32"]];
 let OA={garage:{car:0},cash:8000,crew,rep:0,race:{},starts:0,cars:[0]},c0='career',t8=0;
 const F5=()=>{},rt=()=>mp,WA=x=>String(x),t6=()=>16700;
 function run(i,id,won=true,hit=0,time=90){
  const e=e9(i);e.target66=id;
  const race={p:{hit},time,won},track={length:2000};
  const cash=OA.cash;
  TB(race,e,track);
  const after=JSON.stringify(OA);
  TB(race,e,track);
  if(after!==JSON.stringify(OA))throw Error('double payment');
  const receipt=race.npClubReceipt;
  if(OA.cash!==cash+receipt.pay)throw Error('wrong balance');
  if(receipt.pay!==receipt.fee+receipt.prize+receipt.bonus+receipt.jobs+(won?2100:0)+receipt.season66.cash-receipt.bill)throw Error('receipt does not reconcile');
  OA=JSON.parse(after);
  return receipt
 }
 return {get save(){return OA},e9,run,rt,e6,wo,marks66,offers66,settle66,
  choose:i=>chosen66(e9(i),OA),count:()=>tally66(OA),recommend:()=>recommend66(OA),
  wish:cash=>wishText66(OA,cash),set:(i,id)=>choice66={title:e9(i).title,id},
  hud:(i,id,hit,time,finishTime=null)=>{const el={};s0=()=>el;updateHud66({p:{hit},time,bot:{finishTime}},{...e9(i),target66:id});return el.className}};
 var s0;`
].join('\n'));
test('28 different assignments across real rounds, four milestones and no repeat credits',()=>{
 const m=setup(2),extras=[];let sum=0;
 assert.equal(m.rt().length,14);
 for(let i=0;i<14;i++){
  for(let id=1;id<=2;id++){
   const r=m.run(i,id);
   assert.equal(r.prize,id===1?4000:0);
   assert.equal(r.season66.count,2*i+id);
   assert.equal(r.season66.mask,id===1?1:3);
   sum+=r.season66.cash;
   if(r.season66.extra)extras.push([m.count(),r.season66.extra]);
   m.save.crew=(i+id)%3;
   const again=m.run(i,id);
   assert.equal(again.season66.cash,0);
   assert.equal(again.prize,0);
   assert.equal(m.choose(i),id===1?2:0)
  }
 }
 assert.deepEqual(extras,[[7,2000],[14,3000],[21,4000],[28,6000]]);
 assert.equal(sum,43000);
 assert.equal(m.count(),28);
 assert.equal(m.run(13,0).season66.cash,0)
});
test('A clean loss cannot clear a duel. Only the selected assignment pays and the old PB survives',()=>{
 const m=setup(0);
 assert.equal(m.choose(0),2);
 m.set(0,1);assert.equal(m.choose(0),1);
 const r=m.run(0,1,false);
 assert.equal(r.prize,4000);assert.equal(r.season66.cash,0);assert.equal(r.bonus,1200);
 const failed=m.run(1,2,false,0,124);
 assert.equal(failed.prize,0);assert.equal(failed.season66.cash,0);assert.equal(m.e6(),1);
 const clear=m.run(1,1,true,1,145.01);
 assert.equal(clear.prize,4000);assert.equal(clear.season66.cash,0);
 assert.equal(m.run(1,1,true,1,145).season66.cash,1000);
 assert.equal(m.run(1,2,true,1,129).season66.cash,0);
 assert.equal(m.save.race[m.e9(1).title].pb,124);
 assert.equal(m.e6(),2)
});
test('Pre-R66 clears keep the first-clear flag, replays are eligible for new marks only',()=>{
 const m=setup(1);
 for(const [i,[name]] of m.rt().entries())m.save.race[name]={pb:95,clear:true};
 assert.equal(m.count(),0);assert.equal(m.recommend(),2);
 assert.equal(m.run(2,2).prize,0);
 assert.equal(m.run(2,1).prize,0);
 assert.equal(m.recommend(),5);assert.equal(m.count(),2);
 for(const n of [-1,4,'2',1.5,true,{},Infinity])assert.equal(m.marks66({clear:true,marks66:n}),0);
 assert.equal(m.marks66({clear:false,marks66:3}),0);
 const clean=setup(1);
 assert.equal(clean.recommend(),0);
 clean.run(0,1);assert.equal(clean.recommend(),1);
 clean.run(1,1);assert.equal(clean.recommend(),2);
 assert.equal(clean.run(2,1,true,3).season66.cash,0);
 assert.equal(clean.run(2,1,true,2).season66.cash,1000)
});
test('Cash projection follows the team budget without reserving or spending it',()=>{
 const m=setup(1);m.save.wish66=1;
 assert.match(m.wish(),/8,700 CR/);assert.match(m.wish(6000),/10,700 CR/);
 assert.match(m.wish(16700),/已夠購車/);assert.equal(m.save.cash,8000);
 m.save.cars.push(1);assert.equal(m.wish(),'')
});
test('HUD only crosses out irreversible failures, respecting each deadline and collision cap',()=>{
 const m=setup(0);
 assert.equal(m.hud(0,2,1,70),'missed');
 assert.equal(m.hud(1,0,1,130,129).trim(),'late');
 assert.equal(m.hud(1,2,0,130,129),'late missed');
 assert.equal(m.hud(0,1,0,130,129),'missed');
 assert.equal(m.hud(1,1,4,145),'');
 assert.equal(m.hud(1,1,0,145.01),'missed');
 assert.equal(m.hud(2,1,2,300),'');
 assert.equal(m.hud(2,1,3,120),'late missed');
 assert.equal(m.hud(4,2,0,m.wo(m.e9(4))[1]+1),'late missed')
});
test('Entering the car log from a stale garage or calendar cannot rebase an old draft or change the displayed round',()=>{
 const check=new Function('e0','t3','stale',
  'let sheet603={};const Wi=()=>stale,OA={},safe47={has:()=>false},SB=()=>"refresh";'+
  part('function open603(team,id)',' const fleet=team?OA.garage:W1;')+
  'return "show"}return open603(true,0)');
 assert.equal(check('club','club',true),'refresh');
 assert.equal(check('garage','club',true),'refresh');
 assert.equal(check('garage','club',false),'show')
});
