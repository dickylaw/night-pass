const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const night = fs.readFileSync('night.js', 'utf8');
const index = fs.readFileSync('index.html', 'utf8');
const readme = fs.readFileSync('README.md', 'utf8');

test('manual finish replay retains a longer final attack without slowing automatic results', () => {
  assert.match(night, /A\.length>360&&A\.shift\(\)/);
  assert.match(night, /dt:A\?e\?6200:4e3:3450/);
  assert.match(night, /t0:A\?Math\.min\(e\?4\.8:2\.27,z1\.time-F4\[0\]\.time\):0/);
  assert.match(night, /s=A\?e\?"EXTENDED FINISH REPLAY":"FINISH REPLAY":/);
});

test('extended replay keeps both live car voices and remains read-only', () => {
  assert.match(night, /i\?Sound\.flag\(A,n,l,O1,r\.weather58\):Sound\.grid/);
  assert.equal((night.match(/\\u7D42\\u6BB5\\u91CD\\u64AD/g) || []).length, 4);
  const start = night.indexOf('function B9(A,e=!1)');
  const end = night.indexOf('function oc(', start);
  const replay = night.slice(start, end);
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(replay, /localStorage|K2\(\)|W1\.[A-Za-z0-9_$]+\s*=/);
});

test('R54.0 replay survives the R60.7 release', () => {
  assert.match(index, /星期日，九點 · R60\.7/);
  assert.ok((index.match(/v=60\.7/g) || []).length >= 10);
  assert.doesNotMatch(index, /v=(?:52\.0|52\.1|53\.0|54\.0)/);
  assert.match(readme, /^# 港山夜行.*R60\.7/m);
  assert.match(readme, /186 幀提高至 360 幀/);
  assert.match(readme, /自動播放的結算鏡頭維持原來 4 秒/);
  assert.match(readme, /不會再次計分、派獎或改動章節及羈絆/);
});
