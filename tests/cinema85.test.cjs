const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync,existsSync}=require('node:fs');
const {join}=require('node:path');
const read=file=>readFileSync(join(__dirname,'..',file+'.js'),'utf8');
const {night,scenes}=new Function(read('scenes80')+'\n'+read('night80')+';return {night:Night80,scenes:Scenes80}')();
const build=new Function('Scenes80','Night80','window','document','setTimeout','clearTimeout','MutationObserver',
 read('cinema85')+';return NightCinema85');
const plan=(n,leg=1)=>night.plan(n,leg===2?{lead:1}:null);

// Drive the public lifecycle on a minimal story grid and a deterministic clock.
function mount(){
 const events={},timers=new Map(),launches=[],sounds=[];
 const listener={addEventListener(k,fn){events[k]=fn},removeEventListener(k){delete events[k]}};
 const win={...listener,matchMedia:()=>({matches:win.reduce})};
 const skip={...listener,focus(){}},node={
  style:{setProperty(){}},setAttribute(){},querySelector:()=>skip,
  querySelectorAll:()=>Array.from(node.innerHTML.matchAll(/data-cut="([^"]+)"/g),([,key])=>({
   classList:{remove(){},add(){node.active=key}}
  })),remove(){node.shown=false}
 };
 const enabled={inert:false},locked={inert:true};
 const host={isConnected:true,children:[enabled,locked],parentNode:{},contains:()=>false,append(){node.shown=true}};
 const doc={...listener,createElement:()=>node};
 class Observer{
  constructor(fn){events.mutate=fn}
  observe(parent){assert.equal(parent,host.parentNode)}
  disconnect(){delete events.mutate}
 }
 const api=build(scenes,night,win,doc,(fn,ms)=>{timers.set(fn,ms);return fn},fn=>timers.delete(fn),Observer);
 function next(){
  assert.equal(timers.size,1);
  const [[fn,ms]]=[...timers];
  timers.delete(fn);fn();return ms
 }
 const play=(opt,result=null,prefs={})=>api.play(host,opt,result?null:q=>launches.push(q),result,
  {fx:k=>sounds.push(k),...prefs});
 const event=key=>({key,preventDefault(){},stopPropagation(){}});
 function clear(){
  assert.equal(timers.size,0);assert.ok(!events.keydown&&!events.mutate&&!events.visibilitychange);
  assert.ok(!node.shown&&!enabled.inert&&locked.inert);assert.equal(api.back(),false)
 }
 return {api,node,play,host,events,timers,next,clear,doc,win,launches,sounds,
  key:k=>events.keydown(event(k)),click:()=>events.click(event())}
}

test('The first roll-out, back, skip and retry each have a single exit',()=>{
 const {api,play,node,launches,sounds,host,clear,next,key,click}=mount();
 play(plan(0));assert.ok(host.children[0].inert);assert.ok(api.back());clear();
 assert.deepEqual(launches,[]);
 play(plan(0));play(plan(0));
 for(const k of ['door','belt','key','needle','eyes']){assert.equal(node.active,k);next()}
 clear();assert.deepEqual(launches,[false]);
 assert.deepEqual(sounds.slice(-5),['impact','click','ignition','duel','']);
 play(plan(0));assert.equal(node.active,'eyes');assert.ok(next()<800);clear();
 assert.deepEqual(launches,[false,true]);
 play(plan(1));key('Escape');clear();
 play(plan(1));click();clear();
 play(plan(2));key('Enter');clear();
 assert.deepEqual(launches,[false,true,true,true])
});

test('Every story grid and result presents the right driver and has local art',async()=>{
 const h=mount();
 for(const {n} of night.chapters){
  if(n===20)continue;
  for(const leg of [14,21].includes(n)?[1,2]:[1]){
   const opt=plan(n,leg);
   for(const result of [null,{passed:true,lead:2},{passed:false,lead:-4},{passed:false,lead:-.14,hits:1}]){
    h.play(opt,result);await Promise.resolve();
    const text=h.node.innerHTML;
    assert.doesNotMatch(text,/undefined|NaN/);
    if(n===18)assert.doesNotMatch(text,/雷震|lei-/);
    if(!result){
     assert.ok(text.includes(night.roster[opt.you80])&&text.includes(opt.driver30));
     if(n===14&&leg===1){
      assert.ok(text.includes(scenes.art('np80/cg14')));assert.doesNotMatch(text,/cinema-|sho-|NP 0024/)
     }
     if(opt.day)assert.doesNotMatch(text,/cinema-door|cinema-key/)
    }else assert.match(text,/class="words85"/);
    for(const [,url] of text.matchAll(/src="([^"]+)"/g))assert.ok(existsSync(join(__dirname,'..',url.split('?')[0])),url);
    h.api.back();h.clear()
   }
  }
 }
});

test('The actual attempt controls close finishes, escort advice and all three photo replies',async()=>{
 const h=mount();
 async function line(n,result){
  h.play(plan(n),result);
  await Promise.resolve();const html=h.node.innerHTML;h.next();h.clear();return html
 }
 assert.match(await line(5,{passed:false,escortLoss:'far',lead:4}),/甩咗健哥/);
 assert.match(await line(5,{passed:false,escortLoss:'behind',lead:4}),/守唔住/);
 assert.match(await line(1,{passed:true,lead:-3}),/三秒之內/);
 assert.match(await line(3,{passed:false,lead:-.02}),/差少少/);
 assert.match(await line(3,{passed:false,lead:-2,hits:1}),/再撞/);
 for(const [photo,match] of [/雨/,/一紅一白/,/一秒/].entries()){
  assert.match(await line(10,{passed:true,photo}),match)
 }
});

test('The 3D finish replay can defer the reaction or skip it in one action',async()=>{
 for(const skip of [false,'button','back']){
  const h=mount();
  h.play(plan(14),{passed:true,lead:.1});
  h.host.isConnected=false;await Promise.resolve();h.events.mutate();
  assert.ok(!h.node.shown);
  if(skip==='button')h.api.dismissResult();
  if(skip==='back')assert.equal(h.api.back(),false);
  h.host.isConnected=true;h.events.mutate?.();
  if(!skip){assert.match(h.node.innerHTML,/接棒/);assert.ok(h.node.shown);h.click()}
  h.clear();assert.deepEqual(h.launches,[])
 }
});

test('Reduced motion, disabling film, muting, leaving and replacing the screen are respected',()=>{
 const h=mount();
 h.win.reduce=true;h.play(plan(1));h.play(plan(1),{passed:true});h.clear();
 h.win.reduce=false;h.play(plan(2),null,{enabled:false});h.clear();
 assert.deepEqual(h.launches,[true,true]);
 h.play(plan(3),null,{muted:true});h.host.isConnected=false;h.events.mutate();h.clear();
 h.host.isConnected=true;h.play(plan(4),null,{muted:true});
 h.doc.hidden=true;h.events.visibilitychange();h.clear();
 assert.deepEqual(h.launches,[true,true]);assert.deepEqual(h.sounds,[])
});

test('T24 receives the appropriate test-drive brief only on each new fitment, never on retry',()=>{
 for(const [n,text] of [[9,'轉向反應'],[17,'換檔時間']]){
  const h=mount();h.play(plan(n));
  assert.equal(h.node.active,'workshop');assert(h.node.innerHTML.includes(text));
  assert.equal(h.next(),2300);assert.equal(h.node.active,'belt');
  h.click();h.clear();h.play(plan(n));assert.equal(h.node.active,'eyes');
  assert.doesNotMatch(h.node.innerHTML,/setup88/);h.click();h.clear()
 }
});
