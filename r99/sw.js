const CACHE_PREFIX='np92-static:'+self.registration.scope+':';
const VERSION='99.0';
const SHELL=CACHE_PREFIX+VERSION;
const RUNTIME=CACHE_PREFIX+"runtime-"+VERSION;
const MUSIC75='night-pass-music-99';
const CORE=[
 ...['reveal', 'promise', 'morning', 'open', 'fix', 'mentor', 'twentyfive', 'supper', 'radio', 'shutter', 'shadow', 'duel', 'rain', 'engine', 'flag', 'test', 'harbour', 'key', 'van', 'euro', 'respect', 'old', 'alley', 'mist', 'notes', 'torch', 'finish', 'ting', 'man', 'snow', 'viv', 'fish', 'lam'].map(id=>'./assets/np91/'+id+'.webp'),
 './manifest.webmanifest','./np.svg',
 './icons/icon-192.png','./icons/icon-512.png',
 './icons/maskable-192.png','./icons/maskable-512.png',
 './icons/apple-touch-icon.png','./assets/np80/cg07.webp','./assets/logo.webp',
 './assets/np90/family.webp','./assets/np90/timer.webp','./assets/np90/dash.webp',
 ...['sho','ting','man','snow','viv','fish','lam','tak','ken','fire','jason','bin','dad','lei']
   .flatMap(id=>[
     ...['serious','smile'].map(a=>'./assets/np85/icons/'+id+'-'+a+'.webp'),
     ...['hero','alt','casual'].map(a=>'./assets/np80/'+id+'/'+a+'.webp'),
     ...['smile','serious','angry','worry','blink'].map(a=>'./assets/np85/mood/'+id+'-'+a+'.webp'),
     ...['hero','alt'].map(a=>'./assets/np80/dialogue/'+id+'/'+a+'.webp')
   ]),
 ...['rain','perfect','cinema-door','cinema-belt','cinema-key','cinema-needle',
    'date-ting','date-man','date-snow','date-fish','date-lam','date-viv'].map(id=>'./assets/np85/'+id+'.webp'),
 ...['sho','ting','man','snow','fish','ken','bin','lam','viv'].map(id=>'./assets/np80/dialogue/'+id+'/casual.webp'),
 ...[...Array.from({length:22},(_,n)=>'cg'+String(n).padStart(2,'0')).filter(id=>id!=='cg07'),
     'cg10film','cg10gift','cg21end','cg20ting','cg20man','cg20snow','cg20viv','core','team'].map(a=>'./assets/np80/'+a+'.webp'+(/^cg(?:01|02|04|06|1[0-6]|20ting)$/.test(a)?'?v=80.1':'')),
 ...['station80','nightclub80','set0','set1','set2','set3','set4','set5','set6','set7','set13','set15','garage44','frame23','frame31','ins7','ins10','ins17','ins18',
     'pass0','pass1','pass2','pass3','pass4','pass5','pass6','pass7'].map(id=>'./assets/'+id+'.webp'),
 // Both renderers share these road textures. Route 5 uses the upper
 // Tai Mo Shan card. Car IDs 0–9 use the original versioned preview URLs.
 ...['trees','sky0','sky1','sky2','sky3','terrain0','terrain1','terrain2','terrain3','drive28']
   .map(id=>'./assets/'+id+'.webp'),
 ...['mo10full','mo10town','mo10upper',...[0,1,2,3,4,6,7,8,9,10,11,12].map(n=>'course9'+n)]
   .flatMap(id=>['d','n'].map(light=>'./assets/'+id+light+'.webp')),
 ...Array.from({length:30},(_,n)=>'./assets/model'+n+'.webp'+(n<10?'?v=32.0':'')),
 // Install the exact URLs requested by the rival notes, cups and tour.
 // Sector cards cover both directions, including the short upper road (5).

 ...Array.from({length:13},(_,n)=>'./assets/sector'+n)
   .flatMap(stem=>[stem+'f.webp',stem+'r.webp']),
 // Cold-start scenic stops and earned album photos can be opened without
 // first driving the road or having unlocked them on the current device.
 ...Array.from({length:8},(_,n)=>'./assets/spot31-'+n+'.webp'),
 './assets/spots68.webp?v=80.0','./assets/sunday607.webp','./assets/model0.webp','./assets/model1.webp','./assets/workshop.webp','./assets/race.ttf',
 // Match the bundled entry points exactly. Source modules remain in the
 // repository for editing and do not need separate requests at install.
 ...['pwa.js','kit925.js','kit925.css','night.js']
  .map(name=>`./${name}?v=${VERSION}`)
];

// R71: Only a complete, version-checked set of scripts and driving textures
// can replace the working shell. Artwork can be repaired independently.
const pending71='./__missing-art-71';
const art71=url=>/\.webp(?:\?|$)/.test(url)&&!/^\.\/assets\/(?:hero|logo|trees|sky\d|terrain\d|drive28)\./.test(url);
// CORE lists all URLs the game can use. Install just one copy per identical
// pair. The tests compare the actual bytes on disk before every release.
const twins90=new Map([
 ...['sho','ting','man','snow','viv','fish','lam','tak','ken','fire','jason','bin','dad','lei'].map(id=>[
  './assets/np80/dialogue/'+id+'/hero.webp',
  './assets/np85/mood/'+id+(['sho','ting','snow','fish','fire','dad'].includes(id)?'-smile':'-serious')+'.webp'
 ]),
 ...[0,1].map(n=>['./assets/model'+n+'.webp?v=32.0','./assets/model'+n+'.webp'])
]);
const aliases90=new Map([...twins90].map(([one,two])=>[two,one]));
const shell90=CORE.filter(url=>!aliases90.has(url));
function twin90(url){
 const scope=self.registration?.scope;
 if(!scope||!url.startsWith(scope))return;
 const key='./'+url.slice(scope.length);
 return aliases90.get(key)||twins90.get(key)
}
// Only carry artwork from known R85 and R90 installers, never the runtime cache,
// scripts, mutable backgrounds or another site's cache on the same origin.
// The R80/R85 packs have immutable names. Revised plates have versioned URLs.
async function carry90(previous,cache,url){
 if(!previous||!/^\.\/assets\/(?:np(?:8[05]|90)\/|[^?]+\.webp\?v=)/.test(url))return false;
 try{
  const item=await previous.match(url);
  if(item?.status!==200||item.type!=='basic'||item.url!==new URL(url,self.registration.scope).href||
   !/^image\/webp\b/i.test(item.headers.get('Content-Type')))return false;
  const data=new DataView(await item.clone().arrayBuffer());
  if(data.byteLength<20||data.getUint32(0)!==0x52494646||data.getUint32(8)!==0x57454250||
   data.getUint32(4,true)+8!==data.byteLength)return false;
  await cache.put(url,item);
  return true
 }catch{return false}
}
async function load71(cache,urls,previous){
 const missing=[];
 let first=0;
 async function next(){
  while(first<urls.length){
   const url=urls[first++];
   if(await carry90(previous,cache,url))continue;
   try{await cache.addAll([url])}catch{
    // A CDN may have one of the pair before the other. Both spellings
    // remain routable. If both fail the repair queue carries one key.
    const alt=twins90.get(url);
    if(alt)try{await cache.addAll([alt]);continue}catch{}
    missing.push(url)
   }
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
 const essential=shell90.filter(u=>!art71(u));
 for(let i=0;i<essential.length;i+=8)await cache.addAll(essential.slice(i,i+8));
 let previous;
 try{
  const known=await caches.keys();
  const last=['night-pass-90.0','night-pass-85.0'].find(k=>known.includes(k));
  if(last)previous=await caches.open(last)
 }catch{}
 await load71(cache,shell90.filter(art71),previous);
 await cache.put('./index.html',page.clone());
 await cache.put('./',page);
 await self.skipWaiting()
}
self.addEventListener('install',event=>event.waitUntil(installShell()));

self.addEventListener('activate',event=>{
 event.waitUntil(Promise.all([
  caches.keys().then(keys=>Promise.all(keys
   .filter(key=>key.startsWith(CACHE_PREFIX)&&key!==SHELL&&key!==RUNTIME&&key!==MUSIC75)
   .map(key=>caches.delete(key)))),
  self.clients.claim()
 ]))
});

let repairing71;
async function repair71(){
 const cache=await caches.open(SHELL),entry=await cache.match(pending71);
 if(!entry)return;
 const keys=await entry.json();
 const left=await load71(cache,keys.filter(url=>shell90.includes(url)&&art71(url)));
 const pages=await self.clients.matchAll({type:'window'});
 for(const page of pages)page.postMessage({type:'np-art71',left})
}
self.addEventListener('message',event=>{
 if(event.data?.type!=='np-repair71')return;
 repairing71??=repair71().finally(()=>{repairing71=null});
 event.waitUntil(repairing71)
});
const onlineOnly=new Set(["board.css","board.js","guest.js","race.css","race.js","world.html","race.html"].map(f=>new URL(f,self.registration.scope).pathname));
// A failed or stalled cache lookup should not block a working connection.
// Handle each store separately so a runtime copy still works offline.
async function read925(lookup){
 let timer;
 try{
  const limit=new Promise(resolve=>{timer=globalThis.setTimeout?.(resolve,1000)});
  return await Promise.race([lookup(),limit])
 }catch{}
 finally{globalThis.clearTimeout?.(timer)}
}
async function currentCache(key){
 return (await read925(()=>caches.match(key,{cacheName:SHELL})))||
  read925(()=>caches.match(key,{cacheName:RUNTIME}))
}
// Return network responses immediately. Cache Storage may also be stalled
// when a page or script is written, and the browser can stream it meanwhile.
function remember925(event,key,response){
 try{
  const copy=response.clone();
  const write=caches.open(RUNTIME).then(cache=>cache.put(key,copy)).catch(()=>{});
  event?.waitUntil?.(write)
 }catch{}
}
async function navigation(request,event){
 // The comparison is a separate document. Its query only selects a view.
 const gallery=new URL(request.url).pathname.endsWith('/compare.html');
 const target=gallery?'./compare.html':'./index.html';
 try{
  const response=await fetch(request);
  if(response.status>=500||response.status===408){
   const copy=await currentCache(target);
   if(copy)return copy
  }
  if(response.ok)remember925(event,target,response);
  return response
 }catch{
  if(gallery)return (await currentCache(target))||Response.error();
  return (await currentCache('./index.html'))||(await currentCache('./'))||Response.error()
 }
}

async function asset(request,event){
 const refresh=request.cache==='reload'&&/\.(?:js|css)(?:\?|$)/.test(request.url);
 if(!refresh){
  const cached=await currentCache(request);
  if(cached)return cached;
  const alternate=twin90(request.url);
  if(alternate){
   const copy=await currentCache(alternate);
   if(copy)return copy
  }
 }
 let response;
 try{response=await fetch(request)}
 catch(error){
  if(refresh){
   const cached=await currentCache(request);
   if(cached)return cached
  }
  throw error
 }
 if(refresh&&(response.status>=500||response.status===408))return (await currentCache(request))||response;
 // Browsers reject status-206 responses in Cache Storage. Opening48.mp4 may
 // use byte ranges, so a cache miss must still return the playable response.
 if(response.status===200&&response.type==='basic')remember925(event,request,response);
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
 if(url.origin!==location.origin||!url.href.startsWith(self.registration.scope)||onlineOnly.has(url.pathname))return;
 if(request.mode==='navigate'&&!isMusic75(url)&&!['./','./index.html','./compare.html'].some(name=>url.pathname===new URL(name,self.registration.scope).pathname))return;
 // A boot retry must reach the network even if the original response was
 // truncated. Do not store per-attempt URLs in the runtime cache.
 if(/\.(?:js|css)$/.test(url.pathname)&&(url.searchParams.has('retry925')||request.cache==='no-store'))return;
 if(isMusic75(url))return event.respondWith(music75(request,url));
 if(request.mode==='navigate')return event.respondWith(navigation(request,event));
 event.respondWith(asset(request,event))
});
