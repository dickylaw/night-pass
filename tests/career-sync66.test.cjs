// Exercise the live finish handoff. The settlement tests cover the pay amounts.
const assert=require('node:assert/strict'),test=require('node:test');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
function section(start,end){
 const a=src.indexOf(start),b=src.indexOf(end,a+1);
 assert(a>=0&&b>a,start);
 return src.slice(a,b)
}
const make=new Function([
 'const '+section('_A=[{name:','],tn=')+'];',
 'const p0=[["T24",0,0,1],["T25",0,0,2]],r2=Array(13),W1={assist:true,plays:0,wins:0};',
 'let disk,paid=0,saved=0,alerted=0,Be=0,z1,O1,B0,e0,c0="career";',
 'const localStorage={getItem:k=>k==="np.works.17"?disk:null};',
 'const N2=()=>({look:{},tune:0}),U3=x=>x,z3=x=>x;',
 'function TB(race){paid++;race.npClubReceipt={}}',
 'function K2(){saved++} function Et(){alerted++} function Ue(){} function _i(){} function ie(){} function zp(){}',
 section('const D5=[[','function SB('),
 section('function m5()','function storyCard47('),
 section('function e9(A)','function xB('),
 section('const nt=[[0,','function bp('),
 section('function careerOpen66(','var me=20;'),
 `function team(stages=0,cups=0,tour=0,rep=55*stages){
   const owner={ver:1,crew:0,cars:[0],garage:{car:0},cash:8000,starts:stages,rep,race:{}};
   for(const [title] of rt().slice(0,stages))owner.race[title]={pb:101,clear:true};
   if(cups){
    YB(owner);
    for(const row of owner.c26.challenges.slice(0,cups))row[1]=1
   }
   if(tour)owner.series43=tour43.slice(0,tour).map(()=>({pb:101,clear:true}));
   return owner
  }
  function run(kind,j,other,initial=team(14,5,6,1200)){
   disk=JSON.stringify(initial);m5();YB(OA);
   O1=kind?yB(kind,j):e9(j);
   B0={length:2000};
   z1={won:true,time:99,p:{hit:0},carLog603:{crew:OA.crew}};
   if(other)disk=JSON.stringify(other);
   Xp();
   if(z1)Xp(); // A repeated finish event must not issue another payment.
   return [paid,saved,W1.plays,W1.wins,alerted,OA.cash,t8]
  }
  return {run,team,firstRival:t9(rt()[0][5])}`
].join('\n'));
const {team,firstRival}=make();
function expect(allowed,...args){
 const [paid,saved,plays,wins,alerts,cash,stage]=make().run(...args);
 const goal=Number(allowed);
 assert.deepEqual([paid,saved,plays,wins,alerts],[goal,goal,goal,goal,1-goal]);
 return {cash,stage}
}
test('a restored season blocks a locked round even with the same team and car',()=>{
 const reset=expect(false,null,13,team());
 assert.equal(reset.stage,0);
 expect(false,null,1,team());
 expect(true,null,0,team());
 expect(true,null,1,team(1));
 expect(true,null,0,team(5));
 expect(true,null,13,team(13));
 expect(true,null,13);
 expect(true,null,0,undefined,team(1));
});
test('cup payouts still require the reputation, season and earlier trophies',()=>{
 expect(false,'cup',0,team(1));
 expect(true,'cup',0,team(2));
 expect(false,'cup',4,team(13,4,0,900));
 expect(false,'cup',5,team(14,4,0,1000));
 expect(true,'cup',5,team(14,5,0,1000));
 expect(true,'cup',5);
});
test('tour and rematch gates work on older saves and ordinary retries',()=>{
 expect(false,'tour43',5,team(14,0,4));
 expect(true,'tour43',5,team(0,0,5));
 expect(true,'tour43',0,team());
 expect(true,'tour43',0);
 expect(false,'grudge',firstRival,team());
 expect(true,'grudge',firstRival,team(1));
 const prior=team(0,1);
 prior.c26.rivals[firstRival]=[0,1,0];
 expect(true,'grudge',firstRival,prior);
 expect(true,'grudge',firstRival);
});
test('legitimate concurrent changes are kept and previous crew and car checks still apply',()=>{
 expect(false,null,0,{...team(),crew:1});
 expect(false,null,0,team(),{...team(1),cars:[0,1],garage:{car:1}});
 const fresh=expect(true,null,0,{...team(1),cash:24680});
 assert.equal(fresh.cash,24680);
});
