// Exercise the same event builder, unlock checks and settlement as the game.
const assert=require('node:assert/strict'),test=require('node:test');
const source=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(start,end){
 const a=source.indexOf(start),b=source.indexOf(end,a+1);
 assert(a>=0&&b>a,start);
 return source.slice(a,b)
}
const create=new Function('crew',[
 'const '+part('_A=[{name:','],tn=')+'];',
 part('const D5=[[',';let u5=0')+';',
 part('const nt=[[0,','function bp('),
 part('function careerOpen66(','function Xp('),
 part('function TB(','function zp('),
 part('function updateHud66(','function pause66('),
 `const rt=()=>mp,p0=[["T24",0,0,1]],W1={assist:true},N2=()=>({look:{},tune:{tyres:2}}),U3=x=>x;
 let OA={cash:8000,crew,cars:[0],garage:{car:0},race:{},starts:0,rep:0},c0='career',t8=0,saved=0;
 const F5=()=>saved++,node={},s0=()=>node;
 function regular(n){
  OA.race={};
  for(const [title] of mp.slice(0,n))OA.race[title]={clear:true,pb:100,marks66:1}
 }
 function run(j,won=true,hit=0,time=125){
  const event=duel72(j);
  if(!careerOpen66(event))return false;
  const race={time,won,p:{hit,w14:{damage:[.5,.5]}}},track={length:2500},before=saved;
  const old=OA.cash;
  TB(race,event,track);
  const raw=JSON.stringify(OA);
  TB(race,event,track);
  if(raw!==JSON.stringify(OA)||saved!==before+1)throw Error("duplicate result");
  OA=JSON.parse(raw);
  const r=race.npClubReceipt;
  if(OA.cash!==old+r.pay||r.pay!==r.fee+r.prize+r.bonus+r.jobs+(won?2100:0)-r.bill)
   throw Error('receipt does not reconcile');
  return r
 }
 YB(OA);
 return {regular,run,event:duel72,open:careerOpen66,valid:validCrown72,read:()=>progress72(OA),get team(){return OA},
   hud(hit,lost){updateHud66({p:{hit},bot:{finishTime:lost?101:null}},duel72(0));return node.className},
   rank:()=>levels72[progress72(OA).level][0]}`
].join('\n'));

test('Existing season results unlock four independent districts without resetting the season',()=>{
 const g=create(0);
 assert.equal(g.rank(),'車隊新秀');
 assert.equal(g.read().next,0);
 for(const [j,n] of [2,5,8,12].entries()){
  g.regular(n-1);
  assert.equal(g.run(j),false);
  g.regular(n);
  assert(g.open(g.event(j)))
 }
 assert.equal(g.rank(),'分區挑戰者');
 const regular=JSON.stringify(g.team.race);
 assert.equal(g.run(3).crown72.heading,'新界北冠軍');
 assert.equal(g.read().next,0);
 assert.equal(g.rank(),'分區冠軍');
 assert.equal(JSON.stringify(g.team.race),regular);
 assert.equal(g.run(4),false);
 assert.equal(g.team.c26.rivals[7][0],1);
 assert(g.valid(g.team))
});
test('Four titles and the full calendar gate the final. Restore and stale event checks reapply on every defence',()=>{
 const g=create(2);g.regular(14);
 const final=g.event(4),defence=g.event(5);
 assert(!g.open(final));
 for(let j=0;j<4;j++)g.run(j);
 assert(g.open(final));
 assert(!g.open({...final,title:'wrong'}));
 assert(!g.open({...final,rival:29}));
 assert(!g.open({...final,ix26:99}));
 g.regular(13);
 assert(!g.open(final));
 g.regular(14);
 assert(!g.open(defence));
 const earlier=structuredClone(g.team.crown72);
 g.run(4);
 assert.equal(g.rank(),'港山車王');
 assert(g.open(defence));
 assert(!g.open(g.event(6)));
 g.team.crown72=earlier;
 assert(!g.open(defence));
 assert.deepEqual(g.event(4).tune,{tyres:2});
 assert.equal(final.driver30,final.name)
});
test('A loss, clean win, replay, three defences and a later clean sweep pay each prize once',()=>{
 const g=create(1);g.regular(14);
 const loss=g.run(0,false,0,134);
 assert(!loss.ok);assert.equal(loss.prize,0);
 assert.equal(g.read().rows[0].losses,1);
 const awards=[4000,5500,7000,8500,16000,8000,10000,15000];
 for(let j=0;j<8;j++){
  assert.equal(g.read().next,j);
  const r=g.run(j,true,j===2?1:0);
  assert.equal(r.prize,awards[j]+(j===2?0:2000));
  assert.equal(r.bonus,g.event(j).rain?1600:0);
  assert.equal(r.bill,470);
  assert.equal(r.season66,null);
  assert(g.valid(g.team))
 }
 assert.equal(g.team.c26.goals[1],4);
 assert.equal(g.rank(),'四冠車王');
 assert.equal(g.read().next,2);
 assert.equal(g.run(2,true,0,101).prize,10000);
 assert.equal(g.rank(),'全金車王');
 assert.equal(g.run(2,true,0,105).prize,0);
 assert.equal(g.read().rows[2].pb,101);
 assert.equal(g.run(7,false,2).prize,0);
 assert.equal(g.rank(),'全金車王');
 assert.equal(g.team.starts,12)
});
test('Reject invalid title imports and lost prerequisites. A damaged local record is safe to display',()=>{
 const g=create(2);g.regular(14);
 for(let j=0;j<5;j++)g.run(j);
 assert(g.valid(g.team));
 for(const edit of [
  r=>r[0].wins=-1,r=>r[1].pb=NaN,r=>r[0].clean=1,r=>r[3].losses=.5,
  r=>r.pop(),r=>r[2]=null,r=>r[2]={wins:0,losses:0,pb:0,clean:false},r=>r[7].clean=true
 ]){
  const copy=structuredClone(g.team);edit(copy.crown72.rounds);
  assert(!g.valid(copy))
 }
 g.regular(10);
 assert(!g.valid(g.team));
 assert.equal(g.read().areas,0);
 assert.equal(g.read().next,0)
});
test('A collision loses gold, still allows the title and the existing crew contract',()=>{
 const g=create(2);g.regular(14);
 assert(!g.hud(0,false).includes('missed'));
 assert.equal(g.hud(1,false),'missed');
 assert.equal(g.hud(0,true),'late missed');
 const r=g.run(0,true,1);
 assert(r.ok);assert(!r.crown72.gold);assert.equal(r.bonus,1000);
 assert.equal(g.team.c26.goals[2],1)
});
