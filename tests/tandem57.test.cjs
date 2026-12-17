const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const src=read('night.js');
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i,a);return src.slice(i,j)
}
const {fo,l3,j6,z6,X2,Y4,w8,O3}=new Function('localStorage','W1',part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+';return {fo,l3,j6,z6,X2,Y4,w8,O3}')({getItem(){return null},setItem(){assert.fail('unexpected story save')}},{sim14:false});
const road=l3(0,false),db=new Map();
const store={getItem:k=>db.get(k),setItem(k,v){assert.match(k,/^np\.tandem57\.(run|follow|swap)$/);db.set(k,v)}};
const create=new Function('localStorage',read('tandem.js')+';return NightTandem57;');
const td=create(store);
function drive(state,second,level,hz,{move=false,lane=1.38,game=td}={}){
 const race=fo(road,{car:second?1:0,tune:0,ai:0,rain:false,assist:true}),p=race.p;
 Object.assign(p,{x:0,s:3260,v:14,gear:2});
 for(let i=0;i<16;i++)Y4(p,1/60);p.shift=0;
 const driver=j6(road,p,level,false);
 if(second)race.bot=w8(0,O3(0,0,false));
 const run=game.begin(state,race,second);
 if(second)assert(race.bot.s>p.s&&race.bot.g20ghost);
 for(let i=0;i<122*hz;i++){
  const t=X2(road,p.s),input=z6(driver,p,null,t,race.time);
  if(move){
   if(!second&&p.s>3820&&p.s<3900){input.throttle=0;input.brake=0}
   const target=p.s>3780&&p.s<4060?(second?lane:-lane):0;
   const steer=t.k*p.v*p.v/p.spec.grip+.65*(target-p.x)-.12*p.lateral;
   input.steer=steer>.09?1:steer<-.09?-1:0
  }
  race.step(1/hz,input);
  const answer=game.step(run,race);
  if(answer){
   assert.equal(answer,'finish');
   assert.equal(run.gates.length,3);
   assert(run.time<=race.time+.001&&run.time>=race.time-1/hz-.001);
   if(!second)assert(game.valid(run));
   game.complete(state,run);
   return run
  }
 }
 assert.fail('did not finish')
}
test('both plans complete at four paces with an actual reload between the two drives',()=>{
 for(const move of [false,true])for(let level=1;level<=4;level++){
  db.clear();
  const state=td.session();state.plan=move?'swap':'follow';
  drive(state,false,level,60,{move});assert.equal(state.saved,true);
  const reloaded=create(store).session();assert.equal(reloaded.plan,state.plan);
  const recorded=db.get('np.tandem57.run');
  const next=drive(reloaded,true,level,60,{move});
  const r=reloaded.result;
  console.log(state.plan,level,r.total,r.hit,r.checks.map(c=>c.gap),r.rank);
  assert.equal(r.hit,0);assert.equal(r.n,3);
  assert.equal(next.swapped,move);
  assert.equal(r.rank,(move?[0,1,2,3,3]:[0,1,3,3,3])[level]);assert(r.pb);
  assert.equal(db.get('np.tandem57.run'),recorded);
  assert.equal(db.size,2)
 }
});
test('changing frame rate does not retime the ghost, a pass through it earns no swap',()=>{
 db.clear();const state=td.session();state.plan='swap';
 drive(state,false,3,30,{move:true,lane:0});
 const run=drive(state,true,3,60,{move:true,lane:0});
 assert(!run.swapped&&run.checks[2].gap<0&&!run.checks[2].ok);
 assert.equal(state.result.n,2);assert(state.result.rank<3)
});
test('collision costs, PB rank, plan isolation and no save when time runs out',()=>{
 db.clear();const state=td.session();
 drive(state,false,4,60);const run=drive(state,true,4,60);
 const pb=db.get('np.tandem57.follow'),total=state.result.total;
 run.hit=1;td.complete(state,run);
 assert.equal(state.result.total,total+2);assert.equal(state.result.rank,2);
 assert.equal(db.get('np.tandem57.follow'),pb);assert(!state.result.pb);
 const old=db.get('np.tandem57.run'),race=fo(road,{ai:0});
 race.p.s=td.start;const idle=td.begin(state,race,false);race.time=120;
 assert.equal(td.step(idle,race),'timeout');assert.equal(db.get('np.tandem57.run'),old);
 assert.equal(db.has('np.tandem57.swap'),false)
});
test('malformed or unavailable storage safely degrades to an in-memory two-leg race',()=>{
 db.clear();const state=td.session();drive(state,false,3,30);
 for(const value of ['{','null','{"frames":[]}',JSON.stringify({...state.first,gates:['<img>',0,0]}),JSON.stringify({...state.first,frames:state.first.frames.slice(1)})]){
  db.set('np.tandem57.run',value);assert.equal(td.session().first,null)
 }
 const game=create({getItem(){throw Error('disabled')},setItem(){throw Error('disabled')}});
 const ephemeral=game.session();
 drive(ephemeral,false,3,30,{game});assert(!ephemeral.saved);
 drive(ephemeral,true,3,30,{game});assert(!ephemeral.bestSaved);
 assert.equal(ephemeral.result.n,3);assert.match(game.menu(ephemeral,false),/儲存空間不足/)
});
test('handoff and in-car directions follow the recorded lane, even after a change of strategy',()=>{
 db.clear();const state=td.session();state.plan='swap';
 assert.match(td.menu(state,false),/收三秒油/);
 assert.match(td.menu(state,true),/煞車/);
 drive(state,false,3,60,{move:true});
 for(const side of [1,-1]){
  const {frames}=state.first;
  for(const row of frames)if(row[1]>3930&&row[1]<3950)row[2]=side;
  const msg=td.menu(state,false),cue=td.cue({plan:'swap',first:state.first,gates:[1,2]}, {bot:{},p:{s:3810,speed:88},time:20},false);
  assert.match(msg,side>0?/你出彎靠左/:/我留咗右邊/);
  assert.match(cue,side>0?/靠左/:/靠右/)
 }
});
