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
  part('var ho=', 'function tQ(') + ';const ' + part('V3=[[', ',_A=[{name:') +
  ';return {l3,fo,X2};');
const sim = make({getItem() { return null; }, setItem() {}}, {sim14: false});
const road = sim.l3(0, false);
let straight = 100;
for (let s = 100; s < road.length - 400; s += 2) {
  if (Math.abs(sim.X2(road, s).k) < 0.0003) {
    straight = s;
    break;
  }
}

function emergencyStop({rain, playerKmh, aiKmh, gap, ai=3, race608=''}) {
  const race = sim.fo(road, {car: 0, ai, rival: 1, rain, race608});
  Object.assign(race.p, {
    s: straight, x: 0, v: playerKmh / 3.6, lateral: 0, yaw: 0,
    rail: 0, hit: 0, impact: 0,
  });
  Object.assign(race.bot, {
    s: straight - gap, x: 0, v: aiKmh / 3.6, lateral: 0, yaw: 0,
    rail: 0, hit: 0, impact: 0,
  });
  let minimum = gap;
  let maximumBrake = 0;
  for (let frame = 0; frame < 600; frame++) {
    const before = {player: race.p.hit, bot: race.bot.hit};
    race.step(1 / 120, {steer: 0, throttle: 0, brake: 1, hand: false});
    minimum = Math.min(minimum, race.p.s - race.bot.s);
    maximumBrake = Math.max(maximumBrake, race.bot.brake);
    if (race.p.hit > before.player && race.bot.hit > before.bot) {
      return {hit: true, minimum, maximumBrake};
    }
  }
  return {hit: false, minimum, maximumBrake};
}

test('AI reacts to an equal-speed emergency stop before nine metres', () => {
  const result = emergencyStop({rain: false, playerKmh: 90, aiKmh: 90, gap: 28});
  assert.equal(result.hit, false, result);
  assert.ok(result.minimum > 12, result);
  assert.equal(result.maximumBrake, 1);
});

test('AI leaves contact room for a braking lead car in rain', () => {
  const result = emergencyStop({rain: true, playerKmh: 70, aiKmh: 90, gap: 20});
  assert.equal(result.hit, false, result);
  assert.ok(result.minimum > 5.5, result);
  assert.equal(result.maximumBrake, 1);
});

test('R51.2 AI survives the current cache release', () => {
  assert.match(src, /React to a braking car ahead/);
  assert.match(src, /leadBrake=S0\(t\.brake\|\|0\)/);
  const version = readme.match(/^# 港山夜行.*R(\d+\.\d+)\s*$/m)?.[1];
  assert.ok(version && Number(version) >= 80);
  assert.ok(index.includes('回程留燈 · R' + version + '</title>'));
  const tags = [...index.matchAll(/\?v=([\d.]+)"/g)];
  assert.ok(tags.length === 4 && tags.every(([,tag]) => tag === version));
  assert.doesNotMatch(index, /v=(?:51\.2|52\.0|52\.1|53\.0|54\.0)/);
  assert.match(readme, /48 組緊急煞停對照/);
  assert.match(readme, /沒有更改存檔鍵/);
});

test('faster competitive drivers still brake for a sudden stop in either weather', () => {
  for (const race608 of ['story', 'duel', 'league', 'drama']) {
    for (const ai of [1, 2, 3, 4]) {
      for (const rain of [false, true]) {
        const result = emergencyStop({rain, playerKmh: rain ? 70 : 90,
          aiKmh: 90, gap: rain ? 20 : 28, race608, ai});
        assert.equal(result.hit, false);
        assert.ok(result.minimum > (rain ? 5.5 : 12), JSON.stringify({ai, race608, rain, result}));
      }
    }
  }
});
