const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const js = fs.readFileSync(path.join(root, 'night.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');

test('R49 builds the Repulse Bay landmark once on the beach approach', () => {
  assert.equal((js.match(/function repulseLandmark49\(/g) || []).length, 1);
  assert.equal((js.match(/function repulseArcade49\(/g) || []).length, 1);
  assert.match(js, /repulseArcade49\(3510,-1\),repulseLandmark49\(3540,-1\)/);
  assert.match(js, /A===9&&t>0&&\(e>=3556&&e<=3636\|\|e>=3668&&e<=3780\)/);
});

test('the white twin wings retain their central opening and layered facade', () => {
  assert.match(js, /for\(let side of\[-1,1\]\)/);
  assert.match(js, /const z=side\*14\.2,out=16\+side\*4\.6/);
  assert.match(js, /for\(let floor=0;floor<13;floor\+\+\)/);
  assert.match(js, /D\(16,22\.5,0,10\.2,6\.2,11\.2,stone\)/);
  assert.doesNotMatch(js, /repulseLandmark49[^}]+D\(16,\.5,0,10\.2,28\.2/);
});

test('R49 landmark links survive the R52 cache release', () => {
  assert.match(html, /星期日，九點 · R60\.7/);
  assert.ok((html.match(/v=60\.7/g) || []).length >= 10);
  assert.doesNotMatch(html, /v=(?:50\.0|52\.0|52\.1|54\.0)/);
  assert.match(readme, /## R49　灣岸白樓/);
  assert.match(readme, /drive=repulse&ride=4/);
  assert.match(readme, /drive=repulse&ride=2[^\n]+reverse=1/);
  assert.doesNotMatch(js, /routeDebug49|perfDebug49|setStation49/);
});
