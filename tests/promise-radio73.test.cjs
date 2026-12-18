const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const {P,R}=new Function(read('bonds.js')+'\n'+read('race-radio.js')+'\nreturn {P:NightPromise73,R:NightRadio606}')();
function setup(id,pick){
 const r={p:{s:33,hit:0},bot:{s:47},call602:{start:0,end:600},promise73:P.ticket(id,pick)};
 return {r,c:R.controller({mode:'promise73'},r)}
}
test('26 distinct openings stay with the inviter. Corners and impacts suppress advice',()=>{
 const lines=new Set();
 for(const id of P.ids)for(const pick of [0,1]){
  const {r,c}=setup(id,pick);
  assert.equal(c.tick(.9),null);
  const a=c.tick(1.5);assert.equal(a.id,id);assert.equal(a.tag,'約定');
  lines.add(a.text);
  r.p.s=302;r.p.brake=.9;
  assert.equal(c.tick(10),null);
  r.p.brake=0;assert.equal(c.tick(10.2).tag,'途中');
  r.p.hit=1;r.p.impact=.2;assert.equal(c.tick(10.4),null);
  r.p.impact=0;assert.equal(c.tick(10.6),null);
  assert.equal(c.tick(12).tag,'再試');
  assert.equal(c.tick(17),null);
  assert.equal(c.log.length,3)
 }
 assert.equal(lines.size,26)
});
test('a prompt depends on the actual distance and measured follow time',()=>{
 for(const [meters,elapsed,expected] of [[36,5,'拉近'],[9,4,'跟實'],[1,2,'留返'],[18,8,'夠鐘']]){
  const {r,c}=setup('ting',0);
  r.p.s=306;r.bot.s=306+meters;r.promise73.follow=elapsed;
  assert(c.tick(12).text.includes(expected))
 }
});
