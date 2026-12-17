const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'night.js'), 'utf8');
const section = (from,to) => {
  const i = src.indexOf(from), j = src.indexOf(to, i+1);
  assert.ok(i >= 0 && j > i);
  return src.slice(i,j);
};
const parts = vm.runInNewContext(section('function label605(', 'function w7(') +
  '\n({sidewall605,rotor605,label605})', {
    compounds58:['街胎','半熱熔','雨胎'], Ai:[,,,['brakes','煞車',['原裝','運動','競賽']]]
  });

test('garage tyre stamps face outwards on both sides, within the tyre and clear of the rim', () => {
  const counts = [];
  for(const tyre of [0,1,2]){
    for(const side of [-1,1]){
      const points = [], colors = new Set();
      const strip = (rows,[color])=>{points.push(...rows.flat()); colors.add(color)};
      const point = (r,x,angle)=>[side*x,r*Math.cos(angle),r*Math.sin(angle)];
      const stems = [];
      parts.sidewall605(strip, (...args)=>stems.push(args), point, side, tyre);
      assert.equal(stems.length, 2);
      assert.ok(colors.has([0xf2be53,0xff5133,0x32c5ff][tyre]));
      assert.ok(points.length > 100 && points.length < 600);
      for(const [x,y,z] of points){
        assert.ok(x*side >= 127 && x*side < 128);
        assert.ok(Math.hypot(y,z)>266 && Math.hypot(y,z)<305);
      }
      assert.ok(points[0][2]*side > 0);
      if(side===1)counts.push(points.length);
    }
  }
  assert.equal(new Set(counts).size,3);
});

test('rotor cuts reflect the brake kit independent of the compound', () => {
  const counts = [0,1,2].map(brakes=>{
    let n=0;
    parts.rotor605(()=>n++, (r,d,a)=>[r,d,a], brakes);
    return n;
  });
  assert.ok(counts[0] > 0 && counts[0] < counts[1] && counts[1] < counts[2]);
  assert.equal(parts.label605({tyres:2,brakes:1}),'雨胎 · 運動煞車');
});

test('WebGL garage keeps separate caches for tyres, brakes, stance and race meshes', () => {
  const view = vm.runInNewContext('({' + section('car(A,e={},t=0){','resize(A,e,t=1){') +
    ',cars:new Map()})', {d7:()=>({}),b7:()=>{},_u:()=>{}});
  const make = (tyres,brakes,stance=0) => view.car(0,{studio605:{tyres,brakes},stance15:[0,stance]});
  const a=make(0,0);
  assert.strictEqual(a,make(0,0));
  assert.notStrictEqual(a,view.car(0,{}));
  assert.notStrictEqual(a,make(1,0));
  assert.notStrictEqual(a,make(0,2));
  assert.notStrictEqual(a,make(0,0,1));
  assert.equal(view.cars.size,4);
});
