// Execute the actual deferred scripts in document order. The game must not
// launch with a dependency missing, even on a direct invite or chapter link.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html=read('index.html');
const tags=Array.from(html.matchAll(/<script src="\.\/([^?"]+)\?[^"]+"( defer)?>/g));
const files=tags.sort((a,b)=>Number(!!a[2])-Number(!!b[2])).map(m=>m[1]);
assert.equal(files[0],'boot.js');
const src=html.match(/id="bundle47"[^>]*href="([^"]+)"/)[1];
assert.match(src,/night\.js\?v=/);
assert(!files.includes('night.js'));
assert(files.includes('boot.js')&&files.includes('start.js'));
assert(files.includes('pwa.js'));
function boot(failure){
 const original='https://example.test/game/?hub=story#invite=fixture';
 let ready,crash,script,hidden=false,reloads=0;
 const taps=[];
 const card={dataset:{},querySelector:()=>({}),remove(){hidden=true}};
 const retry={dataset:{},closest:()=>card,addEventListener:(kind,fn)=>taps.push(fn)};
 const document={
  getElementById:id=>({boot47:card,bootRetry47:retry,bundle47:{href:src}})[id],
  addEventListener:(kind,fn)=>{if(kind==='DOMContentLoaded')ready=fn},
  querySelectorAll:()=>[{sheet:{get cssRules(){
   if(failure==='broken-css')throw Error('Blocked sheet');
   return failure==='empty-css'?[]:[{}]
  }}}],
  createElement:()=>({}),head:{append(el){assert(!script);script=el}}
 };
 const location={href:original,reload(){assert.equal(location.href,original);reloads++}};
 const history={replaceState(s,t,url){location.href=url}};
 const window={addEventListener:(kind,fn)=>{crash=fn},removeEventListener(){}};
 const ctx=vm.createContext({document,location,history,window});
 for(const file of files)if(file!==failure)vm.runInContext(read(file),ctx,{filename:file});
 ready?.();
 if(files.includes(failure)||failure.endsWith('-css'))assert(!script);
 else{
  assert.equal(script.src,src);
  if(failure==='night.js')script.onerror({type:'error'});
  else{
   if(failure!=='empty-js')window.nightPassBack=()=>{};
   if(failure==='crash'){location.href=original.split('#')[0];crash({filename:src})}
   script.onload({type:'load'})
  }
 }
 assert.equal(hidden,!failure,failure);
 assert.equal(taps.length,1);
 if(failure){
  assert('error' in card.dataset,failure);
  taps[0]({preventDefault(){}});
  assert.equal(reloads,1)
 }
}
// Install support is intentionally optional; a blocked service-worker helper
// must never prevent the offline-capable game itself from starting.
for(const problem of ['',...files.filter(file=>file!=='pwa.js'),'night.js','broken-css','empty-css','empty-js','crash'])boot(problem);
console.log('PASS startup, missing dependencies, interrupted styles, retry and private URL preservation');
