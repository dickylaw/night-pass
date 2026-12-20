// Each letter is unlocked by the chapter where its sender has a reason to
// write. Only the response to the next race varies with its actual result.
const MailText67=(()=>{
 const path=(say,now,radio,good,bad,tie,finish)=>({say,now,radio,good,bad,tie,finish});
 const note=(at,scene,title,neutral,ask,...paths)=>({at,scene,title,neutral,ask,paths});
 return {
  tak:note(1,'set0','條匙有聲',
   '阿翔，落完大帽山，條紅匙仲有冇敲住軚柱？',
   '你細個掛嗰架鐵仔車，甩咗半邊油。拆唔拆落嚟？',
   path('留低啦，一聽就知係佢。','你放學未行到街口，已經聽到佢泊車。耳仔幾靈。',
    '聽到叮一聲喇，係你。','贏咗返嚟，未聽到你嗌我，已經聽到架鐵仔車。',
    '唔順氣就坐多陣。聽住嗰聲叮，我知你返到。',
    '同一個時間？吓，我淨係認得你嗰聲叮。',
    '熄匙嗰吓仲響咗兩聲。嗰個細路，原來大個咗喇。'),
   path('拆落嚟，幫我補返層紅油。','搵到罐油。細細罐，你阿爸寫住「翔仔架車」。',
    '架細車上緊第一浸油。','贏咗，畀你揀。架細車車門寫廿四，定寫個翔字？',
    '輸咗都要嚟驗收㗎。呢架細車，我留咗個轆畀你裝。',
    '打和啱喇。架細車一邊我油，另一邊你油。',
    '返嚟喇？油未乾，唔好摸。嗰個手指印係我嘅。')),
  ting:note(3,'pass1','主頻道',
   '喂，深井嗰晚，邊個話對講機主頻道一直留咗畀我㗎？',
   '我試咗三次，每次都聽到沙沙聲。你收到我講乜未？',
   path('收到前半句。後半句再講一次吖。','前半句係「收油呀」。後半句……你跑完先。',
    '收油呀！……聽到未？','成場你快過人，就係覆我慢。後半句係「我等你」。',
    '你輸完就唔出聲。咁我講埋後半句啦。我等你。',
    '打和，啱啱好。後半句係「你等埋我呀」。',
    '又到終點。急住聽我講乜呀？「我等你」囉。'),
   path('我拎兩部機返車房一齊整。','我已經拆咗你嗰部。哦，原來有人貼咗張相喺電池底。',
    '張相我睇到喇，廿四號。','贏咗喎。你睇，張相入面你第一次學換呔都笑得咁開心。',
    '唔開心就望吓張相。當年個千斤頂夾住你隻鞋，記唔記得？',
    '打和呀？今晚再影張相，一人一部機，啱啱好。',
    '整好喇。你部機入面嗰張，我晒多張放喺我嗰部度。')),
  ken:note(5,'pass5','工具櫃最底嗰格',
   '師傅把匙仲用得。五年前擺低嗰件工衣，洗到連名都甩色。',
   '領口有兩個窿。你估仲縫唔縫得返？',
   path('件衫拎過嚟。德記個章仲有。','喂，個章唔好車歪。師傅一眼就睇得出。',
    '個章擺正啲，聽到嘛？','贏咗就得戚。你睇吓自己件衫先，你個章仲斜過我。',
    '輸咗返嚟都要做嘢。針線喺枱，你坐呢邊光啲。',
    '一樣嘅時間。我哋兩個章縫到一樣斜，都幾好笑。',
    '我試咗件衫。師傅望咗一眼，叫我聽朝準時開工。'),
   path('唔縫喇。你個碼仲係大碼？','你會唔會快咗少少？我連師傅肯唔肯收返我都未問。',
    '我過咗去問師傅。','你贏。我都贏咗。師傅話大碼冇貨，攞住佢嗰件先。',
    '師傅話你返到嚟就開飯。叫我幫你留個位。',
    '和咗？師傅話都好，兩件衫一齊買有折。',
    '我一開口，佢就掟咗張新工單過嚟。跟手先問我着咩碼。')),
  man:note(7,'pass2','黑金邀請函',
   '廿四號，過海張飛你袋好未？唔好淨係睇正面。',
   '背面有行字。你估係我寫，定係佢哋印上去？',
   path('「睇實後鏡」。你寫嘅。','字咁醜都認得，平時偷睇我寫嘢？',
    '照吓鏡，估吓邊個。','你贏咗。頭先你塊鏡入面嗰架，冇我跟得咁貼。',
    '畀人過咗先望鏡，遲喇。下次早一隻彎留意我。',
    '並排過線？怪唔得塊鏡入面咩都冇。',
    '過咗線都望住塊鏡。搵緊我呀？'),
   path('印嘅。你把口冇咁客氣。','好。下一張我親手寫。你想睇到邊句？',
    '廿四號，張飛等緊你。','頭名喎。我寫「下次唔准贏完就走」。',
    '輸咗？咁寫「還拖」。下次上山嗌埋我。',
    '打和。呢張唔計，留返你真係贏嗰晚。',
    '我寫咗「有空覆電」。背面先係我個私人號碼。')),
  snow:note(9,'set4','聽聲收貨',
   '阿翔仔，清水灣返到嚟，部機錄到廿四號有雜聲。',
   '一畀油就響。你估係中冷條喉，定副駕下面？',
   path('條喉。我聽到有風聲。','你隻耳仔幾貴㗎？風聲係我喺窗邊吹緊杯麵。',
    '麵就嚟凍喇，靚仔。','贏咗，獎你一粒魚蛋。搵到喇，副駕底有粒螺絲。',
    '唔好黑面，食啖麵先。陣間陪我喺櫈底搵粒螺絲。',
    '打和，啱啱好有兩對筷子。食完記住幫我搵螺絲。',
    '尾段靜晒。哦，粒螺絲碌咗入腳墊底。'),
   path('副駕。我記得你放低咗盒嘢。','你又知？我特登收好咗㗎。',
    '副駕底嗰盒，唔好踢呀。','恭喜晒！開盒啦。新波棍頭，啱啱好刻埋你個時間。',
    '輸咗都照拆啦。新波棍頭，試完話我知重唔重。',
    '打和？兩個時間一樣，波棍頭刻邊個名先？',
    '開盒未？換咗新波棍頭，隻手唔使就住塊裂紋喇。')),
  fish:note(10,'pass7','相機袋入面',
   '喂，新娘潭嗰晚沖咗多兩張。我收咗喺相機袋。',
   '一張影到你笑，一張淨係影到我哋兩個個影。你要邊張？',
   path('笑嗰張。想知你講咗乜咁好笑。','我話你頭髮壓扁晒，個頭好似個菠蘿包。你仲擺甫士。',
    '記住，除頭盔之前叫我呀。','新相標題諗好喇。《菠蘿包勇奪第一》。',
    '你話輸咗笑唔出？照吓鏡先。嗱，又影到喇。',
    '打和呀？我買兩個包，一人攞住一個再影。',
    '你一除頭盔就搵我。好啦好啦，我帶咗把梳。'),
   path('兩個影嗰張。呢張先有埋你。','估唔到你揀呢張。其實我特登行前半步，先影到自己。',
    '今日我都想行前半步。','頭名先生，獎你一張合照。今次我企出嚟，唔使估邊個。',
    '輸咗唔想影個樣？咁我哋又影個影啦。企近啲。',
    '一齊過線。連張相都唔使執，兩個影一樣長。',
    '沖多咗嗰張畀我啦。下次頂夜更，我想貼喺個櫃度。')),
  jason:note(11,'set7','兩度半',
   '石澳收車之後，我量咗兩次。左右胎溫真係差兩度半。',
   '我請你飲咖啡，換你話畀我知點睇得出。飲咩？',
   path('齋啡。你後半段軚盤愈扭愈多。','我啱啱睇返段片。好，今次我唔駁你。',
    '要唔要加多個 shot？','你贏咗，明日我包埋早餐。唔准同 Vivienne 講係我請。',
    '你失手嗰吓，我都睇得出原因。換我講，杯啡照舊。',
    '一樣時間？睇返條片，我哋爭幾多度？',
    '跑完？我坐咗喺窗邊，張枱兩杯齋啡。'),
   path('唔使請。你教我起步就得。','教你？得。先答我，你真係一直用原裝極力子？',
    '我睇住你起步㗎。','贏咗就咪再扮學生。下一堂到我問你。',
    '個時間唔靚，但你起步嗰下，我想學。',
    '一齊到。下次交換架車，你估會差幾遠？',
    '記低頭五十米個時間。我部車都試一次，再話你知。')),
  viv:note(12,'pass0','中環的空枱',
   '「夜渡」張會員卡唔好放銀包。上次有人連八達通一齊拍埋。',
   '今晚我留咗半個鐘。你想問我車，定問我人？',
   path('車。你係邊個彎開始收油？','我估你會問另一樣。答你，過咗白色圍牆之後。',
    '留意白牆過後嗰段片。','你贏咗，獎你睇足全段。睇清楚，第一下係虛招。',
    '聽你把聲，今晚要睇兩次。條片等緊你。',
    '竟然平手。重新睇返，第一個彎已經有分別。',
    '到咗。慢鏡你自己控制。要停低嗰吓記住叫我。'),
   path('人。你點解肯留半個鐘畀我？','有人拎住張一百萬嘅支票，都換唔到呢半個鐘。',
    '我睇緊，唔急。','贏一場好易。你過線即刻回頭望隊友，呢樣先值錢。',
    '輸咗，仲記得問隊友到未。依家知點解未？',
    '兩部車同步到。原來半個鐘可以睇到咁多嘢。',
    '你返到就坐低。我要聽你親口講，行夜山為咗邊個。')),
  fire:note(13,'set6','收爐之前',
   '靚仔，你喺我架貨 Van 跌咗張紙仔。寫住一個「河」字。',
   '今晚最後一碟。你食濕炒定乾炒？',
   path('乾炒，唔該走芽菜。','一碟走芽菜，又係德叔食呀？你自己嗰份呢？',
    '鑊熱喇，唔好催呀！','贏咗喎！兩碟牛河，德叔嗰碟特登放底。',
    '嗰邊輸咗，呢邊加底。食完再講啦。',
    '打和咁啱。開兩隻鑊，一鑊走芽菜。',
    '錫紙包實，返到去先拆。咁先留得住鑊氣。'),
   path('濕炒，多啲汁。你一齊食。','滾燙燙，你坐入少少。我放低支鑊鏟就嚟。',
    '仲有一個位，坐入啲。','第一個過線，最後一個埋枱。留咗碟菜心畀你。',
    '悶悶哋呀？想講就講。我慢慢洗鑊。',
    '打和？咁兩個都坐低啦，我啱啱買咗張大枱。',
    '返齊喇。嗱，呢碟牛河我自己俾錢。')),
  lam:note(15,'set1','相框的背面',
   '兩半張舊相合得好靚。反轉嗰陣，見到四個人都簽咗名。',
   '等我裱返好佢。你鍾意木框，定玻璃兩面都睇到？',
   path('木框。唔好箍得太實。','同你阿爸揀嘅一樣。佢成日話相紙都要透氣。',
    '框邊留咗半寸。','贏咗喇。框邊嗰半寸，夠唔夠你加張新相？',
    '今次唔順，等下一次。個框我幫你留住。',
    '平手。相框留多個位，過線嗰張都擺埋吖。',
    '你摸吓側邊，塊木有兩道淺痕。阿德自己揀嘅。'),
   path('兩面。佢哋啲字我想睇耐啲。','有個簽名似堆彈弓。你估唔估到係邊個？',
    '有個名，似唔似彈弓？','你贏，我開估。德叔。佢話嗰支筆根本冇水。',
    '返到嚟睇吓德叔個簽名。見到你一定笑得返。',
    '兩個時間一樣，兩個圈都一樣。阿德話佢本來想畫個車轆。',
    '嗰兩個圈係阿德畫㗎。你阿爸話似彈弓，佢嬲咗成晚。')),
  bin:note(16,'pass5','留半拍',
   '老陳本筆記嘅封底，有段拍子。你敲吓張枱就明。',
   '頭嗰兩下係雨聲。最後嗰下，你聽到咩？',
   path('收油。佢會留半拍先入彎。','仲有半拍。留畀你坐喺後面嗌驚。',
    '仲有半拍，記得呀。','贏咗。你自己都開始識留半拍。',
    '輸少少啫。半拍夠你等另一個機會。',
    '同時過線。你睇，等半拍都追得返。',
    '聽完你頭先嗰個彎，等我補返個記號喺封底。'),
   path('敲車窗。佢成日唔記得帶遮。','兩長一短。聽到呢三下，阿德就會開閘。',
    '兩長一短。聽唔聽到？','贏咗就自己敲。望住老德個樣呀。',
    '呢三下冇分輸贏。返到門口照敲。',
    '同一時間返到。今日我陪你敲。',
    '啱啱我試咗。敲到第二下，老德已經開咗半邊閘。')),
  lei:note(18,'pass3','無來電顯示',
   '你個攝影師影得幾清楚。連我隻錶都認得。',
   '陳家細路，假如仲有一次機會，你會揀贏，定揀知道真相？',
   path('你怕我贏，先至問得出呢句。','夠膽。下一場，俾我睇吓你值幾多。',
    '陳家細路，聽緊。','贏咗。唔使回覆，我知你會講乜。',
    '輸咗都冇轉口風。呢樣同佢一模一樣。',
    '和局。呢種數，我一向唔記入簿。',
    '時間收到。你個名，我唔會再寫喺你阿爸下面。'),
   path('張相仲有一半。你自己慢慢估。','用我嗰套對付我？好。我等。',
    '另一半，仲喺你度？','贏咗都唔拎張相出嚟。你幾沉得住氣。',
    '輸咗一場，仲有底牌。你學得幾快。',
    '打和？我唔鍾意一半一半。',
    '信箱留低，遲啲你會知道點解。'))
 }
})();

const NightMail67=(()=>{
 'use strict';
 const endings={good:'勝出',bad:'落敗',tie:'平手',finish:'完賽'};
 const types={story:'故事',drama:'故事',duel:'山路對決',league:'車手挑戰',career:'車隊生涯'};
 const ids=Object.keys(MailText67),choice=n=>n===0||n===1;
 // Only story races can use the three private stages. The general map
 // selector deliberately has just thirteen entries, even after a reload.
 const storyRoads={13:'青山公路－深井段',14:'新娘潭路',15:'司徒拔道'};
 const accepts=(mode,route)=>member(types,mode)&&Number.isInteger(route)&&route>=0&&
  (route<=12||mode==='story'&&Object.hasOwn(storyRoads,route));
 const validId=id=>typeof id==='string'&&Object.hasOwn(MailText67,id);
 const member=(obj,key)=>typeof key==='string'&&Object.hasOwn(obj,key);
 function normalise(value){
  const rows={};
  for(const id of ids){
   const v=value?.rows?.[id];
   if(!v||!choice(v.pick)||MailText67[id].at!==v.at)continue;
   const row={at:v.at,pick:v.pick};
   const n=v.next;
   if(n&&accepts(n.mode,n.route)&&member(endings,n.result)){
    row.next={mode:n.mode,route:n.route,result:n.result,read:n.read===true}
   }
   rows[id]=row
  }
  const active=value?.active;
  return {rows,active:validId(active)&&rows[active]&&!rows[active].next?active:''}
 }
 const same=(a,b)=>a?.at===b?.at&&a?.pick===b?.pick;
 // Reconcile independent answers, prefer committed decisions on conflicts, and
 // never revive a reply erased by a rollback in another tab.
 function merge(local,remote,base){
  const a=normalise(local),b=normalise(remote),c=normalise(base);
  for(const id of ids){
   const left=a.rows[id],right=b.rows[id],was=c.rows[id];
   if(!left)continue;
   if(!right&&!was){b.rows[id]=left;continue}
   if(!right||!same(left,right)||!left.next)continue;
   if(!right.next&&!was?.next)right.next=left.next;
   else if(right.next&&['route','mode','result'].every(k=>right.next[k]===left.next[k]))
    right.next.read=right.next.read||left.next.read
  }
  if(a.active&&a.active!==c.active&&same(a.rows[a.active],b.rows[a.active]))b.active=a.active;
  return normalise(b)
 }
 // Story choices now live in Night80. A letter cannot arrive ahead of its
 // sender, even when a save from another browser tab contains a later reply.
 function offer(id,events,first,second,third,mail){
  if(!validId(id)||typeof Night80==='undefined')return null;
  const {at}=MailText67[id];
  if(!(Night80.state().done>=at))return null;
  // A saved answer stays readable on an old save, within its own chapter.
  if(events.reduce((n,e)=>n+e.points,0)<30&&!(Number.isInteger(first?.kept87?.done)&&first.kept87.done>=at&&first.kept87.done<=21))return null;
  const p=mail.rows[id],title=Night80.chapters[at]?.title||'';
  return {at,source:'CH.'+String(at).padStart(2,'0')+'　'+title,
    pick:p?.pick??null,next:p?.next,active:mail.active===id,unread:!!p?.next&&!p.next.read}
 }
 function items(people,routes){
  return people.filter(p=>p.met&&p.mail67).map(p=>{
   const {id,name,rank,portrait,points}=p,v=p.mail67;
   const msg=MailText67[id],part=msg.paths[v.pick],n=v.next;
   const road=n&&(routes?.[n.route]?.[0]||storyRoads[n.route]);
   return {id,name,rank,points,portrait,source:v.source,title:msg.title,
    day81:p.wardrobe81?.day===true,worried81:n?.result==='bad',
    intro:msg.neutral,ask:msg.ask,options:msg.paths.map(l=>l.say),
    pick:v.pick,now:part?.now||'',active:v.active,unread:v.unread,
    result:n?types[n.mode]+(road?' · '+road:'')+'　'+endings[n.result]:'',
    after:n?part[n.result]:''}
  })
 }
 function answer(save,people,id,pick){
  if(!validId(id)||!choice(pick))return false;
  const v=people.find(p=>p.id===id&&p.met)?.mail67,mail=normalise(save.mail67);
  if(!v||mail.rows[id])return false;
  const row={at:v.at,pick};
  mail.rows[id]=row;mail.active=id;save.mail67=mail;
  return true
 }
 function read(save,id){
  if(!validId(id))return false;
  const mail=normalise(save.mail67),n=mail.rows[id]?.next;
  if(!n||n.read)return false;
  n.read=true;save.mail67=mail;return true
 }
 function grid(people,mode,route){
  if(!accepts(mode,route))return null;
  const pending=people.filter(p=>p.met&&p.mail67&&p.mail67.pick!==null&&!p.mail67.next);
  if(!pending.length)return null;
  const p=pending.find(v=>v.mail67.active)||pending.at(-1);
  const radio={id:p.id,text:MailText67[p.id].paths[p.mail67.pick].radio};
  return {mode,route,radio,waiting:[{id:p.id,...p.mail67}]}
 }
 function finish(save,people,ticket,race){
  if(!ticket||!race.done)return [];
  const mail=normalise(save.mail67),changed=[];
  // In an escort or practice event the objective can succeed behind
  // another car. A letter must never say the player crossed first then.
  const other=ticket.mode==='story'&&race.bot?race.otherTime?.():null;
  const result=!race.bot?'finish':race.teamDelta30===0?'tie':
   Number.isFinite(other)&&Number.isFinite(race.time)?
    (other===race.time?'tie':!race.won?'bad':other<race.time?'finish':'good'):
    race.won?'good':'bad';
  for(const entry of ticket.waiting){
   const row=mail.rows[entry.id];
   if(entry.id!==ticket.radio?.id||!row||row.next||!same(entry,row)||!people.some(p=>p.id===entry.id&&p.mail67))continue;
   row.next={mode:ticket.mode,route:ticket.route,result,read:false};
   changed.push(entry.id)
  }
  if(changed.length)save.mail67=normalise(mail);
  return changed
 }
 return {ids,normalise,merge,offer,items,answer,read,grid,finish}
})();

// A rerender replaces the two container handlers. The view never owns a save.
const MailView67=(()=>{
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>';
 const left=icon('M15 5l-7 7 7 7'),right=icon('M9 5l7 7-7 7'),letter=icon('M2 5h20v14H2z M2 6l10 7 10-7');
 const flag=icon('M4 21V3c7-4 10 4 16 0v11c-6 4-9-4-16 0');
 const received=p=>p.pick===0||p.pick===1;
 const tag=p=>!received(p)?'待回覆':p.after?(p.unread?'新回信':'已回信'):'待完賽';
 const art=id=>typeof id==='string'&&Object.hasOwn(MailText67,id)?id:'tak';
 function face(p,answer,small=false){
  // Some letters arrive before the sender's second outfit is earned.
  // The old numbered thumbnails also showed parts of locked costumes.
  const id=art(p.id),mood=!received(p)?'serious':p.worried81?'worry':'smile';
  const src=small?'np85/mood/'+id+'-'+mood:
   'np80/dialogue/'+id+'/'+(answer&&p.day81?'alt':'hero');
  return '<img class="face67" alt="" draggable="false" src="./assets/'+src+'.webp">'
 }
 function inbox(items,selected){
  const at=items.indexOf(selected),n=5,i=Math.floor(at/n),pages=Math.ceil(items.length/n);
  const step=d=>items[((i+d+pages)%pages)*n].id;
  return '<nav class="box67" aria-label="選擇來信"><div class="people67">'+items.slice(i*n,i*n+n).map(p=>
   '<button data-mail67="select" data-id67="'+esc(p.id)+'" aria-pressed="'+(p===selected)+'">'+
   '<span class="avatar67">'+face(p,false,true)+'</span><b>'+esc(p.name)+'</b><em class="'+(!received(p)?'fresh67':p.after?'done67':'')+'">'+tag(p)+'</em>'+
   '<span class="title67">'+esc(p.title)+'</span></button>').join('')+'</div>'+
   (pages>1?'<div class="pages67"><button data-mail67="select" data-id67="'+esc(step(-1))+'" aria-label="上一頁">'+left+'</button><b>'+ (i+1)+'　/　'+pages+'</b><button data-mail67="select" data-id67="'+esc(step(1))+'" aria-label="下一頁">'+right+'</button></div>':'')+'</nav>'
 }
 function scene(p,original){
  return '<section class="actor67"><div class="stand67">'+face(p,received(p)&&!original)+'</div>'+
   '<div class="name67"><small>'+esc(p.rank)+'　·　羈絆 '+esc(p.points)+'</small><h2>'+esc(p.name)+'</h2>'+
   '</div></section>'
 }
 function thread(p,original){
  const answered=received(p),show=answered&&!original;
  const head='<header><small>'+esc(p.source)+'</small><h2>'+esc(p.title)+'</h2>'+
   (answered?'<button data-mail67="toggle" aria-pressed="'+original+'">'+letter+(original?'看回覆':'看原信')+'</button>':'')+'</header>';
  const reply=answered?'<div class="mine67"><small>我的回覆</small><b>'+esc(p.options[p.pick])+'</b></div>':'';
  let body;
  if(!show){
   body='<div class="lines67"><p>'+esc(p.intro)+'</p><p>'+esc(p.ask)+'</p></div>'+
    (answered?reply:'<div class="choices67">'+p.options.map((text,i)=>'<button data-mail67="answer" data-option67="'+i+'"><i>'+(i?'B':'A')+'</i><b>'+esc(text)+'</b>'+right+'</button>').join('')+'</div>')
  }else{
   const tail=p.after?'<div class="return67"><small>'+flag+esc(p.result)+'<strong>'+(p.points<100?'羈絆 +3':'羈絆已滿')+'</strong></small><p>'+esc(p.after)+'</p></div>':
    '<div class="wait67"><p>'+(p.active?esc(p.name)+'會趁賽中空檔用對講機聯絡你。<br>':'')+'每場只收一封回信，最近回覆的車手優先。跑完故事正賽、車隊生涯、山路對決或車手挑戰即可。</p>'+
    '<button class="go67" data-mail67="drive">山路對決'+right+'</button></div>';
   body=reply+'<div class="lines67"><p>'+esc(p.now)+'</p></div>'+tail
  }
  return '<article class="thread67 '+(show?'sent67':'')+'" aria-live="polite">'+head+body+'</article>'
 }
 function render(root,items,selectedId,act,notice=''){
  const p=items.find(item=>item.id===selectedId)||items[0],waiting=items.filter(v=>!received(v)).length;
  const id=p?.id||'';
  let original=false;
  const header='<header class="top67"><button data-mail67="back">'+left+'返回</button><h1>車手來信</h1><span>POST RACE</span>'+
   (notice?'<strong role="status">'+esc(notice)+'</strong>':'<b>'+letter+'來信 '+items.length+'　<span>待回覆 '+waiting+'</span></b>')+'</header>';
  const cover='<div class="sky67" style="background-image:url(./assets/'+MailText67[art(id)].scene+'.webp)"></div>';
  const empty='<div class="empty67">'+letter+'<h2>還未收到來信</h2><p>車手羈絆達到 Ⅱ 階（30 點），並完成相應章節後收到來信。</p><button class="go67" data-mail67="drive">前往故事'+right+'</button></div>';
  const body=()=>'<div class="read67">'+scene(p,original)+thread(p,original)+'</div>';
  root.innerHTML=cover+header+(p?inbox(items,p)+body():empty);
  root.onclick=e=>{
   const btn=e.target.closest('button[data-mail67]');
   if(!btn||btn.disabled||!root.contains(btn))return;
   const action=btn.dataset.mail67;
   if(action==='toggle'){
    original=!original;root.querySelector('.read67').outerHTML=body();
    if(!e.detail)root.querySelector('[data-mail67="toggle"]').focus({preventScroll:true});
    return
   }
   if(action==='answer'&&(!p||received(p)))return;
   act(action,action==='select'?btn.dataset.id67:id,action==='answer'?Number(btn.dataset.option67):undefined)
  };
  root.onkeydown=e=>{
   if(!p||e.altKey||e.metaKey||e.ctrlKey||e.repeat||!['ArrowUp','ArrowDown'].includes(e.key))return;
   e.preventDefault();e.stopPropagation();
   const next=items[(items.indexOf(p)+(e.key==='ArrowDown'?1:-1)+items.length)%items.length];
   if(p!==next){
    act('select',next.id);
    root.querySelector('.people67 [aria-pressed="true"]')?.focus({preventScroll:true})
   }
  }
 }
 return {render}
})();
