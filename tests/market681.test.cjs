const test=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const src=readFileSync(join(__dirname,'..','night.js'),'utf8');
function part(first,next){
 const start=src.indexOf(first),end=src.indexOf(next,start+first.length);
 assert(start>=0&&end>start,first);
 return src.slice(start,end)
}
function canvas(width,height){
 const text=[];
 const ctx={save(){},restore(){},scale(){},beginPath(){},ellipse(){},fill(){},fillRect(){},fillText(str){text.push(str)}};
 return {width,height,text,getContext:()=>ctx}
}
const api=new Function('B5',[
 'const vergeIndex68=new Map()',
 part('const paintMarket681=','function fuelLite68('),
 part('function trailMesh62(){','function dragonBack46(){'),
 'return {paintMarket681,marketModel681,marketTrim681,marketSign681,verge68}'
].join(';'))(canvas);
const names=Object.keys(api.paintMarket681);
test('all nine neighbourhood shop names fit the blade sign, including both five-character names',()=>{
 assert.equal(names.length,9);
 for(const name of names){
  const label=canvas(96,256);
  api.marketSign681(label.getContext(),name,true);
  assert.equal(label.text.join(''),name);
  const front=canvas(256,96);
  api.marketSign681(front.getContext(),name,false);
  assert.equal(front.text[0].replaceAll(' ',''),name);
  assert.match(front.text[1],/^[A-Z]+(?: [A-Z]+)*$/);
 }
});
test('each neighbourhood shop has real depth and legible signs on both approaches in Canvas',()=>{
 for(const name of names)for(const tall of [false,true]){
  const mesh=api.marketModel681(name,tall);
  assert.equal(api.marketModel681(name,tall),mesh);
  assert.equal(mesh.pix.length,mesh.points.length);
  for(const [x,y,z] of mesh.points)assert(Number.isFinite(y)&&x>.1&&x<10&&Math.abs(z)<7,name);
  assert(mesh.faces.some(f=>f.detail)&&mesh.faces.some(f=>f.lit62));
  const panels=mesh.faces.filter(f=>f.day.width===240);
  assert.equal(panels.length,2);
  assert(panels[0].day.text[0].length>=2);
  const blades=mesh.faces.filter(f=>f.day.width===96);
  assert.deepEqual(blades.map(f=>Math.sign(mesh.points[f.a][2])),[-1,1]);
  for(const f of blades)assert.equal(f.night.text.join(''),name)
 }
});
test('shop fittings keep clear of the racing surface and both sign quads face their approach',()=>{
 for(const name of names)for(const tall of [false,true]){
  const dirs=[];
  api.marketTrim681(name,tall,(x,y,z,w,h,d)=>{
   assert(x-w/2>.1&&h>0&&w>0&&d>0&&Math.abs(z)+d/2<7,name)
  },(x,y,z,w,h,dir)=>{
   assert(x-w/2>.1&&z*dir>5&&y>2.7&&h>2);
   dirs.push(dir)
  });
  assert.deepEqual(dirs,[-1,1])
 }
});
