// Keep a failed write in memory. The active slots remain the source of truth
// for other tabs. An export is allowed to include this tab's pending changes.
const NightSave47 = (() => {
 const previous='np.story.previous47';
 const format='night-pass/save/1';
 const unpack=raw=>raw===null?null:JSON.parse(raw);
 function milestone(slot,data){
  if(!data)return '';
  const m=data.mark30;
  // A backup should take the player to a different choice or scene, not
  // just to the previous frame of the same conversation.
  return JSON.stringify(slot===0?
   [data.ch,data.end,data.choices,data.clears,m?.index,m?.part,Object.entries(data.side604||{}).map(([id,d])=>[id,d?.phase,d?.pick,d?.best,d?.after614?.saved]),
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
 function exact(store,key,raw){
  if(raw===null)store.removeItem(key);
  else store.setItem(key,raw);
  if(store.getItem(key)!==raw)throw Error('write not confirmed')
 }
 function create({keys,base,defaults={},validate,read=()=>localStorage,notify=()=>{}}){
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
  // Project the first season's narrative keys onto the current local driver.
  // Later seasons are complete, story-only slots. Take both from the same
  // snapshot, including null, so a rewind never combines unrelated paths.
  function storyPreview(pack){
   const source=validate(JSON.parse(JSON.stringify(pack)));
   const current=readSlots(false,true);
   validate(JSON.parse(JSON.stringify(current)));
   const main=current.slots[0],target=source.slots[0];
   const best=chapterBests(main.clears,main.pbStory64,target.clears,target.pbStory64);
   for(const key of ['ch','end','clears','choices','mark30','team30','side604','mail67']){
    if(Object.hasOwn(target,key))main[key]=target[key];
    else delete main[key]
   }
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
  // Keep an undo record *before* changing any slot. If a later write fails,
  // only roll back keys actually changed here, never clear all save slots.
  function restore(snapshot,values,undoKey,storyOnly=false){
   if(pending.size)throw Error('pending');
   const store=read(),undo=store.getItem(undoKey);
   const beforePack=readSlots(false,storyOnly);
   if(storyOnly){
    // Undo keeps the same scope, even if a player races or buys a car
    // after rewinding. Never write the career key or clear its backup.
    beforePack.storyOnly64=true;
    values=storyPreview({format,slots:values}).slots
   }
   const before=JSON.stringify(beforePack);
   const changed=[];
   if(keys.some((key,i)=>store.getItem(key)!==snapshot[i]))throw Error('stale');
   exact(store,undoKey,before);
   try{
    keys.forEach((key,i)=>{
     if(storyOnly&&i===1)return;
     const next=values[i]===null?null:JSON.stringify(values[i]);
     if(next===snapshot[i])return;
     if(store.getItem(key)!==snapshot[i])throw Error('stale');
     changed.push([key,i,next]);exact(store,key,next)
    })
   }catch(err){
    let rolled=true;
    for(const [key,i,next] of changed.reverse())try{
     if(store.getItem(key)===next)exact(store,key,snapshot[i]);
     if(store.getItem(key)!==snapshot[i])rolled=false
    }catch{rolled=false}
    if(rolled)try{exact(store,undoKey,undo)}catch{}
    throw err
   }
  }
  return {write,previousSave,storyPreview,onExternal,retry,restore,has:i=>i===undefined?pending.size>0:pending.has(i),
   snapshot:()=>readSlots(true),backup:()=>validate(readSlots(true))}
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
      catch{message('匯出失敗，請保留本頁')}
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
 return {create,connect,download,chapterBests};
})();
