// CH.07 optional joint slipstream. Simulate the same pilots on the real track.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i,a);
 return src.slice(i,j)
}
const setup=new Function('O1','level','game','on','spot',part('let chooseTow46=true', 'function V2(){')+`
 const y0=6,c0=game,readBonds45=()=>[{id:"ting",level}],Io=()=>"tip";
 if(on!==undefined)chooseTow46=on;
 if(spot!==undefined)chooseSpot56=spot;
 return buttonTow46()
`);
for(const level of [1,2,3,4])for(const on of [true,false,undefined])for(const spot of [true,false,undefined]){
 const cfg={team39:true};
 const text=setup(cfg,level,'story',on,spot);
 assert.equal(text.includes('pairTow'),level>=2);
 assert.equal(text.includes('報彎'),level>=3);
 assert.equal(Boolean(cfg.tow46),level>=2&&on!==false);
 assert.equal(Boolean(cfg.spot46),level>=3&&spot!==false);
 assert.equal(setup({},level,'story',on),'tip');
 assert.equal(setup({team39:true},level,'duel',on),'tip')
}
const game=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+';return {l3,fo,j6,z6,X2};');
const s=game({getItem(){return null},setItem(){assert.fail('unexpected save')}},{sim14:false}),track=s.l3(2,true);
assert(!s.fo(track,{ai:3,tow46:true}).duo46);
function drive(on,level){
 const r=s.fo(track,{car:0,tune:0,ai:3,rival:1,team39:true,driver30:"阿婷",tow46:on,spot46:true});
 const pilot=s.j6(track,r.p,level,false);
 let effective=0,led=0;
 for(let frame=0;!r.done&&frame<24000;frame++){
  r.step(1/60,s.z6(pilot,r.p,null,s.X2(track,r.p.s),r.time));
  if(r.bot.tactic==='lead46')led++;
  if(r.p.tow22>.25)effective+=1/60
 }
 assert(r.done&&r.time>0&&r.otherTime()>0);
 assert.equal(r.p.hit+r.bot.hit,0);
 assert.equal(!!r.duo46,on);
 if(on){
  assert(Math.abs(r.duo46.xiang-effective)<.08);
  assert(r.duo46.ting+r.duo46.xiang<=r.time+.01);
 }
 return {effective,led,t:r.duo46?.ting}
}
const old=drive(false,2),now=drive(true,2),front=drive(true,3);
assert.equal(old.led,0);assert(now.led>0&&now.effective>old.effective+1);
assert(front.t>1);
const call=new Function('z1','j9','s0','B0', 'const o2=1,O1={},M0=()=>"",gt=()=>true,$0=-1;'+
 part('function Bm()','function U6(')+';Bm();cm()');
const state={p:{speed:100,v:27,s:100,x:0},bot:{s:132},time:22,duo46:{spot:true},cleanPass:-99};
const box={},turn=()=>({at:141,k:.035,limit:60});
call(state,turn,()=>box,{passes:[]});assert.match(box.innerHTML,/急右/);
state.time+=3;call(state,turn,()=>box,{passes:[]});assert.doesNotMatch(box.innerHTML,/急右/);
state.time+=16;state.bot.s=101;state.bot.x=-1;
call(state,turn,()=>box,{passes:[]});assert.match(box.innerHTML,/左邊/);
const notesOnly=s.fo(track,{team39:true,ai:3,tow46:false,spot46:true});
assert(!notesOnly.duo46&&notesOnly.notes56.spot);
const noteBox={};
call({...state,time:22,bot:{s:132},duo46:null,notes56:notesOnly.notes56},turn,()=>noteBox,{passes:[]});
assert.match(noteBox.innerHTML,/急右/);
console.log('PASS CH.07 slipstream, effective seconds',old.effective.toFixed(2),'->',now.effective.toFixed(2),'and pace notes');

// Check both dialogue variants without changing the source reel, choices or
// skip/continue offsets. The message requires time actually spent in the tow.
const vm=require('node:vm');
const [H,S]=vm.runInNewContext(['story-script.js','prologue.js','homecoming.js','story.js']
 .map(file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8')).join('\n')+'\n[NightHomecoming,NightStory]');
const lines=n=>Object.freeze(Array.from({length:n},(_,i)=>Object.freeze({image:0,words:'old'+i})));
const finale=Object.freeze({title:'留盞燈',pre:lines(8),post:lines(14)});
assert.equal(H.chapter(finale,6,undefined,{},1),finale);
for(const level of [2,3,4]) for(const rain of [undefined,0,1]){
 const c=H.chapter(finale,6,null,{rain},level);
 assert.equal(c.pre.length,8);
 for(const i of [0,1,5,6,7])assert.equal(c.pre[i],finale.pre[i]);
 const plan=S.plan(c,'pre',c.pre,{rain});
 assert.equal(plan[2].right,level>=3&&rain===1?'T4':'T11');
 assert.equal(plan[4].after,'T1');
 assert.equal(c.pre[2].words.includes('石澳'),level>=3&&rain===1);
 assert.equal(c.pre[3].words.includes('急右'),level>=3);
}
for(const promise34 of [undefined,0,1])for(const ting of [499,500,501]){
 const key=promise34===undefined?7:3;
 const make=draft46=>H.chapter(finale,6,{xiang:500,ting,goal:1000,draft46},{promise34},3);
 assert.equal(make().post[key].words,make(.5).post[key].words);
 const duo=make(5);
 assert.notEqual(duo.post[key].words,make().post[key].words);
 assert.match(duo.post[key].words,ting<500?/恭喜/:ting===500?/打和/:/今次我哋贏/);
 if(key===3)assert.equal(duo.post[7].action,promise34===0?'snapshot44':'steam44')
}
console.log('PASS CH.07 dialogue, gestures, radio and both keepsakes');
