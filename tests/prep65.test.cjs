const {test}=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','night.js'),'utf8');
const from=src.indexOf('function prep65('),to=src.indexOf('function V2(){',from);
assert.ok(from>=0&&to>from);
function grid(auto,overrides={}){
 const saved={auto,car:4,assist:false,choices:{promise34:1},mark30:{part:'grid',index:0,frame:0}};
 const actions=[];
 const document={activeElement:{matches:()=>false}};
 const YA={contains:()=>false};
 const vars={e0:'brief',c0:'story',y0:0,q0:'',...overrides};
 const setup=new Function('W1','K2','V2','M0','YA','document',...Object.keys(vars),
  src.slice(from,to)+';return {html:()=>prep65("原裝 T24",W1.auto),pick:setPrep65}');
 const menu=setup(saved,()=>actions.push('save'),()=>actions.push('render'),key=>key,YA,document,...Object.values(vars));
 return {...menu,saved,actions}
}
test('The first story race states its goal and reflects the existing pedal setting without writing',()=>{
 for(const setting of [undefined,false,true]){
  const menu=grid(setting),html=menu.html();
  assert.match(html,/單人・不限時/);
  assert.match(html,/駛到終點/);
  assert.match(html,/原裝 T24/);
  assert.match(html,/左手輕按轉向/);
  assert.match(html,/煞車/);
  assert.equal(html.includes('按踏板下半部'),!!setting);
  assert.equal(html.includes('上推加速'),!setting);
  assert.ok(html.includes('data-a="prepManual" aria-pressed="'+!setting+'"'));
  assert.ok(html.includes('data-a="prepAuto" aria-pressed="'+!!setting+'"'));
  menu.pick(!!setting);
  assert.equal(menu.saved.auto,setting);
  assert.deepEqual(menu.actions,[])
 }
});
test('A deliberate pedal change saves only the preference and refreshes the briefing',()=>{
 const menu=grid(false),before=structuredClone(menu.saved);
 menu.pick(true);
 assert.deepEqual(menu.saved,{...before,auto:true});
 assert.match(menu.html(),/自動加速/);
 menu.pick(true);
 assert.deepEqual(menu.actions,['save','render']);
 menu.pick(false);
 assert.deepEqual(menu.actions,['save','render','save','render']);
 assert.deepEqual(menu.saved,before)
});
test('No stale accelerator action applies after leaving chapter 1 or opening another panel',()=>{
 for(const scope of [{e0:'race'},{c0:'duel'},{y0:1},{q0:'settings'}]){
  const menu=grid(false,scope);
  menu.pick(true);
  assert.equal(menu.saved.auto,false);
  assert.deepEqual(menu.actions,[])
 }
});
