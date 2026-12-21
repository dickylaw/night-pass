// Service worker fetch events only. Cache Storage and the network are private
// fakes; Blob, Headers and Response are the platform implementations.
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'..','sw.js'),'utf8');
const scope='https://example.test/night-pass/',url=p=>new URL(p,scope).href;
const song=url('assets/music/night-run.mp3'),music='night-pass-music-75';
const bytes=Uint8Array.from([73,68,51,0,255,1,240,63,128,9,51,10,13,2,0,254]);
const body=async response=>new Uint8Array(await response.arrayBuffer());
function player(){
 const hooks={},stores=new Map(),fetches=[],writes=[],added=[],lookups=[];
 const state={online:false,denied:false,reply:null};
 const canonical=k=>url(typeof k==='string'?k:k.url);
 const bucket=name=>{
  if(!stores.has(name))stores.set(name,new Map());
  return stores.get(name)
 };
 const caches={
  async keys(){return [...stores.keys()]},
  async delete(k){return stores.delete(k)},
  async match(key,options={}){
   if(state.denied)throw Error('storage unavailable');
   const id=canonical(key);lookups.push([id,options.cacheName]);
   for(const [name,data] of stores){
    if(options.cacheName&&options.cacheName!==name)continue;
    if(data.has(id))return data.get(id).clone()
   }
  },
  async open(name){
   const data=bucket(name);
   return {
    async addAll(keys){for(const k of keys){added.push(k);data.set(canonical(k),new Response(k))}},
    async put(k,r){writes.push([name,canonical(k)]);data.set(canonical(k),r)},
    async delete(k){return data.delete(canonical(k))},
    async match(k){return caches.match(k,{cacheName:name})}
   }
  }
 };
 const self={registration:{scope},addEventListener:(key,f)=>hooks[key]=f,
  skipWaiting(){state.skipped=true},clients:{claim(){state.claimed=true}}};
 const fetch=async request=>{
  fetches.push(request);
  if(!state.online)throw Error('offline');
  if(typeof request==='string'&&request.startsWith('./index.html?v=')){
   return new Response('<script src="./night.js?v='+request.split('=')[1]+'"></script>')
  }
  return state.reply
 };
 const api=vm.runInNewContext(source+';({CORE,SHELL,RUNTIME})',{
  URL,self,caches,fetch,Response,Headers,location:new URL('sw.js',scope)
 });
 const tick=async phase=>{
  let pending;hooks[phase]({waitUntil(p){pending=p}});await pending
 };
 const request=(range,options={})=>{
  const headers=new Headers(options.headers);
  if(range!=null)headers.set('Range',range);
  const req={url:song,mode:'no-cors',method:'GET',...options,headers};
  let result;
  hooks.fetch({request:req,respondWith(r){result=r}});
  return {req,result}
 };
 const save=(response=new Response(bytes,{headers:{'Content-Type':'audio/mpeg','Content-Length':bytes.length,
    'ETag':'"recorded"','Vary':'Range','Last-Modified':'Wed, 16 Dec 2026 17:00:00 GMT'}}))=>
  bucket(music).set(song,response);
 return {...api,save,state,bucket,stores,fetches,writes,added,lookups,tick,request,get:(...args)=>request(...args).result}
}
test('Install does not download songs. Activation preserves the player’s existing download across shell updates',async()=>{
 const w=player();w.state.online=true;
 await w.tick('install');
 assert(w.state.skipped);assert(!w.stores.has(music));
 assert(![...w.CORE,...w.added,...w.fetches].some(k=>/\.mp3|\/assets\/music\//i.test(k)));
 w.save();w.bucket('np92-static:'+scope+':runtime-previous');w.bucket('another-app');
 await w.tick('activate');
 assert(w.state.claimed);assert(w.stores.has(music));assert(w.stores.has(w.SHELL));
 assert(w.stores.has('another-app'));assert(!w.stores.has('np92-static:'+scope+':runtime-previous'));
 w.state.online=false;
 assert.deepEqual(await body(await w.get()),bytes)
});
test('Offline full responses, Safari probe, inclusive seeks, suffixes and oversized ranges return exact bytes',async()=>{
 const w=player();w.save();
 const full=await w.get(null,{url:song+'?v=79.0'});
 assert.equal(full.status,200);assert.equal(full.headers.get('Content-Range'),null);
 assert.equal(full.headers.get('Content-Length'),'16');assert.equal(full.headers.get('Accept-Ranges'),'bytes');
 assert.deepEqual(await body(full),bytes);
 for(const [range,first,last] of [
  ['bytes=0-1',0,1],['bytes=0-',0,15],['bytes=2-5',2,5],['bytes=15-15',15,15],
  ['bytes=9-',9,15],['bytes=10-10000',10,15],['bytes=-4',12,15],['bytes=-999',0,15],
  ['BYTES=01-01',1,1],['bytes=0-999999999999999999999999',0,15]
 ]){
  const r=await w.get(range);
  assert.equal(r.status,206,range);
  assert.equal(r.headers.get('Content-Type'),'audio/mpeg');
  assert.equal(r.headers.get('Content-Range'),'bytes '+first+'-'+last+'/16');
  assert.equal(r.headers.get('Content-Length'),String(last-first+1));
  assert.equal(r.headers.get('Accept-Ranges'),'bytes');
  assert.deepEqual(await body(r),bytes.slice(first,last+1),range)
 }
 assert(w.lookups.every(([k,name])=>k===song&&name===music));
 assert.deepEqual(w.fetches,[]);assert.deepEqual(w.writes,[])
});
test('Invalid and unsatisfiable byte positions return 416 without data',async()=>{
 const w=player();w.save();
 for(const s of ['16-','200-300','9-4','-0','-','xyz','0-x','abc-7','','999999999999999999999-']){
  const r=await w.get('bytes='+s);
  assert.equal(r.status,416,s);
  assert.equal(r.headers.get('Content-Range'),'bytes */16');
  assert.equal(r.headers.get('Content-Length'),'0');
  assert.equal((await body(r)).length,0)
 }
 assert.equal(w.fetches.length,0)
});
test('Multipart or unsupported units and stale If-Range fall back to the whole offline file, never a partial lie',async()=>{
 const w=player();w.save();
 for(const [range,validator] of [['bytes=0-1, 4-6'],['frames=0-3'],['bytes=2-4','"old"'],['bytes=2-4','W/"recorded"']]){
  const r=await w.get(range,{headers:validator?{'If-Range':validator}:{}});
  assert.equal(r.status,200);
  assert.equal(r.headers.get('Content-Range'),null);
  assert.deepEqual(await body(r),bytes)
 }
 const partial=await w.get('bytes=4-6',{headers:{'If-Range':'"recorded"'}});
 assert.equal(partial.status,206);assert.deepEqual(await body(partial),bytes.slice(4,7));
 assert.equal(w.fetches.length,0)
});
test('Pass through the original uncached stream and upstream HTTP errors without opening any cache or consuming the body',async()=>{
 const w=player();w.state.online=true;
 for(const status of [200,206,404,416,503]){
  const response=w.state.reply=new Response(bytes,{status});
  Object.defineProperty(response,'type',{value:'basic'});
  const range=status===200?null:'bytes=3-';
  const {req,result}=w.request(range),r=await result;
  assert.equal(w.fetches.at(-1),req);
  assert.equal(req.headers.get('Range'),range);
  assert.equal(r,response);assert(!r.bodyUsed)
 }
 assert.equal(w.stores.size,0);assert.deepEqual(w.writes,[]);
 w.state.online=false;
 assert.equal((await w.get('bytes=3-')).type,'error')
});
test('Cache denial, invalid downloads and old runtime copies cannot block a fresh online stream',async()=>{
 const w=player();w.state.online=true;w.state.reply=new Response('fresh');
 w.bucket(w.RUNTIME).set(song,new Response('stale'));
 assert.equal(await w.get(),w.state.reply);
 for(const bad of [
  new Response(null),new Response('partial',{status:206}),
  new Response('partial',{headers:{'Content-Range':'bytes 0-6/32'}}),
  new Response('short',{headers:{'Content-Length':32}}),
  new Response('error',{headers:{'Content-Type':'text/html'}}),
  {clone:()=>({status:200,headers:new Headers(),async blob(){throw Error('unreadable')}})}
 ]){
  w.save(bad);assert.equal(await w.get('bytes=2-'),w.state.reply)
 }
 w.save();w.state.denied=true;
 assert.equal(await w.get('bytes=2-'),w.state.reply);
 w.state.online=false;
 assert.equal((await w.get()).type,'error');
 assert.deepEqual(w.writes,[])
});
test('Music navigation cannot replace the shell. Non-GET and cross-origin requests remain outside this handler',async()=>{
 const w=player();w.save();
 assert.equal(w.get(null,{method:'POST'}),undefined);
 assert.equal(w.get(null,{method:'HEAD'}),undefined);
 assert.equal(w.get(null,{url:'https://other.test/night-pass/assets/music/night-run.mp3'}),undefined);
 const direct=await w.get(null,{mode:'navigate'});
 assert.deepEqual(await body(direct),bytes);assert.deepEqual(w.writes,[]);
 assert.equal(w.fetches.length,0);
 w.state.online=true;w.state.reply=new Response('other');
 assert.equal(await w.get(null,{url:url('assets/menu.mp3')}),w.state.reply);
 assert.deepEqual(w.lookups.slice(-2).map(row=>row[1]),[w.SHELL,w.RUNTIME])
});
