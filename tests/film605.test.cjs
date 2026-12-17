const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=['story-script.js','prologue.js','story.js']
 .map(f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8')).join('\n');
const [intro,story]=vm.runInNewContext(source+'\n[NightPrologue.reel,NightStory]',{
 window:{},matchMedia:()=>({matches:false}),document:{createElement:()=>({dataset:{}})}
});
const finale={title:'留盞燈',pre:Array.from({length:8},()=>({})),post:Array.from({length:14},()=>({}))};

test('CH00 holds the punchline for the reverse angle and leaves the choice and phone insert alone',()=>{
 const p=story.plan(intro,'pre',intro.pre);
 assert.equal(p[12].reverse,'right');
 assert.equal(p[12].after,undefined);
 assert.equal(p[13].reverse,'left');
 assert.equal(p[13].after,'T1');
 assert(p[14].single&&!p[14].reverse);
 assert(!p[15].reverse&&p[17].insert);
 assert.equal(p[18].reverse,'right');
});

test('CH04 and CH07 expressions follow the selected reply, including saves without a promise',()=>{
 const rain={title:'你問過我未',post:Array.from({length:9},()=>({who:'阿婷'}))};
 for(const pick of [0,1]){
  const p=story.plan(rain,'post',rain.post,{rain:pick});
  assert(p[3].single&&p[3].after==='T3');
  assert.equal(p[5].after,pick?'T4':'T2');
  const lines=finale.post.slice();
  if(pick)lines[7]={promise44:true,shot43:'family44'};
  lines[10]={who:'阿婷'};
  const finish=story.plan(finale,'post',lines,{hello:pick});
  assert.notEqual(finish[8].right,'T0');
  assert(finish[10].single);
  assert.equal(finish[10].after,pick?'T1':'T5');
 }
});

test('tapping to reveal a CH07 line hands focus to 阿婷 once, when the reaction has decoded',()=>{
 const lines=finale.pre.slice();
 lines[3]={who:'阿翔',trust46:3,words:'今日敢喇。嗰隻急右，你早少少提我，好冇？'};
 const stage={dataset:{focus:'left'}},prior={style:{}},pose=new Set(['right29','later29']);
 const actor={complete:true,naturalWidth:0,parentElement:stage,classList:{
  add:k=>pose.add(k),remove:k=>pose.delete(k),contains:k=>pose.has(k)
 }};
 const text={};
 const film={
  classList:{add(){},toggle(){},remove(){}},dataset:{},style:{setProperty(){}},
  setAttribute(){},removeAttribute(){},insertBefore(){},
  querySelector(k){
   if(k==='strong')return text;
   if(k==='.later29')return pose.has('later29')?actor:null;
   if(k==='[data-id="T"]:not(.later29)')return prior;
   return film
  }
 };
 const reel=story.mount(film,finale,'pre',lines,false,{rain:1});
 const frame=reel.layers(3,lines[3]);
 assert.match(frame,/data-focus="left"/);
 assert.match(frame,/data-pose="T2"/);
 assert.match(frame,/data-pose="T6"/);
 assert.doesNotMatch(frame,/data-pose="T0"/);
 reel.begin(3,lines[3],lines[3].words,false);
 assert(reel.reveal());
 assert.equal(text.textContent,lines[3].words);
 assert.equal(stage.dataset.focus,'left');
 assert.equal(prior.style.visibility,undefined);
 actor.naturalWidth=480;
 reel.tick(1.5);
 assert.equal(stage.dataset.focus,'right');
 assert.equal(prior.style.visibility,'hidden');
 assert(pose.has('listening38')&&!pose.has('later29'));
 assert.equal(reel.reveal(),false);
});

test('later seasons use both directions and keep phone and radio split screens intact',()=>{
 const cup={title:'逢星期三',pre:Array.from({length:16},()=>({who:'阿婷'}))};
 const plan=story.plan(cup,'pre',cup.pre);
 assert(plan[5].phone&&!plan[5].reverse);
 assert.equal(plan[10].right,'T11');
 assert.equal(plan[10].after,'T6');
 assert.equal(plan[10].reverse,'right');
 const photo={title:'畢業相',pre:Array.from({length:19},()=>({who:'阿翔'}))};
 assert.equal(story.plan(photo,'pre',photo.pre)[7].reverse,'left');
 photo.pre[7].fx='radio';
 const radio=story.plan(photo,'pre',photo.pre)[7];
 assert(radio.radio&&!radio.reverse);
});
