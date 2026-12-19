const assert=require('node:assert/strict');
const {test}=require('node:test');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(from,to){
 const a=src.indexOf(from),b=src.indexOf(to,a+1);
 assert.ok(a>=0&&b>a,from);
 return src.slice(a,b)
}
const key='np.rivals.80';
const game=new Function(require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night80.js'),'utf8')+';return Night80')();
function storage(){
 const data=new Map();
 return {data,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}
}
// Real vehicle roster and extended roads, without the WebGL renderer.
const local=storage();
const {drivers,venues602,bout602,round602,j6,z6,X2,memory602,notebook602,seedDuel602,driver58,reading58}=
 new Function('localStorage','W1',part('var ho=','function tQ(')+';const '+part('V3=[[',',tn=[')+
 ';const o5=[],Gi=[],zt=[],y7=[],r2=[],f9=[],r8=[],vA={},dc=["tung","lantau","taitam","repulse","taipo","paktam","luk"];'+
 part('function rm(A,e){const t=', ';var fc=()=>')+';'+part('const lane60=','function rivalButton58(')+
 part('function memory602(','const calls602=[')+part('function round602(','function letter602(')+
 'return {drivers:_A,venues602,bout602,round602,j6,z6,X2,memory602,notebook602,seedDuel602,driver58,reading58}')(
 local,{sim14:false});

function drive(id,round,profile={},frames=60*45){
 const run=bout602(id,round,0,0,true,profile),{race:r,opt,road}=run;
 const pilot=j6(road,r.p,3,opt.rain);
 for(let i=0;i<frames&&!r.done&&r.bot.finishTime==null;i++){
  const input=z6(pilot,r.p,r.bot,X2(road,r.p.s),r.time);
  r.step(1/60,input)
 }
 assert.equal(r.p.hit+r.bot.hit,0,drivers[id].name+' round '+round);
 return run
}

test('all ten invitations use the correct rival, rolling grid and 600 m finish on the full road',()=>{
 assert.equal(drivers.length,10);
 for(const [id,d] of drivers.entries())for(const round of [0,1,2]){
  const {race:r,opt,road}=bout602(id,round,0,0,true);
  const {start,end}=r.call602;
  const actor=game.opponents[id],car=game.vehicle(actor);
  assert.equal(d.id80,actor);
  assert.equal(d.name,game.roster[actor]);
  assert.equal(r.rival58,d.name);assert.equal(opt.rival,d.rival);
  assert.equal(opt.rival,car.car);
  assert.deepEqual(opt.rivalLook,car.look);
  assert.equal(opt.driver30,d.name);
  assert.equal(road.route,venues602[id][0]);assert.equal(end-start,600);
  assert.ok(start>=0&&end<=road.length&&X2(road,start).w>3.5);
  assert.equal(Math.min(r.p.s,r.bot.s),start);
  assert.equal(Math.sign(r.p.s-r.bot.s),[-1,1,0][round]);
  assert.ok(r.p.v>0&&r.bot.v>0);
  if(round===2)assert.ok(Math.abs(r.p.x-r.bot.x)>2&&r.p.v===r.bot.v);
  const {race:finish}=drive(id,round);
  assert.ok(finish.done||finish.bot.finishTime!=null);
  assert.equal(Math.max(finish.p.s,finish.bot.s),end);
  if(round===2)assert.ok(finish.weather58.wet>.5&&finish.weather58.standing>0)
 }
 assert.equal(local.data.size,0)
});

test('menu picks and retries stay inside the invitation, separate from network and story controls',()=>{
 const menu=part('function act602(','function xp('),events=[];
 const dispatch=new Function('e0','c0','key','show602','launch602','U4',
  'const openIndex602=4;'+menu+'return act602(key)');
 function click(key,screen='rivals602',mode='rivals602'){
  return dispatch(screen,mode,key,id=>events.push(id),()=>events.push('go'),()=>events.push('home'))
 }
 assert.ok(click('rvOpen','home','home'));
 for(const [id] of drivers.entries())assert.ok(click('rvPick'+id));
 click('rvGo');click('retry','pause');click('rvAgain');click('rvLater');
 assert.equal(click('retry','pause','story'),false);
 assert.equal(click('rvGo','home','home'),false);
 assert.deepEqual(events,[undefined,0,1,2,3,4,5,6,7,8,9,'go','go',4,'home']);
 assert.doesNotMatch(part('function memory602(','function xp('),/\b(fetch|XMLHttpRequest|WebSocket|RTCPeerConnection|sendBeacon)\b/)
});

test('manual controls remain live and a stationary player can lose before crossing',()=>{
 function input(cmd,n=10){
  const run=bout602(2,0,0,0,false);
  for(let i=0;i<n&&run.race.bot.finishTime==null;i++)run.race.step(1/60,cmd);
  return run
 }
 assert.ok(input({steer:-1,throttle:1}).race.p.x<0);
 assert.ok(input({steer:1,throttle:1}).race.p.x>0);
 const {race:r,opt}=input({brake:1},60*45);
 assert.ok(r.p.v<1&&!r.done&&r.bot.finishTime>0);
 r.ticket602={id:2,games:0,call:true};
 const disk=storage(),book=memory602(()=>disk);
 assert.equal(book.settle(r,opt).score,'L');
 assert.equal(book.settle(r,opt),undefined);
 assert.equal(book.read().drivers[2].games,1)
});

test('remembered passing side and slipstream habits physically change all ten opening lines',()=>{
 for(const [id,d] of drivers.entries()){
  const open=(round,profile)=>drive(id,round,profile,42).race;
  const left=open(0,{side:-1}),right=open(0,{side:1});
  assert.ok(right.bot.x-left.bot.x>.4,d.name);
  assert.equal(right.read59.answer602.type,'line');
  const attack=open(1,{}),wait=open(1,{draft:true});
  assert.ok(Math.abs(attack.bot.x-wait.bot.x)>.5,d.name);
  assert.equal(wait.read59.answer602.type,'draft')
 }
});

// Isolate persistence from driving skill so every possible set score is covered.
function result(book,id,won){
 const row=book.read().drivers[id],round=row.score.length;
 const race={ticket602:{id,games:row.games,call:true},call602:{round},rival58:drivers[id].name,
  p:{s:600,hit:0},bot:{s:won?585:610,hit:0},done:true,won,read59:{peak:0}};
 return {race,opt:round602(id,round)}
}
function record(book,id,won){
 const {race,opt}=result(book,id,won);
 return book.settle(race,opt)
}
test('a clean first-round pass survives a reload and changes the next opening defence',()=>{
 const id=2,disk=storage(),load=()=>memory602(()=>disk);
 const {race,opt}=drive(id,0);
 race.ticket602={id,games:0,call:true};
 const first=load().settle(race,opt);
 assert.ok(first.last.pass);
 record(load(),id,first.last.won);
 const book=load(),row=book.read().drivers[id];
 assert.equal(row.score,'');
 const profile=book.profile(row,true,round602(id,0));
 const repeat=drive(id,0,profile,42).race;
 assert.equal(repeat.read59.answer602.side,first.last.pass)
});

test('reload resumes every best-of-three score, credits each set once and rotates invitations',()=>{
 for(const score of ['WW','LL','WLW','LWW','LWL','WLL']){
  const disk=storage(),load=()=>memory602(()=>disk);
  record(load(),4,false);
  let receipt;
  for(const [i,ch] of [...score].entries()){
   receipt=record(load(),2,ch==='W');
   assert.equal(receipt.score,score.slice(0,i+1));
   assert.ok(receipt.saved)
  }
  const row=load().read().drivers[2],won=score.endsWith('W');
  assert.deepEqual([row.games,row.wins,row.sets,row.crowns,row.score],
   [score.length,score.split('W').length-1,1,+won,'']);
  assert.equal(receipt.last.winSet,won?1:-1);
  assert.equal(receipt.next,4);
  assert.equal(load().read().from,2);
  assert.deepEqual([...disk.data.keys()],[key])
 }
});

test('named duels share identity but keep feints tied to road, direction, weather and race type',()=>{
 const id=2,d=drivers[id],book=notebook602;
 function duel(changes={},league=false){
  const opt={...round602(id,0),...changes};
  reading58.selected=id;driver58(opt,league);
  return {opt,ticket:seedDuel602(opt)}
 }
 const {opt,ticket}=duel(),{race}=result(book,id,true);
 const move={name:d.name,probe:1,exit:-1,s:3860,answer:'normal'};
 opt.tactics58.reads60=[move];
 Object.assign(race,{ticket602:ticket,call602:undefined,time:90,otherTime:()=>91,
  read59:{peak:2,pass602:-1,learned:move}});
 assert.equal(book.settle(race,opt).score,'');
 const replay=duel().opt.tactics58;
 assert.deepEqual(replay.reads60,[move]);assert.equal(replay.profile602.side,-1);
 for(const changes of [{route:1},{reverse:true},{rain:true},{dynamic58:true}]){
  const profile=duel(changes).opt.tactics58.profile602;
  assert.equal(profile.side,0);assert.equal(profile.reads60,undefined)
 }
 assert.equal(duel({},true).ticket,undefined);
 const row=book.read().drivers[id],short=book.profile(row,true,opt);
 assert.equal(short.side,0);assert.equal(short.reads60,undefined);assert.equal(short.draft,true);
 assert.equal(book.read().drivers[4].games,0);
 assert.deepEqual([...local.data.keys()],[key])
});

test('stale tabs, restarts and unrelated sessions never credit an extra result',()=>{
 const disk=storage(),book=memory602(()=>disk),other=memory602(()=>disk);
 const {race,opt}=result(book,2,true);
 for(const patch of [{done:false},{ticket602:null},{passDrill:true},{trial58:{}},{ns22:true}]){
  assert.equal(book.settle({...race,...patch},opt),undefined)
 }
 assert.equal(disk.data.size,0);
 record(other,2,false);
 const saved=disk.getItem(key);
 assert.ok(book.settle(race,opt).conflict);
 assert.equal(disk.getItem(key),saved)
});

test('malformed storage cannot introduce an invalid score, driver or learned line',()=>{
 const disk=storage(),book=memory602(()=>disk);
 for(const raw of ['{','null','{"v":1,"drivers":[],"next":-1}']){
  disk.setItem(key,raw);
  assert.equal(book.read().drivers.length,10);assert.equal(disk.getItem(key),raw)
 }
 const bad={games:1,wins:55,sets:-1,crowns:12,score:'WWW',notes:[
  null,{key:'unknown'},{key:'call.0.0.0',side:2,reads60:[null,{probe:1,exit:-1,s:-10}]}]};
 disk.setItem(key,JSON.stringify({v:1,next:0,drivers:[bad]}));
 const row=book.read().drivers[0],profile=book.profile(row,true,{route:0});
 assert.deepEqual([row.score,row.wins,row.crowns],['',1,0]);
 assert.equal(profile.side,0);assert.equal(profile.reads60,undefined)
});

test('blocked access, quota failure and dropped writes can still finish a set in this tab',()=>{
 function fail(){throw new Error('storage unavailable')}
 for(const access of [fail,()=>({getItem:()=>null,setItem:fail}),()=>({getItem:()=>null,setItem:()=>{}})]){
  const book=memory602(access);
  assert.equal(record(book,2,false).saved,false);
  assert.ok(book.temporary());
  const row=book.read().drivers[2];
  assert.equal(book.profile(row,true,round602(2,1)).reads60,undefined);
  assert.equal(record(book,2,true).score,'LW');
  assert.equal(record(book,2,true).last.winSet,1);
  assert.equal(book.read().drivers[2].crowns,1)
 }
});

test('the new roster never inherits legacy invitations or overwrites its records',()=>{
 const disk=storage(),old='np.rivals.602';
 const book=memory602(()=>disk);
 record(book,2,true);
 const prior=disk.getItem(key);
 disk.data.delete(key);
 disk.setItem(old,prior);
 const next=memory602(()=>disk);
 assert.equal(next.read().drivers[2].games,0);
 assert.equal(record(next,2,false).score,'L');
 assert.equal(disk.getItem(old),prior);
 assert.equal(memory602(()=>disk).read().drivers[2].score,'L')
});
