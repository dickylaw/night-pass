const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const src = fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8')
const code = src.slice(src.indexOf('function aimLights684('),src.indexOf('function ED(A,e,t,i){'))
const aim = new Function('uA',code+';return aimLights684')((track,s)=>{
 assert(s>=0 && s<=track.length)
 return {x:track.curve(s),y:track.alt(s),z:-s}
})
function run({s=0,length=100,offset=0,grade=0,alt=()=>0,curve=()=>0}={}){
 const track={length,alt,curve}
 const pos={x:curve(s)+offset,y:alt(s),z:-s,a:0}
 const car=Object.freeze({s,x:offset})
 const out={set(...values){this.v=values}}
 aim(out,track,car,pos,grade)
 assert(out.v.every(Number.isFinite))
 return out.v
}

test('low beams follow the road tangent gradually on both bends and ignore lane offset',()=>{
 for(const offset of [-2.25,0,2.25]){
   assert.deepEqual(run({offset}),[0,0,0,76])
   const turn=run({offset,curve:s=>s*s*.006})[0]
   assert(turn>0 && turn<.159)
   assert(Math.abs(run({offset,curve:s=>-s*s*.006})[0]+turn)<1e-12)
   assert.equal(run({offset,curve:s=>s*s*.04})[0],.159)
 }
})
test('road lighting honours crests, continuous grades and both ends of the road',()=>{
 const [turn,pitch,station,range]=run({s:16,grade:.08,alt:s=>s*.08})
 assert(turn===0 && Math.abs(pitch)<1e-9 && station===16 && range===76)
 const crest=run({alt:s=>s<16?0:-(s-16)*.28})
 assert(crest[3]>=16 && crest[3]<=32 && crest[1]===-.032)
 for(const s of [-1,0,16,38,45,48,49,50,55])assert.equal(run({s,length:50})[2],s)
 assert.deepEqual(run({s:49,length:50}),[0,0,49,76])
})
test('reflections exclude ghost opponents and account for surface film and camera height',()=>{
 assert.match(src,/!V\.g20ghost&&Math\.abs\(r\.s-V\.s\)<48&&h\.rivalPose\.value\.set/)
 assert.match(src,/float mirror=height\*depth\/max\(\.17,1\.-depth\)/)
 assert.match(src,/lampStreak\(vT\.yz,eye\.xz,height,rip,film\)/)
 assert.match(src,/lampStreak\(vUv,eye\.xz,height,rip,film\)/)
 assert.match(src,/if\(\(driver>\.5\|\|wet>\.001\)&&fwd<3\.&&fwd>-19\.\)/)
})
