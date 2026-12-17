const VERSION='58.0';
const SHELL=`night-pass-${VERSION}`;
const RUNTIME=`night-pass-runtime-${VERSION}`;
const CORE=[
 './','./index.html','./manifest.webmanifest','./np.svg',
 './icons/icon-192.png','./icons/icon-512.png',
 './icons/maskable-192.png','./icons/maskable-512.png',
 './icons/apple-touch-icon.png','./assets/hero.webp','./assets/logo.webp',
 './assets/meeting43.webp','./assets/model0.webp','./assets/model1.webp',
 './assets/xiang0.webp','./assets/ting0.webp','./assets/race.ttf',
 ...['boot','pwa','story-script','prologue','homecoming','story','bonds-data','bonds','saves','tandem','start','night']
  .map(name=>`./${name}.js?v=${VERSION}`),
 ...['night','story','bonds','return','screens','tandem']
  .map(name=>`./${name}.css?v=${VERSION}`)
];

self.addEventListener('install',event=>{
 event.waitUntil(caches.open(SHELL).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()))
});

self.addEventListener('activate',event=>{
 event.waitUntil(Promise.all([
  caches.keys().then(keys=>Promise.all(keys
   .filter(key=>key.startsWith('night-pass-')&&key!==SHELL&&key!==RUNTIME)
   .map(key=>caches.delete(key)))),
  self.clients.claim()
 ]))
});

async function navigation(request){
 try{
  const response=await fetch(request);
  if(response.ok)(await caches.open(RUNTIME)).put('./index.html',response.clone());
  return response
 }catch{
  return (await caches.match('./index.html'))||(await caches.match('./'))
 }
}

async function asset(request){
 const cached=await caches.match(request);
 if(cached)return cached;
 const response=await fetch(request);
 // Browsers reject status-206 responses in Cache Storage. Opening48.mp4 may
 // use byte ranges, so a cache miss must still return the playable response.
 if(response.status===200&&response.type==='basic'){
  try{await (await caches.open(RUNTIME)).put(request,response.clone())}catch{}
 }
 return response
}

self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==location.origin)return;
 if(request.mode==='navigate')return event.respondWith(navigation(request));
 event.respondWith(asset(request))
});
