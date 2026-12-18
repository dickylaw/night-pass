const assert=require('node:assert/strict')
const test=require('node:test')
const {readFileSync}=require('node:fs')
const {join}=require('node:path')
const read=f=>readFileSync(join(__dirname,'..',f))
const html=read('compare.html').toString(),src=read('night.js').toString()
const section=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
const sites=JSON.parse(read('assets/crossings684.json'))
const stops=JSON.parse(html.split('const skyline=')[1].split('];')[0]+']')
const geo=JSON.parse(html.split('const geo684=')[1].split(';')[0])
const {spans684,harbourGeometry684}=new Function(section('const spans684=','function channel684(')+';return {spans684,harbourGeometry684}')()
const forward={route:0,east:830245,north:830244,elevation:707,sign:1}
const reverse={route:0,east:830465,north:826298,elevation:32,sign:-1}
test('mapped bridge supports use the right axes, tower count and alignment',()=>{
 assert.equal(sites.grid,'EPSG:2326')
 assert.deepEqual(spans684.flat().map(([x,y])=>[x,y]),sites.towerCentres.map(([id,x,y])=>[x,y]))
 assert.deepEqual(spans684.map(row=>row.length),[2,3])
 const span=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
 const [tm,tk]=spans684
 assert(Math.abs(span(...tm)-1377)<5)
 assert(Math.abs(span(tk[0],tk[1])-448)<7)
 assert(Math.abs(span(tk[1],tk[2])-475)<3)
 assert.equal(tm[0][2],206)
 assert(tm[0][0]<tm[1][0]&&tk[0][1]>tk[2][1])
 const bridge=harbourGeometry684(forward)
 assert(bridge.indices.every(i=>3*i+2<bridge.pts.length))
 assert(bridge.pts.every(Number.isFinite))
 assert.equal(bridge.pts.length/3,bridge.facade.length/4)
 assert.equal(bridge.pts.length/3,bridge.coord.length/2)
 assert(bridge.indices.length<3000)
 assert.equal(harbourGeometry684({...forward,route:1}).pts.length,0)
})
test('both directions keep the same world positions and road-light footprint',()=>{
 const buildLights=new Function(section('function corridorLights684(','function lightField683(')+';return corridorLights684')()
 function points(track){
  const {pts}=harbourGeometry684(track),extra=[],lights=[]
  buildLights(track,extra,lights)
  assert.equal(extra.length,sites.streetlights.length*3)
  assert.equal(lights.length,sites.streetlights.length*4)
  return [...pts,...extra].map((v,i)=>i%3===0?track.east+v*track.sign:i%3===1?v+track.elevation:track.north-v*track.sign)
 }
 const a=points(forward),b=points(reverse)
 assert.equal(a.length,b.length)
 assert(a.every((v,i)=>Math.abs(v-b[i])<.001))
})
test('the outer DEM meshes sea and land and never wraps a 16-bit index',()=>{
 const rings=new Function(section('function summits684(','function skylineLite684(')+section('function skylineRidges684(','function mountainBackdrop684(')+';return skylineRidges684')()
 const {pos,facets,indices}=rings(forward,[[829519],[828280]])
 const n=pos.length/3
 assert(n<65536&&n>10000)
 assert(pos.every(Number.isFinite)&&facets.every(Number.isFinite))
 assert.equal(facets.length,n*4)
 assert(indices.every(i=>i<n))
 assert.equal(Math.max(...indices.subarray(-12)),n-1)
 assert(facets.some((v,i)=>i%4===2&&v>600))
 assert(facets.some((v,i)=>i%4===3&&v>1.1))
 assert(facets.some((v,i)=>i%4===3&&v===0))
})
test('R68.4 map links and gallery launches agree with all 12 pairs and reject unrelated roads',()=>{
 const route={mo:0,shek:1,fei:2,tung:6,taitam:8}
 const at=new Function(section('const horizons684=','function tourSpot68(')+';return horizon684')()
 assert.equal(geo.length,12)
 assert.equal(stops.length,12)
 assert(!read('sw.js').includes('compare684/'))
 for(const [i,r] of stops.entries()){
  const road=route[r[5]],m=r[2]
  assert.deepEqual(at(road,String(i)),['',m,m-22,m+22])
  assert.equal(at(road+1,String(i)),null)
  const [lat,lon,hdg,pitch]=geo[i]
  assert(lat>22.1&&lat<22.6&&lon>113.8&&lon<114.5&&hdg>=0&&hdg<360&&Math.abs(pitch)<20)
  const sheet=read('assets/compare684/'+(i+1)+'.webp')
  assert.equal(sheet.toString('ascii',8,16),'WEBPVP8X')
  assert.deepEqual([sheet.readUIntLE(24,3)+1,sheet.readUIntLE(27,3)+1],[1152,1152])
 }
 for(const id of ['-2','999','03','1e0','1.5','',null])assert.equal(at(0,id),null)
 assert.deepEqual(geo[0],geo[2])
 assert.deepEqual(geo[0],geo[5])
 assert.deepEqual(geo[0],geo[9])
 assert(geo[0][2]>210&&geo[0][2]<235)
 assert.match(html,/map_action=pano&viewpoint=/)
})
