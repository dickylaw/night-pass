// Read-only travel journal. All counters are projections of the active slot,
// including its current story gates. Opening a photograph cannot grant it.
const NightJournal90=(()=>{
 'use strict';
 const two=i=>String(i).padStart(2,'0');
 const ch=i=>'CH.'+two(i);
 const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const asset=k=>'./assets/'+k+'.webp';
 const clockTime=t=>{
  const ms=Math.round(t*1000);
  return two(Math.floor(ms/60000))+':'+two(Math.floor(ms/1000)%60)+'.'+String(ms%1000).padStart(3,'0')
 };
 const course=i=>asset(i===0?'mo10fulln':i===5?'mo10uppern':'course9'+i+'n');
 // x5 records each combination separately. A course stamp only needs one
 // full time attack. Never mix story times, duels, sprints or sector splits.
 function records(times){
  const best=new Map();
  for(const [k,t] of Object.entries(times||{})){
   const m=/^(?:\.sim14)?geo(9|10)\.clock\.(\d{1,2})\.([01])\.([012])\.([012])\./.exec(k);
   if(!m||!Number.isFinite(t)||t<=0)continue;
   const route=Number(m[2]);
   if(route>12||((route===0||route===5)!==(m[1]==='10')))continue;
   if(best.has(route)&&best.get(route).time<=t)continue;
   const dir=[0,2,3,5].includes(route)?['下山','上山']:['去程','回程'];
   best.set(route,{time:t,dir:dir[m[3]],sky:['夜間','晨光','日間'][m[4]]+' '+['乾地','雨天','驟雨'][m[5]]})
  }
  return best
 }
 function project(save,roads){
  const people=NightBonds.list(save),byId=id=>people.find(p=>p.id===id);
  const {done,results,checkpoint}=Night80.state(),next=Math.min(done+1,21);
  const dates=NightDates84.normalise(save.dates84),best=records(save.times),groups=[];
  const add=(key,name,rows)=>{
   const count=rows.filter(x=>x.ok).length;
   let at=rows.findIndex(row=>!row.ok&&row.available);
   if(at<0)at=rows.findIndex(row=>!row.ok);
   groups.push({key,name,rows,count,at:Math.max(at,0)})
  };
  const story={action:'story',arg:next,cta:done===21?'重溫故事':'前往主線'};
  const person=(p,tab)=>p.met?{action:'person',arg:p.id,tab,cta:tab==='date'?'約會條件':'查看羈絆',actor:p.id}:story;
  const portrait=p=>p.met?p.name:'尚未結識';
  const bg=course(0);
  const chapterArt=i=>Scenes80.art('np80/cg'+two(i));
  add('story','主線劇情',Night80.chapters.map((c,i)=>{
   const ok=i<=done,current=i===next&&!ok,r=results[i];
   const step=current&&checkpoint?{pre:'劇情進行中',post:'賽後劇情',grid:'已到起點'}[checkpoint.part]:'';
   return {ok,available:current,action:'story',arg:i<=next?i:next,cta:ok?'重溫本章':current?'前往本章':'繼續主線',
    title:ch(i)+'　'+(i<=next?c.title:'尚未解鎖'),image:ok?chapterArt(i):done<0?bg:chapterArt(done),
    hint:ok?(r?.best?'最佳時間　'+clockTime(r.best)+(r.clean83?'　零碰撞':''):'已完成本章劇情'):
     current?step||'從這一章出發':'完成 '+ch(i-1)+' 後開放'}
  }));
  add('side','人物支線',NightSide604.arcs.flatMap(a=>{
   const p=byId(a.id),available=p.met&&NightSide604.ready(p),row=NightSide604.row(a,save.side604);
   return a.choices.map((c,i)=>{
    const ok=available&&NightSide604.pass(c.goal,row.best[i]);
    return {...(available?{action:'side',arg:p.id,cta:'人物支線',actor:p.id}:story),ok,available,
     title:available?p.name+'　'+c.label:'未開放的支線 '+(i?'B':'A'),
     hint:available?NightSide604.goals[c.goal][2]:'完成 '+ch(p.sideAt)+' 後開放'}
   })
  }));
  add('dates','私人約會',NightDates84.ids.map(id=>{
   const p=byId(id),available=NightDates84.ready(p,people),ok=available&&Object.hasOwn(dates,id);
   const target=available?'赴約並選擇你的回應，留下專屬相片':p.level<4?
    '羈絆 Ⅳ　'+p.points+' / 90　·　解鎖第三套造型':id==='ting'&&p.wardrobe81.date?'解鎖阿翔第三套造型':p.wardrobe81.dateHint;
   return {...person(p,'date'),ok,available,title:portrait(p),...(available?{cta:'前往約會'}:{}),hint:ok?'已收藏約會照及限定寫真　·　相片圖鑑 → 約會別冊':p.met?target:p.next,
    ...(ok?{image:asset('np85/date-'+id),actor:null,canView:true,cta:'重溫約會'}:{})}
  }));
  add('bonds','最高羈絆',people.filter(p=>p.id!=='sho').map(p=>({
   ...person(p),ok:p.master81,available:p.met,title:portrait(p),
   stamp:p.met?'羈絆 '+p.points+' / 100　·　守約 '+p.kept73+' / 2':'',
   hint:p.master81?p.collection87?.title||'羈絆 Ⅴ　已達成':p.next||p.goal81
  })));
  add('clock','計時挑戰',roads.slice(0,13).map(([name,,km],i)=>{
   const r=best.get(i);
   return {ok:!!r,available:true,action:'clock',arg:i,cta:'前往計時',image:course(i),
    title:name+(i===0?'全段':i===5?'上段':'')+'　'+km.toFixed(2)+' km',
    hint:r?'最快　'+clockTime(r.time)+'　'+r.dir+' · '+r.sky:'任一方向完成全程計時，留下個人紀錄'}
  }));
  add('album','人物相簿',people.flatMap(p=>p.art.map(a=>{
   const allowed=p.met&&done>=a.chapter;
   return {...(allowed?person(p):story),ok:a.open,available:allowed,title:a.open?a.title:'未解鎖的相片',
    stamp:p.met?p.name:'',hint:a.open?a.caption:'解鎖條件　'+a.lock,
    ...(a.open?{image:a.src,actor:null,canView:true,layers:a.layers,archive:a.archive}:{})}
  })));
  const perfect=done>=10&&results[10]?.won===true&&results[10].photo83===2,finish=done===21;
  add('hidden','隱藏相片',[
   {ok:perfect,available:done>=10,title:perfect?'並肩一秒':'隱藏相片 01',
    hint:perfect?'新娘潭　·　完美合照':done>=9?'第 10 章影相區內並排一秒，前後相距不超過 3 米。':'完成 CH.10 的特別拍攝挑戰',
    ...story,...(done>=10?{arg:10,cta:'前往第 10 章'}:{}),...(perfect?{image:asset('np85/perfect'),canView:true}:{})},
   {ok:finish,available:done>=20,title:finish?'德記全員合照':'隱藏相片 02',
    hint:finish?'德記車房　·　清晨 05:45':'完成 CH.21 的賽後劇情',
    ...(finish?{image:asset('np90/family'),canView:true,action:'credits',cta:'重溫片尾'}:story)}
  ]);
  const count=groups.reduce((sum,g)=>sum+g.count,0),total=groups.reduce((sum,g)=>sum+g.rows.length,0);
  return {groups,count,total,percent:Math.floor(count*100/total),finish}
 }
 // Photographs use only already-revealed image/layer URLs. The locked
 // placeholder is a public circuit image, never a blurred copy of the prize.
 function picture(item){
  const layers=item.actor?[asset('np80/dialogue/'+item.actor+'/hero')]:item.layers||[];
  const bg=item.image||(item.actor?asset('set0'):course(0));
  return '<div class="paper90'+(item.archive?' archive90':'')+(item.actor?' portrait90':'')+'">'+
   '<img class="image90" draggable="false" alt="" src="'+esc(bg)+'">'+(layers.length?
    '<span class="actors90 size'+layers.length+'">'+layers.map(src=>'<img draggable="false" alt="" src="'+esc(src)+'">').join('')+'</span>':'')+'</div>'
 }
 const icons={
  story:'M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3z M12 6v15',
  side:'M6 21V8m-4 4 4-4 4 4M6 17c6 0 11-5 11-14m-4 4 4-4 4 4',
  dates:'M12 21 3 12C-2 4 8 0 12 7c4-7 14-3 9 5z',
  bonds:'M7 14a4 4 0 0 1 0-8h5l5 8h-4L8 6m9 0a4 4 0 1 1 0 8m-10 0 5 6 5-6',
  clock:'M9 2h6M12 2v3m6 2 2-2M12 9v4l3 2M12 5a8 8 0 1 0 .01 0',
  album:'M2 5h20v15H2z M3 18l6-7 5 6 3-3 4 4M16 9h1',
  hidden:'M4 10h16v11H4zM7 10V7a5 5 0 1 1 10 0v3m-5 4v3'
 };
 const icon=key=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
 const btn=(action,label,cls='',extra='')=>'<button type="button" class="'+cls+'" data-j90="'+action+'" '+extra+'>'+label+'</button>';
 const meter=n=>'<i class="bar90"><i style="width:'+n+'%"></i></i>';
 let root,host,model,section,indices,viewing;
 function current(){return model.groups[section].rows[indices[section]]}
 function draw(focus=''){
  const group=model.groups[section],i=indices[section],item=current();
  if(viewing&&item.canView){
   root.innerHTML='<div class="lightbox90" role="dialog" aria-label="'+esc(item.title)+'">'+
    btn('close',picture(item),'full90','aria-label="返回手帳"')+btn('close','‹　返回','close90')+'</div>';
   root.querySelector('.close90')?.focus({preventScroll:true});
   return
  }
  viewing=false;
  const nav=model.groups.map((g,k)=>{
   const total=g.rows.length;
   return btn('group'+k,icon(g.key)+'<span>'+g.name+meter(g.count*100/total)+'</span>'+
    '<b>'+g.count+' <small>/ '+total+'</small></b>','line90','aria-pressed="'+(k===section)+'"')
  }).join('');
  const status=item.ok?'已完成':item.available?'下一個目標':'尚未解鎖';
  root.innerHTML='<header class="top90">'+btn('back','‹　主頁','back90')+'<h1>夜行手帳</h1>'+
   '<div class="sum90"><span>旅程完成度　'+model.count+' / '+model.total+meter(model.percent)+'</span><b>'+model.percent+'<small>%</small></b></div></header>'+
   '<nav class="tabs90" aria-label="旅程分類">'+nav+'</nav>'+
   '<article class="print90" aria-live="polite">'+picture(item)+
    '<div class="markers90"><strong class="'+(item.ok?'done90':'')+'">'+(item.ok?'✓　':'')+status+'</strong>'+
     '<span>'+esc(item.stamp)+'</span></div>'+
    '<div class="copy90"><h2>'+esc(item.title)+'</h2><p>'+esc(item.hint)+'</p></div>'+
    '<footer class="actions90">'+(item.canView?btn('view','看全圖'):'')+btn('go',item.cta+'　›','hot90')+'</footer>'+
   '</article><div class="pager90">'+btn('prev','‹','','aria-label="上一項"')+
    '<b>'+two(i+1)+' <small>/ '+two(group.rows.length)+'</small></b>'+btn('next','›','','aria-label="下一項"')+
    (group.count===group.rows.length?'<span>本頁已集齊</span>':btn('target','下一個目標','jump90'))+'</div>';
  (focus&&root.querySelector('[data-j90="'+focus+'"]')||root).focus({preventScroll:true})
 }
 function act(k){
  if(!root?.isConnected)return;
  host.tap?.();
  const g=model.groups[section],size=g.rows.length,i=indices[section];
  if(k==='back'||k==='close')return back();
  if(viewing)return;
  if(k==='go'){
   const q=current();
   return host[q.action](q.arg,q.tab)
  }
  if(/^group[0-6]$/.test(k))section=Number(k.slice(5));
  else if(k==='view'&&current().canView)viewing=true;
  else if(k==='next'||k==='prev')indices[section]=(i+(k==='next'?1:-1)+size)%size;
  else if(k==='target'){
   const order=Array.from(g.rows,(_,j)=>(i+j+1)%size);
   const pending=order.filter(at=>!g.rows[at].ok);
   indices[section]=pending.find(at=>g.rows[at].available)??pending[0]??i
  }else return;
  draw(k)
 }
 function open(el,api,start=''){
  root=el;host=api;
  model=project(host.read(),host.roads);
  indices=model.groups.map(g=>g.at);
  section=0;viewing=false;
  if(start==='family'&&model.finish){section=6;indices[section]=1;viewing=true}
  else if(model.finish){
   const pending=model.groups.findIndex(g=>g.count<g.rows.length);
   section=pending<0?6:pending;
   if(pending<0)indices[6]=1
  }
  root.tabIndex=-1;
  root.setAttribute('aria-label','夜行手帳');
  root.onclick=e=>{
   const b=e.target.closest('[data-j90]');
   if(!b||b.disabled||!b.isConnected)return;
   e.stopPropagation();act(b.dataset.j90)
  };
  root.onkeydown=e=>{
   if(e.metaKey||e.ctrlKey||e.altKey)return;
   const k=e.key==='Escape'?'back':viewing?'':({ArrowRight:'next',ArrowLeft:'prev',
    ArrowUp:'group'+(section+6)%7,ArrowDown:'group'+(section+1)%7})[e.key];
   if(k){e.preventDefault();e.stopPropagation();if(!e.repeat)act(k)}
  };
  draw()
 }
 function back(){
  if(!root?.isConnected)return false;
  if(viewing){viewing=false;draw('view')}
  else host.home();
  return true
 }
 function refresh(){
  if(!root?.isConnected)return;
  model=project(host.read(),host.roads);
  draw()
 }
 return {open,back,refresh,project}
})();
