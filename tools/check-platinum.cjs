// Run with node tools/check-platinum.cjs [--verbose]. No browser, save or
// dependencies. This checks attainability with normal player inputs on
// the stock starter car. It does not estimate a human player's difficulty.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert(i>=0&&j>i,'Cannot extract '+a);
 return src.slice(i,j)
}
// Isolate the shipping physics, course data, times and award logic.
const load=new Function('localStorage','W1',
 part('var ho=','function tQ(')+';const '+part('V3=[[',',_A=[{name:')+
 ';var o5=[],Gi=[],zt=[],y7=[],'+part('r2=[[',',M4=')+',f9=[],r8=[],vA={};'+
 part('function rm(A,e)','var fc=()=>a3')+';'+
 part('const clean69=(()=>{','var _B=[')+';return {fo,l3,X2,T6,r2,clean69}');

function plan(track,spec,rain){
 // Backwards braking pass on the 2 m samples. Steering follows the same
 // smoothed bends as the driver. Allow more braking distance downhill.
 const points=track.points,targets=new Float32Array(points.length);
 const decel=8.6*(rain?.83:1);
 for(let j=points.length-1;j>=0;j--){
  const p=points[j],curve=Math.abs(.9*p.bend609+.1*p.k);
  const apex=Math.sqrt(spec.grip/Math.max(1e-6,curve));
  const approach=j===points.length-1?spec.top:
   Math.sqrt(targets[j+1]**2+4*decel+16.5*Math.min(0,points[j+1].y-p.y));
  targets[j]=Math.min(spec.top,apex,approach)
 }
 return targets
}

function run({fo,l3,X2,clean69},config,sim){
 const {route,reverse,rain}=config;
 const track=l3(route,reverse);
 const race=fo(track,{car:0,tune:0,assist:true,rain,ai:0,race608:'clock'});
 const p=race.p,targets=plan(track,p.spec,rain);
 assert.equal(!!p.w14.sim,sim);
 // Hold each 60 Hz control sample over two fixed simulation steps.
 for(let n=0;n<60*1000&&!race.done;n++){
  const road=X2(track,p.s+p.v*.16);
  const grip=p.w14.grip??1;
  const turn=(.9*road.bend609+.1*road.k)*p.v*p.v/(p.spec.grip*grip)-.75*p.x-.13*p.lateral;
  const index=Math.min(targets.length-1,Math.round((p.s+p.v*.06)/2));
  const speed=targets[index]*Math.sqrt(grip);
  const input={
   steer:Math.max(-1,Math.min(1,turn)),
   throttle:+(speed>=p.v),
   brake:Math.max(0,Math.min(1,(p.v-speed)*1.6)),hand:false
  };
  race.step(1/120,input);
  race.step(1/120,input)
 }
 const limit=clean69.target(config,sim);
 const award=race.done&&clean69.finish(config,race);
 const pass=race.done&&p.hit===0&&race.time<=limit&&award?.won===true;
 return {pass,limit,time:race.time,hits:p.hit}
}

for(const sim of [false,true]){
 const memory=new Map();
 const api=load({getItem:key=>memory.get(key)??null,setItem:(k,v)=>memory.set(k,v)},{sim14:sim});
 const mode=sim?'Wear':'Arcade';
 let total=0,passed=0,margin=Infinity;
 assert(api.T6.length>=13);
 for(let route=0;route<api.T6.length;route++)for(const reverse of [false,true])for(const rain of [false,true]){
  const {pass,limit,time,hits}=run(api,{route,reverse,rain},sim);
  total++;
  if(pass)passed++;
  if(!pass||process.argv.includes('--verbose')){
   console.log(pass?'PASS':'FAIL',mode,'route '+route,api.r2[route]?.[0]??'',reverse?'reverse':'forward',
    rain?'wet':'dry',time.toFixed(3)+'s / '+limit+'s',hits+' hits')
  }
  margin=Math.min(margin,limit-time)
 }
 console.log(mode,passed+'/'+total,'clean platinum finishes, smallest margin',margin.toFixed(3)+'s');
 if(passed!==total)process.exitCode=1
}
