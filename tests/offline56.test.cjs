// Exercise the same loader and retry path used by the 00 reel, without a network.
const assert = require('node:assert/strict');
const {test} = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = ['story-script.js','prologue.js','story.js']
  .map(file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8')).join('\n');
const flush = ()=>new Promise(resolve=>setImmediate(resolve));

function setup(missing) {
  const requests=[];
  class Image {
    async decode() {
      requests.push(this.src);
      if(missing.has(this.src))throw Error('uncached');
    }
  }
  const controls={inert:false}, retry={}, status={};
  const node={
    isConnected:true, dataset:{}, classList:{add(){},toggle(){}},
    focus(){}, setAttribute(){}, insertBefore(){}, remove(){},
    querySelector(){return node}, querySelectorAll(){return [controls]},
    append(gate){this.gate=gate}
  };
  retry.focus=()=>{};
  const document={createElement:()=>({
    ...node,querySelector:selector=>selector==='p'?status:retry,
    remove(){delete node.gate}
  })};
  const [story,ch]=vm.runInNewContext(source+'\n;[NightStory,NightPrologue.reel]',{
    document,Image,matchMedia:()=>({matches:false}),navigator:{onLine:false},window:{}
  });
  const reel=story.mount(node,ch,'pre',ch.pre,false,{},2,undefined,false,true);
  return {reel,node,requests,controls,retry,status};
}

test('uncached first image holds 00 until retry succeeds, reusing already available art',async()=>{
  const first='./assets/prologue34-0.webp', missing=new Set([first]);
  const {reel,node,retry,controls,requests}=setup(missing);
  let advanced=false;
  const shot=reel.prepare(0).then(()=>{advanced=true});
  await flush();
  assert.equal(advanced,false);
  assert.match(node.gate.innerHTML,/data-film="back"/);
  assert.equal(controls.inert,true);
  retry.onclick();
  await flush();
  assert.equal(advanced,false);
  assert.equal(retry.disabled,false);
  missing.clear();
  retry.onclick();
  await shot;
  assert.equal(advanced,true);
  assert.equal(node.gate,undefined);
  assert.equal(controls.inert,false);
  assert.equal(requests.filter(url=>url===first).length,3);
  await reel.prepare(0);
  assert.equal(requests.filter(url=>url===first).length,3);
});

test('a missing 阿婷 reaction blocks frame 4 only, never the earlier preloads',async()=>{
  const missing=new Set(['./assets/ting1.webp']);
  const {reel,node,retry,status}=setup(missing);
  for(let i=0;i<3;i++)await reel.prepare(i);
  assert.equal(node.gate,undefined);
  const fourth=reel.prepare(3);
  await flush();
  assert.match(status.textContent,/第 4 鏡/);
  missing.clear();
  retry.onclick();
  await fourth;
  for(let i=4;i<23;i++)await reel.prepare(i);
  assert.equal(node.gate,undefined);
});
