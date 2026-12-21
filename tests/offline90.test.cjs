// A first offline visit must work under either name of the same drawing.
// Test actual worker entry points, even when part of the previous shell is bad.
const {test}=require('node:test'),assert=require('node:assert/strict');
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=key=>fs.readFileSync(path.join(__dirname,'..',key.split('?')[0]));
const source=String(read('sw.js'));
const scope='https://example.test/night-pass/',absolute=k=>new URL(typeof k==='string'?k:k.url,scope).href;
function worker(){
 const hooks={},requests=[],failures=new Set(),stores=new Map(),messages=[];
 const cache=name=>{
  if(!stores.has(name))stores.set(name,new Map());
  const store=stores.get(name);
  return {store,match:async k=>store.get(absolute(k))?.clone(),put:async(k,v)=>store.set(absolute(k),v),
   delete:async k=>store.delete(absolute(k)),
   async addAll(keys){
    for(const key of keys){
     requests.push(key);
     if(failures.has(key))throw Error('offline');
     await this.put(key,new Response(key))
    }
   }}
 };
 const caches={open:async n=>cache(n),keys:async()=>[...stores.keys()],delete:async n=>stores.delete(n),
  async match(k,{cacheName}={}){
   for(const [name,row] of stores)if((!cacheName||cacheName===name)&&row.has(absolute(k)))return row.get(absolute(k)).clone()
  }};
 const self={registration:{scope},addEventListener:(type,fn)=>hooks[type]=fn,skipWaiting(){},
  clients:{claim(){},matchAll:async()=>[{postMessage:m=>messages.push(m)}]}};
 const api=vm.runInNewContext(source+';({CORE,shell90,twins90,SHELL,pending71})',{
  self,caches,Response,URL,location:new URL('sw.js',scope),
  fetch:async k=>{if(typeof k==='string'&&k.startsWith('./index.html?'))return new Response(read('index.html'));
   throw Error('offline')}
 });
 const lifecycle=async type=>{
  let pending;
  hooks[type]({data:{type:'np-repair71'},waitUntil:task=>pending=task});
  await pending
 };
 const get=async key=>{
  let result;
  hooks.fetch({request:{method:'GET',url:absolute(key)},respondWith:r=>result=r});
  return result && (await result).text()
 };
 return {...api,cache,stores,requests,failures,messages,lifecycle,get}
}
test('Cold install downloads each of 16 identical pairs just once and still serves every logical path',async()=>{
 const w=worker();
 assert.equal(w.twins90.size,16);
 assert.equal(w.shell90.length,w.CORE.length-16);
 await w.lifecycle('install');await w.lifecycle('activate');
 assert.deepEqual([...w.requests].sort(),[...w.shell90].sort());
 for(const [one,two] of w.twins90){
  assert(w.CORE.includes(two));
  assert(read(one).equals(read(two)),one+' changed, remove this alias');
  assert(!w.requests.includes(two));
  assert.equal(await w.get(one),one);
  assert.equal(await w.get(two),one);
  await assert.rejects(w.get(two+'?revision=next'),/offline/);
  assert.equal(await w.get('../sibling/'+two.slice(2)),undefined)
 }
 for(const name of ['pwa.js','kit925.js','kit925.css','night.js']){
  const url='./'+name+'?v=93.1';
  assert.equal(await w.get(url),url)
 }
 for(const name of ['journal90.js','journal90.css','ending89.js','ending89.css']){
  const bundle=name.endsWith('.css')?'kit925.css':'kit925.js';
  assert(read(bundle).includes(read(name)),name+' missing from '+bundle);
  assert(!w.requests.includes('./'+name+'?v=93.1'),'redundant download '+name)
 }
 for(const name of ['timer','dash','family']){
  const key='./assets/np90/'+name+'.webp';
  assert.equal(await w.get(key),key)
 }
});
test('Either image in a pair works. If both fail the repair queue retries one canonical key',async()=>{
 const w=worker(),[[a,b],[c,d]]=[...w.twins90];
 [a,c,d].forEach(k=>w.failures.add(k));await w.lifecycle('install');
 assert.equal(await w.get(a),b);assert.equal(await w.get(b),b);
 const shell=w.cache(w.SHELL);
 assert.deepEqual(await (await shell.match(w.pending71)).json(),[c]);
 await assert.rejects(w.get(d),/offline/);
 const n=w.requests.length;w.failures.clear();
 await w.lifecycle('message');
 assert.deepEqual(w.requests.slice(n),[c]);
 assert.equal(w.messages.at(-1).left,0);assert.equal(await shell.match(w.pending71),undefined);
 assert.equal(await w.get(d),c)
});
test('Upgrade carries only intact named packs from R85, then activates a self-contained scoped shell',async()=>{
 const w=worker(),old=w.cache('night-pass-85.0'),runtime=w.cache('night-pass-runtime-85.0');
 const pack='./assets/np85/date-viv.webp',broken='./assets/np85/rain.webp',
  mutable='./assets/sector1f.webp',untrusted='./assets/np85/perfect.webp',other='./assets/np85/date-man.webp';
 // Cache matches in Chromium preserve response URL and type.
 const previous=(url,data=read(url),source=url)=>({
  clone(){const response=new Response(data,{headers:{'Content-Type':'image/webp'}});
   Object.defineProperties(response,{url:{value:absolute(source)},type:{value:'basic'}});return response}
 });
 await old.put(pack,previous(pack));
 await old.put(broken,previous(broken,read(broken).subarray(0,1024)));
 await old.put(mutable,previous(mutable));
 await old.put(other,previous(other,read(other),pack));
 await runtime.put(untrusted,previous(untrusted));
 await w.lifecycle('install');
 assert(w.stores.has('night-pass-85.0'));
 assert(!w.requests.includes(pack));
 for(const url of [broken,mutable,untrusted,other,'./night.js?v=93.1'])assert(w.requests.includes(url),url);
 await w.lifecycle('activate');
 assert(w.stores.has('night-pass-85.0'));
 assert(w.stores.has('night-pass-runtime-85.0'));
 assert.equal(await w.get(broken),broken);
 assert.equal(await w.get(untrusted),untrusted);
 const restored=await w.cache(w.SHELL).match(pack);
 assert.ok(Buffer.from(await restored.arrayBuffer()).equals(read(pack)))
});
