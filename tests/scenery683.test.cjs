const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {join}=require('node:path')
const read=name=>fs.readFileSync(join(__dirname,'..',name))
const src=read('night.js').toString()
const html=read('compare.html').toString()
const scenes=JSON.parse(html.split('const landscape=')[1].split('];')[0]+']')
const section=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
const vista=new Function(section('const sights683=','function tourSpot68(')+';return vista683')()
const generate=new Function(section('function ridgeLamps683(','function lightField683(')+';return ridgeLamps683')()

test('R68.3 links start before the photographed bend in both directions and stay on this road',()=>{
 const roads={mo:0,shek:1,fei:2,tung:6,paktam:11,luk:12}
 assert.equal(scenes.length,12)
 for(const [index,[name,,at,,,road,,reverse]] of scenes.entries()){
   const route=roads[road]
   const [,site,forward,back]=vista(route,String(index))
   assert.equal(site,at,name)
   assert.equal(reverse?back-at:at-forward,22,name)
   assert.equal(vista(route+1,String(index)),null,name)
 }
 for(const id of [null,'','-1',' 0','0x0','1e1','00','0.1','12','99'])assert.equal(vista(0,id),null)
 assert.match(src,/tourSpot68\(O1.route,i.get\("spot"\)\)\?\?vista683\(O1.route,i.get\("vista"\)\)/)
})

test('the 12 matched pairs are loaded only in the gallery and fit the two-frame viewport',()=>{
 assert.equal(scenes.filter(item=>item[10]).length,3)
 for(const path of ['index.html','night.js','sw.js'])assert(!read(path).includes('compare683/'))
 for(let i=1;i<=scenes.length;i++){
   const bytes=read('assets/compare683/'+i+'.webp')
   assert.equal(bytes.toString('ascii',8,16),'WEBPVP8X')
   assert.equal(bytes.readUIntLE(24,3)+1,1152)
   assert.equal(bytes.readUIntLE(27,3)+1,1152)
 }
})

test('roof lights are attached to the same towers on the return leg and skip low blocks',()=>{
 const blocks=sign=>[[32*sign,73,56*sign,20,86*sign,3,9*sign,5],[16,130,.6,.8,4,22,0,1]]
 const a=generate(blocks(1),2,1),b=generate(blocks(-1),2,-1)
 assert.deepEqual(a,generate(blocks(1),1,1))
 assert.deepEqual(a.lamps,b.lamps)
 const n=a.position.length/3
 assert(n>=2&&n<=5)
 assert.equal(a.lamps.length,4*n)
 for(let i=0;i<a.position.length;i++){
  assert(Number.isFinite(a.position[i]))
  assert.equal(a.position[i],i%3===1?b.position[i]:-b.position[i])
  if(i%3===1)assert(a.position[i]>25&&a.position[i]<=140)
 }
 assert.match(src,/if\(!t.day\)lightField683\(/)
 assert.match(src,/depthWrite:false,depthTest:true,blending:Z3/)
})

test('Canvas keeps the skyline above distant podiums and allows closer buildings to occlude it',()=>{
 const body=section('const roof=X+(D-c1[2]-c1[3])*s1/Y;', '}let $=g?[21,40,66]')
 assert(body.includes('P[N]=roof'))
 const project=new Function('houses','g',`
 const X=12,D=70,s1=216,le=1,y=0,i1=.5,Pt=Math.round,mi=Math.min,GM=Math.floor,We=Math.max
 const _=[1e6],P=[],Z=[],f={facade683:[],column683:[]}
 for(let I1=0;I1<houses.length;I1++){
   const c1=houses[I1],Y=c1[0]
   ${body}
 }
 return _[0]`)
 const low=[1800,0,6,14],high=[2410,0,13,133],near=[800,0,7,32]
 assert.equal(project([high,low],true),high[0])
 assert.equal(project([low,high],true),high[0])
 assert.equal(project([high,low],false),low[0])
 assert.equal(project([low,near,high],true),near[0])
})

test('fractional Canvas window samples never darken the facade below its unlit colour',()=>{
 const body=section('const tower=f.facade683[I1]', '}else for(let b1=L1;b1<T1;b1++){')
 assert(body.includes('glazing'))
 const sample=new Function('column','roof','distance','rain58',`
 const V=new Float64Array(4*38),le=1,I1=0,s1=216,L1=0,T1=38,Pt=Math.round,
   f={column683:[column],facade683:[0]},U=[[1,1,0,78,24]],_=[distance],P=[roof],
   p1=.83,f1=.17,O0=(v,min,max)=>Math.min(max,Math.max(min,v))
 ${body}
 return V`)
 let high=0
 for(const d of [150,260,390,1050,2700])for(const rain of [0,1])for(let i=0;i<=26;i++){
  const vals=sample(i/26,.48,d,rain)
  for(let k=0;k<vals.length;k+=4){
    assert(vals[k]>=17&&vals[k+1]>=27&&vals[k+2]>=45&&vals[k+3]===255)
    high=Math.max(high,vals[k],vals[k+1],vals[k+2])
  }
 }
 assert(high>130)
})
