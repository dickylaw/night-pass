// From the project root: npm install --no-save playwright && npx playwright install chromium
// Run: node tools/check-story80.cjs [--verbose] [--webgl]
// Offline / no browser: node tools/check-story80.cjs --physics [--verbose] [--sweep]
// To use an installed Chromium instead, set CHROMIUM_PATH to its executable.
// The default uses the canvas fallback. Use --webgl to allow the 3D renderer.
//
// Drive every leg from a fresh save, including the relay handoff and the finale.
// The test only exposes the live race in the browser's in-memory script. It
// advances the normal fixed-step physics with steering, throttle and brakes,
// without rendering each frame or changing a vehicle's speed or position.
// This tests attainability and story progression, not player difficulty or FPS.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const site = 'https://night-pass.test/';
const root = path.resolve(__dirname, '..');
const verbose = process.argv.includes('--verbose');
const source = fs.readFileSync(path.join(root, 'night.js'), 'utf8');
const hook = 'function hm(){';
assert.equal(source.split(hook).length, 2, 'Update the race hook for the current game bundle');
const instrumented = source.replace(hook, () =>
  'window.storyTest80 = () => ({screen:e0, race:z1, road:B0, options:O1, sample:X2, finish:hm});\n' +
  'window.storyDrive88 = ' + runLeg.toString() + ';\n' + hook);

// Executed in the game page, between the grid countdown and the finish screen.
async function drive() {
  // Wait in the browser for the grid's DOM update, before slow WebGL
  // frames or a round trip to the runner can consume the countdown.
  const button = document.querySelector('[data-np80="drive"]');
  if (!button || button.disabled) throw Error('Unavailable story command drive');
  button.click();
  if (window.storyTest80().screen !== 'race') {
    await new Promise((resolve, reject) => {
      const observer = new MutationObserver(() => {
        if (window.storyTest80().screen !== 'race') return;
        observer.disconnect();
        clearTimeout(timer);
        resolve();
      });
      const timer = setTimeout(() => {
        observer.disconnect();
        reject(Error('Grid did not load'));
      }, 30000);
      observer.observe(document.body, {childList: true, subtree: true});
    });
  }
  return window.storyDrive88(window.storyTest80(), Night80);
}

function runLeg({screen, race, road, options, sample, finish}, Night80, pace = 1) {
  if (screen !== 'race' || race.time !== 0 || race.done) throw Error('Missed the start');
  const n = options.chapter80, player = race.p, points = road.points;
  const targets = new Float32Array(points.length);
  const brake = 8.6 * (options.rain ? .83 : 1);
  // Work back from the line to find safe approach speeds. The 2 m road samples
  // contain both raw curvature and the same filtered curvature used by the car.
  for (let i = points.length - 1; i >= 0; i--) {
    const pt = points[i], bend = Math.abs(.9 * pt.bend609 + .1 * pt.k);
    const apex = Math.sqrt(player.spec.grip / Math.max(1e-6, bend));
    const approach = i === points.length - 1 ? player.spec.top :
      Math.sqrt(targets[i+1] ** 2 + 4 * brake + 16.5 * Math.min(0, points[i+1].y - pt.y));
    targets[i] = Math.min(player.spec.top, apex, approach);
  }
  // Leave space for a side-by-side pass on the tightest courses.
  const offset = n === 21 && options.leg80 === 2 ? -1.5 :
    [9, 10, 19].includes(n) || (n === 14 && options.leg80 === 2) ? -1.2 :
    n === 16 ? 1.2 : 0;
  for (let frame = 0; frame < 60 * 600 && !race.done; frame++) {
    const pt = sample(road, player.s + player.v * .16), grip = player.w14.grip ?? 1;
    const turn = (.9 * pt.bend609 + .1 * pt.k) * player.v ** 2 / (player.spec.grip * grip)
      - .75 * (player.x - offset) - .13 * player.lateral;
    const j = Math.min(targets.length - 1, Math.round((player.s + player.v * .06) / 2));
    let speed = pace * targets[j] * Math.sqrt(grip);
    if (n === 5) {
      const gap = player.s - race.bot.s;
      if (gap >= 22) speed = Math.min(speed, Math.max(5, race.bot.v - (gap - 22) / 7));
    }
    // Keep the left lane and pace Ting for the long-exposure photograph.
    if (n === 10 && player.s < road.length * .63 && player.s > race.bot.s - 10) {
      speed = Math.min(speed, Math.max(5, race.bot.v - (player.s - race.bot.s) / 3));
    }
    const input = {
      steer: Math.max(-1, Math.min(1, turn)), throttle: +(speed >= player.v),
      brake: Math.max(0, Math.min(1, (player.v - speed) * 1.6)), hand: false
    };
    race.step(1/120, input);
    race.step(1/120, input);
    if ([1,5,6,10,13,14].includes(n)) Night80.observe(race, road, options);
  }
  if (!race.done || player.s < road.length - .01) throw Error('Did not reach the finish');
  const lead = (race.bot ? race.otherTime() : options.limit80) - race.time;
  finish(); // Use the game's result handler to grade the objective and save the checkpoint.
  return {
    chapter: n, leg: options.leg80, route: options.route, driver: options.you80,
    reverse: !!options.reverse, elevation: points.at(-1).y - points[0].y,
    chassis: !!player.spec.chassis88, power: !!player.spec.power88,
    dawn: race.sky88?.dawn88, rain: race.sky88?.rain,
    rival: options.opp80, car: options.rival, tactic: options.kind26, lead, time: race.time, hits: player.hit, wear: !!player.w14.sim,
    passed: race.won, photo: race.photo83, escort: race.escort91, checkpoint: Night80.state().checkpoint
  };
}

async function playThrough(browser, wear) {
  const mode = wear ? 'Wear' : 'Arcade';
  const page = await browser.newPage({
    viewport: {width: 844, height: 390}, serviceWorkers: 'block', reducedMotion: 'reduce'
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // Local, same-origin responses keep the page's normal stylesheet and boot checks.
  await page.route('**/*', r => {
    const url = new URL(r.request().url());
    if (url.origin + '/' !== site) return r.abort();
    if (url.pathname === '/night.js') return r.fulfill({contentType: 'application/javascript', body: instrumented});
    const file = path.resolve(root, '.' + url.pathname);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return r.abort();
    return r.fulfill({path: file});
  });
  await page.addInitScript(wear => {
    localStorage.setItem('np.night-pass.80', JSON.stringify({
      sim14: wear, assist: true, muted: true, quality: 0, cinema: false, auto: false
    }));
  }, wear);
  await page.goto(site + 'index.html');
  await page.waitForSelector('[data-a=story]', {timeout: 15000});
  await page.evaluate(() => document.querySelector('[data-a=story]').click());
  const select = key => page.evaluate(cmd => {
    const b = document.querySelector('[data-np80="' + cmd + '"]');
    if (!b || b.disabled) throw Error('Unavailable story command ' + cmd);
    b.click();
  }, key);
  const skip = () => page.evaluate(() => {
    for (let i = 0; i < 6 && document.querySelector('.scene80'); i++) {
      const action = key => document.querySelector('[data-scenecmd="' + key + '"]');
      (action('pick') || action('confirm') || action('skip')).click();
    }
    if (document.querySelector('.scene80')) throw Error('Stuck in dialogue');
  });
  const state = () => page.evaluate(() => Night80.state());
  await checkProgress({mode,wear,state,skip,select,errors,race:()=>page.evaluate(drive)});
  assert.equal(await page.locator('#ending89').count(), 1, 'Missing ending');
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('np.night-pass.80')).saga80.done), 21);
  await page.close();
}

async function checkProgress({mode,wear,state,skip,select,errors,race}) {
  let races = 0, hits = 0;
  const newRoads = {3:13, 10:14, 12:15, 13:13, 15:15, 18:14};
  for (let n = 0; n <= 21; n++) {
    const chapter = mode + ' CH.' + String(n).padStart(2, '0');
    assert.equal((await state()).done, n-1, chapter);
    await select('go');
    await skip();
    const legs = n === 20 ? 0 : n === 14 || n === 21 ? 2 : 1;
    let total = 0, clean = true;
    for (let leg = 1; leg <= legs; leg++) {
      const label = chapter + ' leg ' + leg;
      const r = await race();
      if (verbose || !r.passed) console.log(label, r.driver, '/', r.rival,
        r.time.toFixed(2) + ' s, lead ' + r.lead.toFixed(2) + ' s, hits ' + r.hits);
      assert.deepEqual([r.chapter, r.leg, r.wear], [n, leg, wear], label);
      assert.equal(r.chassis, r.driver === 'sho' && n >= 9, label + ' chassis');
      assert.equal(r.power, r.driver === 'sho' && n >= 17, label + ' gearbox');
      assert.equal(r.dawn != null, n === 21 && leg === 2, label + ' light');
      assert.ok(r.passed && r.time > 0 && Number.isFinite(r.lead), label + ' failed');
      assert.equal(r.checkpoint?.part, leg < legs ? 'grid' : 'post', label);
      if (n in newRoads) assert.equal(r.route, newRoads[n], label);
      if (n === 10) assert.equal(r.photo, 2, 'Perfect photo was not taken');
      if (n === 5) assert.ok(r.escort.complete && !r.escort.loss && r.escort.gap > 0 && r.escort.gap <= 45, 'Escort broken before the line');
      if (n === 14) assert.deepEqual([r.driver, r.rival], leg === 1 ? ['ting','jason'] : ['sho','viv'], label);
      if (n === 21) {
        assert.deepEqual([r.rival, r.car], ['lei', 16], label);
        assert.equal(r.tactic === 'lastDescent80', leg === 2, label);
        assert.equal(r.reverse, leg === 1, label);
        assert.ok(leg === 1 ? r.elevation > 670 : r.elevation < -670, label);
        if (leg === 2) assert.ok(r.dawn === 1 && r.rain < .1, label);
      }
      total += r.time;
      hits += r.hits;
      clean = clean && r.hits === 0;
      races++;
      await select('continue');
    }
    if (legs) await skip();
    const s = await state();
    assert.equal(s.done, n, chapter + ' did not unlock next chapter');
    if (legs) assert.equal(s.results[n]?.time, total, chapter + ' saved time');
    if (legs) assert.equal(!!s.results[n]?.clean83, clean, chapter + ' saved clean result');
    if (n === 10) assert.equal(s.results[n]?.photo83, 2, chapter + ' saved photo');
    assert.deepEqual(errors, [], chapter);
  }
  assert.equal(races, 23);
  const final = await state();
  assert.equal(Object.keys(final.results).length, 21);
  assert.deepEqual(Object.keys(final.choices), ['5', '13', '20']);
  assert.equal(final.first, null);
  assert.equal(final.checkpoint, null);
  console.log(mode + ': 22 chapters, ' + races + ' legs passed, ' + hits + ' hits, credits reached');
}

// Share the same inputs, grading, choices, saves and assertions as the browser.
// Only the DOM is replaced by the existing story fixture. Include the seven
// extended roads and three story roads as well as the six original routes.
async function physics(wear) {
  const {game, slice} = require('../tests/story80-fixture.cjs');
  const part = (a,b) => slice(source,a,b);
  const {fo,l3,X2} = new Function('localStorage','W1',
    part('var ho=', 'function tQ(') + ';const ' + part('V3=[[', ',_A=[{name:') +
    ';const r8=[],r2=[],Gi=[],o5=[],f9=[],zt=[],y7=[],vA={},p0=[];' +
    part('for(const[A,e]of XA.entries()){const t=A+10,','function g3(A={})') +
    part('function rm(A,e){', 'var fc=') + part('const storyRoadInfo80 =', 'function routeStops68(') +
    ';return {fo,l3,X2}')({getItem:()=>null, setItem(){}}, {sim14:wear});
  const mode = wear ? 'Wear' : 'Arcade';
  const roadFor = o => l3(o.route,o.reverse);
  const g = game({}, {road:o=>({road:'test',length:roadFor(o).length,date:'test',image:'test'})});
  g.night.book();
  const sample = (options,pace,commit) => {
    const road = roadFor(options);
    assert.equal(road.route,options.route);
    const race = fo(road,{...options,race608:'story',assist:true});
    if(race.bot) assert.equal(race.bot.spec.fleetId,options.rival,'Unexpected opponent car');
    return runLeg({screen:'race',race,road,options,sample:X2,
      finish:()=>{if(commit)g.night.finish(race,options)}},g.night,pace);
  };
  const skip = () => {
    if(g.screen!=='dialogue')return;
    const id = {5:'ken',13:'man',20:'ting'}[g.scene.n];
    if(id && g.scene.part==='pre')g.scene.onChoice(id);
    g.scene.onDone();
  };
  const race = () => {
    g.click('drive');
    if(process.argv.includes('--sweep')){
      // Changing braking targets does not scale the vehicle's actual speed.
      const rows=[.92,.96].map(pace=>sample(g.opt,pace,false));
      console.log(mode, g.opt.chapter80+'.'+g.opt.leg80, 'lead at 92%, 96% targets',
        ...rows.map(r=>r.lead.toFixed(2)+'s ('+r.hits+' hits)'));
    }
    return sample(g.opt,1,true);
  };
  await checkProgress({mode,wear,state:g.night.state,skip,select:g.click,errors:[],race});
  assert.equal(g.screen,'end');
  assert.equal(g.save.done,21);
}

(async () => {
  if(process.argv.includes('--physics')){
    for(const wear of [false,true])await physics(wear);
    return;
  }
  const {chromium} = require('playwright');
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: process.argv.includes('--webgl') ? [] : ['--disable-webgl']
  });
  try {
    await Promise.all([false, true].map(wear => playThrough(browser, wear)));
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
