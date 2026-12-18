const {test}=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
const part=(a,b)=>{
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert.ok(i>=0&&j>i,a);
 return src.slice(i,j)
};
// Use the bundled Three.js camera, bounds, matrix and geometry classes.
const {Ce,Bi,xA,lA,a2,sectors615}=new Function(
 part('var is="174"','function Hl()')+
 part('function sectors615(','function UM(')+
 ';return {Ce,Bi,xA,lA,a2,sectors615}')();
test('Both terrain grids retain all faces and draw visible triangles in the main, mirrored and returning views',()=>{
 const scene=new Bi, surfaces=[];
 let before=0;
 scene.onBeforeRender=()=>before++;
 for(const order of [5,6]){
  const geo=new lA,xyz=[],ids=[];
  const n=120;
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
   const k=i*(n+1)+j;
   xyz.push((i-60)*50,40*Math.cos(i+j),(j-60)*50);
   if(i&&j)ids.push(k-n-2,k-1,k,k,k-n-1,k-n-2)
  }
  const positions=new a2(new Float32Array(xyz),3);
  geo.setAttribute('position',positions);
  geo.setIndex(ids);
  geo.computeVertexNormals();
  const normals=geo.attributes.normal;
  const faces=a=>{let list=[];for(let i=0;i<a.length;i+=3)list.push(a[i]+','+a[i+1]+','+a[i+2]);return list.sort()};
  sectors615(scene,geo,{},order);
  assert.strictEqual(geo.attributes.position,positions);
  assert.strictEqual(geo.attributes.normal,normals);
  assert.deepEqual(faces(geo.index.array),faces(ids));
  surfaces.push(geo)
 }
 const camera=new Ce(41,2.1,.18,12000);
 const point=new xA;
 // The first frame looks away from both surfaces. An empty pass must
 // not leave stale groups behind, nor prevent later passes drawing.
 camera.position.set(0,137,4500);
 camera.lookAt(0,137,5500);camera.updateMatrixWorld();
 scene.onBeforeRender(null,scene,camera);
 assert.ok(surfaces.every(geo=>geo.groups.length===0));
 assert.ok(scene.children.every(obj=>!obj.visible));
 camera.position.set(0,137,0);
 for(const sign of [1,-1,1]){
  camera.lookAt(0,0,-2000*sign);camera.updateMatrixWorld();
  camera.projectionMatrix.elements[0]=Math.abs(camera.projectionMatrix.elements[0])*sign;
  scene.onBeforeRender(null,scene,camera);
  assert.ok(scene.children.every(obj=>obj.visible));
  for(const geo of surfaces){
   let last=0,visible=0;
   const ids=geo.index.array,drawn=new Uint8Array(ids.length);
   for(const group of geo.groups){
    assert.equal(group.materialIndex,0);
    assert.ok(group.start>=last);last=group.start+group.count;
    assert.equal(group.start%3+group.count%3,0);
    assert.ok(group.count>0&&last<=ids.length);
    visible+=group.count;drawn.fill(1,group.start,last)
   }
   assert.ok(visible>0&&visible<ids.length);
   // Reject only triangles whose three corners lie outside the same
   // clip plane. A face can span the screen with no corners inside.
   const pos=geo.attributes.position;
   function outside(i){
    const {x,y,z,w}=point.set(pos.getX(i),pos.getY(i),pos.getZ(i),1)
      .applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
    return (x< -w)|((x>w)<<1)|((y< -w)<<2)|((y>w)<<3)|((z< -w)<<4)|((z>w)<<5)
   }
   for(let j=0;j<ids.length;j+=3)if(!drawn[j]){
    assert.ok(outside(ids[j])&outside(ids[j+1])&outside(ids[j+2]))
   }
  }
 }
 assert.equal(before,4)
});
