const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=fs.readFileSync(path.resolve(__dirname,'../start.js'),'utf8');

function simulate(url='?v=68.2',support=true){
 let page='home',layer='',tab='',listen,calls=0;
 const cards=[],events={};
 const env={
  URL,location:{href:'https://example.test/game/'+url},
  document:{getElementById(){return null}},
  addEventListener:(type,fn)=>{events[type]=fn},
  MutationObserver:class {
   constructor(fn){this.fn=fn}
   observe(){listen=this.fn}
   disconnect(){listen=null}
  }
 };
 if(support)env.CloseWatcher=class {
  constructor(){cards.push(this)}
  destroy(){this.closed=true}
 };
 const init=vm.runInNewContext(source+';NightClose65',env);
 const read=()=>[page,layer,tab];
 const arm=init(read,()=>{
  calls++;
  if(page==='selector')page='story29';
  else if(tab)tab='';
  else{page='home';layer=''}
  return true
 });
 return {
  read,arm,cards,events,
  show(key,q='',part=''){page=key;layer=q;tab=part;listen?.()},
  active(){return cards.filter(c=>!c.closed).length},
  calls(){return calls},
  request(){cards.at(-1).onclose()}
 }
}
test('Home dismissal returns one level, then stops intercepting at the start screen',()=>{
 const s=simulate('?source=pwa');
 s.arm();assert.equal(s.active(),0);
 s.show('selector');s.arm();s.arm();assert.equal(s.active(),1);
 s.request();assert.equal(s.read()[0],'story29');assert.equal(s.active(),1);
 s.request();assert.equal(s.read()[0],'home');assert.equal(s.active(),0);
 s.request();assert.equal(s.calls(),2);
 s.show('garage','',5);s.arm();s.request();
 assert.equal(s.read()[0],'garage');assert.equal(s.active(),1);
 s.request();assert.equal(s.active(),0)
});
test('Menu close buttons, navigation and page teardown remove the watcher without editing browser history',()=>{
 for(const event of ['pagehide','hashchange','popstate','ui']){
  const s=simulate();
  s.show('home','home65');s.arm();assert.equal(s.active(),1);
  if(event==='ui')s.show('home');else s.events[event]();
  assert.equal(s.active(),0);s.request();assert.equal(s.calls(),0)
 }
});
test('Deep links, private invites, unsupported browsers, races and films never gain a menu watcher',()=>{
 for(const query of ['#invite=NP20.test','#ghost=private','?hub=online','?drive=mo','?prologue=1']){
  const s=simulate(query);s.show('selector');s.arm();assert.equal(s.active(),0)
 }
 const off=simulate('',false);off.show('selector');off.arm();assert.equal(off.active(),0);
 for(const page of ['ghostHub','ghostSync','loading','cinema','race','opening48','dialogue','replay']){
  const s=simulate();s.show('home','home65');s.arm();assert.equal(s.active(),1);
  s.show(page);s.arm();assert.equal(s.active(),0);assert.equal(s.calls(),0)
 }
});

test('Mail stays inside the menu dismissal path, without claiming private links or a race',()=>{
 const s=simulate();
 s.show('bonds45');s.arm();s.show('mail67');assert.equal(s.active(),1);
 s.show('bonds45');assert.equal(s.active(),1);
 s.show('race');assert.equal(s.active(),0)
});
