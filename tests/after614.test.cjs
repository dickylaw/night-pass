const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
const {S,B,N,Radio,P}=new Function(['night80','side-stories','bonds-data','race-radio','bonds'].map(n=>read(n+'.js')).join('\n')+
  '\nreturn {S:NightSide604,B:NightBonds,N:Night80,Radio:NightRadio606,P:NightPromise73}')();
const chapter=(done,choices={},results={})=>N.connect({read:()=>({done,choices,results})});
chapter(21);
const pass={won:true,ms:5080,hits:0,cm:1550},miss={won:false,ms:4890,hits:1,cm:2010};
const first={clears:Array.from({length:7},()=>({geo9Time:165})),end:true};
const season=path=>({path,phase:'credit',album:[0],runs:path.map(()=>({win:true,time:154}))});
const people=B.list(first,season([0,2,3,5,6]),season([0,1,3,5,6]));
const places=Array(10).fill(['','','香港']);
const row=(id,d)=>({id,...S.row(S.get(id),{[id]:d})});
const render=(d,card,after='film',cast=people)=>S.mount({
 id:d.id,save:{side604:{[d.id]:d}},people:cast,places,card,after
});
function step(d,card,...actions){
 for(const action of actions){
  d=S.afterStep(d,card,action);
  assert.deepEqual(row(d.id,JSON.parse(JSON.stringify(d))),d);
 }
 return d
}
const ask=['start','next','next','next','next'];
const finish=['next','next','next'];
test('The after-hours shelf and other outings respect the Sunday unlock, including imported results',()=>{
 const man=step(row('man',{best:[miss,null]}),0,'start');
 const view=(best,after)=>{
  const save={side604:{man,ting:{best}}};
  return S.mount({id:'man',card:0,places,after,save,people:B.list(save)})
 };
 chapter(0);
 assert.doesNotMatch(view([pass,null],'shelf'),/ting\/casual/);
 chapter(21);
 for(const best of [[],[{won:true},null]]){
  assert.match(view(best,'shelf'),/ting\/hero/);
  assert.doesNotMatch(view(best,'shelf'),/ting\/casual/);
  assert.match(view(best,'film'),/sho\/hero/);
  assert.doesNotMatch(view(best,'film'),/sho\/casual/)
 }
 assert.doesNotMatch(view([miss,null],'shelf'),/ting\/casual/);
 assert.doesNotMatch(view([miss,null],'film'),/sho\/casual/);
 for(const best of [[pass,null],[null,pass]]){
  assert.match(view(best,'shelf'),/ting\/casual/);
  assert.match(view(best,'film'),/sho\/casual/)
 }
});
test('Story album outfits match each chapter and do not preview the Sunday costumes',()=>{
 chapter(21,{},require('./bond-fixture81.cjs').clean87());
 for(const best of [[],[miss,null]]){
  const {promise73}=require('./bond-fixture81.cjs')(P,S);
  const prints=B.list({promise73,side604:{ting:{best}}}).flatMap(p=>p.art);
  assert.equal(prints.length,47);
  assert(prints.every(a=>a.layers.length===0));
  const image=title=>prints.find(a=>a.title===title).src;
  assert.match(image('鹿頸晨光'),/np91\/morning.webp$/);
  assert.match(image('雨夜線報'),/np91\/van.webp$/);
  assert.match(image('飛鵝濃霧'),/np91\/mist.webp$/);
  assert.doesNotMatch(prints.map(a=>a.src).join(' '),/(?:sho|ting)\/casual/)
 }
});
test('every personal card branches on its own goal, restores each shot, and drives the next radio call',()=>{
 const lines=new Set(),calls=new Set();
 for(const {id,choices} of S.arcs){
  const e=S.evenings[id];
  for(const [i,c] of choices.entries())for(const ok of [false,true]){
   const best=[null,null];best[i]=ok?pass:miss;
   const old=row(id,{phase:'grid',pick:1-i,best});
   assert.equal(S.afterPick(old),i);
   assert.equal(S.pass(c.goal,best[i]),ok);
   const initial=step(old,i,'start'),opening=e.open[2*i+Number(ok)];
   assert(render(initial,i).includes(opening));
   lines.add(opening);
   const question=step(initial,i,...ask.slice(1));
   assert.equal(S.afterStep(question,i,'next'),question);
   assert(!question.after614.saved);
   assert(render(question,i).includes('arcAlt'));
   for(const [answer,choice] of e.answers.entries()){
    let d=step(question,i,answer?'alt':'yes');
    assert.deepEqual(step(d,i,'prev'),question);
    for(const text of choice.lines){
     assert(render(d,i).includes(text));
     assert(!S.afterRadio(d));
     d=step(d,i,'next')
    }
    assert.equal(d.phase,'grid');
    assert.equal(d.pick,1-i);
    assert.deepEqual(d.best,best);
    assert.deepEqual(d.after614.saved,{pick:i,answer,both:false});
    assert(render(d,i,'kept').includes(choice.note));
    const race={p:{s:32},bot:{s:42},side604:{ticket:d}};
    const radio=Radio.controller({mode:'side604',end:600},race);
    const msg=radio.tick(3,'');
    assert.equal(radio.tick(3.02,''),msg);
    assert.equal(radio.tick(5,''),msg);
    assert.equal(msg.id,id);
    assert.equal(msg.text,choice.radio);
    assert.equal(msg.mood,'laugh');
    calls.add(msg.text)
   }
  }
 }
 assert.equal(lines.size,24);
 assert.equal(calls.size,12)
});
test('a fresh save, an incomplete card and malformed bookmarks cannot unlock or skip an answer',()=>{
 const blank=row('man',{}),bad={saved:{pick:1,answer:0},watch:[{at:7,answer:42},{at:3}]};
 assert.equal(S.afterStep(blank,0,'start'),blank);
 assert.deepEqual(row('man',{after614:bad}),blank);
 const d=row('man',{best:[miss,null],after614:bad});
 assert(!d.after614);
 assert.equal(S.afterStep(d,1,'start'),d);
 chapter(-1);
 assert(!render(d,0,'shelf',B.list({})).includes('arcMeet'));
 assert(!render(d,0,'film',B.list({})).includes('film614'));
 chapter(7);
 assert.equal(S.afterRadio(d),'');
 const safe=row('man',{best:d.best,after614:{watch:[{at:4,answer:1}]}});
 assert.deepEqual(safe.after614.watch,[{at:4,answer:null},null])
});
test('changing the answer keeps both notes, awards a single +2, and uses only a completed reply',()=>{
 const base=row('man',{best:[miss,pass]});
 const who=d=>B.list({clears:first.clears.slice(0,3),side604:{man:d}}).find(p=>p.id==='man');
 const firstReply=step(base,0,...ask,'yes',...finish);
 const active=step(firstReply,0,'change','alt');
 assert.equal(S.afterRadio(active),S.afterRadio(firstReply));
 const second=step(active,0,...finish);
 const replay=step(second,0,...ask,'alt',...finish);
 assert.notEqual(S.afterRadio(second),S.afterRadio(firstReply));
 assert.deepEqual(replay,second);
 for(const d of [firstReply,active,second,replay]){
  assert.equal(who(d).points,Math.min(100,who(base).points+2));
  assert.deepEqual(who(d).events.filter(e=>e.id==='evening614').map(e=>e.points),[2]);
  chapter(6);assert.deepEqual(S.credit('man',[],{man:d}),[]);chapter(7)
 }
 assert(!render(firstReply,0,'kept').includes('arcFlip'));
 assert(render(second,0,'kept').includes('arcFlip'));
 assert(render(second,0,'other').includes(S.evenings.man.answers[0].note));
 assert(render(second,0,'kept').includes(S.evenings.man.answers[1].note))
});
test('concurrent readers preserve both card positions, best result and grid checkpoint across tabs',()=>{
 const base=row('ting',{best:[miss,pass]});
 const a=step(base,0,...ask,'yes'),b=step(base,1,'start','next');
 const merge=(a,b,ancestor=base)=>row('ting',S.merge({ting:a},{ting:b},{ting:ancestor}).ting);
 const both=merge(a,b);
 assert.deepEqual(both,merge(b,a));
 assert.deepEqual(both.after614.watch,[{at:5,answer:0},{at:1,answer:null}]);
 const race={...base,phase:'grid',best:[pass,pass]};
 const next=merge(both,race);
 assert.deepEqual(next,merge(race,both));
 assert.equal(next.phase,'grid');
 assert.deepEqual(next.best,race.best);
 const finished=merge(step(next,0,...finish),step(next,1,'next'),next);
 assert.equal(finished.after614.watch[0],null);
 assert.equal(finished.after614.watch[1].at,2);
 assert.equal(S.afterPick(finished),1);
 const other=step(next,1,'next','next','next','alt',...finish);
 assert.equal(merge(step(next,0,...finish),other,next).after614.saved.both,true)
});

test('a genuine gap call still clears when the cars come back together',()=>{
 for(const sign of [-1,1]){
  const race={p:{s:100},bot:{s:100-sign*68}};
  const c=Radio.controller({mode:'story',chapter:2,end:2000},race);
  c.tick(1,'');
  assert.equal(c.tick(2.5,'').mood,sign===1?'pout':'wink');
  race.bot.s=100-sign*19;
  assert(c.tick(2.6,''));
  race.bot.s=100-sign*10;
  assert.equal(c.tick(2.7,''),null)
 }
});
