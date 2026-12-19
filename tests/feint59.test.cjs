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
  const {race:r}=fight58(road,'阿健',false,{practice:true},true,true);
  for(let f=0;f<hz*7;f++)r.step(1/hz,{throttle:1,steer:f/hz>=.15&&f/hz<.3?side:0,brake:0,hand:false});
  assert.equal(r.read59.trick,undefined)
 }
});
// Preserve the original script reactions as regression fixtures. The live story tests below use Night80.
const [story,script]=vm.runInNewContext(['prologue.js','story-script.js','story.js'].map(source).join('\n')+';[NightStory,NightScript]');
const sheet=title=>Object.freeze({title,post:Object.freeze(Array.from({length:14},()=>Object.freeze({words:'原句',who:'阿婷',image:2})))});
test('CH05 loss while out of touch, physical drafting and collision get distinct reactions without changing checkpoint IDs',()=>{
 const ch=sheet('副駕嗰條毛巾');
 for(const move59 of [null,{},['left'],'not a code','<b>','__proto__'])assert.equal(story.after59(ch,{won:true,move59}),ch);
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

// Exercise the new story engine and real storage manager. The small view
// adapter supplies the same button events and scene transitions as the DOM.
const createStory=new Function(['scenes80','night80','songs','race-radio','saves']
 .map(id=>source(id+'.js')).join('\n')+'\nreturn {game:Night80,save:NightSave47}');
const keys=['np.night-pass.80','np.works.80','np.night-pass.80.reserve2','np.night-pass.80.reserve3'];
function loadStory(disk){
 const {game,save}=createStory();
 const store={
  get length(){return disk.size},key:i=>[...disk.keys()][i],
  getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)
 };
 const manager=save.create({keys,base:()=>({}),read:()=>store,validate:pack=>pack});
 const api={game,manager};
 game.connect({
  read:()=>JSON.parse(store.getItem(keys[0])).saga80,
  write:s=>assert.ok(manager.write(0,JSON.stringify({saga80:s}),store.getItem(keys[0]),()=>{})),
  enter(){},tap(){},report(){},people:()=>[],time:String,auto:()=>false,
  road:()=>({length:4000}),run:scene=>{api.scene=scene},move:moment59,
  race:opt=>{api.options=opt},
  view(screen,html){
   api.screen=screen;api.html=html;
   return {querySelector:()=>null,addEventListener(type,fn){
    assert.equal(type,'click');
    api.click=cmd=>{
     assert.ok(html.includes('data-np80="'+cmd+'"'),cmd);
     const button={isConnected:true,dataset:{np80:cmd}};
     fn({target:{closest:()=>button},stopPropagation(){}})
    }
   }}
  }
 });
 return api
}
function finishRace(api,time,margin,side){
 api.click('drive');
 const race={time,done:true,won:margin>0,p:{hit:0},bot:{hit:0},otherTime:()=>time+margin,
  read59:{trick:{side}}};
 assert.equal(moment59(race),side<0?'left':'right');
 api.game.finish(race,api.options);
 assert.equal(api.screen,'finish');
 assert.equal(race.won,margin>0)
}
test('seasons 2 and 3 retain the original feint across retries, reloads, backups and watch-only replays',()=>{
 for(const [n,side,move,word] of [[8,-1,'left','左'],[16,1,'right','右']]){
  const disk=new Map([[keys[0],JSON.stringify({saga80:{done:n-1,choices:{5:'tak'}}})]]);
  let api=loadStory(disk);
  api.game.go(n);
  assert.equal(api.scene.part,'pre');api.scene.onDone();
  assert.equal(api.screen,'brief');
  finishRace(api,98,2,side);
  api=loadStory(disk);
  api.game.resume();
  assert.equal(api.scene.part,'post');assert.equal(api.scene.lead,2);
  api.scene.onDone();
  assert.equal(api.game.state().done,n);
  const record=()=>api.game.state().results[n];
  assert.equal(record().move59,move);
  for(const [time,margin,best] of [[155,-5,98],[132,2,98],[92,4,92]]){
   api.game.book(n);api.click('race');
   finishRace(api,time,margin,-side);
   api=loadStory(disk);
   assert.equal(record().time,98);assert.equal(record().lead,2);
   assert.equal(record().move59,move);assert.equal(record().best,best);
   assert.deepEqual(api.manager.backup().slots[0].saga80.results[n],record())
  }
  const snapshot=JSON.stringify([...disk]);
  api.game.book(n);assert.ok(api.html.includes('首戰 '+word+'邊虛招'),api.html);
  api.click('go');assert.equal(api.scene.part,'pre');
  api.scene.onDone();assert.equal(api.scene.part,'post');
  assert.equal(api.scene.lead,2);api.scene.onDone();
  assert.equal(api.screen,'story29');
  assert.equal(JSON.stringify([...disk]),snapshot)
 }
});
test('unrecognised move codes cannot change the visible record or be rendered as markup',()=>{
 const {game}=createStory();
 for(const move59 of [null,{},['left'],'not a code','<b>','__proto__','constructor']){
  const {results}=game.normalize({done:8,results:{8:{time:98,lead:2,won:true,move59}}});
  assert.equal(results[8].time,98);
  assert.ok(!Object.hasOwn(results[8],'move59'))
 }
});
