const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'night.js'), 'utf8');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');

function smoothstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

test('rear-view exposure lifts shadows without lifting highlights', () => {
  assert.match(src, /float rearLuma=dot\(c,vec3\(\.2126,\.7152,\.0722\)\)/);
  assert.match(src, /c\*=1\.\+\.24\*\(1\.-smoothstep\(\.13,\.42,rearLuma\)\)/);
  const shadowGain = 1 + .24 * (1 - smoothstep(.13, .42, .08));
  const highlightGain = 1 + .24 * (1 - smoothstep(.13, .42, .5));
  assert.equal(shadowGain, 1.24);
  assert.equal(highlightGain, 1);
});

test('right mirror uses a separate restrained shadow lift', () => {
  assert.match(src, /float sideLuma=dot\(rgb,vec3\(\.2126,\.7152,\.0722\)\)/);
  assert.match(src, /rgb\*=1\.\+\.22\*\(1\.-smoothstep\(\.14,\.44,sideLuma\)\)/);
  assert.equal(1 + .22 * (1 - smoothstep(.14, .44, .08)), 1.22);
  assert.equal(1 + .22 * (1 - smoothstep(.14, .44, .5)), 1);
});

test('R51.1 mirrors survive the current cache release', () => {
  const version = readme.match(/^# 港山夜行.*R(\d+\.\d+)\s*$/m)?.[1];
  assert.ok(version && Number(version) >= 80);
  assert.ok(index.includes('回程留燈 · R' + version + '</title>'));
  const tags = [...index.matchAll(/\?v=([\d.]+)"/g)];
  assert.ok(tags.length === 4 && tags.every(([,tag]) => tag === version));
  assert.doesNotMatch(index, /v=(?:51\.2|52\.0|52\.1|54\.0)/);
  assert.match(readme, /## R51\.1　夜鏡曝光/);
  assert.match(readme, /AI、操控、碰撞、賽事時間、改裝數值、故事、00 解鎖/);
});
