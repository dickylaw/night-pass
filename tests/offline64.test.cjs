const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const shell=new Set(vm.runInNewContext(read('sw.js').split('async function installShell')[0]+';CORE'));
const game=read('night.js');
function check(key){
 assert.ok(shell.has(key),'Not installed for first offline visit: '+key);
 assert.ok(fs.statSync(path.join(root,key.split('?')[0])).size>0,key)
}
test('Rival notes, driver challenges and career use the installed car URL with its original query',()=>{
 const cars=[...game.matchAll(/\brival(\d+):"(\.\/assets\/rival\d+\.webp[^"]*)"/g)];
 assert.equal(cars.length,10);
 for(const [,index,url] of cars){
  assert.equal(url.split('?')[0],'./assets/rival'+index+'.webp');
  check(url)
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
test('Every earned album portrait and print is available after offline save transfer',()=>{
 const src=read('bonds-data.js');
 const start=src.indexOf('const cast = ['),end=src.indexOf('const pathSlots =',start);
 assert.ok(start>=0&&end>start);
 const cast=vm.runInNewContext(src.slice(start,end)+';cast');
 assert.equal(cast.flatMap(p=>p[9]).length,47);
 for(const person of cast){
  check('./assets/'+person[6]+'.webp');
  for(const [,key] of person[9])check('./assets/'+key+'.webp')
 }
 for(const ending of [9,10,11])check('./assets/set'+ending+'.webp')
});
