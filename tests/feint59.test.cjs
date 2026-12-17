const assert=require('node:assert/strict'),{test}=require('node:test');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const src=source('night.js');
function part(from,to){
 const i=src.indexOf(from),j=src.indexOf(to,i+1);
 assert.ok(i>=0&&j>i,from);
 return src.slice(i,j)
}
const {fo,j6,z6,X2,l3,Hh,fight58,observe58,moment59}=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';return {fo,j6,z6,X2,l3,Hh,fight58,observe58,moment59};')(
 {getItem:()=>null,setItem:()=>assert.fail('practice save')},{sim14:false});
const road=l3(0,false);
function run(name,hz,side){
 const {race:r}=fight58(road,name,false,{practice:true},true,true);
 const p=r.p,driver=j6(road,p,3,false);
 assert.equal(r.bot.s-p.s,31);
 for(let i=0;i<hz*45&&!r.done;i++){
  const c=X2(road,p.s),t=r.time;
  const lane=t<.1?0:(t<.94?side:-side)*1.33;
  const error=c.k*p.v*p.v/p.spec.grip+.65*(lane-p.x)-.12*p.lateral;
  const input=p.s<4000?{steer:Math.abs(error)>.09?Math.sign(error):0,throttle:1,brake:0,hand:false}:z6(driver,p,null,c,t);
  r.step(1/hz,input);observe58(r)
 }
 return r
}
test('all ten rivals can be drawn either way at 30, 60 and 120 Hz',()=>{
 for(const name of Object.keys(Hh))for(const side of [-1,1])for(const hz of [30,60,120]){
  const r=run(name,hz,side),label=name+' '+side+' '+hz;
  assert.ok(r.done&&r.won&&!r.p.hit&&!r.bot.hit,label);
  assert.equal(moment59(r),side<0?'left':'right',label);
  assert.ok(r.read59.trick.s<4086&&r.read59.trick.s>3842,label);
  assert.equal(r.trial58.lines.length,81);assert.equal(r.trial58.trace[0],-31);
  assert.equal(r.trial58.trace.length,101)
 }
});
test('natural drift without countersteering never earns a feint',()=>{
 for(const hz of [30,60,120])for(const side of [0,-1,1]){
  const {race:r}=fight58(road,'卓仔',false,{practice:true},true,true);
  for(let f=0;f<hz*7;f++)r.step(1/hz,{throttle:1,steer:f/hz>=.15&&f/hz<.3?side:0,brake:0,hand:false});
  assert.equal(r.read59.trick,undefined)
 }
});
const [story,script]=vm.runInNewContext(['prologue.js','story-script.js','story.js'].map(source).join('\n')+';[NightStory,NightScript]');
const sheet=title=>Object.freeze({title,post:Object.freeze(Array.from({length:14},()=>Object.freeze({words:'原句',who:'阿婷',image:2})))});
test('CH05 loss while out of touch, physical drafting and collision get distinct reactions without changing checkpoint IDs',()=>{
 const ch=sheet('副駕嗰條毛巾');
 for(const move59 of [null,{},'not a code','<b>','__proto__'])assert.equal(story.after59(ch,{won:true,move59}),ch);
 const take=move59=>story.after59(ch,{won:false,move59});
 const run=take('clean'),draft=take('draft'),hit=take('hit');
 assert.match(run.post[0].words,/終點等你/);
 assert.match(draft.post[0].words,/頭燈/);
 assert.match(hit.post[0].words,/撞/);
 for(const scene of [hit,draft,run]){
  assert.equal(scene.post.length,ch.post.length);
  assert.equal(scene.post[3],ch.post[3]);
  const shots=story.plan(scene,'post',scene.post,{},1);
  assert.ok(shots[0].after);
  assert.equal(shots[2].still,'i1')
 }
 assert.equal(ch.post[0].words,'原句')
});
test('CH07 keeps the podium, meal and photo, recording only physical tow and no defence',()=>{
 const r=fo(l3(2,true),{car:0,rival:1,ai:3,driver30:'阿婷',team39:true,tow46:true,tactics58:{story:true}});
 assert.equal(r.read59,undefined);
 assert.equal(moment59(r),undefined);
 const frame={...sheet('留盞燈').post[0],words:{duo30:0}};
 const ch={title:'留盞燈',post:[frame,{}, {},{}, {},{}, {},{promise44:true}]};
 for(const [xiang,ting,expected] of [[2,0,'followed'],[0,3,'led'],[2,2,'together']]){
  Object.assign(r.duo46,{xiang,ting});
  assert.equal(moment59(r),expected);
  const scene=story.after59(ch,{won:true,move59:expected});
  assert.ok(scene.post[0].pair59);
  assert.ok(script.spoken(scene.post[0],'並列第一呀！').endsWith('並列第一呀！'));
  assert.equal(scene.post[7],ch.post[7])
 }
});
test('the seasonal script uses the retained run after a slower retry, a reload and a watch-only replay',()=>{
 const saved=new Map();
 const scope={W1:{car:0},U3:()=>({}),_A:Array(10).fill({name:'卓仔',rival:1}),p0:[['T24'],['T24 S']],
  eA:n=>('0'+n).slice(-2),WA:String,r2:Array(16).fill(['路']),vA:{},moment59,NightStory:story,
  localStorage:{getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,v)},Ne:null,j:{}};
 scope.safe47=vm.runInNewContext(source('saves.js')+';NightSave47.create({keys:["main","club","np.night-pass.wednesday.v1","np.night-pass.photo.v1"],validate:v=>v,base:()=>W1})',scope);
 const build=vm.runInNewContext('const '+part('C0=(A,e=""',',qt=(A,e,t,i,o,a,s,r,n,l,g,B)')+';'+
  part('function zB(A){','const j={open:f1,act:q')+'return {store:d,save:v,chapter:()=>K(0,0),watch:()=>H=true}};zB',scope);
 for(const photo of [false,true]){
  let s=build(photo);s.store.phase='race';scope.O1={drama:photo?'P01':'W01',car:0};
  scope.z1={won:true,time:98,p:{hit:0},read59:{trick:{side:-1}}};s.save();
  s=build(photo);
  const words=s.chapter().post[1].words;
  assert.match(words,/左/);
  scope.z1={won:false,time:155,p:{hit:1},read59:{}};s.save();
  s=build(photo);
  assert.equal(s.store.runs[0].time,98);
  assert.equal(s.store.runs[0].move59,'left');
  assert.equal(s.chapter().post[1].words,words);
  const snapshot=JSON.stringify([...saved]);s.watch();
  assert.notEqual(s.chapter().post[1].words,words);
  assert.equal(JSON.stringify([...saved]),snapshot)
 }
});
