// Construct actual 600 m results for the production goal validators. These are
// deliberately independent of the player's rank, outfit and album projection.
module.exports=function complete81(promises,sides){
 const promise73={},side604={};
 for(const id of promises.ids)promise73[id]=[0,1].map(i=>{
  const [,,kind,target]=promises.slot(id,i);
  const ms=kind==='beat'||kind==='clock'?target*1000:31000;
  return {won:true,hits:0,ms,tail:ms,even:ms,cm:0}
 });
 for(const {id} of sides.arcs)side604[id]={best:[0,1].map(()=>({won:true,hits:0,ms:5800,cm:550}))};
 return {promise73,side604}
};

// Reach III through a real alternative to the letters: clean chapter finishes.
module.exports.clean87=(done=21)=>Object.fromEntries(Array.from({length:done+1},(_,n)=>n)
 .filter(n=>n!==20).map(n=>[n,{won:true,time:84,lead:0,clean83:true}]));
