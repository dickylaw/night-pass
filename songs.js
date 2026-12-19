// R75 · Append one catalog entry and assets/music/<id>.mp3 to add a song.
// id is also the permanent key in player saves. cue and wave are optional.
const NightSongs75=(()=>{
 const tracks=[
  {"id":"full-speed","title":"Full Speed","tag":"極速對決","bpm":161,"seconds":181.92,"gain":0.9694,"cue":47.65,"color":"#ff8863","wave":[45,52,40,49,49,50,57,58,59,59,60,59,56,59,54,53,51,52,53,56,55,56,60,61,50,57,56,58,58,56,56,57,65,62,67,62,62,67,64,64,62,56,59,59,57,55,62,54,48,56,71,55,51,46,60,54,56,71,69,73,72,71,73,80,77,79,76,80,80,84,88,70,50,55,39,63,61,74,80,94,94,92,91,91,88,92,91,93,96,94,97,82,91,6]},
  {"id":"run-it-to-the-edge","title":"Run It To The Edge","tag":"雨夜追擊","bpm":160,"seconds":221.96,"gain":0.955,"cue":48.55,"color":"#ff9eca","wave":[8,10,17,28,20,32,33,30,31,32,34,34,29,27,31,30,28,32,32,39,34,37,38,38,32,35,37,34,42,41,41,58,51,44,52,49,53,47,48,47,43,43,44,46,44,40,44,44,56,67,50,38,50,60,61,58,58,65,63,61,55,50,45,44,45,42,50,44,72,62,64,69,71,48,40,60,65,65,65,64,72,69,59,77,89,89,90,77,77,98,94,89,94,6]},
  {"id":"ride-the-silver-line","title":"Ride the Silver Line","tag":"破曉同行","bpm":155,"seconds":210.0,"gain":0.9311,"cue":49.4,"color":"#67e9da","wave":[6,15,32,26,33,34,37,43,36,37,32,39,36,31,33,38,39,32,41,37,44,41,36,46,45,48,46,48,47,41,49,49,54,50,46,47,48,46,50,49,42,47,44,47,49,45,53,50,55,52,38,34,32,47,38,54,52,50,60,57,71,63,59,63,63,71,71,68,74,74,78,74,61,37,37,39,64,67,53,77,77,84,90,91,98,94,93,61,88,94,93,86,84,10]}
 ];
 const F="full-speed",E="run-it-to-the-edge",S="ride-the-silver-line";
 // Stable chapter IDs include both sides of the route choices in seasons 2 and 3.
 const story={
  S01:F,S02:E,S03:S,S04:E,S05:F,S06:S,S07:F,return43:S,
  W01:F,W02:E,W03:E,W04:S,W05:E,W06:E,W07:F,
  P01:F,P02:E,P03:S,P04:F,P05:E,P06:E,P07:S
 };
 const byId=new Map(tracks.map(song=>[song.id,song]));
 const get=id=>byId.get(id);
 const preference=id=>id==="off"||id==="mix"||byId.has(id)?id:"mix";
 function chapter(mode,y,options){
  if(mode==="story")return options?.home43?"return43":"S"+String(y+1).padStart(2,"0");
  if(mode==="drama")return options?.drama||"W01";
  return ""
 }
 function pick(code,id,last,rand=Math.random,available=tracks){
  if(code)return get(story[code])||tracks[0];
  if(preference(id)==="off")return null;
  if(get(id))return get(id);
  const pool=available.filter(t=>t.id!==last);
  return pool[Math.floor(rand()*pool.length)]||available[0]||null
 }
 // Matching bars measured on the shipped 48 kHz masters. Seconds are local
 // to each recording. New songs without markers use a short end dissolve.
 const edits={
  [F]:{launch:14.245,out:154.100,into:61.892,fade:1.485,finish:138.60,anchor:139.326,beat:.37120,start:.29,choruses:[[47,73],[94,117]]},
  [E]:{launch:16.015,out:188.020,into:65.016,fade:1.500,finish:171.25,anchor:171.625,beat:.37457,start:.29,choruses:[[48,74],[109,138]]},
  [S]:{launch:12.885,out:180.630,into:67.816,fade:1.542,finish:161.84,anchor:162.598,beat:.38539,start:.18,choruses:[[49,75],[109,136]]}
 };
 return {tracks,story,get,chapter,pick,preference,edits}
})();
