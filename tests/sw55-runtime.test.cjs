const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const handlers={};
const stores=new Map();
const base='https://dickylaw.github.io/night-pass/sw.js';
const keyOf=value=>new URL(typeof value==='string'?value:value.url,base).href;
const response=(body,status=200)=>({ok:status>=200&&status<300,status,type:'basic',body,async text(){return body},clone(){return response(body,status)}});
function cache(name){
 if(!stores.has(name))stores.set(name,new Map());
 const data=stores.get(name);
 return {
  async addAll(urls){for(const url of urls)data.set(keyOf(url),response(keyOf(url)))},
  async put(key,value){data.set(keyOf(key),value)},
  async match(key){return data.get(keyOf(key))}
 }
}
const caches={
 open:async name=>cache(name),
 keys:async()=>[...stores.keys()],
 delete:async name=>stores.delete(name),
 async match(key){for(const data of stores.values()){const hit=data.get(keyOf(key));if(hit)return hit}}
};
let online=true,partial=false,claimed=false,skipped=false,htmlVersion='74.0';
const self={
 addEventListener:(type,fn)=>handlers[type]=fn,
 skipWaiting:async()=>{skipped=true},
 clients:{claim:async()=>{claimed=true}}
};
const context={
 self,caches,location:{origin:'https://dickylaw.github.io'},URL,
 fetch:async (request,options)=>{
  if(!online)throw Error('offline');
  if(keyOf(request)===keyOf('./index.html?v=91.0')){
   assert.equal(options.cache,'reload');
   return response(`<script src="./night.js?v=${htmlVersion}"></script>`)
  }
  return response(keyOf(request),partial?206:200)
 },Promise,console
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','sw.js'),'utf8'),context,{filename:'sw.js'});

async function lifecycle(type,event={}){
 let work;
 handlers[type]({...event,waitUntil:value=>work=value});
 await work
}
async function routed(request){
 let result,called=false;
 handlers.fetch({request,respondWith(value){called=true;result=value}});
 return {called,value:called?await result:null}
}

(async()=>{
 stores.set('night-pass-74.0',new Map());
 await assert.rejects(lifecycle('install'),/version differ/);
 assert(!skipped);
 assert(stores.has('night-pass-74.0'));
 assert(!stores.has('night-pass-91.0'));
 htmlVersion='91.0';
 await lifecycle('install');
 assert(skipped);
 assert(stores.has('night-pass-91.0'));
 const shell=stores.get('night-pass-91.0');
 for(const core of ['./index.html','./assets/pass1.webp','./assets/pass4.webp','./assets/ins17.webp','./assets/ins18.webp','./assets/np85/icons/bin-smile.webp','./assets/np85/icons/ken-smile.webp','./assets/np85/icons/tak-serious.webp','./assets/workshop.webp','./side-stories.js?v=91.0','./side-stories.css?v=91.0','./wardrobe.js?v=91.0','./wardrobe.css?v=91.0','./assets/sunday607.webp','./assets/np80/ting/casual.webp','./assets/np80/fish/alt.webp','./race-radio.js?v=91.0','./race-radio.css?v=91.0','./assets/np85/icons/ting-smile.webp','./assets/np80/core.webp','./garage-book.js?v=91.0','./garage-book.css?v=91.0','./night.js?v=91.0','./pwa.js?v=91.0','./tandem.js?v=91.0','./tandem.css?v=91.0','./finish-replay.js?v=91.0','./finish-replay.css?v=91.0','./road-test.js?v=91.0','./road-test.css?v=91.0',
  './assets/np80/cg07.webp','./assets/logo.webp','./assets/np85/icons/sho-serious.webp','./assets/np85/icons/ting-serious.webp'])assert(shell.has(keyOf(core)),core);

 stores.set('night-pass-54.1',new Map());
 stores.set('night-pass-56.0',new Map());
 stores.set('night-pass-runtime-56.0',new Map());
 stores.set('night-pass-57.0',new Map());
 stores.set('night-pass-runtime-57.0',new Map());
 stores.set('unrelated-cache',new Map());
 stores.set('night-pass-60.5',new Map());
 stores.set('night-pass-runtime-60.5',new Map());
 stores.set('night-pass-60.4',new Map());
 stores.set('night-pass-runtime-60.4',new Map());
 stores.set('night-pass-60.3',new Map());
 stores.set('night-pass-runtime-60.3',new Map());
 stores.set('night-pass-60.2',new Map());
 stores.set('night-pass-runtime-60.2',new Map());
 stores.set('night-pass-60.1',new Map());
 stores.set('night-pass-runtime-60.1',new Map());
 stores.set('night-pass-60.0',new Map());
 stores.set('night-pass-runtime-60.0',new Map());
 stores.set('night-pass-59.0',new Map());
 stores.set('night-pass-runtime-59.0',new Map());
 stores.set('night-pass-58.0',new Map());
 stores.set('night-pass-61.2',new Map());
 stores.set('night-pass-61.1',new Map());
 stores.set('night-pass-61.0',new Map());
 stores.set('night-pass-60.9',new Map());
 stores.set('night-pass-60.8',new Map());
 stores.set('night-pass-60.7',new Map());
 stores.set('night-pass-60.6',new Map());
 stores.set('night-pass-runtime-74.0',new Map());
 stores.set('night-pass-runtime-61.2',new Map());
 stores.set('night-pass-runtime-61.1',new Map());
 stores.set('night-pass-runtime-61.0',new Map());
 stores.set('night-pass-runtime-60.9',new Map());
 stores.set('night-pass-runtime-60.8',new Map());
 stores.set('night-pass-runtime-60.7',new Map());
 stores.set('night-pass-runtime-60.6',new Map());
 stores.set('night-pass-runtime-58.0',new Map());
 await lifecycle('activate');
 assert(!stores.has('night-pass-74.0'));
 assert(!stores.has('night-pass-runtime-74.0'));
 assert(!stores.has('night-pass-60.5'));
 assert(!stores.has('night-pass-runtime-60.5'));
 assert(!stores.has('night-pass-60.4'));
 assert(!stores.has('night-pass-runtime-60.4'));
 assert(!stores.has('night-pass-60.3'));
 assert(!stores.has('night-pass-runtime-60.3'));
 assert(!stores.has('night-pass-60.2'));
 assert(!stores.has('night-pass-runtime-60.2'));
 assert(!stores.has('night-pass-60.1'));
 assert(!stores.has('night-pass-runtime-60.1'));
 assert(!stores.has('night-pass-60.0'));
 assert(!stores.has('night-pass-runtime-60.0'));
 assert(!stores.has('night-pass-59.0'));
 assert(!stores.has('night-pass-runtime-59.0'));
 assert(!stores.has('night-pass-61.2'));
 assert(!stores.has('night-pass-61.1'));
 assert(!stores.has('night-pass-61.0'));
 assert(!stores.has('night-pass-60.9'));
 assert(!stores.has('night-pass-60.8'));
 assert(!stores.has('night-pass-60.7'));
 assert(!stores.has('night-pass-60.6'));
 assert(!stores.has('night-pass-runtime-61.2'));
 assert(!stores.has('night-pass-runtime-61.1'));
 assert(!stores.has('night-pass-runtime-61.0'));
 assert(!stores.has('night-pass-runtime-60.9'));
 assert(!stores.has('night-pass-runtime-60.8'));
 assert(!stores.has('night-pass-runtime-60.7'));
 assert(!stores.has('night-pass-runtime-60.6'));
 assert(!stores.has('night-pass-58.0'));
 assert(!stores.has('night-pass-runtime-58.0'));
 assert(claimed);
 assert(!stores.has('night-pass-54.1'));
 assert(!stores.has('night-pass-56.0'));
 assert(!stores.has('night-pass-runtime-56.0'));
 assert(!stores.has('night-pass-57.0'));
 assert(!stores.has('night-pass-runtime-57.0'));
 assert(stores.has('unrelated-cache'));

 const gallery=keyOf('./compare.html?view=8');
 const runtime=await caches.open('night-pass-runtime-91.0');
 await routed({method:'GET',mode:'navigate',url:gallery});
 assert.equal(await runtime.match('./index.html'),undefined);
 assert.equal((await runtime.match('./compare.html')).body,gallery);
 online=false;
 const revisit=await routed({method:'GET',mode:'navigate',url:keyOf('./compare.html?view=2')});
 assert.equal(revisit.value.body,gallery);
 // Opening an unseen wardrobe offline must not rely on runtime cache hits.
 const wardrobe=['set0','set1','set2','set3','set4','set5','set6','set7','pass5','np85/icons/tak-smile','pass2','np80/ting/alt','np80/ting/hero','np80/ting/casual','np80/dialogue/ting/hero','np80/dialogue/ting/alt','np80/dialogue/ting/casual','np80/cg05','np80/cg19','sunday607'];
 for(const name of wardrobe){
  const url=keyOf('./assets/'+name+'.webp');
  assert(shell.has(url),name);
  assert.equal((await routed({method:'GET',mode:'no-cors',url})).value.body,url)
 }
 const navigation=await routed({method:'GET',mode:'navigate',url:'https://dickylaw.github.io/night-pass/?source=pwa'});
 assert(navigation.called);
 assert.equal(navigation.value.body,'<script src="./night.js?v=91.0"></script>');
 assert.equal(shell.get(keyOf('./')).body,navigation.value.body);
 for(const path of ['./night.js?v=91.0','./tandem.js?v=91.0','./tandem.css?v=91.0','./finish-replay.js?v=91.0','./finish-replay.css?v=91.0','./road-test.js?v=91.0','./road-test.css?v=91.0']){
  const core=await routed({method:'GET',mode:'same-origin',url:keyOf(path)});
  assert(core.called);
  assert.equal(core.value.body,keyOf(path));
 }
 const outside=await routed({method:'GET',mode:'cors',url:'https://stun.example.test/private-room'});
 assert.equal(outside.called,false);
 online=true;partial=true;
 const videoURL=keyOf('./assets/opening48.mp4');
 const video=await routed({method:'GET',mode:'same-origin',url:videoURL});
 assert.equal(video.value.status,206);
 assert.equal(await caches.match(videoURL),undefined);
 console.log('PASS: service-worker install, upgrade cleanup, offline navigation and same-origin boundary')
})().catch(error=>{console.error(error);process.exitCode=1});
