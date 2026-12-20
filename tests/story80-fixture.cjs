// Node-only harness for the production story controller. The host records screen
// requests and simulates storage and race clocks, leaving all decisions to Night80.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const root=path.join(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
function slice(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i+1);assert(i>=0&&j>i,a);return s.slice(i,j)}
const files=['songs','scenes80','night80','start'].map(n=>read(n+'.js')).join('\n');
const build=new Function('NightRadio606','document',files+';return {night:Night80,start:NightStart47,opening:NightOpening48}');
function game(initial={},overrides={}){
 const goal={dataset:{}},ctx={...build({finish80:()=>null},{getElementById:id=>id==='goal80'?goal:null}),goal,
  writes:0,reports:0,races:[],auto:false,save:structuredClone(initial)};
 ctx.night.connect({
  enter(){},tap(){},read:()=>ctx.save,write:s=>{ctx.save=structuredClone(s);ctx.writes++},
  view:(screen,html)=>{
   ctx.screen=screen;ctx.html=html;ctx.listener=null;
   return {addEventListener(type,cb){assert.equal(type,'click');ctx.listener=cb},querySelector(){return null}}
  },
  auto:toggle=>toggle?ctx.auto=!ctx.auto:ctx.auto,
  road:o=>({length:o.route===5?1976:4200,image:'test',date:'test',road:'test'}),
  race:o=>{ctx.races.push(o);ctx.opt=o},run:s=>{ctx.scene=s},time:t=>t.toFixed(3),
  home(){ctx.screen='home'},side(){ctx.screen='side'},people:()=>ctx.save.done,
  report:before=>{assert.equal(ctx.save.done,before+1);ctx.reports++},...overrides
 });
 ctx.click=(cmd,connected=true)=>{
  const tag=ctx.html.match(new RegExp('<button[^>]*data-np80="'+cmd+'"[^>]*>'));
  assert.ok(tag,ctx.screen+' missing '+cmd);
  const b={dataset:{np80:cmd},isConnected:connected,disabled:tag[0].includes('disabled')};
  ctx.listener({target:{closest:()=>b},stopPropagation(){}});
 };
 ctx.finish=(lead=1,time=100,escort91={complete:true,gap:20})=>{
  ctx.click('drive');
  const r={time,bot:ctx.opt.ai?{}:null,otherTime:()=>time+lead,escort91};
  ctx.night.finish(r,ctx.opt);
  return r.won
 };
 return ctx
}
// A tiny DOM surface for the scene renderer. Clicks go through its actual
// delegated event handler, including skip confirmation and choice popups.
function film(config,reduce=true){
 const slots=new Map(),keys=new Map(),timers=new Set(),fx=[];
 const el=()=>({dataset:{},children:[],classes:new Set(),style:{setProperty(){}},isConnected:true,
  classList:{toggle(){},add(){},remove(){}},setAttribute(k,v){this[k]=v},
  focus(){},contains:()=>false,querySelector:find,querySelectorAll:()=>[],replaceChildren(){this.innerHTML=''},
  append(...xs){this.children=xs},addEventListener(k,f){this[k]=f},remove(){this.isConnected=false}});
 function find(k){if(!slots.has(k))slots.set(k,el());return slots.get(k)}
 const listen={addEventListener:(k,f)=>keys.set(k,f),removeEventListener:(k,f)=>{if(keys.get(k)===f)keys.delete(k)}};
 const doc={...listen,createElement:el,createTextNode:data=>({data})},win={...listen,matchMedia:()=>({matches:reduce})};
 const api=new Function('document','window','Image','setInterval','clearInterval',read('scenes80.js')+';return Scenes80')(
   doc,win,class{},cb=>{timers.add(cb);return cb},cb=>timers.delete(cb));
 const ctx={keys,fx,find,api,timers,doc,frames:[],picks:[],done:0,back:0};
 ctx.dispose=api.play({container:{replaceChildren:x=>ctx.root=x},fx:(...xs)=>fx.push(xs),
  onChoice:id=>ctx.picks.push(id),onFrame:i=>ctx.frames.push(i),onDone:()=>ctx.done++,onBack:()=>ctx.back++,...config});
 ctx.cmd=(scenecmd,s80id)=>ctx.root.click({target:{closest:()=>({dataset:{scenecmd,s80id}})},stopPropagation(){}});
 ctx.line=()=>find('.s80dialog p').textContent;
 ctx.shot=()=>Number(ctx.root.dataset.shot);
 return ctx
}
module.exports={read,root,slice,game,film};
