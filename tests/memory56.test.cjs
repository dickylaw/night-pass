// Run the same practice physics that the optional key shot mounts.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),test=require('node:test');
const source=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const src=source('night.js');
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i,a);return src.slice(i,j)
}
const script=vm.runInNewContext(source('prologue.js')+';NightPrologue.reel.pre');
const practice=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+';'+
 part('function resetMemory56(', 'async function memory56(')+
 part('function tickMemory56(', 'function leaveSchool47(')+
 part('function gasLabel56(', 'function gm()')+ `
 const ie=()=>{},Sound={scene(){},drive(){}},k0={race(){}},D4=new Set(),Ni={throttle:0},$A=720,yA=336;
 const i0=()=>'',GA='',U9=()=>({steer:0,brake:0}),s0=()=>({firstElementChild:{lastChild:{}},classList:{toggle(){}}});
 const L={route:l3(2,true),opts:{car:0,tune:0,rival:1,ai:3,assist:true,driver30:'阿婷',team39:true,tow46:true},
  end:{replaceChildren(){}},el:{dataset:{}},bar:{style:{}},speed:{},title:{},note:{}};
 return {L,reset:()=>resetMemory56(L),tick(dt,throttle){Ni.throttle=throttle;tickMemory56(L,dt)}}
`);
test('00 key shot offers a real rolling tow, retry and exit without racing for points',()=>{
 assert.equal(script.length,23);assert.equal(script.findIndex(d=>d.warm56),6);
 assert.equal(script[15].id,'promise34');assert.equal(script[20].action,'flip');
 for(const sim14 of [true,false]){
  const save={sim14,auto:true,mark30:{part:'prologue',index:0,frame:6},choices:{},clears:[]};
  const before=JSON.stringify(save);
  const {L,reset,tick}=practice({getItem(){return null},setItem(){assert.fail('practice wrote save')}},save);
  for(const dt of [1/60,1/30,.085]){
   reset();tick(dt,0);assert.equal(L.run.time,0);
   assert.equal(L.run.bot.s-L.run.p.s,12);
   for(let n=0;n<600&&L.step===0;n++)tick(dt,1);
   assert.equal(L.step,5);assert(L.run.duo46.xiang>=3);
   assert.equal(L.run.p.hit+L.run.bot.hit,0);
   reset();assert.equal(L.run.duo46.xiang,0);
   L.run.p.hit=1;tick(dt,1);assert.equal(L.step,6);
   assert.equal(JSON.stringify(save),before)
  }
 }
});
