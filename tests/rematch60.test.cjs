const assert=require('node:assert/strict');
const {test}=require('node:test');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(start,end){
 const a=src.indexOf(start),b=src.indexOf(end,a+1);
 assert(a>=0&&b>a,start);
 return src.slice(a,b)
}
const writes=[];
const {l3,j6,z6,X2,Hh,fight58,observe58,rewind60,storyBoard60,remember60,driver58,reading58,bout58,recall60}=
 new Function('localStorage','W1',part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';const _A=Object.keys(Hh).map(name=>({name}));'+part('function rewind60(','function review60(')+
 part('const lane60=','function rivalButton58(')+
 ';return {l3,j6,z6,X2,Hh,fight58,observe58,rewind60,storyBoard60,remember60,driver58,reading58,bout58,recall60}')(
 {getItem:()=>null,setItem:(...args)=>writes.push(args)},{sim14:false});
const road=l3(0,false);
function run(driver,session,hz,side,turn=.94,limit=45){
 const {race}=fight58(road,driver,false,session,true,true);
 const p=race.p,b=race.bot,pilot=j6(road,p,3,false);
 for(let f=0;f<hz*limit&&!race.done;f++){
  const c=X2(road,p.s),t=race.time;
  const lane=t<.1?0:(t<turn?side:-side)*1.33;
  const error=c.k*p.v*p.v/p.spec.grip+.65*(lane-p.x)-.12*p.lateral;
  const input=p.s<4000?{steer:Math.abs(error)>.09?Math.sign(error):0,throttle:1,brake:0,hand:false}:z6(pilot,p,null,c,t);
  race.step(1/hz,input);observe58(race);
  if(Math.abs(p.s-b.s)<4.6)assert.ok(Math.abs(p.x-b.x)>2,driver+' side clearance');
 }
 assert.equal(p.hit+b.hit,0);
 return race
}

test('a visible repeat is read, the other entry works and either defence can be beaten',()=>{
 for(const driver of Object.keys(Hh))for(const side of [-1,1])for(const hz of [30,60,120]){
  const session={practice:true};
  const original=run(driver,session,hz,side);
  assert(original.done&&original.won);
  assert.equal(session.reads60[0].exit,-side);
  const prior=JSON.stringify(session.reads60);
  const same=run(driver,session,hz,side);
  assert(same.done);
  assert.equal(same.read59.trick,undefined);
  assert(same.read59.reply.ended);
  assert.equal(JSON.stringify(session.reads60),prior);
  const alternate=run(driver,{...session},hz,-side);
  assert(alternate.won&&alternate.read59.trick);
  assert.equal(alternate.read59.reply,undefined);
  const wait=['阿婷','鬼手彬','Vivienne','藍雪','雷震'].includes(driver);
  const answer=run(driver,session,hz,side,wait?1.4:8);
  assert(answer.won);
  assert.equal(answer.read59.trick.reply,wait?'wait':'cover');
  assert.equal(session.reads60[0].exit,wait?-side:side);
  const third=run(driver,session,hz,side,wait?8:.94);
  assert(third.won);
  assert.equal(third.read59.trick.reply,wait?'cover':'normal')
 }
 assert.deepEqual(writes,[])
});

test('review positions and speaker cues refer to the current run, including an unsuccessful switch',()=>{
 const s={practice:true};
 for(const turn of [.94,.94,1.4]){
  const race=run('阿婷',s,60,1,turn),r=race.trial58;
  const cues=storyBoard60(r,race.read59);
  assert.equal(r.lines.length,81);
  assert.deepEqual(rewind60(r.lines,0),[0,0,3842,3873,0,0,0]);
  for(const [i,tick] of r.lines.entries()){
   assert(tick.every(Number.isFinite));assert(Math.abs(tick[4]-.1*i)<.009)
  }
  assert.equal(cues.length,3);assert.equal(cues[0].title,'探右');
  for(const cue of cues)assert(cue.t>=0&&cue.t<=8&&cue.line.length);
  const event=rewind60(r.lines,cues[2].t);
  assert(Math.abs(event[4]-cues[2].t)<.001);
  if(race.read59.trick)assert(Math.abs(event[2]-event[3]-5.5)<.15);
  else assert.equal(cues[1].title,'識破')
 }
});

test('incomplete, bruised, unsuccessful, team, story and unrelated sessions never receive a new note',()=>{
 const series={practice:true},race=run('阿健',series,60,1,.94,6);
 assert(race.read59.trick&&!race.done);
 assert.equal(series.reads60,undefined);
 const clean={...race,done:true,won:true};
 for(const change of [{won:false},{passDrill:true},{time:46},{p:{hit:1}},{bot:{hit:1}},{read59:undefined}]){
  remember60({...clean,...change},series);
  assert.equal(series.reads60,undefined)
 }
 const story={story:true};remember60(clean,story);assert(!story.reads60);
 const full={...clean,trial58:undefined};remember60(full,series);assert(!series.reads60);
 reading58.selected=2;
 const duel=(route=0,reverse=false,rain=false,league=false)=>{
  const option={route,reverse,rain};driver58(option,league);return option.tactics58
 };
 const active=duel();
 remember60(full,active);assert.equal(active,duel());assert.equal(active.reads60.length,1);
 for(const other of [duel(0,true),duel(2),duel(0,false,true),duel(0,false,false,true)])assert(!other.reads60);
 const d={style:{series58:active}};
 assert(recall60(d,full.read59,1,3860));
 assert(!recall60(d,full.read59,1,4800));
 assert(!recall60(d,full.read59,-1,3860));
 assert(!recall60(d,{...full.read59,name:'阿婷'},1,3860));
 reading58.selected=3;assert(!duel().reads60);
 Object.assign(reading58,{index:2,lead:false,bluff:true});const trial=bout58();
 trial.reads60=active.reads60;
 for(const w of [{index:3},{index:2,bluff:false},{lead:true}]){
  Object.assign(reading58,w);assert(!bout58().reads60)
 }
});
