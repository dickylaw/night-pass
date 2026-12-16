// The home card only reads checkpoints already validated by the story engines.
// No additional storage key, no claim on a save before a player actually taps.
const NightStart47=(()=>{
 // Keep the address (including private invite hash) if boot.js itself failed.
 const retry=typeof document!=='undefined'&&document.getElementById?.('bootRetry47');
 if(retry&&!retry.dataset.bound){
  const card=retry.closest('#boot47');
  card.dataset.error='';
  card.querySelector('[role=status]').textContent='未能載入完整遊戲。';
  retry.addEventListener('click',e=>{e.preventDefault();location.reload()})
 }
 const two=n=>String(n).padStart(2,'0');
 const card=(season,number,label,detail)=>({season,number,label,detail});
 function next({intro,mark,count,titles,stops,second,third}){
  if(!second){
   if(intro.required){
    const resumable=intro.mode==='resume';
    return card(1,'00',resumable?'繼續序章':'開始故事',
     resumable?'兩格空白　'+intro.counter:'序章　兩格空白')
   }
   const idx=mark?.index??Math.min(count,titles.length-1);
   const chapter=two(idx+1);
   if(mark?.part==='return43')return card(1,chapter,'繼續回程','大帽山　'+stops[mark.frame][1]);
   const end=count===titles.length;
   const action=mark?.part==='grid'?'前往起點':end?'繼續結局':
    mark?.part==='post'?'繼續賽後':'繼續故事';
   return card(1,chapter,action,'第一季　'+titles[idx])
  }
  // Previous versions store seasons separately without timestamps. Continue
  // an active run ahead of untouched or completed seasons. Prefer the later
  // unlocked story when both runs are in progress.
  const active=s=>s&&s.phase!=='credit';
  const started=s=>s.mark30||s.phase!=='before'||s.path.length>1;
  const s=active(third)&&(started(third)||!active(second))?third:active(second)?second:null;
  if(!s)return card(0,'03','重溫故事','三季完成　選擇章節');
  const season=s===second?2:3,stage=season===2?'第二季':'第三季';
  const label=({race:'前往起點',choose:'繼續選擇',after:'繼續賽後',epilogue:'繼續結局'})[s.phase]
    ||(started(s)?'繼續故事':'開始故事');
  return card(season,two(s.path.length),label,stage+'　'+
   (s.phase==='epilogue'?'結局':!started(s)?(season===2?'第二條匙':'少咗邊個'):'第 '+s.path.length+' 場'))
 }
 function button({season,number,label,detail}){
  const key=season===1?'CH':season?'RD':'S';
  const tag=season===1?'第 '+number+' 章':season?'第 '+number+' 場':'';
  return '<button data-a="continueStory" class="next47" aria-label="'+label+' '+detail+' '+tag+'">'+
   '<span class="ticket47 en"><small>'+key+'</small>'+number+'</span>'+
   '<span class="title47"><b>'+label+'</b><small>'+detail+'</small></span>'+
   '<span class="go47" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></span></button>'
 }
 return {next,button}
})();
