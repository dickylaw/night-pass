// Use the same chapter reader as the game, without touching browser storage.
const assert=require('node:assert/strict'),path=require('node:path'),vm=require('node:vm'),fs=require('node:fs');
const root=path.join(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const {B,N,scene}=vm.runInNewContext(['scenes80.js','night80.js','bonds-data.js'].map(read).join('\n')+'\n'+
 read('bonds.js').replace('return {open,entry,back,cue}', 'return {vignette}')+
 '\n;({B:NightBonds,N:Night80,scene:BondRoom45.vignette})');
function list(done,choices={},results={},save={}){
 const log={done,choices,results};
 N.connect({read:()=>log});
 const before=JSON.stringify([log,save]);
 const people=B.list(save);
 assert.equal(JSON.stringify([log,save]),before);
 return people
}
const take=(rows,id)=>rows.find(p=>p.id===id);
const fresh=list(-1);
assert.equal(fresh.length,14);
assert.equal(fresh.filter(p=>p.met).length,1);
for(const p of fresh)if(p.id!=='sho'){
 assert.equal(p.level,0);assert.equal(p.portrait,'');assert(p.next);
 assert(p.art.every(a=>!a.open&&!a.src&&!a.title&&!a.caption&&!a.layers.length));
}
// Legacy route flags and clear records cannot advance this edition.
const cup={path:[0,1,3,4,6],phase:'credit',album:[0],ending:0,
 runs:Array.from({length:5},()=>({win:true,time:129}))};
const legacy={end:true,choices:{promise34:0},clears:Array.from({length:7},()=>({won:true}))};
assert.deepEqual(B.list(legacy,cup,cup),fresh);
assert.deepEqual(B.list(legacy,cup,cup),list(-1,{}, {},legacy));
for(const bad of [{met:0},{met:15},{won:127},{reply:9},{met:3.3},{face:'2'},{clean:-1}])
 assert.equal(B.sanitizeTrail({...cup,trail45:bad}),undefined);

const first={sho:-1,tak:0,ting:0,man:1,ken:2,snow:9,viv:8,fire:13,jason:8,fish:10,lam:15,bin:16,dad:15,lei:18};
const pictures=new Set();
let previous=fresh;
for(let n=0;n<=21;n++){
 const rows=list(n);
 assert.equal(rows.length,14);
 const changes=B.diff(previous,rows);
 assert.equal(B.diff(rows,rows).length,0);
 for(const p of rows){
  assert.equal(p.met,n>=first[p.id],p.id);
  assert.equal(p.season,first[p.id]<8?1:first[p.id]<15?2:3);
  assert.equal(p.points,Math.min(100,p.events.reduce((s,e)=>s+e.points,0)));
  assert.equal(p.level,[1,30,60,90].filter(v=>p.points>=v).length);
  const old=take(previous,p.id),change=take(changes,p.id);
  const added=p.art.filter((a,i)=>a.open&&!old.art[i].open);
  assert.equal(!!change,added.length>0||p.points>old.points);
  if(change){
   assert.equal(change.delta,p.points-old.points);
   assert.equal(change.from,old.level);
   assert(change.reason);
   assert.deepEqual(change.newArt,added)
  }
  if(!p.met){assert(p.next.includes(String(first[p.id]).padStart(2,'0')));continue}
  assert.equal(p.portrait,'./assets/np80/'+p.id+'/hero.webp');
  pictures.add(p.portrait);
  for(const a of p.art){
   const wardrobe=p.id==='snow'&&a.chapter===9&&a.level===1?14:
    (p.id==='sho'&&a.chapter===4||p.id==='ken'&&a.chapter===2&&a.level===2)?6:a.chapter;
   assert.equal(a.open,wardrobe<=n&&a.level!==4);
   if(a.open){
    assert(a.title&&a.caption);pictures.add(a.src);
    for(const layer of a.layers)pictures.add(layer)
   }else assert(!a.title&&!a.caption&&!a.src&&!a.layers.length)
  }
 }
 if(n===7)assert.deepEqual([...rows.filter(p=>p.season===1).map(p=>p.points)],[45,50,52,52,57]);
 if(n===14)assert(rows.filter(p=>p.season===3).every(p=>!p.met));
 previous=rows;
}
assert(previous.every(p=>p.points===(['sho','dad'].includes(p.id)?60:57)&&p.next));
assert.equal(previous.flatMap(p=>p.art).length,47);
for(const file of pictures)assert(fs.statSync(path.join(root,file.split('?')[0])).size>1000,file);

// Meeting a race objective in second place never grants a first-place bonus.
for(const [n,id] of [[1,'man'],[3,'ting'],[10,'fish'],[13,'fire']]){
 const results=lead=>({[n]:{time:154,lead,won:true,photo83:1}});
 const tied=list(n,{},results(0)),won=list(n,{},results(0.5));
 assert.deepEqual(tied,list(n,{},results(-1)));
 assert.deepEqual(list(n-1),list(n-1,{},results(2)));
 const delta=B.diff(tied,won);
 assert.equal(delta.length,1);
 assert.equal(delta[0].id,id);assert.equal(delta[0].delta,3);
 assert.equal(delta[0].events.at(-1).id,'result80_'+n);
 assert.equal(delta[0].newArt.length,0)
}

// Each of the sixteen routes opens the chosen characters’ trials. A choice counts once per completed chapter,
// including when the same person is chosen at the relay and at the farewell.
for(const a of ['ken','tak'])for(const b of ['ting','man'])for(const c of ['ting','man','snow','viv']){
 const choices={5:a,13:b,20:c};
 const people=list(21,choices);
 assert.deepEqual(people,list(21,JSON.parse(JSON.stringify(choices))));
 for(const p of people){
  const events=p.events.filter(e=>e.id.startsWith('choice80_'));
  assert.equal(events.length,[a,b,c].filter(id=>id===p.id).length);
  assert(events.every(e=>e.points===4&&e.label));
  assert.equal(p.level,events.length||['sho','dad'].includes(p.id)?3:2);assert.equal(p.pactReady,p.id==='dad'||events.length>0);
  assert(p.art.every(a=>a.open===(a.level!==4)));
  const cut=scene(p);
  if(p.id==='sho'){assert.equal(cut,null);continue}
  assert(cut&&cut.script.length===(p.id===c?8:4));
  assert(fs.existsSync(path.join(root,'assets',cut.place+'.webp')));
  assert.equal(scene({...p,level:1}),null);
  assert.equal(scene({...p,level:2}).close,false);
  assert.equal(cut.close,false)
 }
}
assert.deepEqual(list(21,{5:'ting',13:'tak',20:'dad'}),list(21));
assert.deepEqual(list(3,{5:'ken',20:'ting'}),list(3));
const early=scene(take(list(17),'bin'));
assert.equal(early.title,'耳仔');
assert.equal(scene(take(list(19),'bin')).title,'耳仔');
const late=scene({...take(list(19),'bin'),level:4});
assert.equal(late.title,'七年');assert.equal(late.place,'np80/cg19');
assert.match(scene(take(list(21),'dad')).echo,/回憶/);
assert.match(scene(take(list(21),'lei')).echo,/對峙/);
console.log('PASS: 14 profiles, '+pictures.size+' pictures, 47 entries, 13 interludes, 16 choice paths and 4 race bonuses');
