const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const game=path.resolve(__dirname,'..');
const radio=vm.runInNewContext(fs.readFileSync(path.join(game,'race-radio.js'),'utf8')+'\nNightRadio606');
const text='我擔遮，你應承咗落手㗎。';
const ids=['ting','qing','qiao','jia','wen','de','zhuo','luo','sen','qian','xi','pei','ken'];
function start(options={},overrides={}){
 const race={p:{s:50},bot:{s:60},...overrides};
 const opt={mode:'career',driver:'卓仔',end:1900,mail67:{id:'ting',text},...options};
 const c=radio.controller(opt,race);
 return {c,race};
}
test('All thirteen senders can call in once without changing the rival or the save',()=>{
 for(const id of ids){
  const {c,race}=start({mail67:Object.freeze({id,text})});
  const before=JSON.stringify(race);
  assert.equal(c.tick(2.8).id,'zhuo');
  assert.equal(c.tick(7.5),null);
  const reply=c.tick(8.2);
  assert.equal(reply.tag,'來信');
  assert.equal(reply.id,id);
  assert.equal(reply.kind,id==='zhuo'?'duel':'mail67');
  assert.equal(reply.text,text);
  assert.equal(reply.mood,'laugh');
  const [file]=radio.portrait(reply);
  assert.ok(fs.existsSync(path.join(game,'assets',file+'.webp')),file);
  assert.equal(c.tick(8.2),reply);
  for(let t=12;t<24;t++)assert.equal(c.tick(t),null);
  assert.equal(c.log.filter(m=>m.tag==='來信').length,1);
  assert.equal(JSON.stringify(race),before);
  race.bot.s=40;c.tick(24);
  assert.equal(c.tick(24.5).id,'zhuo');
  assert.equal(c.log.at(-1).tag,'超車')
 }
 const {c}=start({mode:'duel',driver:'阿健',mail67:{id:'ken',text}});
 assert.equal(c.tick(2.7).kind,'desk');
 assert.equal(c.tick(8.2).id,'ken');
 assert.equal(c.who.id,'wen')
});
test('Story, cup, career, league and duel keep their own speakers and launch dialogue',()=>{
 for(const [options,overrides,speaker] of [
  [{mode:'story',chapter:1},{bot:null},'de'],
  [{mode:'story',chapter:5},{},'ting'],
  [{mode:'drama',stage:'P01',driver:'阿熙'},{},'xi'],
  [{mode:'drama',stage:'W01'},{},'zhuo'],
  [{mode:'career',driver:'家琪'},{},'jia'],
  [{mode:'duel',driver:'培叔'},{},'pei'],
  [{mode:'league',driver:'小喬'},{},'qiao']
 ]){
  const {c}=start(options,overrides);
  const opening=c.tick(2.65);
  assert.equal(opening.id,speaker);
  assert.equal(opening.tag,'起步');
  assert.equal(c.tick(8.4).tag,'來信');
  assert.equal(c.who.id,speaker)
 }
});
test('Calls yield to co-driver notes, confirmed passes, impacts and driver workload',()=>{
 const {c,race:r}=start({mode:'story',chapter:7,mail67:{id:'jia',text}});
 c.tick(2.6);
 assert.equal(c.tick(8.1,'前面急右，收少少油。').tag,'報彎');
 assert.equal(c.tick(9,'跟實我，我幫你擋風。').tag,'帶風');
 assert.equal(c.tick(11),null);
 r.bot.s=35;
 c.tick(13.5);
 assert.equal(c.tick(13.9).tag,'換位');
 r.p.impact=1;assert.equal(c.tick(20),null);
 r.p.impact=0;assert.equal(c.tick(20.5),null);
 r.p.brake=.8;assert.equal(c.tick(22),null);
 r.p.brake=0;r.p.steer=-.9;assert.equal(c.tick(23),null);
 r.p.steer=0;assert.equal(c.tick(24).tag,'來信');
 assert.equal(c.tick(24.1,'前面急左，收少少油。').tag,'報彎');
 c.tick(31);
 assert.equal(c.log.filter(m=>m.tag==='來信').length,1)
});
test('No calls before movement, at the finish, on side routes, or from malformed senders',()=>{
 const {c,race:r}=start({mode:'story',chapter:1},{bot:null,p:{s:0}});
 assert.equal(c.tick(9),null);
 r.p.s=10;assert.equal(c.tick(11).tag,'起步');
 r.p.s=1800;c.tick(19);assert.equal(c.tick(30),null);
 assert.ok(!c.log.some(m=>m.tag==='來信'));
 const final=start();
 final.c.tick(3);final.race.bot.finishTime=7;
 assert.equal(final.c.tick(9),null);
 for(const mode of ['tandem57','side604','rivals602','read58']){
  const {c}=start({mode});
  assert.equal(c.tick(3).tag,'起步');
  assert.equal(c.tick(10),null)
 }
 for(const mail67 of [null,{}, {id:'xiang',text},{id:'toString',text},{id:'ken',text:'   '},{id:'de',text:42}]){
  const {c}=start({mail67});c.tick(3);
  assert.equal(c.tick(10),null)
 }
});
