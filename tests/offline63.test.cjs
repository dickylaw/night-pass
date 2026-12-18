// Exercise real story generators and the install list together. A previously
// visited frame in the runtime cache must not make a cold-start test pass.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const core=vm.runInNewContext(read('sw.js').split('async function installShell')[0]+';CORE');
const shell=new Set(core);
const game=read('night.js');
function part(start,end){
 const i=game.indexOf(start),j=game.indexOf(end,i+1);
 assert.ok(i>=0&&j>i,start);
 return game.slice(i,j)
}
const planned=['prologue.js','homecoming.js','story-script.js','wardrobe.js','story.js'].map(read).join('\n');
const scripts='const '+part('KA="\\u963F\\u7FD4",pA=',',lp=[[w2(')+';'+
 part('function zB(A){','const j={open:f1,act:q')+'return {race:K,ending:T,save:d}};';
const requests=new Set();
const [story,opening,home,season,build]=vm.runInNewContext(planned+'\n'+scripts+
 ';[NightStory,NightPrologue,NightHomecoming,Je,zB]',{
  W1:{car:0},U3:()=>({}),r2:Array(16).fill(['路']),_A:Array(16).fill({name:'車手',rival:1}),
  vA:{},p0:Array(32).fill(['車']),eA:x=>('0'+x).slice(-2),WA:String,
  window:{},document:{createElement:()=>({dataset:{}})},matchMedia:()=>({matches:true}),
  Image:class{async decode(){requests.add(this.src);this.naturalWidth=480}}
 });
const film={isConnected:true,classList:{add(){},toggle(){}},setAttribute(){},insertBefore(){},
 querySelector(){return this}};
async function check(ch,choices={},outcome=0){
 for(const key of ['pre','post']){
  const rows=ch[key];
  if(!rows.length)continue;
  const reel=story.mount(film,ch,key,rows,false,choices,outcome);
  for(const [n,row] of rows.entries()){
   await reel.prepare(n);
   const markup=reel.layers(n,row);
   for(const [file] of markup.matchAll(/\.\/assets\/[\w-]+\.webp/g))requests.add(file);
  }
  for(const file of requests)assert.ok(shell.has(file),ch.title+' / '+key+' / '+file);
  requests.clear()
 }
}
test('The offline shell has no duplicate cache keys, missing files or eagerly fetched opening video',()=>{
 assert.equal(shell.size,core.length);
 for(const file of core)assert.ok(fs.statSync(path.join(root,file.split('?')[0])).size>0,file);
 assert.ok(!shell.has('./assets/opening48.mp4'))
});
test('All 23 mandatory 00 frames and both promises are ready before the player has opened story mode',async()=>{
 assert.equal(opening.reel.pre.length,23);
 for(const promise34 of [undefined,0,1])await check(opening.reel,{promise34})
});
test('Season one covers cold checkpoints, alternate race reactions, voice inserts and each keepsake',async()=>{
 assert.equal(season.length,7);
 for(const [id,ch] of season.entries()){
  await check(home.chapter(ch,id));
  for(const v of [0,1]){
   const choices={promise34:v,hello:v,rain:v,meal:v,bet:v};
   const next=home.chapter(opening.chapter(ch,id,choices),id,{ting:2,xiang:2,goal:5},choices,3);
   for(const move59 of ['hit','clean','pass','draft','together']){
    await check(story.after59(next,{won:!v,move59}),choices,v)
   }
  }
 }
});
test('Both later seasons include their route choices, alternative outfits, prints and all six endings',async()=>{
 for(const photo of [false,true])for(const v of [0,1]){
  const {race,ending,save}=build(photo);
  for(let k=0;k<10;k++){
   save.path=[0,k===2?2:1,3,k===5?5:4,6];
   save.runs=save.path.map(()=>({win:!v,hits:v,clean:!v,time:100}));
   await check(k<7?race(k,save.path.indexOf(k)):ending(k-7),{reply:v,face:v},v)
  }
 }
});
test('Cold driving uses all weather textures and the exact route and car card URLs',()=>{
 const files=fs.readdirSync(path.join(root,'assets'));
 for(const file of files.filter(n=>/^(?:sky\d|trees|terrain\d|course9\d+[dn]|mo10(?:town|upper|full)[dn]|drive28)\.webp$/.test(n)))
  assert.ok(shell.has('./assets/'+file),file);
 for(let n=0;n<30;n++){
  const key='./assets/model'+n+'.webp';
  const actual=game.match(new RegExp('model'+n+':"([^"]+)"'))?.[1]||key;
  assert.ok(shell.has(actual),actual)
 }
});
