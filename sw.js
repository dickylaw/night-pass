const VERSION='75.0';
const SHELL=`night-pass-${VERSION}`;
const RUNTIME=`night-pass-runtime-${VERSION}`;
const MUSIC75='night-pass-music-75';
const CORE=[
 './manifest.webmanifest','./np.svg',
 './icons/icon-192.png','./icons/icon-512.png',
 './icons/maskable-192.png','./icons/maskable-512.png',
 './icons/apple-touch-icon.png','./assets/hero.webp','./assets/logo.webp',
 // The wardrobe can be opened directly from a cold start. Include the
 // room behind it, the relationship tabs and Ting's keepsake sequence.
 ...['set0','set1','set2','set3','set4','set5','set6','set7','pass5',
     'pass1','pass4','ins17','ins18','pei1','zhuo1','de1','pass2','ins3','ting11','ting8','ins1','ting45','ting53'].map(id=>'./assets/'+id+'.webp'),
 // Complete the 23 mandatory prologue shots, then the three seasons'
 // dialogue layers and alternate endings. Keep videos on demand.
 ...['prologue34-0','prologue34-1','prologue34-2','frame0','frame5','frame14','frame31',
     'pass3','pass6','ting1','ting2','ting4','ting9','ting10',
     'xiang1','xiang2','xiang3','xiang5','xiang7','xiang9',
     'frame9','frame12','frame13','frame16','frame19','frame20','frame21','frame22','frame23','frame25',
     'ins0','ins2','ins4','ins7','ins8','ins9','ins10','ins11','ins12','ins13','ins14',
     'de2','wen2','ting3','ting5','ting7','ting12','ting13','ting14',
     'xiang4','xiang6','xiang10','xiang11','xiang12','xiang13','xiang14','garage44','family44','tea44',
     'pass0','pass7','ins5','ins6','ins16','ins19','set8','set9','set10','set11','set12','set14','set15',
     'luo1','qian1','qing1','qing2','xiang8','zhuo2','jia1','wen1','xi1'].map(id=>'./assets/'+id+'.webp'),
 // Both renderers share these road textures. Route 5 uses the upper
 // Tai Mo Shan card. Car IDs 0–9 use the original versioned preview URLs.
 ...['trees','sky0','sky1','sky2','sky3','terrain0','terrain1','terrain2','terrain3','drive28']
   .map(id=>'./assets/'+id+'.webp'),
 ...['mo10full','mo10town','mo10upper',...[0,1,2,3,4,6,7,8,9,10,11,12].map(n=>'course9'+n)]
   .flatMap(id=>['d','n'].map(light=>'./assets/'+id+light+'.webp')),
 ...Array.from({length:30},(_,n)=>'./assets/model'+n+'.webp'+(n<10?'?v=32.0':'')),
 // Install the exact URLs requested by the rival notes, cups and tour.
 // Sector cards cover both directions, including the short upper road (5).
 ...Array.from({length:10},(_,n)=>'./assets/rival'+n+'.webp?v=32.0'),
 ...Array.from({length:13},(_,n)=>'./assets/sector'+n)
   .flatMap(stem=>[stem+'f.webp',stem+'r.webp']),
 // Cold-start scenic stops and earned album photos can be opened without
 // first driving the road or having unlocked them on the current device.
 ...Array.from({length:8},(_,n)=>'./assets/spot31-'+n+'.webp'),
 ...['sen1','qiao1','wen45','jia45','qing45','qiao45'].map(id=>'./assets/'+id+'.webp'),
 './assets/spots68.webp?v=75.0','./assets/sunday607.webp','./assets/ken43.webp','./assets/ting6.webp',
 ...['sen','qian','xi','luo','qing','xiang','ting','jia','pei','wen','de','zhuo','qiao','ken']
   .flatMap(id=>[0,1].map(n=>'./assets/'+id+'-day'+n+'.webp')),
 ...['xiang','ting','jia','qiao','qing','wen'].map(id=>'./assets/'+id+'-day2.webp'),
 ...['xiang','ting'].flatMap(id=>[0,1,2].map(n=>'./assets/'+id+'-date'+n+'.webp')),
 './assets/ting-radio.webp','./assets/crew-radio.webp',
 ...['qing','luo','sen','xi','qian'].map(id=>`./assets/${id}0.webp`),
 './assets/meeting43.webp','./assets/model0.webp','./assets/model1.webp',
 './assets/xiang0.webp','./assets/ting0.webp','./assets/zhuo0.webp','./assets/jia0.webp','./assets/pei0.webp','./assets/qiao0.webp','./assets/wen0.webp','./assets/de0.webp','./assets/workshop.webp','./assets/race.ttf',
 ...['boot','pwa','story-script','prologue','homecoming','story','mail','bonds-data','bonds','songs','soundtrack','saves','wardrobe','race-radio','side-stories','garage-book','tandem','road-test','finish-replay','start','night']
  .map(name=>`./${name}.js?v=${VERSION}`),
 ...['night','story','soundtrack','bonds','return','wardrobe','race-radio','side-stories','garage-book','screens','tandem','road-test','finish-replay']
  .map(name=>`./${name}.css?v=${VERSION}`)
];

// R71: Only a complete, version-checked set of scripts and driving textures
// can replace the working shell. Artwork can be repaired independently.
const pending71='./__missing-art-71';
const art71=url=>/\.webp(?:\?|$)/.test(url)&&!/^\.\/assets\/(?:hero|logo|trees|sky\d|terrain\d|drive28)\./.test(url);
async function load71(cache,urls){
 const missing=[];
 let first=0;
 async function next(){
  while(first<urls.length){
   const url=urls[first++];
   try{await cache.addAll([url])}catch{missing.push(url)}
  }
 }
 await Promise.all(Array.from({length:Math.min(6,urls.length)},next));
 if(missing.length)await cache.put(pending71,new Response(JSON.stringify(missing)));
 else if(cache.delete)await cache.delete(pending71);
 return missing.length
}
async function installShell(){
 // A fresh worker can still see the previous release in the HTTP cache.
 // Never replace the working offline copy with HTML for a different bundle.
 const page=await fetch(`./index.html?v=${VERSION}`,{cache:'reload'});
 if(!page.ok||!(await page.clone().text()).includes(`"./night.js?v=${VERSION}"`)){
  throw Error('Offline page and game version differ')
 }
 const cache=await caches.open(SHELL);
 const essential=CORE.filter(u=>!art71(u));
 for(let i=0;i<essential.length;i+=8)await cache.addAll(essential.slice(i,i+8));
 await load71(cache,CORE.filter(art71));
 await cache.put('./index.html',page.clone());
 await cache.put('./',page);
 await self.skipWaiting()
}
self.addEventListener('install',event=>event.waitUntil(installShell()));

self.addEventListener('activate',event=>{
 event.waitUntil(Promise.all([
  caches.keys().then(keys=>Promise.all(keys
   .filter(key=>key.startsWith('night-pass-')&&key!==SHELL&&key!==RUNTIME&&key!==MUSIC75)
   .map(key=>caches.delete(key)))),
  self.clients.claim()
 ]))
});

let repairing71;
async function repair71(){
 const cache=await caches.open(SHELL),entry=await cache.match(pending71);
 if(!entry)return;
 const keys=await entry.json();
 const left=await load71(cache,keys.filter(url=>CORE.includes(url)&&art71(url)));
 const pages=await self.clients.matchAll({type:'window'});
 for(const page of pages)page.postMessage({type:'np-art71',left})
}
self.addEventListener('message',event=>{
 if(event.data?.type!=='np-repair71')return;
 repairing71??=repair71().finally(()=>{repairing71=null});
 event.waitUntil(repairing71)
});
async function navigation(request){
 // The comparison is a separate document. Its query only selects a view.
 const gallery=new URL(request.url).pathname.endsWith('/compare.html');
 const target=gallery?'./compare.html':'./index.html';
 try{
  const response=await fetch(request);
  if(response.status>=500||response.status===408){
   const copy=await caches.match(target);
   if(copy)return copy
  }
  if(response.ok){
   try{await (await caches.open(RUNTIME)).put(target,response.clone())}catch{}
  }
  return response
 }catch{
  if(gallery)return (await caches.match(target))||Response.error();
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

// Only the player's download action can save music. Normal playback never
// enters asset() or navigation(), even when the server sends a full 200.
function isMusic75(url){
 const scope=self.registration?.scope;
 return /\/assets\/music\/[^/]+\.mp3$/i.test(url.pathname)&&
  (!scope||url.pathname.startsWith(new URL('./assets/music/',scope).pathname))
}
function range75(value,length){
 // Ignore unsupported units and multipart requests. A full 200 is playable
 // offline without manufacturing a multipart response or dropping ranges.
 if(!value||!/^\s*bytes\b/i.test(value)||value.includes(','))return null;
 const match=/^\s*bytes\s*=\s*(\d*)-(\d*)\s*$/i.exec(value);
 if(!match||!(match[1]||match[2]))return false;
 const start=match[1]?Number(match[1]):Math.max(0,length-Number(match[2]));
 const end=match[1]&&match[2]?Math.min(length-1,Number(match[2])):length-1;
 return start<=end?[start,end]:false
}
async function music75(request,url){
 try{
  // The download key has no Range header or query. Search only this cache,
  // never a stale runtime copy. A miss must not even open an empty cache.
  const saved=await caches.match(url.origin+url.pathname,{cacheName:MUSIC75,ignoreVary:true});
  if(saved?.status===200&&!saved.headers.has('Content-Range')&&
    !/^text\//i.test(saved.headers.get('Content-Type')||'')){
   // Blob.slice avoids copying the entire track into a JS array for a seek.
   const file=await saved.blob(),n=file.size;
   const expected=saved.headers.get('Content-Length');
   if(n&&(expected===null||saved.headers.has('Content-Encoding')||Number(expected)===n)){
    const headers=new Headers({'Content-Type':'audio/mpeg','Accept-Ranges':'bytes'});
    for(const k of ['ETag','Last-Modified'])if(saved.headers.has(k))headers.set(k,saved.headers.get(k));
    const check=request.headers.get('If-Range');
    const valid=!check||(!/^W\//i.test(check)&&(check===headers.get('ETag')||check===headers.get('Last-Modified')));
    const span=valid?range75(request.headers.get('Range'),n):null;
    if(span===false){
     headers.set('Content-Range','bytes */'+n);
     headers.set('Content-Length','0');
     return new Response(null,{status:416,headers})
    }
    if(span){
     const [first,last]=span;
     headers.set('Content-Range','bytes '+first+'-'+last+'/'+n);
     headers.set('Content-Length',String(last-first+1));
     return new Response(file.slice(first,last+1),{status:206,headers})
    }
    headers.set('Content-Length',String(n));
    return new Response(file,{status:200,headers})
   }
  }
 }catch{/* Denied storage or an unreadable download must not prevent streaming. */}
 // Forward the original Range, status, headers and stream on every miss.
 try{return await fetch(request)}catch{return Response.error()}
}

self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==location.origin)return;
 if(isMusic75(url))return event.respondWith(music75(request,url));
 if(request.mode==='navigate')return event.respondWith(navigation(request));
 event.respondWith(asset(request))
});
