const test=require('node:test'),assert=require('node:assert/strict');
const {film,game,root}=require('./story80-fixture.cjs'),fs=require('node:fs'),path=require('node:path');

test('Every solo, reverse angle and radio call has the correct speaker, listener and playable pose',()=>{
 let pairs=0,solos=0,calls=0;
 const cast={x:'sho',t:'ting',w:'man',z:'snow',v:'viv',f:'fish',l:'lam',d:'tak',k:'ken',h:'fire',j:'jason',b:'bin',y:'dad',r:'lei'};
 for(const ch of game().night.chapters)for(const part of ['pre','post']){
  if(!ch[part].length)continue;
  const f=film({n:ch.n,part});
  for(const d of ch[part]){
   if(ch.n===20&&d.shot>=7&&d.shot<=12)continue;
   assert.equal(f.shot(),d.shot);
   const markup=f.find('.s80actors').innerHTML;
   for(const [,asset] of markup.matchAll(/src="([^"]+)"/g))
    assert.ok(fs.existsSync(path.join(root,asset)),asset);
   if(/^\w{1,2}$/.test(d.stage)){
    const faces=[...markup.matchAll(/(?:np80\/dialogue\/(\w+)\/(?:hero|alt)|np85\/mood\/(\w+)-(?:serious|smile|worry|angry|blink))\.webp/g)].map(x=>x[1]||x[2]);
    assert.deepEqual(faces,[...d.stage].map(k=>cast[k]));
    if(d.stage.length===2)pairs++;else solos++;
    if(d.mode!=='旁白')assert.ok(faces.includes(d.id))
   }
   if(d.stage.startsWith('~')){
    calls++;assert.match(markup,/s80call/);
    assert.match(markup,new RegExp('(?:np85/mood/'+d.id+'-(?:serious|smile|worry|angry|blink)|np80/dialogue/'+d.id+'/alt)\\.webp'));
    assert.ok(markup.includes(d.who))
   }
   if(ch.n===20&&d.shot===4)f.cmd('pick','ting');
   else {f.cmd('next');if((ch.n===5&&d.shot===10)||(ch.n===13&&d.shot===14))f.cmd('pick',ch.n===5?'ken':'man')}
  }
  assert.equal(f.done,1);assert.equal(f.keys.size,0)
 }
 assert(pairs>=80&&solos>=140&&calls>=15)
});

test('Reverse shot keeps both actors mounted and changes the focus from Sho to Tak',()=>{
 const f=film({n:0,start:5}),actors=f.find('.s80actors');
 assert.match(actors.innerHTML,/right speaking/);
 const focus=[false,true];
 const nodes=actors.children=focus.map((_,i)=>({classList:{toggle:(cls,state)=>{assert.equal(cls,'speaking');focus[i]=state}}}));
 f.cmd('next');assert.equal(actors.children,nodes);assert.deepEqual(focus,[true,false]);
 f.cmd('prev');assert.deepEqual(focus,[false,true]);f.dispose()
});

test('Typewriter reveal never skips the current line. Hidden tabs and disposal release all timers and listeners',()=>{
 const f=film({n:0},false),words=f.api.chapters[0].pre[0].words;
 assert.equal(f.timers.size,1);
 for(const tick of f.timers)tick();
 assert.equal(f.find('.s80dialog p').children[0].data,words[0]);
 f.cmd('next');assert.equal(f.shot(),1);assert.equal(f.line(),words);assert.equal(f.timers.size,0);
 f.cmd('next');assert.equal(f.shot(),2);
 f.doc.hidden=true;f.keys.get('visibilitychange')();
 assert.equal(f.timers.size,0);assert.equal(f.line(),f.api.chapters[0].pre[1].words);
 f.doc.hidden=false;f.cmd('hide');f.cmd('next');assert.equal(f.shot(),2);
 f.cmd('back');assert.equal(f.back,1);assert.equal(f.keys.size,0);
 f.dispose();assert.equal(f.done,0);assert.deepEqual(f.fx.at(-1),['',0])
});

test('The blank contacts, two keys, restored photo and new family picture use distinct inserts',()=>{
 for(const [n,part,shot,labels] of [[0,'pre',2,['阿媽','荃灣德記車房']],[14,'post',11,['24','C T','L B']],
  [15,'pre',5,['dad','lam','bin','tak']],[21,'post',20,['fish','ken','sho','ting']]]){
  const start=game().night.chapters[n][part].findIndex(d=>d.shot===shot);
  const f=film({n,part,start});assert.equal(f.shot(),shot);
  for(const label of labels)assert.ok(f.find('.s80actors').innerHTML.includes(label),label);
  f.dispose()
 }
});

test('An interrupted close-up download falls back once to the same outfit, without replacing gallery images',()=>{
 const vm=require('node:vm');
 let onError,events=0;
 const document={addEventListener(type,fn,capture){
  if(type==='error'&&capture)onError=fn
 }};
 vm.runInNewContext(fs.readFileSync(path.join(root,'scenes80.js'),'utf8'),{document});
 for(const look of ['hero','alt','casual']){
  const src='./assets/np80/dialogue/ting/'+look+'.webp';
  const target={tagName:'IMG',src,getAttribute(name){return this[name]}};
  for(let n=0;n<2;n++)onError({target,stopPropagation(){events++}});
  assert.equal(target.src,'./assets/np80/ting/'+look+'.webp')
 }
 const mood={tagName:'IMG',src:'./assets/np85/mood/fish-worry.webp',getAttribute(name){return this[name]}};
 onError({target:mood,stopPropagation(){events++}});
 assert.equal(mood.src,'./assets/np80/dialogue/fish/hero.webp');
 onError({target:mood,stopPropagation(){events++}});
 assert.equal(mood.src,'./assets/np80/fish/hero.webp');
 assert.equal(events,5);
});
