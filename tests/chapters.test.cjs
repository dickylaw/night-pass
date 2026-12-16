// Run with node tests/chapters.test.cjs. No browser profile or save files are used.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const P = vm.runInNewContext(read('prologue.js') + '\nNightPrologue');
const chapters = Array.from({length:7}, (_,i)=>({title:'第'+(i+1)+'章'}));
const render = (s, selected=0, last=0, clears={}) => P.strip(s,selected,last,chapters,clears,'<svg></svg>');
const count = (html,regex) => (html.match(regex)||[]).length;

const fresh = P.entry(0,null);
assert.equal(fresh.mode,'start');
const screen = render(fresh);
assert.equal(count(screen,/<button /g),8);
assert.equal(count(screen,/ disabled /g),7);
assert.match(screen,/data-a="introCard"[^>]*aria-current="step"[^>]*>00</);
assert.match(screen,/data-a="ch0"[^>]* disabled [^>]*>01</);
assert.match(screen,/data-a="ch6"[^>]* disabled [^>]*>07</);

for (let i=0; i<P.reel.pre.length; i++) {
  const partial = P.entry(0,Object.freeze({part:'prologue',index:0,frame:i}));
  assert.equal(partial.required,true);
  assert.equal(partial.mode,'resume');
  assert.equal(partial.counter,(i+1)+' / 23');
  assert.equal(count(render(partial),/ disabled /g),7);
}
for (const part of ['pre','grid']) {
  const old = P.entry(0,{index:0,part,frame:0});
  assert.equal(old.required,false);
  assert.equal(old.mode,'bonus');
  const html=render(old,1);
  assert.equal(count(html,/ disabled /g),6);
  assert.match(html,/data-a="ch0"[^>]*aria-current="step"[^>]*>01</);
  assert.equal(count(render(old,0),/ disabled /g),6);
}
for (let n=1;n<=7;n++) {
  const unlocked=P.entry(n,null);
  assert.equal(unlocked.mode,'bonus');
  const html=render(unlocked,0,Math.min(n,6));
  assert.equal(count(html,/ disabled /g),Math.max(0,6-n));
  const post=P.entry(n,{index:n-1,part:'post',frame:0});
  // Finishing the race alone cannot unlock the next chapter during a post scene.
  assert.equal(count(render(post,n,n-1),/ disabled /g),7-n);
}
console.log('PASS: 00 before 01, 23 resume points, seven original chapter indices, legacy saves and replay.');
