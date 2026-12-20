const fs=require('fs'),assert=require('node:assert/strict'),test=require('node:test');
const path=require('node:path');
const load=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const S=new Function(load('scenes80.js')+';return Scenes80')();
const radio=new Function('Night80','Image',load('race-radio.js')+';return NightRadio606')(S,class {});
function series(n,leg80,duration=160,s=5700){
 const r={p:{s:0,x:0,v:30,hit:0,brake:0,steer:0},bot:n===6?null:{s:5,x:0,v:28}};
 const options={mode:'story80',chapter80:n,leg80,margin80:-.38,end:s};
 const c=radio.controller(options,r);
 if(!c)return {};
 radio.bind(r,options);
 for(let i=0;i<duration*10;i++){
  const f=i/(duration*10);
  r.p.s=s*f;
  if(r.bot)r.bot.s=r.p.s+(f<.48?10:-11);
  if(n===1&&f>.76&&f<.8)r.p.hit=1;
  if(n===5&&f>=.44){r.bot.s=r.p.s-18;r.escort91={active:true}}
  let e=c.tick(i/10);
  if(e){assert.ok(e.id);assert.ok(e.text);assert.match(radio.portrait(e)[0],new RegExp('^np85/mood/'+e.id+'-'));assert.equal(c.tick(i/10),e)}
 }
 r.done=true;assert.equal(c.tick(duration),null);
 const win=radio.finish80(r,true,1.031),fail=radio.finish80(r,false,0);
 assert.equal(fail,null);
 return {log:c.log.filter(x=>x.scripted).map(m=>m.id),win,all:c.log}
}
test("100 scripted radio cues across 20 driving chapters and both legs",()=>{
 let count=0;
 for(let n=1;n<=21;n++){
  if(n===20)continue;
  let q=series(n,n===21||n===14?2:1);
  const {win}=q;
  if(n===21||n===14){
   const first=series(n,1);
   assert.equal(first.win,null);if(n===21)q.log.unshift(...first.log);
   if(n===14)assert.match(q.all[0].text,/Jason 搶到 0.38 秒/);
  }
  if(n===6||n===14)assert.match(win.text,/1\.03 秒/);
  let ids=q.log.concat(win?[win.id]:[]);
  assert.deepEqual(ids,S.chapters[n].radio.map(x=>x.id),'n '+n);
  count+=ids.length
 }
 assert.equal(count,100);
});
test('Minor timing changes do not reintroduce stale invented margins',()=>{
 for(const n of [6,11,14]){
  const r=series(n,2,52,1950);
  assert.doesNotMatch(JSON.stringify(r),/零點一二秒|零點四秒|輸足兩個車位|零點八秒/);
 }
});
test("Debounced position changes produce rival-specific portrait + callback",()=>{
 const rivals={ting:'阿婷',viv:'Vivienne',ken:'阿健',bin:'鬼手彬',lei:'雷震',man:'嘉雯',jason:'Jason',snow:'藍雪',fish:'小魚',fire:'火雞哥'};
 for(const [id,driver] of Object.entries(rivals)){
  const r={p:{s:100},bot:{s:112},rival58:driver};
  const c=radio.controller({mode:'duel',driver,end:5500},r);
  assert.equal(c.tick(3).id,id);r.p.s=120;c.tick(7);
  assert.equal(c.tick(7.4).tag,'超車');r.p.s=200;c.tick(13);
  assert.equal(c.tick(14.6).tag,'追趕');
  r.p.s=100;c.tick(19);assert.equal(c.tick(19.4).tag,'反超')
 }
});
test('tandem partner, fresh log, silent clock and no radio in CH20',()=>{
 const active={p:{s:88},bot:{s:100},rival58:'阿婷'};
 let c=radio.controller({mode:'tandem57',end:1000},active);
 assert.equal(c.tick(3).id,'sho');
 c=radio.controller({mode:'duel',end:400},active);assert.equal(c.log.length,0);
 assert.equal(radio.controller({mode:'clock'},active),null);
 assert.equal(radio.controller({mode:'story80',chapter80:20},active),null);
 assert.equal(series(0,1,30,850).log[0],'ting')
});

test('CH20 farewell comes back once in the second leg while keeping both original final calls',()=>{
 try{
  for(const [id,needle] of [['ting','燒鵝脾'],['man','得我同你'],['snow','兜風'],['viv','飲杯啡']]){
   S.state=()=>({choices:{20:id}});
   const a=series(21,1),b=series(21,2);
   assert.deepEqual(a.log,['lei','bin']);
   assert.deepEqual(b.log,['snow',id,'man','ting']);
   const echoes=b.all.filter(m=>m.text.includes(needle));
   assert.equal(echoes.length,1);assert.equal(echoes[0].id,id);
   assert.match(b.all.at(-1).text,/返屋企/)
  }
 }finally{delete S.state}
});
test('every actor keeps one outfit across five high-resolution radio expressions',()=>{
 const actors=['sho','ting','man','snow','viv','fish','lam','tak','ken','fire','jason','bin','dad','lei'];
 for(const id of actors){
  const names=['serious','smile','worry','angry','blink'];
  const keys=['focus','laugh','pout','angry','blink'].map(mood=>radio.portrait({id,mood})[0]);
  assert.deepEqual(keys,names.map(k=>'np85/mood/'+id+'-'+k));
  assert.equal(radio.portrait({id,mood:'__proto__'})[0],keys[0]);
  assert.equal(radio.portrait({id,mood:'focus',tag:'擦碰'})[0],keys[3]);
  for(const key of keys)assert.ok(fs.existsSync(path.join(__dirname,'..','assets',key+'.webp')))
 }
});
test('all 12 live correspondents can check in once, independently of the opponent',()=>{
 for(const id of ['ting','man','snow','viv','fish','lam','tak','ken','fire','jason','bin','lei']){
  const r={p:{s:100},bot:{s:110},rival58:'阿健'};
  const c=radio.controller({mode:'duel',end:2100,mail67:{id,text:'嚟信試音。'}},r);
  assert.equal(c.tick(3).id,'ken');
  r.p.brake=.9;assert.equal(c.tick(9),null);
  r.p.brake=0;const msg=c.tick(10);
  assert.equal(msg.id,id);assert.equal(msg.tag,'來信');
  c.tick(24);assert.equal(c.log.filter(m=>m.tag==='來信').length,1);
 }
});
test('a clean race does not trigger CH01 collision dialogue',()=>{
 const r={p:{s:200,hit:0},bot:{s:220}};
 const c=radio.controller({mode:'story80',chapter80:1,end:5000},r);
 for(let j=1;j<50;j++){
  r.p.s=j*100;r.bot.s=r.p.s+70;c.tick(j*3)
 }
 assert.ok(!c.log.some(m=>m.id==='tak'));
 assert.ok(!c.log.some(m=>m.text.includes('入彎角度')));
});

test('Ken only asks for the final tow when the escort is still intact',()=>{
 const call=(escort91,gap=10)=>{
  const r={p:{s:4300},bot:{s:4300-gap},escort91};
  const c=radio.controller({mode:'story',chapter80:5,end:5000},r);
  return c.tick(160)
 };
 assert.equal(call({active:true,loss:'behind'}),null);
 assert.equal(call({active:true,loss:'far'}),null);
 assert.equal(call({active:true},-1),null);
 assert.equal(call({active:true},46),null);
 assert.equal(call({active:true}).id,'ken')
});

test('Ken changes from a rival to an escort partner, then returns as a test teammate',()=>{
 const escort=series(5,1).all.filter(e=>e.id==='ken'&&e.scripted);
 assert.deepEqual(escort.map(e=>e.kind),['duel','pair']);
 const testRun=series(17,1);
 assert.ok(testRun.all.some(e=>e.id==='ken'&&e.kind==='pair'));
 assert.ok(!testRun.all.some(e=>e.id==='ken'&&e.kind==='duel'));
 const pursuit=series(18,1);
 assert.equal(pursuit.all[0].kind,'signal');
 assert.equal(pursuit.all[0].who,'雷總手下');
 assert.equal(pursuit.win.who,'雷總')
});
