const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const src = fs.readFileSync(path.join(__dirname, '..', 'night.js'), 'utf8');
const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const readme = fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8');
function part(from, to) {
  const start = src.indexOf(from);
  const end = src.indexOf(to, start + from.length);
  assert.ok(start >= 0 && end > start, `missing ${from}`);
  return src.slice(start, end);
}

const make = new Function('localStorage', 'W1',
  part('var ho=', 'function tQ(') +
  ';const ' + part('V3=[[', ',_A=[{name:') +
  ';return {f8,w8,O3,Y4};');
const sim = make({getItem() { return null; }, setItem() {}}, {sim14: false});
const road = {k: 0, w: 20, grade: 0};

function steering(speed, pressFrames, totalFrames = 36, ai = false) {
  const car = sim.w8(0, sim.O3(0, 0, false));
  car.v = speed / 3.6;
  car.speed = speed;
  car.rpm = 5500;
  let peak = 0;
  for (let frame = 0; frame < totalFrames; frame++) {
    sim.f8(car, {
      steer: frame < pressFrames ? 1 : 0,
      throttle: 1,
      brake: 0,
      hand: false,
    }, road, 1 / 60, false, true, ai);
    sim.Y4(car, 1 / 60);
    peak = Math.max(peak, car.steer);
  }
  return {car, peak};
}

test('short taps become progressive above urban speed', () => {
  const low = steering(50, 5);
  const medium = steering(80, 5);
  const high = steering(120, 5);
  const veryHigh = steering(160, 5);

  assert.ok(low.peak > 0.53 && low.peak < 0.55, low);
  assert.ok(medium.peak < low.peak && medium.peak > high.peak, medium);
  assert.ok(high.peak < 0.43 && high.peak > veryHigh.peak, high);
  assert.ok(veryHigh.peak < 0.37, veryHigh);
  assert.ok(high.car.x < 0.31, high.car.x);
  assert.ok(veryHigh.car.x < high.car.x, [veryHigh.car.x, high.car.x]);
});

test('holding steer still reaches full lock and release still recentres', () => {
  const held = steering(160, 120, 120);
  assert.ok(held.peak > 0.99, held.peak);

  const released = steering(120, 5, 24);
  assert.ok(Math.abs(released.car.steer) < 0.01, released.car.steer);
});

test('AI steering and straight-line throttle release keep their prior behaviour', () => {
  const player = steering(120, 5, 5);
  const ai = steering(120, 5, 5, true);
  assert.ok(ai.peak > player.peak + 0.2, [ai.peak, player.peak]);

  const car = sim.w8(0, sim.O3(0, 0, false));
  car.v = 25;
  for (let frame = 0; frame < 90; frame++) {
    sim.f8(car, {steer: 0, throttle: frame < 30 ? 1 : 0, brake: 0, hand: false},
      road, 1 / 60, false, true, false);
  }
  assert.equal(car.x, 0);
  assert.equal(car.lateral, 0);
  assert.equal(car.slip, 0);
});

test('R51 handling survives the current cache release', () => {
  const version = readme.match(/^# 港山夜行.*R(\d+\.\d+)\s*$/m)?.[1];
  assert.ok(version && Number(version) >= 80);
  assert.ok(index.includes('回程留燈 · R' + version + '</title>'));
  const tags = [...index.matchAll(/\?v=([\d.]+)"/g)];
  assert.ok(tags.length >= 10 && tags.every(([,tag]) => tag === version));
  assert.doesNotMatch(index, /v=(?:51\.2|52\.0|52\.1|54\.0)/);
  assert.match(readme, /## R51　高速定舵/);
  assert.match(readme, /AI 保留原有反應和走線/);
  assert.match(readme, /未更改任何存檔鍵名/);
});
