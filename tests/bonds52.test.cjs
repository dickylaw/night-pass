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
  for (const [id,label] of Object.entries({
    choice80_5:'選擇', choice80_20:'選擇', result80_13:'賽果',
    story80_0:'CH.00', story80_21:'CH.21', 'story80_-1':'故事',
    letter67:'來信', side6041:'支線', evening614:'信物'
  })) assert.equal(helpers.eventKind52({id}), label);
});

test('five milestones show exact thresholds without changing relationship data', () => {
  const html = helpers.milestones52({id: 'ting', points: 61, level: 3});
  assert.equal((html.match(/done52/g) || []).length, 3);
  assert.equal((html.match(/current52/g) || []).length, 1);
  for (const label of ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', '初識', '熟悉', '信任', '知己', '羈絆']) {
    assert.match(html, new RegExp(label));
  }
  assert.match(helpers.milestones52({id: 'sho', points: 10, level: 1}), /啟程/);
  assert.match(css, /\.kinMilestones52/);
  assert.match(css, /grid-template-columns:repeat\(4,1fr\)/);
});

test('R80 cache and documentation describe the new story and its separate saves', () => {
  assert.match(index, /回程留燈 · R93\.1/);
  assert.deepEqual([...index.matchAll(/\?v=([\d.]+)"/g)].map(m=>m[1]),Array(4).fill("93.1"));
  assert.doesNotMatch(index, /v=(?:51\.2|52\.0|52\.1|54\.0|79\.0)/);
  assert.match(readme, /14 位角色.*47 個相簿項目/);
  assert.match(readme, /羈絆.*來信/);
  assert.match(readme, /舊版故事和車隊進度不會匯入/);
});
