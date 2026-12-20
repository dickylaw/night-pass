// Keep a failed write in memory. The active slots remain the source of truth
// for other tabs. An export is allowed to include this tab's pending changes.
const NightSave47 = (() => {
 const previous='np.story.previous80';
 const format='night-pass/save/1';
 const unpack=raw=>raw===null?null:JSON.parse(raw);
 // Export only known durable records. In particular, never walk np.* as a
 // namespace: a shared site can host multiple games and unrelated settings.
 const portable='night-pass/save/2',limit71=12_000_000;
 const custom71=new Map();
 const obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
 const uint=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max;
 const list=(x,n,check)=>Array.isArray(x)&&x.length<=n&&x.every(check);
 const only=(x,names)=>obj(x)&&Object.keys(x).every(k=>names.includes(k));
 const ghost71=/^np\.g20\.(?:[0-9]|1[0-2])(?:\.[01]){4}$/;
 const split71=/^np\.split1\.(?:[0-9]|1[0-2])\.[01]\.[01]\.\d{1,2}(?:\.(?:\d|[12]\d)\.(?:\d|T\d{4}(?:G[0-4]{5})?(?:P[0-3]\d\d)?(?:F[0-4]{5})?)\.[01](?:\.sim14)?)?$/;
 const line71=/^np\.rival\.80\.(?:\d|[12]\d)\.(?:\d|1[0-5])(?:\.[01]){3}(?:\.driver58\.\d)?(?:\.weather58)?$/;
 const portrait71=/^np\.portrait\.80\.(?:sho|ting|man|snow|viv|fish|lam|tak|ken|fire|jason|bin|dad|lei)$/;
 const fixed71=new Set(['np.g20.enable','np.localVoice.30','np.reading.29','np.rivals.80',
  'np.duel.22','np.trials.80','np.friends.laps.v20','np.tandem57.run','np.tandem57.follow','np.tandem57.swap']);
 function known71(k){
  return typeof k==='string'&&k.length<=100&&(fixed71.has(k)||ghost71.test(k)||
   split71.test(k)||line71.test(k)||portrait71.test(k)||custom71.has(k))
 }
 function register71(k,check){
  if(typeof k!=='string'||!/^np\.[a-zA-Z0-9.]{1,86}$/.test(k)||known71(k)||typeof check!=='function'||
   /^np\.(?:night-pass|works|story|import)\./.test(k))throw Error('invalid save key');
  custom71.set(k,check)
 }
 function safeData71(x,depth=0){
  if(depth>12)return false;
  if(typeof x==='number')return Number.isFinite(x);
  if(typeof x==='string')return x.length<=6000&&!/[<>&]/.test(x);
  return !x||typeof x!=='object'||Object.keys(x).every(k=>k.length<=180&&!/[<>&]/.test(k)&&
   !['__proto__','constructor','prototype'].includes(k)&&safeData71(x[k],depth+1))
 }
 function rivals71(x){
  return only(x,['v','next','from','drivers'])&&x.v===1&&uint(x.next,9)&&(x.from==null||uint(x.from,9))&&
   list(x.drivers,10,d=>only(d,['games','wins','sets','crowns','score','notes','last'])&&
    uint(d.games,999999)&&uint(d.wins,d.games)&&uint(d.sets,999999)&&uint(d.crowns,d.sets)&&
    ['','W','L','WL','LW'].includes(d.score)&&(!d.last||obj(d.last)&&uint(d.last.route,12)&&uint(d.last.weather,2))&&
    list(d.notes,10,n=>obj(n)&&typeof n.key==='string'&&/^(call|full)\.(?:\d|1[0-2])\.[01]\.[0-2]$/.test(n.key)&&
     [-1,0,1].includes(n.side)&&list(n.reads60||[],2,r=>[-1,1].includes(r?.probe)&&[-1,1].includes(r.exit)&&
      Number.isFinite(r.s)&&r.s>=0&&r.s<=9000)))
 }
 function friend71(x){
  return only(x,['route','car','reverse','rain','assist','sim','ms','kind','token'])&&
   uint(x.route,12)&&uint(x.car,29)&&['reverse','rain','assist','sim'].every(k=>typeof x[k]==='boolean')&&
   uint(x.ms,1440000)&&x.ms>0&&['me','live','link'].includes(x.kind)&&
   (x.token==null||x.kind==='link'&&typeof x.token==='string'&&/^[a-zA-Z0-9_-]{1,6000}$/.test(x.token))
 }
 function valid71(k,raw,hooks){
  if(!known71(k)||typeof raw!=='string'||!raw.length||raw.length>750000)return false;
  if(k==='np.g20.enable')return ['0','1'].includes(raw);
  if(k==='np.localVoice.30')return ['yes','no'].includes(raw);
  if(k==='np.reading.29')return ['auto','manual'].includes(raw);
  if(portrait71.test(k))return /^(base|day|date)\/[0-2]$/.test(raw);
  if(ghost71.test(k))return raw.length<=58000&&hooks.ghost?.(k,raw)===true;
  const x=JSON.parse(raw);
  if(!safeData71(x))return false;
  if(custom71.has(k))return (obj(x)||Array.isArray(x))&&custom71.get(k)(x)===true;
  if(k==='np.rivals.80')return rivals71(x);
  if(k==='np.friends.laps.v20')return list(x,100,friend71);
  if(k==='np.trials.80')return list(x,240,r=>Array.isArray(r)&&r.length===2&&
   typeof r[0]==='string'&&/^[0-9a-zA-Z.]{1,95}$/.test(r[0])&&Number.isFinite(r[1])&&r[1]>0);
  if(k==='np.duel.22')return obj(x)&&Object.entries(x).every(([id,t])=>
   /^(?:\d|1[0-5])(?:\.[01]){5}$/.test(id)&&list(t,3,n=>Number.isFinite(n)&&n>=8&&n<=1200));
  if(k==='np.tandem57.run')return raw.length<180000&&hooks.tandem?.(x)===true;
  if(k==='np.tandem57.follow'||k==='np.tandem57.swap')return only(x,['rank','total'])&&
   [1,2,3].includes(x.rank)&&Number.isFinite(x.total)&&x.total>0&&x.total<=5000;
  if(line71.test(k))return only(x,['n','path'])&&uint(x.n,99)&&x.n>0&&
   list(x.path,24,t=>Number.isFinite(t)&&Math.abs(t)<=1)&&x.path.length===24;
  if(split71.test(k)){
   if(k.split('.').length===6)return uint(x,2);
   return only(x,['ms','t'])&&Number.isFinite(x.ms)&&x.ms>0&&
    list(x.t,101,(v,i)=>Number.isFinite(v)&&v>=0&&(!i||v>=x.t[i-1]))&&x.t.length===101&&x.t[100]===x.ms
  }
  return false
 }
 function collect71(store){
  const items=[];
  for(let i=0;i<store.length;i++){
   const k=store.key(i);
   if(known71(k))items.push([k,store.getItem(k)])
  }
  return items.sort(([a],[b])=>a<b?-1:a>b?1:0)
 }
 // Detect accidental edits and truncation. The allowlist, limits and slot
 // validators still run independently on every file, including undo records.
 function checksum71({time,slots,records}){
  const text=JSON.stringify([time,slots,records]);
  let h=2166136261;
  for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);
  return (h>>>0).toString(16).padStart(8,'0')
 }
 function checked71(pack,records,hooks){
  const seen=new Set();
  if(!list(records,16000,r=>{
   if(!Array.isArray(r)||r.length!==2||seen.has(r[0])||!valid71(r[0],r[1],hooks))return false;
   seen.add(r[0]);return true
  }))throw Error('invalid records');
  const result={format:portable,time:pack.time,slots:pack.slots,records};
  result.check=checksum71(result);
  const body=JSON.stringify(result);
  if(body.length>limit71||typeof Blob!=='undefined'&&new Blob([body]).size>limit71)throw Error('too large');
  return result
 }
 function summary71(rows){
  let ghosts=0,splits=0,friends=0,rivals=0;
  for(const [k,raw] of rows){
   if(ghost71.test(k))ghosts++;
   if(split71.test(k)&&k.split('.').length>6)splits++;
   if(k==='np.friends.laps.v20')friends=JSON.parse(raw).length;
   if(k==='np.rivals.80')rivals=JSON.parse(raw).drivers.reduce((n,d)=>n+d.games,0)
  }
  return [ghosts,splits,friends,rivals]
 }
 function milestone(slot,data){
  if(!data)return '';
  const m=data.mark30;
  // Do not replace the previous checkpoint just for upgrading an R85 row.
  const results=data.saga80&&typeof Night80!=='undefined'?Night80.normalize(data.saga80).results:data.saga80?.results;
  // A backup should take the player to a different choice or scene, not
  // just to the previous frame of the same conversation.
  return JSON.stringify(slot===0?
   [data.saga80?.done,data.saga80?.checkpoint?.part,data.saga80?.choices,data.saga80?.first,results,data.promise73,data.dates84,data.ch,data.end,data.choices,data.clears,m?.index,m?.part,Object.entries(data.side604||{}).map(([id,d])=>[id,d?.phase,d?.pick,d?.best,d?.after614?.saved]),
    Object.entries(data.mail67?.rows||{}).map(([id,d])=>[id,d?.pick,d?.next?.route,d?.next?.result])]:
   [data.path,data.phase,data.runs,data.ending,data.dialogue30,m?.index,m?.part])
 }
 // A story rewind can move a chapter back behind its race. Keep the best
 // times outside clears so a record alone cannot unlock the next chapter.
 function chapterBests(...sources){
  const result={};
  for(let i=0;i<7;i++)for(const key of ['geo9Time','geo10Time']){
   const times=sources.map(s=>s?.[i]?.[key]).filter(t=>Number.isFinite(t)&&t>0);
   if(times.length)(result[i]??={})[key]=Math.min(...times)
  }
  return result
 }
 // R86. A trophy can improve a race the player has already cleared. It cannot
 // create a result, confer a win, set a checkpoint or change the original race.
 // Only store rows separately while a rewind puts their races out of reach.
 function merge86(main,...other){
  const pending={},valid=t=>Number.isFinite(t)&&t>0&&t<=7200;
  for(let n=0;n<22;n++){
   if(n===20)continue;
   const award={};
   for(const save of [main,...other]){
    const race=save?.saga80?.results?.[n],cache=save?.trophy86?.[n];
    for(const row of [cache,race]){
     if(!row)continue;
     const live=row===race;
     if(live&&(race.won!==true||!valid(race.time)||!Number.isFinite(race.lead)||n>save.saga80.done+1))continue;
     const best=valid(row.best)?row.best:Infinity;
     if(!live&&!valid(best))continue;
     award.best=Math.min(award.best??Infinity,best,live?row.time:Infinity);
     if(row.clean83===true)award.clean83=true;
     const photo=uint(row.photo83,2)?row.photo83:(live?1:0);
     if(n===10)award.photo83=Math.max(award.photo83??0,photo);
     // Decide before pooling best photos. A lead on a missed shot and a
     // subsequent photo while behind never make a leading photograph.
     const led=row.led86===true||(live&&row.led86===undefined&&row.lead>0);
     award.led86=!!award.led86||led&&(n!==10||row.photo83>0&&photo>0)
    }
   }
   if(!award.best)continue;
   const row=main.saga80?.results?.[n];
   if(row?.won===true&&n<=main.saga80.done+1)Object.assign(row,award);
   else pending[n]=award
  }
  if(Object.keys(pending).length)main.trophy86=pending;
  else delete main.trophy86;
  return main
 }
 const people86=['side604','mail67','promise73','dates84','kept87'];
 function changes86(left,right,roster){
  const ids=Object.keys(roster);
  const changed=(a,b)=>JSON.stringify(a??null)!==JSON.stringify(b??null);
  const count=s=>[0,1].filter(i=>s?.[i]).length;
  const tally=s=>[
   (s.saga80?.done??-1)+1,
   ids.reduce((sum,id)=>sum+count(s.side604?.[id]?.best),0),
   ids.reduce((sum,id)=>sum+count(s.promise73?.[id]),0),
   ids.filter(id=>uint(s.dates84?.[id],1)).length
  ];
  const a=tally(left),b=tally(right),notes=[];
  const name=id=>Object.hasOwn(roster,id)?roster[id]:'未選';
  for(const ch of [5,13,20]){
   const x=left.saga80?.choices?.[ch],y=right.saga80?.choices?.[ch];
   if(x!==y)notes.push('CH.'+String(ch).padStart(2,'0')+'　'+name(x)+' → '+name(y))
  }
  for(const [label,read] of [['支線',s=>s.side604],['約定',s=>s.promise73],['來信',s=>s.mail67?.rows]]){
   const moved=ids.filter(id=>changed(read(left)?.[id],read(right)?.[id]));
   if(moved.length)notes.push(label+'　'+moved.map(name).join('、'))
  }
  const answer=i=>uint(i,1)?'回應'+(i+1):'未收藏';
  for(const id of ids){
   const x=left.dates84?.[id],y=right.dates84?.[id];
   if(x!==y)notes.push(name(id)+'約會　'+answer(x)+' → '+answer(y))
  }
  return {before:a,after:b,notes,people:people86.some(k=>changed(left[k],right[k]))}
 }
 function exact(store,key,raw){
  if(raw===null)store.removeItem(key);
  else store.setItem(key,raw);
  if(store.getItem(key)!==raw)throw Error('write not confirmed')
 }
 function create({keys,base,defaults={},hooks={},validate,read=()=>localStorage,notify=()=>{}}){
  const pending=new Map();
  // Early local saves omit the fields the game supplies on startup. Fill
  // these for export and undo only. An imported file still has to pass A6.
  const upgrade=slot=>slot&&typeof slot==='object'&&!Array.isArray(slot)?
   {...JSON.parse(JSON.stringify(defaults)),...slot}:slot;
  function readSlots(includePending,strict=false){
   const slots=keys.map((key,index)=>{
    if(includePending&&pending.has(index))return unpack(pending.get(index).raw);
    try{return unpack(read().getItem(key))}catch(err){if(strict)throw err;return null}
   });
   slots[0]=slots[0]?upgrade(slots[0]):JSON.parse(JSON.stringify(base()));
   return {format,time:Date.now(),slots}
  }
  function previousSave(){
   try{
    const saved=validate(unpack(read().getItem(previous)));
    return Number.isFinite(saved.time)?saved:null
   }catch{return null}
  }
  function savePrevious(index,old,now){
   if(!old||index===1||old===now)return;
   try{
    const data=unpack(old);
    if(milestone(index,data)===milestone(index,unpack(now)))return;
    const snapshot=readSlots(false);
    snapshot.slots[index]=index===0?upgrade(data):data;
    const text=JSON.stringify(validate(snapshot));
    if(text.length<=3000000)read().setItem(previous,text)
   }catch{/* An optional snapshot must never invalidate a confirmed save. */}
  }
  function write(index,raw,expected,accept){
   const key=keys[index],prev=pending.get(index);
   if(prev)expected=prev.expected;
   let conflict=false;
   try{
    const store=read(),current=store.getItem(key);
    if(current!==raw){
     if(current!==expected){conflict=true;throw Error('stale')}
     exact(store,key,raw);
     savePrevious(index,current,raw)
    }
   }catch{
    pending.set(index,{raw,expected,accept,conflict});
    notify(pending);
    return false
   }
   pending.delete(index);
   accept(raw);
   if(prev)notify(pending);
   return true
  }
  function retry(){
   for(const [index,p] of [...pending])write(index,p.raw,p.expected,p.accept);
   return !pending.size
  }
  function onExternal(key){
   const i=keys.indexOf(key);
   if(key!==null&&!pending.has(i)||!pending.size)return false;
   for(const [idx,p] of pending){
    if(key===null||idx===i)p.conflict=true
   }
   notify(pending);
   return true
  }
  // Keep the current garage, wallet and settings. Personal stories, promises,
  // mail and dates must all come from the same snapshot for a given scope.
  function storyPreview(pack,keepPeople=false){
   const source=validate(JSON.parse(JSON.stringify(pack)));
   const current=readSlots(false,true);
   const local=validate(JSON.parse(JSON.stringify(current))).slots[0];
   const main=current.slots[0],target=source.slots[0];
   const best=chapterBests(main.clears,main.pbStory64,target.clears,target.pbStory64);
   for(const key of ['saga80','ch','end','clears','choices','mark30','team30',...people86]){
    const from=keepPeople&&people86.includes(key)?local:target;
    if(Object.hasOwn(from,key))main[key]=from[key];
    else delete main[key]
   }
   if(main.saga80)merge86(main,local,target);
   if(Object.keys(best).length){
    main.pbStory64=best;
    for(const [i,record] of Object.entries(best)){
     const clear=main.clears?.[i];
     if(clear&&typeof clear==='object')Object.assign(clear,record)
    }
   }
   current.time=source.time;
   current.slots[2]=source.slots[2];
   current.slots[3]=source.slots[3];
   // Validate a copy: normalizing an unrelated garage must not write it back.
   validate(JSON.parse(JSON.stringify(current)));
   return current
  }
  function decode71(text){
   if(typeof text!=='string'||text.length>limit71)throw Error('invalid file');
   const file=JSON.parse(text);
   if(file?.format===format){
    if(text.length>3000000||'records' in file||'check' in file)throw Error('invalid legacy file');
    return validate(file)
   }
   if(file?.format!==portable||!only(file,['format','time','slots','records','check'])||
      !uint(file.time,8640000000000000)||file.check!==checksum71(file))throw Error('invalid file');
   const core=validate({format,time:file.time,slots:file.slots});
   return checked71(core,file.records,hooks)
  }
  const snapshot71=()=>collect71(read());
  function backup(){
   const pack=validate(readSlots(true,true));
   return checked71(pack,snapshot71(),hooks)
  }
  // Commit the undo record first, then release superseded keys before
  // allocating new ones. Roll back only values still owned by this write.
  function restore(snapshot,values,undoKey,storyOnly=false,records,snap71,keepPeople=false){
   if(pending.size)throw Error('pending');
   const store=read(),undo=store.getItem(undoKey);
   const full=records!==undefined;
   const beforePack=readSlots(false,true);
   if(storyOnly){
    if(full)throw Error('wrong scope');
    beforePack.storyOnly64=true;
    values=storyPreview({format,slots:values},keepPeople).slots
   }
   const changes=[];
   keys.forEach((key,i)=>{
    if(storyOnly&&i===1)return;
    const next=values[i]===null?null:JSON.stringify(values[i]);
    if(next!==snapshot[i])changes.push([key,snapshot[i],next])
   });
   const stale=()=>keys.some((key,i)=>store.getItem(key)!==snapshot[i])||
    full&&JSON.stringify(collect71(store))!==JSON.stringify(snap71);
   if(stale())throw Error('stale');
   let before;
   if(full){
    checked71({slots:values,time:0},records,hooks);
    before=JSON.stringify(checked71(validate(beforePack),snap71,hooks));
    const old=new Map(snap71),next=new Map(records);
    for(const key of new Set([...old.keys(),...next.keys()])){
     const from=old.get(key)??null,to=next.get(key)??null;
     if(from!==to)changes.push([key,from,to])
    }
    const delta=([,from,to])=>(to?.length||0)-(from?.length||0);
    changes.sort((a,b)=>delta(a)-delta(b))
   }else before=JSON.stringify(beforePack);
   if(stale()||store.getItem(undoKey)!==undo)throw Error('stale');
   const changed=[];
   exact(store,undoKey,before);
   try{
    for(const [key,old,next] of changes){
     if(store.getItem(key)!==old)throw Error('stale');
     changed.push([key,old,next]);exact(store,key,next)
    }
    // A second tab can also change an earlier key while the batch runs.
    if(changed.some(([key,,next])=>store.getItem(key)!==next))throw Error('stale')
   }catch(err){
    let rolled=true;
    for(const [key,old,next] of changed.reverse())try{
     if(store.getItem(key)===next)exact(store,key,old);
     if(store.getItem(key)!==old)rolled=false
    }catch{rolled=false}
    if(rolled)try{if(store.getItem(undoKey)===before)exact(store,undoKey,undo)}catch{}
    throw err
   }
  }
  return {write,previousSave,storyPreview,onExternal,retry,restore,has:i=>i===undefined?pending.size>0:pending.has(i),
   snapshot:()=>readSlots(true),backup,snapshot71,decode71,core71:(rescue=false)=>validate(readSlots(true,!rescue))}
 }
 function download(pack){
  const a=document.createElement('a');
  const url=URL.createObjectURL(new Blob([JSON.stringify(pack)],{type:'application/json'}));
  a.href=url;a.download='NightPass-'+new Date().toISOString().slice(0,10)+'-'+Date.now().toString().slice(-5)+'.json';
  a.click();setTimeout(()=>URL.revokeObjectURL(url),20000)
 }
 function connect(options){
  let box,info,timer,stale=false;
  function warn(e){e.preventDefault();e.returnValue=''}
  const controller=create({...options,notify(pending){
   if(!pending.size){
    window.removeEventListener('beforeunload',warn);
    box?.remove();box=null;
    const ok=document.createElement('div');
    ok.id='confirmed47';ok.role='status';ok.textContent='已儲存最新進度';
    document.body.append(ok);setTimeout(()=>ok.remove(),2100);return
   }
   const fresh=!box;
   if(fresh){
    document.getElementById('confirmed47')?.remove();
    box=document.createElement('aside');box.id='rescue47';box.setAttribute('aria-label','存檔救援');
    box.innerHTML='<button data-save47="fold" aria-expanded="true"><i>!</i><span role="alert"></span></button>'+
     '<button data-save47="retry">重試</button><button data-save47="export">匯出進度</button>';
    info=box.querySelector('span');document.body.append(box);
    window.addEventListener('beforeunload',warn);
    box.onkeydown=e=>{if(['Enter','Space'].includes(e.code))e.stopPropagation()};
    box.onclick=e=>{
     e.stopPropagation();
     const action=e.target.closest('button')?.dataset.save47;
     if(action==='retry'){
      if(!controller.retry())message(stale?'另一分頁有新進度':'仍未儲存，請先匯出');
     }else if(action==='export'){
      try{download(controller.backup());message('已要求下載，請核對檔案')}
      catch{
       try{download(controller.core71(true));message('只匯出主檔，請保留本頁')}
       catch{message('匯出失敗，請保留本頁')}
      }
     }else if(action==='fold'){
      const folded=box.classList.toggle('compact');
      box.firstElementChild.setAttribute('aria-expanded',String(!folded));
      label()
     }
    }
   }
   const changed=stale;
   stale=Array.from(pending.values()).some(row=>row.conflict);
   if(fresh||changed!==stale)label()
  }});
  function label(){
   clearTimeout(timer);
   if(!box)return;
   info.textContent=box.classList.contains('compact')?'未儲存':stale?'另一分頁有新進度，請匯出':'進度未儲存，請勿關閉'
  }
  function message(text){
   clearTimeout(timer);info.textContent=text;timer=setTimeout(label,2500)
  }
  return controller
 }
 return {create,connect,download,chapterBests,merge86,changes86,register71,summary71,limit71};
})();
