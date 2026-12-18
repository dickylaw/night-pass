// 港山夜行 R45 · 人物手帳。Rebuild from the real saves, never from a scene
// preview or a notification. Keys are stable across resumed and repeated races.
const NightBonds = (() => {
 const src = id => './assets/'+id+'.webp';
 const levels = [0,1,30,60,90];
 const stage = n => n>=90?4:n>=60?3:n>=30?2:n>0?1:0;
 const ranks = ['未相識','相識','熟絡','信任'];
 // id, season, name, role, relation, final rank, portrait, bio, voice, prints
 // Portrait artwork is transparent. Wide photos and inserts are shown uncropped.
 const cast = [
  ['ting',1,'阿婷','德記車房 · 25 號','青梅竹馬','默契拍檔','ting6',
   '陪媽媽去德記換呔，翌日就揹着書包等開門。由遞工具到自己落場，最熟悉阿翔每個彎的走線。',
   '你慢慢嚟。我喺盞黃燈下面等你。',
   [[1,'ting8','廿五號','跑快一秒，好唔好？我哋一人半秒。'],
    [2,'meeting43','山腳見','嚟到又唔出聲。頭先喺對講機咁多嘢講嘅？'],
    [3,'ins1','副駕那邊','條毛巾借多陣。聽日攞返嚟，有藉口再見你吖嘛。'],
    [4,'ting45','石澳的黃昏','架車泊喺度啦。今次我想同你行慢啲。'],
    [4,'ting53','雨後頭啖茶','你真係嚟咗。窗邊張枱，我留咗你個位。']]],
  ['de',1,'德叔','德記車房 · 師傅','看着你長大的長輩','一家人','de0',
   '和阿翔爸爸合夥開了德記。教人時嘴硬，一轉身卻早已把你需要的工具放在手邊。',
   '嚟到就好。洗咗手先，開飯喇。',
   [[1,'de2','開舖','你話想學整車？聽朝七點，唔好遲到。'],
    [2,'ins8','錄音帶','個掣有啲緊。你細個成日撳，仲記唔記得？'],
    [3,'de1','試咪','得喇得喇，兩個都聽到喇。'],
    [4,'garage44','晨光','唔使咁快熄燈。坐多陣先啦。']]],
  ['wen',1,'嘉雯','車會 · 賽事統籌','每一站的聯絡人','老朋友','wen0',
   '驗車、改名單、報時間，對講機裏總有她的聲音。誰還沒回到終點，她比計時員更清楚。',
   '最緊要齊人。你哋返到嚟，我先收工。',
   [[1,'wen2','頻道接通','廿四號，收到就應一聲。'],
    [2,'pass4','夜更','你哋話緊張？張名單改咗三次，我仲緊張啦。'],
    [3,'wen1','確認收妥','得，收咗你張表。今次兩個名都喺度。'],
    [4,'wen45','今晚收工','杯凍檸茶終於唔使飲到啲冰溶晒。陪我坐陣吖。']]],
  ['ken',1,'阿健','東峰 · 23 號','雙人組對手','宿敵','ken43',
   '三年前在起步區等過德記的兩部車。阿健看重每一毫秒，也只想贏一場對手齊人的比賽。',
   '你同阿婷兩個都嚟，我先跑得過癮㗎。',
   [[1,'ken43','東峰廿三','阿翔！今次兩架都嚟吖嘛？'],
    [3,'prologue34-2','驗車區','嗰年等咗咁耐，估唔到張表仲喺我度。'],
    [4,'pass2','再約一場','影低張成績表先。下次，齊人再跑。']]],
  ['zhuo',2,'卓仔','晨光車會 · 領隊','工位之爭的對手','惺惺相惜','zhuo0',
   '帶着兩個放學才有空的徒弟。嘴上說不會讓賽，一聽見有人趕不及，卻會主動申請延期。',
   '最緊要個個有得跑，贏先贏得開心。',
   [[1,'zhuo2','三號工位','今次我唔會讓㗎。你都係呀。'],
    [2,'zhuo1','兩個徒弟','收舖嗰陣，佢哋都未放學。'],
    [4,'ins3','看日出','翔哥，望左邊。啱啱好，冇遲到。']]],
  ['luo',2,'阿洛','車會 · 車手','隨傳隨到的幫手','可靠老友','luo0',
   '有甚麼搬不動、找不到，大家都會打給他。說好只是來幫忙，回頭就看見他也在起步線。',
   '你問有冇帶齊？等我開車尾箱睇多次先。',
   [[1,'luo0','集合前','我到喇。過嚟幫我抬一抬吖。'],
    [3,'luo1','有我在','好彩有我喺度啫。少咗嘢？等我搵。'],
    [4,'pass0','夜更之後','今晚唔使趕。喺度睇多陣夜景先。']]],
  ['qing',2,'晴姐','車會 · 車手','帶女兒來車會的朋友','知心車友','qing0',
   '落場前總會先安頓好女兒。小朋友的問題，她認真聽完，常常帶着答案回來再問一次。',
   '我個女有嘢問你。嗱，唔准笑佢呀。',
   [[1,'qing2','場邊','把遮畀我個女啦，我同你跑。'],
    [3,'qing1','小小車迷','佢話下次要親口問你，唔使我幫佢問喎。'],
    [4,'qing45','雨停開場','飛買咗喇。你揀戲，我揀位，今次唔坐頭行。']]],
  ['sen',2,'森哥','清水灣 · 車手','教你怎樣教人的對手','亦師亦友','sen0',
   '不急着替人下判斷。比起問你快了幾秒，他更想聽你把剛才那個彎說清楚。',
   '當我未揸過車。頭先嗰隻彎，你點教我呀？',
   [[1,'sen0','試堂','留返啖氣先。跑完先慢慢講。'],
    [3,'sen1','覆盤','講得出自己心急，已經好過淨係記得個時間。'],
    [4,'set5','課後','張櫈搬埋嚟。今堂你教，我聽。']]],
  ['qian',2,'阿謙','山頂道 · 車手','試車對手','練車拍檔','qian0',
   '對手只要在後鏡多看他一眼，他就知道自己有機會。收車之後，卻樂意把心得逐一說出來。',
   '頭先你望咗幾多次鏡？我數到㗎。',
   [[1,'qian0','準備驗車','兩位教練，收埋份筆記先。'],
    [3,'qian1','跟車','你啱啱守嗰個位，我返去都想試吓。'],
    [4,'ins0','後鏡','下一轉我行頭，試吓畀你跟返。']]],
  ['qiao',2,'小喬','夜更車手 · 攝影愛好者','等她收工的朋友','知心車友','qiao0',
   '九點半收工，換件衫就往起步區趕。帶着相機時最喜歡拍大家還沒擺好姿勢的那一刻。',
   '等陣，唔好望鏡頭。頭先咁笑咪幾好！',
   [[1,'qiao0','趕到','我喺度！等我抖順啖氣先。'],
    [3,'qiao1','影多張','呢張唔准刪。你唔知自己笑得幾開心。'],
    [4,'qiao45','收工宵夜','我留咗最脆嗰邊畀你。快啲食啦，凍咗唔好食㗎。']]],
  ['xi',3,'阿熙','鹿頸 · 車手','畢業賽的頭位對手','快門老友','xi0',
   '起步前最怕等，到了終點卻會回頭找相機。德叔拍了一整卷相，他只想知道自己有沒有入鏡。',
   '喂，德叔頭先影到我未呀？',
   [[1,'xi0','鹿頸集合','你仲傾？我等到隻腳都攰喇。'],
    [3,'xi1','過線','我知喇。下次過線我要望住德叔。'],
    [4,'set7','放學後','行先啦，我喺門口等埋班同學。']]],
  ['jia',3,'家琪','大潭 · 車手','替你保管工具的朋友','風雨拍檔','jia0',
   '舊舖搬遷時替阿翔收起德叔送的工具箱。哪個抽屜少了一把士巴拿，她一眼就看得出。',
   '個箱一直喺我度，等緊你拎返去開工。',
   [[1,'jia0','大潭夜雨','執舊舖嗰陣，你托我收好㗎。'],
    [3,'jia1','雨褸口袋','我幫你收好咗喇。啲相濕咗就救唔返㗎。'],
    [4,'jia45','放晴那班船','呢邊呀！上層窗口位，我幫你霸咗喇。']]],
  ['pei',3,'培叔','德記故交 · 車手','認識你爸爸的老朋友','忘年之交','pei0',
   '和阿翔爸爸相識多年，車房裏的小事記得比相簿還清楚。要他講當年的事，先得陪他跑一場。',
   '你六歲嗰年呀？坐低先，有排講呀。',
   [[1,'pei0','早餐聚會','飲啖茶未呀？我叫多籠燒賣。'],
    [3,'pei1','記起來了','細個一影相就喊。你話我點會唔記得？'],
    [4,'set15','翻舊相','呢張你攞返去啦。你爸爸當年晒多咗一份。']]],
  ['xiang',1,'阿翔','德記車房 · 24 號','你的故事','傳承','xiang0',
   '在荃灣德記車房長大，放學就跑到舖頭幫忙。坐進爸爸留下的車，有些話才慢慢懂得怎樣開口。',
   '細個填手冊，屋企電話嗰欄，我填咗德記個號碼。',
   [[1,'xiang0','廿四號','我喺德記大㗎。細個放學，成日嚟呢度。'],
    [2,'xiang5','重新上路','原來，真係仲記得點行呢條路。'],
    [3,'xiang1','回來了','今次我冇走先。'],
    [4,'set9','畢業相','今次影齊人喇。嚟，睇吓你企咗喺邊。']]]
 ];
 const pathSlots = [[0],[1,2],[3],[4,5],[6]];
 const picked = n => n===0 || n===1;
 const ended = s => Array.isArray(s?.album) && s.album.some(n=>[0,1,2].includes(n)) &&
  (s.phase==='credit' || s.seen29===true || s.phase!=='epilogue' || s.album.length>1);
 const bit = n => 1<<n;
 // A new playthrough discards its predecessor's path. Preserve only which
 // opponents were actually met, best outcomes, and the two spoken answers.
 // The album alone cannot identify which optional route a legacy player took.
 function sanitizeTrail(slot){
  const t=slot?.trail45;
  if(!t||!ended(slot))return;
  const {met,won,clean,reply,face}=t;
  if(![met,won,clean,reply,face].every(n=>Number.isInteger(n)&&n>=0&&n<=127)
   ||reply>3||face>3||(won&~met)||(clean&~met)
   ||!pathSlots.every(ids=>ids.some(id=>met&bit(id))))return;
  return {met,won,clean,reply,face}
 }
 function trail(slot){
  const t=sanitizeTrail(slot)||{met:0,won:0,clean:0,reply:0,face:0};
  const path=slot?.path,runs=slot?.runs;
  if(!Array.isArray(path)||!Array.isArray(runs))return t;
  for(let i=0;i<Math.min(runs.length,5);i++){
   const id=path[i],r=runs[i];
   if(!pathSlots[i].includes(id)||!r||typeof r.win!=='boolean'||!(r.time>0)||!Number.isFinite(r.time))break;
   t.met|=bit(id);
   if(r.win)t.won|=bit(id);
   if(r.clean===true||r.clean===undefined&&r.hits===0)t.clean|=bit(id)
  }
  for(const key of ['reply','face']){
   const val=slot.dialogue30?.[key];
   if(picked(val)&&(key==='reply'||path[4]===6))t[key]|=bit(val)
  }
  return t
 }
 function season(slot){
  const t=trail(slot),done=ended(slot);
  const last=slot?.path?.at(-1),prior=sanitizeTrail(slot);
  // A committed fork already records which driver the player sought out.
  // Mandatory entrants appear only when their pre-race scene is complete.
  const now=slot?.phase==='race'||slot?.phase==='before'&&[1,2,4,5].includes(last)?last:null;
  const completed=id=>done&&(!!(prior?.met&bit(id))||slot.phase==='credit'&&slot.path?.includes(id)
    ||[0,3,6].includes(id));
  // Mandatory races can also be recovered for an old completed playthrough.
  const ran=id=>!!(t.met&bit(id))||done&&[0,3,6].includes(id);
  return {t,done,ran,completed,won:id=>!!(t.won&bit(id)),clean:id=>!!(t.clean&bit(id)),
    met:id=>ran(id)||now===id,now,slot}
 }
 const roads = [
  // season, scene ID, character, meeting, race won, race lost, follow-up
  [2,1,'luo','選擇去山頂找阿洛','山頂道領先阿洛','山頂道跟阿洛跑完全程','帶着工具到清水灣'],
  [2,2,'qing','選擇冒雨去見晴姐','雨戰先過終點','冒雨陪晴姐跑到終點','帶着第一堂的題目到清水灣'],
  [2,3,'sen','答應森哥跑完再講解','清水灣守住領先','在清水灣跟森哥學了一課','把試車心得帶到夜更'],
  [2,4,'qian','選擇山頂道試車','守住阿謙的追擊','記住被阿謙超前的一刻','帶着筆記出戰決賽'],
  [2,5,'qiao','選擇等小喬收工','過線後等小喬回來','等到小喬，也跑完整場','決賽再聚，彼此打氣'],
  [3,0,'xi','鹿頸遇上阿熙','在鹿頸搶先過線','在鹿頸跑到德叔鏡頭前','繼續找尋舊相'],
  [3,1,'jia','選擇到大潭找家琪','大潭守住領先，接回舊相','雨裏跑完大潭道','帶着舊相去找培叔'],
  [3,2,'qiao','選擇找小喬談舊相','在黃泥涌峽搶先過線','抵達終點，讓小喬拍照','帶着線索找培叔'],
  [3,3,'pei','陪培叔跑一場換個故事','東涌一役勝過培叔','跟培叔一起跑到終點','為德叔安排拍照位置'],
  [3,4,'luo','選擇找阿洛試腳架','先過線，回頭幫忙','到終點幫忙裝好腳架','把腳架帶到畢業賽'],
  [3,5,'qing','選擇找晴姐商量企位','贏得一次提問機會','在雨中一起完賽','把後排空位留到最後']
 ];
 function list(save,second,third){
  const first=save||{},clears=first.clears||{},c=first.choices||{},mark=first.mark30;
  let n=0;
  while(n<7){
   const race=clears[n];
   if(!race||![race.geo9Time,race.geo10Time].some(Number.isFinite)&&typeof race.won!=='boolean')break;
   n++
  }
  const finished=n===7&&first.end===true;
  const s2=season(finished?second:null),s3=season(s2.done?third:null);
  const won=i=>n>=i&&(clears[i-1]?.won===true||clears[i-1]?.won45===true);
  const team=first.team30;
  const tied=team&&[team.xiang,team.ting,team.goal].every(Number.isFinite)&&team.goal>0&&team.xiang+team.ting===team.goal;
  // Archive the best score for art, but tell the latest team result.
  const outcome=n<7?'':tied?'draw':clears[6].won===true?'win':clears[6].won===false?'loss':'unknown';
  const played=i=>n>=i;
  const heading=i=>played(i)||n===i-1&&mark?.index===n&&['pre','grid'].includes(mark.part);
  const seen=f=>heading(1)||mark?.part==='prologue'&&mark.frame>=f;
  const progress=Object.fromEntries(cast.map(([id])=>[id,[]]));
  const add=(id,key,points,label)=>progress[id].push({id:key,label,points});
  const choice=(id,key,yes,no)=>{
   if(picked(c[key]))add(id,key,...(c[key]?no:yes))
  };
  const hint={};
  const nextFirst=!heading(1)?'從第一季 00 開始':n<7?'完成第一季 0'+(n+1):'看完第一季結局';
  // First season. A choice and a result give different, named memories.
  // Do not infer either answer when reading a save made before the prologue.
  const T='ting',D='de',W='wen',K='ken',X='xiang';
  if(seen(2))add(T,'garage',6,'從德記一起長大');
  if(seen(15))choice(T,'promise34',[5,'約好返德記影全家福'],[6,'約好去川龍飲頭啖茶']);
  if(heading(1))choice(T,'hello',[3,'三年後再問起舊號碼'],[5,'電話裏叫出阿婷的名字']);
  if(played(1))add(T,'mo',8,'山路練習後，相約山腳');
  if(heading(2))choice(T,'bet',[3,'相約山腳見高下'],[5,'坦白太久沒有認真跑']);
  if(played(2))add(T,'duel',won(2)?10:6,won(2)?'練習賽守住尾段':'一起跑完久違的練習賽');
  if(played(4)){
   add(T,'rainRace',won(4)?12:8,won(4)?'石澳雨戰勝出':'冒雨跑到土地灣');
   choice(T,'rain',[7,'解釋當年為何替她作主'],[13,'說出當年不敢開口的恐懼'])
  }
  if(played(5))add(T,'pair',won(5)?12:8,won(5)?'回程搶先過線，等她回來':'回程跟她跑到終點');
  if(heading(7))choice(T,'meal',[3,'約好輸的人請食飯'],[5,'答應過線後一起回去']);
  if(played(7))add(T,'final',won(7)?15:10,tied?'兩車合計追平東峰':won(7)?'兩車合計追上東峰':'兩車都跑完決賽');
  if(seen(1))add(D,'shop',12,'放學就到德記幫手');
  if(played(1))add(D,'keys',12,'用德叔保管的車重新出賽');
  if(played(3))add(D,'tape',18,'替德叔拿回錄音機');
  if(played(6))add(D,'fei',22,'聽見德叔在飛鵝山試咪');
  if(played(7))add(D,'home',won(7)?15:9,tied?'掛着德記的名字追平東峰':won(7)?'為德記贏得雙人賽':'掛着德記的名字完賽');
  if(seen(9))add(W,'check',12,'廿四、廿五號完成驗車');
  if(played(1))add(W,'radio',10,'聽見對講機報時');
  if(played(2))add(W,'practice',won(2)?16:12,won(2)?'贏得最後一節練習':'準時完成最後一節練習');
  if(played(3))add(W,'form',18,'核對雙人組報名表');
  if(played(5))add(W,'return',won(5)?16:12,won(5)?'石澳回程率先抵達':'石澳回程順利完賽');
  if(played(7))add(W,'result',won(7)?22:16,tied?'兩隊成績同一毫秒':won(7)?'成績表上德記勝出':'成績表上有齊兩個時間');
  if(heading(2))add(K,'reunion',18,'在起步區再遇東峰廿三號');
  if(played(2))add(K,'ready',won(2)?14:10,won(2)?'在大帽山贏了練習賽':'兩架車都來了');
  if(played(6))add(K,'dawn',20,'飛鵝山清晨試路');
  if(played(7)){
   add(K,'duel',won(7)?38:28,tied?'雙人賽鬥成平手':won(7)?'雙人賽反超東峰':'完成與東峰的約戰')
  }
  if(finished){
   add(T,'close',18,c.promise34===1?'一齊留起第一籠蝦餃':c.promise34===0?'一齊影返張全家福':'交舖前一起回到德記');
   add(D,'light',17,'交舖前留多一陣燈');
   add(W,'close',6,'德記兩個車手一齊收工');
   add(K,'again',14,'和東峰約定下次見')
  }
  // An archived story has no answer to some later-added choices. Give credit
  // for its actual ending without inventing a reply, a win or a clean run.
  const total=id=>progress[id].reduce((v,e)=>v+e.points,0);
  if(finished){
   for(const id of [T,W])if(total(id)<90&&
    (id===W?!picked(c.promise34):['promise34','hello','rain','bet','meal'].some(k=>!picked(c[k]))))
    add(id,'legacy',90-total(id),'德記最後一晚的回憶');
  }
  if(s2.ran(0)){
   add(T,'cup',7,'相約開班教車');
   add(W,'cup',8,'登記參加車會盃')
  }
  if(s2.ran(3))add(D,'class',5,'請師傅當自己的學生');
  if(s2.ran(6))add(T,'wednesday',7,'共同跑完車會盃');
  if(s3.t.reply&1)add(T,'reply0',5,'請阿婷留住德叔');
  if(s3.t.reply&2)add(T,'reply1',3,'笑着接下畢業賽');
  if(s3.t.face&1)add(D,'face0',6,'答應氹德叔笑');
  if(s3.t.face&2)add(D,'face1',4,'跟德叔開個玩笑');
  if(s3.ran(6))add(T,'grad',s3.won(6)?6:4,s3.won(6)?'贏得畢業相快門權':'陪阿婷跑完畢業賽');
  for(const id of [T,D,W,K])hint[id]=nextFirst;
  if(!heading(2))hint[K]='在第一季 02 起步區重逢';
  if(finished){
   hint[T]=s2.ran(0)?'完成第二季車會盃':'勝出第一季決賽，或參加車會盃';
   hint[W]='勝出第一季決賽，或參加車會盃';
   hint[K]='重跑第一季 07，兩車合計追上東峰'
  }
  add(X,'shop',10,'德記車房長大');
  if(played(1))add(X,'start',20,'重新出賽');
  if(finished)add(X,'back',30,'回程留燈');
  if(s2.done)add(X,'teach',15,'第二條匙');
  if(s3.done)add(X,'photo',25,'少咗邊個');
  hint[X]=!finished?nextFirst:s2.done?'看完第三季結局':'看完第二季結局';
  const Z='zhuo';
  if(s2.met(0))add(Z,'meet',16,'為三號工位再交手');
  if(s2.ran(0))add(Z,'mo',s2.won(0)?24:15,s2.won(0)?'贏了卓仔第一場':'跑完車會盃首場');
  if(s2.ran(5))add(Z,'wait',6,'同意卓仔的延期申請');
  if(s2.ran(3))add(Z,'third',14,'兩隊一起闖過第三站');
  if(s2.ran(6))add(Z,'fei',s2.won(6)?37:26,s2.won(6)?'飛鵝山決賽勝出':'陪卓仔跑到日出');
  if(s2.done)add(Z,'end',19,'一起商量工位安排');
  hint[Z]=s2.ran(6)?'看完第二季結局':s2.ran(0)?'車會盃再跟卓仔交手':'參加第二季車會盃';
  const routeNames={21:'山頂夜更',22:'雨天照常',23:'第一次上堂',24:'先問過佢',25:'開門嗰個',
   30:'畢業相',31:'水壩嗰邊',32:'失焦',33:'唔好郁',34:'九秒半',35:'後排中間'};
  // A confirmed route selection counts once. Browsing or previewing a
  // different lane without committing to it cannot expose a portrait.
  for(const [series,id,who,meet,win,loss,follow] of roads){
   const seasonNo=series===2?'第二季':'第三季',s=series===2?s2:s3;
   const key=series*10+id,title='《'+routeNames[key]+'》';
   const rnd=pathSlots.findIndex(ids=>ids.includes(id));
   if(!s.met(id)){
    const missed=s.slot?.path?.[rnd]!==undefined&&s.slot.path[rnd]!==id;
    const later=missed?'重開'+seasonNo:seasonNo;
    const how=pathSlots[rnd].length===2?'選':'跑';
    if(!hint[who]||!progress[who].length&&s2.done&&hint[who].startsWith('重開')&&!missed)hint[who]=later+how+title;
    continue
   }
   add(who,key+'start',18,meet);
   hint[who]='完成'+seasonNo+title;
   if(!s.ran(id))continue;
   add(who,key+'run',s.won(id)?52:27,s.won(id)?win:loss);
   if(series===3&&s.clean(id))add(who,key+'clean',7,title+'零碰撞');
   const onward=s.completed(id)||s.slot?.runs?.length>rnd+1;
   if(onward)add(who,key+'next',20,follow);
   if(s.completed(id))add(who,key+'end',25,series===2?'車會盃後，大家有份':'一起走到畢業賽的終點');
   hint[who]=onward?'看完'+seasonNo+'結局':'跑完'+seasonNo+'下一站'
  }
  if(first.side604){
   for(const [id,events] of Object.entries(progress))events.push(...NightSide604.credit(id,events,first.side604))
  }
  const mailbox=typeof NightMail67!=='undefined'?NightMail67.normalise(first.mail67):null;
  return cast.map(([id,season,name,role,relation,final,photo,bio,quote,prints])=>{
   const letter=mailbox&&NightMail67.offer(id,progress[id],first,s2.slot,s3.slot,mailbox);
   if(letter?.next)add(id,'letter67',2,'車手來信 · '+MailText67[id].title);
   const events=progress[id],points=Math.min(100,total(id)),level=stage(points);
   const met=level>0,show=v=>met?v:'';
   const rank=level===4?final:id===X?['','啟程','重返賽道','並肩'][level]:ranks[level];
   const art=prints.map(([need,file,title,caption])=>{
    const open=level>=need;
    if(open&&id===X&&need===4){
     const cover=s3.slot.album.find(n=>[0,1,2].includes(n));
     file='set'+(9+cover);
     title=['年刊封面','彩色跨頁','冰室相牆'][cover];
     caption=['今次影齊人喇。嚟，睇吓你企咗喺邊。','左邊係以前，右邊係今日。終於影埋揸機嗰個喇。','呢幅牆，等我哋下次食早餐慢慢睇。'][cover]
    }
    return {level:need,open,limited:file==='ting53',src:open?src(file):'',title:open?title:'',caption:open?caption:''}
   });
   return {id,name,season,outcome:id===T||id===K?outcome:'',role:show(role),relation:show(relation),bio:show(bio),
    quote:show(quote),portrait:show(src(photo)),met,level,rank,points,max:100,...(letter?{mail67:letter}:{}),
    next:level===4?'':hint[id],target:levels[level+1]||100,events,art}
  })
 }
 function diff(before,after){
  const changes=[];
  for(const p of after){
   const b=before.find(v=>v.id===p.id);
   const delta=p.points-(b?.points||0);
   if(delta<=0)continue;
   const newArt=p.art.filter((a,i)=>a.open&&!b?.art[i]?.open);
   const reason=p.events.filter(e=>e.points>(b?.events.find(k=>k.id===e.id)?.points||0)).at(-1)?.label||'一起走過的路';
   changes.push({...p,from:b?.level||0,delta,reason,newArt})
  }
  return changes.sort((a,b)=>(b.level-b.from)-(a.level-a.from)||b.delta-a.delta)
 }
 return {list,diff,trail,sanitizeTrail,levels};
})();
