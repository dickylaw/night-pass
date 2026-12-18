const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8')
const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
const {summits684,skylineLite684,harbour684,windows684,apartments684}=new Function(
  part('function Ig(','function $r(')+part('function summits684(','function vM(')+
  ';return {summits684,skylineLite684,harbour684,windows684,apartments684}')()

test('Canvas skyline wraps at north and never paints over the nearer ridge',()=>{
 const peaks=summits684()
 assert.equal(peaks.byteLength,49152)
 assert.deepEqual(peaks,summits684())
 function render(angle,altitude,night,rain){
  const buffer=new Uint8ClampedArray(4*3*192)
  skylineLite684(buffer,1,3,116,angle,altitude,210,91,night,!night,rain,peaks)
  assert(buffer.some(x=>x>0))
  for(let j=0;j<192*3;j++)if(j%3!==1||j>=116*3)assert.equal(buffer[4*j+3],0)
  return buffer
 }
 for(const h of [25,380,780])for(const night of [false,true])for(const wet of [0,1]){
   assert.deepEqual(render(-Math.PI,h,night,wet),render(Math.PI,h,night,wet))
   assert.deepEqual(render(.25,h,night,wet),render(.25,h,night,wet))
 }
 assert.notDeepEqual(render(.25,36,false,0),render(.25,650,false,0))
})

test('Canvas settlement glow is constrained by the mapped blocks',()=>{
 const base=[801430,865605]
 const blocks=[[...base,4,112,34],[base[0]+500,base[1],508,55,39]]
 const {mask}=harbour684(blocks,...base)
 assert.equal(mask.byteLength,65536)
 assert(mask[128*256+128]>100)
 assert.equal(mask[128*256+134],0)
 assert.equal(mask[86*256+86],0)
 assert.deepEqual(mask,harbour684(blocks.slice(0,1),...base).mask)
})

test('Canvas tower windows respect occlusion, resize the same atlas, and restore opacity',()=>{
 const tiles={}
 apartments684.moon=tiles
 const calls=[]
 const ctx={globalAlpha:.69,drawImage(...args){calls.push(args)}}
 const scene={rise:[1,1,1,1],front684:[0,5,5,0],facade683:[0,0,0,0],
  houses:[[0,0,0,65,50]],distance:[300,300,300,300],column683:[0,.1,.2,.3]}
 windows684(ctx,scene,12,30,4,10,true,.35,160)
 assert.equal(calls.length,1)
 const [tile,x,y,w,h,left,top,width,height]=calls[0]
 assert.equal(tile,tiles)
 assert.deepEqual([left,top,width,height],[3,3,6,12])
 assert(w>0&&h>0&&x>=0&&y>=0&&x+w<=512&&y+h<=256)
 assert.equal(ctx.globalAlpha,.69)
 scene.front684.fill(0)
 windows684(ctx,scene,12,30,4,10,true,1,160)
 assert.equal(calls.length,1)
})
