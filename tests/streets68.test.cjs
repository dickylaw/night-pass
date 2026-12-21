const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const file=f=>fs.readFileSync(path.join(__dirname,'..',f));
const src=file('night.js').toString();
function part(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+a.length);
 assert(i>=0&&j>i,a);
 return src.slice(i,j)
}
const api=new Function(
 part('function tung68(){','function dragonBack46(){')+';'+
 // Story-only roads register themselves against engine globals between these sections.
 part('const stops68=','const storyRoadInfo80')+';'+
 part('function routeStops68(',';function Mc(){')+';'+
 'return {sites68,mesh68,clear68,terrace68,streetMesh68,stopView68,tourSpot68,routeStops68}')();
const routes=Object.keys(api.sites68).map(Number);
test('all new models fit the cleared shoulder and have night lights and a cheaper distant mesh',()=>{
 assert.deepEqual(routes,[6,7,8,9,10,11,12]);
 for(const route of routes){
  const site=api.sites68[route],mesh=api.mesh68(site);
  assert.equal(api.mesh68(site),mesh);
  assert.equal(site.at%2,0);
  assert(api.routeStops68(route).some(row=>row[1]===site.at));
  for(const p of mesh.points){
   const [x,y,z]=p;
   assert(p.every(Number.isFinite));
   assert(x>=1.3&&x<=8&&y>=.119&&y<7&&Math.abs(z)<=6,route+' '+p);
   assert(api.clear68(route,site.at+z,site.side));
   assert(!api.clear68(route,site.at+z,-site.side))
  }
  assert(mesh.faces.some(f=>f.lit62));
  assert(mesh.faces.some(f=>f.detail));
  // Near details can use the larger R68.2 budget. Keep the previous
  // 800-quad cap on distant views and check every model independently.
  const props=mesh.faces.filter(f=>f.surface682);
  assert(props.length>=100&&props.length<=300&&props.every(f=>f.detail));
  assert(mesh.faces.length-props.length<=1450&&mesh.faces.length<=1650);
  assert(mesh.faces.filter(f=>!f.detail).length<800);
  assert.equal(mesh.depth681.length,4*256*256);
  assert(mesh.depth681.some((v,i)=>i%4===0&&v>=80));
  assert(mesh.depth681.some((v,i)=>i%4===1&&v>=80));
  assert(mesh.depth681.some((v,i)=>i%4===2&&v>0));
  for(const f of mesh.faces){
   for(const i of [f.a,f.b,f.c,f.d])assert(mesh.points[i]);
   assert(!/NaN/.test(f.day+f.night))
  }
 }
});
test('the WebGL turnout consumes the shared geometry exactly once and labels both approaches',()=>{
 for(const route of routes){
  let emitted=0,signs=0;
  const site=api.sites68[route],mesh=api.mesh68(site);
  api.streetMesh68(route,(station,side)=>{
   assert.equal(side,site.side);
   return {
    pt:([x,y,z])=>[side*x,y,station+z],
    quad:(a,b,c,d,color,shade,material,uv,rigid)=>{
     for(const point of [a,b,c,d])assert(point.every(Number.isFinite)&&point[0] >= (material===22 ? .01 : .1));
     if(rigid&&mesh.points.includes(a))emitted++
    },
    box:(x,y,z,w,h,d)=>assert(x-w/2>0&&h>0&&d>0),
    panel:(x,y,z,w,h,label,tilt,dir)=>{
     assert.equal(label,site.zh);
     assert([1,-1].includes(dir));
     assert(x-w/2>0);signs++
    }
   }
  },(key,label)=>{assert(['site68','shop681'].includes(key));return label});
  assert.equal(emitted,mesh.faces.filter(face=>!face.canvas682).length);
  assert.equal(signs,4)
 }
});
test('vegetation exclusion covers the existing Pui O petrol station only on its own shoulder',()=>{
 for(const at of [3559,3574,3589]){
  assert(api.terrace68(7,at,1));
  assert(!api.terrace68(7,at,-1));
  assert(!api.terrace68(6,at,1))
 }
 assert(!api.terrace68(7,3550,1));
 assert(!api.terrace68(7,3609,1))
});
test('all route and upper-road bookmarks have a unique offline image and reject out-of-range indices',()=>{
 const sw=file('sw.js').toString();
 const core=vm.runInNewContext(sw.split('async function installShell')[0]+';CORE',{self:{registration:{scope:'https://example.test/night-pass/'}}});
 const sheetURL=core.find(url=>url.startsWith('./assets/spots68.webp?v='));
 assert(sheetURL&&file('night.css').includes(sheetURL));
 const sheet=file('assets/spots68.webp');
 assert.equal(sheet.toString('ascii',8,16),'WEBPVP8X');
 assert.equal(sheet.readUIntLE(24,3)+1,4*384);
 assert.equal(sheet.readUIntLE(27,3)+1,12*216);
 const seen=new Set();
 for(let route=0;route<=12;route++){
  const stops=api.routeStops68(route);
  for(const value of ['-1','',null,String(stops.length),'1e0','02','3a'])assert(!api.tourSpot68(route,value));
  stops.forEach((stop,i)=>{
   assert.equal(api.tourSpot68(route,String(i)),stop);
   seen.add(api.stopView68(route,i))
  })
 }
 assert.equal(seen.size,56)
});

test('end boards face each approach and keep their lettering upright',()=>{
 for(const route of [6,7,9,11,12]){
  const site=api.sites68[route],model=api.mesh68(site);
  const boards=model.faces.filter(f=>f.plaque);
  assert.equal(boards.length,route===12?4:2);
  for(const f of boards){
   const [a,b,c,d]=[f.a,f.b,f.c,f.d].map(i=>model.points[i]);
   assert(f.plaque[5].length>0);
   assert.equal(Math.sign(b[0]-a[0]),-Math.sign(a[2])*site.side);
   assert(a[1]===b[1]&&c[1]===d[1]&&d[1]>a[1]);
   assert.equal(f.surface681,2)
  }
 }
});

test('the apron shares each edge on a bend, in both directions and on a grade',()=>{
 for(const route of routes)for(const direction of [-1,1]){
  const info=api.sites68[route],rows=[];
  const material={uniforms:{local682:{},plinth681:{}}};
  api.streetMesh68(route,(s,side)=>({
   pt:([x,y,z])=>{
    const distance=s-info.at;
    return [side*x+distance*distance*.002,5+distance*.06+y,direction*(distance+z)]
   },
   quad:(a,b,c,d,col,tone,k)=>{
    if(k!==21&&k!==22&&k!==23)return;
    for(const q of [a,b,c,d])assert(q.every(Number.isFinite));
    rows.push({a,b,c,d,k})
   },
   box(){},panel(){}
  }),()=>1,material);
  assert.equal(material.uniforms.plinth681.value,5);
  assert.equal(rows.length,30*6);
  for(let row=0;row<30;row++){
   const band=rows.slice(row*6,(row+1)*6);
   assert.deepEqual(band.map(q=>q.k),[22,22,22,22,23,21]);
   for(const [i,q] of band.entries()){
    if(i>0){
     assert.deepEqual(q.a,band[i-1].d);
     assert.deepEqual(q.b,band[i-1].c);
    }
    if(row>0){
     assert.deepEqual(q.a,rows[(row-1)*6+i].b);
     assert.deepEqual(q.d,rows[(row-1)*6+i].c)
    }
   }
   if(Math.abs(row-15)<=8)assert.equal(band[5].a[1],.119);
  }
 }
});
test('street furniture and contact shadows disappear together from distant Canvas geometry',()=>{
 for(const route of routes){
  const mesh=api.mesh68(api.sites68[route]);
  const far=new Set(mesh.far681.indices);
  assert(mesh.faces.some(f=>f.canvas682));
  assert(!mesh.far681.faces.some(f=>f.surface682||f.canvas682));
  for(const f of mesh.far681.faces)for(const i of [f.a,f.b,f.c,f.d])assert(far.has(i));
  for(const f of mesh.faces.filter(f=>f.canvas682))assert(!far.has(f.a));
 }
});
