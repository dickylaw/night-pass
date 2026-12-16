// Chapter 01 · a non-competitive continuation on the full Tai Mo Shan road.
// Distances are in downhill metres, shared with the tour and the actual race.
const NightHomecoming=(()=>{
 const stops=[
  [1976,'荃錦坳'],[3020,'新開田村'],[3490,'川龍'],[4180,'荃錦公路'],
  [5050,'大橋村'],[5800,'光板田'],[6700,'上光板田村'],[7520,'荃灣山腳']
 ];
 const valid=(m,n)=>n===1&&m?.index===0&&m.part==='return43'&&
  Number.isInteger(m.frame)&&m.frame>=0&&m.frame<stops.length;
 const sector=s=>{
  for(let i=stops.length-1;i>0;--i)if(s>=stops[i][0])return i;
  return 0
 };
 // Each checkpoint opens with a fresh exchange. Reply positions are the
 // latest natural cue at normal pace, with a time limit for slow drivers.
 function radio(pick){
  const photo=pick===0,tea=pick===1;
  return [
   [1980,'嘉雯','二十四號，計時完畢。慢慢落山。'],
   [2260,'阿婷','喂喂？二十四號，收唔收到？'],
   [2380,'阿翔','……二十五號？你仲留住部對講機？',true],
   [2490,'阿婷','係呀。啱啱換咗電，你就過線喇。',true],
   [3100,'阿婷','估吓我今日落機，第一件事做咗乜？'],
   [3210,'阿翔','搵德叔？',true],
   [3340,'阿婷','喺電話簿搵你個名囉。',true],
   [3510,'阿婷',photo?'記唔記得德記幅相牆？':tea?'就到川龍喇。記唔記得要霸邊張枱？':'見唔見到茶樓塊招牌？'],
   [3600,'阿翔',photo?'德叔幫我哋影相，影到成幅牆都係。':tea?'窗邊張大枱。你話你去搶蝦餃。':'見到呀，熄晒燈喇。',true],
   [3720,'阿婷',photo?'我今日逐張睇過。張張都冇佢。':tea?'第一籠呀。你嗰陣話要留兩隻畀德叔。':'以前練到天光，佢哋啱啱開門。',true],
   [4250,'阿婷','德記真係冇得留喇？'],
   [4380,'阿翔','份新租約，貴成倍。',true],
   [4500,'阿翔','今日有人嚟搬走部升降台。',true],
   [4620,'阿翔','……間舖原來咁大㗎。',true],
   [5140,'阿婷','咁門口嗰盞燈呢？'],
   [5260,'阿翔','德叔話拆唔到，粒螺絲滑咗牙。',true],
   [5360,'阿婷','佢呀？佢唔捨得拆咋。',true],
   [5900,'阿翔','阿婷，其實嗰晚……'],
   [6040,'阿婷','等陣。呢句你留返見到面先講。',true],
   [6160,'阿翔','……好。',true],
   [6820,'阿婷','你落到邊呀？'],
   [6910,'阿翔','光板田。見到荃灣啲樓喇。',true],
   [7050,'阿婷','我喺停車場入口，盞黃燈下面。',true],
   [7750,'阿婷','見到架車喇。你慢慢嚟。']
  ]
 }
 function receiver(lines,metres){
  let next=lines.findIndex(c=>c[0]>=metres);
  if(next<0)next=lines.length;
  let current=null,until=0;
  return {
   get heard(){return next},
   read(s,seconds){
    const msg=lines[next];
    // Run on the race clock, so neither a pause nor a hidden tab consumes
    // reading time. A quick car cannot erase an unfinished sentence.
    if(msg&&seconds>=.45&&seconds>=until+.18&&
      (s>=msg[0]||msg[3]&&seconds>=until+.60)){
     current=msg;next++;
     until=seconds+Math.min(5.4,Math.max(2.65,1.25+msg[2].length*.155))
    }
    return seconds<until?current:null
   }
  }
 }
 function chapter(ch,index,team,choices={},trust46=0){
  if(index===0){
   const post=ch.post.slice();
   post[0]={...post[0],shot43:'meeting43',sec:2.65,stamp:'荃灣山腳　／　停車場'};
   post[1]={...post[1],words:'喂。電話入面仲好哋哋，見到我就唔出聲嘅？'};
   post[2]={...post[2],words:'……我諗住你會鬧我。'};
   post[3]={...post[3],words:'梗係鬧啦。三年都整唔好個窗，仲要我坐條濕毛巾？'};
   return {...ch,post}
  }
  if(index===1){
   const pre=ch.pre.slice();
   pre[0]={image:12,shot43:'ken43',who:'阿健・東峰 23',fx:'garage',
    words:'阿翔！三年前喺起步嗰度等唔到你。聽朝兩架都嚟吖嘛？'};
   pre[1]={...pre[1],words:'阿健，借借。德記二十四、二十五號，埋位喇。仲有兩分鐘。'};
   return {...ch,pre}
  }
  if(index===6){
   // Keep the original indices, including the player's meal choice at frame 5.
   if(trust46>=2&&ch.pre?.length>=7){
    const pre=ch.pre.slice(),notes=trust46>=3;
    const lines=notes?[
     choices.rain===1?'嗰晚喺石澳，你話有啲嘢唔敢開口。今日呢？':'阿翔，平時練車你成日嫌我嘈。今日要唔要我收聲呀？',
     '唔好收聲呀。尤其係嗰隻急右，你早少少提我，好冇？',
     '好呀。咁你都應承我，過咗線要等埋我。'
    ]:[
     '阿翔，如果出彎我行先，你就跟住我，等我幫你擋風。',
     '咁如果係我行先呢？',
     '咪輪到你幫我囉。嗱，過咗線都要等埋我㗎。'
    ];
    if(notes&&choices.rain===1)lines[1]='今日敢喇。嗰隻急右，你早少少提我，好冇？';
    lines.forEach((words,i)=>{pre[i+2]={...pre[i+2],words,trust46}});
    ch={...ch,pre}
   }
   const validTeam=team&&[team.xiang,team.ting,team.goal].every(Number.isFinite);
   const pick=choices.promise34,chosen=pick===0||pick===1;
   if(!validTeam&&!chosen)return ch;
   const post=ch.post.slice(),gap=validTeam?team.xiang+team.ting-team.goal:null;
   // Resolve the team result on arrival. The physical keepsake follows
   // Uncle Tak's lines, without renumbering any chapter checkpoints.
   if(validTeam)post[chosen?3:7]={image:12,who:'阿健・語音留言',fx:'phone',words:
    Number.isFinite(team.draft46)&&team.draft46>=1?
     (gap<0?'阿翔，恭喜晒！睇返段片，你哋兩架一前一後咁出彎，難怪我哋追唔返。':
      gap===0?'阿翔，打和呀！你哋兩架黐得咁實，仲以為今次輸梗添。':
      '阿翔，今次我哋贏。見你哋兩架黐得咁實，我頭先都捏咗把汗呀。'):
    gap<0?'阿翔，恭喜晒。張成績表我影低咗喇，下次到我哋追你。':
    gap===0?'阿翔，兩隊嘅時間一毫秒都唔差！你話係咪要再跑過？':
    '阿翔，今次我哋贏。下次都係你同阿婷呀，唔准拆夥㗎。'};
   if(chosen){
    const photo=pick===0;
    post[3]={...post[3],shot43:'garage44',stamp:'德記車房　／　交舖前一個鐘'};
    post[7]={image:12,action:photo?'snapshot44':'steam44',
     label:photo?'按下快門':'揭開籠蓋',at:[50,66],sec:4.7,promise44:true,
     shot43:photo?'family44':'tea44'};
    post[13]={...post[13],stamp:'當晚　／　荃灣'}
   }
   return {...ch,post}
  }
  return ch
 }
 function icon(action){
  const shape=action==='snapshot44'?
   '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>':
   '<path d="M3 12h18v7q-9 4-18 0zM3 16q9 4 18 0M3 10q9-4 18 0M8 6l1-3m3 2l1-3m3 4l1-3"/>';
  return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">'+shape+'</svg>'
 }
 return {stops,valid,sector,radio,receiver,chapter,icon};
})();
