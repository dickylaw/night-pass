// Exercise the shipping touch listeners, sample queue and pause/rotation reset.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','night.js'),'utf8');
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i);
 assert(i>=0&&j>i,'Missing input block '+a);
 return src.slice(i,j);
}
const listeners={},document={
 documentElement:{style:{}},
 addEventListener(name,cb){(listeners[name]??=[]).push(cb)}
};
const controls={};
for(const id of ['left','right','hand','pedal','game']){
 const button=controls[id]={id,classList:{toggle(){}},style:{},setPointerCapture(){},
  getBoundingClientRect(){return {left:0,top:0,right:100,bottom:100,width:100,height:100}}};
 button.closest=()=>button;
 button.parentElement=button;
}
controls.pedal.firstElementChild={lastChild:{nodeValue:'油門'}};
const build=new Function('document','s0',`
let innerWidth=840,innerHeight=390,Pi,I5=false,$A,yA,Oa={},k0=null,tt=null,i3=null;
const O0=(n,a,b)=>Math.max(a,Math.min(n,b)),Sound={unlock(){}};
let W1={auto:false},o2=1,e0="race",q0="",`+
part('ot=new Map,D4=new Set',',Li=null,pe=null')+';'+
part('function Z7(', 'addEventListener("resize",Z7)')+
part('let at=[],bi=null,X7=null;', 'const m2=')+
part('function U9(', 'function gm(')+
part('var l8=A=>', 'document.addEventListener("contextmenu",A=>A.preventDefault())')+
part('for(const A of["pointerdown","pointermove","pointerup","pointercancel","lostpointercapture","keydown","keyup"])', 'addEventListener("blur",()=>{ie(),Ke()}')+`
return {read:()=>U9(false),paint:()=>U9(),reset:ie,keys:D4,prefs:W1,events:at,
 rotate:(w,h,t)=>{innerWidth=w;innerHeight=h;Z7({type:"resize",timeStamp:t})}};
`);
const input=build(document,key=>controls[key]);
let stamp=10;
function touch(type,id,y=50,key='pedal'){
 const event={type,pointerId:id,target:controls[key],clientX:100-y,clientY:y,timeStamp:++stamp,preventDefault(){}};
 for(const handler of listeners[type])handler(event);
 const state=input.read();
 assert(!(state.throttle&&state.brake));
 return state;
}
function check(gas,brake,steer=0,hand=false){
 assert.deepEqual(input.read(),{throttle:gas,brake,steer,hand});
}
// On a 720×336 first-person screen the label centre is about 33% down.
for(const depth of [25,33,35]){
 touch('pointerdown',7,depth);check(1,0);input.paint();
 assert.equal(controls.pedal.firstElementChild.lastChild.nodeValue,'100%');
 touch('pointermove',7,39);input.paint();
 assert.equal(controls.pedal.firstElementChild.lastChild.nodeValue,'76%');
 touch('pointerup',7);input.paint();
 assert.equal(controls.pedal.firstElementChild.lastChild.nodeValue,'油門')
}
for(const end of ['pointerup','pointercancel','lostpointercapture']){
 for(const reverse of [false,true]){
  input.reset();
  for(const id of reverse?[2,1]:[1,2])touch('pointerdown',id,id===1?18:91);
  check(0,1);
  touch('pointermove',1,44);check(0,1);
  touch(end,2);check(.52,0);
  touch('lostpointercapture',2);check(.52,0);
  touch('pointermove',1,50);check(0,0);
  touch('pointermove',1,58);check(0,.52);
  touch(end,1);check(0,0);
  touch('pointermove',1,5);check(0,0);
 }
}
input.reset();
touch('pointerdown',1,12);touch('pointerdown',2,96);
touch('pointercancel',2);touch('pointerup',1);
assert.deepEqual(input.events.map(e=>[e.value.throttle,e.value.brake]),[[1,0],[0,1],[1,0],[0,0]]);
touch('pointerdown',3,50,'left');touch('pointerdown',4,50,'hand');touch('pointerdown',1,18);check(1,0,-1,true);
input.rotate(844,390,++stamp);check(1,0,-1,true);
input.keys.add('ArrowRight');
input.rotate(390,844,++stamp);check(0,0,1);
touch('pointermove',1,1);check(0,0,1);
input.reset();check(0,0);
touch('pointerdown',1,88);check(0,1);
touch('pointerdown',2,11);check(0,1);
touch('pointerup',1);check(1,0);
input.reset();touch('pointermove',2,11);check(0,0);
input.prefs.auto=true;
touch('pointerdown',1,87);touch('pointerdown',2,8);check(0,1);
touch('pointerup',1);check(1,0);
input.keys.add('KeyS');check(0,1);
console.log('PASS: overlapping pedals in both orders, slide, cancellation, steering, rotation, auto and pause reset');
