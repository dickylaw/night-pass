const assert = require('node:assert/strict')
const test = require('node:test')
const fs = require('node:fs')
const path = require('node:path')
const src = fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8')
const start = src.indexOf('function cuttingLite683(')
const end = src.indexOf('var HD=class{',start)
assert(start>=0&&end>start)
const draw = new Function(src.slice(start,end)+';return cuttingLite683')()
const sheet={}, trees={}
function render(side, station, depth, detail, wet){
 const calls = []
 const ctx = {globalAlpha:.7, drawImage(...args){calls.push([this.globalAlpha,...args])}}
 draw(ctx,sheet,trees,500,370,25,side,station,side===-1?1:2,true,true,Math.sin(station*.5),depth,1000,detail,wet)
 assert.equal(ctx.globalAlpha,.7)
 return calls
}
test('Canvas R68.3 vegetation stays outside both road edges and is stable on wet and dry runs',()=>{
 for(const side of [-1,1])for(let at=0;at<256;at+=4)for(const wet of [0,1]){
  const calls=render(side,at,12,true,wet)
  assert.deepEqual(calls,render(side,at,12,true,wet))
  assert(calls.some(([,tex])=>tex===sheet))
  for(const [alpha,texture,sx,sy,sw,sh,x,y,w,h] of calls){
   assert(side<0?x+w<=500:x>=500)
   assert(w>0&&h>0&&alpha>=0&&alpha<=.7)
   if(texture===sheet)assert(sx+sw<=768&&sy+sh<=536)
  }
 }
})
test('Canvas R68.3 skips close-up rock and fern layers in mirrors and at distance',()=>{
 for(let at=0;at<256;at+=4)for(const [depth,detail] of [[12,false],[74,true],[130,true]]){
  const calls=render(-1,at,depth,detail,1)
  assert(calls.length>0)
  assert(calls.every(([,tex])=>tex===trees))
 }
})
