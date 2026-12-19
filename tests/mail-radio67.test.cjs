const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const game=path.resolve(__dirname,'..');
const {radio,mail}=vm.runInNewContext(['scenes80','night80','mail','race-radio']
 .map(name=>fs.readFileSync(path.join(game,name+'.js'),'utf8')).join('\n')+
 '\n({radio:NightRadio606,mail:NightMail67})');
const text='我擔遮，你應承咗落手㗎。';
const ids=['ting','viv','fish','snow','man','tak','ken','fire','lei','jason','bin','lam'];
function start(options={},overrides={}){
 const race={p:{s:50},bot:{s:60},...overrides};
 const opt={mode:'career',driver:'阿健',end:1900,mail67:{id:'ting',text},...options};
 const c=radio.controller(opt,race);
 return {c,race};
}
test('All twelve live senders can call in once without changing the rival or the save',()=>{
 assert.deepEqual([...mail.ids].sort(),ids.slice().sort());
 for(const id of ids){
  const {c,race}=start({mail67:Object.freeze({id,text})});
  const before=JSON.stringify(race);
  assert.equal(c.tick(2.8).id,'ken');
  assert.equal(c.tick(7.5),null);
  const reply=c.tick(8.2);
  assert.equal(reply.tag,'來信');
  assert.equal(reply.id,id);
  assert.equal(reply.kind,id==='ken'?'duel':'mail67');
  assert.equal(reply.text,text);
  assert.equal(reply.mood,'laugh');
  const [file]=radio.portrait(reply);
  assert.ok(fs.existsSync(path.join(game,'assets',file+'.webp')),file);
  assert.equal(c.tick(8.2),reply);
  for(let t=12;t<24;t++)assert.equal(c.tick(t),null);
  assert.equal(c.log.filter(m=>m.tag==='來信').length,1);
  assert.equal(JSON.stringify(race),before);
  race.bot.s=40;c.tick(24);
  assert.equal(c.tick(24.5).id,'ken');
  assert.equal(c.log.at(-1).tag,'超車')
 }
 const {c}=start({mode:'duel',driver:'',mail67:{id:'ken',text}});
 assert.equal(c.tick(2.7).kind,'desk');
 assert.equal(c.tick(8.2).id,'ken');
 assert.equal(c.who.id,'tak')
});
test('Three seasons, career, league and duel keep their own speakers and launch dialogue',()=>{
 for(const [options,overrides,speaker,driver] of [
  [{mode:'story',chapter80:6},{bot:null},'tak','tak'],
  [{mode:'story',chapter80:5},{},'ting','ken'],
  [{mode:'story',chapter80:8},{},'jason','jason'],
  [{mode:'story',chapter80:16},{},'bin','bin'],
  [{mode:'career',driver:'藍雪'},{},'snow','snow'],
  [{mode:'duel',driver:'鬼手彬'},{},'bin','bin'],
  [{mode:'league',driver:'小魚'},{},'fish','fish']
 ]){
  const {c,race}=start(options,overrides);
  const opening=c.tick(2.65);
  assert.equal(opening.id,speaker);
  assert.equal(opening.tag,'起步');
  if(options.mode==='story'){
   assert.equal(c.tick(8.4),null);
   race.p.s=200;
   if(race.bot)race.bot.s=210;
  }
  const reply=c.tick(9);
  assert.equal(reply.tag,'來信');
  assert.equal(reply.id,'ting');
  assert.equal(c.who.id,driver)
 }
});
test('Calls yield to co-driver notes, confirmed passes, impacts and driver workload',()=>{
 const {c,race:r}=start({mode:'story',chapter80:0,mail67:{id:'snow',text}});
 c.tick(2.6);
 r.p.s=194;r.bot.s=204;
 assert.equal(c.tick(8.1,'前面急右，收少少油。').tag,'報彎');
 assert.equal(c.tick(9,'跟實我，我幫你擋風。').tag,'帶風');
 assert.equal(c.tick(11),null);
 r.bot.s=179;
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
 const {c,race:r}=start({mode:'story',chapter80:6},{bot:null,p:{s:0}});
 assert.equal(c.tick(9),null);
 r.p.s=10;assert.equal(c.tick(11).tag,'起步');
 r.p.s=1800;assert.equal(c.tick(19).tag,'尾段');assert.equal(c.tick(30),null);
 assert.ok(!c.log.some(m=>m.tag==='來信'));
 const final=start();
 final.c.tick(3);final.race.bot.finishTime=7;
 assert.equal(final.c.tick(9),null);
 for(const mode of ['tandem57','side604','rivals602','read58']){
  const {c}=start({mode});
  assert.equal(c.tick(3).tag,'起步');
  assert.equal(c.tick(10),null)
 }
 for(const mail67 of [null,{}, {id:'sho',text},{id:'dad',text},{id:'xiang',text},{id:'toString',text},{id:'ken',text:'   '},{id:'tak',text:42}]){
  const {c}=start({mail67});c.tick(3);
  assert.equal(c.tick(10),null)
 }
});
