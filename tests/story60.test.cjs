const assert=require('node:assert/strict');
const {test}=require('node:test');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=['prologue.js','story-script.js','story.js']
 .map(name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8')).join('\n');
const flush=()=>new Promise(resolve=>setImmediate(resolve));

function fixture(title,part,lines,blocked){
 const missing=new Set(blocked),requests=[],controls={inert:false};
 class Image{
  async decode(){
   requests.push(this.src);
   if(missing.has(this.src))throw Error('offline');
   this.naturalWidth=480
  }
 }
 const fields={};
 const film={
  isConnected:true,classList:{add(){},toggle(){}},setAttribute(){},insertBefore(){},
  querySelector(){return film},querySelectorAll(){return [controls]},
  append(node){this.gate=node}
 };
 const document={createElement:()=>({
  dataset:{},setAttribute(){},remove(){delete film.gate},
  querySelector(key){return fields[key]??={focus(){}}}
 })};
 const story=vm.runInNewContext(source+'\nNightStory',{document,Image,window:{},matchMedia:()=>({matches:true})});
 const reel=story.mount(film,{title,[part]:lines},part,lines,false,{},2);
 async function click(key){
  let stopped=false;
  fields[key].onclick({stopPropagation(){stopped=true}});
  assert(stopped,'the film must not also receive the click and advance');
  await flush()
 }
 return {reel,missing,film,controls,fields,requests,click}
}

test('CH07 missing 阿婷 holds the current frame, not its preload, and retries without losing a line',async()=>{
 const lines=[{},{},{who:'阿婷',words:'等我幫你擋風。'},{who:'阿翔'}];
 const {reel,missing,film,controls,fields,requests,click}=fixture('留盞燈','pre',lines,['./assets/ting6.webp']);
 await reel.prepare(1);
 assert(!film.gate);
 let drawn=false;
 const frame=reel.prepare(2).then(()=>{drawn=true});
 await flush();
 assert(!drawn&&controls.inert);
 assert.match(fields.p.textContent,/第 3 鏡/);
 assert.equal(fields.small.textContent,'留盞燈');
 assert.match(film.gate.innerHTML,/data-film="back"/);
 await click('.retry56');
 assert(!drawn&&!fields['.retry56'].disabled);
 missing.clear();
 await click('.retry56');
 await frame;
 assert(!film.gate&&!controls.inert);
 assert.equal(requests.filter(url=>url==='./assets/xiang0.webp').length,1);
 assert.match(reel.layers(2,lines[2]),/ting6\.webp/);
 assert.equal(lines[2].words,'等我幫你擋風。')
});

test('both later seasons offer text for missing art and restore the original shot on reconnection',async()=>{
 for(const [title,actor,file] of [['逢星期三','卓仔','zhuo1'],['畢業相','阿熙','xi1']]){
  const lines=[{},{who:actor,words:'你返嚟喇。'},{}];
  const {reel,missing,film,controls,click}=fixture(title,'post',lines,['./assets/'+file+'.webp']);
  const frame=reel.prepare(1);
  await flush();
  assert.match(film.gate.innerHTML,/以文字繼續/);
  await click('.text60');
  await frame;
  assert(!film.gate&&!controls.inert);
  assert.match(reel.layers(1,lines[1]),/文字播放/);
  assert.match(reel.layers(1,lines[1]),/plate29/);
  assert.doesNotMatch(reel.layers(1,lines[1]),/<img/);
  await reel.prepare(1);
  assert(!film.gate);
  missing.clear();
  await reel.prepare(1);
  assert(reel.layers(1,lines[1]).includes(file+'.webp'))
 }
});

test('a hidden listener does not block a close-up',async()=>{
 const lines=[{},{},{},{},{who:'阿婷'}];
 const {reel,film}=fixture('留盞燈','pre',lines,['./assets/xiang5.webp']);
 await reel.prepare(4);
 assert(!film.gate);
 assert.match(reel.layers(4,lines[4]),/single29/);
 assert.doesNotMatch(reel.layers(4,lines[4]),/xiang5/)
});
