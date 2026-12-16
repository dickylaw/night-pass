// Run with node tests/story-script.test.cjs.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'story-script.js'), 'utf8');
const engine = fs.readFileSync(path.join(root, 'night.js'), 'utf8');
const script = vm.runInNewContext(source + '\nNightScript');
const pairs = vm.runInNewContext(
 source.replace('const dictionary = new Map(pairs);', 'return pairs; const dictionary = new Map(pairs);') + '\nNightScript'
);
const esc = text => JSON.stringify(text).replace(/[^\x00-\x7f]/g, c => '\\u' + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0'));
assert.equal(new Set(pairs.map(p=>p[0])).size, pairs.length, 'No ambiguous source keys');
for (const [before, after] of pairs) {
 assert.ok(engine.includes(esc(before)) || engine.includes(JSON.stringify(before)), 'Missing source line: ' + before);
 assert.notEqual(before, after, 'Revision must change an actual line');
 assert.ok(after.length > 0 && !/[<>]/.test(after), 'No markup in dialogue');
}
const shots = [
 {image:17, who:'阿婷', words:'你架車仲滲唔滲水呀？', fx:'rain', weather:true},
 {image:1, id:'hello', prompt:'三年冇聯絡，你點應佢？', options:['你仲有我電話？','喂，邊位？']},
 {image:2, words:{k:'hello',a:'你張卡片仲攝喺我塊遮光板度。',b:'扮嘢。你唔係連我個電話都刪咗呀？'}},
 {image:17, words:['你一落車就走去車尾做乜呀？','係咪讓我呀？','啱啱嗰隻髮夾彎，你仲係行最入嗰條線。']},
 {image:10, words:{duo30:0,legacy30:['得，算你快。你係咪成晚冇瞓，淨係練嗰隻彎？','','']}},
 {image:21, action:'play', at:[43,52]},
];
const structure = rows => JSON.stringify(rows.map(({words,prompt,options,...rest})=>rest));
const original = structure(shots);
assert.equal(script.revise(shots), shots, 'Film keeps original frame references');
assert.equal(structure(shots),original,'Frame positions, speaker, actions and IDs unchanged');
assert.equal(shots[1].id,'hello');
assert.equal(shots[1].options.length,2);
assert.equal(shots[2].words.k,'hello');
assert.equal(shots[3].words.length,3);
assert.equal(shots[4].words.duo30,0);
assert.equal(shots[4].words.legacy30.length,3);
assert.match(shots[0].words,/德記/);
const snapshot = JSON.stringify(shots);
script.revise(shots);
assert.equal(JSON.stringify(shots),snapshot,'Safe to resume/replay the same film');
assert.match(script.spoken(shots[4],'爭咁少……德叔個盃冇咗喇。'),/爭咁少/);
assert.match(script.spoken(shots[4],'並列第一呀！返去食飯啦，德叔等緊。'),/並列第一/);
assert.match(script.spoken(shots[4],'係呀！快過東峰呀！'),/快過東峰/);
console.log('PASS:',pairs.length,'source lines; choices, result variants, actions and replay identity');
