const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const src=fs.readFileSync(path.join(__dirname,'..','night.js'),'utf8')
const summits=new Function(src.slice(src.indexOf('function summits684('),src.indexOf('function skylineLite684('))+';return summits684')()
test('the common elevation grid preserves the high ground on Lantau to the southwest of Tai Mo Shan',()=>{
 const a=summits(829519,828280)
 assert.equal(a,summits(829519,828280))
 // The reference bearing is clockwise from survey north.
 const bearing=225*4096/360
 assert(a[bearing]>650 && a[bearing]<940)
 assert(a.radius[bearing]>20000 && a.radius[bearing]<25000)
 assert(a[2048]<80)
 for(let j=0;j<3;j++){
   for(let k=0;k<4096;k++){
    const t=j*4096+k
    assert(a[t]>=0&&a[t]<=948)
    assert(a.radius[t]>=[20000,13600,9200][j]&&a.radius[t]<=[35800,20000,13600][j])
   }
 }
})
test('route changes invalidate the projected profile and leave the southern sea open',()=>{
 const a=summits(829519,828280)
 const b=summits(812710,813335)
 assert.notEqual(a,b)
 assert.deepEqual([b[2048],b[6144],b[10240]],[0,0,0])
 assert.deepEqual(a,summits(829519,828280))
})
