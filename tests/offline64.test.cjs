const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const shell=new Set(vm.runInNewContext(read('sw.js').split('async function installShell')[0]+';CORE',{self:{registration:{scope:'https://example.test/night-pass/'}}}));
const game=read('night.js');
function check(key){
 assert.ok(shell.has(key),'Not installed for first offline visit: '+key);
 assert.ok(fs.statSync(path.join(root,key.split('?')[0])).size>0,key)
}
test('Rival notes, driver challenges and career use the correct installed portrait for each rival',()=>{
 const night=vm.runInNewContext(read('night80.js')+';Night80');
 const portraits=[...game.matchAll(/\brival(\d+):"(\.\/assets\/[^"]+\.webp[^"]*)"/g)];
 assert.equal(night.opponents.length,10);
 assert.equal(portraits.length,10);
 assert.equal(new Set(portraits.map(p=>p[1])).size,10);
 for(const [,index,url] of portraits){
  const id=night.opponents[index];
  assert.ok(id,'invalid rival slot '+index);
  assert.equal(url,night.portrait(id));
  check(url);
  check(night.portrait(id,true))
 }
});
test('Both directions of every timed route have an offline sector preview',()=>{
 const start=game.indexOf('const JU=()'),end=game.indexOf(';function G5(',start);
 assert.ok(start>=0&&end>start);
 const preview=vm.runInNewContext("(O1)=>{"+game.slice(start,end)+";return JU()}");
 const cards=new Set();
 for(let route=0;route<=12;route++)for(const reverse of [false,true]){
  const key=preview({route,reverse}).match(/^url\("([^"]+)"\)$/)?.[1];
  check(key);
  cards.add(key)
 }
 assert.equal(cards.size,26)
});
test('The scenic stop picker includes a thumbnail for each Tai Mo Shan stop',()=>{
 const stops=game.match(/const u6=(\[\[.*?\]\]);function Mc\(/)?.[1];
 assert.ok(stops);
 const count=JSON.parse(stops).length;
 assert.equal(count,8);
 for(let i=0;i<count;i++)check('./assets/spot31-'+i+'.webp')
});
test('All 14 album portraits, 47 prints and every layered costume are available on the first offline visit',()=>{
 const [night,bonds,promises,sides]=vm.runInNewContext([read('scenes80.js'),read('night80.js'),
  read('bonds-data.js'),read('bonds.js'),read('side-stories.js'),
  ';[Night80,NightBonds,NightPromise73,NightSide604]'].join('\n'));
 night.connect({read:()=>({done:21,results:require('./bond-fixture81.cjs').clean87()})});
 const cast=bonds.list(require('./bond-fixture81.cjs')(promises,sides));
 assert.equal(cast.length,14);
 assert.equal(cast.flatMap(p=>p.art).length,47);
 for(const person of cast){
  assert.ok(person.met,person.id);
  check(person.portrait);
  for(const item of person.art){
   assert.ok(item.open,item.title);
   check(item.src);
   item.layers.forEach(check)
  }
  for(const variant of [true,false])check(night.portrait(person.id,variant));
  for(const asset of ['hero','alt','casual'])check('./assets/np80/'+person.id+'/'+asset+'.webp')
 }
});

test('Each dialogue portrait is a transparent high resolution close-up cached without reference sheets',()=>{
 const voices=[...shell].filter(k=>k.startsWith('./assets/np80/dialogue/'));
 assert.equal(voices.length,37);
 assert.equal([...shell].filter(k=>k.endsWith('/sheet.webp')).length,0);
 for(const key of voices){
  check(key);
  check(key.replace('/dialogue/','/'));
  const data=fs.readFileSync(path.join(root,key));
  assert.equal(data.toString('ascii',8,16),'WEBPVP8X');
  assert.ok(data.includes(Buffer.from('ALPH')),key);
  assert.ok(data.readUIntLE(24,3)+1>=600,key);
  assert.ok(data.readUIntLE(27,3)+1>=960,key)
 }
});

test('All portrait variants, the three photo grades, six dates and start inserts work without a network',()=>{
 const night=vm.runInNewContext(read('night80.js')+';Night80');
 const ids=Object.keys(night.roster);
 for(const id of ids){
  for(const mood of ['serious','smile','angry','blink','worry']){
   const path85='./assets/np85/mood/'+id+'-'+mood+'.webp';
   check(path85);
   const data=fs.readFileSync(path.join(root,path85));
   assert.ok(data.includes(Buffer.from('ALPH')),path85);
   assert.ok(data.readUIntLE(27,3)+1>=720,path85);
  }
 }
 for(const item of ['perfect','rain','date-ting','date-fish','date-lam','date-man','date-snow','date-viv',
  'cinema-door','cinema-belt','cinema-key','cinema-needle'])check('./assets/np85/'+item+'.webp');
 check('./assets/np80/cg10gift.webp');
 assert.equal([...shell].filter(k=>k.includes('assets/np85/')).length,110)
});
