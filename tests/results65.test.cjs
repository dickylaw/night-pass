const test=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
const part=(a,b)=>{
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i,a);return src.slice(i,j)
};
function setup(c0='duel',race={},extra={}){
 const calls=[];
 const api=new Function('c0','z1','O1','calls',
  'const Wa=104,oo=[30,65],y0=0,B0={},e0="finish",kA=null,n2=false,gA=null,$0=-1,q0="";'+
  'const c9=()=>c0==="duel"||c0==="clock",a3=()=>[0,200,400],h9=i=>({name:"段名"+i}),'+
  ' mc=()=>calls.push("leave"),G5=i=>calls.push(i),wo=()=>[88,98,110],_B=["金","銀","銅"],'+
  ' i0=(act,label)=>act+label,M0=()=>"",eA=i=>String(i).padStart(2,"0"),VB=n=>String(n);'+
  part('function watchLine65(', 'function hm()')+part('function PU()', 'function NU()')+
  ';return {watchLine65,focusLine65,splitLine65,openLine65,PU,hint:prior=>briefLine65(c0,z1,prior)}'
 )(c0,race,extra,calls);
 return {...api,calls}
}
test('Count each new incident once, use the next sector at a boundary, and reset on a new run',()=>{
 const race={p:{s:0,hit:0},time:102,won:false,otherTime:()=>101};
 const api=setup('duel',race);api.PU();
 for(const [s,hit] of [[199,1],[200,2],[201,2],[399,3],[499,4]]){
  Object.assign(race.p,{s,hit});
  assert(!race.sectorTick64(),'hit counter must not stop the race clock')
 }
 assert.deepEqual(race.line65,[1,2,1]);
 const before=JSON.stringify(race);
 assert.match(api.hint(),/落後 1.000 秒.*02 段名1.*碰撞 2 次.*focus65/);
 assert.equal(JSON.stringify(race),before);
 api.openLine65();assert.deepEqual(api.calls,['leave',1]);
 api.PU();assert.deepEqual(race.line65,[0,0,0]);
 assert.equal(api.focusLine65(race),-1)
});
test('Compare the duration of each third, including the final one, against the previous personal best',()=>{
 const {splitLine65:compare}=setup();
 assert.match(compare([30,67],106,[32,66],104),/中段.*慢 3.000 秒/);
 assert.match(compare([30,62],104,[32,66],104),/尾段.*慢 4.000 秒/);
 assert.match(compare([29,62],99,[32,66],104),/前段.*快 3.000 秒/);
 for(const old of [undefined,[],[0,0],[30,29],[NaN,55],[30,105]])assert.equal(compare([29,62],99,old,104),"");
 assert.equal(compare([32,66],104,[32,66],104),"")
});
test('Clock shows only the next medal target and preserves the split comparison on clean runs',()=>{
 const race={p:{s:700,hit:0},time:114};
 const api=setup('clock',race);
 for(const [time,expected] of [[114,'距銅牌 4.000 秒'],[110,'距銀牌 12.000 秒'],[98,'距金牌 10.000 秒'],[88,'比原紀錄']]){
  race.time=time;
  assert.ok(api.hint([32,66]).includes(expected));
  assert.doesNotMatch(api.hint([32,66]),/focus65/)
 }
 const wet=setup('clock',race,{dynamic58:true});
 wet.PU();assert.equal(race.sectorTick64,undefined);
 assert.doesNotMatch(wet.hint(),/牌|focus65/)
});
test('No practice shortcut for story, team, invited races, a guest or an expired connection',()=>{
 const race={p:{s:700,hit:1},time:100,line65:[1,0,0]};
 const story=setup('story',race);
 assert.match(story.hint(),/回程不計時/);
 story.openLine65();assert.deepEqual(story.calls,[]);
 for(const _g20 of [{launched:true},{friend:{}},{live:{lost:true}}]){
  const guest=setup('clock',{...race,_g20});
  assert.equal(guest.hint(),"");
  guest.openLine65();assert.deepEqual(guest.calls,[])
 }
 assert.equal(setup('story',{...race,team30:{}}).hint(),"");
 for(const m of ['career','test','league'])assert.equal(setup(m,race).hint(),"")
});

test('Margins agree with the displayed clock and do not pronounce a close win a tie',()=>{
 const race={p:{hit:0},time:104.6601,won:false,otherTime:()=>98.7499};
 const duel=setup('duel',race);
 assert.match(duel.hint(),/落後 5.911 秒/);
 race.time=98.7491;race.won=true;
 assert.match(duel.hint(),/領先 不足 0.001 秒/);
 race.time=98.7499;
 assert.match(duel.hint(),/同時衝線/);
 race.time=98.5887;
 assert.match(setup('clock',race).hint(),/距銀牌 0.588 秒/)
});
