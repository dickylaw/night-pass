const test=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const read=name=>readFileSync(join(__dirname,'..',name));
const html=read('compare.html').toString();
const scenes=new Function('return '+html.split('const scenes=')[1].split('];')[0]+']')();

test('the comparison page loads old and new frames on demand, outside the game precache',()=>{
 assert.equal(scenes.length,11);
 for(const path of ['sw.js','index.html'])assert(!/compare68[12]\//.test(read(path).toString()));
 assert(!html.match(/<img[^>]*\ssrc=/));
 for(const i of scenes.keys()){
  const latest=read('assets/compare682/'+(i+1)+'.webp');
  assert.equal(latest.toString('ascii',8,16),'WEBPVP8X');
  assert.equal(latest.readUIntLE(24,3)+1,1152);
  assert.equal(latest.readUIntLE(27,3)+1,576);
  const sheet=read('assets/compare681/'+(i+1)+'.webp');
  assert.equal(sheet.toString('ascii',8,16),'WEBPVP8X');
  assert.equal(sheet.readUIntLE(24,3)+1,1152);
  assert.equal(sheet.readUIntLE(27,3)+1,3*576);
 }
});
test('each comparison opens a preview that passes the photographed position',()=>{
 const src=read('night.js').toString();
 const stops=JSON.parse(src.split('const stops68=')[1].split(';')[0]);
 const routes={tung:6,lantau:7,taitam:8,repulse:9,taipo:10,paktam:11,luk:12};
 for(const [name,,m,,,drive,place] of scenes){
  const [label,site,start,end]=stops[routes[drive]][place];
  assert(name.startsWith(label)||name==='大潭'+label,name);
  assert(m>start&&m<end&&Math.abs(m-site)<=20,name);
 }
});
