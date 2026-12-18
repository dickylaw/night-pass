const {test}=require('node:test')
const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8')
const begin=src.indexOf('const berths684='),finish=src.indexOf('function FM(',begin)
const data=src.indexOf('rm([{start:'),decode=src.indexOf('function hg(A,e)')
assert(begin>0&&finish>begin&&data>0&&decode>0)
class Geometry{ setAttribute(key,attr){this[key]=attr} }
class Attr{ constructor(a,size){assert.equal(a.length%size,0);this.array=a} }
class Material{constructor(opts){this.params=opts}}
class Mesh{constructor(g,m){this.geometry=g;this.material=m}}
const {moorings684,offshore684,berths684,o5,hg}=new Function('lA','L0','V0','RA','Ea',
 'const o5=[];function rm(_,tiles){tiles.forEach((t,i)=>o5[6+i]=t)};'+src.slice(data,src.indexOf(');',data)+2)+
 src.slice(decode,src.indexOf('return i}',decode)+9)+';'+
 src.slice(begin,finish)+';return {moorings684,offshore684,berths684,o5,hg}'
)(Geometry,Attr,Mesh,Material,'')

test('Coastal vessels require open sea beyond the bow and stern and never spawn in a reservoir',()=>{
 const axis=[0,80,160,240,320,400,480,560,640],tile=new Uint8Array(axis.length**2)
 assert(offshore684(axis,axis,tile,320,320,190))
 for(const val of [1,127,238,251,255]){
   tile[2*axis.length+4]=val
   assert.equal(offshore684(axis,axis,tile,320,320,190),false)
 }
 tile.fill(0)
 assert.equal(offshore684(axis,axis,tile,120,320,180),false)
 assert.equal(offshore684(axis,axis,tile,500,320,180),false)
 const used=new Set()
 for(const route of [6,7,8,9]){
  const [x,z,,packed]=o5[route],tile=hg(packed,x.length*z.length)
  for(const b of berths684)if(offshore684(x,z,tile,b[0],b[1],b[3]))used.add(b)
 }
 assert.equal(used.size,berths684.length)
})

test('Both directions anchor marine lights to the same surveyed position in a single ship batch',()=>{
 for(const [id,x,z] of [[6,813806,811167],[8,840961,810404],[9,837603,810959]]){
  const [east,north,,data]=o5[id],field=hg(data,east.length*north.length)
  const build=(sign,night)=>{
    const batch=[],track={east:x,north:z,points:[{x:0,z:0}],sign,elevation:63}
    moorings684({add:mesh=>batch.push(mesh)},track,{night:{value:night}},east,north,field)
    assert.equal(batch.length,1)
    const p=batch[0].geometry.position.array,attr=batch[0].geometry.marine684.array
    assert.equal(p.length%9,0)
    assert.equal(p.length/3,attr.length/4)
    assert(p.every(Number.isFinite)&&attr.every(Number.isFinite))
    assert(p.length<24000)
    assert.equal(attr.some((v,k)=>k%4===3&&v<0),!!night)
    return p.map((v,k)=>k%3===1?v:sign*v)
  }
  const night=build(1,1)
  assert.deepEqual(night,build(-1,1))
  assert(night.length>build(1,0).length)
 }
})
