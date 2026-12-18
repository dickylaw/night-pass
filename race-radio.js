// 港山夜行 · Race radio. Everything runs on the race clock. Neither the
// controller nor its transcript belongs to the save or the replay stream.
const NightRadio606=(()=>{
 'use strict';
 const people={
  ting:'阿婷',qing:'晴姐',qiao:'小喬',jia:'家琪',wen:'嘉雯',xiang:'阿翔',de:'德叔',
  zhuo:'卓仔',luo:'阿洛',sen:'森哥',qian:'阿謙',xi:'阿熙',pei:'培叔'
 };
 const ids=new Map(Object.entries(people).map(([k,v])=>[v,k]));
 // 阿健 can call in, but he is not a selectable opponent.
 people.ken='阿健';
 const guestRows=['qing','qiao','jia','wen'];
 const role={pair:'隊友',duel:'對手',desk:'場邊',home:'回程',crew:'德記',side:'同行',mail67:'連線'};
 // Lines are spoken by the other driver. Columns: grid, passed by player,
 // counter-pass, far in front of player, far behind player, close again.
 const calls={
  ting:['喂，今次我唔會讓你㗎。','吓，咁都攝到入嚟？','又見返我對尾燈喇。','追到我，先話你知個秘密。','喂！我連你盞尾燈都見唔到喇。','追返上嚟喇？頭先去咗邊呀？'],
  qing:['陪我跑一轉，睇吓邊個先急。','過得靚！我記住呢條線喇。','嗱，呢個位畀我等到喇。','想我慢啲？叫聲姐嚟聽吓。','咁快就撇甩我？我唔制喎。','咁先有得鬥㗎嘛。'],
  qiao:['講定先，輸嗰個揸機。','哎呀！頭先嗰吓應該影低。','好喇，依家影到我車尾喇。','離咁遠，點同你影合照呀？','架車細到一粒米咁，點影啫！','啱啱好，兩架都入晒鏡。'],
  jia:['頭先嗰條線，我仲未試。','你偷學咗我嗰招呀？','你留嗰條罅，啱啱好。','追到我，今晚糖水我請。','喂，糖水舖未閂，唔使咁趕呀！','又一齊喇。睇吓邊個請。'],
  zhuo:['今次你估我守邊邊？','得喎，連我都估錯。','你一郁，我就知有位。','我倒後鏡入面得條路咋喎。','你慢少少，我想睇清楚條線。','頭先嗰招，再試多次？'],
  luo:['送開貨，呢條路我熟。','嘩，你仲趕過我交貨。','唔該借借，趕時間呀！','我去到都可以簽埋收貨喇。','邊個催你交貨呀？','啱喇，拍住行先有癮。'],
  sen:['出彎嗰吓，望遠啲。','呢吓靚。入彎冇同我爭。','你收早咗少少，我過喇。','條路仲長，唔好心急。','你揀嗰條線，值得我試吓。','近返喇，留意出彎。'],
  qian:['今次幾時收油？唔好話我知。','估唔到你今次咁遲收。','你喺呢度收油，我記得㗎。','我淨係聽到自己副偈咋。','聽唔到你副偈添，走咁遠。','聽到喇，仲係嗰把聲。'],
  xi:['喂，你聽唔聽到我副偈？','嘩！頭先嗰聲係你？','哈哈，到我行先！','你有冇開咪？靜晒嘅？','見唔到你喇，等我追返先！','又聽到你把聲喇！'],
  pei:['你行你條線，唔使就我。','有啲似你老竇當年喎。','仲未老到過唔到你吖。','慢慢嚟，培叔喺前面。','後生仔，真係追唔切你。','近返喇，咁先似樣。']
 };
 const partners={
  ting:['廿四號，收唔收到我把聲？','好，你帶頭，我跟你。','我上咗嚟喇，跟住我。','阿翔，追返上嚟，仲差你呀！','等埋我呀！你應承過我㗎。','見返你喇。就咁一齊跑。'],
  xiang:['廿五號，到你跟我喇。','跟到你喇，你帶頭。','到我帶喇，睇住我對尾燈。','阿婷，你仲喺唔喺度？','廿五號，留返個位畀我呀。','就係呢個距離，啱啱好。']
 };
 // Words for the unnamed exhibition opponent come from the race desk.
 const desk=['兩架車都出咗閘喇。','過咗！而家你行頭。','佢過返你喇，仲有得追。','佢拉開咗。慢慢逐隻彎收窄。','嘩，後面嗰架越嚟越細喇。','睇到你哋兩架又黐返埋喇。'];
 const sideLines={
  ting:['星期日嘅事，跑完先答你。','嗱，份早餐靠你喇。'],
  wen:['支筆我擺低咗，唔好要我攞返。','我抖定啖氣，等你哋過線。'],
  zhuo:['估到我守邊條線未？','我睇緊㗎，示範一次吖。'],
  qiao:['阿媽話，兩架都要影到。','追到我先畀你揀相。'],
  jia:['架車交返畀我嗰陣要靚㗎。','跟實呀，仲爭一劃咋。'],
  pei:['你跟住我，等我慢慢講。','壺茶仲未焗好，唔使急。']
 };
 const season={
  W01:'工位得一個，睇你點爭。',W02:'要我幫手？追到我先講。',W03:'等陣教班細路，你做示範吖。',W04:'你點入彎，班細路就點學。',W05:'今次唔講提示，自己揀。',W06:'我收咗工，今轉輪到你加班。',W07:'晨光對德記，等到今日喇。',
  P01:'今次我自己嚟，你唔好讓我。',P02:'件工具我仲幫你收住㗎。',P03:'機就帶咗。你諗好點企未？',P04:'同你老竇跑過嗰轉，我仲記得。',P05:'等陣影相，預埋我呀。',P06:'你哋影相唔好漏咗我呀。',P07:'今次唔做拍檔。贏咗我先！'
 };
 // Each answer gets its own opening. The person who invited you can be
 // watching from the finish, even when a third driver is running the course.
 const promises73={
  ting:['嗱，跟住我。兜遠少少，唔准投訴。','一陣入鏡，記住笑呀。','唔緊要，我陪你再跑。'],
  wen:['廿四號，對錶。廿五秒見。','我慢慢點，你穩住個車速。','時間作廢，個約繼續。'],
  ken:['卓仔行先，你追。我睇住㗎。','你帶頭，我撳錶。廿六秒。','撞咗唔計。張紙仲有位。'],
  de:['你揸穩啲，畀我聽吓把聲。','試完車，返嚟幫我落閘。','花咗少少啫。返嚟睇吓。'],
  zhuo:['你行先呀，佢哋喺度睇緊。','兩個徒弟想學跟車，教兩手吖。','啱喇，教埋佢哋點改。'],
  luo:['慢慢嚟，尾箱張櫈未綁實。','拍埋啲，睇唔睇到我？','我有架生，收車幫你睇。'],
  qing:['佢話會數住你跟咗幾多秒。','小老師撳咗錶喇，卅秒呀。','今次唔使扣分，畀你改正。'],
  sen:['慢少少，試吓一路揸一路講。','好，畀我睇吓你條線。','記住呢度。返去一齊睇。'],
  qian:['我追上嚟喇，你守唔守得住？','廿四秒，估中請你飲嘢。','呢個位我都記低咗。'],
  qiao:['我校好部機喇，等埋我呀。','跟實啲，仲有一格菲林。','我收埋張相，唔畀人睇。'],
  xi:['一人一邊，唔好攝出鏡呀。','頭排個位，追到我先講啦。','好彩仲未撳快門。'],
  jia:['睇實我對尾燈，小心啲水呀。','我哋兩個都要入鏡㗎。','工具箱喺我度，一齊整。'],
  pei:['阿翔，跟住我。腸粉未蒸好。','燒賣出籠喇，廿七秒夠唔夠？','下籠就到，唔好心急。']
 };
 function advice73(m,delta){
  const [,,kind,n]=NightPromise73.slot(m.id,m.pick);
  if(kind==='tail')return m.follow>=n?'夠鐘喇。穩穩陣陣返嚟。':delta>-3?'留返少少位跟車呀。':delta< -32?'拉近少少先計到秒數。':'就係咁，跟實呢個距離。';
  if(kind==='even')return m.even>=n?'夠鐘喇，保持住。':'六十至一百，穩穩陣陣。';
  if(kind==='pair')return Math.abs(delta)<=n?'啱喇，過線嗰吓都要咁近。':delta>0?'前面嗰架，等一等呀。':'後面嗰架，跟貼少少。';
  if(kind==='pass'||kind==='lead')return delta>0?'守到尾呀，仲未過線。':'睇清楚先出，仲有機會。';
  return kind==='beat'?'記住，早到多過兩秒都唔計。':'記住睇時間，仲有半程。'
 }
 // Do not advance a story beat, award points, or infer a character from a car.
 function profile(opt,r){
  const {mode,chapter}=opt;
  if(opt.skip)return null;
  if(mode==='promise73'){
   const m=r.promise73;
   if(!r.bot||!m||!Object.hasOwn(promises73,m.id)||!NightPromise73.slot(m.id,m.pick))return null;
   return {id:m.id,kind:people[m.id]===r.rival58?'side':'desk'}
  }
  if(mode==='tandem57')return r.bot?{id:'xiang',kind:'pair'}:null;
  if(mode==='story'){
   if(chapter===7&&r.bot)return {id:'ting',kind:'pair'};
   if([2,4,5].includes(chapter)&&r.bot)return {id:'ting',kind:'duel'};
   if([1,3,6].includes(chapter))return {id:'de',kind:'crew'};
   return null
  }
  if(!r.bot||!['duel','league','career','read58','side604','rivals602','drama'].includes(mode))return null;
  const guest=r.side604?.ticket?.id;
  if(guest&&Object.hasOwn(sideLines,guest))return {id:guest,kind:guest==='wen'?'desk':'side'};
  const id=ids.get(r.rival58)||ids.get(opt.driver);
  return id&&calls[id]?{id,kind:'duel'}:{id:'wen',kind:'desk'}
 }
 function storyLine(opt,r,who,mid,late){
  const {chapter,mode,stage,promise,answer}=opt;
  if(mode==='story'){
   const line=({
    1:[['de','聽唔聽到呀？支咪我整返好喇。'],['xiang','聽到。德叔，架車都仲得喎。'],['wen','廿四號，計時線喺前面。']],
    2:[['ting','三年喇。仲認唔認得我把聲？'],['ting','呢段路，記唔記得我哋點練？'],['ting','喂，落到去有嘢同你講。']],
    3:[['de','阿翔，部錄音機唔好漏低呀。'],['xiang','德叔，盒帶仲播唔播到？'],['de','返嚟先啦，等埋你一齊聽。']],
    4:[['ting','雨聲咁大，聽唔聽到我？'],['ting','嗰張表仲喺我度。'],['ting','土地灣見。今次等你開口。']],
    5:[['ting',answer===1?'喂，頭先嗰句我聽到㗎。':'你頭先係咪有嘢想問我？'],['ting','唔使估喇，跑完咪知囉。'],['ting','過咗線等埋我，唔准走呀。']],
    6:[['de','自己人試路，唔使交時間畀我。'],['xiang','德叔，你仲揸住支咪呀？'],['de','等緊你食飯吖嘛，涼晒喇。']],
    7:[['ting','廿四號，今日我哋一隊㗎。'],['de','兩架加埋先係德記，記住喇。'],['ting',promise===0?'過線等埋我，仲爭張相呀。':promise===1?'仲記得川龍嗰餐茶嘛？':'阿翔，過線等埋我呀。']]
   })[chapter]?.[late?2:mid?1:0];
   if(line)return {id:line[0],text:line[1]}
  }
  if(late||mid){
   if(stage==='P07'&&late)return {id:'ting',text:'影相嗰陣，企我隔籬呀。'};
   return null
  }
  const ticket=r.side604?.ticket;
  const memory=ticket?.after614&&ticket.id===who.id?NightSide604.afterRadio(ticket):'';
  if(memory){
   const wink=guestRows.includes(who.id)||who.id==='ting'&&ticket.after614.saved.answer===1;
   return {id:who.id,text:memory,mood:wink?'wink':'laugh'}
  }
  return {id:who.id,text:sideLines[who.id]?.[ticket?.pick]||season[stage]||pool(who)[0]}
 }
 const pool=who=>who.kind==='pair'?partners[who.id]:who.kind==='desk'?desk:calls[who.id];
 // One sustained overlap and a reply for quick or repeated retakes.
 const exchanges={
  ting:['喂，望路呀，望住我做咩？','嘩，又畀你攝返上嚟添！','話咗出彎等你㗎啦。'],
  qing:['估吓我今次會唔會轉線？','以為你會轉軚，估錯咗添。','你望嗰邊，我行呢邊。'],
  qiao:['如果有人影到呢一幕就好喇。','喂，又要影你車尾呀？','今次到你幫我影車尾喇。'],
  jia:['如果打和，邊個請糖水？','差啲以為今晚有人請添。','我行先喇，諗定食咩糖水啦！'],
  zhuo:['我守實呢邊，睇你點過。','唉，顧住守呢邊，漏咗嗰邊。','攞返個位喇。再嚟吖！'],
  luo:['咁近，落窗就傾到偈喇。','你仲心急過收貨嗰個。','借借，呢轉我行先！'],
  sen:['唔使急，仲有幾隻彎。','好嘢，冇畀我抖氣。','就係等呢個位。'],
  qian:['我等緊你郁，你又等緊我？','咦？頭先你唔係咁行㗎。','我估中喇！你真係留咗個位。'],
  xi:['兩副偈一齊嗌，正呀！','又畀你搶咗風頭添。','聽清楚未？又到我行先！'],
  pei:['拍住行，都幾考功夫㗎。','好快手喎，後生仔。','哈，畀我追返一鋪。']
 };
 const themes=['出發','超車','反超','拉開','追趕','接近'];
 function reply(who,opt,index,n){
  const id=who.id,team=who.kind==='pair';
  if(team&&index===1)return id==='ting'?'好，你帶住我跑。':'阿婷，交畀你帶喇。';
  if(team&&index===2)return id==='ting'?'到我帶頭。跟實呀！':'我喺前面，跟返我。';
  if(id==='ting'&&!team){
   if(index===1)return ['吓，咁都攝到入嚟？','好靚呀呢吓！我再追過。','又嚟？我記住你喇！'][n%3];
   if(index===2)return ['又見返我對尾燈喇。','嗱，呢個位輪到我喇！','我過咗喇。追唔追到呀？'][n%3];
   if(opt.chapter===4&&index===3)return '見唔見到我盞尾燈？雨大呀。';
   if(opt.chapter===4&&index===4)return '喂，睇唔到你喇，應我一聲。';
   if(opt.mode==='side604'&&index===3)return '追唔到我，星期日點算呀？';
   if(opt.mode==='side604'&&index===4)return '你去咗買早餐呀？咁遠嘅。'
  }
  return pool(who)[index]
 }
 function letter67(opt){
  const m=opt.mail67;
  if(!m||!['story','drama','duel','league','career'].includes(opt.mode))return null;
  if(typeof m.id!=='string'||m.id==='xiang'||!Object.hasOwn(people,m.id)||
     typeof m.text!=='string'||!m.text.trim())return null;
  return {id:m.id,text:m.text.trim(),mood:'laugh'}
 }
 function controller(opt,r){
  const who=profile(opt,r);
  if(!who)return null;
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
   const kind=id===who.id?who.kind:tag==='來信'?'mail67':id==='wen'?'desk':'crew';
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
    const m=r.promise73,lines=promises73[who.id];
    // Keep the channel clear in a corner. A lost clean run has one
    // driver's reaction and never gets an erroneous success message.
    if((p.impact||0)>.02)blocked=now+1.2;
    if(p.hit&&current?.tag!=='再試')current=null;
    if(now<blocked||now<1.2||fraction>.90||(p.brake||0)>.3||Math.abs(p.steer||0)>.7)return current;
    if(p.hit){
     if(late)return current;
     late=true;
     return say(who.id,lines[2],'再試','focus',now)
    }
    if(!opening&&fraction>.01&&fraction<.26){
     opening=true;
     return say(who.id,lines[m.pick],'約定','laugh',now,2.8)
    }
    if(now>=next&&!mid&&fraction>=.45&&fraction<=.74){
     mid=true;
     return say(who.id,advice73(m,gap),'途中','focus',now,2.6)
    }
    return current
   }
   if(b){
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
   // The real CH07 tow or co-driver call interrupts incidental chat.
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
   if(!opening&&p.s>start+1&&now>(short?1.15:2.55)){
    opening=true;
    if(!log.length&&fraction<.24&&!wide){
     const v=storyLine(opt,r,who,false,false);
     if(v)return say(v.id,v.text,'起步',v.mood||'focus',now,short?2.6:3.1)
    }
   }
   if(now>=next&&fraction>=.46&&(!mid||!late&&fraction>=.84)){
    mid=true;late=fraction>=.84;
    const v=storyLine(opt,r,who,true,late);
    if(v)return say(v.id,v.text,late?'尾段':'途中',late?'laugh':'focus',now)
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
   if(mail&&opening&&now>=7&&now>=next&&!current&&!pass&&!note&&
      fraction<.84&&p.s>start+1&&(p.impact||0)<=.02&&
      (p.brake||0)<.3&&Math.abs(p.steer||0)<.72){
    const {id,text,mood}=mail;
    mail=null;
    return say(id,text,'來信',mood,now,3.4)
   }
   return current
  }
  return {tick,log,who}
 }
 const sessions=new WeakMap();
 let visible=true;
 function portrait(msg){
  const {id,mood}=msg,row=guestRows.indexOf(id);
  if(id==='ken')return ['ken-day1',1,1,0];
  if(id==='ting'&&mood!=='home')
   return ['ting-radio',2,2,{wink:0,pout:1,focus:2,laugh:3}[mood]??2];
  if(row>=0&&(mood==='wink'||mood==='pout'))return ['crew-radio',2,4,2*row+(mood==='pout'?1:0)];
  const pose=msg.pose??(mood==='laugh'||mood==='wink'?1:0);
  return [id+pose,1,1,0]
 }
 function face(msg){
  const [key,cols,rows,tile]=portrait(msg),box=document.createElement('span');
  box.className='face606';
  box.setAttribute('aria-hidden','true');
  const img=document.createElement('img');
  img.alt='';img.draggable=false;
  if(cols>1){
   img.style.width=cols*100+'%';img.style.height=rows*100+'%';
   img.style.transformOrigin=((tile%cols+.5)*100/cols)+'% '+((Math.floor(tile/cols)+.5)*100/rows)+'%';
   img.style.left=-(tile%cols)*100+'%';img.style.top=-Math.floor(tile/cols)*100+'%'
  }
  img.onerror=()=>{
   const fallback=msg.id==='ken'?'ken43':msg.id+'0';
   if(img.src.endsWith('/'+fallback+'.webp')){
    img.remove();box.textContent=people[msg.id].slice(-1);return
   }
   img.removeAttribute('style');img.src='./assets/'+fallback+'.webp'
  };
  box.append(img);img.src='./assets/'+key+'.webp';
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
  card.querySelector('b').textContent=people[msg.id];
  card.querySelector('small').textContent=role[msg.kind]+(msg.tag?'　/　'+msg.tag:'');
  card.querySelector('.line606').textContent=msg.text;
  card.prepend(face(msg));
  root.replaceChildren(card)
 }
 function bind(r,opt){
  const session=controller(opt,r);
  if(!session)return;
  sessions.set(r,session);
  // Decode the grid speaker and queued caller only during the countdown.
  // Release these references with the race.
  const id=session.who.id;
  const keys=[portrait({id,mood:'focus'})[0]];
  if(guestRows.includes(id))keys.push('crew-radio');
  const mail=letter67(opt);
  if(mail){
   const key=portrait(mail)[0];
   if(!keys.includes(key))keys.push(key)
  }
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
  const [at,name,text]=line,id=ids.get(name);
  const pose={1980:0,2260:6,2380:2,2490:1,3100:11,3210:0,3340:6,3510:2,3600:5,3720:6,4250:4,4380:0,4500:2,4620:5,5140:2,5260:0,5360:6,5900:2,6040:4,6160:5,6820:6,6910:0,7050:8,7750:0}[at];
  paint(node,{id,text,pose,kind:'home',mood:'home',tag:''})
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
   who.textContent=people[msg.id];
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
 return {bind,update,has:r=>sessions.has(r),home,transcript,toggle,controller,portrait};
})();
