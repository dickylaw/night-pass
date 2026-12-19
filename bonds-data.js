// Night Pass — three seasons, one chronology. Preview and replays never unlock a
// picture by themselves. Art uses either a full CG or explicitly staged layers.
// Each actor tuple holds a cast ID and a costume (0 standard, 1 alternate, 2 casual).
const NightBonds = (() => {
 const levels=[0,1,30,60,90];
 const ranks=['未相識','相識','熟絡','信任'];
 const stage=n=>n>=90?4:n>=60?3:n>=30?2:n>0?1:0;
 const asset=k=>typeof Scenes80!=='undefined'&&Scenes80.art?Scenes80.art(k):'./assets/'+k+'.webp';
 const figure=(id,look=0)=>asset('np80/'+id+'/'+['hero','alt','casual'][look]);
 const cast=[
 // Cast ID, season, name, role, relationship, IV, biography, voice, memories,
 // photographs in chapter order. All collectible captions follow their original source chapter.
 ['sho',1,'阿翔','21 歲　德記車房・T24','廿四號車手','獨當一面',
 '在荃灣德記長大。學生手冊上第二個緊急聯絡人，一直填着車房的電話。',
 '我記得返嚟。幫我留盞燈。',
 [[-1,5,'放學就去德記幫手'],[0,25,'接過封存七年的紅匙'],[4,18,'約定再戰大帽山'],[6,16,'帶着師傅的碼錶出發'],[7,26,'把外套披到德叔肩上'],[21,10,'以自己的名字跑完這一程']],
 [[0,'廿四號','塊布一揭開，連陣味都冇變。','set0',['sho',0]],
  [0,'紅車匙','等咗七年，第一次覺得條匙咁重。','np80/cg00'],
  [4,'破曉前約定','下次見面，跑埋落山嗰半程。','pass2',['sho',1],['man',0]],
  [6,'鹿頸晨光','原來朝早嘅鹿頸，靜成咁。','set7',['sho',1]],
  [7,'德記燈火','師傅，我哋返嚟喇。','np80/core']]],
 ['tak',1,'德叔','58 歲　德記車房・師傅','看着你長大的師傅','一家人',
 '捲起衫袖就能聽出引擎哪裏不妥。收舖時鐵閘永遠只拉下一半，門燈留給未回來的人。',
 '洗咗手先，開飯喇。',
 [[0,20,'天光前，人同車都要返嚟'],[3,15,'聽阿婷說起等門的人'],[5,28,'師傅交還工具櫃匙'],[6,27,'接下德叔的條件'],[19,10,'鐵閘終於全開']],
 [[0,'開舖','把匙我有。你拍兩下閘，我就聽到。','pass5',['tak',0]],
  [5,'並肩修車','你個工具櫃喺最入面。換唔好唔准走。','set0',['ken',2],['tak',0]],
  [6,'舊碼錶','睇清楚，呢隻錶仲行緊。','np80/cg06'],
  [6,'師徒合照','喂！影乜鬼呀，快啲去食沙嗲牛麵啦！','set7',['tak',1],['sho',1]]]],
 ['ting',1,'阿婷','21 歲　德記車房・T25','青梅竹馬','默契拍檔',
 '由中三起就揹着書包來德記。最愛深井燒鵝脾，也最清楚甚麼時候該攔住阿翔。',
 '對講機主頻道要留返畀我做你領航員。',
 [[0,18,'帶廿四號再上大帽山'],[1,12,'在荃錦坳等你'],[3,30,'深井海旁的一罐熱檸茶'],[5,10,'替師兄多擺一對筷子'],[7,20,'並肩推開半道閘'],[14,6,'石澳接力跑第一棒']],
 [[3,'深井夜風','德叔已經等咗七年，唔想佢連你都要等。','np80/cg03'],
  [3,'廿五號笑顔','唔准讓賽！我知你幾時會收油㗎。','pass0',['ting',0]],
  [3,'車房宵夜','走啦，我肚餓，食碗雲吞麵先。','set1',['ting',0],['sho',0]],
  [7,'並肩作戰','我喺度。呢條頻道一直開住。','pass4',['ting',0],['ken',1]],
  [7,'回程留燈','你行先，我托住道閘。細聲啲呀。','set4',['ting',0],['tak',0]]]],
 ['man',1,'嘉雯','24 歲　港島車手・R32','黑影的主人','彼此認同',
 '開着消光黑 R32 踢館的港島王牌。慣了獨自在彎前遲煞，自己的難處卻總收起來。',
 '下次我想同你跑一場，唔計舊數。',
 [[1,32,'連續三彎咬着黑影'],[4,30,'晨霧中相約再戰'],[7,28,'取得大帽山通行章'],[13,6,'在深井談到接力']],
 [[1,'霧中尾燈','咬得住我尾燈，先再講。','set2',['man',1]],
  [1,'女王登場','德記架廿四號？值得我過海一趟。','np80/cg01'],
  [4,'晨霧大帽','晨早上山，都係想見識吓你。','np80/cg04'],
  [7,'過海通行章','下次，換我喺港島等你。','np80/cg07']]],
 ['ken',1,'阿健','23 歲　舊同門・K16','被逐出師門的師兄','重回德記',
 '當年私接賭車單，被德叔趕出車房。最懂極限遲煞，五年來始終記掛最裏面的工具櫃。',
 '我個工具櫃，唔使再幫我抹塵喇。',
 [[2,32,'再遇銀箭的車手'],[5,58,'大雨裏把師兄帶回家'],[7,10,'一起看守山腰積水位']],
 [[2,'舊師兄','五年冇見，你都係咁唔聽話。','np80/cg02'],
  [2,'雙車對峙','今次我想贏你一次。','set2',['ken',1],['sho',1]],
  [5,'雨夜拉車','點解你唔趁機衝過線？','set4',['ken',0],['sho',0]]]],
 ['snow',2,'藍雪','22 歲　葵涌技師・S30','阿雪，夜賽旗手','最佳拍檔',
 '手上拿着扳手就不肯收工的改裝技師。她能從一聲回火聽出調校的問題，發車時也由她揮旗。',
 '每粒螺絲都係我鎖㗎，唔准刮花呀！',
 [[9,30,'到葵涌做深夜改裝'],[10,15,'試出新避震的雨地反應'],[14,19,'石澳發車旗落下'],[17,26,'一起重組廿四號'],[21,6,'最後一次報出積水位']],
 [[9,'葵涌辣妹技師','呢副偈有排玩，交畀我啦。','pass5',['snow',1]],
  [9,'半夜爆改','今晚唔使瞓，嚟幫手拎住支燈。','np80/cg09'],
  [9,'方格旗之夜','我支旗一落，睇你膽色喇。','pass4',['snow',0]],
  [9,'清水灣測試','聽到未？呢吓就係我要嘅聲。','set7',['snow',2],['sho',1]]]],
 ['viv',2,'Vivienne','27 歲　赤柱紅線・GT-R','沈詠詩，紅線領隊','座上客',
 '日間在中環上班，入夜掌管赤柱紅線。她比任何人都清楚，信任一個人要付甚麼代價。',
 '你想攞返條匙？先贏過我條石澳線。',
 [[8,30,'看見另一條紅車匙'],[11,10,'紅線的正式邀請'],[12,22,'查到備用匙的來歷'],[14,28,'贏下石澳接力'],[20,6,'赤柱紅線與夜渡守住起點']],
 [[8,'港島夜色','過咗海，規矩由邊個定？','pass0',['viv',0]],
  [8,'第二條紅匙','呢條匙，我保管咗七年。','np80/cg08'],
  [12,'紅線女王','憑呢張卡，去夜渡搵程若琳。','np80/cg12'],
  [14,'雙回合決戰','車匙係時候返去佢主人手上。','pass1',['viv',1],['sho',1]]]],
 ['fire',2,'火雞哥','45 歲　深井宵夜檔・手波貨車','張志強，車房線人','街坊之交',
 '一碟乾炒牛河換來半條街的消息。腳下那部貼滿貼紙的手波貨車，和他手上的鑊一樣靈活。',
 '坐低先，食完呢碟先好開口。',
 [[13,35,'跟上深井那部手波貨車'],[14,30,'與新界西車房守住舖位'],[16,25,'打電話通知阿婷，雷總準備出手']],
 [[13,'深井大排檔','記得落單呀，淨係問路唔計幫襯。','np80/cg13'],
  [13,'雨夜線報','名單喺我度，跟實架貨車。','set4',['fire',1],['sho',0]]]],
 ['jason',2,'Jason','25 歲　赤柱紅線・歐系超跑','林家俊，紅線王牌','心服口服',
 '習慣用超跑的馬力說服對手。遇上德記這班車手後，開始在意那幾個連續窄彎。',
 '大潭道太窄啫，石澳再跑過。',
 [[8,26,'第一次在大潭交手'],[11,40,'再戰石澳海灣'],[14,24,'與廿五號跑接力首棒']],
 [[8,'超跑挑釁','等我教你港島規矩。','pass0',['jason',0]],
  [11,'石澳海灣夜戰','出咗隻彎，我就追得返。','np80/cg11'],
  [11,'認同對手','下次記住預埋我呀。','set2',['jason',2],['sho',1]]]],
 ['fish',2,'小魚','20 歲　油站夜更・攝影師','周芷晴，相簿的主人','留影知己',
 '在新娘潭附近的油站返夜更。總愛把相機放得很低，讓兩道尾燈在菲林上拖得長長的。',
 '等等！唔好熄頭燈！',
 [[10,40,'在第三彎拍下兩道尾燈'],[14,22,'舊菲林裏的灰車有了線索'],[16,28,'用菲林證實灰車身份'],[20,10,'在出發前替全隊拍照']],
 [[10,'深夜油站少女','紅白兩架一齊嚟，好靚呀！','np80/cg10'],
  [10,'七年前舊菲林','睇真啲。右後輪隔籬嗰隻金錶。','np80/cg10film'],
  [10,'尾燈光軌','兩條光一齊入彎，得一秒㗎咋。','np80/cg10gift']]],
 ['lam',3,'程若琳','32 歲　中環・夜渡','琳姐，夜渡女主人','舊友之託',
 '把一張撕開的照片保管了七年。冰杯碰到吧枱的一刻，知道該開口的人自然會坐下。',
 '你對眼同你老豆後生嗰陣一模一樣。',
 [[15,36,'在夜渡拼合舊照片'],[16,24,'查明車匙的託付'],[19,30,'把舊相掛回德記']],
 [[15,'夜渡女主人','今晚唔賣酒，只講舊事。','np80/cg15'],
  [15,'完整合照','德叔收埋左半張，我收埋右半張。','set0',['dad',0],['tak',0],['lam',0],['bin',0]],
  [15,'中環暗巷','行出呢條巷，記住望清楚後鏡。','set4',['lam',2]]]],
 ['bin',3,'鬼手彬','52 歲　飛鵝山・消光灰車','何國彬，舊德記前導車手','亦師亦友',
 '在飛鵝山的濃霧裏聽胎聲辨路。離開德記後，隨身那隻防水鐵盒一直沒交給別人。',
 '入霧之後，試吓用耳仔聽條路。',
 [[16,40,'認出灰車的車手'],[17,20,'翻看手寫山路筆記'],[19,30,'帶着茶葉再到德記']],
 [[16,'無燈鬼影','我遲咗三分鐘。','np80/cg16'],
  [16,'飛鵝濃霧','等你聽到條路，前面就清楚喇。','set2',['bin',1],['sho',0]]]],
 ['dad',3,'陳永傑','舊德記・老廿四號','父親留下的回憶','薪火相傳',
 '當年與德叔合夥開車房。入彎總會留半拍，連下雨時哪個渠蓋最滑都記在筆記裏。',
 '行夜山，記得返屋企。',
 [[15,16,'認出老廿四號的笑容'],[16,16,'接過父親的鐵盒'],[17,30,'翻開父親的手寫筆記'],[19,28,'想起七年前的約定']],
 [[17,'終極重組','同一條路，下一個彎你自己揀。','set0',['dad',2]],
  [19,'傳承之夜','記住呀，係鬥邊個記得返屋企。','pass2',['dad',0],['tak',0],['bin',2]]]],
 ['lei',3,'雷震','54 歲　夜山莊家・黑色轎跑','雷總，暴雨中的對手','勝負已分',
 '七年前的地下賭約由他開盤。他極少親身落場，最擅長在起步之前拿走對手的選擇。',
 '喺香港，規矩係贏家寫嘅。',
 [[18,32,'收到雷總的無線電'],[20,28,'見證決戰前夕'],[21,40,'暴雨中跑完最後一程']],
 [[18,'暗夜開路','你搵返第二條匙？有啲本事。','np80/cg18'],
  [21,'暴雨決戰','大帽山全段，兩回合。','np80/cg21'],
  [21,'新一代廿四號','老陳，你個仔贏得夠徹底。','set3',['ting',0],['ken',0],['sho',0],['man',0],['snow',0]]]]
 ];
 const answers={
  5:{ken:'在前面帶師兄返德記',tak:'打給師傅，請他留門'},
  13:{ting:'親口告訴阿婷出戰安排',man:'拜託嘉雯在接力時報時'},
  20:{ting:'出發前收下平安御守',man:'約定一場沒有舊數的夜山',snow:'約定改好車再去兜風',viv:'在車房門口接過熱咖啡'}
 };
 const value=ev=>Math.min(100,ev.reduce((n,e)=>n+e.points,0));
 const mark=n=>'CH.'+String(n).padStart(2,'0');
 const progress=()=>typeof Night80!=='undefined'?Night80.state():{done:-1};
 function list(save={},second,third){
  const first=save||{},state=progress();
  const done=Number.isInteger(state.done)?Math.max(-1,Math.min(21,state.done)):-1;
  const mailbox=typeof NightMail67!=='undefined'?NightMail67.normalise(first.mail67):null;
  return cast.map(([id,season,name,role,relation,final,bio,quote,history,prints])=>{
   const events=history.filter(([n])=>n<=done).map(([n,points,label])=>({id:'story80_'+n,points,label}));
   const met=events.length>0,show=v=>met?v:'';
   const bonus=state.favorites?.[id];
   if(met&&Number.isFinite(bonus)&&bonus>0){
    const choices=Object.keys(answers).filter(k=>state.choices?.[k]===id);
    if(choices.length)for(const k of choices)events.push({id:'choice80_'+k,points:Math.round(bonus/choices.length),label:answers[k][id]});
    else events.push({id:'choice80',points:Math.min(100,Math.floor(bonus)),label:'同行選擇'});
   }
   // Meeting the objective and actually crossing first are distinct on these chapters.
   for(const [chapter,person,label] of [[1,'man','咬住黑影，更率先衝線'],[3,'ting','深井並肩，率先抵達'],[10,'fish','留下快門下的領先一刻'],[13,'fire','緊跟貨車，過線前趕上']]){
    if(id===person&&met&&chapter<=done&&state.results?.[chapter]?.lead>0)events.push({id:'result80_'+chapter,points:3,label});
   }
   if(met&&first.side604&&typeof NightSide604!=='undefined')
    events.push(...NightSide604.credit(id,events,first.side604));
   const letter=met&&mailbox&&id!=='sho'&&id!=='dad'&&NightMail67.offer(id,events,first,second,third,mailbox);
   if(letter?.next)events.push({id:'letter67',points:2,label:'車手來信 · '+MailText67[id].title});
   const points=value(events),level=stage(points);
   const rank=level===4?final:({sho:['','啟程','接棒','並肩'],dad:['','舊相','筆跡','傳承'],lei:['','未交鋒','對峙','應戰']}[id]||ranks)[level];
   const art=prints.map(([chapter,title,caption,file,...poses],i)=>{
    const open=met&&done>=chapter;
    return {chapter,level:i===prints.length-1?4:Math.min(i+1,3),open,src:open?asset(file):'',
     title:open?title:'',caption:open?caption:'',layers:open?poses.map(([k,s])=>figure(k,s)):[],
     archive:id==='dad'||title==='完整合照'}
   });
   const upcoming=history.find(([n])=>n>done);
   const next=upcoming?'完成 '+mark(upcoming[0])+(met?'，再續這段羈絆':'，解鎖人物檔案'):'';
   return {id,name,season,role:show(role),relation:show(relation),bio:show(bio),quote:show(quote),portrait:show(figure(id)),
    met,level,rank,points,max:100,...(letter?{mail67:letter}:{}),next,target:levels[level+1]||100,events,art}
  })
 }
 function diff(before,after){
  const changes=[];
  for(const p of after){
   const b=before.find(v=>v.id===p.id);
   const delta=p.points-(b?.points||0);
   const newArt=p.art.filter((a,i)=>a.open&&!b?.art[i]?.open);
   if(delta<=0&&!newArt.length)continue;
   const reason=p.events.filter(e=>e.points>(b?.events.find(k=>k.id===e.id)?.points||0)).at(-1)?.label||newArt[0]?.title||'一起走過的路';
   changes.push({...p,from:b?.level||0,delta,reason,newArt})
  }
  return changes.sort((a,b)=>(b.level-b.from)-(a.level-a.from)||b.delta-a.delta)
 }
 // Legacy season slots have no bearing on this story's chapter log.
 return {list,diff,levels,progress,trail:()=>({met:0,clean:0,won:0,reply:0,face:0}),sanitizeTrail:()=>undefined};
})();
