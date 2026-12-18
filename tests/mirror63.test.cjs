const {test}=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
function part(start,end){
 const a=src.indexOf(start),b=src.indexOf(end,a+1);
 assert.ok(a>=0&&b>a,start);return src.slice(a,b)
}
// Exercise the real Three.js projection, mirror shape and framebuffer texture.
const {Uu,Ce,mu,mirrorMargin63}=new Function('tB',
 part('var is="174"','function Hl()')+part('function iB(','function pu(')+
 part('function mirrorMargin63(','var{min:va')+
 ';return {Uu,Ce,mu,mirrorMargin63}')('');
function setup(){
 const mirror=new Uu,camera=new Ce;
 const side=mu(0,{},mirror.tex,1,mirror.crop63);
 let glass;
 side.traverse(obj=>{if(obj.material?.uniforms?.rear)glass=obj});
 assert.strictEqual(glass.material.uniforms.rearScale63,mirror.crop63);
 assert.strictEqual(glass.material.uniforms.rear,mirror.tex);
 assert.strictEqual(mirror.main.material.uniforms.rearScale63,mirror.crop63);
 return {mirror,camera,glass}
}
test('Both mirrors keep the original texel centres, including droplets at the wing edge',()=>{
 const {glass}=setup();
 const p=glass.geometry.attributes.position;
 let left=Infinity;
 for(let i=0;i<p.count;i++){
  // v = position.xy * vec2(4, 7.9) + .5. A wet lens shifts U
  // only inside a bead of radius .14. Bound the full wing, not its centre.
  const x=4*p.getX(i),y=7.9*p.getY(i);
  left=Math.min(left,.735+.385*x-.032*Math.abs(x*y)-.14*.65)
 }
 assert.ok(left>.161);
 for(let w=1;w<=692;w++){
  const cut=mirrorMargin63(w),keep=w-cut;
  assert.ok(cut>=0&&keep>=1);
  if(w>=320)assert.ok(cut/w>.15&&cut/w<.161);
  for(const u of [.5-.678/2,.5,.5+.678/2,left,.99,1]){
   const cropped=1+(u-1)*(w/keep);
   assert.ok(Math.abs(cropped*keep+cut-u*w)<1e-9);
   if(cut>0)assert.ok(cropped*keep>=2)
  }
 }
});
test('Every cockpit frame is refreshed at full density across resolution and quality changes',()=>{
 const {mirror,camera}=setup();
 let renders=0,copies=0,freed=0,last;
 const renderer={
  domElement:{},
  setViewport(...args){this.viewport=args},
  setScissor(...args){this.scissor=args},
  setScissorTest(flag){this.scissoring=flag},
  render(scene,cam){
   renders++;
   const [x,y,w,h]=this.scissor;
   assert.deepEqual(this.viewport,[0,0,x+w,h]);
   assert.equal(this.scissoring,true);
   assert.equal(cam.mirror63,(x+w)/w);
   assert.equal(cam.aspect,(x+w)/h);
   assert.ok(cam.projectionMatrix.elements[0]<0);
   assert.equal(y,0)
  },
  copyFramebufferToTexture(tex,offset){
   copies++;
   const [x,y,w,h]=this.scissor;
   assert.deepEqual([offset.x,offset.y,tex.image.width,tex.image.height],[x,y,w,h]);
   if(last===tex)return;
   last=tex;tex.addEventListener('dispose',()=>freed++)
  }
 };
 for(const [width,height,quality] of [[840,360,1],[840,360,1],[840,360,0],[1720,1220,2]]){
  Object.assign(renderer.domElement,{width,height});
  mirror.capture(renderer,{},camera,quality);
  const full=Math.round(Math.min(width*.59,height*1.24,quality?692:390));
  assert.equal(mirror.tex.value.image.width+mirrorMargin63(full),full);
  assert.equal(mirror.tex.value.image.height,Math.round(full/4.68));
  assert.equal(camera.mirror63,1);
  assert.deepEqual(renderer.viewport,[0,0,width,height]);
  assert.equal(renderer.scissoring,false)
 }
 assert.equal(renders,4);assert.equal(copies,4);assert.equal(freed,2);
 renderer.render=()=>{throw Error('context lost')};
 assert.throws(()=>mirror.capture(renderer,{},camera,2),/context lost/);
 assert.equal(camera.mirror63,1);
 assert.equal(renderer.scissoring,false);
 assert.deepEqual(renderer.viewport,[0,0,1720,1220]);
 mirror.dispose();assert.equal(freed,3)
});
