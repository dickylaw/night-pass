const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const src=read('night.js');
const N=new Function(read('scenes80.js')+read('night80.js')+'\nreturn Night80')();
const S=new Function('Night80',read('side-stories.js')+'\nreturn NightSide604')(N);
const B=new Function('NightSide604','Night80',read('bonds-data.js')+'\nreturn NightBonds')(S,N);
const win={won:true,ms:5100,hits:0,cm:1250};
const ready=()=>({saga80:{done:13},clears:Array.from({length:7},()=>({geo9Time:190})),car:0,choices:{},
 side604:{ting:{best:[win,win],phase:'grid',pick:0,after614:{saved:null,watch:[null,{at:2,answer:null}]}},
          man:{best:[win,win],pick:1}}});
const view={id:'ting',album:true,card:1,after:'film',fromCard:true};
const shelf=['',false,null,'shelf'];

// Exercise the actual storage listener, including normalisation of slot 0.
// A remount drops focus, replays a transition and closes the Sunday overlay.
function reader(page=view,save=ready()){
 const state={...save},calls=[],el={};
 N.connect({read:()=>state.saga80});
 const ctx={
  W1:state,view604:page,e0:'side604',c0:'side604',NightSide604:S,Night80:N,
  safe47:{onExternal:()=>false},i8:'slot0',u4:['slot0','career','season2','season3'],
  I3:()=>state.clears.length,o3:()=>false,Je:Array(7),readBonds45:()=>B.list(state),
  venues602:S.arcs.reduce((a,c)=>(a[c.venue]=[0,0,'山路'],a),[]),p0:[['車']],
  s0:()=>el,side604:(...args)=>calls.push(args)
 };
 const handler=src.slice(src.indexOf('function EU(e){'),src.indexOf('window.addEventListener("storage",EU)'));
 const helper=src.slice(src.indexOf('function markup604('),src.indexOf('function write604('));
 const update=new Function(...Object.keys(ctx),helper+handler+
  '\ns0()._html604=markup604(readBonds45());let raw;function nc(){return JSON.parse(raw)}'+
  'return value=>{raw=JSON.stringify(value);EU({key:i8})}')(...Object.values(ctx));
 return {update,calls,state}
}

test('a setting or a different reader does not dismiss the current evening, card or sprint',()=>{
 for(const page of [view,{...view,after:''},{...view,after:'',card:null,album:false}]){
  const {update,calls,state}=reader(page);
  const next=ready();
  next.muted=true;
  update(next);
  next.side604.man.after614={watch:[null,{at:1,answer:null}]};
  update(next);
  assert.deepEqual(calls,[]);
  assert.equal(state.side604.man.after614.watch[1].at,1);
  assert.equal(state.side604.ting.after614.watch[1].at,2)
 }
});
test('a changed line retains the album return path and another card has its own bookmark',()=>{
 const {update,calls}=reader(),next=ready();
 next.side604.ting.after614.watch[0]={at:6,answer:0};
 update(next);assert.deepEqual(calls,[]);
 next.side604.ting.after614.watch[1].at=3;
 update(next);assert.deepEqual(calls,[['ting',true,1,'film',true]])
});
test('revoked access or deleted checkpoints never leave old choices active',()=>{
 for(const remove of [d=>d.saga80={done:1},d=>delete d.side604.ting,d=>d.side604.ting.best[1]=null,
   d=>d.side604.ting.after614.watch[1]=null]){
  const {update,calls}=reader(),next=ready();
  remove(next);update(next);assert.deepEqual(calls,[shelf])
 }
 const {update,calls}=reader({...view,after:'',card:null,album:false}),next=ready();
 next.side604.ting.phase='';
 update(next);
 assert.deepEqual(calls,[['',false]])
});
test('a keepsake cannot overwrite a newer answer to the other card',()=>{
 const old=ready();
 old.side604.ting.after614={saved:{pick:1,answer:1,both:true},watch:[null,null]};
 const {update,calls}=reader({...view,after:'other'},old);
 update(old);assert.deepEqual(calls,[]);
 const next=ready();
 next.side604.ting.after614={saved:{pick:0,answer:0,both:true},watch:[null,null]};
 update(next);assert.deepEqual(calls,[shelf])
});
