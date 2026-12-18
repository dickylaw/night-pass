const VERSION='62.0';
const SHELL=`night-pass-${VERSION}`;
const RUNTIME=`night-pass-runtime-${VERSION}`;
const CORE=[
 './manifest.webmanifest','./np.svg',
 './icons/icon-192.png','./icons/icon-512.png',
 './icons/maskable-192.png','./icons/maskable-512.png',
 './icons/apple-touch-icon.png','./assets/hero.webp','./assets/logo.webp',
 // The wardrobe can be opened directly from a cold start. Include the
 // room behind it, the relationship tabs and Ting's keepsake sequence.
 ...['set0','set1','set2','set3','set4','set5','set6','set7','pass5',
     'pass1','pass4','ins17','ins18','pei1','zhuo1','de1','pass2','ins3','ting11','ting8','ins1','ting45','ting53'].map(id=>'./assets/'+id+'.webp'),
 './assets/sunday607.webp','./assets/ken43.webp','./assets/ting6.webp',
 ...['sen','qian','xi','luo','qing','xiang','ting','jia','pei','wen','de','zhuo','qiao','ken']
   .flatMap(id=>[0,1].map(n=>'./assets/'+id+'-day'+n+'.webp')),
 ...['xiang','ting','jia','qiao','qing','wen'].map(id=>'./assets/'+id+'-day2.webp'),
 ...['xiang','ting'].flatMap(id=>[0,1,2].map(n=>'./assets/'+id+'-date'+n+'.webp')),
 './assets/ting-radio.webp','./assets/crew-radio.webp',
 ...['qing','luo','sen','xi','qian'].map(id=>`./assets/${id}0.webp`),
 './assets/meeting43.webp','./assets/model0.webp','./assets/model1.webp',
 './assets/xiang0.webp','./assets/ting0.webp','./assets/zhuo0.webp','./assets/jia0.webp','./assets/pei0.webp','./assets/qiao0.webp','./assets/wen0.webp','./assets/de0.webp','./assets/workshop.webp','./assets/race.ttf',
 ...['boot','pwa','story-script','prologue','homecoming','story','bonds-data','bonds','saves','wardrobe','race-radio','side-stories','garage-book','tandem','finish-replay','start','night']
  .map(name=>`./${name}.js?v=${VERSION}`),
 ...['night','story','bonds','return','wardrobe','race-radio','side-stories','garage-book','screens','tandem','finish-replay']
  .map(name=>`./${name}.css?v=${VERSION}`)
];

async function installShell(){
 // A fresh worker can still see the previous release in the HTTP cache.
 // Never replace the working offline copy with HTML for a different bundle.
 const page=await fetch(`./index.html?v=${VERSION}`,{cache:'reload'});
 if(!page.ok||!(await page.clone().text()).includes(`"./night.js?v=${VERSION}"`)){
  throw Error('Offline page and game version differ')
 }
 const cache=await caches.open(SHELL);
 await cache.addAll(CORE);
 await cache.put('./index.html',page.clone());
 await cache.put('./',page);
 await self.skipWaiting()
}
self.addEventListener('install',event=>event.waitUntil(installShell()));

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
