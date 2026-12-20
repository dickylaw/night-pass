// 港山夜行 · Private outings. Only a completed route earns a photo.
// Replays may explore both replies, but the first ending stays in the album.
const NightDates84=(()=>{
 'use strict';
 const she=text=>['guest',text],me=text=>['sho',text],note=text=>['note',text];
 const book={
  ting:{
   name:'阿婷',title:'左邊耳機',place:'荃灣海濱',time:'18:26',set:'set3',ink:'#ffb3a5',
   invite:'帶對耳仔出嚟就得。今次唔使開車。',
   opening:[
    note('日落前，阿婷坐喺海旁張長櫈度，解緊一大團耳機線。'),
    me('畀我。呢啲結，整過線路板嘅人最叻解。'),
    she('上次拆我部收音機，剩返嗰兩粒螺絲，你搵到位裝未？'),
    note('佢將左邊耳機塞畀我。沙沙聲入面，有架車慢慢收油。'),
    me('廿四號。入二波，過德記門口個渠蓋。仲有……'),
    she('聽多兩秒。'),
    note('錄音入面，我熄咗匙。好細聲咁，有人講咗句「返嚟喇」。'),
    me('係你把聲。原來次次我駛返入去，你都仲未走。'),
    she('想錄低副偈把聲啫。呢句……剪極都剪唔走。')
   ],
   question:'佢隻手停咗喺刪除掣上面。',
   paths:[
    {answer:'留低啦。我想日日聽。',keepsake:'一聲返嚟喇',lines:[
     me('我細個放學，最鍾意一入門口就有人講呢句。'),
     she('想聽就早少少返嚟囉。我又唔係次次都得閒等你。'),
     me('咁你出去試車嗰日，我等你。'),
     note('耳機線拉得好直。我哋各自挪近咗少少，啱啱好鬆返。'),
     she('咁聽日到我返嚟。你唔好匿喺架車底呀。'),
     me('我會企喺門口。你一落車就見到我。')
    ],later:'星期五收工，我企咗喺德記門口。廿五號過渠蓋之前，阿婷已經搖低車窗，等我講嗰句。'},
    {answer:'錄埋我嗰句，先算一對。',keepsake:'第二段錄音',lines:[
     me('撳錄音呀。等我駁埋下半句。'),
     she('開始喇。三、二……'),
     me('我返嚟喇，阿婷。嗱，今日冇遲到。'),
     note('海風撞入個咪，連埋佢忍唔住嗰聲笑，一齊錄咗落去。'),
     she('衰人，講到好似我同你住埋一齊咁。'),
     me('咁你刪唔刪呀？'),
     she('……改緊個檔名咋。')
    ],later:'阿婷傳咗段錄音畀我，檔名係《我哋收工》。播到尾，仲有一秒，係佢輕輕哼緊歌。'}
   ]
  },
  man:{
   name:'嘉雯',title:'慢車頭位',place:'跑馬地電車總站',time:'22:14',set:'set6',ink:'#f19ba6',
   invite:'九個站。今晚你敢唔敢陪我坐足全程？',
   opening:[
    note('避雨嗰陣，嘉雯拉住我跑過對面馬路。我以為佢架車泊咗喺嗰邊。'),
    she('上車啦。樓上頭排，左邊嗰個位係我嘅。'),
    me('你著到咁靚，頭先請我食碗車仔麵，依家搭叮叮？'),
    she('我細個每逢考完試都咁慶祝。考第幾都好，阿媽一定同我坐足九個站。'),
    note('電車轉入彎。佢用手指，喺起霧嘅車窗畫咗兩條線。'),
    me('呢個位要貼入去，攞盡個彎心。'),
    she('傻嘅，路軌嚟㗎。你想爬頭都冇得爬。'),
    note('第八次鐘聲響起。佢拎起個袋，又擺低。'),
    she('我淨係諗到第九個站。落咗車之後，你想去邊？')
   ],
   question:'下一個站，雨仲未停。',
   paths:[
    {answer:'坐多一個站，破你紀錄。',keepsake:'第十個站',lines:[
     me('計埋下一個。我想做第一個陪你坐到第十個站嘅人。'),
     she('咁易就想留個紀錄？落車要行返轉頭㗎。'),
     me('雨有排落，你把遮夠唔夠大？'),
     note('佢打開個袋。我嗰把摺遮，原來一直擺咗喺入面。'),
     she('上個禮拜留喺我部車嗰把。借多我一晚。'),
     me('得。咁陣間逼一逼，兩個人用一把。')
    ],later:'嘉雯send咗張相過嚟。第十個站，頭排靠窗。下面一行細字寫住「紀錄保持者，幾時再嚟？」'},
    {answer:'落車行返去，帶我認路。',keepsake:'沿軌道返去',lines:[
     me('頭先一路聽你講嘢，啲街名我一個都冇記住。'),
     she('咁你記得啲咩？'),
     me('你食車仔麵一定要加甜豉油。仲有，你最鍾意嗰張凳甩咗浸油。'),
     note('佢伸手抹走玻璃上面兩條線，畫咗個細細嘅箭嘴。'),
     she('嗰條巷行出去有間糖水舖。兩個人叫一碗，啱啱好。'),
     me('帶路，嘉雯。我跟住你。')
    ],later:'再過海嗰日，我由糖水舖行返去總站。未開口，嘉雯已經側身畀我上樓梯，自己就坐咗喺我隔籬。'}
   ]
  },
  snow:{
   name:'藍雪',title:'一比六十四',place:'葵涌工廈天台',time:'17:48',set:'set5',ink:'#99e8e0',
   invite:'幫我驗架新車。唔准拎工具，拎兩罐汽水上嚟。',
   opening:[
    note('工場執得乾乾淨淨。阿雪托住個餅罐，踢開咗天台道門。'),
    she('行慢啲呀，架車仲未裝安全帶。'),
    me('架車？個罐我食完餅先尋日畀你喎。'),
    note('佢揭開個蓋。海邊啲吊機一格格咁郁，罐入面架紅車仲細過我隻手掌。'),
    me('左邊頭沙板嗰撻凹，你都整埋出嚟？'),
    she('嗰撻係我第一次幫你推車，頂到落工具櫃。抹走佢，我咪冇份囉。'),
    me('車底磨到咁滑，做咩留低一格冇上油？'),
    she('想刻個名。但我整咗咁多架車，從來冇試過簽名。')
   ],
   question:'阿雪遞咗支刻針過嚟。',
   paths:[
    {answer:'刻你個名。呢架係頭版。',keepsake:'藍雪製造',lines:[
     me('藍雪製造，零零一號。唔該借個位畀我落訂。'),
     she('落咩訂？呢架送畀你㗎！'),
     me('訂你下一架。我鍾意你整嘅嘢，想儲齊一套。'),
     note('刻到個「雪」字最後一劃，佢隻手先至停咗震。'),
     she('零零二號你要等。我要整架自己想揸嘅。'),
     me('預我一份。幫你推車嗰陣，我會望清楚個櫃。')
    ],later:'葵涌工場多咗個細玻璃櫃。第一格借咗我架車擺，下面有張卡，正正經經寫住「模型師　藍雪」。'},
    {answer:'一人刻一邊，湊成個廿四。',keepsake:'歪咗嘅四字',lines:[
     me('我刻個四字，你落前面嗰個二字。'),
     she('你對手淨係識揸軚，刻針唔係咁揸㗎！'),
     note('佢捉住我隻手，喺車底慢慢劃。最後嗰一下，我都係刻歪咗。'),
     me('磨走佢，再嚟一次？'),
     she('唔磨。你頭先都認得我嗰撻凹啦。'),
     me('咁以後我有嘢整壞，可以打畀你？'),
     she('冇嘢壞，都可以打㗎。')
    ],later:'我打畀阿雪，話架車冇事。電話嗰邊靜咗一陣，跟住聽到汽水開罐聲。「上嚟天台，我買咗兩罐。」'}
   ]
  },
  viv:{
   name:'Vivienne',title:'脆邊要留低',place:'中環斜路',time:'21:05',set:'pass0',ink:'#efc3e7',
   invite:'今晚我哋張枱取消咗。喺斜路等我，空肚嚟。',
   opening:[
    note('沈小姐喺半山條斜路停低，除咗對高踭鞋，用手指勾住。'),
    she('今晚個飯局，四個人同我講過「辛苦晒」，冇一個問過我食咗飯未。'),
    me('咁，沈小姐，食咗飯未呀？'),
    she('我覆你嗰陣仲未。依家要睇你排隊排得幾快。'),
    note('街角吹出一陣牛油香。佢企喺雞蛋仔檔前面，熟口熟面咁嗌咗聲「芬姨」。'),
    me('乜你平時都會落嚟食？'),
    she('以前阿媽放工遲，芬姨會留低啲脆邊畀我。依家佢仲記得我。'),
    note('紙袋傳到我手上。入面有一底熱辣辣嘅雞蛋仔，仲有一包碎邊。'),
    she('阿翔，今晚你可唔可以試吓，唔好叫我沈小姐？')
   ],
   question:'芬姨笑住問我，邊個埋單。',
   paths:[
    {answer:'詠詩，呢餐我請。',keepsake:'芬姨張紙袋',lines:[
     me('芬姨，詠詩嗰份計埋我度。下星期我哋再嚟。'),
     she('你問過我下星期得閒未？'),
     me('未。你條斜路咁長，我打算行到落去先問。'),
     note('佢擰轉身背住我。我以為佢嬲，一行近就聽到佢笑。'),
     she('我下星期四得。仲有，唔使等行到落去先拖我。'),
     me('咁對高踭鞋交畀我。你騰隻手出嚟。')
    ],later:'星期四夜晚九點，芬姨一見到我就攞咗兩個紙袋。詠詩企喺我身後，伸隻手過嚟，今次佢對鞋好好哋著喺腳上面。'},
    {answer:'芬姨，佢細個叫咩名？',keepsake:'阿詩嘅脆邊',lines:[
     note('芬姨冇答我，淨係將一包脆邊塞落佢手度。「阿詩，下次帶多件衫。」'),
     me('阿詩，俾我試一塊吖。'),
     she('咁多年，仲會咁叫我嘅，淨係得返佢一個。'),
     me('如果你唔介意，聽日開始可以多一個。'),
     note('佢揀咗最脆嗰塊畀我。指尖沾住兩粒碎，冇縮返去。'),
     she('點解要等到聽日？')
    ],later:'凌晨，電話多咗個新名。「阿詩」傳嚟一段錄音，淨係得三下咔嚓聲。我一聽就知佢又喺斜路等緊我。'}
   ]
  },
  fish:{
   name:'小魚',title:'快門之前',place:'大美督堤壩',time:'05:52',set:'pass7',ink:'#cebdff',
   invite:'聽朝日出之前，陪我影一張相。部車留喺德記。',
   opening:[
    note('小魚由暗房拎咗本簿出嚟。每一頁都係人，唯獨影相嗰個，搵極都搵唔到。'),
    me('你張相呢？'),
    she('有呀。第二十頁，隔籬架車塊倒後鏡。'),
    me('得半隻眼咋喎。'),
    note('行到大美督，天未光晒。小魚將隻腳架調低，對正堤壩邊兩條白線。'),
    she('成日幫人影，其實我自己一望住個鏡頭，就唔知對手擺邊。'),
    me('部機自己影得㗎嘛。幾多秒？'),
    she('十秒。嗰段時間，你可唔可以……幫我諗辦法？')
   ],
   question:'自拍掣撳咗落去。紅燈開始閃。',
   paths:[
    {answer:'望住我，數錯都照數。',keepsake:'兩次三秒',lines:[
     me('望呢邊！十、九、八、七、六、五、四、三、三……'),
     she('三咗兩次呀！你考車牌邊個教你數拍子㗎？'),
     note('喀嚓。風將佢把頭髮吹亂晒，兩隻手忙住撥開啲頭髮，笑到見牙唔見眼。'),
     she('慘喇，我肯定個樣好傻。'),
     me('我頭先都掛住望你。張相應該有兩個傻人。'),
     she('咁就沖兩張。一人一張，唔准剪開。')
    ],later:'新相簿第一頁有張合照。小魚用簽名筆畫咗兩個「三」字，寫住「唔記得望鏡頭嗰日」。'},
    {answer:'手畀我。我都有啲驚鏡頭。',keepsake:'手心嘅溫度',lines:[
     me('我哋試吓捉住對方。捉實啲，隻手就唔會震。'),
     she('你隻手咁暖，啱啱係咪買咗罐熱咖啡？'),
     me('係呀。喺你部相機袋側邊，畀你㗎。'),
     note('快門聲響咗。佢行咗半步去拎咖啡，又行返轉頭。'),
     she('我有兩隻手，一隻拎咖啡就夠。'),
     me('咁另一隻，我幫你暖住先。')
    ],later:'嗰張相沖出嚟，腳架斜咗，地平線歪晒。小魚話唯一唔捨得裁嘅，係最底嗰對拖住嘅手。'}
   ]
  },
  lam:{
   name:'程若琳',title:'唱片嘅另一面',place:'中環樓上唱片舖',time:'16:33',set:'sunday607',ink:'#97e2c3',
   invite:'今日夜渡遲開。三點半飲茶，跟住陪我去揀隻碟。',
   opening:[
    note('琳姐喺茶餐廳張單背面畫咗個地圖。上到四樓，隔住道門聽到有人吹緊色士風。'),
    she('細聲講嘢呀。老闆坐喺度錄緊條針有冇雜音。'),
    me('成間舖最嘈係你對鞋喎。'),
    she('噓。搵到喇。呢隻碟擺咗喺我張清單足足七年。'),
    me('老豆以前鍾意聽㗎？'),
    note('佢將個金色樂手嘅封套反轉，指住最尾嗰首歌。個名得兩個字，叫《落場》。'),
    she('以前每次有人嚟搵我，開口都係問你老豆。阿翔，你今日想問我啲咩？'),
    me('……我想知，你自己鍾意聽邊首。'),
    she('你肯坐低陪我聽，我先話你知。')
   ],
   question:'老闆留低一對耳筒，仲有兩張摺凳。',
   paths:[
    {answer:'由第一首開始，你慢慢講。',keepsake:'完整嘅一面',lines:[
     me('我有時間。想聽吓你點解會鍾意呢隻碟。'),
     she('第一首係我第一次出糧嗰晚，借人哋個場放嘅。嗰陣夜渡連張凳都未有。'),
     note('唱針過咗兩段靜音，佢仍然講緊當年點樣自己扛張吧枱上樓。'),
     me('咁《落場》呢？'),
     she('係我第一晚做老闆，收舖嗰陣放嘅。今晚收咗舖，你帶隻碟上嚟。'),
     me('得。今次我搬凳，你揀歌。')
    ],later:'夜渡收舖之後，多咗半個鐘唔熄燈。冇人落單，若琳坐喺吧枱外面，輪到我斟水畀佢。'},
    {answer:'播《落場》啦。請你跳隻舞。',keepsake:'半步慢拍',lines:[
     she('喺唱片舖？你知唔知自己踩拍子有幾差㗎？'),
     me('咁你教我。頭先一路上樓梯，我都係跟住你對鞋把聲。'),
     note('老闆望咗我哋一眼，笑笑口將耳筒拔走。細喇叭傳出四下鼓聲。'),
     she('先退半步。唔好諗住搶先，等我行過嚟。'),
     me('咁樣？'),
     she('係。阿翔，你啱啱終於望住我喇。')
    ],later:'櫃桶入面多咗張唱片舖收據，背面寫住「星期三，第二堂」。落款冇個姐字，淨係兩個字，若琳。'}
   ]
  }
 };
 const ids=Object.keys(book);
 const has=(a,k)=>Object.prototype.hasOwnProperty.call(a,k);
 const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 function normalise(value){
  const rows={};
  if(!value||typeof value!=='object'||Array.isArray(value))return rows;
  for(const id of ids)if(has(value,id)&&(value[id]===0||value[id]===1))rows[id]=value[id];
  return rows
 }
 let host={read:()=>({}),done:()=>-1,tap:()=>{}},active=null;
 const connect=api=>{host={...host,...api}};
 const read=()=>normalise(host.read());
 const eligible=p=>!!p?.met&&ids.includes(p.id);
 // In Ting's photograph Sho wears the jacket earned from her side story.
 function ready(p,people){
  return !!(eligible(p)&&p.level>=4&&p.wardrobe81?.date&&
   (p.id!=='ting'||people?.find(row=>row.id==='sho')?.wardrobe81?.date))
 }
 function status(p,people){
  return !ready(p,people)?'locked':has(read(),p.id)?'kept':'ready'
 }
 // These six plates belong to completed dates. Replaying, previewing,
 // or importing an unmet choice must never expose a locked URL.
 const plates91={
  ting:['馬灣踏浪','平時成日追住我架車，今日落水追吓我吖！'],
  man:['尾班天星','仲趕得切尾班船。不過，你想唔想陪我行多陣？'],
  snow:['一比一','上次送你嗰架係一比六十四，今次呢身水就一比一喇！'],
  viv:['留低個日落','叫我阿詩啦。呢個日落，我淨係想同你睇。'],
  fish:['今次到你影','唔使睇住個觀景器啦。最後嗰朵煙花，陪我一齊睇。'],
  lam:['打烊後的第一首歌','今晚唔收歌紙。你坐近啲，我彈畀你一個人聽。']
 };
 function special91(p,people){
  if(status(p,people)!=='kept')return null;
  const [title,caption]=plates91[p.id];
  return {title,caption,src:'./assets/np91/'+p.id+'.webp',layers:[],open:true,limited:true,special91:true}
 }
 const labels={locked:'約會條件',ready:'私人約會',kept:'約會相簿'};
 function entry(p,people){
  if(!eligible(p))return '';
  const tag=status(p,people);
  return '<button type="button" data-date84 data-status84="'+tag+'">'+labels[tag]+'</button>'
 }
 function back(){
  if(!active)return false;
  if(!active.box.isConnected){active=null;return false}
  active.goBack();
  return true
 }
 const button=(what,label,style='')=>'<button type="button" data-do84="'+what+'" class="'+style+'">'+label+'</button>';
 const two=n=>String(n).padStart(2,'0');
 const cg=id=>'./assets/np85/date-'+id+'.webp';
 const portrait=(id,look)=>'<img alt="" draggable="false" class="actor84 '+(id==='sho'?'sho84 '+look:'guest84')+
   '" src="./assets/np80/dialogue/'+id+'/'+look+'.webp">';
 const photo=(id,src=cg(id))=>'<div class="still84" style="--cg:url('+src+')"><img draggable="false" src="'+src+'" alt="'+
  book[id].name+' · '+book[id].place+'"></div>';
 const header=(title,extra='')=>'<header>'+button('back','‹　返回')+'<span>'+title+'</span>'+extra+'</header>';
 function open(root,people,chosen){
  if(!root?.isConnected||!Array.isArray(people)||active?.box.isConnected)return false;
  const find=id=>people.find(row=>row.id===id);
  const p=find(chosen?.id);
  if(!eligible(p))return false;
  const id=p.id,story=book[id],canPlay=ready(p,people),wasInert=root.inert;
  const origin=document.activeElement,box=document.createElement('section');
  const save=read();
  let special=false;
  let screen='',at=0,pick=null,filmId=id,displayed=null,fromShelf=false,hidden=false;
  box.id='date84';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
  box.setAttribute('aria-label','私人約會');box.tabIndex=-1;
  root.after(box);root.inert=true;
  active={box,goBack};
  const shown=key=>has(save,key)&&ready(find(key),people);
  const count=()=>ids.filter(shown).length+' / '+ids.length;
  const set=()=>'<div class="set84" style="background-image:url(./assets/'+story.set+'.webp)"></div>';
  function render(view,markup,key=id){
   screen=view;
   box.dataset.screen84=view;
   box.style.setProperty('--ink',book[key].ink);
   box.innerHTML=markup;
   box.focus({preventScroll:true})
  }
  function close(){
   active=null;box.remove();root.inert=wasInert;
   const btn=root.querySelector('[data-date84]');
   if(btn){
    const tag=status(p,people);
    btn.dataset.status84=tag;btn.textContent=labels[tag]
   }
   (btn||origin)?.focus({preventScroll:true})
  }
  function goBack(){
   if(hidden)return toggle();
   if(screen==='invite')return close();
   if(screen==='memory'&&fromShelf)return shelf();
   invite()
  }
  function invite(){
   const earned=shown(id);
   const hint=!canPlay?
    '<ul><li>'+(p.level>=4?'✓':'○')+'　羈絆 Ⅳ　'+Math.min(p.points,90)+' / 90</li>'+
    '<li>'+(p.wardrobe81?.date?'✓':'○')+'　'+esc(p.wardrobe81?.date?'第三套造型已解鎖':p.wardrobe81?.dateHint)+'</li>'+
    (id==='ting'&&!find('sho')?.wardrobe81?.date?'<li>○　阿翔　'+esc(find('sho')?.wardrobe81?.dateHint)+'</li>':'')+'</ul>'+
    (p.level<4&&p.next?'<p>'+esc(p.next)+'</p>':''):
    '<div class="place84">'+story.time+'　'+story.place+'</div><p>「'+story.invite+'」</p>';
   const resume=canPlay&&(at>0||pick!==null);
   const actions=(resume?button('resume','接住睇','hot84'):'')+
    (canPlay?button('start',resume?'由頭開始':earned?'重溫約會':'赴約　›',resume?'':'hot84'):'')+
    button('shelf','相簿　'+count());
   render('invite',set()+portrait(id,canPlay?'casual':'hero')+header('私人約會')+
    '<article><small>'+story.name+'　／　'+(canPlay?(earned?'已收藏':'邀請'):'解鎖條件')+'</small>'+
    '<h2>'+(canPlay?story.title:'等你收車')+'</h2>'+hint+'<footer>'+actions+'</footer></article>')
  }
  function play(){
   const opening=pick===null,lines=opening?story.opening:story.paths[pick].lines;
   const choice=opening&&at===lines.length;
   const end=!opening&&at===lines.length-1;
   const nav=(opening?'':button('hide','看全圖'))+(at>0||!opening?button('prev','上一句'):'');
   const scene=opening?set()+portrait('sho',id==='ting'?'casual':'hero')+portrait(id,'casual'):photo(id);
   const title=story.title+'　'+(choice?'回應':two(at+1)+' / '+two(lines.length));
   if(choice){
    const options=story.paths.map((path,i)=>button('pick'+i,path.answer+(save[id]===i?'　✓':''))).join('');
    const tip=shown(id)?'✓　初次選擇已保留，重溫不會改寫後記。':'初次完成時的選擇會決定後記。';
    render('choice',scene+header(title,nav)+'<article><p>'+story.question+'</p>'+options+'<small>'+tip+'</small></article>');
    return
   }
   const [who,line]=lines[at];
   const name=who==='guest'?story.name:who==='sho'?'阿翔':story.place;
   const cue=end?(shown(id)?'返回回憶':'收藏照片'):'下一句';
   const copy='<span class="line84"><strong>'+name+'</strong><span>'+line+'</span><small>'+cue+'　›</small></span>';
   box.dataset.speaker84=who;
   render('play',scene+button('next',copy,'advance84')+header(title,nav))
  }
  function advance(){
   if(pick!==null&&at===story.paths[pick].lines.length-1){
    if(!shown(id)){
     const current=read();
     if(!has(current,id))host.write({...current,[id]:pick});
     save[id]=current[id]??pick
    }
    const ending=pick;
    at=0;pick=null;
    memory(id,false,ending);return
   }
   at++;play()
  }
  function prev(){
   if(at>0)at--;
   else if(pick!==null){pick=null;at=story.opening.length}
   else return;
   play()
  }
  function shelf(){
   const tiles=ids.map((key,i)=>{
    const data=book[key],name=find(key)?.met?data.name:'未結識';
    const tag='<small>'+two(i+1)+'</small>';
    return shown(key)?button('photo-'+key,'<img draggable="false" alt="" src="'+cg(key)+'">'+tag+
      '<b>'+data.name+'　'+data.title+'</b>'):
     '<div>'+tag+'<b>'+name+'　未收藏</b></div>'
   }).join('');
   render('album',header('約會相簿　'+count())+'<div class="grid84">'+tiles+'</div>')
  }
  function memory(key,album,ending=save[key],showExtra=false){
   if(!shown(key))return;
   filmId=key;displayed=ending;fromShelf=album;
   const plate=special91(find(key),people);
   special=!!(showExtra&&plate);
   if(special){
    render('memory',photo(key,plate.src)+header('約會別冊',button('swap','約會原相')+button('hide','看全圖'))+
     '<article><small>'+book[key].name+'　／　限定</small><h2>'+plate.title+'</h2><p>「'+plate.caption+'」</p><footer>'+
     button('back',album?'返回相簿':'完成','hot84')+'</footer></article>',key);
    return
   }
   const a=book[key],kept=a.paths[save[key]],alt=ending!==save[key];
   const after=host.done()>=21;
   const heading=alt?'重溫 · '+a.paths[ending].keepsake+'　／　保留初次後記':a.name+'　／　'+a.place;
   const open=after?'後記　'+kept.keepsake:kept.keepsake;
   const body=after?kept.later:'「'+kept.answer+'」　完成 CH.21 後，返嚟睇埋我哋嘅後記。';
   render('memory',photo(key)+header(a.title,(plate?button('swap','限定寫真','foil91'):'')+button('hide','看全圖'))+
    '<article><small>'+heading+'</small><h2>'+open+'</h2><p>'+body+'</p><footer>'+
    (album?'':button('shelf','約會相簿'))+button('back',album?'返回相簿':'完成','hot84')+'</footer></article>',key)
  }
  function toggle(){
   if(hidden){
    hidden=false;
    if(screen==='play')play();else memory(filmId,fromShelf,displayed,special);
    return
   }
   if(screen!=='memory'&&(screen!=='play'||pick===null))return;
   hidden=true;
   const key=screen==='play'?id:filmId;
   box.dataset.screen84='full';
   box.innerHTML=button('hide',photo(key,screen==='memory'&&special?special91(find(key),people)?.src:undefined),'full84');
   box.querySelector('button').setAttribute('aria-label','顯示文字');
   box.focus({preventScroll:true})
  }
  function act(what){
   if(!box.isConnected||active?.box!==box)return;
   host.tap();
   if(what==='back')return goBack();
   if(what==='hide')return toggle();
   if(hidden)return;
   if(screen==='memory'&&what==='swap')return memory(filmId,fromShelf,displayed,!special);
   if(screen==='invite'||screen==='memory'){
    if(what==='shelf')return shelf();
    if(canPlay&&screen==='invite'){
     if(what==='start'){at=0;pick=null;play()}
     if(what==='resume')play()
    }
   }else if(screen==='album'){
    if(what.startsWith('photo-'))memory(what.slice(6),true)
   }else if(canPlay){
    if(what==='prev')return prev();
    if(screen==='play'&&what==='next')return advance();
    if(screen==='choice'&&(what==='pick0'||what==='pick1')){
     pick=what==='pick0'?0:1;at=0;play()
    }
   }
  }
  box.onclick=e=>{
   e.stopPropagation();
   const target=e.target.closest('[data-do84]');
   if(target&&box.contains(target))act(target.dataset.do84)
  };
  box.onkeydown=e=>{
   e.stopPropagation();
   if(e.key==='Tab'){
    const all=Array.from(box.querySelectorAll('button'));
    const index=all.indexOf(document.activeElement);
    e.preventDefault();
    all[(index+(e.shiftKey?(index<0?0:-1):1)+all.length)%all.length]?.focus();
    return
   }
   let action;
   if(e.key==='Escape')action='back';
   else if((e.key==='Enter'||e.key===' ')&&e.target===box)action=hidden?'hide':screen==='play'?'next':'';
   else if(!hidden&&e.key==='ArrowLeft'&&(screen==='play'||screen==='choice'))action='prev';
   else if(!hidden&&e.key==='ArrowRight'&&screen==='play')action='next';
   if(action){e.preventDefault();if(!e.repeat)act(action)}
  };
  invite();
  return true
 }
 return {connect,normalise,entry,open,back,ready,special91,ids:ids.slice()}
})();
