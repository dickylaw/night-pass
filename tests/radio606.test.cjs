const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const game = path.resolve(__dirname,'..');
const api = vm.runInNewContext(fs.readFileSync(path.join(game,'race-radio.js'),'utf8')+'\nNightRadio606');
function run(opt={},race={}){
 const r={p:{s:100},bot:{s:112},...race};
 const c=api.controller({mode:'story',chapter:2,end:2000,...opt},r);
 return {r,c,at(t,gap,note){if(r.bot)r.bot.s=r.p.s-gap;return c.tick(t,note)}}
}

test('radio waits for launch, skips millimetre leads and detects a clean pass both ways',()=>{
 const {c,r,at}=run();
 assert.equal(at(0,-10),null);
 at(.5,-10);
 for(let i=10;i<24;i++)at(i/10,i%2?5:-5);
 assert.equal(c.log.length,0);
 assert.equal(at(2.6,-9).tag,'起步');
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
  const {at,c}=run();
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
test('07 partner calls interrupt chat, respect the race clock and never become taunts',()=>{
 const {c,r,at}=run({chapter:7,promise:1});
 assert.equal(at(2.7,-12).kind,'pair');
 const tow='跟實我，我幫你擋風。',bend='前面急右，收少少油。';
 assert.equal(at(3,-11,tow).tag,'帶風');
 at(3,-11,tow);at(3.1,-11,tow);
 assert.equal(at(3.2,-11,bend).tag,'報彎');
 assert.equal(c.log.length,3);
 assert.equal(at(3.5,-11),null);
 at(8,10);assert.equal(at(8.5,11).tag,'換位');
 r.p.s=1700;assert.match(at(15,10).text,/川龍/);
 assert.equal(run({mode:'drama',stage:'P07',driver:'阿婷'}).at(3,-12).kind,'duel');
 assert.equal(run({mode:'tandem57'}).at(3,-12).id,'xiang');
});
test('season and personal-story lines respect cast, choices and delayed launches',()=>{
 const {c,at,r}=run({chapter:1},{bot:null,p:{s:0}});
 assert.equal(at(3,0),null);
 r.p.s=3;assert.equal(at(5,0).id,'de');
 r.p.s=1000;assert.equal(at(32,0).id,'xiang');
 r.p.s=1750;assert.equal(at(80,0).id,'wen');
 assert.equal(c.log.length,3);
 assert.match(run({mode:'drama',stage:'W01',driver:'卓仔'}).at(3,-12).text,/工位/);
 assert.match(run({mode:'drama',stage:'P01',driver:'阿熙'}).at(3,-12).text,/唔好讓/);
 const line=pick=>run({mode:'side604'},{side604:{ticket:{id:'ting',pick}}}).at(3,-10).text;
 assert.notEqual(line(0),line(1));
 assert.equal(run({mode:'side604'},{side604:{ticket:{id:'wen',pick:0}}}).at(3,-10).kind,'desk');
});
test('ten rivals use their own portraits and the 400m practice uses its own gap threshold',()=>{
 const rivals={ting:'阿婷',qing:'晴姐',qiao:'小喬',jia:'家琪',zhuo:'卓仔',luo:'阿洛',sen:'森哥',qian:'阿謙',xi:'阿熙',pei:'培叔'};
 const faces=new Set();
 for(const [id,rival58] of Object.entries({...rivals,wen:null})){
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
    if(cols>1)faces.add(file+tile)
   }
  }
 }
 assert.equal(faces.size,12)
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
