const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const night = fs.readFileSync('night.js', 'utf8');
const index = fs.readFileSync('index.html', 'utf8');
const readme = fs.readFileSync('README.md', 'utf8');

const version = readme.match(/^# 港山夜行.*R(\d+\.\d+)\s*$/m)?.[1];

test('R50 scenery survives the current cache release', () => {
  assert.ok(version && Number(version) >= 80);
  assert.ok(index.includes('回程留燈 · R' + version + '</title>'));
  assert.ok(index.includes('night.js?v=' + version + '"'));
  assert.ok(index.includes('NIGHT PASS　/　R' + version + '</small>'));
  assert.doesNotMatch(index, /(?:night|boot|story|bonds|saves|start|return|screens)[^"']*\?v=(?:50\.0|52\.0|52\.1|53\.0|54\.0)/);
});

test('Clear Water Bay college has distinct flanking blocks', () => {
  assert.match(night, /\[2778,-1,"school","三育行政樓","HKAC ADMINISTRATION BLOCK"\]/);
  assert.match(night, /\[2836,-1,"school","三育教學樓","HKAC TEACHING BLOCK"\]/);
  assert.match(night, /\[2807,-1,"school",[^,\]]+,"Hong Kong Adventist College"\]/);
  assert.match(night, /zt\[4\]\.some\(entry=>entry\[0\]===school50\[0\]/);
});

test('low-memory renderer keeps the campus frontage', () => {
  assert.match(night, /S===4&&v===-1&&l1>=2768&&l1<=2850/);
  assert.match(night, /三育行政樓/);
  assert.match(night, /三育教學樓/);
  assert.match(night, /HK ADVENTIST COLLEGE/);
});

test('release notes state the geometry and save boundaries', () => {
  assert.ok(version && readme.startsWith('# 港山夜行') && readme.split('\n')[0].endsWith('R' + version));
  assert.match(readme, /## R50　紅磚校門/);
  assert.match(readme, /古物古蹟辦事處：香港三育書院/);
  assert.match(readme, /存檔鍵名、序章及羈絆資料均未改動/);
});
