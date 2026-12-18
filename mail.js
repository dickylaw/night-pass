// The opening recalls the race that unlocked the letter. Only the last
// four lines in a path refer to the subsequent race, on any eligible road.
const MailText67={
 ting:{
  title:'副駕嗰條毛巾',
  win:'大帽山嗰轉，你守得住最後一隻彎，守唔住車窗邊滴水喎。',
  loss:'大帽山我快過你，都快唔過你車窗邊滴水。又濕咗喇。',
  neutral:'嗰晚落到大帽山山腳，我一坐低就知。你架車又滲水。',
  ask:'我袋有條乾毛巾，仲有把遮。你想借邊樣？',
  paths:[
   {say:'借毛巾，留個乾位畀你。',now:'你仲記得我坐邊？嗱，條巾有個「婷」字，唔准墊腳。',
    radio:'我個位，唔好擺頭盔呀。',good:'你贏咗喇！頭盔放後面。今日我想坐前面聽你威。',
    bad:'輸咗想靜吓呀？我坐隔籬，幫你扭細啲收音機。',
    tie:'打和？咁你講一半，我講一半。開門畀我上車先。',
    finish:'到喇？條巾鋪到咁正，個「婷」字仲向住門口添。'},
   {say:'借把遮，陪我搵吓邊度漏。',now:'你入車，我喺出面淋水。講明先，淋親你唔准嬲。',
    radio:'我拎埋水樽嚟喇，師傅。',good:'贏完就笑得咁開心？等我淋落去，睇你仲笑唔笑。',
    bad:'輸咗呀？我試漏水試到濕晒，你見到我實笑得返。',
    tie:'打和喎。咁公平啲，一人淋半樽。你先。',
    finish:'返到嚟就好。我帶錯把縮骨遮，企埋啲先遮得晒。'}
  ]
 },
 de:{
  title:'條匙有聲',
  win:'揸返你阿爸架車咁順手。條匙有冇敲住軚柱？',
  loss:'個時間遲啲先睇。你阿爸條匙有冇敲住軚柱？',
  neutral:'阿翔，頭一轉大帽山試完車，條匙仲有冇叮叮聲？',
  ask:'你細個掛嗰架鐵仔車，甩咗半邊油。拆唔拆落嚟？',
  paths:[
   {say:'留低啦，一聽就知係佢。',now:'你放學未行到街口，已經聽到佢泊車。耳仔幾靈。',
    radio:'聽到叮一聲喇，係你。',good:'贏咗返嚟，未聽到你嗌我，已經聽到架鐵仔車。',
    bad:'唔順氣就坐多陣啦。聽住嗰聲叮，我知你返到。',
    tie:'同一個時間？吓，我淨係認得你嗰聲叮。',
    finish:'熄匙嗰吓仲響咗兩聲。嗰個細路，原來大個咗喇。'},
   {say:'拆落嚟，幫我補返層紅油。',now:'搵到罐油。細細罐，你阿爸寫住「翔仔架車」。',
    radio:'你架細車上緊第一浸油。',good:'贏咗，畀你揀。架細車車門寫廿四，定寫個翔字？',
    bad:'輸咗都要嚟驗收㗎。呢架細車，我留咗個轆畀你裝。',
    tie:'打和啱喇。架細車一邊我油，另一邊你油。',
    finish:'返嚟喇？油未乾，唔好摸。嗰個手指印係我嘅。'}
  ]
 },
 wen:{
  title:'漏咗一個名',
  win:'山頂嗰轉咁快手，張紙跌咗都唔知。',
  loss:'山頂嗰轉失手？你跌咗張紙，我幫你執返。',
  neutral:'去山頂攞錄音機嗰晚，你跌咗張紙喺車會。',
  ask:'宵夜落單紙。德叔、阿婷、阿翔……點解冇我份嘅？',
  paths:[
   {say:'你嗰份我識背。魚蛋河，走青。',now:'仲有呢？嗰樣嘢遠過兩條街，凍咗我唔食㗎。',
    radio:'答你啦，係炸魚皮。',good:'你贏嗰刻我先叫佢落鑊。聽唔聽到？仲脆㗎。',
    bad:'輸咗唔想講嘢？咁啱，魚皮脆到我聽唔到你講嘢。',
    tie:'打和。魚皮一人一半。呢塊細嘅係你嗰半。',
    finish:'尾車到，魚皮到。你落單嗰陣，記得叫多對筷子。'},
   {say:'你今日坐低食。我去幫手落單。',now:'張紙交畀你。我想試一次食晒成碗麵先覆人機。',
    radio:'廿四號，支筆喺你度呀。',good:'頭名落單，唔該寫低。嘉雯，雲吞麵，唔趕時間。',
    bad:'輸咗都唔准走數。第一張單，陪我食碗麵。',
    tie:'和咗？咁我改單。兩份麵，加一碟菜兩個人分。',
    finish:'收齊單喇？反轉張紙。我幫你畫咗去麵檔條路。'}
  ]
 },
 ken:{
  title:'小數點後面',
  win:'德記快過東峰。我張成績表已經攤平咗，冇摺埋你個名。',
  loss:'東峰贏咗。嗰張表我最滿意嘅，係今次四個時間都齊。',
  neutral:'攤返開雙人賽張表。德記、東峰，今次齊人。',
  draw:'德記、東峰，加埋連最後一位數都一樣。我驗咗三次。',
  ask:'想同你交換樣嘢。要我張計時紙，定三年前嗰張報名表？',
  paths:[
   {say:'計時紙。我畀你睇埋我嗰張。',now:'成交。用鉛筆圈低你最想重跑嗰段，唔准擦走。',
    radio:'鉛筆削好咗。揀定一段。',good:'贏到都仲有段想重跑？你圈嗰段，我又係圈咗嗰度。',
    bad:'輸咗想圈晒成張？借支擦膠畀你，今次破例。',
    tie:'又要對到最後嗰位數。今次連鉛筆都畀我撳斷咗。',
    finish:'交紙喇。咦，你圈住個日期？得，嗰日再約過。'},
   {say:'舊表。我同阿婷補返個簽名。',now:'張紙黃晒，啲字仲喺度。後面留咗兩行畀你哋。',
    radio:'張表喺度，等埋你簽名。',good:'贏咗嗰個，唔好寫咁大隻字。阿婷仲要簽㗎。',
    bad:'輸咗又點呀？張紙等咗咁耐，等嘅係你個名。',
    tie:'同時間過線嗰張紙我都留埋。兩張都值得簽。',
    finish:'人到齊。反轉張表先，正面嗰兩行舊字我想留住。'}
  ]
 },
 zhuo:{
  title:'放學鐘',
  win:'車會盃第一分畀你攞咗。我兩個徒弟居然拍手！',
  loss:'車會盃第一場我贏。兩個徒弟掛住望你架車，冇人理我。',
  neutral:'車會盃第一場跑完，兩個徒弟一人寫咗條問題畀你。',
  ask:'佢哋六點半放學。想佢哋當面問，定我錄低畀你聽？',
  paths:[
   {say:'我買定三個包，等佢哋。',now:'買四個。我都要食㗎，翔哥。',
    radio:'四個菠蘿包，記住呀。',good:'贏嗰個有牛油。咩話，你四個都叫咗菠蘿油？',
    bad:'輸咗有啲咩感覺？嗱，係佢哋問㗎。食啖包先答。',
    tie:'平手呀！兩個徒弟爭住解釋，攞住個包都唔記得食。',
    finish:'放學鐘一響，兩個衝晒出嚟。你估佢哋認到你定袋包？'},
   {say:'錄低啦。等我錄段片覆佢哋。',now:'一個想睇你對手，一個想睇你對腳。要分兩條片喎。',
    radio:'兩條片，都等緊你開鏡。',good:'贏咗！佢哋話想睇第三條片，影我個樣。激死。',
    bad:'今次輸咗，拍唔拍呀？兩個都話想睇，我都想。',
    tie:'打和喎。等我借多部機，兩條片一齊播。',
    finish:'跑完就到我揸機。喂，你兩隻手揈緊，叫我影邊隻？'}
  ]
 },
 luo:{
  title:'車尾箱尋寶',
  win:'你快過我嗰轉，我輸咗場車，仲輸埋一卷膠紙。',
  loss:'我贏你嗰轉，攞嘢嗰陣跌咗卷膠紙。你見唔見？',
  neutral:'同你跑完嗰轉，我車尾箱有卷膠紙唔見咗。',
  ask:'車尾箱塞到閂唔到。陪我執一轉，定借你個箱畀我用？',
  paths:[
   {say:'攞晒出嚟。你搬，我逐件點。',now:'由細到大好冇？第一件，十年前張隧道收據。',
    radio:'我搵到第二張收據喇。',good:'贏完就嚟點貨。收據一疊、膠紙三卷、失主一名。',
    bad:'輸咗想搵地方唞吓？執出張摺櫈，啱啱好。',
    tie:'打和。咁啱執出兩張摺櫈，一人一張坐低慢慢點。',
    finish:'到喇？地上面嗰堆先係我嘅。隔籬嗰堆係有人跟住執。'},
   {say:'借你半個箱，另外半個我有用。',now:'半個啱啱好。唔好問我另外半堆去咗邊。',
    radio:'我留足半個箱畀你㗎。',good:'贏咗有位擺紀念品。嗰半箱嘢我搬咗上自己張床。',
    bad:'輸咗唔緊要。揭開你嗰半邊，有罐凍可樂。',
    tie:'打和喎，個箱都係一人一半。喂，條界線郁咗喎。',
    finish:'過線喇？快啲嚟認領你嗰半箱。搵到膠紙，我封咗口。'}
  ]
 },
 qing:{
  title:'阿女出題',
  win:'嗰次你贏我，阿女上車第一句就係問你。',
  loss:'嗰轉明明係我贏，阿女張畫得你架車。偏心到呀！',
  neutral:'同你跑完嗰日，阿女畫咗你架車，畫埋個大問號。',
  ask:'佢想知車手幾時最緊張。你話起步前，定過線之後？',
  paths:[
   {say:'起步前。聽到自己個心卜卜聲。',now:'佢話佢上台朗誦之前都係咁。你哋兩個有偈傾喇。',
    radio:'阿女叫你同佢一齊數三聲。',good:'佢話你贏到，佢都得。今晚終於肯讀首詩畀我聽。',
    bad:'阿女話佢都試過背錯詞。佢想讀多次，你呢？',
    tie:'打和呀！佢話下次一齊上台，兩個人讀同一句。',
    finish:'阿女聽到你返嚟，讀完最後嗰句喇。等你拍手呀。'},
   {say:'過線之後。等緊想見嗰個人。',now:'阿女擰轉頭望住我。哎呀，佢知道我點解成日搵佢喇。',
    radio:'跑完睇吓阿女張畫呀。',good:'畫入面個人舉高手呀，佢話想你贏完一眼就見到。',
    bad:'佢話你輸咗會擰低頭，特登畫多個細人喺張紙下面。',
    tie:'佢畫多個人，話打和就要等齊兩個先收埋張畫。',
    finish:'你睇幅畫，今次有埋我。佢話知道我要等邊個。'}
  ]
 },
 sen:{
  title:'黑板得一半',
  win:'清水灣嗰轉你快過我。到你教書，我做學生，記得嘛？',
  loss:'清水灣嗰轉我贏。要講返點贏，我都諗咗好耐。',
  neutral:'清水灣講過，跑完要識得講返自己點揸。諗到未？',
  ask:'黑板左邊畫咗條路。右邊你想我留白，定寫低你講嘅嘢？',
  paths:[
   {say:'留白，等個學生畫返畀我睇。',now:'得。第一個學生係我。唔該畀支長啲嘅粉筆我。',
    radio:'阿Sir，右邊幅圖我畫㗎。',good:'你贏咗。我畫咗兩條線，有條係我以為你會行嗰條。',
    bad:'輸咗嗰轉我畫好喇。個交叉係我唔明，唔係話你錯。',
    tie:'兩條線一齊到。阿Sir，你話點解行遠咗都可以一樣快？',
    finish:'老師，收功課喇。你先估吓，我由邊度開始畫？'},
   {say:'幫我寫低，連講錯嗰啲都寫。',now:'第一句，「好易啫」。你試吓唔用呢三個字再講過。',
    radio:'禁語仲記唔記得？三個字。',good:'一贏就想話好易？我掩住嗰三個字，你由頭講多次。',
    bad:'你肯講「好難呀」，後排即刻有三個學生點頭。',
    tie:'打和點解釋？嗱，我寫低你第一句喇。「我都唔知。」',
    finish:'你講咗幾多次「就咁囉」？我寫滿半塊黑板喇。'}
  ]
 },
 qian:{
  title:'換個角度',
  win:'山頂我跟到咁實，你都守得住。想唔想睇我拍嗰段片？',
  loss:'山頂我過到你嗰吓，兩部車嘅車Cam都影到。',
  neutral:'搵返山頂嗰晚兩段車Cam片。你想睇邊部先？',
  ask:'一段望住你車尾，一段影住你個樣。夠膽揀邊段？',
  paths:[
   {say:'睇車尾。你幾時覺得有位過？',now:'我架車一偏左，你估吓我係咪真係想過你。',
    radio:'你估嗰個位，我圈好喇。',good:'贏得靚。返嚟睇返舊片先，嗰個位我真係追唔切。',
    bad:'今場輸咗，想知人哋點睇？坐過嚟，試吓用我對眼睇。',
    tie:'打和嗰段都留低啦。我要逐格睇吓，想像自己點過你。',
    finish:'到喇就撳播。我以為有位過，點知嗰度係你架車嘅影。'},
   {say:'睇我個樣。數吓我望幾多次鏡。',now:'你數望鏡，我數你咬住下唇幾多次。賭餐下午茶？',
    radio:'跑完對數，下午茶等緊。',good:'今場你贏，條數我贏。下晝三點三，記得帶銀包。',
    bad:'今場你輸咗，條數你贏。凍飲加兩蚊都係我請。',
    tie:'今場打和，對埋條數又打和。餐蛋麵叫兩份，各自畀。',
    finish:'計好喇。你望咗六次鏡，咬咗七次唇。下晝見！'}
  ]
 },
 qiao:{
  title:'相機袋入面',
  win:'嗰晚你贏我，我連件衫都未換就走去影相。影到樣好嘢。',
  loss:'嗰晚我贏你，掛住影你個樣，返屋企先見到張相有啲嘢。',
  neutral:'嗰晚跑完影嗰張相，我沖咗兩張，收咗喺相機袋。',
  ask:'一張影到你笑，一張淨係影到我哋兩個個影。你要邊張？',
  paths:[
   {say:'笑嗰張。想知你講咗乜咁好笑。',now:'我話你頭髮壓扁晒，個頭好似個菠蘿包。你仲擺甫士。',
    radio:'記住，除頭盔之前叫我呀。',good:'新相標題諗好喇。《菠蘿包勇奪第一》。',
    bad:'你話輸咗笑唔出？照吓鏡先。嗱，又影到喇。',
    tie:'打和呀？我買兩個包，一人攞住一個再影。',
    finish:'你一除頭盔就搵我。好啦好啦，我帶咗把梳。'},
   {say:'兩個影嗰張。呢張先有埋你。',now:'估唔到你揀呢張。其實我特登行前半步，先影到自己。',
    radio:'今日我都想行前半步。',good:'頭名先生，獎你一張合照。今次我企出嚟，唔使估邊個。',
    bad:'輸咗唔想影個樣？咁我哋又影個影啦。企近啲。',
    tie:'一齊過線。連張相都唔使執，兩個影一樣長。',
    finish:'沖多咗嗰張畀我啦。下次頂夜更，我想貼喺個櫃度。'}
  ]
 },
 xi:{
  title:'鹿頸頭版',
  win:'鹿頸畀你過咗先。我要搵張相證明我都有跟到你㗎！',
  loss:'鹿頸第一次贏你，德叔影咗成卷相。你知佢畀我揀幾多張？',
  neutral:'鹿頸嗰卷相，德叔話由我揀一張畀同學睇。',
  ask:'淨係揀得一張。起步嗰張我型啲，過線嗰張就有埋你。',
  paths:[
   {say:'揀最型嗰張，寫埋你個名。',now:'我練簽名練到支筆都冇墨喇。借支畀我，最後一次。',
    radio:'開跑喇，型就型呢一吓。',good:'你贏喎！我張相下面要加句「同佢鬥過」。',
    bad:'輸咗仲畀我睇你起步嗰張？嘩，早知跟你擺呢個姿勢。',
    tie:'打和？張相可唔可以簽兩個名？我留咗粒星畀你。',
    finish:'簽好喇。簽到出晒界，好彩德叔留咗條白邊。'},
   {say:'揀過線嗰張。我幫你寫句嘢。',now:'唔准寫「繼續努力」呀。我由小一睇到而家喇！',
    radio:'翔哥，諗到寫咩未呀？',good:'你又贏，寫「幾時輪到我教你」好冇？畀我威一次吖。',
    bad:'我諗到喇。寫「輸咗都肯畀我揀相嘅師傅」。',
    tie:'寫「一齊過線」。呢句我想用喺下次同你比賽。',
    finish:'張相等緊你寫字呀。寫完我就傳去同學個群組！'}
  ]
 },
 jia:{
  title:'箱底一張紙',
  win:'大潭場雨咁大都畀你守住。返去執箱，又有發現喇。',
  loss:'大潭你輸畀我嗰日，我返去執箱，有新發現。',
  neutral:'大潭嗰場雨之後，我攞個工具箱出嚟抹，箱底黐住張紙。',
  ask:'你細個個手掌印，五隻手指黑媽媽。點樣幫你留低好？',
  paths:[
   {say:'留返喺箱底。印多個而家嘅。',now:'你隻手而家咁大，要打斜先夠位喎。試吓啦。',
    radio:'印台借到喇，跑完洗手呀。',good:'贏咗就舉高手？借隻手嚟先。嘩，遮得晒細個嗰隻。',
    bad:'輸咗又揸實個拳頭。鬆開啦，五隻手指先印得靚。',
    tie:'打和喎。不如左手右手一齊印，睇吓邊隻大啲？',
    finish:'開箱啦。兩個手印中間，我幫你寫咗今日個日期。'},
   {say:'過膠吖。你印埋另一隻手。',now:'我幫你保管咁耐，張收據而家先打指模？',
    radio:'收據有我隻手，爭你簽收。',good:'贏咗都要簽收。嗱，我喺手掌心畫咗粒星獎你。',
    bad:'輸咗嗰個有得揀。簽收，定再寄存喺我度多一陣？',
    tie:'咁啱打和，收據寫兩個名。邊個唔見都要一齊搵。',
    finish:'過好膠喇。你細個隻手，同我而家隻手，爭半隻手指。'}
  ]
 },
 pei:{
  title:'六歲嗰支蠟燭',
  win:'東涌畀你贏咗，真係大個仔。仲記唔記得六歲嗰年呀？',
  loss:'東涌你輸咗，個嘴角同六歲嗰陣一模一樣。',
  neutral:'東涌嗰日講起你六歲生日，仲有樣嘢未講你知。',
  ask:'嗰支吹極都唔熄嘅蠟燭，想知邊個買，定邊個幫你吹熄？',
  paths:[
   {say:'邊個買？下次買返支畀佢。',now:'你講嘢算數呀。等我執好張枱，預定個位擺蛋糕。',
    radio:'我生日幾時？跑完話你知。',good:'贏咗，輪到你請啦。支蠟燭我買㗎，我認喇。',
    bad:'輸咗食啖甜嘢啦。嗱，嗰支蠟燭我買㗎，畀你報仇。',
    tie:'兩個一齊贏，買大啲個蛋糕囉。蠟燭照舊我買。',
    finish:'返到喇？我生日下個月初三。係呀，支蠟燭我買㗎。'},
   {say:'邊個幫我？我記得阿爸喺度笑。',now:'你阿爸笑到扶住張枱。仲有人笑到連副眼鏡都跌埋。',
    radio:'慢慢嚟，我留咗件蛋糕。',good:'贏咗有蛋糕食。幫你吹嗰個係德叔，記住切多件畀佢。',
    bad:'嗰次你吹極都唔得，德叔話一齊嚟。今場輸咗都可以搵佢。',
    tie:'兩個一齊過線呀？嗰日你同德叔都係一齊吹熄㗎。',
    finish:'係德叔呀。佢吹熄咗，仲猛話係你夠大啖氣。'}
  ]
 }
};

// R67 · Incoming letters are projected from story records. A reply freezes
// the exact race and conversation the sender was looking back on. The save
// contains decisions, never rendered dialogue, names, image paths or HTML.
const NightMail67=(()=>{
 'use strict';
 const roster={
  de:[[11,'keys','第一季 01 · 大帽山']],
  ting:[[12,'duel','第一季 02 · 大帽山練習賽']],
  wen:[[13,'form','第一季 03 · 荃錦公路']],
  ken:[[17,'duel','第一季 07 · 雙人決賽']],
  zhuo:[[20,'mo','第二季 · 車會盃首站']],
  luo:[[21,'21run','第二季 · 山頂夜更'],[34,'34run','第三季 · 九秒半']],
  qing:[[22,'22run','第二季 · 雨天照常'],[35,'35run','第三季 · 後排中間']],
  sen:[[23,'23run','第二季 · 第一次上堂']],
  qian:[[24,'24run','第二季 · 先問過佢']],
  qiao:[[25,'25run','第二季 · 開門嗰個'],[32,'32run','第三季 · 失焦']],
  xi:[[30,'30run','第三季 · 畢業相']],
  jia:[[31,'31run','第三季 · 水壩嗰邊']],
  pei:[[33,'33run','第三季 · 唔好郁']]
 };
 const tones={win:'勝出',loss:'落敗',draw:'平手',neutral:'完賽'};
 const endings={good:'勝出',bad:'落敗',tie:'平手',finish:'完賽'};
 const types={story:'故事',drama:'故事',duel:'山路對決',league:'車手挑戰',career:'車隊生涯'};
 const memories={
  de:['你話要返德記影全家福。地上兩個交叉，仲喺度㗎。','嗰餐川龍頭啖茶，記得預埋我。'],
  ting:['你話落到山腳先知邊個快。仲認唔認數呀？','你話太耐冇認真跑。我認得你認真嗰個樣。'],
  wen:['你哋講好咗要影全家福，我幫手校時間。','川龍飲茶？下次我坐近門口，幫你哋睇車。'],
  sen:['阿洛教你睇完山頂啲彎，今次輪到你講解。','晴姐嗰堂落雨，仲記唔記得佢問你乜？'],
  xi:['你話點都要影到德叔。留個位畀我幫手。','聽到你約阿婷跑最後一場。我幫你哋影。'],
  pei:['你想影德叔？我知邊個可以氹佢笑。','你約咗阿婷跑尾場？我一定帶埋部機嚟。'],
  ken:['你哋話輸嗰個請食飯，我可唔可以搭枱？','你哋講好一齊返去，唔好自己走咗喎。']
 };
 const keys={de:'promise34',ting:'bet',wen:'promise34',ken:'meal'};
 const fork={
  21:'嗰晚你專登上山頂搵我，呢卷膠紙有你份。',
  22:'嗰日咁大雨你都肯嚟，阿女記得你㗎。',
  24:'你揀咗山頂試車，我先有機會拍到你。',
  25:'嗰晚你肯等我收工，我先有時間慢慢影。',
  31:'好彩你嗰日揀咗嚟大潭搵我。',
  32:'你拎舊相嚟搵我，我都想畀你睇張新嘅。',
  34:'嗰日你搵我試腳架，膠紙就喺嗰陣唔見。',
  35:'多謝你特登問我企邊個位影相。'
 };
 const ids=Object.keys(roster),choice=n=>n===0||n===1;
 const validId=id=>typeof id==='string'&&Object.hasOwn(roster,id);
 const member=(obj,key)=>typeof key==='string'&&Object.hasOwn(obj,key);
 const exists=(events,key)=>events.some(e=>e.id===key);
 const paths=[[0],[1,2],[3],[4,5],[6]];
 function normalise(value){
  const rows={};
  for(const id of ids){
   const v=value?.rows?.[id];
   if(!v||!choice(v.pick)||!roster[id].some(([at])=>at===v.at)||
      !member(tones,v.out)||v.out==='draw'&&id!=='ken')continue;
   const row={at:v.at,out:v.out,pick:v.pick};
   if(memories[id]&&choice(v.past))row.past=v.past;
   const n=v.next;
   if(n&&Number.isInteger(n.route)&&n.route>=0&&n.route<=12&&member(types,n.mode)&&member(endings,n.result)){
    row.next={mode:n.mode,route:n.route,result:n.result,read:n.read===true}
   }
   rows[id]=row
  }
  const active=value?.active;
  return {rows,active:validId(active)&&rows[active]&&!rows[active].next?active:''}
 }
 const same=(a,b)=>a?.at===b?.at&&a?.pick===b?.pick&&a?.out===b?.out&&a?.past===b?.past;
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
 function outcome(at,first,second,third){
  if(at<20){
   if(at===11||at===13)return 'neutral'; // solo chapters have no opponent
   const team=first.team30;
   if(at===17&&team&&[team.xiang,team.ting,team.goal].every(Number.isFinite)&&team.goal>0&&team.xiang+team.ting===team.goal)return 'draw';
   const flag=first.clears?.[at-11]?.won;
   return typeof flag==='boolean'?flag?'win':'loss':'neutral'
  }
  const slot=at<30?second:third,id=at%10,index=paths.findIndex(a=>a.includes(id));
  const race=slot?.path?.[index]===id?slot?.runs?.[index]:null;
  if(typeof race?.win==='boolean'&&Number.isFinite(race.time)&&race.time>0)return race.win?'win':'loss';
  const prior=NightBonds.sanitizeTrail(slot);
  if(prior?.met&(1<<id))return prior.won&(1<<id)?'win':'loss';
  return 'neutral'
 }
 // Use only events already permitted by the three season gates and forks.
 function offer(id,events,first,second,third,mail){
  if(!validId(id))return null;
  const routes=roster[id].filter(row=>exists(events,row[1]));
  if(!routes.length)return null;
  const row=mail.rows[id],source=row?routes.find(r=>r[0]===row.at):routes.at(-1);
  if(!source)return null;
  const [at,,name]=source;
  const out=row?row.out:outcome(at,first,second,third);
  const prior=id==='sen'?({1:0,2:1})[second?.path?.[1]]:id==='xi'||id==='pei'?third?.dialogue30?.reply:first.choices?.[keys[id]];
  const past=row?row.past:prior;
  return {at,out,source:name+'　'+tones[out],past:choice(past)?past:undefined,
    pick:row?.pick??null,next:row?.next,active:mail.active===id,unread:!!row?.next&&!row.next.read}
 }
 function items(people,routes){
  return people.filter(p=>p.met&&p.mail67).map(p=>{
   const {id,name,rank,portrait,points}=p,v=p.mail67;
   const msg=MailText67[id],part=msg.paths[v.pick],n=v.next;
   return {id,name,rank,points,portrait,source:v.source,title:msg.title,
    previous:memories[id]?.[v.past]||fork[v.at]||'',intro:msg[v.out]||msg.neutral,ask:msg.ask,options:msg.paths.map(l=>l.say),
    pick:v.pick,now:part?.now||'',active:v.active,unread:v.unread,
    result:n?types[n.mode]+' · '+routes[n.route][0]+'　'+endings[n.result]:'',
    after:n?part[n.result]:''}
  })
 }
 function answer(save,people,id,pick){
  if(!validId(id)||!choice(pick))return false;
  const v=people.find(p=>p.id===id&&p.met)?.mail67,mail=normalise(save.mail67);
  if(!v||mail.rows[id])return false;
  const row={at:v.at,out:v.out,pick};
  if(choice(v.past))row.past=v.past;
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
  if(!member(types,mode)||!Number.isInteger(route)||route<0||route>12)return null;
  const pending=people.filter(p=>p.met&&p.mail67&&p.mail67.pick!==null&&!p.mail67.next);
  if(!pending.length)return null;
  const p=pending.find(v=>v.mail67.active)||pending.at(-1);
  const radio={id:p.id,text:MailText67[p.id].paths[p.mail67.pick].radio};
  return {mode,route,radio,waiting:pending.map(v=>({id:v.id,...v.mail67}))}
 }
 function finish(save,people,ticket,race){
  if(!ticket||!race.done)return [];
  const mail=normalise(save.mail67),changed=[];
  const result=!race.bot?'finish':race.teamDelta30===0?'tie':race.won?'good':'bad';
  for(const entry of ticket.waiting){
   const row=mail.rows[entry.id];
   if(!row||row.next||!same(entry,row)||!people.some(p=>p.id===entry.id&&p.mail67))continue;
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
 const scenes={ting:2,de:0,wen:6,ken:4,zhuo:3,luo:0,qing:1,sen:5,qian:2,qiao:6,xi:7,jia:4,pei:1};
 const received=p=>p.pick===0||p.pick===1;
 const tag=p=>!received(p)?'待回覆':p.after?(p.unread?'新回信':'已回信'):'待完賽';
 const fit=id=>Object.hasOwn(scenes,id)?id:'';
 function face(p,answer){
  const id=fit(p.id);
  // Ken's original photo has scenery on both sides. Everyone else has
  // separate, transparent neutral and smiling portraits.
  const src=answer&&id&&id!=='ken'?'./assets/'+id+'1.webp':esc(p.portrait);
  return '<img class="face67 '+id+'" alt="" draggable="false" src="'+src+'">'
 }
 function inbox(items,selected){
  const at=items.indexOf(selected),n=5,i=Math.floor(at/n),pages=Math.ceil(items.length/n);
  const step=d=>items[((i+d+pages)%pages)*n].id;
  return '<nav class="box67" aria-label="選擇來信"><div class="people67">'+items.slice(i*n,i*n+n).map(p=>
   '<button data-mail67="select" data-id67="'+esc(p.id)+'" aria-pressed="'+(p===selected)+'">'+
   '<span class="avatar67">'+face(p,false)+'</span><b>'+esc(p.name)+'</b><em class="'+(!received(p)?'fresh67':p.after?'done67':'')+'">'+tag(p)+'</em>'+
   '<span class="title67">'+esc(p.title)+'</span></button>').join('')+'</div>'+
   (pages>1?'<div class="pages67"><button data-mail67="select" data-id67="'+esc(step(-1))+'" aria-label="上一頁">'+left+'</button><b>'+ (i+1)+'　/　'+pages+'</b><button data-mail67="select" data-id67="'+esc(step(1))+'" aria-label="下一頁">'+right+'</button></div>':'')+'</nav>'
 }
 function scene(p,original){
  return '<section class="actor67"><div class="stand67">'+face(p,received(p)&&!original)+'</div>'+
   '<div class="name67"><small>'+esc(p.rank)+'　·　羈絆 '+esc(p.points)+'</small><h2>'+esc(p.name)+'</h2>'+
   (p.previous?'<p>'+esc(p.previous)+'</p>':'')+'</div></section>'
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
   const tail=p.after?'<div class="return67"><small>'+flag+esc(p.result)+'<strong>'+(p.points<100?'羈絆 +2':'羈絆已滿')+'</strong></small><p>'+esc(p.after)+'</p></div>':
    '<div class="wait67"><p>'+(p.active?esc(p.name)+'會在下一場用對講機聯絡你。<br>':'')+'跑完故事正賽、車隊生涯、山路對決或車手挑戰，就會收到回信。</p>'+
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
  const cover='<div class="sky67" style="background-image:url(./assets/set'+(scenes[fit(id)]??0)+'.webp)"></div>';
  const empty='<div class="empty67">'+letter+'<h2>還未收到來信</h2><p>完成第一季 01，就會收到第一封信。</p><button class="go67" data-mail67="drive">前往故事'+right+'</button></div>';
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
