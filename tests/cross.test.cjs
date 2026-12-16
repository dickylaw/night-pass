// Node tests for the real import, seasonal reader and replay controller.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','night.js'),'utf8');
function take(start,stop){
 const i=src.indexOf(start),j=src.indexOf(stop,i+1);
 assert(i>=0&&j>i,start);return src.slice(i,j)
}
const local=new Map(),base={ch:6,times:{},sectors:{},clears:{},car:0,cam:0,quality:0,plays:0,wins:0,choices:{},badges:{}};
const scope={localStorage:{getItem:k=>local.get(k)??null,setItem:()=>assert.fail('read-only')},
 V7:base,Mo(){},z3(){},o3:()=>true,W1:{car:0},URL,
 location:{href:'https://example.test/night-pass/?v=21&drive=mo&ride=1#test'},
 document:{querySelector:()=>({src:'https://example.test/night-pass/night.js?v=44.0'})},
 s0:()=>({classList:{add(){}},querySelector:()=>({})}),
 Sound:{scene(){}},Yi(){},oe(){},Xg:o=>o,eA:x=>String(x)};
const vmSrc=[
 take('function A6(A){','const Sp=A=>'),take('function restoredURL44(){','function kp(A){'),
 take('function l6(A){','let qi=null'),
 take('function zB(A){','const $i=zB(').replace('const j={open:f1,','const j={replay:l1,open:f1,'),
 'const $i=zB(false),n9=zB(true);({A6,s9,zB,$i,n9,restoredURL44})'
].join('\n');
const {A6,s9,zB,$i,n9,restoredURL44}=vm.runInNewContext(vmSrc,scope);
const w='np.night-pass.wednesday.v1',p='np.night-pass.photo.v1';
const legacy={time:85,win:true};
const cup={phase:'credit',path:[0,1,3,4,6],runs:Array(5).fill(legacy),ending:0,album:[0]};
const photo={phase:'before',path:[0,2,3],runs:[legacy,{time:97,hits:0,win:false}],ending:-1,album:[],
 mark30:{phase:'before',part:'pre',index:3,frame:4},dialogue30:{reply:1}};
const pack=(second=cup,third=photo)=>({format:'night-pass/save/1',slots:[base,null,second,third]});
const incoming=A6(pack());
local.set(w,JSON.stringify(cup));local.set(p,JSON.stringify(photo));
assert.equal($i.progress().runs.length,5);assert(s9(3));
const read=n9.progress();
assert.equal(JSON.stringify(incoming.slots[3]),JSON.stringify(read));
assert.equal(read.mark30.frame,4);assert.equal(read.dialogue30.reply,1);
assert.equal(read.runs[0].clean,false);assert.equal(read.runs[0].hits,undefined);assert.equal(read.runs[1].clean,true);
const retry={...photo,runs:[{...legacy,clean:true,hits:4,car38:7},legacy]};
const saved=A6(pack(cup,retry)).slots[3].runs[0];
assert.equal(saved.clean,true);assert.equal(saved.car38,7);assert.equal(saved.hits,4);
scope.o3=()=>false;assert(!s9(2)&&!s9(3));scope.o3=()=>true;
local.set(w,JSON.stringify({...cup,phase:'epilogue'}));assert(!s9(3));
for(const bad of [{runs:[]},{runs:[legacy]},{path:[0,1,2,4,6]},{phase:'race'},{ending:7},
 ...[{hits:-1},{time:-1},{time:0},{win:null}].map(row=>({runs:[{...legacy,...row},...cup.runs.slice(1)]}))]){
 const data={...cup,...bad};local.set(w,JSON.stringify(data));
 assert.throws(()=>A6(pack(data)),/invalid/);assert(!s9(3))
}
assert.throws(()=>A6(pack(cup,{...photo,runs:[legacy,{...legacy,clean:1}]})),/invalid/);
const scene={pre:[{id:'reply',options:['A','B']}],post:[],raceShots:[]};
local.set(p,JSON.stringify({path:[0],runs:[],phase:'race',album:[],dialogue30:{reply:1}}));
const season=zB(true);season.replay(scene,'pre',()=>{},()=>{});
assert(scope.C5.watch);assert.equal(scope.C5.choices.reply,1);assert.equal(scope.C5.note30,null);
season.replay(scene,'pre',()=>{},()=>{},1,true);
assert(!scope.C5.watch);
assert.equal(restoredURL44(),'https://example.test/night-pass/?v=44.0');
scope.document.querySelector=()=>null;
assert.equal(restoredURL44(),'https://example.test/night-pass/');
console.log('PASS: legacy S2/S3 race data, progress and gates, import validation, read-only replay and safe return URL');
