const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const night = fs.readFileSync('night.js', 'utf8');
const index = fs.readFileSync('index.html', 'utf8');
const readme = fs.readFileSync('README.md', 'utf8');

test('final 500 metre cue is enabled by the existing finale setting and fires once per race object', () => {
  assert.match(night, /W1\.finale28!==!1/);
  assert.match(night, /n0&&o0<=500&&finaleRace54!==z1/);
  assert.match(night, /finaleRace54=z1/);
  assert.match(night, /\[62,65,69,74\]\.forEach/);
  assert.equal((night.match(/finaleRace54=z1/g) || []).length, 1);
});

test('result stinger ducks only the music bus and restores smoothly', () => {
  assert.match(night, /case"win":case"loss":\{resultDuck54=n0\+1\.12/);
  assert.match(night, /resultDuck54=n0\+1\.12,t1\(r1,[^;]+\*\.24,\.055\)/);
  assert.match(night, /\*\(t0<resultDuck54\?\.24:1\)/);
  assert.match(night, /t1\(r1,m0\*S5\("music28"\),\.15\)/);
  assert.match(night, /t1\(c1,s==="race"\?S5\("drive28"\):0,\.08\)/);
  assert.doesNotMatch(night, /t1\(c1,[^;]*resultDuck54/);
});

test('R54.1 audio survives the current cache release', () => {
  const version = readme.match(/^# 港山夜行.*R(\d+\.\d+)\s*$/m)?.[1];
  assert.ok(version && Number(version) >= 80);
  assert.ok(index.includes('回程留燈 · R' + version + '</title>'));
  const tags = [...index.matchAll(/\?v=([\d.]+)"/g)];
  assert.ok(tags.length === 4 && tags.every(([,tag]) => tag === version));
  assert.doesNotMatch(index, /v=54\.0/);
  assert.match(readme, /同一場只會響一次/);
  assert.match(readme, /1\.12 秒內降至 24%/);
  assert.match(readme, /沒有增加音訊檔案、網絡流量或存檔欄位/);
});
