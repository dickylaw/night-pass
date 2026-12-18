const {test}=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function build(){
 let record=null,validate,block=false;
 const api=new Function('localStorage','NightSave47','const wo=()=>[100];'+src.slice(src.indexOf('const clean69=(()=>{'),src.indexOf('var _B=['))+'return clean69')({
 getItem:k=>record,setItem(k,t){assert.equal(k,'np.clean.69');if(block)throw Error();record=t}
 },{register71(k,v){validate=v}});
 return {...api,validate,block:()=>block=true}
}
const r={route:12,reverse:false,rain:true},run=(time=94,hit=0,sim=false)=>({time,p:{hit,w14:{sim}}});
test('Platinum keeps the fastest clean time separately by direction, weather and wear',()=>{
 const b=build();
 assert.equal(b.finish(r,run(94)).won,true);
 assert.equal(b.finish(r,run(95)).won,false);
 assert.equal(b.finish(r,run(95,0,true)).won,true);
 assert.equal(b.finish(r,run(90,1)).won,false);
 assert.equal(b.finish({...r,reverse:true},run(88)).won,true);
 assert.deepEqual(b.read(),{'12.010':94,'12.011':95,'12.110':88});
 assert(b.validate(b.read()));
 b.block();assert.equal(b.finish(r,run(87)).saved,false);assert.equal(b.read()['12.010'],94)
});
test('No credit for invites, live races, showers or invalid times. Reject malformed imports',()=>{
 const b=build();
 for(const prop of ['launched','friend','live'])assert.equal(b.finish(r,{...run(),_g20:{[prop]:true}}),undefined);
 assert.equal(b.finish({...r,dynamic58:true},run()),undefined);
 for(const time of [NaN,Infinity,-1,0,'1'])assert.equal(b.finish(r,run(time)),undefined);
 for(const value of [null,[],{foo:1},{'13.101':1},{'2.111':0},{'1.110':'2'}])assert.equal(b.validate(value),false);
 assert.deepEqual(b.read(),{})
});
