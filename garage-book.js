// Two ledgers share the same format. The owner is either the free garage
// (slot 0) or a contracted team (slot 1). No extra storage key or network.
const NightGarage603=(()=>{
 const modes=['clock','duel','league','story','drama','career','cup','grudge','tour43','crown72'];
 const max=1e9;
 const valid=(v,cap=max)=>Number.isInteger(v)&&v>=0&&v<=cap;
 const num=(n,cap)=>valid(n,cap)?n:0;
 const count=mask=>mask.toString(2).split('1').length-1;
 const carOK=id=>valid(id,29);
 const assignments=[
  {name:'第一張工單',task:'完成一場全程賽事',colour:'爐火紅',paint:0xb8261b,wrap:1,rims:1},
  {name:'無花無損',task:'兩次零碰撞完賽',colour:'川龍青',paint:0x097773,wrap:3,rims:2},
  {name:'山雨留痕',task:'三條山路，雨戰零碰撞一次',colour:'山霧金',paint:0xe3ac51,wrap:2,rims:3}
 ];
 function level(r){
  if(!r?.runs)return 0;
  if(r.clean<2)return 1;
  return r.runs>=3&&count(r.roads)>=3&&r.wetClean?3:2
 }
 function event(e){
  if(!e||!valid(e.slot,1))return null;
  const t={slot:e.slot};
  if(e.kind==='sign'||e.kind==='buy')return {...t,kind:e.kind,cost:num(e.cost),crew:num(e.crew,2)};
  if(e.kind==='fit'){
   if(!valid(e.mask,4095)||!e.mask)return null;
   const fit={...t,kind:'fit',mask:e.mask,cost:num(e.cost)};
   // Numeric part codes only. No player text or historic registration numbers.
   if(Array.isArray(e.parts)&&e.parts.length===12)
    fit.parts=[2,2,2,2,999999,999,16777216,21,5,354,3499,1].map((cap,i)=>{
     const value=e.parts[i];
     // Optional R74 chassis extension. Five trims precede the original
     // geometry digits. Keep rejecting arbitrary oversized part codes.
     if(i===4&&Number.isInteger(value)&&/^1[0-4]{10}[0-2]$/.test(String(value)))return value;
     return num(value,cap)
    });
   return fit
  }
  if(!modes.includes(e.kind)||!valid(e.route,12)||!valid(e.ms,86400000)||!e.ms||!valid(e.m,20000)||!e.m)return null;
  return {...t,kind:e.kind,route:e.route,reverse:!!e.reverse,weather:num(e.weather,2),ms:e.ms,m:e.m,
   win:!!e.win,clean:!!e.clean,hits:num(e.hits,99999),paid:num(e.paid),met:!!e.met,crew:num(e.crew,2),rival:valid(e.rival,9)?e.rival:null,
   round:num(e.round,14),medal:num(e.medal,3)}
 }
 function row(r){
  const runs=num(r?.runs),clean=Math.min(runs,num(r?.clean)),wins=Math.min(runs,num(r?.wins));
  const out={runs,wins,clean,wetClean:Math.min(clean,num(r?.wetClean)),metres:num(r?.metres),
   roads:(num(r?.roads,8191)&~32)|(num(r?.roads,8191)&32?1:0),earned:num(r?.earned),spent:num(r?.spent),mods:num(r?.mods),
   log:Array.isArray(r?.log)?r.log.slice(0,12).map(event).filter(Boolean):[]};
  for(const field of ['first','victory','origin']){
   const e=event(r?.[field]);
   if(e&&(field==='origin'?['buy','sign'].includes(e.kind):modes.includes(e.kind)))out[field]=e
  }
  return out
 }
 function normalise(data,owned){
  const cars={};
  if(data?.v===1)for(let id=0;id<30;id++){
   const raw=data.cars?.[id];
   if(raw&&typeof raw==='object'&&(!owned||owned.includes(id)))cars[id]=row(raw)
  }
  return {v:1,cars}
 }
 function append(owner,id,raw){
  const e=event(raw);
  if(!e||!carOK(id)||owner.cars&&(!owner.cars.includes(id)||!valid(owner.crew,2)))return;
  const book=owner.history603??={v:1,cars:{}};
  const r=book.cars[id]??=row(),before=level(r);
  if(e.kind==='sign'||e.kind==='buy'){
   if(r.origin)return;
   r.origin=e;r.spent+=e.cost
  }else if(e.kind==='fit'){
   r.mods++;r.spent+=e.cost
  }else{
   r.runs++;r.metres+=e.m;r.earned+=e.paid;
   // The short and full Tai Mo Shan layouts are the same mountain.
   r.roads|=1<<(e.route===5?0:e.route);
   if(e.clean){r.clean++;if(e.weather)r.wetClean++}
   if(e.win){r.wins++;r.victory??=e}
   r.first??=e;
   e.medal=level(r)>before?level(r):0
  }
  r.log.unshift(e);r.log.length=Math.min(12,r.log.length);
  return e
 }
 // Compare canonical values, not object identity or the order of JSON fields.
 const partNames=['引擎','輪胎','齒比','煞車','底盤','動力房','車漆','拉花','輪圈','尾翼及包圍','內裝','車牌'];
 function diff(previous,next){
  const fields=p=>{
   const t=p.tune,l=p.look;
   return [t.engine,t.tyres,t.gears,t.brakes,[t.geo15,t.fine74],t.p25,l.paint,l.wrap,l.rims,[l.wing,l.kit,l.stripe74||0],[l.trim,l.cab23],l.plate.trim()]
  };
  const a=fields(previous);
  return fields(next).reduce((mask,x,i)=>mask|(JSON.stringify(x)!==JSON.stringify(a[i])?1<<i:0),0)
 }
 // Use a rolling subtotal to allocate the existing rounded invoice exactly.
 // Selecting an unchanged preset, cancelling and previewing never issue a job.
 function changes(old,next,ids,canonical,price,discount){
  const changes=[];let total=0;
  for(const id of new Set(ids))for(let slot=0;slot<2;slot++){
   const a=canonical(old.bank[id][slot]),b=canonical(next.bank[id][slot]);
   const mask=diff(a,b);
   if(!mask)continue;
   const subtotal=total+price(a,b);
   changes.push([id,{kind:'fit',slot,mask,cost:discount(subtotal)-discount(total)}]);
   total=subtotal
  }
  return changes
 }
 function ticket(mode,opt,slot,own){
  if(!own||!modes.includes(mode)||!carOK(opt.car)||!valid(slot,1))return;
  const kind=mode==='career'?opt.kind26||mode:mode;
  if(mode==='career'&&!['career','cup','grudge','tour43','crown72'].includes(kind))return;
  return {id:opt.car,slot,kind}
 }
 function finish(race,opt,length,rival){
  const t=race?.carLog603,c=race?.npClubReceipt;
  if(!t||!carOK(t.id)||!modes.includes(t.kind)||!race.done||race.logged603||race.trial58||race.ns22||race.call602||race.passDrill)return;
  if(['career','cup','grudge','tour43','crown72'].includes(t.kind)&&!c)return;
  const e=event({...t,route:opt.route,reverse:opt.reverse,weather:opt.dynamic58?2:+!!opt.rain,
   ms:Math.floor(race.time*1000),hits:race.p.hit,m:Math.round(length),clean:race.p.hit===0,
   win:!!race.bot&&!!race.won,paid:c?.pay,met:c?.ok,crew:t.crew,rival,
   round:c?(opt.ix26??opt.career)+1:0});
  if(!e)return;
  race.logged603=true;
  return [t.id,e]
 }
 return {assignments,partNames,count,level,row,normalise,append,changes,ticket,finish}
})();
