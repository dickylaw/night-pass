const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const S=new Function(read('side-stories.js')+'\nreturn NightSide604')();
const B=new Function('NightSide604',read('bonds-data.js')+'\nreturn NightBonds')(S);
const first=(n,end=false)=>({end,clears:Array.from({length:n},()=>({geo9Time:164}))});
const season=(path,done=false)=>({path,phase:done?'credit':'after',album:done?[0]:[],
 runs:path.map(()=>({win:false,time:186}))});
const unlocked=(...slots)=>B.list(...slots).filter(S.ready).map(p=>p.id).sort();
const load=(a,data)=>({id:a.id,...S.row(a,S.normalise(JSON.parse(JSON.stringify(data))))});
const reload=d=>load(S.get(d.id),{[d.id]:d});
function grid(a,i){
 let d=S.step(load(a,{}),'start');
 for(let f=0;f<a.intro.length;f++)d=S.step(d,'next');
 d=S.step(d,'p'+i);
 for(const _ of a.choices[i].reply)d=S.step(d,'next');
 assert.equal(d.phase,'grid');
 return reload(d)
}

test('gates use completed routes and archived meetings, never the mere presence of later saves',()=>{
 const second=season([0,2,3,5,6],true),third=season([0,1,3]);
 assert.deepEqual(unlocked(first(2),second,third),[]);
 assert.deepEqual(unlocked(first(3)),['wen']);
 assert.deepEqual(unlocked(first(7),second,third),['ting','wen']);
 const legacy=first(7,true);
 assert.deepEqual(unlocked(legacy,season([0]),third),['ting','wen','zhuo']);
 assert.deepEqual(unlocked(legacy,second,third),['jia','pei','qiao','ting','wen','zhuo']);
 const restart={...season([]),album:[0],seen29:true,phase:'before'};
 assert(!unlocked(legacy,restart).includes('qiao'));
 assert(unlocked(legacy,{...restart,trail45:B.trail(second)}).includes('qiao'));
 const alt=season([0,1,3,4,6],true);
 assert(!unlocked(legacy,alt,season([0,1])).includes('qiao'));
 assert(unlocked(legacy,alt,season([0,2])).includes('qiao'));
 const pending={...season([0]),path:[0,1],phase:'race'};
 assert(!unlocked(legacy,alt,pending).includes('jia'))
});

test('every choice needs an explicit answer and resumes on its own reply, grid and aftermath',()=>{
 assert.equal(S.arcs.length,6);
 for(const a of S.arcs){
  assert.equal(a.choices.length,2);
  assert.notEqual(a.choices[0].goal,a.choices[1].goal);
  let d=S.step(load(a,{}),'start');
  for(let i=0;i<a.intro.length;i++){
   assert.deepEqual(reload(d),d);
   assert.equal(S.step(d,'p0'),d);
   d=S.step(d,'next')
  }
  assert.equal(S.step(d,'next'),d);
  assert.equal(S.step(d,'p2'),d);
  for(const [i,c] of a.choices.entries()){
   let branch=S.step(reload(d),'p'+i);
   assert.equal(branch.pick,i);
   for(let j=0;j<c.reply.length;j++){
    assert.equal(branch.phase,'reply');assert.equal(branch.frame,j);
    assert.deepEqual(reload(branch),branch);
    branch=S.step(branch,'next')
   }
   assert.equal(branch.phase,'grid');
   assert.equal(S.step(branch,'next'),branch);
   assert.equal(S.step(branch,'choose').frame,a.intro.length);
   for(const ok of [false,true]){
    let post=finish(branch,ok);
    assert.equal(S.pass(c.goal,post.last),ok);
    assert.equal(S.step(post,'retry').phase,'grid');
    const lines=ok?c.good:c.bad;
    for(let j=0;j<lines.length;j++){
     assert.equal(post.phase,'post');assert.equal(post.frame,j);
     assert.deepEqual(reload(post),post);
     post=S.step(post,'next')
    }
    assert.equal(post.phase,'');assert(reload(post).best[i])
   }
  }
 }
});

function finish(d,ok){
 const goal=S.get(d.id).choices[d.pick].goal;
 const r={time:25,done:true,won:ok,p:{s:600,hit:ok?0:1},bot:{s:ok?595:600},
  side604:{goal,ticket:d,at:25,gap:ok?5:45,follow:ok?6:2}};
 const post=S.settle(r);
 assert(post);assert.equal(S.settle(r),null);
 return post
}
test('freeze the first finish gap, ignore wall time and never award a stopped or unfinished run',()=>{
 const a=S.get('qiao'),i=a.choices.findIndex(c=>c.goal==='photo');
 const r={time:0,done:false,won:false,p:{s:0,v:0,hit:0},bot:{s:12,finishTime:null},
  side604:{goal:'photo',ticket:grid(a,i),at:0,follow:0}};
 r.time=10;S.observe(r);assert.equal(r.side604.follow,0);
 r.p.v=18;r.time=11;S.observe(r);S.observe(r);assert.equal(r.side604.follow,1);
 r.p.s=565;r.bot.s=600;r.bot.finishTime=r.time=30;S.observe(r);
 assert.equal(S.settle(r),null);
 r.p.s=600;r.done=true;r.time=32;S.observe(r);
 const post=S.settle(r);
 assert.equal(post.last.cm,3500);assert.equal(post.last.ms,1000);
 assert(!S.pass('photo',post.last));
 assert(S.pass('photo',{cm:2000}));assert(!S.pass('photo',{cm:2001}));
 assert(S.pass('follow',{ms:5000}));assert(!S.pass('follow',{ms:4999}))
});

test('a replay can improve a memory once, with both branches retained across tabs and no extra points',()=>{
 const a=S.get('wen'),d=grid(a,0),loss=finish(d,false);
 const people=side604=>B.list({...first(3),side604});
 const wen=side=>people(side).find(p=>p.id==='wen');
 const base={wen:loss},win=finish(S.step(loss,'retry'),true);
 const slower=finish(S.step(win,'retry'),false);
 assert.equal(wen(base).points,wen().points+3);
 assert.equal(wen({wen:win}).points,wen().points+6);
 assert.deepEqual(wen({wen:slower}),wen({wen:win}));
 const branch={wen:finish(grid(a,1),true)},other={wen:win,ting:finish(grid(S.get('ting'),0),true)};
 for(const merged of [S.merge(branch,other,base),S.merge(other,branch,base)]){
  assert.equal(wen(merged).points,wen().points+12);
  assert.equal(wen(merged).events.filter(e=>e.id.startsWith('side604')).length,2);
  assert.equal(people(merged).find(p=>p.id==='ting').points,people().find(p=>p.id==='ting').points);
  assert.deepEqual(merged.ting.best,other.ting.best);
  assert.deepEqual(S.merge(base,merged,base),merged)
 }
 const old=first(7,true),photos=B.list(old).flatMap(p=>p.art.filter(q=>q.open).map(q=>q.src));
 const after=B.list({...old,side604:other}).flatMap(p=>p.art.filter(q=>q.open).map(q=>q.src));
 assert(photos.includes('./assets/ting53.webp'));assert(photos.every(p=>after.includes(p)))
});

test('invalid imported records do not create a keepsake or skip to a result',()=>{
 const d={phase:'post',last:{won:true},best:[{won:true,ms:5010,cm:-1,hits:0},null]};
 assert.deepEqual(S.normalise({wen:d,unknown:d}),{});
 assert.deepEqual(S.normalise({ting:{phase:'post',pick:0,best:[],last:null}}),{});
 assert.deepEqual(S.normalise(null),{})
});

// Use the same road generator, AI controls and stock vehicle physics as the
// live 600 m sprints. No WebGL, stored scores or multiplayer connection.
const src=read('night.js');
function part(from,to){
 const a=src.indexOf(from),b=src.indexOf(to,a+1);
 assert(a>=0&&b>a,from);
 return src.slice(a,b)
}
const {bout602,j6,z6,X2}=new Function('W1','NightSide604',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',tn=[')+
 ';const o5=[],Gi=[],zt=[],y7=[],r2=[],f9=[],r8=[],vA={},dc=["tung","lantau","taitam","repulse","taipo","paktam","luk"];'+
 part('function rm(A,e){const t=', ';var fc=()=>')+';'+part('const lane60=','function rivalButton58(')+
 part('function memory602(','const calls602=[')+
 'return {bout602,j6,z6,X2}')({sim14:false},S);

test('all twelve branches can be earned in a stock car on the actual 600 m routes',()=>{
 const level={follow:2,lead:3,catch:4,clean:1,photo:2};
 for(const a of S.arcs)for(const [i,{goal}] of a.choices.entries()){
  const {race:r,road,opt}=bout602(a.venue,S.goals[goal][0],0,0,true);
  assert.equal(r.call602.end-r.call602.start,600);
  const pilot=j6(road,r.p,level[goal],opt.rain);
  r.side604={goal,follow:0,at:0,ticket:grid(a,i)};
  assert(S.hud(r));
  for(let frame=0;frame<60*45&&!r.done;frame++){
   r.step(1/60,z6(pilot,r.p,r.bot,X2(road,r.p.s),r.time));
   S.observe(r)
  }
  assert(r.done);assert.equal(r.p.s,r.call602.end);
  const post=S.settle(r);
  assert(S.pass(goal,post.last),a.id+' '+goal+' '+JSON.stringify(post.last));
  assert.equal(S.settle(r),null)
 }
});

// At 30 Hz this car has already coasted inside 20 m by the end of the
// frame. It was still over 20 m behind when the camera actually fired.
test('close photos use the finish instant, independent of the last render frame',()=>{
 const a=S.get('qiao'),pick=a.choices.findIndex(c=>c.goal==='photo');
 const {race:r,road,opt}=bout602(a.venue,2,0,0,true);
 r.side604={goal:'photo',follow:0,at:0,ticket:grid(a,pick)};
 const pilot=j6(road,r.p,2,opt.rain);
 let atFrame;
 for(let frame=0;frame<30*45&&!r.done;frame++){
  const input=z6(pilot,r.p,r.bot,X2(road,r.p.s),r.time);
  if(r.call602.end-r.p.s<75)input.brake=Math.min(1,input.brake+.411);
  r.step(1/30,input);
  if(r.bot.finishTime!=null)atFrame??=r.bot.s-r.p.s;
  S.observe(r)
 }
 assert(r.done&&atFrame<20);
 const result=S.settle(r).last;
 assert(result.cm>2000);assert(!S.pass('photo',result))
});

test('the current team result changes both conversations without reducing the historical bond',()=>{
 const ui=read('bonds.js'),vignette=new Function(ui.slice(ui.indexOf('function vignette('),ui.indexOf('function perform('))+'return vignette')();
 const v=first(7,true);v.choices={rain:1};v.clears[6].won45=true;
 for(const [won,tie,ting,ken] of [[true,false,'德記勝出','反超東峰'],[false,false,'一起完賽','跑完約戰'],[true,true,'追平東峰','平手'],[undefined,false,'一起完賽','跑完約戰']]){
  v.clears[6].won=won;v.team30=tie?{xiang:94,ting:93,goal:187}:null;
  const people=B.list(v),find=id=>people.find(p=>p.id===id);
  assert(vignette(find('ting')).echo.includes(ting));
  assert(vignette(find('ken')).echo.includes(ken));
  assert.equal(find('ting').events.find(e=>e.id==='final').points,15);
  assert(find('ting').art.at(-1).open)
 }
});

test('Ting remembers an actual promise after the follow run and never assigns one to a legacy save',()=>{
 const state=first(7,true),a=S.get('ting');
 const post=finish(grid(a,0),true);
 state.side604={ting:{...post,frame:2}};
 for(const [promise,expected] of [[0,'晒相'],[1,'川龍'],[undefined,'跟你行']]){
  state.choices={promise34:promise};
  const html=S.mount({save:state,people:B.list(state),id:'ting',places:{4:[0,490,'大帽山道']}});
  assert(html.includes(expected))
 }
});
