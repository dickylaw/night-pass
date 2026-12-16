const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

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
  assert.doesNotMatch(data, /R52\.1|duoEcho53|雨停之前|你冇問過我/);
  assert.match(readme, /沒有新增存檔欄位/);
});

test('R52.1 deploy boundary is complete', () => {
  assert.match(index, /羈絆分支 · R52\.1/);
  assert.ok((index.match(/v=52\.1/g) || []).length >= 10);
  assert.doesNotMatch(index, /v=52\.0/);
  assert.match(readme, /^# 港山夜行.*R52\.1/m);
});
