const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=name=>fs.readFileSync(path.resolve(__dirname,'..',name),'utf8');
const M=vm.runInNewContext(read('start.js')+';NightMenu65');
const src=read('night.js');
const ids=html=>Array.from(html.matchAll(/data-a="(\w+)"/g),m=>m[1]);
const first={season:1,number:'00',label:'開始故事',detail:'序章　兩格空白'};
test('Only one resume action, separate chapter browsing, and a side story shortcut after three seasons',()=>{
 const a=M.body(first,'選擇車隊簽約','T24');
 assert.deepEqual(ids(a),['continueStory','school65','story','duel','clock','world92','clubHub','meets65','motor65']);
 assert.match(a,/駕駛練習，手動油門，不計成績/);
 assert.deepEqual(ids(M.switcher({season:0})),['side65']);
 const start=src.indexOf('function no(A){');
 const dispatch=new Function('A','e0','q0','navigator','location','Et',`
  const Sound={unlock(){},fx(){}},school47=home=>home?'practice':'brief',panelHome65=key=>key;
  `+src.slice(start+'function no(A){'.length,src.indexOf("if(q0==='home65'){",start)));
 const calls=[],location={assign:path=>calls.push(path)},notice=heading=>calls.push(heading);
 const open=(mode,online)=>dispatch('world92',mode,'',{onLine:online},location,notice);
 open('brief',true);
 assert.deepEqual(calls,[]);
 open('home',false);
 assert.deepEqual(calls,['世界計時榜']);
 open('home',true);
 assert.match(calls[1],/^\.\/world\.html(?:\?|$)/);
 assert.equal(calls.length,2);
 for(const [name,expected] of [['school65','practice'],['meets65','meets65'],['motor65','motor65']]){
  assert.equal(dispatch(name,'home',''),expected);
  assert.equal(dispatch(name,'brief',''),undefined)
 }
});
test('The career shortcut reflects the first uncleared round in the active calendar only',()=>{
 const teams=[['德記車房'],['雨線車隊']],races=[['a'],['b'],['c']];
 const career=Object.freeze({ver:1,crew:1,cars:[0],race:{a:{clear:true},c:{clear:true}}});
 assert.equal(M.crewLabel(career,teams,races),'雨線車隊 · 2/3');
 assert.equal(M.crewLabel(career,teams,[races[0]]),'雨線車隊 · 完成');
 for(const invalid of [null,{},false,{...career,crew:12},{...career,ver:0},{...career,cars:[]}]){
  assert.equal(M.crewLabel(invalid,teams,races),'選擇車隊簽約')
 }
});
test('Grouped shortcuts keep the original mode handlers and all thumbnails in the offline package',()=>{
 const panel=(key,online=true)=>M.panel(key,'T24','H16','卓仔','',online);
 const races=panel('meets65'),garage=panel('motor65');
 assert.deepEqual(ids(races),['closePanel65','league','rvOpen','tdOpen','ghHome17']);
 assert.deepEqual(ids(garage),['closePanel65','garage','cabin','book603','classic']);
 assert(!ids(panel('meets65',false)).includes('ghHome17'));
 const assets=Array.from((races+garage).matchAll(/url\((.*?)\)/g),m=>m[1]);
 const cached=new Set(vm.runInNewContext(read('sw.js').split('async function installShell')[0]+';CORE',{self:{registration:{scope:'https://example.test/night-pass/'}}}));
 assert.equal(assets.length,8);
 for(const url of assets)assert.ok(cached.has(url),url)
});
test('The isolated home lesson cannot bypass the chapter 01 entry condition',()=>{
 const can=new Function('required','const introState35=()=>({required});'+
  src.slice(src.indexOf('function canPractise65('),src.indexOf('async function school47('))+';return canPractise65');
 for(const locked of [true,false]){
  const check=can(locked);
  assert(check(true,'home','story',4));
  assert(!check(true,'brief','story',0));
  assert(!check(false,'home','story',0));
  assert(!check(false,'brief','story',1));
  assert.equal(check(false,'brief','story',0),!locked)
 }
});
