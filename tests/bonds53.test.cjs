const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const ui = fs.readFileSync(path.join(root, 'bonds.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'bonds.css'), 'utf8');
const data = fs.readFileSync(path.join(root, 'bonds-data.js'), 'utf8');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');

const {B,N,scene} = vm.runInNewContext(
  fs.readFileSync(path.join(root,'night80.js'),'utf8')+'\n'+data+'\n'+
  ui.replace('return {open,entry,back,cue}', 'return {vignette}')+
  '\n;({B:NightBonds,N:Night80,scene:BondRoom45.vignette})'
);
function ting(log) {
  N.connect({read:()=>log});
  return B.list().find(p=>p.id==='ting')
}
test('Ting keeps the Sham Tseng result and adds a farewell only after her CH.20 choice', () => {
  const run={won:true,time:91,lead:1};
  const log={done:19,choices:{20:'ting'},results:{3:run}};
  const p=ting(log);
  assert.equal(p.events.find(e=>e.id==='result80_3').points,3);
  assert.equal(scene(p).script.length,4);
  log.done=20;
  const cut=scene(ting(log));
  assert.equal(cut.title,'熱檸茶');
  assert.equal(cut.coda[0],'個結');
  assert.match(cut.script.at(-1),/條繩我唔拆/);
  run.lead=-1;
  assert(!ting(log).events.some(e=>e.id==='result80_3'));
  log.choices[20]='man';
  assert.equal(scene(ting(log)).script.length,4);
  assert.match(ui, /class="duoEcho53"/);
  assert.match(css, /\.duoEcho53/);
});

test('branch presentation remains a read-only projection of the chapter log', () => {
  assert.doesNotMatch(ui, /localStorage|setItem|NightSaves/);
  assert.doesNotMatch(data, /duoEcho53|條繩我唔拆/);
  const log={done:21,choices:{13:'man',20:'ting'}};
  const before=JSON.stringify(log);
  assert.equal(scene(ting(log)).script.length,8);
  assert.equal(JSON.stringify(log),before)
});

test('CH.07 progress opens four photos, the fifth requires 90 points, the CH.20 farewell stays separate', () => {
  const before=ting({done:6}),after=ting({done:7});
  assert.equal(after.level,2);
  assert.equal(after.points,52);
  assert.equal(after.art.length,5);
  assert.equal(before.art.at(-1).open,false);
  assert.equal(after.art.filter(a=>a.open).length,4);
  assert.equal(after.art.at(-1).lock,'羈絆 90');
  assert.equal(after.art.at(-1).title,'');
  assert.match(after.art[0].src,/np80\/cg03\.webp$/);
  assert.equal(scene(after).coda,null);
  for(const file of [after.art[0].src,'assets/np80/cg20ting.webp']){
    const image=fs.readFileSync(path.join(root,file));
    assert.equal(image.subarray(0,4).toString(),'RIFF');
    assert.equal(image.subarray(8,12).toString(),'WEBP');
    assert(image.length>50000)
  }
});

test('R93.0 release includes the new gallery and the three story arcs', () => {
  assert.match(index, /回程留燈 · R93\.0/);
  assert.deepEqual([...index.matchAll(/\?v=([\d.]+)"/g)].map(m=>m[1]),Array(4).fill("93.0"));
  assert.doesNotMatch(index, /v=(?:52\.0|52\.1|53\.0|54\.0|79\.0)/);
  assert.match(readme, /^# 港山夜行.*R93\.0/m);
  assert.match(readme, /47 個相簿項目/);
  for(const name of ['回程留燈','第二條匙','少咗邊個'])assert.ok(readme.includes(name));
});
