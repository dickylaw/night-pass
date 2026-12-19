// node tests/career.test.cjs — execute the release's settlement code in isolation.
const assert=require('node:assert/strict'),vm=require('node:vm');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
function section(from,to){
 const i=src.indexOf(from),j=src.indexOf(to,i);
 assert(i>=0&&j>i,'Missing code: '+from);
 return src.slice(i,j);
}
const storage=new Map();
const env={
 localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
 z0:{bank:[[{tune:5},{tune:5}]]},b6:()=>'',ei:x=>x,
 OA:{cash:8000,rep:0,crew:0,garage:{car:0},race:{old:{pb:101,clear:true}}},
 W1:{assist:true},t8:0,N2:()=>({look:{},tune:0}),U3:x=>x,
 p0:[['T24',null,null,1]],F5:()=>{},rt:()=>[['old']],c0:'career',e6:()=>1
};
const api=vm.runInNewContext([
 'const '+section('_A=[{name:','],tn=')+'];',
 section('const nt=[[0,','function YB('),
 section('function YB(','function bp('),
 section('function TB(','function zp('),
 section('function loadTrials43()','function MB('),
 'const z7=loadTrials43();',
 '({tour43,progress43,pass43,settle43,yB,TB,loadTrials43,trial43,fB})'
].join('\n'),env);
assert.equal(api.tour43.length,6);
assert.equal(api.progress43(env.OA).some(r=>r.clear),false);
assert.equal(api.settle43(env.OA,5,101,true,true).cash,0);
assert.equal(api.settle43(env.OA,0,NaN,true,true).cash,0);
assert.equal(api.pass43('穩定',false,2),true);
assert.equal(api.pass43('穩定',true,3),false);
assert.equal(api.pass43('乾淨',false,0),true);
assert.equal(api.pass43('守線',true,3),false);
assert.equal(api.pass43('守線',false,0),false);
assert.equal(api.pass43('對決',false,0),false);
function resolve(j,won,hits,time){
 const race={p:{hit:hits},won,time},track={length:2000};
 const cfg=api.yB('tour43',j),row=api.tour43[j];
 assert.equal(cfg.name,row[9]); assert.equal(cfg.route,row[1]);assert.equal(cfg.goal,row[10]);
 const cash=env.OA.cash,rep=env.OA.rep;
 api.TB(race,cfg,track);
 const receipt=race.npClubReceipt;
 assert.equal(cash+receipt.pay,env.OA.cash);
 assert.equal(rep+receipt.rep,env.OA.rep);
 const snapshot=JSON.stringify(env.OA);
 api.TB(race,cfg,track);
 assert.equal(JSON.stringify(env.OA),snapshot,'duplicate settlement');
 env.OA=JSON.parse(snapshot);
 return receipt;
}
assert.equal(resolve(0,false,1,117).prize,1500);
assert.equal(resolve(0,false,0,101).prize,0);
assert.equal(resolve(1,false,0,99).prize,0);
assert.equal(env.OA.series43[1].clear,false);
for(let j=1;j<6;j++){
 const first=resolve(j,true,0,110+j);
 assert.equal(first.prize,1500+api.tour43[j][8]);
 assert.equal(resolve(j,true,0,134).prize,0);
}
assert.equal(resolve(0,true,0,103).prize,1500+8000);
assert.equal(resolve(0,true,0,110).prize,0);
assert.equal(resolve(0,false,3,104).ok,false);
assert.equal(env.OA.series43[0].pb,101);
assert(env.OA.series43.every(r=>r.gold&&r.clear));
assert.deepEqual(env.OA.race,{old:{pb:101,clear:true}});
const trial={route:1,day:true,reverse:false,rain:true,assist:true,car:0};
const key=api.fB(trial,0);
assert.notEqual(key,api.fB(trial,1));
assert.notEqual(key,api.fB({...trial,midday:true},0));
assert.notEqual(key,api.fB({...trial,reverse:true},0));
api.trial43(key,87);api.trial43(key,90);
assert.equal(api.loadTrials43().get(key),87);
api.trial43(key,82);assert.equal(api.loadTrials43().get(key),82);
storage.set('np.trials.80','not JSON');
assert.equal(api.loadTrials43().size,0);
for(let n=0;n<260;n++)api.trial43('leg'+n,120+n);
assert.equal(api.loadTrials43().size,240);
env.localStorage.setItem=()=>{throw Error('storage full')};
assert.doesNotThrow(()=>api.trial43('last',122));
console.log('PASS: 6-leg series, goals, single awards/medals, reload, prior records and local A/B times');
