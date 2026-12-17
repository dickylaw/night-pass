const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const src = fs.readFileSync(require('node:path').join(__dirname,'..','night.js'), 'utf8');

test('Chuen Lung stop signs clear the two canopies and keep the old bus markings', () => {
  const start = src.indexOf('function h1(c1,g1){let k=1.92*J;');
  const end = src.indexOf('function I1(c1,g1)',start);
  assert.ok(start > 0 && end > start);
  for (const J of [-1,1]) {
    const signs=[], markings=[], boxes=[];
    const noop = ()=>{};
    const stop = vm.runInNewContext('('+src.slice(start,end)+')',{
      J,$:noop,E1:noop,C1:noop,r1:noop,V:noop,
      f:0,c:0,g:t=>[0,0,1,1,t],
      s1:(...a)=>boxes.push(a),
      o1:(...a)=>{ if(a[6]===3)markings.push(a[0][2],a[2][2]) },
      X:(x,y,z,w,h,t)=>{ if(t[4]==='stop')signs.push({x,y,z,w,h}) }
    });
    stop('川龍',true);
    assert.equal(signs.length,2);
    const roof = boxes.filter(([x,y])=>y>=2.35);
    assert.ok(roof.length);
    const roofEnd = Math.max(...roof.map(([x,y,z,w,h,d])=>Math.abs(z)+d/2));
    for(const sign of signs){
      assert.ok(Math.abs(sign.z)>roofEnd);
      assert.ok(sign.x-sign.w/2>.039);
    }
    assert.equal(markings.length,12);
    const centre = (Math.min(...markings)+Math.max(...markings))/2;
    assert.ok(Math.abs(centre+J*1.92)<1e-6);
    signs.length=0;
    stop('大橋村',true);
    assert.ok(Math.abs((signs[0].z+signs[1].z)/2+J*1.92)<1e-6);
  }
});

test('Fu Yung Shan plates have one chevron each, pointing towards the spur', () => {
  const start = src.indexOf('function fuPlate47(');
  const end = src.indexOf('\n}',start);
  assert.ok(start > 0 && end > start);
  const draw = vm.runInNewContext('('+src.slice(start,end+2)+')');
  for(const right of [false,true]){
    const paths=[], labels=[];
    const noop = ()=>{};
    draw({
      save:noop,restore:noop,translate:noop,scale:noop,fillRect:noop,
      moveTo:(x,y)=>paths.push([x,y]),beginPath:noop,lineTo:noop,
      fillText:text=>labels.push(text),closePath:noop,fill:noop,
    },0,0,512,64,false,right);
    assert.equal(paths.length,1);
    assert.equal(paths[0][0]>256,right);
    assert.deepEqual(labels,['Fu Yung Shan Road','芙 蓉 山 路']);
  }
  assert.match(src,/_\(287,-1,5\),_\(273,-1,15,1\.54,true\)/);
  assert.match(src,/fuPlate47\(x,0,26,256,72,s,o>0\)/);
});
