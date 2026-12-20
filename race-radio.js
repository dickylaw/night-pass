// 港山夜行 · 行車通訊。Dialogue is local to the race clock and its replayable pause log.
const NightRadio606=(()=>{
 'use strict';
 const people={
  sho:'阿翔',ting:'阿婷',man:'嘉雯',snow:'藍雪',viv:'Vivienne',fish:'小魚',lam:'程若琳',
  tak:'德叔',ken:'阿健',fire:'火雞哥',jason:'Jason',bin:'鬼手彬',dad:'陳永傑',lei:'雷震'
 };
 const ids=new Map(Object.entries(people).map(([k,v])=>[v,k]));
 for(const [label,id] of [['雷總','lei'],['阿雪','snow'],['琳姐','lam'],['沈詠詩','viv'],['彬叔','bin']])ids.set(label,id);
 const role={pair:'隊友',duel:'對手',desk:'場邊',home:'回程',crew:'德記',side:'同行',mail67:'連線',signal:'截聽',echo:'舊錄音',self:'車內'};
 // Grid, overtake, counter, extending the lead, falling back, rejoining.
 const calls={
  ting:['喂，今次我唔會讓你㗎。','吓，咁都攝到入嚟？','又見返我對尾燈喇。','追到我，先話你知個秘密。','喂！我連你盞尾燈都見唔到喇。','追返上嚟喇？頭先去咗邊呀？'],
  viv:['我想睇下，你幾時會出手。','靚。呢隻彎值得再睇一次。','我收返頭先借畀你個位。','我仲等緊你出手喎。','唔錯。連我都跟甩咗。','嗯，呢個距離先有意思。'],
  fish:['講定先，輸嗰個揸機。','哎呀！頭先嗰吓應該影低。','好喇，依家影到我車尾喇。','離咁遠，點同你影合照呀？','架車細到一粒米咁，點影啫！','啱啱好，兩架都入晒鏡。'],
  snow:['試完話我知，條尾穩唔穩。','偷師呀？識得提早補油喎。','佢哋話我淨係識整車㗎！','追得切，今晚宵夜我請。','等埋我呀，我都想睇吓你套避震！','呢個位，聽清楚副偈把聲未？'],
  ken:['今日唔講師兄弟，過線先講。','得喎，連我都估錯。','你一郁，我就知有位。','我倒後鏡入面得條路咋喎。','行咁快，連條線都睇唔清。','頭先嗰招，再試多次？'],
  fire:['兜一轉返嚟，仲趕得切落鑊！','喂喂喂，落單都冇咁快啦！','唔該借借，趕時間呀！','等你追到，碟河都凍晒喇。','哎吔，熄咗爐都未追得切！','啱喇，拍住行先有癮。'],
  lei:['揀定想輸幾多未？','有兩下，難怪咁大口氣。','記住邊個話事。','你部車，原來得把聲。','睇下你仲有幾多本錢。','追到嚟又點？過到我先講。'],
  man:['望住對尾燈。眨眼就冇。','估唔到你敢遲過我煞。','記住喇，呢度係我條線。','仲見唔見到我對燈呀？','好，等我睇下你守唔守得住。','聽到喇，仲係嗰把聲。'],
  jason:['直路見。輸咗唔好話我靠馬力。','咩料？你架車改咗啲咩？','呢吓就叫馬力喇。','你個咪係咪都跟甩咗呀？','喂，等我追返先呀！','嚟喇，睇下邊個夠膽踩。'],
  bin:['你行你條線，唔使就我。','嗰半拍，留得啱啱好。','聽到未？你收早咗。','抖啖氣，唔好淨係望我對燈。','後生仔，要追你都幾費神。','近返喇。依家試下聽胎聲。'],
  lam:['杯冰未溶晒，我就返到去。','原來你識呢條線。','抱歉，夜渡要開門。','我慢慢等，夜仲長。','小心兜過龍，記住返嚟。','咁近，仲使乜開咪？']
 };
 const partners={
  ken:['阿雪，收到廿四號啲數據未？','係喇師弟，帶我過埋下一隻彎。','到我行頭，睇清楚我幾時拖波。','阿翔，副偈有冇事？我等埋你。','夠喇，俾我追返上嚟睇吓條線。','好，呢個距離再試一次。'],
  ting:['廿四號，收唔收到我把聲？','好，你帶頭，我跟你。','我上咗嚟喇，跟住我。','阿翔，追返上嚟，仲差你呀！','等埋我呀！你應承過我㗎。','見返你喇。就咁一齊跑。'],
  sho:['廿五號，到你跟我喇。','跟到你喇，你帶頭。','到我帶喇，睇住我對尾燈。','阿婷，你仲喺唔喺度？','廿五號，留返個位畀我呀。','就係呢個距離，啱啱好。']
 };
 // An anonymous exhibition driver never borrows a rival's identity.
 const desk=['兩架車都出咗閘喇。','過咗！而家你行頭。','佢過返你喇，仲有得追。','佢拉開咗。慢慢逐隻彎收窄。','嘩，後面嗰架越嚟越細喇。','睇到你哋兩架又黐返埋喇。'];
 const sideLines={
  ting:['星期日嘅事，跑完先答你。','今次你帶我行吖。'],
  man:['錶停咗，今日唔計時。','記得留半個車位畀我入鏡呀。'],
  ken:['我畫低你條線，睇你點追。','望遠少少，唔好掂到條欄。'],
  fish:['我阿媽話，兩架都要影到。','追到我先畀你揀相。'],
  snow:['架車交返畀我嗰陣要靚㗎。','跟實呀，仲爭一劃咋。'],
  bin:['你跟住我，等我慢慢講。','壺茶仲未焗好，唔使急。']
 };
 const retry73={
  ting:'唔緊要，我陪你再跑。',
  man:'時間作廢，個約繼續。',
  ken:'撞咗唔計。張紙仲有位。',
  tak:'花咗少少啫。返嚟睇吓。',
  fire:'我有架生，收車幫你睇。',
  viv:'呢條線你仲有機會改。',
  lei:'付出代價喇。再嚟。',
  lam:'慢慢嚟，唔急住收舖。',
  fish:'我收埋張相，唔畀人睇。',
  jason:'好彩仲未到正賽。',
  snow:'工具箱喺我度，一齊整。',
  bin:'下籠就到，唔好心急。',
  dad:'試多次，記得慢慢嚟。'
 };
 function advice73(m,delta){
  const [,,kind,n]=NightPromise73.slot(m.id,m.pick);
  if(kind==='tail')return m.follow>=n?'夠鐘喇。穩穩陣陣返嚟。':delta>-3?'留返少少位跟車呀。':delta< -32?'拉近少少先計到秒數。':'就係咁，跟實呢個距離。';
  if(kind==='even')return m.even>=n?'夠鐘喇，保持住。':'六十至一百，穩穩陣陣。';
  if(kind==='pair')return Math.abs(delta)<=n?'啱喇，過線嗰吓都要咁近。':delta>0?'前面嗰架，等一等呀。':'後面嗰架，跟貼少少。';
  if(kind==='pass'||kind==='lead')return delta>0?'守到尾呀，仲未過線。':'睇清楚先出，仲有機會。';
  return kind==='beat'?'記住，早到多過兩秒都唔計。':'記住睇時間，仲有半程。'
 }
 // The cast of each chapter is independent of the selectable VS car slots.
 const opponents=['ting','man','ken','ting','man','ken','tak','man','jason','snow','ting','jason','viv','fire','viv','lam','bin','ken','ting','bin',null,'lei'];
 function storyNumber(opt){
  if(!['story','story80','drama'].includes(opt.mode))return null;
  const n=opt.chapter80??opt.chapter;
  return Number.isInteger(n)&&opponents[n]?n:null
 }
 function profile(opt,r){
  const {mode}=opt;
  if(opt.skip)return null;
  if(mode==='promise73'){
   const m=r.promise73;
   if(!r.bot||!m||!Object.hasOwn(retry73,m.id)||!NightPromise73.slot(m.id,m.pick))return null;
   return {id:m.id,kind:m.id==='dad'?'echo':ids.get(r.rival58)===m.id?'side':'desk'}
  }
  if(mode==='tandem57')return r.bot?{id:'sho',kind:'pair'}:null;
  const n=storyNumber(opt);
  if(n!==null){
   const id=n===14&&opt.leg80===1?'jason':opponents[n];
   return {id,kind:n===0||n===10||n===17?'pair':!r.bot||n===6||n===18?'crew':'duel',n}
  }
  if(!r.bot||!['duel','league','career','read58','side604','rivals602'].includes(mode))return null;
  const guest=r.side604?.ticket?.id;
  if(guest&&Object.hasOwn(sideLines,guest))return {id:guest,kind:ids.get(r.rival58)===guest?'side':'desk'};
  const id=ids.get(r.rival58)||ids.get(opt.driver);
  return id&&calls[id]?{id,kind:'duel'}:{id:'tak',kind:'desk'}
 }
 function openingLine(r,who){
  const ticket=r.side604?.ticket;
  const memory=ticket?.after614&&ticket.id===who.id?NightSide604.afterRadio(ticket):'';
  if(memory)return {id:who.id,text:memory,mood:'laugh'};
  return {id:who.id,text:sideLines[who.id]?.[ticket?.pick]||pool(who)[0]}
 }
 const pool=who=>who.kind==='pair'?partners[who.id]:who.kind==='desk'||who.kind==='crew'?desk:calls[who.id];
 // A trigger has a preferred point in the course and a short useful window.
 // Outdated lines are dropped instead of queuing up at the next clear stretch.
 function script80(opt,who){
  const n=who.n;
  if(n==null)return null;
  const data=typeof Night80!=='undefined'?Night80.chapters[n]?.radio:null;
  const story=typeof Night80!=='undefined'?Night80.state?.():null;
  const guide=opt.guide83??story?.choices?.[n===6?5:13];
  const first=opt.leg80===1;
  const make=(id,words)=>({id,words,who:people[id]});
  // The chapter 14 script starts with the handover. The first leg is Ting's.
  let rows=data||[],marks=[0,.25,.50,.78],result=rows[4];
  if(n===0){
   rows=[make('ting','廿四號，試咪。見到我對尾燈就跟住嚟。'),make('tak','啱啱換咗迫力油，入彎前試清楚。')];
   marks=[0,.46]
  }else if(n===1)marks=[0,.12,.30,.48];
  else if(n===2&&story?.results?.[1]?.won){
   const lead=story.results[1].lead;
   rows=rows.slice();
   rows[0]=make('ken',lead>0?'快過嘉雯又點？上到山，睇吓你追唔追到我。':'嗰晚你跟得貼嘉雯。今日追唔追得貼我呀？')
  }else if(n===5)marks=[0,.23,.44,.50,.85];
  else if(n===6&&guide){
   rows=rows.slice();
   if(guide==='ken')rows[0]=make('ken','尋晚你帶我返車房。今日你揸，我幫你計住車速。');
   if(guide==='tak')rows[0]=make('tak','尋晚開門等你哋。今日時間到，我可唔會等你。')
  }else if(n===10){
   rows=rows.slice();
   rows[0]=make('fish','見到影相區就拍埋行，記得留個位畀阿婷呀！');
   marks=[0,.15,.34,.78]
  }
  else if(n===14&&first){
   rows=[make('jason','廿五號，聽講大帽山係你主場。石澳呢？'),make('ting','開咗咪就聽清楚，呢把係廿五號嘅聲。'),make('man','阿婷，集中跑埋尾段，我幫你對錶！')];
   if(guide==='ting')rows[1]=make('ting','阿翔親口叫我跑頭棒，我實會帶部廿五號返嚟。');
   if(guide==='man')rows[1]=make('man','阿翔叫我報時。阿婷，望實條路，隻錶交畀我。');
   marks=[0,.42,.79];result=null
  }else if(n===21){
   if(first){rows=rows.slice(0,2);marks=[0,.48]}
   else {rows=opt.leg80===2?rows.slice(2):rows;marks=opt.leg80===2?[.13,.62,.90]:[0,.24,.48,.68,.90]}
  }
  // The selected farewell is personal, in addition to the scripted team channel.
  if(n===21&&opt.leg80===2){
   const id=story?.choices?.[20];
   const echo={
    ting:'手上面個御守扣實未？十隻燒鵝脾呀，唔准賴帳。',
    man:'阿翔，仲欠我一場㗎。下次得我同你，咩都唔賭。',
    snow:'喂靚仔，唔好刮花我架心血！兜風嗰轉，記住預我。',
    viv:'中環張枱留咗畀你。我等你返嚟飲杯啡。'
   };
   if(Object.hasOwn(echo,id)){
    marks.splice(1,0,.40);
    rows.splice(1,0,make(id,echo[id]))
   }
  }
  if(n===1||n===5||n===21)result=null;
  let pending=0,warned=false;
  function due(f,gap,remaining,p,escort91,photo83,braking){
   if(n===1&&data?.[4]&&!warned&&p.hit>0){
    warned=true;
    return {...data[4],tag:'擦碰'}
   }
   while(pending<marks.length){
    const i=pending,point=marks[i],line=rows[i];
    const sprint=(n===14&&!first||n===21&&!first)&&i===marks.length-1;
    if(sprint?(remaining>600||f<.70):f<point)return;
    const last=(n===1&&i>=2||sprint) ? .98 : Math.min(.98,(marks[i+1]??.97)-.015);
    if(!line||f>last){pending++;continue}
    if(braking&&!(n===5&&(i===2||i===3)))return;
    // Proximity and pass reactions are contingent on what actually happened.
    if(n===1&&i===2&&Math.abs(gap)>50){
     if(f<.48||gap<0)return;
     pending++;continue
    }
    if(n===1&&i===3&&gap<=0)return;
    if(n===5&&i>=3&&escort91?.loss)return;
    if(n===5&&i===4&&(!escort91?.active||gap<=0||gap>45))return;
    const near=Math.abs(gap)<=25;
    // Do not report a fabricated split, a leading car behind us or a fixed
    // steering direction on a different bend of the same course.
    let words=line.words;
    if(n===5&&i===1&&gap>34)words='喂！唔好甩低我！前面就係積水彎呀！';
    if(n===5&&i===4)words='仲見到你對尾燈，帶埋我過終點呀！';
    if(n===1&&i===1&&gap>0)words='咁快就攝到上嚟？睇下你守唔守得住。';
    if(n===2&&i===2&&gap>=0)words='就係咁！出彎拖返高轉，唔好畀佢追返。';
    if(n===3&&i===1&&gap>0)words='喂！講明唔准讓賽㗎，等我追返上嚟！';
    if(n===3&&i===3&&gap<0)words='仲差少少，頭先出彎早啲畀油就追到我。';
    if(n===4&&i===1&&gap>=0)words='佢條胎未起溫，趁而家拉開啲！';
    if(n===4&&i===3&&gap<0)words='條胎起溫，睇下我可唔可以搶到內線。';
    if(n===5&&i===3&&(gap<0||gap>40))words='健哥收油！唔好踩死迫力，等個車尾定返！';
    if(n===6&&i===1)words='窄彎早半拍收油，車頭入到彎心先好補油！';
    if(n===6&&i===2)words='德叔一路望實隻錶，保持呢個節奏！';
    if(n===7&&i===1)words='霧入面有落葉積水，急彎早少少收油！';
    if(n===7&&i===3&&gap>0)words='嘉雯仲追緊你，守好條線，踩盡返嚟！';
    if(n===8&&i===1&&gap>0)words='大潭水壩前面窄，佢架車闊，守住就得！';
    if(n===8&&i===2&&(gap>0||!near))words=gap>0?'咩料？！部老車竟然喺我前面？':'直路就知邊個快喇！';
    if(n===8&&i===3&&gap< -25)words='Jason，個彎未過晒，唔好咁快就鬆懈。';
    if(n===9&&i===2)words='嘩，架廿四號出彎順咗好多喎！';
    if(n===10&&i===2){
     // The photo zone is scored by Night80. Raw bumper distance can also
     // mean following in the same lane, which is never a two-car shot.
     if(photo83!==2&&f<.62)return;
     if(photo83===2)words='哢嚓！成秒都排得咁齊！兩條光帶拍埋一齊，靚呀！';
     else if(photo83!==1)words='哢嚓！今次未拍得齊，我影咗地上面啲倒影呀！'
    }
    if(n===11&&i===1&&gap>0)words='就係咁！架車咬得好實，條線你揀！';
    if(n===11&&i===2&&gap< -25)words='等我睇下你入彎有幾快！';
    if(n===12&&i===1&&gap>0)words='佢車頭重，出彎嗰吓你仲有位拉開！';
    if(n===13&&i===3&&gap>0)words='火雞哥，前面我幫你開路！';
    if(n===14&&first&&i===2&&guide==='ting')words=gap>0?'阿婷，守住內線，唔使搶喇！':'阿婷，Jason 仲喺前面，出彎先搶位！';
    if(n===14&&!first&&i===0){
     const s=opt.margin80;
     words=!Number.isFinite(s)||Math.abs(s)<.005?'石澳雨夜，最後呢棒靠你自己喇。':
       s>0?'阿婷搶到 '+s.toFixed(2)+' 秒。呢一棒，你仲要贏埋我。':'Jason 搶到 '+Math.abs(s).toFixed(2)+' 秒。追得返先講。'
    }
    if(n===14&&!first&&i===2&&!near)words='……你過彎嗰吓，同陳永傑一樣癲。';
    if(n===15&&i===2&&gap>0)words='琳姐條線好乾淨，出彎穩住個優勢！';
    if(n===16&&i===1)words='入霧遇到急彎，唔好踩死迫力，輕點半下等車頭自己咬入去！';
    if(n===16&&i===3&&(!near||gap>=0))words='咁大霧仲肯信自己對手，老陳真係生咗個好仔！';
    if(n===17&&i===2)words='阿雪睇住你個波箱，我就試下封你條線！';
    if(n===17&&i===3)words='胎溫啱啱好……呢個彎，穿得過！';
    if(n===18&&i===2)words='阿翔！留神架黑車，佢想頂死你條線！';
    if(n===18&&i===3&&gap<0)words='呢套雨胎咬得實，我仲追得返！';
    if(n===19&&i===3&&gap<0)words='……哈哈哈哈！好！最後幾個彎，等你嚟！';
    if(n===21&&line===data?.[3]&&gap>0)words='佢推頭喇！阿翔，守住個位！';
    pending++;
    return {...line,words,tag:i===0&&point===0?'起步':n===5&&i>1?'護航':sprint||point>=.7?'尾段':'途中'}
   }
  }
  function finish(won,margin){
   if(!won||!result)return null;
   let text=result.words;
   if(n===3)text='呼——今次算你贏啦！';
   if(n===6)text=margin>=.005?'過線！仲剩 '+margin.toFixed(2)+' 秒呀！':'過線！達到德叔個要求喇！';
   if(n===11)text='……頂！今次真係輸咗畀你！';
   if(n===14)text=(margin>=.005?'……'+margin.toFixed(2)+' 秒。':'')+'呢條車匙，係時候返去佢真正主人手上。';
   return {id:result.id,who:result.who||people[result.id],text}
  }
  return {due,finish,rows}
 }
 // One sustained overlap and a reply for quick or repeated retakes.
 const exchanges={
  ting:['喂，望路呀，望住我做咩？','嘩，又畀你攝返上嚟添！','話咗出彎等你㗎啦。'],
  viv:['估吓我今次會唔會轉線？','以為你會轉軚，估錯咗。','你望嗰邊，我行呢邊。'],
  fish:['如果有人影到呢一幕就好喇。','喂，又要影你車尾呀？','今次到你幫我影車尾喇。'],
  snow:['如果打和，邊個請宵夜？','差啲以為今晚有人請添。','我行先喇，諗定食咩糖水啦！'],
  ken:['我守實呢邊，睇你點過。','唉，顧住守呢邊，漏咗嗰邊。','攞返個位喇。再嚟吖！'],
  fire:['咁近，落窗就傾到偈喇。','你仲心急過收貨嗰個。','借借，呢轉我行先！'],
  lei:['唔使急，仲有幾隻彎。','好嘢，冇畀我抖氣。','就係等呢個位。'],
  man:['我等緊你郁，你又等緊我？','咦？頭先你唔係咁行㗎。','我估中喇！你真係留咗個位。'],
  jason:['兩副偈一齊嗌，正呀！','又畀你搶咗風頭添。','聽清楚未？又到我行先！'],
  bin:['拍住行，都幾考功夫㗎。','好快手喎，後生仔。','哈，畀我追返一鋪。']
 };
 const themes=['出發','超車','反超','拉開','追趕','接近'];
 function reply(who,opt,index,n){
  const id=who.id,team=who.kind==='pair';
  if(team&&id==='ken')return partners.ken[index];
  if(team&&index===1)return id==='ting'?'好，你帶住我跑。':'阿婷，交畀你帶喇。';
  if(team&&index===2)return id==='ting'?'到我帶頭。跟實呀！':'我喺前面，跟返我。';
  if(id==='ting'&&!team){
   if(index===1)return ['吓，咁都攝到入嚟？','好靚呀呢吓！我再追過。','又嚟？我記住你喇！'][n%3];
   if(index===2)return ['又見返我對尾燈喇。','嗱，呢個位輪到我喇！','我過咗喇。追唔追到呀？'][n%3];
   if(opt.mode==='side604'&&index===3)return '追唔到我，星期日點算呀？';
   if(opt.mode==='side604'&&index===4)return '你去咗買早餐呀？咁遠嘅。'
  }
  return pool(who)[index]
 }
 function letter67(opt){
  const m=opt.mail67;
  if(!m||!['story','story80','drama','duel','league','career'].includes(opt.mode))return null;
  if(typeof m.id!=='string'||m.id==='sho'||m.id==='dad'||!Object.hasOwn(people,m.id)||
     typeof m.text!=='string'||!m.text.trim())return null;
  return {id:m.id,text:m.text.trim(),mood:'laugh'}
 }
 function controller(opt,r){
  const who=profile(opt,r);
  if(!who)return null;
  const script=script80(opt,who);
  let mail=letter67(opt);
  const team=who.kind==='pair',short=!!(r.call602||r.trial58),threshold=short?36:team?42:60;
  const end=r.call602?.end||r.trial58?.finish||opt.end;
  const start=r.call602?.start??r.trial58?.start??opt.start??0;
  const exchange=who.kind==='duel'&&!r.trial58?exchanges[who.id]:null;
  let alongAt=null,spokeAlong=false,lastPass=0,passAt=-Infinity;
  const log=[],counts=[0,0,0,0,0,0];
  let previousFar=0,last=-1,current=null,next=0,side=0,far=0,wide=0,since=0,settle=0,blocked=0,
      hook='',pass=null,opening=false,mid=false,late=false,closed=false;
  // A smile is also used at launch. Only a gap call expires when cars regroup.
  let gapCall=0;
  function say(id,text,tag,mood,now,duration=3.1,gapSide=0){
   gapCall=gapSide;
   const kind=id===who.id?who.kind:tag==='來信'?'mail67':id==='sho'?'self':'crew';
   current={id,text,tag,mood,kind,at:now,until:now+duration};
   log.push(current);if(log.length>16)log.shift();
   next=current.until+(short?1.1:2.3);
   return current
  }
  function event(i,t){
   const mood=i===3?'wink':i===4?'pout':i===1?'focus':'laugh';
   const tag=team?['起步','換位','換位','等你','跟車','會合'][i]:themes[i];
   if(exchange&&(i===1||i===2)){
    const answer=lastPass&&lastPass!==i&&(t-passAt<=12||counts[i]>0);
    lastPass=i;passAt=t;
    if(answer&&log.slice(-2).every(v=>v.text!==exchange[i]))
     return say(who.id,exchange[i],tag,mood,t,2.9)
   }
   const text=i===5&&previousFar>0&&who.id==='ting'&&!team?'我追返上嚟喇！估唔到呢？':reply(who,opt,i,counts[i]++);
   return say(who.id,text,tag,mood,t,i===3||i===4?3.65:2.9,i===3?-1:i===4?1:0)
  }
  function tick(now,note=''){
   const p=r.p,b=r.bot;
   if(now<=0||!Number.isFinite(now)||r.done||p.finishTime!=null||b?.finishTime!=null){current=null;return null}
   if(last===now)return current;
   last=now;
   if(current&&now>=current.until)current=null;
   const gap=b?p.s-b.s:0,d=Math.abs(gap),lead=gap>0?1:-1;
   const fraction=(p.s-start)/Math.max(1,end-start);
   if(opt.mode==='promise73'){
    const m=r.promise73;
    // Keep the channel clear in a corner. A lost clean run has one
    // driver's reaction and never gets an erroneous success message.
    if((p.impact||0)>.02)blocked=now+1.2;
    if(p.hit&&current?.tag!=='再試')current=null;
    if(now<blocked||now<1.2||fraction>.90||(p.brake||0)>.3||Math.abs(p.steer||0)>.7)return current;
    if(p.hit){
     if(late)return current;
     late=true;
     return say(who.id,retry73[who.id],'再試','focus',now)
    }
    if(!opening&&fraction>.01&&fraction<.26){
     opening=true;
     return say(who.id,NightPromise73.slot(m.id,m.pick).radio,'約定','laugh',now,2.8)
    }
    if(now>=next&&!mid&&fraction>=.45&&fraction<=.74){
     mid=true;
     return say(who.id,advice73(m,gap),'途中','focus',now,2.6)
    }
    return current
   }
   if(b&&who.kind!=='crew'){
    // Require clearance on both sides and a clean interval. Ignore the
    // millimetres of lead chatter during a side-by-side launch.
    if(p.impact>.02||b.impact>.02){
     blocked=now+1.35;pass=null;side=0;wide=0;settle=0;
     lastPass=0;alongAt=null
    }
    if(exchange){
     const paired=d<4.5&&Math.abs(p.x-b.x)>1.8&&p.v>10&&b.v>10&&now>=blocked;
     if(paired)alongAt??=now;
     else alongAt=null;
     if(current?.tag==='並排'&&(d>5.5||now<blocked)){
      current=null;
      next=now+.35
     }
    }
    if(d>5.5){
     if(side&&lead!==side&&now>=blocked)pass={lead,at:now};
     side=lead
    }
    if(pass&&(lead!==pass.lead||now-pass.at>3.8))pass=null;
    if(d>=threshold&&now>=blocked){
     if(wide!==lead){wide=lead;since=now}
    }else wide=0;
    if(far&&d<18){previousFar=far;far=0;closed=true;settle=now}
    if(d>25)closed=false;
    if(current&&gapCall&&gap*gapCall<18){
     current=null;next=now+.25
    }
   }
   // A real co-driver call overrides incidental chat.
   if(team&&who.id==='ting'&&note&&note!==hook){
    hook=note;
    return say('ting',note,note.includes('急')?'報彎':'帶風',note.includes('急')?'focus':'laugh',now,note.includes('急')?1.8:2.4)
   }
   if(note&&hook===note)return current;
   if(!note){
    hook='';
    if(current&&(current.tag==='報彎'||current.tag==='帶風'))current=null
   }
   if(now<blocked||now<1||fraction>.989)return current;
   const busy=(p.brake||0)>=.3||Math.abs(p.steer||0)>=.72;
   if(script&&p.s>start+1&&now>=next){
    const v=script.due(fraction,gap,end-p.s,p,r.escort91,r.photo83,busy);
    if(v){
     const msg=say(v.id,v.words,v.tag,v.tag!=='護航'&&/[笑哈]|靚呀|燒鵝脾|兜風|飲杯啡/.test(v.words)?'laugh':'focus',
      now,Math.max(2.8,Math.min(5.2,1.25+v.words.length*.102)));
     msg.who=v.who||people[v.id];
     if(v.who==='雷總手下')msg.kind='signal';
     if(who.n===5&&v.id==='ken'&&v.tag==='護航')msg.kind='pair';
     if(who.n===14&&opt.leg80===1&&v.id==='ting')msg.kind='self';
     msg.scripted=true;
     return msg
    }
   }
   if(busy||current?.scripted||script&&(who.n===5&&fraction>=.40||who.n===10&&fraction>=.29&&fraction<=.69||who.n===18))return current;
   if(b&&pass&&d>5.5&&now-pass.at>=.32&&(!current||now-current.at>2.15)){
    pass=null;closed=false;
    return event(lead===1?1:2,now)
   }
   if(b&&wide&&wide!==far&&now-since>=1.45&&now>=next&&p.s>start+6){
    far=wide;closed=false;pass=null;
    return event(far===1?4:3,now)
   }
   if(b&&closed&&now>=next&&d<=18&&now-settle>=.6){
    closed=false;
    return event(5,now)
   }
   if(!script&&!opening&&p.s>start+1&&now>(short?1.15:2.55)){
    opening=true;
    if(!log.length&&fraction<.24&&!wide){
     const v=openingLine(r,who);
     if(v)return say(v.id,v.text,'起步',v.mood||'focus',now,short?2.6:3.1)
    }
   }
   // Give story cues and confirmed passes priority. No chatter
   // at launch, under hard braking or at the finish.
   if(exchange&&!spokeAlong&&alongAt!=null&&now-alongAt>=1.25&&now>=next&&
      !current&&!pass&&now>7&&fraction<.94&&p.brake<.3&&Math.abs(p.steer)<.72){
    spokeAlong=true;
    return say(who.id,exchange[0],'並排','focus',now,2.25)
   }
   // Wait for a clear stretch after the grid exchange. This pending call
   // belongs to this run only and never changes the opponent or save.
   if(mail&&(opening||script&&fraction>.08&&fraction<.17)&&now>=7&&now>=next&&!current&&!pass&&!note&&
      fraction<.84&&p.s>start+1&&(p.impact||0)<=.02&&
      (p.brake||0)<.3&&Math.abs(p.steer||0)<.72){
    const {id,text,mood}=mail;
    mail=null;
    return say(id,text,'來信',mood,now,3.4)
   }
   return current
  }
  return {tick,log,who,script}
 }
 const sessions=new WeakMap();
 let visible=true;
 // All expressions are cut from the same outfit. Keep the racing cue
 // names for the log, and choose the portrait independently of the UI tint.
 const moods={focus:'serious',laugh:'smile',wink:'smile',pout:'worry',home:'smile',
  serious:'serious',smile:'smile',worry:'worry',angry:'angry',blink:'blink'};
 function portrait(msg){
  const id=Object.hasOwn(people,msg.id)?msg.id:'tak';
  let mood=Object.hasOwn(moods,msg.mood)?moods[msg.mood]:'serious';
  if(msg.tag==='擦碰'||/撞唔爛|讓開！|唔好睇小/.test(msg.text))mood='angry';
  else if(msg.tag==='再試'||/甩尾|收油！|留神|頂死|唔好呀/.test(msg.text))mood='worry';
  return ['np85/mood/'+id+'-'+mood,1,1,0]
 }
 function face(msg){
  const box=document.createElement('span');
  box.className='face606';
  box.setAttribute('aria-hidden','true');
  if(msg.kind==='signal'){box.textContent='…';return box}
  const img=document.createElement('img');
  img.alt='';img.draggable=false;
  img.onerror=()=>{
   img.onerror=()=>{img.remove();box.textContent=(msg.who||people[msg.id]||'…').slice(-1)};
   img.src='./assets/np80/dialogue/'+(Object.hasOwn(people,msg.id)?msg.id:'tak')+'/hero.webp'
  };
  box.append(img);img.src='./assets/'+portrait(msg)[0]+'.webp';
  return box
 }
 function paint(root,msg){
  if(root._message===msg)return;
  root._message=msg;
  root.hidden=!msg;
  if(!msg){root.replaceChildren();return}
  const card=document.createElement('div');
  card.className='transmission606';
  card.dataset.kind=msg.kind;
  card.dataset.mood=msg.mood;
  card.dataset.actor=msg.id;
  card.innerHTML='<div class="voice606"><div class="name606"><b></b><small></small><i aria-hidden="true"><em></em><em></em><em></em><em></em><em></em></i></div><span class="line606"></span></div>';
  card.querySelector('b').textContent=msg.who||people[msg.id];
  card.querySelector('small').textContent=role[msg.kind]+(msg.tag?'　/　'+msg.tag:'');
  card.querySelector('.line606').textContent=msg.text;
  card.prepend(face(msg));
  root.replaceChildren(card)
 }
 function bind(r,opt){
  const session=controller(opt,r);
  if(!session)return;
  sessions.set(r,session);
  // Decode only this run's cast. A new bind replaces all elapsed cues and log.
  const cast=new Set([session.who.id]);
  for(const row of session.script?.rows||[])if(row.id&&people[row.id])cast.add(row.id);
  const mail=letter67(opt);
  if(mail)cast.add(mail.id);
  const keys=[...cast].flatMap(id=>['focus','laugh'].map(mood=>portrait({id,mood})[0]));
  session.art=keys.map(key=>{
   const img=new Image();
   img.src='./assets/'+key+'.webp';
   img.decode?.().catch(()=>{});
   return img
  })
 }
 function update(r,clock){
  const s=sessions.get(r);
  if(!s)return;
  if(!s.root?.isConnected){
   const hint=document.getElementById('overtake');
   if(!hint)return;
   const node=document.createElement('div');
   node.id='radio606';node.className='air606';node.hidden=true;
   node.setAttribute('aria-live','polite');node.setAttribute('aria-atomic','true');
   hint.parentElement.append(node);s.root=node;s.hint=hint
  }
  const raw=s.who.kind==='pair'?s.hint.textContent:'';
  const note=raw.startsWith('阿婷：')?raw.slice(3):'';
  const msg=s.tick(clock>0?r.time:0,note);
  // Retain the original positional, clearance and drafting guidance. Only
  // suppress the duplicate when the identical spoken line is on screen.
  const suppress=!!(visible&&note&&msg?.text===note);
  if(suppress!==s.hint.classList.contains('voiced606')){
   s.hint.classList.toggle('voiced606',suppress)
  }
  paint(s.root,visible?msg:null)
 }
 function home(node,line){
  if(!line)return paint(node,null);
  const [,name,text]=line,id=ids.get(name)||'tak';
  paint(node,{id,text,kind:'home',mood:'home',tag:''})
 }
 function finish80(r,won,marginSeconds){
  return sessions.get(r)?.script?.finish(won,Number.isFinite(marginSeconds)?marginSeconds:0)??null
 }
 function transcript(r,layer,back){
  const session=sessions.get(r),panel=layer.querySelector('.panel');
  if(!panel||!session)return;
  const wrapper=document.createElement('section');
  wrapper.className='panel log606';wrapper.id='roadLog44';
  wrapper.innerHTML='<h2>對講機紀錄<button class="smallBtn" type="button" data-a="radioDisplay"></button>'+back+'</h2><div tabindex="0" role="log" aria-label="本場最近十六則通訊"></div>';
  const list=wrapper.lastChild;
  for(const msg of session.log){
   const row=document.createElement('article');
   row.dataset.mood=msg.mood;
   const copy=document.createElement('div');
   const who=document.createElement('b'),time=document.createElement('small');
   time.textContent=Math.floor(msg.at/60)+':'+String(Math.floor(msg.at%60)).padStart(2,'0')+'　'+role[msg.kind]+'　/　'+msg.tag;
   who.textContent=msg.who||people[msg.id];
   copy.append(who,time,document.createElement('br'),document.createTextNode(msg.text));
   row.append(face(msg),copy);list.append(row)
  }
  if(!list.firstChild)list.textContent='開車後，喺度睇返今場最近 16 句對白。';
  panel.hidden=true;panel.after(wrapper);list.scrollTop=list.scrollHeight;
  button(wrapper);
  wrapper.querySelector('[data-a="radioBack"]').focus({preventScroll:true})
 }
 function button(layer){
  const b=layer.querySelector('[data-a="radioDisplay"]');
  if(b){b.textContent='行車對白　'+(visible?'開':'關');b.setAttribute('aria-pressed',String(visible))}
 }
 function toggle(layer){visible=!visible;button(layer)}
 return {bind,update,finish80,has:r=>sessions.has(r),home,transcript,toggle,controller,portrait};
})();
