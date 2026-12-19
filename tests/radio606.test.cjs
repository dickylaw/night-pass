const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const game = path.resolve(__dirname,'..');
const api = vm.runInNewContext(['scenes80','night80','race-radio']
 .map(name=>fs.readFileSync(path.join(game,name+'.js'),'utf8')).join('\n')+'\nNightRadio606');
function run(opt={},race={}){
 const r={p:{s:100},bot:{s:112},...race};
 const c=api.controller({mode:'duel',end:2000,...opt},r);
 return {r,c,at(t,gap,note){if(r.bot)r.bot.s=r.p.s-gap;return c.tick(t,note)}}
}

test('radio waits for launch, skips millimetre leads and detects a clean pass both ways',()=>{
 const {c,r,at}=run({driver:'阿健'});
 assert.equal(at(0,-10),null);
 at(.5,-10);
 for(let i=10;i<24;i++)at(i/10,i%2?5:-5);
 assert.equal(c.log.length,0);
 assert.equal(at(2.6,-9).tag,'起步');
 assert.equal(c.log[0].id,'ken');
 at(5.9,8);
 assert.equal(at(6,9),null);
 assert.equal(at(6.3,11).tag,'超車');
 at(10,-9);
 assert.equal(at(10.4,-10).tag,'反超');
 assert.equal(at(10.4,-10),c.log[2]);
 r.p.impact=1;
 at(15,8);
 r.p.impact=0;at(15.5,11);at(16.9,11);
 assert.equal(c.log.length,3);
 r.bot.finishTime=17;assert.equal(at(18,70),null);
 assert.equal(at(21,90),null);
});
test('large gaps must last, reset when close and react to the correct driver',()=>{
 for(const dir of [-1,1]){
  const {at,c}=run({driver:'阿婷'});
  at(1,dir*62);at(2,dir*25);at(3,dir*65);
  assert.equal(at(4.3,dir*61),null);
  assert.equal(at(4.5,dir*64).mood,dir===1?'pout':'wink');
  assert.equal(at(16,dir*61),null);
  assert.equal(at(17,dir*16),null);
  assert.equal(at(17.7,dir*10).tag,'接近');
  at(26,dir*66);assert.equal(at(27.6,dir*76).id,'ting');
  assert.equal(c.log.length,3)
 }
});
test('CH00 partner calls interrupt chat, respect the race clock and never become taunts',()=>{
 const {c,r,at}=run({mode:'story',chapter80:0});
 assert.equal(at(2.7,-12).kind,'pair');
 const tow='跟實我，我幫你擋風。',bend='前面急右，收少少油。';
 assert.equal(at(3,-11,tow).tag,'帶風');
 at(3,-11,tow);at(3.1,-11,tow);
 assert.equal(at(3.2,-11,bend).tag,'報彎');
 assert.equal(c.log.length,3);
 assert.equal(at(3.5,-11),null);
 at(8,10);assert.equal(at(8.5,11).tag,'換位');
 r.p.s=1220;const check=at(15,10);assert.equal(check.id,'tak');assert.match(check.text,/迫力油/);
 assert.equal(run({mode:'story',chapter80:7,driver:'嘉雯'}).at(3,-12).kind,'duel');
 assert.equal(run({mode:'tandem57'}).at(3,-12).id,'sho');
});
test('season and personal-story lines respect cast, choices and delayed launches',()=>{
 const {c,at,r}=run({mode:'story',chapter80:6},{bot:null,p:{s:0}});
 assert.equal(at(3,0),null);
 r.p.s=3;assert.equal(at(5,0).id,'tak');
 r.p.s=520;assert.match(at(22,0).text,/早半拍/);
 r.p.s=1000;assert.equal(at(32,0).id,'ting');
 r.p.s=1750;assert.equal(at(80,0).id,'tak');
 assert.equal(c.log.length,4);
 assert.match(run({mode:'story',chapter80:8,driver:'Jason'}).at(3,-12).text,/中置引擎/);
 assert.match(run({mode:'story',chapter80:16,driver:'鬼手彬'}).at(3,-12).text,/四條胎/);
 for(const [id,rival58] of Object.entries({ting:'阿婷',ken:'阿健',man:'嘉雯',bin:'鬼手彬',snow:'藍雪',fish:'小魚'})){
  const line=(pick,rival=rival58)=>run({mode:'side604'},{rival58:rival,side604:{ticket:{id,pick}}}).at(3,-10);
  assert.notEqual(line(0).text,line(1).text);
  assert.equal(line(0).id,id);
  assert.equal(line(0).kind,'side');
  assert.equal(line(0,'Jason').kind,'desk');
 }
});
test('ten rivals use their own portraits and the 400m practice uses its own gap threshold',()=>{
 const rivals={ting:'阿婷',viv:'Vivienne',fish:'小魚',snow:'藍雪',ken:'阿健',fire:'火雞哥',lei:'雷震',man:'嘉雯',jason:'Jason',bin:'鬼手彬'};
 const faces=new Set();
 for(const [id,rival58] of Object.entries({...rivals,tak:null})){
  for(const gap of [-38,38]){
   const {at}=run({mode:'read58',chapter:0},{rival58,trial58:{start:3800,finish:4200},p:{s:3820}});
   at(1,gap);
   const msg=at(2.6,gap);
   assert.equal(msg.id,id);
   assert.equal(msg.mood,gap>0?'pout':'wink');
   assert.ok(msg.text.length);
   for(const mood of ['focus','laugh',msg.mood]){
    const [file,cols,rows,tile]=api.portrait({id,mood});
    assert.ok(fs.existsSync(path.join(game,'assets',file+'.webp')),file);
    assert.ok(tile>=0&&tile<cols*rows);
    assert.match(file,new RegExp('^np85/mood/'+id+'-(smile|serious|worry)$'));
    faces.add(file)
   }
  }
 }
 assert.equal(faces.size,33)
});
test('no opponent impersonation or race/save side effects and no stale radio after retry',()=>{
 for(const mode of ['friends','online','clock','ride','replay','test'])assert.equal(run({mode}).c,null);
 assert.equal(run({mode:'duel',skip:true}).c,null);
 assert.equal(run({mode:'duel'},{bot:null}).c,null);
 assert.equal(run({mode:'duel'}).at(3,-11).kind,'desk');
 const r={p:{s:105},bot:{s:112},rival58:'阿婷'};
 const opt={mode:'duel',end:1000};
 const c=api.controller(opt,r);
 for(let i=0;i<24;i++){
  r.bot.s=i%2?95:115;
  const before=JSON.stringify(r);
  c.tick(3+8*i);c.tick(3.5+8*i);
  assert.equal(JSON.stringify(r),before);
 }
 assert.equal(c.log.length,16);
 assert.equal(api.controller(opt,r).log.length,0);
});
