const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const scripts=['scenes80','night80','mail','bonds-data','side-stories']
 .map(name=>fs.readFileSync(path.resolve(__dirname,'..',name+'.js'),'utf8')).join('\n');
const {story,mail,ui,bonds,side}=new Function(scripts+
 '\nreturn {story:Night80,mail:NightMail67,ui:MailView67,bonds:NightBonds,side:NightSide604}')();
const gates={ting:3,ken:5,man:7,snow:9,fish:10,bin:19};
const mailbox={tak:1,ting:3,ken:5,man:7,snow:9,fish:10,jason:11,viv:12,fire:13,lam:15,bin:16,lei:18};
const routes=Array.from({length:13},(_,i)=>['山路 '+i,'','試車路段']);
function chapter(done){story.connect({read:()=>({done})})}
function artwork(html){
 assert.ok(html);
 assert.doesNotMatch(html,/undefined|卓仔|阿洛|晴姐|森哥|小喬|家琪|阿熙|阿謙|培叔/);
 for(const [,url] of html.matchAll(/(?:src="|url\()(\.\/assets\/[^")]+\.webp)/g))
  assert.ok(fs.existsSync(path.resolve(__dirname,'..',url)),url);
}

test('every companion and correspondent follows the completed chapter, never an orphaned save',()=>{
 for(let n=-1;n<=21;n++){
  chapter(n);
  const list=bonds.list({clears:new Array(7).fill({won:true}),end:true});
  assert.equal(list.length,14);
  for(const p of list){
   assert.equal(side.ready(p),n>=gates[p.id],p.id+' @ '+n);
   assert.equal(!!p.mail67,n>=mailbox[p.id]&&p.level>=2,p.id+' @ '+n);
  }
 }
 assert.equal(side.arcs.length,6);
 for(const a of side.arcs)assert.equal(story.opponents[a.venue],a.id);
});

test('twelve senders, both answers and all four racing outcomes survive normalisation',()=>{
 chapter(21);
 assert.deepEqual([...mail.ids].sort(),Object.keys(mailbox).sort());
 for(const pick of [0,1])for(const result of ['good','bad','tie','finish']){
  const save={},people=bonds.list(save);
  for(const p of people.filter(p=>p.mail67)){
   assert.ok(mail.answer(save,people,p.id,pick));
   assert.equal(mail.answer(save,people,p.id,1-pick),false);
  }
  const ticket=mail.grid(bonds.list(save),'story',1);
  assert.ok(ticket.radio.text);
  const race={done:true,bot:result!=='finish',won:result==='good',teamDelta30:result==='tie'?0:1};
  assert.deepEqual(mail.finish(save,bonds.list(save),ticket,race),[ticket.radio.id]);
  for(let i=1;i<12;i++){
   const next=mail.grid(bonds.list(save),'story',1);
   assert.deepEqual(mail.finish(save,bonds.list(save),next,race),[next.radio.id])
  }
  assert.equal(mail.grid(bonds.list(save),'story',1),null);
  assert.deepEqual(mail.finish(save,bonds.list(save),ticket,race),[]);
  save.mail67=mail.normalise(JSON.parse(JSON.stringify(save.mail67)));
  const items=mail.items(bonds.list(save),routes);
  assert.equal(items.length,12);
  for(const p of items){
   assert.equal(save.mail67.rows[p.id].next.result,result);
   assert.ok(p.after&&p.unread);
   const view={};ui.render(view,items,p.id,()=>{});artwork(view.innerHTML);
   assert.ok(mail.read(save,p.id));
  }
  assert.ok(mail.items(bonds.list(save),routes).every(p=>!p.unread));
 }
});

test('six sprints retain both choices, successful and failed dialogue, and both keepsake answers',()=>{
 chapter(21);
 const save={side604:{}};
 const view=(id='',card=null,after='',album=false)=>artwork(side.mount({people:bonds.list(save),places:routes,save,id,card,after,album,car:'T24'}));
 view();
 for(const a of side.arcs)for(const pick of [0,1])for(const success of [false,true]){
  const id=a.id;
  let d={id,...side.row(a,{})};
  const step=act=>{
   d=side.step(d,act);save.side604[id]=d;view(id);
   d={id,...side.row(a,side.normalise(save.side604))};
  };
  step('start');
  for(const line of a.intro)step('next');
  step('p'+pick);
  for(const line of a.choices[pick].reply)step('next');
  assert.equal(d.phase,'grid');
  const goal=a.choices[pick].goal;
  const run={time:0,done:false,won:success,p:{s:0,v:0,hit:success?0:2},bot:{s:12},
   side604:{goal,ticket:d,at:0,follow:0}};
  run.time=10;side.observe(run);assert.equal(run.side604.follow,0);
  run.p.v=20;run.time=success?15:14;side.observe(run);
  assert.equal(side.settle(run),null);
  run.p.s=success?600:573;run.bot.s=success?582:600;
  run.done=true;d=side.settle(run);
  assert.equal(side.settle(run),null);assert.equal(d.phase,'post');
  assert.equal(side.pass(goal,d.last),success);
  save.side604[id]=d;view(id);
  for(const line of a.choices[pick][success?'good':'bad'])step('next');
  assert.equal(d.phase,'');view(id,pick);
  for(const answer of ['yes','alt']){
   for(const act of ['start','next','next','next','next',answer,'next','next','next']){
    d=side.afterStep(d,pick,act);save.side604[id]=d;
    if(d.after614.watch[pick])view(id,pick,'film');
   }
   view(id,pick,'kept');
   assert.ok(side.afterRadio(d));
  }
  assert.ok(d.after614.saved.both);
  assert.deepEqual(side.credit(id,[],save.side604).map(e=>e.points),[success?6:3,2]);
 }
 view('',null,'shelf');view('',null,'',true);
});

test('story-only roads deliver mail, survive reloads and do not leak into the VS selector',()=>{
 chapter(21);
 const {names}=require('../assets/road80.json');
 for(const [i,name] of names.entries()){
  const save={},route=i+13;
  assert.ok(mail.answer(save,bonds.list(save),'tak',0));
  const people=bonds.list(save),ticket=mail.grid(people,'story',route);
  assert.equal(mail.grid(people,'duel',route),null);
  assert.equal(mail.grid(people,'story',16),null);
  assert.equal(ticket.radio.id,'tak');
  mail.finish(save,people,ticket,{done:true,won:true,bot:{},time:61,otherTime:()=>60});
  save.mail67=mail.normalise(JSON.parse(JSON.stringify(save.mail67)));
  const row=mail.items(bonds.list(save),routes).find(p=>p.id==='tak');
  assert.equal(row.result,'故事 · '+name+'　完賽');
  assert.equal(row.unread,true);
  assert.ok(row.after);
 }
});

test('34 story photos and 13 personal keepsakes across the 47 current album entries',()=>{
 let prev=[];
 const keys=new Set();
 for(let n=-1;n<=21;n++){
  chapter(n);
  const people=bonds.list({});
  assert.equal(people.length,14);
  for(const p of people){
   assert.equal(p.name,story.roster[p.id]);
   for(const a of p.art){
    const dayLock=p.id==='snow'&&a.level===1&&n<14||
     (p.id==='sho'&&a.chapter===4||p.id==='ken'&&a.chapter===2&&a.level===2)&&n<6;
    assert.equal(a.open,n>=a.chapter&&a.level!==4&&!dayLock);
    if(!a.open){assert.equal(a.src,'');assert.deepEqual(a.layers,[]);continue}
    for(const url of [a.src,...a.layers]){
     const [file,...query]=url.split('?');
     if(query.length)assert.deepEqual(query,['v=80.1']);
     assert.ok(fs.existsSync(path.resolve(__dirname,'..',file)),url);
    }
    for(const src of a.layers)assert.match(src,/^\.\/assets\/np80\/[a-z]+\/(hero|alt|casual)\.webp$/);
    keys.add(a.title)
   }
  }
  if(prev.length)assert.equal(people.flatMap(p=>p.art).filter(a=>a.open).length-
   prev.flatMap(p=>p.art).filter(a=>a.open).length,bonds.diff(prev,people).flatMap(m=>m.newArt).length);
  if([7,14,21].includes(n))assert.equal(keys.size,{7:16,14:28,21:34}[n]);
  prev=people;
 }
});

test('the selected CH20 farewell extends just that person’s vignette, never pre-empting the chapter',()=>{
 const text=fs.readFileSync(path.resolve(__dirname,'../bonds.js'),'utf8');
 const vignette=new Function('NightBonds',text.replace('return {open,entry,back,cue}', 'return {vignette}')+
  '\nreturn BondRoom45.vignette')(bonds);
 for(const id of ['ting','man','snow','viv'])for(const done of [19,20,21]){
  const journal={done,choices:{20:id}};
  const before=JSON.stringify(journal);
  story.connect({read:()=>journal});
  for(const p of bonds.list({}).filter(v=>v.id!=='sho')){
   const cut=vignette(p);
   if(p.level<2){assert.equal(p.id,'lei');assert.equal(cut,null);continue}
   assert.equal(cut.script.length,done>=20&&id===p.id?8:4);
   if(cut.coda)assert.ok(fs.existsSync(path.resolve(__dirname,'../assets/np80/cg20'+p.id+'.webp')));
  }
  assert.equal(JSON.stringify(journal),before)
 }
});

test('42 individual costume cutouts, no sheets exposing future looks. Sunday needs a completed outing',()=>{
 const w=new Function(fs.readFileSync(path.resolve(__dirname,'../wardrobe.js'),'utf8')+';return NightWardrobe607')();
 chapter(21);
 const people=bonds.list({}),outfits=new Set();
 for(const p of people){
  const folder=path.resolve(__dirname,'../assets/np80/'+p.id);
  assert.ok(!fs.existsSync(path.join(folder,'sheet.webp')));
  for(const style of ['base','day','date']){
   const file=w.picture(p.id,style);
   assert.equal(w.allowed(p,style,people),style!=='date');
   const data=fs.readFileSync(path.resolve(__dirname,'../assets/'+file+'.webp'));
   assert.equal(data.subarray(8,12).toString(),'WEBP');
   assert.ok(data.includes(Buffer.from('ALPH')));
   outfits.add(file)
  }
 }
 assert.equal(outfits.size,42);
 for(const pick of [0,1]){
  const best=[null,null];best[pick]={ms:6000,hits:0,won:true,cm:540};
  const ready=bonds.list({side604:{ting:{best}}});
  for(const p of ready.filter(p=>['sho','ting'].includes(p.id)))assert.ok(w.allowed(p,'date',ready));
  const ting=ready.find(p=>p.id==='ting');
  assert.equal(w.story(ting,pick).length,11);
  assert.equal(w.story(ting,1-pick),null)
 }
});
