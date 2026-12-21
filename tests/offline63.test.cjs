// Exercise real story generators and the install list together. A previously
// visited frame in the runtime cache must not make a cold-start test pass.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const core=vm.runInNewContext(read('sw.js').split('async function installShell')[0]+';CORE',{self:{registration:{scope:'https://example.test/night-pass/'}}});
const shell=new Set(core);
const game=read('night.js');
// Expose the real per-shot render helpers in this VM only. This exercises both
// layered staging and full-bleed art without installing a browser or DOM shim.
const scenes=read('scenes80.js').replace('return {chapters,play,art}',
 'return {chapters,play,art,questions,blocking,plate,img,sprite}');
const opening=read('start.js').replace('return {automatic,show}','return {automatic,show,cuts}');
const [story,intro,night,radio]=vm.runInNewContext([scenes,opening,read('night80.js'),read('race-radio.js'),
 ';[Scenes80,NightOpening48,Night80,NightRadio606]'].join('\n'));
function checkMarkup(markup,n){
 assert.doesNotMatch(markup,/undefined|\bnull\b/);
 const paths=[...markup.matchAll(/(?:src="|url\()([^")]+)[")]/g)];
 assert.ok(paths.length,'Missing image in '+n);
 for(const [,url] of paths)assert.ok(shell.has(url),n+' / '+url)
}
function check(ch){
 const rows=[...ch.pre,...(ch.relay?[ch.relay]:[]),...ch.post];
 for(const d of rows){
  const markup=story.img(story.plate(d))+story.blocking(ch.n,d);
  checkMarkup(markup,ch.title+' / '+d.shot)
 }
 return rows.length
}
test('The offline shell has no duplicate cache keys, missing files or eagerly fetched opening video',()=>{
 assert.equal(shell.size,core.length);
 for(const file of core)assert.ok(fs.statSync(path.join(root,file.split('?')[0])).size>0,file);
 const pages=[...read('index.html').matchAll(/(?:src|href)="(\.\/[^"]+\.(?:css|js)(?:\?[^"]*)?)"/g)];
 assert.deepEqual(pages.map(([,file])=>file.split('?')[0]).sort(),
   ['./kit925.css','./kit925.js','./night.js','./pwa.js']);
 for(const [,file] of pages)assert.ok(shell.has(file),file);
 assert.ok(!shell.has('./assets/opening48.mp4'))
});
test('Cold start has the opening, fallback poster and all 23 prologue shots',()=>{
 assert.ok(intro.cuts.length>=4);
 for(const key of ['core',...intro.cuts.map(c=>c[1])])assert.ok(shell.has(story.art('np80/'+key)),key);
 assert.equal(check(story.chapters[0]),23)
});
test('Every story checkpoint, branch, special insert, radio and relay cut is installed',()=>{
 assert.equal(story.chapters.length,22);
 assert.equal(story.chapters.reduce((n,ch)=>n+check(ch),0),365);
 const calls=story.chapters.flatMap(ch=>ch.radio);
 assert.equal(calls.length,100);
 for(const msg of calls)for(const mood of ['focus','laugh']){
  const [key]=radio.portrait({...msg,mood});
  assert.ok(key.startsWith('np85/mood/'+msg.id+'-'),key);
  checkMarkup(story.img(key),'radio '+msg.id)
 }
 assert.deepEqual(Object.keys(story.questions),['5','13','20']);
 for(const [n,q] of Object.entries(story.questions)){
  for(const [id] of q.options){
   checkMarkup(story.img('np85/icons/'+id+'-smile'),'choice '+n);
   if(n==='20')assert.ok(shell.has(story.art('np80/cg20'+id)),id)
  }
 }
 for(const css of ['scenes80.css','night80.css','opening80.css']){
  for(const [,image] of read(css).matchAll(/url\(["']?(\.\/assets\/[^)'"]+)/g))assert.ok(shell.has(image),image)
 }
});
test('The complete chapter book uses 22 distinct offline covers, across all three seasons after import',()=>{
 const covers=new Set();
 night.connect({read:()=>({done:21}),enter(){},view(screen,html){
  assert.equal(screen,'story29');
  checkMarkup(html,'chapter book');
  covers.add(html.match(/--art:url\(([^)]+)\)/)[1]);
  return {querySelector:()=>null,addEventListener(){}}
 }});
 for(let n=0;n<22;n++)night.book(n);
 assert.equal(covers.size,22)
});
test('Cold driving uses all weather textures and the exact route and car card URLs',()=>{
 const files=fs.readdirSync(path.join(root,'assets'));
 for(const file of files.filter(n=>/^(?:sky\d|trees|terrain\d|course9\d+[dn]|mo10(?:town|upper|full)[dn]|drive28)\.webp$/.test(n)))
  assert.ok(shell.has('./assets/'+file),file);
 for(let n=0;n<30;n++){
  const key='./assets/model'+n+'.webp';
  const actual=game.match(new RegExp('model'+n+':"([^"]+)"'))?.[1]||key;
  assert.ok(shell.has(actual),actual)
 }
});
