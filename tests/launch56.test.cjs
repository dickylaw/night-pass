// CH.07 T24, Fei Ngo Shan. Feed analogue pedal values after hit testing
// so this also guards partial-throttle launches if the pedal art moves.
const test=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(from,to){
 const i=src.indexOf(from),j=src.indexOf(to,i+1);
 assert(i>=0&&j>i,from);
 return src.slice(i,j)
}
const game=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';const '+part('ot=new Map,D4=new Set',',Li=null,pe=null')+';'+
 part('function mixPedals44()','function Sc(')+part('function U9(','function gm(')+
 ';return {fo,l3,X2,ot,pedalTouches44,mixPedals44,resetTouches44,U9}')(
 {getItem(){return null},setItem(){assert.fail('unexpected save')}},{auto:false,sim14:false});
const road=game.l3(2,true);
function launch(gas,{team39=true,tow46=true,hz=60}={}){
 const race=game.fo(road,{car:0,tune:0,assist:true,ai:3,rival:1,driver30:'阿婷',team39,tow46});
 const {p,bot}=race;
 game.resetTouches44();
 let streak=0,longest=0,led=false;
 for(let frame=0;frame<10*hz;frame++){
  if(frame===.3*hz){
   game.pedalTouches44.set(1,gas);
   game.mixPedals44()
  }
  // Same digital steering for all runs. Keep the left lane, independent of Ting.
  const turn=game.X2(road,p.s).k*p.v*p.v/p.spec.grip+.65*(-1-p.x)-.12*p.lateral;
  if(Math.abs(turn)>.09)game.ot.set(2,turn>0?'right':'left');
  else game.ot.delete(2);
  race.step(1/hz,game.U9(false));
  if(bot.tactic==='lead46')led=true;
  streak=p.tow22>.25?streak+1:0;
  longest=Math.max(longest,streak);
 }
 assert.equal(p.hit+bot.hit,0);
 return {gap:bot.s-p.s,tow:longest/hz,led,pair:race.duo46}
}
test('CH.07 partial launch gives a sustained physical tow on the first straight',()=>{
 for(const gas of [.752,.8])for(const hz of [30,60]){
  const r=launch(gas,{hz});
  assert(r.gap>=9&&r.gap<=15,`${gas} at ${hz} Hz, gap ${r.gap} m`);
  assert(r.led&&r.tow>=2&&r.pair.xiang>=2);
 }
});
test('CH.07 permits a faster start and never holds the teammate for a parked player',()=>{
 const fast=launch(1),parked=launch(0);
 assert(fast.gap<0);
 assert(parked.gap>100&&parked.gap===launch(0,{tow46:false}).gap);
 assert(!parked.led&&parked.tow===0&&parked.pair.xiang===0&&parked.pair.ting===0)
});
test('No formation pacing in solo rivalry or with pair tactics off',()=>{
 for(const options of [{team39:false},{tow46:false}]){
  const r=launch(.752,options);
  assert(!r.pair&&!r.led&&r.tow===0&&r.gap>27);
 }
});

test('Launch HUD distinguishes formation distance, physical draft and a nearby car',()=>{
 const hint=new Function('z1','s0','const o2=1,$0=-1,gt=()=>true,B0={passes:[]},M0=()=>"";'+
  part('function cm()', 'function U6(')+';cm();');
 const r={p:{s:50,x:0,tow22:0},bot:{s:62,x:0,tow22:0},time:7,cleanPass:-99,duo46:{}};
 const el={},paint=()=>{hint(r,()=>el);return el.innerHTML};
 assert.match(paint(),/12 m.*對正車尾/);
 r.p.tow22=.8;
 assert.match(paint(),/擋風/);
 r.time=10;
 assert.match(paint(),/阿婷帶風.*12 m/);
 r.bot.s=51;r.bot.x=-1;
 assert.match(paint(),/喺左邊/);
 r.bot.s=62;r.time=16;r.p.tow22=0;
 assert.equal(paint(),'');
});
