// The film has no separate "seen" flag. Pre-existing season checkpoints and
// replays must never be diverted through the film by the primary story card.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const file=name=>path.join(__dirname,'..',name);
const [P,O]=vm.runInNewContext(['prologue.js','start.js'].map(p=>fs.readFileSync(file(p),'utf8')).join('\n')+'\n[NightPrologue,NightOpening48]');
const zero=Object.freeze({season:1,number:'00'}),newGame=P.entry(0,null);
assert(O.automatic(zero,newGame,false,false));
for(const prefs of [[true,false],[false,true],[true,true]])assert(!O.automatic(zero,newGame,...prefs));
for(let frame=0;frame<P.reel.pre.length;frame++){
 assert(!O.automatic(zero,P.entry(0,{part:'prologue',frame}),false,false))
}
for(const season of [0,2,3])assert(!O.automatic({...zero,season},newGame,false,false));
assert(!O.automatic({season:1,number:'01'},newGame,false,false));
assert(!O.automatic(zero,P.entry(1,null),false,false));
assert(!O.automatic(zero,P.entry(0,{part:'grid',index:0,frame:0}),false,false));
const movie=fs.readFileSync(file('assets/opening48.mp4'));
assert(!fs.readFileSync(file('index.html'),'utf8').includes('opening48.mp4'));
assert.equal(movie.toString('ascii',4,8),'ftyp');
assert(movie.indexOf('moov')>0&&movie.indexOf('moov')<movie.indexOf('mdat'));
assert(movie.includes('avc1')&&movie.includes('mp4a'));
console.log('PASS opening gates, existing checkpoints, on-demand movie, fast-start video and audio');
