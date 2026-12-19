const test=require('node:test'),assert=require('node:assert/strict');
const read=name=>require('node:fs').readFileSync(require('node:path').join(__dirname,'..',name),'utf8');
const src=read('night.js');
function part(first,last){
 const i=src.indexOf(first),j=src.indexOf(last,i+1);
 assert(i>=0&&j>i,first);
 return src.slice(i,j)
}
const {fo,l3,X2,share611,apex611}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';return {fo,l3,X2,share611,apex611}'
)({getItem:()=>null,setItem(){assert.fail('save')}},{sim14:false});

test('Tai Mo Shan upper wet start: both drivers clear the first squeeze',()=>{
 const road=l3(5,false);
 const race=fo(road,{race608:'duel',ai:3,car:0,tune:0,assist:true,rival:1,rain:true});
 const {p,bot}=race;
 let contested=false;
 for(let i=0;i<900&&Math.min(p.s,bot.s)<85;i++){
  const u=X2(road,p.s).k*p.v*p.v/p.spec.grip-.55*p.x-.11*p.lateral;
  race.step(1/60,{steer:Math.abs(u)<.08?0:Math.sign(u),throttle:1,brake:0,hand:false});
  if(p.s>35&&Math.abs(p.s-bot.s)<4.6)contested=true
 }
 assert(contested&&Math.min(p.s,bot.s)>=85);
 assert.equal(p.hit,0);
 assert.equal(bot.hit,0)
});

for(const side of [-1,1])test('Share space without steering into the rail, side '+side,()=>{
 const points=Array.from({length:80},()=>({w:4,k:0,y:0}));
 const ai={duel:{race608:{read:.2},track:{points}}};
 const car={s:32,v:24,x:side*1.12,yaw:0,lateral:0,spec:{grip:10,brakes:10}};
 const other={s:34,x:-side*1.14,yaw:0,lateral:side*1.8};
 const steer=()=>side*share611(ai,car,other,points[16],0);
 assert(steer()>0);
 points[19].w=2.5;
 assert.equal(Math.abs(steer()),0);
 points[19].w=4;
 other.lateral*=-1;
 assert.equal(Math.abs(steer()),0);
 other.lateral*=-1;
 points[19].k=-.035*side;
 assert.equal(apex611(ai,car,other),0);
 points[19].k=.035*side;
 assert(apex611(ai,car,other)>0);
 assert.equal(apex611(ai,car,{...other,s:40}),0);
 assert.equal(apex611(ai,{...car,v:10},other),0);
 delete ai.duel.race608;
 assert.equal(apex611(ai,car,other),0);
 assert.equal(Math.abs(steer()),0);
 ai.duel.style={series58:{call602:true}};
 assert(apex611(ai,car,other)>0&&steer()>0)
});

test('A car that is already back alongside overrides a stale pass confirmation',()=>{
 const display=new Function('z1','s0','const gt=()=>false,o2=1,$0=-1,B0={passes:[]},M0=()=>"";'+part('function cm()','function U6(')+';cm();');
 const r={time:10,cleanPass:9.6,rival58:'阿婷',p:{s:105,x:0},bot:{s:98,x:1.9,finishTime:null}};
 const box={};
 const show=()=>{display(r,()=>box);return box.innerHTML};
 assert.equal(show(),'超車成功');
 r.bot.s=101;
 assert.equal(show(),'阿婷喺右邊');
 assert.equal(box.className,'near');
 r.bot.x=-2;
 assert.equal(show(),'阿婷喺左邊');
 delete r.rival58;
 assert.equal(show(),'左側有車')
});

const {radio,story}=new Function(read('scenes80.js')+'\n'+read('night80.js')+'\n'+read('race-radio.js')+
 ';return {radio:NightRadio606,story:Night80}')();
function duel(name,options={}){
 const r={p:{v:23,s:100,x:-1.4,brake:0,steer:0},bot:{v:24,s:101,x:1.4},rival58:name};
 const audio=radio.controller({mode:'duel',end:1000,...options},r);
 return {r,audio,at(t,gap,note){r.bot.s=r.p.s-gap;return audio.tick(t,note)}}
}
test('Ten distinct side-by-side calls, only once per duel and only after sustained overlap',()=>{
 const lines=new Set();
 for(const id of story.opponents){
  const name=story.roster[id];
  const {r,at,audio}=duel(name);
  at(2.6,12);
  at(8.2,1);
  assert.equal(at(9.3,1),null);
  r.p.brake=.8;
  assert.equal(at(9.6,1),null);
  r.p.brake=0;
  const line=at(9.8,1);
  assert.equal(line.id,id);
  assert.equal(line.id,audio.who.id);
  assert.equal(line.tag,'並排');
  lines.add(line.text);
  assert.equal(at(10,7),null);
  at(12,1);at(15,1);
  assert.equal(audio.log.filter(l=>l.tag==='並排').length,1)
 }
 assert.equal(lines.size,10)
});
test('Counter-pass banter varies even after a long chase and does not fire on contact',()=>{
 for(const id of story.opponents){
  const name=story.roster[id];
  const {r,at}=duel(name);
  at(.5,10);at(2.6,10);at(6,-10);
  const first=at(6.4,-10);
  at(30,10);
  assert.equal(at(30.4,10).tag,'超車');
  at(45,-10);
  const again=at(45.4,-10);
  assert.equal(first.id,id);assert.equal(again.id,id);
  assert.equal(first.tag,'反超');
  assert.equal(again.tag,'反超');
  assert.notEqual(again.text,first.text);
  r.p.impact=.1;
  at(52,10);r.p.impact=0;
  assert.equal(at(52.4,10),null)
 }
});
test('CH00 team directions keep priority over competitive chatter',()=>{
 const {at,audio}=duel('阿婷',{mode:'story',chapter80:0});
 at(2.6,1);at(8.2,1);
 assert.equal(at(9,1,'跟實我呀！').tag,'帶風');
 assert(!audio.log.some(l=>l.tag==='並排'))
});
