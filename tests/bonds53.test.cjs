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

test('Ting interlude reads both the Stonecutters choice and final result', () => {
  assert.match(ui, /rain===13\?\['雨停之前'/);
  assert.match(ui, /rain===7\?\['你冇問過我'/);
  assert.match(ui, /final===15\?'賽果 · 德記勝出'/);
  assert.match(ui, /final===10\?'賽果 · 一起完賽'/);
  assert.match(ui, /class="duoEcho53"/);
  assert.match(css, /\.duoEcho53/);
});

test('branch presentation remains a read-only projection of existing saves', () => {
  assert.doesNotMatch(ui, /localStorage|setItem|NightSaves/);
  assert.doesNotMatch(data, /duoEcho53|雨停之前|你冇問過我/);
  assert.match(readme, /沒有新增存檔欄位/);
});

test('an existing stage IV save receives the new limited photo without a new save field', () => {
  const B = vm.runInNewContext(data + '\nNightBonds');
  const oldSave = {end:true,choices:{promise34:0,hello:0,bet:0,rain:1,meal:0},
    clears:Array.from({length:7},()=>({geo10Time:154,won:true}))};
  const ting = B.list(oldSave).find(p => p.id === 'ting');
  assert.equal(ting.art.length, 5);
  assert.equal(ting.art.at(-1).open, true);
  assert.equal(ting.art.at(-1).limited, true);
  assert.match(ting.art.at(-1).src, /ting53\.webp$/);
  const image = fs.readFileSync(path.join(root, 'assets', 'ting53.webp'));
  assert.equal(image.subarray(0,4).toString(), 'RIFF');
  assert.equal(image.subarray(8,12).toString(), 'WEBP');
  assert(image.length > 200000);
});

test('R60.7 current release boundary is complete', () => {
  assert.match(index, /星期日，九點 · R60\.7/);
  assert.ok((index.match(/v=60\.7/g) || []).length >= 10);
  assert.doesNotMatch(index, /v=(?:52\.0|52\.1|53\.0|54\.0)/);
  assert.match(readme, /^# 港山夜行.*R60\.7/m);
  assert.match(readme, /圖鑑由 46 格擴充至 47 格/);
});
