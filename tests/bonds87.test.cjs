const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),full=require('./bond-fixture81.cjs');
const load=new Function(['night80','side-stories','bonds-data','wardrobe','mail','bonds','dates84']
 .map(n=>fs.readFileSync(path.resolve(__dirname,'..',n+'.js'),'utf8')).join('\n')+
 '\nreturn {N:Night80,B:NightBonds,S:NightSide604,W:NightWardrobe607,M:NightMail67,P:NightPromise73,D:NightDates84}');
function game(done,results={},choices={}){
 const {N,B,S,W,M,P,D}=load(),save={saga80:{done,results,choices}};
 N.connect({read:()=>save.saga80});
 const list=()=>B.list(save),get=id=>list().find(p=>p.id===id);
 return {N,B,S,W,M,P,D,save,list,get,complete:full(P,S)}
}
const race={time:50,lead:2,won:true},miss={ms:4200,cm:3890,hits:2,won:false};
test('CH09 third outfits stay hidden on every detour until II, III and actual success',()=>{
 const {save,get,list,S,complete}=game(9);
 save.side604={snow:{best:[miss,null]}};
 assert.equal(get('snow').points,19);
 assert(!get('snow').wardrobe81.date&&!get('snow').wardrobe81.day&&!get('snow').mail67);
 const render=opts=>S.mount({people:list(),id:'snow',places:Array(13).fill(['','','山路']),save,...opts});
 for(const opt of [{card:0},{after:'shelf'}])assert.doesNotMatch(render(opt),/snow\/(casual|alt)\.webp/);
 save.side604.snow=S.afterStep({id:'snow',...S.row(S.get('snow'),save.side604)},0,'start');
 assert.doesNotMatch(render({card:0,after:'film'}),/snow\/(casual|alt)\.webp/);
 save.side604.snow=complete.side604.snow;
 assert.equal(get('snow').wardrobe81.date,false);
 save.saga80.done=10;
 assert(get('snow').wardrobe81.day&&!get('snow').wardrobe81.date&&get('snow').mail67);
 save.saga80.done=21;
 assert(get('snow').wardrobe81.date);
 assert.match(render({card:0}),/snow\/casual\.webp/);
});
test('a full meter never substitutes for the second promise, nor advertises phantom points',()=>{
 const {save,get,list,M,complete,P}=game(21,{3:{...race,clean83:true}},{13:'ting',20:'ting'});
 save.side604=complete.side604;
 save.promise73={ting:[complete.promise73.ting[0],null]};
 assert(M.answer(save,list(),'ting',1));
 M.finish(save,list(),M.grid(list(),'duel',1),{done:true,won:true,bot:{}});
 const p=get('ting');
 assert.equal(p.points,100);assert.equal(p.rank87,4);assert(!p.collection87);
 assert.match(p.next,/尚欠1約/);assert.doesNotMatch(p.next,/＋/);
 const html=P.markup({people:list(),id:'ting',data:save.promise73,places:Array(13).fill(['','','香港']),drivers:Array(13).fill({name:'阿婷'})});
 assert.match(html,/尚欠1約/);assert.doesNotMatch(html,/＋15/);
 save.promise73.ting=complete.promise73.ting;
 assert.equal(get('ting').rank87,5);assert(get('ting').collection87)
});
test('all 13 top ranks, 13 distinct keepsakes, 52 dialogue lines and six dates are attainable without exclusive choices',()=>{
 const {save,list,complete,D,B}=game(21,full.clean87());
 const old=list();
 assert(!old.some(p=>p.collection87));
 Object.assign(save,complete);
 const rows=list(),masters=rows.filter(p=>p.master81);
 assert.equal(masters.length,13);
 assert(masters.every(p=>p.rank87===5&&p.points===100));
 assert.equal(new Set(masters.map(p=>p.collection87.item)).size,13);
 assert.equal(new Set(masters.flatMap(p=>p.collection87.lines)).size,52);
 assert.deepEqual(rows.filter(p=>D.ready(p,rows)).map(p=>p.id).sort(),D.ids.slice().sort());
 assert.equal(rows.flatMap(p=>p.art).filter(a=>a.open).length,47);
 assert.equal(B.diff(rows,list()).length,0)
});
test('a clean install never gains old unlocks on reload, migration preserves actual trips and stays chapter gated',()=>{
 const {save,B,get}=game(-1);
 assert.deepEqual(B.migrate87(save),{});
 save.saga80.done=9;
 save.side604={snow:{best:[miss,null]}};
 assert.deepEqual(B.migrate87({...save,kept87:{}}),{});
 save.kept87=B.migrate87({...save,kept87:undefined});
 assert(get('snow').wardrobe81.date);assert(get('snow').mail67);
 assert(!get('snow').wardrobe81.day);
 save.saga80.done=21;
 assert.deepEqual(B.migrate87(save),save.kept87);
 assert(!get('ting').wardrobe81.date);
 save.saga80.done=8;
 assert(!get('snow').met&&!get('snow').wardrobe81.date&&!get('snow').mail67);
 assert.deepEqual(B.migrate87({kept87:{done:2000,side:['snow']}}),{})
});
test('leading and taking a picture must occur in the same run, even across retries',()=>{
 const {get,save}=game(10);
 const led=(record)=>{save.saga80.results[10]=record;return get('fish').events.some(e=>e.id==='result80_10')};
 assert(!led({...race,photo83:0}));
 assert(!led({...race,photo83:2,led86:false}));
 assert(led({...race,photo83:1}));
 assert(led({...race,lead:-1,photo83:1,led86:true}));
 assert(!led({...race,won:false,photo83:1,led86:true}));
 save.saga80.results[1]={...race,lead:-2,led86:true};
 assert(get('man').events.some(e=>e.id==='result80_1'))
});
