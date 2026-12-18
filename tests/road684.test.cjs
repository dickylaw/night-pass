const test=require('node:test')
const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'../night.js'),'utf8')
const road=src.slice(src.indexOf('float station=mix(s,finishS-s,rev);'),src.indexOf('    col*=lux*(1.-wet*'))
const field=name=>{
 const m=road.match(new RegExp('float '+name+'=([^;]+);'))
 assert(m,name)
 return 'const '+name+'='+m[1]
}
const layout=new Function('s','d','rev','finishS','route',`
 const mix=(a,b,u)=>a*(1-u)+b*u,step=(x,y)=>+(y>=x),fract=x=>x-Math.floor(x)
 ${['station','roadX','side30','corridor684','cell684'].map(field).join(';')}
 return [station,roadX,side30,cell684]
`)

test('R74.0 road repairs stay on the same strip in either direction and on the shorter Tai Mo Shan route',()=>{
 for(const route of [0,1,2,5,7,8,9,11,12]){
  for(const d of [-2.61,-1,0,1,2.61])for(let m=80.5;m<1900;m+=13.125){
   const a=layout(m,d,0,8120,route)
   assert.deepEqual(a,layout(8120-m,-d,1,8120,route))
   if(route===5)assert.deepEqual(a,layout(m,d,0,1976,0))
   if(d>0)assert.notEqual(a[3],layout(m,-d,0,8120,route)[3])
  }
 }
})
test('R74.0 cuts stay clear of the gutter and centre and all paint chips fade in the distance',()=>{
 const sample=new Function('edge','mid','roadNear','roadFoot','x',`
  const tile684={x},min=Math.min,smoothstep=(a,b,v)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t)}
  ${field('vis684')};${field('fine684')}
  return [vis684,fine684]
 `)
 assert.deepEqual(sample(.8,1,1,.02,.7),[1,1])
 assert.deepEqual(sample(.8,1,0,.02,.7),[0,0])
 for(const edge of [.1,.22,.27])for(const x of [0,.25,.51,.93]){
  assert.deepEqual(sample(edge,.8,1,.29,x),[0,0])
  assert.deepEqual(sample(.8,edge,1,.29,x),[0,0])
 }
 assert.match(road,/wear\*=1\.-fine684\*bleach684/)
 assert.match(road,/lineCoverage\(abs\(cut684\),\.026,soft684\)/)
})
