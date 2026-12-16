// node tests/homecoming.test.cjs — chapter boundaries & replay safety
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const src=read('night.js');
const js=['story-script.js','prologue.js','homecoming.js','story.js'].map(read).join('\n');
const [H,P,S]=vm.runInNewContext(js+'\n[NightHomecoming,NightPrologue,NightStory]');
const base=src.indexOf('function J3()'),end=src.indexOf('function jB(A)',base);
assert(base>0&&end>base);
const save={clears:1,mark30:null};
const J=vm.runInNewContext(src.slice(base,end)+';J3',{NightHomecoming:H,NightPrologue:P,
 W1:save,o3:()=>false,I3:()=>save.clears,Je:Array(7).fill({pre:Array(19),post:Array(8)})});
const m=frame=>({index:0,part:'return43',frame});
assert.equal(H.stops[0][0],1976);
for(let i=0;i<H.stops.length;i++){
 const metres=H.stops[i][0];
 assert.equal(H.sector(metres),i);
 assert.equal(H.sector(metres-0.01),Math.max(i-1,0));
 assert(metres<8178);
 save.mark30=m(i);
 for(let n=0;n<=7;n++){
  save.clears=n;
  assert.equal(J(),n===1?save.mark30:null);
 }
}
save.clears=1;
for(const bad of [m(-1),m(null),m(1.3),m('1'),m(H.stops.length),{...m(1),index:1}]){save.mark30=bad;assert.equal(J(),null)}
save.mark30={index:0,part:'post',frame:5};
assert.equal(J(),save.mark30);
const word=(pick)=>H.radio(pick).map(r=>r[2]).join(' ');
assert.match(word(0),/影相/);assert.doesNotMatch(word(0),/蝦餃/);
assert.match(word(1),/蝦餃/);assert.doesNotMatch(word(1),/影相/);
assert.doesNotMatch(word(undefined),/影相|蝦餃/);
for(const pick of [0,1,undefined]){
 const lines=H.radio(pick);
 assert(lines.every(([s,who,msg],i)=>s>=1976&&s<8178&&who&&msg&&(!i||s>lines[i-1][0])));
}
const lines=n=>Object.freeze(Array.from({length:n},(_,i)=>Object.freeze({image:0,words:'old'+i})));
const original=Object.freeze({title:'你仲有我電話？',pre:lines(19),post:lines(8)});
const next=H.chapter(P.chapter(original,0,{promise34:1}),0);
assert.match(next.post[6].words,/茶/);
assert.equal(original.post[0].words,'old0');
assert.equal(next.post.length,8);
const second=H.chapter({...original,title:'落雨先知',pre:lines(8)},1);
for(const [ch,part,file] of [[next,'post','meeting43'],[second,'pre','ken43']]){
 const plan=S.plan(ch,part,ch[part]);
 assert.equal(plan[0].plate,'./assets/'+file+'.webp');
 assert(fs.statSync(path.join(__dirname,'..',plan[0].plate)).size>8000);
}
const finale={post:lines(14)};
assert.equal(H.chapter(finale,6),finale);
for(const [ting,re] of [[499,/恭喜/],[500,/一毫秒/],[501,/今次我哋贏/]]){
 const scene=H.chapter(finale,6,{xiang:500,ting,goal:1000});
 assert.match(scene.post[7].words,re);
 assert.equal(scene.post[8],finale.post[8]);
}
console.log('PASS: 8 road saves, 3 radio scripts, locked seasons, legacy post, reunion and three team outcomes');
// Drive the real linked roads with a scripted driver using the release physics.
const extract=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const make=new Function('localStorage','W1',extract('var ho=','function tQ(')+';const '+
 extract('V3=[[',',_A=[{name:')+';return {l3,fo,j6,z6,X2};');
for(const sim14 of [false,true]){
 const s=make({getItem(){return null},setItem(){assert.fail('unexpected write')}},{sim14});
 const upper=s.l3(5,false),road=s.l3(0,false);
 assert.equal(upper.length,H.stops[0][0]);assert.equal(road.length,8178);
 for(const [track,start] of [[upper,0],[road,upper.length],[road,H.stops[2][0]]]){
  const race=s.fo(track,{car:sim14?5:0,ai:0,rain:false});
  race.p.s=start;
  const pilot=s.j6(track,race.p,2,false);
  const seen=new Set(),lines=H.radio(0).filter(l=>l[0]>=start);
  let cursor=0;
  for(let f=0;f<36000&&!race.done;f++){
   race.step(1/60,s.z6(pilot,race.p,null,s.X2(track,race.p.s),race.time));
   if(track===road){
    seen.add(H.sector(race.p.s));
    if(cursor<lines.length&&race.p.s>=lines[cursor][0])cursor++;
   }
  }
  assert(race.done&&Number.isFinite(race.time)&&race.p.s>=track.length-.01);
  assert.equal(race.bot,null);
  if(track===road){
   assert.equal(seen.size,H.stops.length-H.sector(start));
   assert.equal(cursor,lines.length);
  }
 }
}
console.log('PASS: timed upper, full 6.202 km return and Chuen Lung resume with both wear settings');
