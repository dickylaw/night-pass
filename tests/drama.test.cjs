const fs=require('fs'),vm=require('vm');
const path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const bundle=read('night.js');
const prefix='const '+bundle.substring(bundle.indexOf('C0=(A,e=""'),bundle.indexOf(',qt=(A,e,t,i,o,a,s,r,n,l,g,B)'))+';';
const get= bundle.substring(bundle.indexOf('function zB(A){'),bundle.indexOf('const j={open:f1,act:q')).replace('function zB(A){','function play(A){')+'return {K,T,store:d,watch:h=>H=h,record:v};}';
let scope={W1:{car:8},U3:()=>({}),r2:Array(16).fill(['name']),_A:Array(16).fill({name:'Rival',rival:23}),vA:{},p0:Array(40).fill(['Car']),eA:x=>('0'+x).slice(-2),WA:x=>''+x};
const [S,N,z,src,name]=vm.runInNewContext(read('story-script.js')+'\n'+read('prologue.js')+'\n'+read('story.js').replace('return {plan,mount,','return {url,name,plan,mount,')+'\n'+prefix+get+';[NightStory,NightScript,play,NightStory.url,NightStory.name]',scope);
// Exercise the shipped chapter generators and save logic, including both routes.
let reactions=0,ting=0,closeups=0;
for(const photo of [false,true]){
 const {K,T,store}=z(photo);
 for(const win of [false,true])for(let k=0;k<10;k++){
  const route=[0,win?(k===2?2:1):(k===1?1:2),3,win?(k===5?5:4):(k===4?4:5),6];
  store.path=route;
  store.runs=route.map(()=>({win,hits:0,clean:true,time:100}));
  const ch=k<7?K(k,route.indexOf(k)):T(k-7);
  for(const part of ['pre','post']){
   N.revise(ch[part]);
   const cues=S.plan(ch,part,ch[part],{reply:+win,face:+win});
   for(const [j,fr] of ch[part].entries()){
    const shot=cues[j],label=ch.title+' '+part+' '+j;
    if(!shot?.left)continue;
    for(const pose of [shot.left,shot.right,shot.after].filter(Boolean))
     assert.ok(fs.existsSync(path.join(root,src(pose))),label+' '+pose);
    if(!shot.after)continue;
    assert.ok([shot.left[0],shot.right[0]].includes(shot.after[0]),label);
    const listener=fr.who!==name(shot.after);
    if(listener)assert.ok(!shot.single,label);
    if(shot.cut)assert.ok(listener&&!shot.phone&&!shot.radio,label);
    if(win&&listener){reactions++;if(shot.after.startsWith('T'))ting++;if(shot.cut)closeups++}
   }
  }
 }
}
assert.ok(reactions>=40&&ting>=15&&closeups>=15);
const run=win=>({win,hits:0,clean:true,time:100});
const data=new Map();
scope.localStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
// The production seasonal writer now shares one verified persistence controller.
scope.Ne=null;scope.j={};
scope.safe47=vm.runInNewContext(read('saves.js')+'\nNightSave47.create({keys:["main","club","np.night-pass.wednesday.v1","np.night-pass.photo.v1"],validate:v=>v,base:()=>W1})',scope);
scope.O1={car:8,drama:'P04'};scope.z1={p:{hit:0},time:95,won:true};
let photo=z(true);
Object.assign(photo.store,{phase:'race',path:[0,1,3],runs:[run(true),run(true)]});
photo.record();
photo=z(true);
assert.equal(photo.store.runs[2].car38,8);
scope.W1.car=0;
scope.O1.car=0;scope.z1.time=110;photo.record();
assert.equal(photo.store.runs[2].car38,8);
function chapter(){
 const ch=photo.K(3,2);
 N.revise(ch.pre);N.revise(ch.post);
 return ch.pre[5].words+' '+ch.post[1].words;
}
assert.doesNotMatch(chapter(),/T24|阿爸嗰架車/);
delete photo.store.runs[2].car38;
assert.doesNotMatch(chapter(),/T24|阿爸嗰架車/);
scope.z1.time=88;photo.record();
scope.W1.car=8;
assert.match(chapter(),/T24/);
const cup=z(false);
for(const first of [false,true])for(const final of [false,true]){
 for(const {store} of [photo,cup])
  Object.assign(store,{path:[0,2,3,5,6],runs:[run(first),run(true),run(false),run(true),run(final)],dialogue30:{reply:+first,face:+final}});
 const ch=photo.K(6,4),last=cup.K(6,4);
 for(const scene of [ch,last]){N.revise(scene.pre);N.revise(scene.post)}
 assert.match(ch.pre[1].words,first?/會唔會/:/影到德叔/);
 assert.match(ch.post[4].words,final?/梳/:/馬騮/);
 assert.match(last.pre[5].words,first?/輸畀你/:/贏咗你/);
 assert.match(last.post[1].words,first?(final?/頭尾/:/輪到我/):(final?/今次你贏/:/我贏咗/));
}
console.log({reactions,ting,closeups});
