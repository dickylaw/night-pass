// Separate reel: never insert or renumber frames in the R30 chapter saves.
const NightPrologue = (() => {
 const X='阿翔', T='阿婷', D='德叔', V='阿翔・旁白';
 const line=(cue,who,words,extra={})=>({image:12,cue,who,words,...extra});
 const cut=(cue,sec,fx,extra={})=>line(cue,'','',{sec,fx,...extra});
 const promise=(a,b)=>({k:'promise34',a,b});
 const pre=[
  line('!g0',V,'細個填手冊，屋企電話嗰欄，我填咗德記個號碼。',
       {fx:'garage',caption:['三年前','香港・荃灣'],style:'street'}),
  line('!p6',V,'間車房係我老竇同德叔夾份開嘅。放咗學，打去嗰度實搵到我。',{style:'bench'}),
  line('!g1',V,'至於阿婷，佢第一次嚟德記，係陪佢阿媽嚟換呔。',{style:'print',fx:'camera'}),
  line('s0:T6D0~T1',D,'阿婷，你記唔記得？第二朝我一開舖，就見你揹住個書包企喺門口。'),
  line('T10D1',T,'你話學識換呔，就帶我跟隊上山㗎嘛。',{close:true}),
  line('T8D1~T0',D,'係呀，帶咗你幾年，連我個車手位都畀你坐埋！'),
  line('!f0',D,'阿翔，接住條匙。阿婷喺山腳等緊你試車呀。',{fx:'keys',style:'keys',warm56:true}),
  line('!s4',V,'一到山路賽嗰晚，成條街啲車房都提早落閘。',{fx:'shutter',style:'lane'}),
  line('!g2',V,'車會封咗段山路做賽道。平時嚟借工具嗰班人，今晚個個都想贏你。',
       {caption:['飛鵝山','車會夜賽・驗車區'],style:'grid',fx:'crowd'}),
  line('!f5','嘉雯','德記車房，二十四號阿翔、二十五號阿婷。兩架車都驗好喇。',{fx:'radio',style:'control'}),
  line('p4:X0T9~X2',T,'上年東峰快我哋幾多話？'),
  line('X9T6',X,'半秒。德叔喺張成績表度圈到張紙都穿埋。',{close:true}),
  line('X5T11~X1',T,'雙人組計兩架車加埋。你快四分一秒，我快四分一秒……'),
  line('X3T6~T1',X,'咁咪啱啱打和囉，醒目。'),
  line('X1T8',T,'所以我諗住快夠一秒呀。喂，跑完去邊慶祝？',{close:true}),
  cut('X5T6',0,'',{prompt:'你同阿婷約好，過咗終點就……',id:'promise34',
      options:['返舖頭影張全家福。','去川龍飲頭啖茶。']}),
  line('X0T1~X5',T,promise('好呀。記住帶腳架，唔好又得德叔冇份。','咁你去霸窗邊張大枱，我去搶第一籠蝦餃。')),
  cut('!p3',1.65,'phone',{style:'ring'}),
  line('p4:X7T2~T4',T,'阿翔？……邊個打嚟㗎？'),
  cut('!f14',1.65,'impact',{style:'silence'}),
  cut('!p5',2.5,'',{style:'envelope',action:'flip',label:'揭開賽果',at:[50,75]}),
  line('!p5',V,'嗰晚，德記兩架車都冇起步。',{style:'result',fx:'click'}),
  line('!f31',V,'嗰晚之後，足足三年，我都冇再聽過阿婷把聲。',{style:'closed',fx:'end'})
 ];
 const reel={title:'兩格空白',pre,post:[],raceShots:[]};
 // Only materialise a callback for a real choice. Skips and old saves have
 // no promise; a read-only viewing must not rewrite the shared chapter.
 function chapter(ch,chapterIndex,choices){
  const pick=choices?.promise34;
  if((pick!==0&&pick!==1)||(chapterIndex!==0&&chapterIndex!==6))return ch;
  const post=ch.post.slice();
  const put=(i,words)=>{post[i]={...post[i],words}};
  if(chapterIndex===0){
   put(5,pick===0?'我執舖嗰陣，搵返個腳架。仲記唔記得㗎？':'頭先經過川龍嗰陣，我諗緊……聽朝食幾多籠先夠呀？');
   put(6,pick===0?'梗係記得。記住較自拍，唔好到時又少咗你。':'一人一籠。嗱，餐茶你請呀，唔好走數。');
   put(7,'聽朝飛鵝山，我都報咗名。今晚仲有節練習，陪我跑吓？');
  }else{
   put(4,pick===0?'個腳架邊個擺喺門口㗎？差啲踢親。':'咦？仲有蝦餃嘅？邊個一早去咗川龍？');
   put(5,pick===0?'我呀。德叔，過嚟。今次你都要入鏡。':'阿婷託人喺川龍留起第一籠。啱啱送到，仲熱㗎。');
   put(6,pick===0?'等陣，等我抹乾淨對手先。你阿爸張相都拎埋過嚟吖。':'你哋兩個，細個嗰陣次次都話預埋我，次次都得返個籠。');
  }
  return {...ch,post};
 }
 function dressing(d){
  if(d.caption)return '<div class="place34"><small>'+d.caption[0]+'</small><b>'+d.caption[1]+'</b></div>';
  if(d.style==='envelope')return '<div class="packet34"><span>飛鵝山</span><b>雙人組成績表</b><small>德記車房　／　車隊存根</small></div>';
  if(d.style==='result')return '<div class="sheet34"><div><b>飛鵝山山路賽</b><small>雙人組　／　正式賽果</small></div>'+
    '<table><thead><tr><th>車隊</th><th>車號</th><th>車手</th><th>完成時間</th></tr></thead>'+
    '<tbody><tr><td>東峰</td><td>23</td><td>阿健</td><td>03:13.705</td></tr>'+
    '<tr><td>德記</td><td>24</td><td>阿翔</td><td aria-label="空白"></td></tr>'+
    '<tr><td>德記</td><td>25</td><td>阿婷</td><td aria-label="空白"></td></tr>'+
    '<tr><td>晨光</td><td>26</td><td>卓仔</td><td>03:14.926</td></tr></tbody></table></div>';
  return '';
 }
 // Read the existing validated checkpoint, so an R30–34 save never has to
 // repeat the introduction. Season 1's seven race indices stay zero-based.
 function entry(cleared,mark){
  if(cleared>0 || mark && mark.part!=='prologue')
   return {required:false,mode:'bonus',label:'重溫序章'};
  if(mark)return {required:true,mode:'resume',label:'繼續序章',
   counter:(mark.frame+1)+' / '+pre.length};
  return {required:true,mode:'start',label:'開始序章'};
 }
 function strip(state,selected,last,chapters,clears,lock){
  const slot=(id,title,number,locked,done)=>{
   const on=selected===number;
   const label=number===0?'00 序章　'+title:'0'+number+'　'+title;
   return '<button type="button" data-a="'+id+'" class="'+(on?'on ':'')+(done?'done':'')+'"'+
    (on?' aria-current="step"':'')+(locked?' disabled aria-disabled="true"':'')+
    ' aria-label="'+label+(locked?'　尚未解鎖':done?'　已完成':'')+'">'+
    '0'+number+(locked?lock:'')+'</button>';
  };
  return '<div class="chIdx chapters35" role="group" aria-label="第一季章節">'+
   slot('introCard',reel.title,0,false,!state.required)+
   chapters.map((ch,j)=>slot('ch'+j,ch.title,j+1,state.required||j>last,!!clears[j])).join('')+'</div>';
 }
 return {reel,chapter,dressing,entry,strip};
})();
