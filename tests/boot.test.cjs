// Exercise the generated pages, not a second copy of the startup sequence.
const {test}=require('node:test');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {createHash}=require('node:crypto');
const {build,scripts,sheets}=require('../tools/pack925.cjs');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html=read('index.html'),kit=read('kit925.js');
const embedded=page=>page.match(/<script id="loader925">([\s\S]*?)<\/script>/)[1];
test('both loaders match source and the CSP allows only the expected inline hash',()=>{
 for(const [file,data] of Object.entries(build()))assert.equal(read(file)===data,true,file+' must be regenerated');
 for(const file of ['index.html','race.html']){
  const page=read(file),text=embedded(page);
  assert.equal(text,'\n'+read('boot.js'));
  const hash=createHash('sha256').update(text).digest('base64');
  assert.equal(page.match(/script-src ([^;]+)/)[1],"'self' 'sha256-"+hash+"'");
  assert.match(page,/id="bundle47"[^>]*href=".\/night\.js\?v=/);
  assert.doesNotMatch(page,/<script[^>]+src="[^"]*night\.js/);
  assert.match(page,/<script src="\.\/pwa\.js\?v=[\d.]+" async>/);
 }
 assert.equal(scripts.length,25);
 assert.equal(sheets.length,22);
 for(const css of ['kit925.css','board.css'])assert(read(css).includes(read('menu.css')));
});
async function boot(problem=''){
 const original='https://example.test/game/?hub=story#invite=fixture';
 const listeners=new Map(),taps=[],requests=[];
 let hidden=false,reloads=0,painted=false,engine=0;
 const card={dataset:{},querySelector:()=>({}),remove(){hidden=true}};
 const retry={dataset:{},addEventListener:(_,fn)=>taps.push(fn)};
 const elements={boot47:card,bootRetry47:retry};
 for(const m of html.matchAll(/<link id="(\w+)"[^>]*href="([^"]+)"/g))elements[m[1]]={href:new URL(m[2],original).href};
 const location={href:original,reload(){assert.equal(location.href,original);reloads++}};
 const history={replaceState(s,t,url){location.href=url}};
 const window={addEventListener:(kind,fn)=>listeners.set(kind,fn),removeEventListener:kind=>listeners.delete(kind),dispatchEvent(){}};
 const document={
  addEventListener(){},
  getElementById:id=>elements[id],
  createElement:kind=>({kind,dataset:{},remove(){}}),
  head:{append(el){
   const file=new URL(el.href||el.src).pathname.split('/').pop();
   requests.push(file);
   if(el.kind==='link'){
    // DOMContentLoaded precedes this event on the affected browser.
    setImmediate(()=>{
     assert.equal(engine,0);assert(!hidden);if(!problem)assert(!('error' in card.dataset));
     if(problem==='broken-css')return el.onerror({type:'error'});
     painted=problem!=='empty-css';el.onload({type:'load'})
    });
    return
   }
   if(file==='kit925.js'){
    if(problem==='kit925.js')return el.onerror({type:'error'});
    const source=scripts.includes(problem)?kit.replace(read(problem+'.js'),''):kit;
    try{vm.runInContext(source,ctx)}catch{listeners.get('error')({filename:el.src})}
   }else{
    assert.equal(file,'night.js');assert(painted);
    if(problem==='night.js')return el.onerror({type:'error'});
    if(problem!=='empty-js'){
     engine++;window.npGameStarted925=true;window.nightPassBack=()=>{};
     if(problem==='crash'){
      location.href=original.split('#')[0];listeners.get('error')({filename:el.src})
     }else window.npGameReady925=true
    }
   }
   el.onload({type:'load'})
  }}
 };
 const ctx=vm.createContext({document,location,history,window,navigator:{onLine:true},URL,Event,
  getComputedStyle:()=>({getPropertyValue:()=>painted?'ready':''}),
  setTimeout:(fn,ms)=>ms<30000?setImmediate(fn):null,clearTimeout:clearImmediate});
 vm.runInContext(embedded(html),ctx);
 for(let i=0;i<160&&!hidden&&!card.dataset.error;i++)await new Promise(ok=>setImmediate(ok));
 await new Promise(ok=>setImmediate(ok));
 assert.equal(hidden,!problem,problem);assert.equal(taps.length,1);
 if(!problem){assert.equal(engine,1);assert.deepEqual(requests,['kit925.css','kit925.js','night.js']);return}
 assert(card.dataset.error,problem);
 if(scripts.includes(problem)||problem.includes('css')||problem==='kit925.js')assert(!requests.includes('night.js'));
 if(problem==='crash')assert.equal(engine,1);
 for(const file of new Set(requests))assert(requests.filter(v=>v===file).length<=3);
 taps[0]({preventDefault(){}});assert.equal(reloads,1)
}
test('the main program waits for applied styles and starts once without the optional PWA helper',()=>boot());
test('no missing module may consume an invitation or start a partial game',async()=>{
 for(const problem of scripts)await boot(problem)
});
test('resource errors, invalid content and execution failures retain the original private URL for retry',async()=>{
 for(const problem of ['kit925.js','night.js','broken-css','empty-css','empty-js','crash'])await boot(problem)
});
