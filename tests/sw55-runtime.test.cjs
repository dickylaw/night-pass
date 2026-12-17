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
let online=true,partial=false,claimed=false,skipped=false,htmlVersion='60.5';
const self={
 addEventListener:(type,fn)=>handlers[type]=fn,
 skipWaiting:async()=>{skipped=true},
 clients:{claim:async()=>{claimed=true}}
};
const context={
 self,caches,location:{origin:'https://dickylaw.github.io'},URL,
 fetch:async (request,options)=>{
  if(!online)throw Error('offline');
  if(keyOf(request)===keyOf('./index.html?v=60.6')){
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
 stores.set('night-pass-60.5',new Map());
 await assert.rejects(lifecycle('install'),/version differ/);
 assert(!skipped);
 assert(stores.has('night-pass-60.5'));
 assert(!stores.has('night-pass-60.6'));
 htmlVersion='60.6';
 await lifecycle('install');
 assert(skipped);
 assert(stores.has('night-pass-60.6'));
 const shell=stores.get('night-pass-60.6');
 for(const core of ['./index.html','./assets/de0.webp','./assets/workshop.webp','./side-stories.js?v=60.6','./side-stories.css?v=60.6','./race-radio.js?v=60.6','./race-radio.css?v=60.6','./assets/ting-radio.webp','./assets/crew-radio.webp','./garage-book.js?v=60.6','./garage-book.css?v=60.6','./night.js?v=60.6','./pwa.js?v=60.6','./tandem.js?v=60.6','./tandem.css?v=60.6',
  './assets/hero.webp','./assets/logo.webp','./assets/xiang0.webp','./assets/ting0.webp'])assert(shell.has(keyOf(core)),core);

 stores.set('night-pass-54.1',new Map());
 stores.set('night-pass-56.0',new Map());
 stores.set('night-pass-runtime-56.0',new Map());
 stores.set('night-pass-57.0',new Map());
 stores.set('night-pass-runtime-57.0',new Map());
 stores.set('unrelated-cache',new Map());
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
 stores.set('night-pass-runtime-60.5',new Map());
 stores.set('night-pass-runtime-58.0',new Map());
 await lifecycle('activate');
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
 assert(!stores.has('night-pass-60.5'));
 assert(!stores.has('night-pass-runtime-60.5'));
 assert(!stores.has('night-pass-58.0'));
 assert(!stores.has('night-pass-runtime-58.0'));
 assert(claimed);
 assert(!stores.has('night-pass-54.1'));
 assert(!stores.has('night-pass-56.0'));
 assert(!stores.has('night-pass-runtime-56.0'));
 assert(!stores.has('night-pass-57.0'));
 assert(!stores.has('night-pass-runtime-57.0'));
 assert(stores.has('unrelated-cache'));

 online=false;
 const navigation=await routed({method:'GET',mode:'navigate',url:'https://dickylaw.github.io/night-pass/?source=pwa'});
 assert(navigation.called);
 assert.equal(navigation.value.body,'<script src="./night.js?v=60.6"></script>');
 assert.equal(shell.get(keyOf('./')).body,navigation.value.body);
 for(const path of ['./night.js?v=60.6','./tandem.js?v=60.6','./tandem.css?v=60.6']){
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
