const assert=require('node:assert/strict'),{test}=require('node:test'),vm=require('node:vm');
const fs=require('node:fs'),path=require('node:path');
const sw=fs.readFileSync(path.join(__dirname,'..','sw.js'),'utf8');
function mock(){
 const data=new Map(),hooks={},requests=[],broken=new Set(),events=[];
 const cache={
  async addAll(paths){for(const key of paths){
   requests.push(key);if(broken.has(key))throw Error('503');
   data.set(key,new Response(key))
  }},
  async put(k,v){data.set(k,v)},async delete(k){data.delete(k)},
  async match(k){return data.get(k)?.clone()}
 };
 const api=vm.runInNewContext(sw+';({installShell,navigation,CORE,pending71})',{
  Response,URL,caches:{open:async()=>cache,match:cache.match},
  self:{registration:{scope:'https://example.org/night-pass/'},addEventListener:(k,h)=>hooks[k]=h,clients:{matchAll:async()=>[{postMessage:v=>events.push(v)}]},skipWaiting(){}},
  fetch:async key=>typeof key==='string'?new Response(fs.readFileSync(path.join(__dirname,'..','index.html'))):new Response('server error',{status:503})
 });
 return {...api,data,requests,broken,events,repair:()=>new Promise((resolve,reject)=>{
  hooks.message({data:{type:'np-repair71'},waitUntil:value=>value.then(resolve,reject)})
 })}
}
test('A failed sector photo does not poison the shell. Coalesced repair only requests the missing item',async()=>{
 const m=mock(),key='./assets/sector12r.webp';m.broken.add(key);await m.installShell();
 assert(m.data.has('./index.html'));assert(!m.data.has(key));
 assert.deepEqual(await m.data.get(m.pending71).clone().json(),[key]);
 const n=m.requests.length;m.broken.clear();await Promise.all([m.repair(),m.repair()]);
 assert.deepEqual(m.requests.slice(n),[key]);assert(m.data.has(key));assert(!m.data.has(m.pending71));
 assert.equal(m.events.at(-1).left,0);
 assert.equal((await m.navigation({url:'https://example.org/night-pass/'})).status,200);
 assert.equal((await m.navigation({url:'https://example.org/night-pass/compare.html'})).status,503)
});
test('Script failure still aborts the install before publishing an unusable page',async()=>{
 const m=mock();m.broken.add(m.CORE.find(k=>k.startsWith('./night.js?')));
 await assert.rejects(m.installShell(),/503/);assert(!m.data.has('./index.html'))
});
test('Identical HUD values trigger one rank update across 120 frames',()=>{
 const js=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8');
 let writes=0;const node={set innerHTML(x){writes++}};
 const field=new Function('s0',js.slice(js.indexOf('function field71('),js.indexOf('function U6(A=!1)'))+';return field71')(()=>node);
 for(let i=0;i<120;i++)field('rank','1 / 2','innerHTML');assert.equal(writes,1);
 field('rank','2 / 2','innerHTML');assert.equal(writes,2)
});
