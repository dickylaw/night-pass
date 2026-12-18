const {test}=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function chunk(start,end){
 const i=src.indexOf(start),j=src.indexOf(end,i+1);
 assert.ok(i>=0&&j>i);
 return src.slice(i,j)
}
const {dragonBack46,trailSteps62,litePeak45,bayPaving62,hikers62}=
 new Function(chunk('let trailhead46;','// R50 extends the road-facing college')+
  ';return {dragonBack46,trailSteps62,litePeak45,bayPaving62,hikers62}')();

test('The two To Tei Wan meshes stay off the road and share the same positions in either direction',()=>{
 for(const build of [dragonBack46,trailSteps62]){
  const model=build(),{faces,points}=model;
  assert.strictEqual(model,build());
  assert.ok(faces.length<360&&points.length<900);
  const stair=build===trailSteps62;
  if(stair){
   const rises=faces.filter(f=>f.shade===1.07).map(f=>points[f.a]);
   assert.equal(rises.length,13);
   for(let i=1;i<rises.length;i++){
    assert.ok(Math.abs(rises[i][0]-rises[i-1][0]-.333)<1e-6);
    assert.ok(Math.abs(rises[i][1]-rises[i-1][1]-.166)<1e-6)
   }
  }else{
   const lamps=faces.filter(f=>f.lit62);
   assert.equal(lamps.length,6);
   assert.ok(lamps.every(f=>f.day===f.night))
  }
  for(const dir of [-1,1])for(const night of [true,false]){
   const project=(world,pixel)=>{
    assert.ok(Math.abs(world.x)>4.2&&world.y>.1&&Math.abs(world.z)<5.3);
    pixel.x=300+world.x;pixel.y=150-world.y;pixel.z=15+world.z
   };
   const draw=(depth,height)=>{
    let n=0;
    litePeak45({x:0,y:0,z:0,d:dir===1?0:Math.PI,w:3.6},project,(...args)=>{
     assert.match(args.pop(),/^rgb\(\d+,\d+,\d+\)$/);
     assert.ok(args.every(Number.isFinite));
     n++
    },night,dir,depth,height,612,model,-1);
    return n
   };
   assert.equal(draw(15,336),faces.length);
   assert.equal(draw(70,336),faces.filter(f=>!f.detail).length);
   assert.ok(draw(15,65)<faces.length)
  }
 }
});

test('The outbound and return bus stop kerbs preserve their width and stay between the edge and bank',()=>{
 for(const side of [-1,1])for(const dir of [-1,1])for(const dark of [true,false]){
  const near={x:400+side*70,y:200,k:20},far={x:400+side*42,y:180,k:12};
  const faces=[],paint=(...v)=>{v.pop();assert.ok(v.every(Number.isFinite));faces.push(v)};
  bayPaving62(paint,()=>{},near,far,side,side*dir,dark,20,3959);
  const w=side*dir<0?5.22:1.82,slab=faces[side*dir<0?0:1];
  assert.ok(Math.abs((slab[6]-near.x)*side/near.k-w)<1e-6);
  assert.ok(Math.abs((slab[4]-far.x)*side/far.k-w)<1e-6);
  assert.ok(faces.every(v=>v.every((n,i)=>i%2===1||(n-400)*side>=42)))
 }
});

test('Day walkers leave after dark and umbrellas remain clear of the lane and shelter',()=>{
 for(const day of [true,false])for(const wet of [true,false]){
  const actors=[];
  hikers62((s,side,x,y)=>({s,side,x,y}),(site,offset,z,id,pose,scale)=>{
   const reach=pose===3?.82:.42;
   assert.ok(offset>reach&&site.y>0);
   assert.ok(site.side===-1||offset+reach<1.82);
   assert.ok(scale>.9&&scale<1.1);
   if(site.s===3958)assert.equal(pose,0);
   actors.push({s:site.s,pose})
  },day,wet,1);
  assert.deepEqual(actors.map(a=>a.s),day?[3950,3954,3958,3964,3952]:[3958,3964]);
  assert.equal(actors.filter(a=>a.pose===3).length,wet?(day?3:1):0)
 }
});
