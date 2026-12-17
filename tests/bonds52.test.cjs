const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const ui = fs.readFileSync(path.join(root, 'bonds.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'bonds.css'), 'utf8');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const helpers = vm.runInNewContext(
  ui.replace('return {open,entry,back,cue}', 'return {eventKind52,milestones52}') +
  '\nBondRoom45'
);

test('bond history distinguishes choices, results, meetings and story memories', () => {
  assert.equal(helpers.eventKind52({id: 'promise34'}), '選擇');
  assert.equal(helpers.eventKind52({id: 'rainRace'}), '賽果');
  assert.equal(helpers.eventKind52({id: '31run'}), '賽果');
  assert.equal(helpers.eventKind52({id: '31start'}), '相遇');
  assert.equal(helpers.eventKind52({id: 'garage'}), '故事');
});

test('four milestones show exact thresholds without changing relationship data', () => {
  const html = helpers.milestones52({id: 'ting', points: 61, level: 3});
  assert.equal((html.match(/done52/g) || []).length, 3);
  assert.equal((html.match(/current52/g) || []).length, 1);
  for (const label of ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', '相識', '片段', '信任', '珍藏']) {
    assert.match(html, new RegExp(label));
  }
  assert.match(helpers.milestones52({id: 'xiang', points: 10, level: 1}), /啟程/);
  assert.match(css, /\.kinMilestones52/);
  assert.match(css, /grid-template-columns:repeat\(4,1fr\)/);
});

test('R52.1 survives the R54 cache release and documents old-save preservation', () => {
  assert.match(index, /星期日，九點 · R60\.7/);
  assert.ok((index.match(/v=60\.7/g) || []).length >= 10);
  assert.doesNotMatch(index, /v=(?:51\.2|52\.0|52\.1|54\.0)/);
  assert.match(readme, /## R52\.1　阿婷羈絆分支/);
  assert.match(readme, /## R52\.0　羈絆里程/);
  assert.match(readme, /舊存檔會用原有資料即時重建同一進度/);
});
