// Run with node tests/bonds.test.cjs. No browser state or disk saves are touched.
const assert=require('node:assert/strict'),path=require('node:path'),vm=require('node:vm'),fs=require('node:fs');
const root=path.join(__dirname,'..');
const B=vm.runInNewContext(fs.readFileSync(path.join(root,'bonds-data.js'),'utf8')+'\nNightBonds');
const first=(wins=true,end=true,n=7)=>({end,choices:{promise34:0,hello:0,bet:0,rain:0,meal:0},
 clears:Array.from({length:n},()=>({geo10Time:154,won:wins}))});
const take=(rows,id)=>rows.find(r=>r.id===id);
const cup=(left=1,right=4,win=true)=>({path:[0,left,3,right,6],phase:'credit',album:[0],ending:0,
 runs:Array.from({length:5},()=>({win,time:129}))});
const next=s=>({path:[0],runs:[],phase:'before',album:s.album.slice(),seen29:true,trail45:B.trail(s)});
const fresh=B.list();
assert.equal(fresh.length,14);
assert.equal(fresh.filter(p=>p.met).length,1);
for(const p of fresh)if(p.id!=='xiang'){
 assert.equal(p.level,0);assert.equal(p.portrait,'');assert(p.next);
 assert(p.art.every(a=>!a.open&&!a.src&&!a.title&&!a.caption));
}
const story={mark30:{part:'prologue',index:0,frame:16},choices:{promise34:0}};
const a=take(B.list(story),'ting');
const b=take(B.list({...story,choices:{promise34:1}}),'ting');
assert.match(a.events.at(-1).label,/全家福/);assert.match(b.events.at(-1).label,/川龍/);
assert.notEqual(a.points,b.points);
const pre=first(false,false,3);delete pre.choices.rain;
const win=first(true,false,4),lose=first(false,false,4);
const open=first(false,false,4);open.choices.rain=1;
assert(take(B.list(open),'ting').points>take(B.list(lose),'ting').points);
assert(take(B.list(win),'ting').points>take(B.list(lose),'ting').points);
const change=take(B.diff(B.list(pre),B.list(win)),'ting');
assert(change.delta>0&&change.reason);
assert(B.diff(B.list(win),B.list(win)).length===0);
const won=B.list(first()),lost=B.list(first(false));
assert.equal(take(won,'ting').level,4);assert.equal(take(won,'wen').level,4);
assert.equal(take(lost,'ting').level,3);assert.equal(take(lost,'wen').level,3);
assert(take(B.diff(lost,won),'ting').newArt.some(a=>a.src.endsWith('ting45.webp')));
const retry=first(false);for(const r of retry.clears)r.won45=true;
assert.equal(B.diff(B.list(retry),won).length,0);
const legacy=first();delete legacy.choices;
for(const c of legacy.clears)delete c.won;
assert.equal(take(B.list(legacy),'ting').level,4);
assert.equal(take(B.list(legacy),'wen').level,4);
assert(!take(B.list(legacy),'ting').events.some(e=>e.id==='promise34'));
legacy.clears[6].won=false;
assert.equal(take(B.list(legacy),'wen').level,4);
const tied=B.list({...first(),team30:{xiang:100000,ting:100010,goal:200010}});
assert(take(tied,'ken').events.some(e=>e.label.includes('平手')));
assert(!take(tied,'wen').events.some(e=>e.label.includes('德記勝出')));
for(const incomplete of [first(true,false),first(true,true,5)]){
 const rows=B.list(incomplete,cup(),cup());
 assert(!rows.some(p=>p.season>1&&p.met));
}
const pending={...cup(),phase:'epilogue'};
assert(!take(B.list(first(),pending,cup()),'xi').met);
const picked={path:[0,2],runs:[{win:false,time:140}],phase:'before',album:[]};
const waiting={path:[0],phase:'choose',album:[],runs:picked.runs};
assert(!take(B.list(first(),waiting),'qing').met);
const route=take(B.diff(B.list(first(),waiting),B.list(first(),picked)),'qing');
assert.equal(route.level,1);assert.match(route.reason,/選擇/);
assert.equal(route.newArt.length,1);
assert.equal(take(B.list(first(),{...picked,phase:'race'}),'qing').level,1);
const mid={...picked,phase:'after',runs:[...picked.runs,{time:135,win:false}]};
assert.equal(take(B.list(first(),mid),'qing').level,2);
assert.equal(take(B.list(first(),{...mid,runs:[mid.runs[0],{time:135,win:true}]}),'qing').level,3);
const pictures=new Set();
for(const left of [1,2])for(const right of [4,5])for(const win of [true,false]){
 const sec=cup(left,right,win),third=cup(left,right,win);
 third.dialogue30={reply:0,face:1};third.album=[win?0:2];third.ending=third.album[0];
 const initial=JSON.stringify([sec,third]);
 const rows=B.list(first(),sec,third);
 assert.equal(JSON.stringify([sec,third]),initial);
 assert(!take(rows,'xi').events.some(e=>e.id.endsWith('clean')));
 assert(take(rows,'de').events.some(e=>e.id==='face1'));
 assert(!take(rows,'de').events.some(e=>e.id==='face0'));
 assert.equal(take(rows,'qing').met,left===2||right===5);
 assert.equal(take(rows,'jia').met,left===1);
 assert.equal(take(rows,'qiao').met,right===5||left===2);
 const reboot=B.list(first(),next(sec),next(third));
 assert.equal(B.diff(rows,reboot).length,0);assert.equal(B.diff(reboot,rows).length,0);
 for(const p of rows){
  assert(p.met?p.level===4:!!p.next,p.id);
  assert.equal(p.points,Math.min(100,p.events.reduce((s,e)=>s+e.points,0)));
  if(p.met){
   pictures.add(p.portrait);
   for(const a of p.art){assert(a.open&&a.title&&a.caption);pictures.add(a.src)}
  }
 }
 const alt={...cup(3-left,9-right),trail45:B.trail(sec)};
 const more={...alt,trail45:B.trail(third),dialogue30:{reply:1,face:0}};
 assert(B.list(first(),alt,more).every(p=>p.level===4));
 assert.equal(B.trail(more).met,127);
 assert.equal(B.trail(more).reply,3);
 assert.equal(B.trail(more).face,3);
}
const coloured=cup();coloured.ending=1;coloured.album=[1];coloured.runs[0].hits=0;
const spread=B.list(first(),cup(),coloured);
assert(take(spread,'xi').events.some(e=>e.id.endsWith('clean')));
assert(take(spread,'xiang').art.at(-1).src.endsWith('set10.webp'));
pictures.add(take(spread,'xiang').art.at(-1).src);
const kept=next(cup());
const repeat={...mid,trail45:kept.trail45,seen29:true,album:[0]};
assert.equal(take(B.list(first(),repeat),'qing').level,2);
assert.equal(take(B.list(first(),repeat),'luo').level,4);
for(let mask=0;mask<32;mask++){
 const base=first(false);
 Object.keys(base.choices).forEach((k,i)=>base.choices[k]=mask>>i&1);
 const lost=B.list(base);
 assert.equal(take(lost,'ken').level,4);
 for(const p of lost.filter(p=>p.level<4&&p.id!=='xiang'&&p.season===1)){
  assert.match(p.next,/決賽|車會盃/);
  const again=structuredClone(base);again.clears[6].won=true;
  assert.equal(take(B.list(again),p.id).level,4);
  assert.equal(take(B.list(base,waiting),p.id).level,4)
 }
}

for(const bad of [{met:0},{met:15},{won:127},{reply:9},{met:3.3},{face:'2'},{clean:-1}]){
 assert.equal(B.sanitizeTrail({...kept,trail45:{...kept.trail45,...bad}}),undefined);
}
assert.equal(B.sanitizeTrail({...kept,album:[]}),undefined);
for(const file of pictures)assert(fs.statSync(path.join(root,file)).size>1000,file);
console.log('PASS: 14 profiles, '+pictures.size+' pictures, choices and race rewards, seasons, route replay and old saves');
// Verify every route has a playable pair and the text changes with the
// saved promise and double-time result. Expose only to this test VM.
const ui=fs.readFileSync(path.join(root,'bonds.js'),'utf8');
const scene=vm.runInNewContext(ui.replace('return {open,entry,back,cue}', 'return {vignette}')+'\nBondRoom45.vignette');
const cast=new Set();
for(const lane of [cup(1,4),cup(2,5)]){
 const rows=B.list(first(),lane,lane);
 assert.equal(rows.reduce((n,p)=>n+p.art.length,0),47);
 for(const p of rows){
  const v=scene(p);
  if(!p.met||p.id==='xiang'){assert.equal(v,null);continue}
  assert(v&&v.script.length===4);
  assert(fs.existsSync(path.join(root,'assets',v.place+'.webp')));
  assert.equal(scene({...p,level:1}),null);
  assert.equal(scene({...p,level:2}).close,false);
  cast.add(p.id)
 }
}
assert.equal(cast.size,13);
const family=first(true,false,3),tea=first(true,false,3);tea.choices.promise34=1;
assert.notEqual(scene(take(B.list(tea),'ting')).title,scene(take(B.list(family),'ting')).title);
assert.notEqual(scene(take(B.list(first(false)),'ken')).title,scene(take(B.list(first()),'ken')).title);
const explain=first(),fear=first(),fearLost=first(false);
explain.choices.rain=0;fear.choices.rain=1;fearLost.choices.rain=1;
const explainCut=scene(take(B.list(explain),'ting'));
const fearCut=scene(take(B.list(fear),'ting'));
const fearLostCut=scene(take(B.list(fearLost),'ting'));
assert.equal(explainCut.title,'你冇問過我');
assert.equal(fearCut.title,'雨停之前');
assert.match(explainCut.echo,/選擇 · 解釋當年/);
assert.match(fearCut.echo,/選擇 · 講出害怕.*賽果 · 德記勝出/);
assert.match(fearLostCut.echo,/賽果 · 一起完賽/);
assert.notEqual(fearCut.script.at(-1),fearLostCut.script.at(-1));
const tingLimited=take(B.list(first()),'ting').art.at(-1);
assert(tingLimited.open&&tingLimited.limited&&tingLimited.src.endsWith('ting53.webp'));
assert.equal(take(B.list(),'ting').art.at(-1).open,false);
console.log('PASS: 13 interludes, 47 album entries, one limited photo and alternate conversations');
