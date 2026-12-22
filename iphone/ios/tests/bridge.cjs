// Exercise the iOS document-start adapter with a simulated channel.
// There is no actual device, WebKit process or outbound fetch in this test.
'use strict';
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const {webcrypto, createHash} = require('node:crypto');
const code = fs.readFileSync(path.join(__dirname,'../NightPass/host.js'),'utf8');
const fixtures = [];
let clicked=0, next;
const port = {async postMessage(msg){
  fixtures.push(msg);
  switch(msg.type){
    case 'post':
      if (msg.path.endsWith('/state')) return new Promise(resolve=>next=resolve);
      return {status:200, text:'{"ok":true}'};
    case 'cancel': next({status:200,text:'{}'});return true;
    case 'sha256': return createHash('sha256').update(Buffer.from(msg.data,'base64')).digest('base64');
    case 'share': return true;
    case 'haptic': return true;
    default:throw Error('unknown call');
  }
}};
class HTMLAnchorElement{click(){clicked++}}
class FileReader{readAsDataURL(blob){blob.arrayBuffer().then(buf=>{
  this.result='data:'+blob.type+';base64,'+Buffer.from(buf).toString('base64');this.onload();
})}}
let css;
const listeners={};
const document={addEventListener:(kind,cb)=>listeners[kind]=cb,createElement:()=>({}),head:{append:style=>css=style.textContent}};
const ctx={webKit:null,webkit:{messageHandlers:{nightPass:port}},crypto:{getRandomValues:webcrypto.getRandomValues.bind(webcrypto)},
 location:new URL('nightpass://localhost/index.html'),fetch:async url=>{
   if(String(url).startsWith('blob:'))return new Response(new Blob(['{"v":1}'],{type:'application/json'}));
   throw Error('Network disabled');
 },alert:m=>assert.fail(m), document, Blob, Request, Response, Headers, URL, atob, DOMException, HTMLAnchorElement, FileReader,console};
ctx.window=ctx.top=ctx;
const run=vm.createContext(ctx);
vm.runInContext(code,run);
(async()=>{
 const base='https://ioorldngfyihbylocaok.supabase.co/functions/v1/';
 const body=JSON.stringify({course:20});
 const init={method:'POST',headers:{authorization:'Bearer '+'b'.repeat(64)},body};
 const res=await ctx.fetch(base+'np99-guest/board',init);
 assert((await res.json()).ok);
 assert.equal(fixtures[0].auth,init.headers.authorization);
 assert.equal(fixtures[0].path,'np99-guest/board');
 assert.equal(fixtures[0].body,body);
 await assert.rejects(ctx.fetch('https://example.invalid/',init),/Blocked/);
 await assert.rejects(ctx.fetch(base+'np99-account/login'),/Blocked/);
 const c=new AbortController;
 const pending=ctx.fetch(base+'np99-account/state',{...init,signal:c.signal});
 c.abort();await assert.rejects(pending,e=>e.name==='AbortError');
 assert.equal(fixtures[1].ticket,fixtures[2].ticket);
 const data=new TextEncoder().encode('night-pass/922/test');
 const digest=await ctx.crypto.subtle.digest('SHA-256',data);
 assert.equal(Buffer.from(digest).toString('hex'),createHash('sha256').update(data).digest('hex'));
 const a=new HTMLAnchorElement;
 a.download='NightPass-2099-01-01-12345.json';a.href='blob:nightpass://localhost/random';a.click();
 for(let turn=0; turn<30 && fixtures.at(-1).type!=='share'; turn++) await new Promise(ok=>setTimeout(ok,5));
 assert.equal(fixtures.at(-1).type,'share');
 assert.equal(Buffer.from(fixtures.at(-1).data,'base64').toString(),'{"v":1}');
 a.download='NightPass-Finish-2-100.jpg';a.href='data:image/jpeg;base64,/9j/';a.click();
 assert.equal(fixtures.at(-1).name,a.download);
 a.download='bad.bin';a.click();assert.equal(clicked,1);
 listeners.DOMContentLoaded();assert.match(css,/data-a="full"/);
 assert.ok(css.includes('.book80 .spread80') && ['left','right'].every(side=>css.includes('safe-area-inset-'+side)));
 console.log('PASS iOS JS bridge / local SHA / save + photo export / cancellation / fullscreen control');
})().catch(e=>{console.error(e);process.exitCode=1});
