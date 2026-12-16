// Exercise the game bundle's own road, AI, physics, HUD and result code.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const src = fs.readFileSync(process.argv[2] || path.join(__dirname,'..','night.js'), 'utf8');
function part(from, to) {
  const start = src.indexOf(from);
  const end = src.indexOf(to, start + from.length);
  assert.ok(start >= 0 && end > start, 'game bundle missing ' + from + ' … ' + to);
  return src.slice(start,end);
}

const select = new Function('O1','A','i','y0','t',
  part('O1.midday=i.day===2',';let g=M4')+';return O1;');
const pair = select({},true,{ai:3},6,false);
assert.equal(pair.team39,true);
assert.equal(pair.driver30,'阿婷');
assert.equal(select({},true,{ai:3},1,false).driver30,'阿婷');
assert.equal(select({},true,{ai:3},1,false).team39,undefined);
assert.equal(select({},false,{ai:3},6,false).team39,undefined);
assert.equal(select({},false,{ai:3,name:'阿明'},6,true).driver30,'阿明');

// Advance both cars over the two timing gates before checking the finish cue.
const timed = new Function('gap',
  'const '+part('k5=[[0,3817','function gt()')+
  part('function OB(','function teamFinish39')+`
    const z1 = {p:{s:0},bot:{s:0}}, B0 = {length:300}, oo = [];
    const s0 = () => ({style:{},classList:{add(){}}});
    const O0 = (v,a,b)=>Math.max(a,Math.min(v,b));
    let f6, Za;
    for(const w of [40,80]){
      z1.p.s=z1.bot.s=w*2.5;
      z1.time=(k5[1][w]+.5)/1000;
      oo.push((k5[0][w]+.5+(w===80?gap:0))/1000);
      rU();
    }
    return z1.team30hud;`);
const result = new Function('z1','W1','qi',
  'const '+part('k5=[[0,3817','function gt()')+
  part('function teamFinish39','function lU(')+';nU();return teamFinish39(z1);');
for (const [ms,split,headline] of [[-1,1,'尾段反先'],[1,-1,'尾段被反超'],[0,1,'尾段追平'],[-1,-1,'']]) {
  const r = {time:190,otherTime:()=>(199934.5+ms)/1000,team30hud:timed(split)};
  assert.equal(r.team30hud.secondGap39,split);
  const save = {choices:{meal:1}};
  assert.equal(result(r,save).replace('　·　',''),headline);
  assert.equal(r.won,ms<=0);
  assert.equal(r.teamDelta30,ms);
  assert.deepEqual(save.team30,{xiang:190000,ting:199934+ms,goal:389934,meal:1});
}
const hud = new Function('z1','gt','s0','B0','o2','$0','M0',
  part('function cm()','function U6(')+';cm();');
function hint(team, gap, side, tactic, openSide=0) {
  const element = {};
  const race = {time:12,cleanPass:-99,p:{x:0,s:100},openSide,
    bot:{x:side*1.5,s:100+gap,laneSide:side,tactic,finishTime:null}};
  hud(race,()=>team,()=>element,{passes:[]},1,-1,()=> '');
  return element.innerHTML;
}
assert.equal(hint(true,1,1,'hold'),'阿婷喺右邊');
assert.equal(hint(true,10,-1,'yield',1),'阿婷留左　右邊有位');
assert.equal(hint(true,-10,-1,'pass'),'阿婷左邊上');
assert.equal(hint(false,1,1,'hold'),'右側有車');

const game = new Function('localStorage','W1',
  part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+';return {l3,fo,j6,z6,X2};');
const runs = [[0,3,0],[0,2,0],[0,4,0],[1,3,0],[15,3,0],[20,4,1],
  [19,3,0],[6,1,0],[25,3,0],[29,3,0],[6,4,2],[25,4,2]];
for (const sim14 of [false,true]) {
  const writes = [];
  const s = game({getItem(){return null},setItem(k){writes.push(k)}},{sim14});
  const road = s.l3(2,true);
  const tactics = new Set();
  const outcomes = new Set();
  for (const [car,level,tune] of runs) {
    const r = s.fo(road,{car,tune,ai:3,rival:1,...pair});
    assert.equal(r.bot.school14,1);
    const pilot = s.j6(road,r.p,level,false);
    for(let frame=0;frame<24000 && !r.done;frame++){
      r.step(1/60,s.z6(pilot,r.p,null,s.X2(road,r.p.s),r.time));
      tactics.add(r.bot.tactic);
    }
    assert.ok(r.done && r.time>0 && r.otherTime()>0);
    assert.equal(r.p.hit+r.bot.hit,0,'unexpected contact in scripted race '+[car,level,tune,sim14]);
    const ms = Math.floor(r.time*1000)+Math.floor(r.otherTime()*1000);
    result(r,{choices:{}});
    assert.equal(r.won,ms<=389934);
    outcomes.add(r.won);
  }
  assert.equal(outcomes.size,2);
  assert.deepEqual(tactics,new Set(['','pass','yield','follow','hold']));
  assert.deepEqual(writes,[]);
  assert.equal(s.fo(road,{ai:3,rival:1}).bot.school14,4);
}
console.log('CH.07 OK: 24 full races, both wear settings, teammate cues, ordinary rival, finish and tie rules');
