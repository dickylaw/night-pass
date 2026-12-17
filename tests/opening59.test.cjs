const {test}=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function slice(a,b){
 const from=src.indexOf(a),to=src.indexOf(b,from+1);
 assert.ok(from>=0&&to>from,a);
 return src.slice(from,to)
}
const {l3,Hh,fight58,X2}=new Function('localStorage','W1',
 slice('var ho=','function tQ(')+';const '+slice('V3=[[',',_A=[{name:')+
 ';return {l3,Hh,fight58,X2}')({getItem:()=>null,setItem:()=>assert.fail('practice must not save')},{sim14:false});
const road=l3(0,false);
function chase(driver,lane,hz,delay){
 const {race}=fight58(road,driver,false,{practice:true},true);
 const {p,bot}=race;
 assert.equal(bot.s-p.s,14);
 let alongside=false;
 for(let i=0;i<hz*2.5;i++){
  const target=i<hz*delay?0:lane;
  const steer=X2(road,p.s).k*p.v*p.v/p.spec.grip+.65*(target-p.x)-.12*p.lateral;
  race.step(1/hz,{steer:Math.max(-1,Math.min(1,steer)),throttle:1,brake:0,hand:false});
  if(Math.abs(p.s-bot.s)<4.6){
   alongside=true;
   if(lane)assert.ok((p.x-bot.x)*Math.sign(lane)>2,driver+' lane '+lane)
  }
 }
 assert.ok(alongside,driver);
 assert.equal(p.hit+bot.hit,0,driver+' lane '+lane)
}
test('Chuen Lung 14 m chase leaves space for early attacks on either side',()=>{
 for(const driver of Object.keys(Hh)){
  for(const [hz,delay] of [[30,0],[60,.2],[120,.4]]){
   chase(driver,-1.25,hz,delay);
   chase(driver,1.25,hz,delay);
   chase(driver,0,hz,delay)
  }
 }
});
