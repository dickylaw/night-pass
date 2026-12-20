// 港山夜行 · 三季主線。shot preserves original shot numbers across races and branches.
// CH14 shot 09 belongs to the hand-over between relay legs, not to pre-race dialogue.
const Scenes80=(()=>{
 'use strict';
 const chapters=[
  {"n":0,"season":1,"title":"兩格空白","place":"荃灣・德記車房","summary":"手冊裏的兩格空白，一條七年沒用過的車匙。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"細個填學生手冊，『緊急聯絡人電話』嗰欄有兩格空白。","bg":"frame31","stage":"book","mode":"旁白"},
    {"shot":2,"id":"sho","who":"阿翔","words":"老豆走咗之後，第一格我寫咗阿媽；第二格，我偷偷寫咗荃灣德記車房個號碼。","bg":"frame31","stage":"book2","mode":"旁白"},
    {"shot":3,"id":"sho","who":"阿翔","words":"放學落大雨，冇帶遮。德記道閘永遠留半個人位，入面有盞黃燈。","bg":"set4","stage":"-","mode":"旁白"},
    {"shot":4,"id":"tak","who":"德叔","words":"企喺門口做乜？對鞋濕晒就唔好踩入我塊油地。洗咗手先，開飯喇。","bg":"set0","stage":"d"},
    {"shot":5,"id":"sho","who":"阿翔","words":"最入面嗰個位，七年冇泊過客車。塊白布一揭開，就見到老豆架『廿四號』。","bg":"set0","stage":"-","mode":"旁白"},
    {"shot":6,"id":"sho","who":"阿翔","words":"德叔，今日換晒條新皮帶，係咪可以著車聽下聲？","bg":"set0","stage":"dx"},
    {"shot":7,"id":"tak","who":"德叔","words":"聽聲？你連離合器個咬合點都未摸熟，著咩車？呢架嘢唔係玩具。","bg":"set0","stage":"dx"},
    {"shot":8,"id":"ting","who":"阿婷","words":"師傅——！我買咗深井燒鵝脾返嚟呀，仲熱㗎！","bg":"set4","stage":"t"},
    {"shot":9,"id":"sho","who":"阿翔","words":"阿婷中三嗰年陪阿媽嚟換胎，之後日日揹住書包嚟，磨到德叔肯收徒。","bg":"set4","stage":"t","mode":"旁白"},
    {"shot":10,"id":"ting","who":"阿婷","words":"阿翔，唔好黑面啦。師傅今朝先偷偷幫你換咗迫力油呀！","bg":"set0","stage":"tx"},
    {"shot":11,"id":"tak","who":"德叔","words":"我驚啲舊油漏到成地都係咋！死女包，坐埋我個廿五號車手位，仲咁多嘢講！","bg":"set0","stage":"dt"},
    {"shot":12,"id":"ting","who":"阿婷","words":"你話捱唔到三點㗎！雨停喇，阿翔，敢唔敢跟廿五號上大帽山兜個圈？","bg":"set0","stage":"tx"},
    {"shot":13,"id":"tak","who":"德叔","words":"……算數。收埋七年，架車擺喺度都會生鏽。","bg":"set0","stage":"d"},
    {"shot":14,"id":"tak","who":"德叔","words":"天光之前，架車要泊返入嚟。……你都係。","bg":"cg00","stage":"-","print":"紅車匙"},
    {"shot":15,"id":"sho","who":"阿翔","words":"放心，我唔會整花你塊招牌。","bg":"cg00","stage":"-","print":"廿四號"},
    {"shot":16,"id":"sho","who":"阿翔","words":"隔咗七年，廿四號再著車。我終於明，點解老豆當年唔肯收油。","bg":"pass4","stage":"-","mode":"旁白"},
    {"shot":17,"id":"ting","who":"阿婷","words":"喂，收到未？條路仲有啲濕，胎又未暖。頭兩個彎跟住我對尾燈落！","bg":"pass3","stage":"~t","mode":"對講機"},
    {"shot":18,"id":"sho","who":"阿翔","words":"收到。廿五號，你唔好轉個頭就畀我超咗車。","bg":"pass3","stage":"~x","mode":"對講機"},
    {"shot":19,"id":"ting","who":"阿婷","words":"口氣咁大？等你過到頭兩個髮夾彎先講啦——三、二、一，行！","bg":"pass3","stage":"~t","mode":"對講機"}
   ],
   post:[
    {"shot":20,"id":"ting","who":"阿婷","words":"嘩，你真係第一次揸佢落山？頭先個右彎你拖波入得仲狠過我喎。","bg":"set2","stage":"tx"},
    {"shot":21,"id":"ting","who":"阿婷","words":"……咦？呢把聲唔係新界車喎。咁夜仲有港島車過嚟大帽山？","bg":"set2","stage":"t"},
    {"shot":22,"id":"man","who":"神秘女聲","words":"廿四號？傳聞德記架車封咗七年——睇嚟今晚過海，冇白行一趟。","bg":"cg01","stage":"-","mode":"車窗後"},
    {"shot":23,"id":"sho","who":"阿翔","words":"七年前，返到德記嘅得廿四號。老豆唔喺車度，究竟係邊個揸返嚟？","bg":"core","stage":"-","mode":"旁白","print":"開舖"}
   ],
   radio:[],
  },
  {"n":1,"season":1,"title":"唔係你架車，唔好踩盡","place":"大帽山・閘口","summary":"黑色 R32 攔在閘口。三秒之內，別跟丟她的尾燈。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"凌晨兩點零四分，又落返毛毛雨。對面架黑色 R32，副偈定到有啲得人驚。","bg":"set2","stage":"-","mode":"旁白"},
    {"shot":2,"id":"man","who":"嘉雯","words":"我叫嘉雯，港島過嚟。聽講荃灣德記出返架廿四號，特登過海試下斤兩。","bg":"cg01","stage":"-","print":"女王登場"},
    {"shot":3,"id":"ting","who":"阿婷","words":"阿翔，港島『黑影』落山出名唔收油。你第一晚揸廿四號，唔使同佢硬撼。","bg":"set2","stage":"tx"},
    {"shot":4,"id":"sho","who":"阿翔","words":"唔係踩盡先叫快。你想點跑？","bg":"set2","stage":"x"},
    {"shot":5,"id":"man","who":"嘉雯","words":"口氣似足佢。你套乾地胎落到半山實跣。唔係你架車，唔好踩盡。","bg":"set2","stage":"wx"},
    {"shot":6,"id":"sho","who":"阿翔","words":"門鎖換咗，車匙自然有新主人。講規矩。","bg":"set2","stage":"wx"},
    {"shot":7,"id":"man","who":"嘉雯","words":"去到荃錦坳，你慢我三秒之內，今晚呢條路嘅規矩由你講。","bg":"set2","stage":"w"},
    {"shot":8,"id":"man","who":"嘉雯","words":"過咗三秒就……乖乖返車房幫德叔掃地。","bg":"set2","stage":"w"},
    {"shot":9,"id":"ting","who":"阿婷","words":"阿翔，過咗第一個髮夾彎先好信佢嘅煞車燈，佢最鍾意假煞陰人！","bg":"pass3","stage":"~t","mode":"對講機"}
   ],
   post:[
    {"shot":10,"id":"sho","who":"阿翔","words":"過線嗰一刻，我隻手仲喺度微微震。唔係驚，係廿四號嘅反應比我諗中更聽話。","bg":"cg07","stage":"-","mode":"旁白","print":"霧中尾燈"},
    {"shot":11,"id":"man","who":"嘉雯","words":"算你過關。喺微雨之下用舊胎咬到落山，唔怪得德叔肯交條紅車匙出嚟。","bg":"pass0","stage":"w"},
    {"shot":12,"id":"sho","who":"阿翔","words":"頭先你講『口氣似足佢』——你識我老豆？","bg":"pass0","stage":"wx"},
    {"shot":13,"id":"man","who":"嘉雯","words":"七年前行過大帽山嘅人，邊個唔識老廿四號？","bg":"pass0","stage":"w"},
    {"shot":14,"id":"ting","who":"阿婷","words":"阿翔冇事吖嘛？嘩，你真係咬得住黑影呀？！","bg":"pass0","stage":"tx"},
    {"shot":15,"id":"man","who":"嘉雯","words":"小朋友，今日只係熱身。記住一件事——當年同你老豆一齊上山嘅，唔止一架車。","bg":"pass0","stage":"w"},
    {"shot":16,"id":"ting","who":"阿婷","words":"阿翔，佢最後嗰句咩意思？","bg":"pass0","stage":"tx"},
    {"shot":17,"id":"sho","who":"阿翔","words":"返車房先。德叔仲留緊盞燈等我哋。","bg":"pass0","stage":"x","print":"初試啼聲"},
    {"shot":18,"id":"sho","who":"阿翔","words":"嗰晚返到德記，德叔一句都冇問輸贏，只係默默幫我換咗四條新雨胎。","bg":"set4","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"ting","who":"阿婷","words":"起步唔好太急，地面有水漬，睇住胎溫同抓地力！","cue":"起跑"},
    {"id":"man","who":"嘉雯","words":"太慢啦，荃灣仔。喺港島呢啲速度連閘口都未出到。","cue":"首個髮夾彎"},
    {"id":"man","who":"嘉雯","words":"咦……呢個入彎角度？你真係第一次揸廿四號？","cue":"距離縮至 50m 內"},
    {"id":"ting","who":"阿婷","words":"靚呀！咬住內線唔好放，佢轉彎重心已經向外飄喇！","cue":"阿翔反超瞬間"},
    {"id":"tak","who":"德叔","words":"喂！整花條沙板你今晚自己補灰！","cue":"碰撞警告"}
   ],
  },
  {"n":2,"season":1,"title":"起步區重逢","place":"荃錦公路","summary":"一把熟悉的聲音，和車房裏一個空了五年的工具櫃。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"同嘉雯跑完嗰晚，隔咗三日，德記門口多咗張字條。『荃錦上山，一點見。』","bg":"pass4","stage":"-","mode":"旁白"},
    {"shot":2,"id":"ken","who":"阿健","words":"五年冇見，阿翔。德叔最後都係留咗架廿四號畀你。","bg":"cg02","stage":"-","print":"舊師兄"},
    {"shot":3,"id":"sho","who":"阿翔","words":"健哥……你返咗荃灣？","bg":"pass4","stage":"kx"},
    {"shot":4,"id":"ting","who":"阿婷","words":"阿健哥，師傅當年講過——","bg":"pass4","stage":"kt"},
    {"shot":5,"id":"ken","who":"阿健","words":"五年前佢話我為咗贏連命都唔要，趕我走。今晚睇下佢個乖仔有幾快！","bg":"pass4","stage":"kx"},
    {"shot":6,"id":"sho","who":"阿翔","words":"德叔從來冇唔認你係徒弟，你張工具櫃到今日都仲留喺度。","bg":"pass4","stage":"kx"},
    {"shot":7,"id":"ken","who":"阿健","words":"廢話少講。荃錦上山講扭力同膽色——跟得上我條煞車線，我先當你係廿四號。","bg":"pass4","stage":"k","print":"雙車對峙"},
    {"shot":8,"id":"ting","who":"阿婷","words":"阿翔小心！健哥以前喺車房最叻極限遲煞，千祈唔好跟住佢個煞車燈踩迫力！","bg":"pass3","stage":"~t","mode":"對講機"}
   ],
   post:[
    {"shot":9,"id":"ken","who":"阿健","words":"……五年冇跑荃錦，估唔到會輸畀個當年連偈油都唔識換嘅細路。","bg":"set2","stage":"k"},
    {"shot":10,"id":"sho","who":"阿翔","words":"健哥，五年前你點解要接出面嘅地下賭車？","bg":"set2","stage":"kx"},
    {"shot":11,"id":"ken","who":"阿健","words":"我想知老陳當年輸畀邊個。接咗單先知，港島班莊家根本冇諗住同你鬥車。","bg":"set2","stage":"k"},
    {"shot":12,"id":"ting","who":"阿婷","words":"即係嘉雯背後嗰班人？","bg":"set2","stage":"kt"},
    {"shot":13,"id":"ken","who":"阿健","words":"嘉雯只係前鋒，佢自己都有數要追。真正喺後面收錢嗰個，叫雷總。","bg":"set2","stage":"k"},
    {"shot":14,"id":"ken","who":"阿健","words":"聽我一句，攞到你想知嘅嘢就收手。有啲人落山唔係為咗返屋企。","bg":"set2","stage":"kx"},
    {"shot":15,"id":"ken","who":"阿健","words":"同德叔講聲——我個工具櫃，唔使再幫我抹塵喇。","bg":"set2","stage":"k"},
    {"shot":16,"id":"sho","who":"阿翔","words":"望住健哥尾燈消失喺山腰，我第一次覺得，呢張『夜行通行證』原來有啲重。","bg":"set0","stage":"d","mode":"旁白","print":"雨前試車"}
   ],
   radio:[
    {"id":"ken","who":"阿健","words":"上山睇馬力，更睇你幾時敢踩盡！","cue":"起跑"},
    {"id":"ken","who":"阿健","words":"仲用德叔教嗰套穩陣路線？太天真喇！","cue":"連續 S 彎"},
    {"id":"ting","who":"阿婷","words":"就係而家！佢出彎轉速跌咗少少，靠內線拖波搶過去！","cue":"咬近車尾"},
    {"id":"sho","who":"阿翔","words":"德叔教嘅唔係慢，係留返兩成胎力去最後三個彎。","cue":"尾段反超"},
    {"id":"ken","who":"阿健","words":"……癡線，呢個入彎節奏完全係老陳個模。","cue":"衝線"}
   ],
  },
  {"n":3,"season":1,"title":"廿五號嘅背影","place":"深井海旁","summary":"廿五號攔在車頭。這一次，阿婷想認真跑一場。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"跑完荃錦返到德記，正想校硬條避震，廿五號就打橫泊咗喺我車頭。","bg":"pass1","stage":"-","mode":"旁白"},
    {"shot":2,"id":"ting","who":"阿婷","words":"落車。唔係，唔好落車——今晚你同我跑一轉深井段。","bg":"pass1","stage":"t"},
    {"shot":3,"id":"sho","who":"阿翔","words":"做咩無端端約戰？我仲要校尾翼角度。","bg":"pass1","stage":"tx"},
    {"shot":4,"id":"ting","who":"阿婷","words":"荃錦最後兩個彎，你知唔知自己幾搏命？個車尾跳晒，你隻腳郁都冇郁過！","bg":"pass1","stage":"t"},
    {"shot":5,"id":"sho","who":"阿翔","words":"唔踩盡，點追得返七年前蝕咗嘅時間？","bg":"pass1","stage":"x"},
    {"shot":6,"id":"ting","who":"阿婷","words":"你想查真相，定係學你老豆一去唔返？贏到我，過海嗰日廿五號陪你去。","bg":"pass1","stage":"t"},
    {"shot":7,"id":"ting","who":"阿婷","words":"但係如果你輸咗，呢個月乖乖留喺德記聽我同師傅話！唔准讓賽！","bg":"pass1","stage":"t","print":"廿五號笑顔"},
    {"shot":8,"id":"sho","who":"阿翔","words":"好。廿五號，睇下你呢幾年喺德叔度偷咗幾多師。","bg":"pass1","stage":"tx"}
   ],
   post:[
    {"shot":9,"id":"ting","who":"阿婷","words":"唔係我想阻你查老陳叔嘅事。我只係驚……德叔已經等咗七年，唔想佢連你都要等。","bg":"cg03","stage":"-","print":"深井夜風"},
    {"shot":10,"id":"sho","who":"阿翔","words":"對唔住，頭先口氣太硬。","bg":"pass1","stage":"tx"},
    {"shot":11,"id":"ting","who":"阿婷","words":"難得聽你講對唔住喎，早知開錄音啦。","bg":"pass1","stage":"t"},
    {"shot":12,"id":"ting","who":"阿婷","words":"中三嗰年日日嚟德記，一來鍾意車，二來……見你成日一個人坐喺廿四號隔籬。","bg":"cg03","stage":"-"},
    {"shot":13,"id":"sho","who":"阿翔","words":"原來你唔係為咗師傅啲燒鵝脾？","bg":"pass1","stage":"tx"},
    {"shot":14,"id":"ting","who":"阿婷","words":"燒鵝脾都好重要㗎！走啦，我肚餓，去深井食碗雲吞麵先返車房！","bg":"pass1","stage":"tx"},
    {"shot":15,"id":"ting","who":"阿婷","words":"講明先，過海踢館嗰陣，對講機主頻道要留返畀我做你領航員。","bg":"ins7","stage":"-","print":"車房宵夜"},
    {"shot":16,"id":"sho","who":"阿翔","words":"一直都係你。","bg":"set1","stage":"tx"}
   ],
   radio:[
    {"id":"ting","who":"阿婷","words":"深井海旁風大，出彎唔好靠太出，會食側風㗎！","cue":"起跑"},
    {"id":"ting","who":"阿婷","words":"喂！我唔係講笑㗎，你再唔收心養性我真係唔放你過！","cue":"中段纏鬥"},
    {"id":"sho","who":"阿翔","words":"放心，今次我睇住胎溫跑，冇亂嚟。","cue":"並排入彎"},
    {"id":"ting","who":"阿婷","words":"……衰仔，你呢個出彎線路真係好睇過我少少！","cue":"終段衝刺"},
    {"id":"ting","who":"阿婷","words":"呼——算你贏半個車位啦！","cue":"衝線"}
   ],
  },
  {"n":4,"season":1,"title":"胎溫未夠","place":"大帽山・上山","summary":"晨霧未散，冷胎還沒抓實路面，嘉雯已經等在山下。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"嘉雯冇約凌晨，反而約咗天光前五點。佢話夜晚睇唔清一個人嘅眼神。","bg":"pass2","stage":"-","mode":"旁白"},
    {"shot":2,"id":"man","who":"嘉雯","words":"遲咗兩分鐘，廿四號。港島嗰邊遲到係要罰飲三杯嘅。","bg":"cg04","stage":"-","print":"晨霧大帽"},
    {"shot":3,"id":"sho","who":"阿翔","words":"我唔飲酒，我嚟攞答案。你上次話當年同我老豆一齊上山嘅唔止一架車，邊個？","bg":"pass2","stage":"wx"},
    {"shot":4,"id":"man","who":"嘉雯","words":"咁心急？落山靠膽，上山先睇得出你同副偈有幾多料。","bg":"pass2","stage":"wx"},
    {"shot":5,"id":"sho","who":"阿翔","words":"贏咗今場，你全盤托出？","bg":"pass2","stage":"wx"},
    {"shot":6,"id":"man","who":"嘉雯","words":"贏到我，我連我阿哥點解欠雷總錢都講埋你聽。唔過癮咩？","bg":"pass2","stage":"w"},
    {"shot":7,"id":"man","who":"嘉雯","words":"清晨路面凍，胎溫起得慢——唔好頭三個彎就跣出草叢呀。","bg":"pass2","stage":"w"},
    {"shot":8,"id":"ting","who":"阿婷","words":"阿翔我喺山腰睇住錶呀！佢今次換咗半熱熔胎，前兩公里係你唯一拉近嘅機會！","bg":"pass2","stage":"~t","mode":"對講機"}
   ],
   post:[
    {"shot":9,"id":"man","who":"嘉雯","words":"七年前嗰晚落黑雨，我阿哥喺雷總個地下盤口買重咗老廿四號贏。","bg":"set7","stage":"w","print":"破曉前約定"},
    {"shot":10,"id":"sho","who":"阿翔","words":"結果我老豆失蹤，盤口作廢？","bg":"set7","stage":"wx"},
    {"shot":11,"id":"man","who":"嘉雯","words":"雷總話你老豆縮沙，判佢輸，逼我阿哥賠三倍。賣埋車房，走咗去外地捱。","bg":"set7","stage":"w"},
    {"shot":12,"id":"sho","who":"阿翔","words":"我老豆唔會臨陣退縮。","bg":"set7","stage":"x"},
    {"shot":13,"id":"man","who":"嘉雯","words":"我見到架灰車熄晒燈衝落山。仲聽到雷總同『赤柱紅線』啲人講起第二條車匙。","bg":"set7","stage":"wx"},
    {"shot":14,"id":"sho","who":"阿翔","words":"第二條車匙？","bg":"set7","stage":"x"},
    {"shot":15,"id":"man","who":"嘉雯","words":"想查落去，遲早要過海。不過贏埋我下一場，我先肯帶你去。","bg":"set7","stage":"w"},
    {"shot":16,"id":"man","who":"嘉雯","words":"下次落雨，我再搵你。唔好輸畀其他人先呀，廿四號。","bg":"set7","stage":"wx"}
   ],
   radio:[
    {"id":"man","who":"嘉雯","words":"清晨胎冷，頭兩個彎睇你點控油門。","cue":"起跑"},
    {"id":"ting","who":"阿婷","words":"佢條胎未起溫，推高轉速咬實佢車尾！","cue":"霧區長坡"},
    {"id":"man","who":"嘉雯","words":"好戲先啱啱開始——我條胎熱晒喇。","cue":"嘉雯反撲"},
    {"id":"sho","who":"阿翔","words":"熱得太遲，內線我攞咗。","cue":"最後髮夾彎"},
    {"id":"man","who":"嘉雯","words":"……你個人比想像中更難纏。","cue":"衝線"}
   ],
  },
  {"n":5,"season":1,"title":"壞咗嘅轉速錶","place":"大埔滘","summary":"師兄的轉速錶壞了。今晚，誰帶他回家？",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"阿健約我去大埔滘再跑一次。我一落車，就聽到佢副偈有啲敲缸聲。","bg":"pass3","stage":"-","mode":"旁白"},
    {"shot":2,"id":"sho","who":"阿翔","words":"健哥，你個轉速錶同迫力皮都有問題，落大雨仲跑？","bg":"set2","stage":"kx"},
    {"shot":3,"id":"ken","who":"阿健","words":"雷總班人聽晚收數。贏唔到廿四號，我以後唔使喺新界揸車。上車！","bg":"set2","stage":"k"},
    {"shot":4,"id":"ting","who":"阿婷","words":"阿翔，佢架車根本頂唔到雨天高速彎，你叫佢停手呀！","bg":"set2","stage":"~t","mode":"對講機"},
    {"shot":5,"id":"sho","who":"阿翔","words":"好，我同你跑。松仔園嗰頭積水深，唔好逞強。","bg":"set2","stage":"kx"},
    {"shot":6,"id":"ken","who":"阿健","words":"收聲！我點揸唔使你教！","bg":"set2","stage":"k"},
    {"shot":7,"id":"sho","who":"阿翔","words":"嗰晚大埔滘落大雨，水撥開到盡都睇唔清。我淨係想佢平安返到德記。","bg":"frame23","stage":"-","mode":"旁白"}
   ],
   post:[
    {"shot":8,"id":"ken","who":"阿健","words":"頭先我甩尾，你一腳油就可以走咗去。做乜仲留喺度睇住我呀？","bg":"set2","stage":"k","print":"雨夜拉車"},
    {"shot":9,"id":"sho","who":"阿翔","words":"你撞落欄杆，我贏嚟做乜？師傅教過，行夜山唔係搏命。","bg":"set2","stage":"kx"},
    {"shot":10,"id":"ken","who":"阿健","words":"……多謝。五年前如果有人拉我一把，我可能唔會走到今日。","bg":"set2","stage":"k"},
    {"shot":11,"id":"tak","who":"德叔","words":"……咁夜拖架爛車返嚟，想我唔使瞓？","bg":"set0","stage":"d","print":"並肩修車"},
    {"shot":12,"id":"ken","who":"阿健","words":"師傅，對唔住。架車我聽日一早搵拖車……","bg":"set0","stage":"dk"},
    {"shot":13,"id":"tak","who":"德叔","words":"你個工具櫃喺最入面，自己換迫力皮。換唔好唔准走。","bg":"set0","stage":"dk"},
    {"shot":14,"id":"ken","who":"阿健","words":"……係，師傅。","bg":"cg05","stage":"-"},
    {"shot":15,"id":"ting","who":"阿婷","words":"健哥，你坐返以前個位呀。我去攞多對筷子。","bg":"cg05","stage":"-"},
    {"shot":16,"id":"sho","who":"阿翔","words":"坐低食到一半，健哥先肯再開口。『赤柱紅線……我識人。』","bg":"cg05","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"ting","who":"阿婷","words":"大埔滘有幾個彎積晒水，唔好太貼路邊！","cue":"起跑"},
    {"id":"ken","who":"阿健","words":"讓開！今日點都要贏一次！","cue":"中段追逐"},
    {"id":"ting","who":"阿婷","words":"唔好呀！佢後輪食咗水膜，架車甩尾喇！","cue":"危機爆發"},
    {"id":"sho","who":"阿翔","words":"健哥收油！唔好踩死迫力，反軚跟住我車尾！","cue":"阿翔護航切位"},
    {"id":"ken","who":"阿健","words":"……你點解唔趁機衝過線？","cue":"化險為夷"}
   ],
  },
  {"n":6,"season":1,"title":"德叔嘅條件","place":"鹿頸路","summary":"德叔從口袋裏掏出舊碼錶，指針歸零。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"我話要過海搵第二條匙。德叔冇鬧我，叫我第二朝五點揸廿四號嚟鹿頸。","bg":"set7","stage":"-","mode":"旁白"},
    {"shot":2,"id":"tak","who":"德叔","words":"鹿頸路窄彎密，大馬力冇著數。你老豆過海之前，就喺呢度練入彎。","bg":"set7","stage":"d","print":"舊碼錶"},
    {"shot":3,"id":"sho","who":"阿翔","words":"師傅，你要我跑幾多？","bg":"set7","stage":"dx"},
    {"shot":4,"id":"tak","who":"德叔","words":"破到佢個紀錄，過海我唔阻你，仲幫你校埋廿四號個高轉。","bg":"cg06","stage":"-"},
    {"shot":5,"id":"tak","who":"德叔","words":"跑唔入，乖乖留喺荃灣幫我換偈油。港島嗰班人食人唔𦧲骨，未夠班唔好上去送頭。","bg":"set7","stage":"d"},
    {"shot":6,"id":"ting","who":"阿婷","words":"阿翔加油呀！破咗紀錄師傅要請食茶餐廳早餐！","bg":"set7","stage":"t"},
    {"shot":7,"id":"sho","who":"阿翔","words":"收到。開始計時。","bg":"set7","stage":"x"}
   ],
   post:[
    {"shot":8,"id":"tak","who":"德叔","words":"……快過佢零點四秒。","bg":"set7","stage":"d","print":"鹿頸晨光"},
    {"shot":9,"id":"sho","who":"阿翔","words":"師傅，咁即係過關？","bg":"set7","stage":"dx"},
    {"shot":10,"id":"tak","who":"德叔","words":"過到海唔好輸畀港島啲二世祖，失禮德記。","bg":"set7","stage":"dx"},
    {"shot":11,"id":"tak","who":"德叔","words":"仲有……如果真係見到『第二條匙』，唔好一個人硬衝。記得打電話返嚟。","bg":"set7","stage":"d"},
    {"shot":12,"id":"sho","who":"阿翔","words":"我電話緊急聯絡人嗰欄，永遠都係德記個號碼。","bg":"set7","stage":"x"},
    {"shot":13,"id":"ting","who":"阿婷","words":"企定唔好郁！影張相紀念廿四號正式出師——三、二、一！","bg":"set7","stage":"mentor","print":"師徒合照"},
    {"shot":14,"id":"tak","who":"德叔","words":"喂！影乜鬼呀，快啲去食沙嗲牛麵啦！","bg":"set7","stage":"-"},
    {"shot":15,"id":"sho","who":"阿翔","words":"當晚，嘉雯傳嚟訊息：『大帽山全段，驟雨。贏埋我，帶你過海。』","bg":"pass6","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"tak","who":"德叔","words":"唔好理轉速燈，聽副偈把聲升檔！","cue":"起跑"},
    {"id":"tak","who":"德叔","words":"左彎早半拍收油，車頭入到彎心先好補油！","cue":"窄彎連發"},
    {"id":"ting","who":"阿婷","words":"分段時間快咗 0.2 秒！保持呢個節奏！","cue":"中段報時"},
    {"id":"tak","who":"德叔","words":"最後一個回頭彎，信條胎，唔好猶豫！","cue":"最後直路前"},
    {"id":"ting","who":"阿婷","words":"過線！快過舊紀錄零點四秒呀！！","cue":"衝線"}
   ],
  },
  {"n":7,"season":1,"title":"過海之前","place":"大帽山・山頂","summary":"再遇黑影。這晚，要跑完大帽山全程。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"上次跑到荃錦坳。今晚落埋荃灣，8.18 公里，落差 675 米。","bg":"pass4","stage":"-","mode":"旁白"},
    {"shot":2,"id":"man","who":"嘉雯","words":"德叔幫你改完高轉設定？聽聲都知你架廿四號唔同咗。","bg":"pass4","stage":"wx"},
    {"shot":3,"id":"man","who":"嘉雯","words":"過咗海，冇人理你老豆係邊個。今晚我唔會留手，贏到我先好過嚟。","bg":"pass4","stage":"w"},
    {"shot":4,"id":"sho","who":"阿翔","words":"咁就唔好留手。我想睇下港島王牌真正嘅速度。","bg":"pass4","stage":"x"},
    {"shot":5,"id":"ting","who":"阿婷","words":"阿翔！阿健哥幫我哋睇實山腰積水點，無線電全程接通！","bg":"pass4","stage":"t"},
    {"shot":6,"id":"ken","who":"阿健","words":"中段三個髮夾彎最跣，提早半秒點迫力。唔好輸呀，廿四號。","bg":"pass4","stage":"~k","mode":"對講機"},
    {"shot":7,"id":"man","who":"嘉雯","words":"德記全隊出動呀？好——等我見識下你哋點守住呢座山。","bg":"pass4","stage":"w","print":"女王認同"},
    {"shot":8,"id":"sho","who":"阿翔","words":"車胎咬實條濕路嗰下，成座山淨係聽到副偈同自己個心跳。","bg":"cg07","stage":"-","mode":"旁白"},
    {"shot":9,"id":"ting","who":"阿婷","words":"全段開始！咬實佢，唔好畀佢喺前段拉開！","bg":"cg07","stage":"-","print":"並肩作戰"}
   ],
   post:[
    {"shot":10,"id":"man","who":"嘉雯","words":"恭喜你，廿四號。大帽山守門章同『赤柱紅線』入場券都係你嘅。","bg":"pass4","stage":"wx","print":"過海通行章"},
    {"shot":11,"id":"sho","who":"阿翔","words":"『赤柱紅線』……主事人係邊個？","bg":"pass4","stage":"x"},
    {"shot":12,"id":"man","who":"嘉雯","words":"沈詠詩，行內叫佢 Vivienne。佢手上條紅車匙同你嗰條一模一樣。","bg":"pass4","stage":"w"},
    {"shot":13,"id":"ting","who":"阿婷","words":"真係有第二條匙？！","bg":"pass4","stage":"tx"},
    {"shot":14,"id":"man","who":"嘉雯","words":"過到海之後，小心啲唔好畀班港島女人迷魂呀，荃灣仔。大潭道見。","bg":"pass4","stage":"w"},
    {"shot":15,"id":"sho","who":"阿翔","words":"推開半落嘅鐵閘，德叔伏喺工作枱上瞓著咗，門口盞黃燈仲亮緊。","bg":"set4","stage":"-","mode":"旁白","print":"回程留燈"},
    {"shot":16,"id":"sho","who":"阿翔","words":"師傅，我哋返嚟喇。","bg":"pass6","stage":"-","print":"德記燈火"},
    {"shot":17,"id":"ting","who":"阿婷","words":"聽晚，真係要過紅隧喇？","bg":"set0","stage":"tx"},
    {"shot":18,"id":"sho","who":"阿翔","words":"嗯。去攞返原本屬於德記嘅嘢。","bg":"pass0","stage":"-"}
   ],
   radio:[
    {"id":"man","who":"嘉雯","words":"全段 8 公里，睇下你套胎頂唔頂到落山腳！","cue":"起跑"},
    {"id":"ken","who":"阿健","words":"前面右急彎有落葉積水，收兩成油切內！","cue":"中段濃霧"},
    {"id":"man","who":"嘉雯","words":"雨大咗！敢唔敢喺呢度同我鬥遲煞？！","cue":"驟雨加劇"},
    {"id":"ting","who":"阿婷","words":"就係而家！佢出彎打滑咗半秒，踩盡過佢！！","cue":"終段反超"},
    {"id":"man","who":"嘉雯","words":"……靚絕。呢一仗，我輸得心服。","cue":"衝線"}
   ],
  },
  {"n":8,"season":2,"title":"過隧道唔同規矩","place":"紅磡・海底隧道","summary":"過了海，廿四號在別人手上看見熟悉的紅色。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"一出紅隧，連陣味都唔同。山霧同偈油，換咗香水同超跑嘅死氣喉味。","bg":"pass0","stage":"-","mode":"旁白"},
    {"shot":2,"id":"ting","who":"阿婷","words":"嘩……成場都係過百萬嘅車，我哋架廿四號同廿五號泊喺度好似嚟送外賣咁。","bg":"pass0","stage":"t"},
    {"shot":3,"id":"jason","who":"Jason","words":"邊個放荃灣車房仔入嚟？嘉雯你唔係話呢個就係大帽山新守門人嘛？","bg":"pass0","stage":"j","print":"超跑挑釁"},
    {"shot":4,"id":"sho","who":"阿翔","words":"我唔係嚟睇車展。沈詠詩喺邊？","bg":"pass0","stage":"jx"},
    {"shot":5,"id":"viv","who":"Vivienne","words":"叫得我全名，睇嚟嘉雯冇少講我壞話。你就係陳永傑個仔？","bg":"pass0","stage":"v","print":"港島夜色"},
    {"shot":6,"id":"viv","who":"Vivienne","words":"廿四號比相入面殘咗。你老豆留低畀我嗰條紅匙，我幫佢保管咗七年。","bg":"cg08","stage":"-","print":"第二條紅匙"},
    {"shot":7,"id":"sho","who":"阿翔","words":"點樣先肯還返畀我？","bg":"pass0","stage":"x"},
    {"shot":8,"id":"viv","who":"Vivienne","words":"荃灣仔過咗海，最易水土不服。想傾條件？大潭道贏咗 Jason 先。","bg":"pass0","stage":"v"}
   ],
   post:[
    {"shot":9,"id":"jason","who":"Jason","words":"大潭道水壩太窄，我施展唔開咋。有種下星期去石澳道再跑過！","bg":"pass4","stage":"j"},
    {"shot":10,"id":"sho","who":"阿翔","words":"Jason 我贏咗。車匙呢？","bg":"pass4","stage":"jx"},
    {"shot":11,"id":"viv","who":"Vivienne","words":"你贏嘅係守門員，未贏我。況且你條避震，入高速彎嗰陣已經嗌緊救命。","bg":"pass4","stage":"vx"},
    {"shot":12,"id":"sho","who":"阿翔","words":"佢一眼就睇得出我底盤跟唔上港島高速彎……","bg":"pass4","stage":"x"},
    {"shot":13,"id":"viv","who":"Vivienne","words":"去葵涌搵藍雪執下底盤先。唔係嘅話，去到石澳你連尾燈都見唔到。","bg":"pass4","stage":"v"},
    {"shot":14,"id":"ting","who":"阿婷","words":"喂喂，講嘢就講嘢，唔使企咁埋呀！","bg":"pass4","stage":"tv"},
    {"shot":15,"id":"viv","who":"Vivienne","words":"你個小領航員幾護主喎。下場見，廿四號。","bg":"pass4","stage":"v"},
    {"shot":16,"id":"sho","who":"阿翔","words":"第二條車匙真係喺港島。而想贏沈詠詩，淨靠舊設定已經唔夠。","bg":"pass0","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"jason","who":"Jason","words":"聽清楚我副中置引擎把聲啦，老爺車！","cue":"起跑"},
    {"id":"ting","who":"阿婷","words":"前面係大潭水壩窄位！超跑車身闊，佢一定會收油，趁呢度咬上去！","cue":"水壩窄橋"},
    {"id":"jason","who":"Jason","words":"咩料？！呢架老車直路慢我成截，點解出彎仲喺我後視鏡？！","cue":"高速長彎"},
    {"id":"viv","who":"Vivienne","words":"有啲意思。Jason，你再唔認真就要輸畀荃灣車房仔喇。","cue":"尾段追平"},
    {"id":"jason","who":"Jason","words":"切！只係大潭道太窄，去到石澳道我實放爆你！","cue":"衝線"}
   ],
  },
  {"n":9,"season":2,"title":"葵涌嘅扳手","place":"葵涌・貨櫃碼頭","summary":"夜更還未完，葵涌傳來一陣扳手聲。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"跟張卡片搵到葵涌。鐵閘半開，一對軍綠色工裝靴伸咗出車底。","bg":"set4","stage":"-","mode":"旁白"},
    {"shot":2,"id":"snow","who":"藍雪","words":"就係你激到嘉雯半夜打嚟叫我改差速器？靚仔，斯文過我諗喎。","bg":"cg09","stage":"-","print":"葵涌辣妹技師"},
    {"shot":3,"id":"sho","who":"阿翔","words":"Vivienne 叫我嚟搵你執底盤。我要跑石澳道。","bg":"set0","stage":"zx"},
    {"shot":4,"id":"snow","who":"藍雪","words":"尾軸硬到似架貨車，回彈慢半拍。跑大帽山就啱，港島啲高速彎會飄㗎！","bg":"set0","stage":"z"},
    {"shot":5,"id":"ting","who":"阿婷","words":"喂，唔准咁樣話我師傅嘅手勢喎！","bg":"set0","stage":"zt"},
    {"shot":6,"id":"snow","who":"藍雪","words":"係條路唔同！飲罐汽水，兩粒鐘後去清水灣道試車。工錢嘛，陪我跑一場！","bg":"cg09","stage":"-","print":"半夜爆改"},
    {"shot":7,"id":"snow","who":"藍雪","words":"清水灣道支旗我揸，紀錄又係我。睇下你食唔食得住副新底盤！","bg":"pass4","stage":"z","print":"方格旗之夜"},
    {"shot":8,"id":"sho","who":"阿翔","words":"車頭入彎反應快咗成截……多謝晒，阿雪。","bg":"pass4","stage":"zx"}
   ],
   post:[
    {"shot":9,"id":"snow","who":"藍雪","words":"掂呀！港島高速設定，收貨！下次想改咩，直接嚟葵涌拍我鐵閘。","bg":"pass1","stage":"z","print":"清水灣測試"},
    {"shot":10,"id":"sho","who":"阿翔","words":"你同 Vivienne 係咩關係？","bg":"pass1","stage":"zx"},
    {"shot":11,"id":"snow","who":"藍雪","words":"佢係我大客，亦係少數唔會當我係花瓶嘅港島人。不過阿翔仔，有樣嘢要提你。","bg":"pass1","stage":"z"},
    {"shot":12,"id":"sho","who":"阿翔","words":"咩事？","bg":"pass1","stage":"x"},
    {"shot":13,"id":"snow","who":"藍雪","words":"前排幫沈小姐驗車，見過你老豆條紅色後備匙。匙柄刻咗四個英文字母。","bg":"pass1","stage":"zx"},
    {"shot":14,"id":"ting","who":"阿婷","words":"四個縮寫？即係唔只德叔同陳叔兩個人？","bg":"pass1","stage":"t"},
    {"shot":15,"id":"snow","who":"藍雪","words":"去新娘潭油站搵小魚，佢返夜更。佢有卷七年前嘅菲林，連我都未睇過。","bg":"pass1","stage":"z"},
    {"shot":16,"id":"sho","who":"阿翔","words":"返德記嗰程，架廿四號終於跟到我個節奏。揸車嗰個係我喇。","bg":"ins10","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"snow","who":"藍雪","words":"清水灣道夠闊夠快，今次放心踩盡四檔！","cue":"起跑"},
    {"id":"snow","who":"藍雪","words":"點呀靚仔？我幫你校嘅避震貼唔貼地呀？爽到唔想收油係咪？！","cue":"高速 S 彎"},
    {"id":"ting","who":"阿婷","words":"嘩！廿四號個過彎速度比之前快咗至少十公里！","cue":"咬近並排"},
    {"id":"snow","who":"藍雪","words":"好嘢！冇浪費我兩粒鐘心機，但最後個大彎我唔會讓路㗎！","cue":"尾段超車"},
    {"id":"snow","who":"藍雪","words":"哈哈哈哈！正呀！好耐冇遇過咁夾手勢嘅車手！","cue":"衝線"}
   ],
  },
  {"n":10,"season":2,"title":"菲林裡嘅尾燈","place":"新娘潭・油站","summary":"一卷舊菲林，換一張紅白兩道尾燈的合照。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"新娘潭落住雨。油站玻璃窗後面，有個着衛衣嘅女仔，頸掛住部舊菲林機。","bg":"station80","stage":"-","mode":"旁白"},
    {"shot":2,"id":"fish","who":"小魚","words":"等等！唔好熄燈！……咔嚓！廿四號？對尾燈同七年前張相一模一樣呀！","bg":"cg10","stage":"-","print":"深夜油站少女"},
    {"shot":3,"id":"ting","who":"阿婷","words":"你係小魚？藍雪介紹我哋嚟搵你嘅。","bg":"station80","stage":"ft"},
    {"shot":4,"id":"fish","who":"小魚","words":"我返咗兩年夜更，晚晚影車燈。嗰卷舊菲林，係我表哥七年前喺大帽山執到嘅。","bg":"station80","stage":"f"},
    {"shot":5,"id":"sho","who":"阿翔","words":"可以畀我睇下？","bg":"station80","stage":"fx"},
    {"shot":6,"id":"fish","who":"小魚","words":"得呀！幫我試張長曝光先。廿四同廿五號，喺新娘潭並排入彎，得唔得？","bg":"station80","stage":"f"},
    {"shot":7,"id":"ting","who":"阿婷","words":"正好試下阿雪幫你改完之後嘅雨戰表現！而且小魚影嘅相，聽講係全港夜山最靚㗎！","bg":"station80","stage":"tx"},
    {"shot":8,"id":"sho","who":"阿翔","words":"好，小魚你企穩喺護欄後面，唔好淋親。","bg":"station80","stage":"x"}
   ],
   post:[
    {"shot":9,"id":"fish","who":"小魚","words":"睇呢張，七年前大帽山。跟住廿四號嗰架黑車後面，仲有架灰車冇開燈。","bg":"cg10film","stage":"-","print":"七年前舊菲林"},
    {"shot":10,"id":"sho","who":"阿翔","words":"唔開燈喺暴雨落山……就係嘉雯講嗰架神秘灰車？","bg":"cg10film","stage":"-"},
    {"shot":11,"id":"fish","who":"小魚","words":"開賽前十分鐘，你老豆去買水。呢個人踎喺右後轆隔籬，睇唔睇到隻金錶？","bg":"cg10film","stage":"-"},
    {"shot":12,"id":"ting","who":"阿婷","words":"果然有人喺條胎度做手腳！太無恥喇！","bg":"station80","stage":"t"},
    {"shot":13,"id":"sho","who":"阿翔","words":"小魚，多謝你。呢幾張相好重要。","bg":"station80","stage":"fx"},
    {"shot":14,"id":"fish","who":"小魚","words":"呢張送畀你同阿婷姐！以後你每贏一條山路，可唔可以留張相畀我？","bg":"cg10gift","stage":"-","print":"尾燈光軌"},
    {"shot":15,"id":"sho","who":"阿翔","words":"一言為定。你本相簿，我幫你填滿佢。","bg":"station80","stage":"fx"},
    {"shot":16,"id":"sho","who":"阿翔","words":"有咗證據，就唔再係估估下。下一個目標——石澳道，先過 Jason 嗰關。","bg":"pass7","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"fish","who":"小魚","words":"三、二、一，出發！我喺前面嘅影相區等你哋呀！","cue":"起跑"},
    {"id":"ting","who":"阿婷","words":"新娘潭樹影暗，路肩多青苔，咬實中線！","cue":"樹影急彎"},
    {"id":"fish","who":"小魚","words":"哢嚓！！嘩——紅白兩道尾燈拉成兩條光帶，靚到癲呀！","cue":"雙車並排過鏡頭"},
    {"id":"ting","who":"阿婷","words":"影完相就到正戲啦，睇下你新避震落雨咬唔咬得實我！","cue":"尾段加速"},
    {"id":"sho","who":"阿翔","words":"新設定落雨穩定得多，唔會再亂跳尾。","cue":"衝線"}
   ],
  },
  {"n":11,"season":2,"title":"石澳嘅海風","place":"石澳道","summary":"海灣盡頭，Jason 等着和你再比一次。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"石澳道，懸崖邊一串高速彎。Jason 個紀錄已經兩年冇人破過。","bg":"pass1","stage":"-","mode":"旁白"},
    {"shot":2,"id":"jason","who":"Jason","words":"搵完藍雪改車呀？好，今次冇大潭水壩咁窄，我唔會再畀你搵到藉口。","bg":"cg11","stage":"-"},
    {"shot":3,"id":"sho","who":"阿翔","words":"你上次輸畀我，搵藉口嘅好似係你。","bg":"pass1","stage":"jx"},
    {"shot":4,"id":"jason","who":"Jason","words":"牙尖嘴利。沈小姐喺終點等緊，今晚贏到我，我親自帶你見佢。","bg":"pass1","stage":"j"},
    {"shot":5,"id":"snow","who":"藍雪","words":"兩位靚仔，石澳道懸崖邊冇緩衝區，唔好飛落海餵魚呀！準備——","bg":"pass1","stage":"z"},
    {"shot":6,"id":"ting","who":"阿婷","words":"佢直路快我哋一大截，唔使慌！中後段連續 S 彎先到我哋套新避震發威！","bg":"pass1","stage":"~t","mode":"對講機"},
    {"shot":7,"id":"jason","who":"Jason","words":"睇下你架老街跑食唔食得住我條尾流！","bg":"pass1","stage":"j"}
   ],
   post:[
    {"shot":8,"id":"jason","who":"Jason","words":"……我認輸。你架廿四號同藍雪套設定，真係有料。","bg":"pass1","stage":"j","print":"石澳海灣夜戰"},
    {"shot":9,"id":"sho","who":"阿翔","words":"你中段條走線其實好乾淨，只係尾段胎熱過頭。","bg":"pass1","stage":"jx","print":"認同對手"},
    {"shot":10,"id":"jason","who":"Jason","words":"唔使你安慰。提你一句，沈小姐跑司徒拔道同石澳，快我成個級數。","bg":"pass1","stage":"j"},
    {"shot":11,"id":"sho","who":"阿翔","words":"我知道。","bg":"pass1","stage":"jx"},
    {"shot":12,"id":"viv","who":"Vivienne","words":"精彩。Jason 兩年嚟未試過喺石澳道輸得咁徹底。","bg":"pass1","stage":"v"},
    {"shot":13,"id":"viv","who":"Vivienne","words":"你證明咗自己唔係靠老豆個名行夜山。聽晚凌晨兩點，司徒拔道見。","bg":"pass1","stage":"v"},
    {"shot":14,"id":"sho","who":"阿翔","words":"聽晚帶埋第二條車匙嚟。","bg":"pass1","stage":"vx"},
    {"shot":15,"id":"viv","who":"Vivienne","words":"放心。如果你贏到我，我連『夜渡』張門票都一齊送畀你。","bg":"pass1","stage":"v"}
   ],
   radio:[
    {"id":"jason","who":"Jason","words":"直路一拉開，你連我車牌都睇唔到！","cue":"起跑"},
    {"id":"snow","who":"藍雪","words":"就係呢度！廿四號個車頭指去邊就去邊，咬死佢內線！","cue":"中段連環 S 彎"},
    {"id":"jason","who":"Jason","words":"喂！你架車改咗乜鬼？！點解入彎快得過我副中置底盤？！","cue":"Jason 驚愕"},
    {"id":"sho","who":"阿翔","words":"馬力決定你幾快去到彎前，抓地力決定邊個先出彎。","cue":"最後海灣長彎"},
    {"id":"jason","who":"Jason","words":"……頂！輸足兩個車位！","cue":"衝線"}
   ],
  },
  {"n":12,"season":2,"title":"紅線之內","place":"司徒拔道","summary":"雨點落在維港之上。沈詠詩願意開口了。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"司徒拔道望落去，成個香港伸手就掂到。呢度係 Vivienne 嘅主場。","bg":"cg12","stage":"-","mode":"旁白","print":"維港高點"},
    {"shot":2,"id":"viv","who":"Vivienne","words":"司徒拔道每個彎，出面唔係大宅就係深溝。你個心一亂，就輸。","bg":"cg12","stage":"-","print":"紅線女王"},
    {"shot":3,"id":"sho","who":"阿翔","words":"上次你話係我老豆留條匙畀你。佢點解唔直接畀德叔？","bg":"pass0","stage":"vx"},
    {"shot":4,"id":"viv","who":"Vivienne","words":"嗰晚人多，我唔想拖佢落水。交條匙畀我嘅，其實係中環『夜渡』嘅琳姐。","bg":"pass0","stage":"v"},
    {"shot":5,"id":"sho","who":"阿翔","words":"琳姐？","bg":"pass0","stage":"x"},
    {"shot":6,"id":"viv","who":"Vivienne","words":"想見琳姐，先穿過我條紅線。今晚微雨——等我試下，你到底夠唔夠資格知真相。","bg":"pass0","stage":"v"},
    {"shot":7,"id":"man","who":"嘉雯","words":"阿翔，佢架 GT-R 四驅，落雨出彎快。唔好鬥直路，喺窄彎逼佢推頭！","bg":"pass0","stage":"~w","mode":"對講機"},
    {"shot":8,"id":"sho","who":"阿翔","words":"收到，嘉雯。開始。","bg":"pass0","stage":"x"}
   ],
   post:[
    {"shot":9,"id":"viv","who":"Vivienne","words":"呢場算你贏半招。中環地下俱樂部『夜渡』，憑呢張卡搵程若琳。","bg":"pass0","stage":"v"},
    {"shot":10,"id":"sho","who":"阿翔","words":"第二條車匙呢？","bg":"pass0","stage":"vx"},
    {"shot":11,"id":"viv","who":"Vivienne","words":"石澳道雙回合，連贏兩棒，條匙就歸你。提你一句，雷總最近成日去深井。","bg":"pass0","stage":"v"},
    {"shot":12,"id":"ting","who":"阿婷","words":"阿翔！贏咗未？佢冇為難你嘛？","bg":"pass0","stage":"tx"},
    {"shot":13,"id":"viv","who":"Vivienne","words":"你呢個車手幾有意思，我開始明點解嘉雯會特登幫佢報路喇。","bg":"pass0","stage":"v"},
    {"shot":14,"id":"ting","who":"阿婷","words":"喂！沈小姐你唔好亂郁手郁腳呀！","bg":"pass0","stage":"t"},
    {"shot":15,"id":"viv","who":"Vivienne","words":"石澳見，廿四號。記得搵個信得過嘅拍檔，第一棒靠佢㗎喇。","bg":"pass0","stage":"v"},
    {"shot":16,"id":"sho","who":"阿翔","words":"第二條匙近在咫尺，但雷總嘅名字又一次出現——喺深井。","bg":"pass0","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"viv","who":"Vivienne","words":"四驅喺雨地嘅優勢，你頭三個彎就會明。","cue":"起跑"},
    {"id":"man","who":"嘉雯","words":"就係而家！佢車頭重，搶入內線封佢出彎空間！","cue":"連續髮夾彎"},
    {"id":"viv","who":"Vivienne","words":"……好準嘅切入。嘉雯連我嘅弱點都賣咗畀你呀？","cue":"貼身追擊"},
    {"id":"sho","who":"阿翔","words":"唔係佢賣你，係你出彎太依賴電子系統。","cue":"尾段決勝"},
    {"id":"viv","who":"Vivienne","words":"漂亮。七年來第一個逼到我關閉穩定系統嘅男人。","cue":"衝線"}
   ],
  },
  {"n":13,"season":2,"title":"深井最後一碗河","place":"深井・宵夜檔","summary":"火雞哥還沒收檔。今晚一碗河粉，搭上一宗舊帳。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"想知新界西同港島之間最新嘅風聲，全香港只有一個人比差館更快——深井火雞哥。","bg":"set6","stage":"-","mode":"旁白","print":"深井大排檔"},
    {"shot":2,"id":"fire","who":"火雞哥","words":"阿翔仔！咁夜仲同嘉雯小姐一齊嚟食乾炒牛河？嘩，今次大件事喎。","bg":"cg13","stage":"-"},
    {"shot":3,"id":"man","who":"嘉雯","words":"火雞哥，唔好講笑。聽講雷總上星期返咗香港，仲約咗人喺深井碼頭見面？","bg":"set1","stage":"hw"},
    {"shot":4,"id":"fire","who":"火雞哥","words":"佢搵人買德記個舖位，下個月約滿就加三倍租，想逼德叔執笠。","bg":"set1","stage":"h"},
    {"shot":5,"id":"sho","who":"阿翔","words":"佢想郁德記？！","bg":"set1","stage":"x"},
    {"shot":6,"id":"fire","who":"火雞哥","words":"我有佢當年張賭約名單。兩架車望實呢度，跟我架貨 Van 甩咗佢哋先！","bg":"set1","stage":"h"},
    {"shot":7,"id":"man","who":"嘉雯","words":"火雞哥架貨 Van 改過波箱，跟唔緊真係會走甩——快上車！","bg":"set1","stage":"w"}
   ],
   post:[
    {"shot":8,"id":"fire","who":"火雞哥","words":"七年前張簽收紙。有人郁過廿四號嘅胎壓，雷總照判你老豆輸。","bg":"set2","stage":"h","print":"雨夜線報"},
    {"shot":9,"id":"man","who":"嘉雯","words":"……我阿哥嗰筆三倍債，根本係一場設好局嘅千門。","bg":"set2","stage":"w"},
    {"shot":10,"id":"sho","who":"阿翔","words":"佢而家仲想收走德記車房，滅埋最後嘅口。","bg":"set2","stage":"wx"},
    {"shot":11,"id":"man","who":"嘉雯","words":"阿翔，以前我係為咗自己筆數先搵你。由今晚開始，雷總呢筆賬，我同你一齊討。","bg":"set2","stage":"w"},
    {"shot":12,"id":"fire","who":"火雞哥","words":"去攞返沈詠詩嗰條匙。德記有我同新界西班車房佬頂住，放心。","bg":"set2","stage":"h"},
    {"shot":13,"id":"sho","who":"阿翔","words":"多謝火雞哥。","bg":"set2","stage":"hx"},
    {"shot":14,"id":"man","who":"嘉雯","words":"聽晚石澳接力，阿婷跑頭棒。你同佢講咗未？要唔要我幫手報時？","bg":"set2","stage":"wx"},
    {"shot":15,"id":"sho","who":"阿翔","words":"第一棒、報時、望實條路……德記今次，夠晒人手。","bg":"ins10","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"fire","who":"火雞哥","words":"坐穩呀後生仔！唔好睇小我架送貨 Van，深井每個渠蓋位我都背熟晒！","cue":"起跑"},
    {"id":"man","who":"嘉雯","words":"後面有兩架黑車想切上來夾你，跟緊火雞哥切外線！","cue":"驟雨閃避"},
    {"id":"fire","who":"火雞哥","words":"哈哈哈哈！炒牛河講火候，揸貨 Van 講慣性！","cue":"貨 Van 神走位"},
    {"id":"sho","who":"阿翔","words":"甩開佢哋喇！火雞哥前面個彎我超前幫你開路！","cue":"尾段拉開"},
    {"id":"fire","who":"火雞哥","words":"靚仔有前途！連我架老 Van 都追得貼！","cue":"抵達終點"}
   ],
  },
  {"n":14,"season":2,"title":"第二條匙","place":"石澳道","summary":"德記對赤柱紅線。交棒之後，車匙誰屬？","relay":{"shot":9,"id":"man","who":"嘉雯","words":"阿婷第一棒搶到領先喇！阿翔，守住條線，唔好鬆懈！","bg":"pass4","stage":"~w","mode":"對講機"},
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"石澳接力。阿婷揸廿五號對 Jason，我揸廿四號對 Vivienne。","bg":"pass4","stage":"-","mode":"旁白"},
    {"shot":2,"id":"ting","who":"阿婷","words":"唔使擔心，第一回合我幫你搶返領先秒數返嚟！你只需要專心贏低沈小姐！","bg":"cg14","stage":"-","print":"並肩夜雨"},
    {"shot":3,"id":"jason","who":"Jason","words":"德記嘅廿五號？聽講你喺大帽山好快，今晚唔會因為你係女仔就讓你。","bg":"pass4","stage":"jt"},
    {"shot":4,"id":"ting","who":"阿婷","words":"正合我意！","bg":"pass4","stage":"t"},
    {"shot":5,"id":"viv","who":"Vivienne","words":"德記連贏兩棒，條匙歸你。雷總想買起德記個舖位，紅線亦會出手。","bg":"pass4","stage":"v","print":"雙回合決戰"},
    {"shot":6,"id":"sho","who":"阿翔","words":"連荃灣車房嘅事你都知？","bg":"pass4","stage":"vx"},
    {"shot":7,"id":"viv","who":"Vivienne","words":"我最憎有人未開車就喺枱底落手。不過我只幫贏家。上車，廿四號。","bg":"pass4","stage":"v"},
    {"shot":8,"id":"snow","who":"藍雪","words":"石澳道雨夜雙回合——用實力講嘢！三、二、一，GO！！","bg":"pass4","stage":"z"}
   ],
   post:[
    {"shot":10,"id":"viv","who":"Vivienne","words":"恭喜你，廿四號。荃灣德記個舖位，聽日我會搵律師同業主傾，雷總唔會郁到佢。","bg":"pass1","stage":"v"},
    {"shot":11,"id":"sho","who":"阿翔","words":"匙身背面……刻咗四個字母，C、T、L、B。","bg":"ins10","stage":"keys","print":"四字縮寫"},
    {"shot":12,"id":"ting","who":"阿婷","words":"C 係陳叔、T 係德叔……咁 L 同 B 係邊個？！","bg":"ins10","stage":"-"},
    {"shot":13,"id":"viv","who":"Vivienne","words":"L 係夜渡嘅程若琳。B……全香港，得琳姐同德叔肯講佢個名。","bg":"pass1","stage":"v"},
    {"shot":14,"id":"man","who":"嘉雯","words":"如果我冇估錯，B 就係七年前喺暴雨夜唔開燈落山嗰架消光灰街跑。","bg":"pass1","stage":"w"},
    {"shot":15,"id":"sho","who":"阿翔","words":"當年合照被撕走嗰一角，原來一直喺香港。","bg":"pass1","stage":"x"},
    {"shot":16,"id":"viv","who":"Vivienne","words":"今晚起，紅線欠你一個人情。換套好啲嘅胎，飛鵝山啲霧仲毒過大帽山。","bg":"pass1","stage":"v"},
    {"shot":17,"id":"snow","who":"藍雪","words":"放心啦！有我同德叔聯手，廿四號一定砌到最強規格！","bg":"pass1","stage":"z"},
    {"shot":18,"id":"sho","who":"阿翔","words":"第二條匙返咗嚟。咁德記張舊相入面，究竟少咗邊個？","bg":"set4","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"viv","who":"Vivienne","words":"阿婷表現出色，但石澳雨夜，零點八秒唔夠兩隻彎追！","cue":"第二回合起跑"},
    {"id":"snow","who":"藍雪","words":"阿翔！新調嘅雨天差速器就係為咗呢段路，大膽提早半秒補油！","cue":"中段懸崖彎"},
    {"id":"viv","who":"Vivienne","words":"竟然喺呢度反咬我外線？！……真係同陳永傑一樣癲！","cue":"並排衝彎"},
    {"id":"ting","who":"阿婷","words":"最後兩個彎呀阿翔！全德記都喺終點等你衝線！！","cue":"最後 600m 衝刺"},
    {"id":"viv","who":"Vivienne","words":"……零點一二秒。呢條車匙，係時候返去佢真正主人手上。","cue":"衝線"}
   ],
  },
  {"n":15,"season":3,"title":"夜渡唔賣酒","place":"中環・夜渡","summary":"夜渡鐵門後，藏着那張舊相的另一半。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"拎住黑金卡推開鐵門。夜渡冇酒，得一排舊引擎，同埋成牆山路相。","bg":"nightclub80","stage":"-","mode":"旁白","print":"中環暗巷"},
    {"shot":2,"id":"lam","who":"琳姐","words":"七年冇見過呢把紅色車匙……你對眼同你老豆後生嗰陣一模一樣。","bg":"cg15","stage":"-","print":"夜渡女主人"},
    {"shot":3,"id":"sho","who":"阿翔","words":"琳姐。匙柄上面嘅 C、T、L、B——L 係你，咁 B 係邊個？","bg":"nightclub80","stage":"lx"},
    {"shot":4,"id":"lam","who":"琳姐","words":"德叔留咗左半張，我留右半張。老陳、阿德、我，仲有飛鵝山嘅鬼手彬。","bg":"nightclub80","stage":"l"},
    {"shot":5,"id":"ting","who":"阿婷","words":"原來師傅後生嗰陣有咁多拍檔……點解佢從來唔提？","bg":"set15","stage":"old","print":"完整合照"},
    {"shot":6,"id":"lam","who":"琳姐","words":"嗰晚阿彬做前導，半路畀人截住。老陳冇返嚟，佢就怪足自己七年。","bg":"nightclub80","stage":"l"},
    {"shot":7,"id":"lam","who":"琳姐","words":"想阿彬出嚟指證雷總，過咗我呢關先。今晚司徒拔道，乾地。","bg":"nightclub80","stage":"l"},
    {"shot":8,"id":"sho","who":"阿翔","words":"請指教，琳姐。","bg":"nightclub80","stage":"x"}
   ],
   post:[
    {"shot":9,"id":"lam","who":"琳姐","words":"輸畀廿四號，我好耐冇試過咁開心。","bg":"pass0","stage":"l"},
    {"shot":10,"id":"sho","who":"阿翔","words":"琳姐，鬼手彬而家喺邊？","bg":"pass0","stage":"lx"},
    {"shot":11,"id":"lam","who":"琳姐","words":"每逢起霧嘅凌晨兩點，飛鵝山山頂涼亭。但記住——阿彬喺濃霧入面從來唔開車頭燈。","bg":"pass0","stage":"l"},
    {"shot":12,"id":"ting","who":"阿婷","words":"濃霧唔開燈？！咁點睇路呀？！","bg":"pass0","stage":"t"},
    {"shot":13,"id":"lam","who":"琳姐","words":"高燈照落霧會反光。佢聽胎聲，數住秒入彎。雷總最驚就係佢同你老豆。","bg":"pass0","stage":"l"},
    {"shot":14,"id":"sho","who":"阿翔","words":"多謝琳姐。今晚我就上飛鵝山。","bg":"pass0","stage":"lx"},
    {"shot":15,"id":"lam","who":"琳姐","words":"阿翔，去到終點唔好淨係為咗報仇。記得你老豆當年點解鍾意行夜山。","bg":"pass0","stage":"l"},
    {"shot":16,"id":"sho","who":"阿翔","words":"舊合照終於拼齊，但最後嗰塊拼圖，仲喺飛鵝山嘅濃霧入面。","bg":"pass0","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"lam","who":"琳姐","words":"唔好因為我架係老爺車就輕敵，司徒拔道每個彎心我都背咗廿年。","cue":"起跑"},
    {"id":"lam","who":"琳姐","words":"好穩嘅走線——德叔同藍雪嘅手勢喺你架車上面夾得啱啱好。","cue":"中段彎道"},
    {"id":"ting","who":"阿婷","words":"琳姐條路線完全冇多餘動作，阿翔要靠出彎加速先咬得到！","cue":"並排入彎"},
    {"id":"sho","who":"阿翔","words":"老豆講過，行夜山唔係學前人，係跑自己嘅線！","cue":"尾段超車"},
    {"id":"lam","who":"琳姐","words":"……老陳，你個仔真係長大咗。","cue":"衝線"}
   ],
  },
  {"n":16,"season":3,"title":"唔開燈嘅彎","place":"飛鵝山・觀景台","summary":"飛鵝山的濃霧裏，無燈灰車再次現身。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"凌晨兩點零五分。琳姐畀嘅頻道得沙沙聲，霧入面亮起一對尾燈。","bg":"set2","stage":"-","mode":"旁白","print":"飛鵝濃霧"},
    {"shot":2,"id":"bin","who":"鬼手彬","words":"琳姐叫你嚟嘅？……德記個細路，大個到差啲認唔出。","bg":"cg16","stage":"-","print":"無燈鬼影"},
    {"shot":3,"id":"sho","who":"阿翔","words":"彬叔，張相影到架灰車跟住廿四號。你唔係畀人截咗咩？","bg":"set2","stage":"bx"},
    {"shot":4,"id":"bin","who":"鬼手彬","words":"甩到身先追返上去。去到山腰，遲咗三分鐘。架車仲喺度，人就唔見咗。","bg":"set2","stage":"b"},
    {"shot":5,"id":"sho","who":"阿翔","words":"雷總當年到底對我老豆做咗乜？","bg":"set2","stage":"x"},
    {"shot":6,"id":"bin","who":"鬼手彬","words":"想贏雷總，試吓喺霧入面贏我先。茶寮坳起步，鬥上觀景台，收埋高燈。","bg":"set2","stage":"b"},
    {"shot":7,"id":"ting","who":"阿婷","words":"阿翔！飛鵝山一邊就係山崖，咁大霧點睇路呀？","bg":"set2","stage":"~t","mode":"對講機"},
    {"shot":8,"id":"sho","who":"阿翔","words":"近燈仲開住㗎，阿婷。我想聽清楚條胎把聲。","bg":"set2","stage":"x"}
   ],
   post:[
    {"shot":9,"id":"bin","who":"鬼手彬","words":"嗰晚我攞走咗行車記錄卡，揸廿四號返德記。泊好咗……我唔敢撳鐘。","bg":"set2","stage":"b"},
    {"shot":10,"id":"sho","who":"阿翔","words":"即係當年你先叫琳姐收埋第二條車匙？","bg":"set2","stage":"bx"},
    {"shot":11,"id":"bin","who":"鬼手彬","words":"係。我諗住收埋條匙，你同德叔就冇事。點知雷總連德記都想吞。","bg":"set2","stage":"b"},
    {"shot":12,"id":"bin","who":"鬼手彬","words":"呢個鐵盒你收好。入面係老陳本山路筆記，暗坡、渠蓋、積水位，樣樣齊。","bg":"set2","stage":"b"},
    {"shot":13,"id":"sho","who":"阿翔","words":"彬叔，德叔一直等你返車房飲茶。","bg":"set2","stage":"x"},
    {"shot":14,"id":"bin","who":"鬼手彬","words":"等解決埋雷總，我親自上德記向佢斟茶認錯。","bg":"set2","stage":"b"},
    {"shot":15,"id":"ting","who":"阿婷","words":"阿翔，火雞哥嚟咗電話！雷總放話，聽晚新娘潭，跟住就到大帽山！","bg":"set2","stage":"t"},
    {"shot":16,"id":"sho","who":"阿翔","words":"返德記。係時候叫齊所有人，幫廿四號做最後一次升級。","bg":"set2","stage":"tx"}
   ],
   radio:[
    {"id":"bin","who":"鬼手彬","words":"唔好用眼死盯住前面三米，聽你四條胎食地嘅聲！","cue":"起跑"},
    {"id":"bin","who":"鬼手彬","words":"三秒後右急彎——唔好踩死迫力，輕點半下等車頭自己咬入去！","cue":"盲彎霧區"},
    {"id":"sho","who":"阿翔","words":"……我聽到喇。路面乾濕同胎壓變化，透過軚盤傳上嚟好清楚。","cue":"阿翔領悟"},
    {"id":"bin","who":"鬼手彬","words":"好！喺咁大霧之下咬到我半個車位，老陳真係生咗個好仔！","cue":"緊咬車尾"},
    {"id":"bin","who":"鬼手彬","words":"夠喇。你已經過咗七年前嗰道檻。","cue":"衝線"}
   ],
  },
  {"n":17,"season":3,"title":"廿四號唔只一個人","place":"荃灣・德記車房","summary":"老師傅、新拍檔和一份舊筆記。天光前試車。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"德記七年冇咁熱鬧過。師傅、阿雪、返咗嚟嘅健哥，仲有一直都喺度嘅阿婷。","bg":"set0","stage":"-","mode":"旁白"},
    {"shot":2,"id":"snow","who":"藍雪","words":"德叔手勢加我套中冷，仲有彬叔本筆記。阿翔，你架廿四號變咗怪獸喇！","bg":"cg17","stage":"-"},
    {"shot":3,"id":"tak","who":"德叔","words":"……你個細路女擰螺絲嘅手勢，確實有兩下子。","bg":"cg17","stage":"-"},
    {"shot":4,"id":"ken","who":"阿健","words":"天光前去東涌道試車。阿雪睇數據，我揸銀箭陪你跑，睇下你套新波箱。","bg":"set0","stage":"k"},
    {"shot":5,"id":"snow","who":"藍雪","words":"阿翔仔！試出新設定嘅真正極限，唔好留力呀！","bg":"pass2","stage":"z"},
    {"shot":6,"id":"ting","who":"阿婷","words":"我同德叔喺終點睇數據遙測！油壓、水溫、胎溫全部正常——出發！","bg":"pass2","stage":"~t","mode":"對講機"},
    {"shot":7,"id":"sho","who":"阿翔","words":"廿四號最終規格，出發。","bg":"pass2","stage":"x"}
   ],
   post:[
    {"shot":8,"id":"sho","who":"阿翔","words":"推開車門嗰下，我好似見到七年前，老豆坐喺駕駛席度向我點頭。","bg":"pass2","stage":"-","mode":"旁白","print":"終極重組"},
    {"shot":9,"id":"ken","who":"阿健","words":"雷總架黑車馬力再大，去到彎心，都唔夠你呢套設定快。","bg":"pass2","stage":"k"},
    {"shot":10,"id":"snow","who":"藍雪","words":"贏完雷總記得請我食全深井最貴嗰隻燒鵝呀，唔准走數！","bg":"pass2","stage":"z"},
    {"shot":11,"id":"sho","who":"阿翔","words":"包喺我身上。","bg":"pass2","stage":"x"},
    {"shot":12,"id":"ting","who":"阿婷","words":"沈小姐傳嚟話，雷總今晚派人喺新娘潭截你，想喺決戰前整殘廿四號！","bg":"pass2","stage":"t"},
    {"shot":13,"id":"man","who":"嘉雯","words":"佢想喺新娘潭玩圍攻？正好——今晚我開黑影，陪阿婷一齊幫阿翔開路。","bg":"pass2","stage":"~w","mode":"對講機"},
    {"shot":14,"id":"ting","who":"阿婷","words":"雖然平時唔太順眼你，但今晚呢個提議我舉腳贊成！","bg":"pass2","stage":"t"},
    {"shot":15,"id":"sho","who":"阿翔","words":"好。今晚先拆咗佢新娘潭個陣。","bg":"pass2","stage":"x"}
   ],
   radio:[
    {"id":"snow","who":"藍雪","words":"嘩！睇緊數據呀，廿四號起步快咗好多喎！","cue":"起跑"},
    {"id":"ken","who":"阿健","words":"前面連續三個髮夾彎，睇下你新波箱退檔順唔順！","cue":"長坡爬升"},
    {"id":"ken","who":"阿健","words":"阿雪睇住你個波箱，我就試下封你條線！","cue":"封線測試"},
    {"id":"sho","who":"阿翔","words":"胎溫 42 度、抓地力全滿——穿得過！","cue":"突破極限"},
    {"id":"tak","who":"德叔","words":"……好。呢架先係真正屬於你嘅廿四號。","cue":"衝線"}
   ],
  },
  {"n":18,"season":3,"title":"雷總嘅盤口","place":"新娘潭路","summary":"有人闖入了德記的對講機頻道。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"雷總從來唔信一對一公平鬥車。未到大帽山，佢班打手已經喺新娘潭等緊我。","bg":"pass3","stage":"-","mode":"旁白"},
    {"shot":2,"id":"lei","who":"雷總","words":"陳家個細路，聽講你搵返第二條匙，仲拉埋沈詠詩同鬼手彬？幾有本事。","bg":"pass3","stage":"~r","mode":"對講機"},
    {"shot":3,"id":"sho","who":"阿翔","words":"雷震，七年前喺大帽山郁我老豆條胎嘅人，係咪你？","bg":"pass3","stage":"~x","mode":"對講機"},
    {"shot":4,"id":"lei","who":"雷總","words":"冇證據唔好亂講。聽晚大帽山見。前提係，你今晚出得返新娘潭。","bg":"pass3","stage":"~r","mode":"對講機"},
    {"shot":5,"id":"man","who":"嘉雯","words":"想二打一？問過港島黑影未？","bg":"pass3","stage":"~w","mode":"對講機"},
    {"shot":6,"id":"ting","who":"阿婷","words":"阿翔，後面嗰架交畀我同嘉雯卡住，你直衝過線，唔好畀佢哋撞到廿四號！","bg":"pass3","stage":"~t","mode":"對講機"},
    {"shot":7,"id":"sho","who":"阿翔","words":"收到。多謝你哋兩個。","bg":"cg18","stage":"-","print":"暗夜開路"}
   ],
   post:[
    {"shot":8,"id":"fish","who":"小魚","words":"嚇死我喇！我全部錄晒片影晒相，佢哋惡意逼車啲證據清清楚楚！","bg":"set4","stage":"f"},
    {"shot":9,"id":"man","who":"嘉雯","words":"廿五號，你頭先幫我補位嗰個切入幾靚喎。","bg":"set4","stage":"wt"},
    {"shot":10,"id":"ting","who":"阿婷","words":"咁你都唔錯啦，黑影姐。","bg":"set4","stage":"wt"},
    {"shot":11,"id":"sho","who":"阿翔","words":"聽晚就係最後一場——大帽山全段。","bg":"set4","stage":"x"},
    {"shot":12,"id":"bin","who":"鬼手彬","words":"決戰前最後一課，飛鵝山下山驟雨。唔贏我一次，唔好上大帽山。","bg":"set4","stage":"~b","mode":"來訊"},
    {"shot":13,"id":"man","who":"嘉雯","words":"鬼手彬想做最後把關？","bg":"set4","stage":"w"},
    {"shot":14,"id":"sho","who":"阿翔","words":"佢係幫我收尾。亦係幫佢自己放下七年前嘅心結。","bg":"set4","stage":"wx"},
    {"shot":15,"id":"sho","who":"阿翔","words":"喺面對雷總之前，仲有一程欠咗七年嘅路要跑完。","bg":"pass3","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"lei","who":"雷總手下","words":"撞唔爛就逼佢落坑！雷總出雙倍！","cue":"起跑"},
    {"id":"man","who":"嘉雯","words":"想撞廿四號？先過我車頭啦！","cue":"雙女護航"},
    {"id":"ting","who":"阿婷","words":"左邊部黑車收晒油想頂死內線，阿翔從外線全油門切過佢！","cue":"急彎封堵"},
    {"id":"sho","who":"阿翔","words":"甩開佢哋喇！呢套雨胎抓地力完全唔係同一個層次！","cue":"突破重圍"},
    {"id":"lei","who":"雷總","words":"……好。咁聽晚凌晨兩點，大帽山山頂，我親自同你了結。","cue":"衝線"}
   ],
  },
  {"n":19,"season":3,"title":"欠咗七年嘅一程","place":"飛鵝山・下山","summary":"七年來，阿彬始終沒有踏過德記的鐵閘。",
   pre:[
    {"shot":1,"id":"bin","who":"鬼手彬","words":"上次濃霧係教你聽車。今次落雨開燈——係我欠咗你老豆七年嘅一場正賽。","bg":"set2","stage":"b"},
    {"shot":2,"id":"sho","who":"阿翔","words":"彬叔，你當我係佢？","bg":"set2","stage":"bx"},
    {"shot":3,"id":"bin","who":"鬼手彬","words":"你比佢定，仲有班人陪你捱。贏咗我，等我有日話畀老陳知，德記後繼有人。","bg":"set2","stage":"b"},
    {"shot":4,"id":"dad","who":"陳永傑","words":"阿彬、阿德，記住呀——行夜山唔係鬥唔怕死，係鬥邊個記得返屋企。","bg":"pass2","stage":"y","mode":"七年前","print":"傳承之夜"},
    {"shot":5,"id":"bin","who":"鬼手彬","words":"嚟啦，新一代廿四號！用你最快嘅速度過咗我！","bg":"set2","stage":"b"},
    {"shot":6,"id":"sho","who":"阿翔","words":"接招喇，彬叔！","bg":"set2","stage":"bx"},
    {"shot":7,"id":"sho","who":"阿翔","words":"呢一場冇火藥味，只有兩代車手之間最純粹嘅對話。","bg":"pass3","stage":"-","mode":"旁白"}
   ],
   post:[
    {"shot":8,"id":"bin","who":"鬼手彬","words":"飛鵝山守門章歸你。七年前未跑完嗰程，今晚算正式畫上句號。","bg":"pass0","stage":"b"},
    {"shot":9,"id":"sho","who":"阿翔","words":"聽晚大帽山，同我一齊返德記食完飯再出發？","bg":"pass0","stage":"bx"},
    {"shot":10,"id":"bin","who":"鬼手彬","words":"好。我買兩罐茶。聽晚，等我自己撳門鐘。","bg":"pass0","stage":"b"},
    {"shot":11,"id":"tak","who":"德叔","words":"……死佬，等咗你七年，今日先識撳鐘？","bg":"set0","stage":"db"},
    {"shot":12,"id":"bin","who":"鬼手彬","words":"老德，對唔住，遲到咗七年。","bg":"cg19","stage":"-"},
    {"shot":13,"id":"lam","who":"琳姐","words":"好啦，兩位阿叔唔好再扮酷。今晚主角係阿翔。","bg":"set0","stage":"l"},
    {"shot":14,"id":"tak","who":"德叔","words":"幫我掛返張相上去。今晚啲燈開晒，等阿翔返嚟。","bg":"set15","stage":"old"},
    {"shot":15,"id":"sho","who":"阿翔","words":"決戰前兩個鐘，大帽山已經掛起黃色暴雨警告。","bg":"set4","stage":"-","mode":"旁白"}
   ],
   radio:[
    {"id":"bin","who":"鬼手彬","words":"驟雨路面每分鐘都喺度變，靠你隻手去讀！","cue":"起跑"},
    {"id":"bin","who":"鬼手彬","words":"呢個煞車點比上次再遲咗半秒——好膽色！","cue":"連續急彎"},
    {"id":"sho","who":"阿翔","words":"多謝你份山路筆記，彬叔，呢個暗坡積水位我避開咗！","cue":"並駕齊驅"},
    {"id":"bin","who":"鬼手彬","words":"……哈哈哈哈！好！就係呢個背影！","cue":"終段反超"},
    {"id":"bin","who":"鬼手彬","words":"老陳，你可以放心喇。","cue":"衝線"}
   ],
  },
  {"n":20,"season":3,"title":"留燈等返嚟","place":"荃灣・德記車房","summary":"出發前還有半個鐘。留一點時間，聽一個人說話。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"仲有半個鐘就出發。成班人喺度，間車房反而靜咗落嚟。","bg":"cg20","stage":"-","mode":"旁白","print":"決戰前夜"},
    {"shot":2,"id":"tak","who":"德叔","words":"四條雨胎都校好晒。天光前，人同車都要返嚟。盞門燈我唔熄。","bg":"set0","stage":"d"},
    {"shot":3,"id":"sho","who":"阿翔","words":"實返嚟。","bg":"set0","stage":"dx"},
    {"shot":4,"id":"sho","who":"阿翔","words":"就嚟出發喇。仲有啲說話想同邊個講？","bg":"pass6","stage":"pick"},
    {"shot":5,"id":"ting","who":"阿婷","words":"以前成日驚你跑得太快，我追唔到。今晚你放膽去，我同廿五號喺終點等你。","bg":"cg20ting","stage":"-"},
    {"shot":6,"id":"ting","who":"阿婷","words":"返到嚟，你欠我十隻深井燒鵝脾，唔准走數！","bg":"cg20ting","stage":"-"},
    {"shot":7,"id":"man","who":"嘉雯","words":"我阿哥筆數，今晚可以清。但你欠我嗰場呢？唔關邊個事，淨係我同你。","bg":"cg20man","stage":"-"},
    {"shot":8,"id":"man","who":"嘉雯","words":"唔好輸呀。我只會坐贏家嘅副駕。","bg":"cg20man","stage":"-"},
    {"shot":9,"id":"snow","who":"藍雪","words":"啲螺絲粒粒我親手上，包冇甩拖。贏返嚟，保養我包，得閒車我兜個圈就得。","bg":"cg20snow","stage":"-"},
    {"shot":10,"id":"snow","who":"藍雪","words":"唔准畀雷總刮花我傑作呀，靚仔！","bg":"cg20snow","stage":"-"},
    {"shot":11,"id":"viv","who":"Vivienne","words":"今晚紅線同夜渡一齊做見證。雷總再想郁手腳，都要問過我。","bg":"cg20viv","stage":"-"},
    {"shot":12,"id":"viv","who":"Vivienne","words":"我向來只投資贏家。中環張枱我留咗，杯咖啡幾點上，睇你喇。","bg":"cg20viv","stage":"-"},
    {"shot":13,"id":"fish","who":"小魚","words":"三、二、一，廿四號加油——哢嚓！","bg":"set0","stage":"f"},
    {"shot":14,"id":"sho","who":"阿翔","words":"七年喇。最後一站，返去一切開始嗰度。大帽山。","bg":"set4","stage":"-","mode":"旁白"}
   ],
   post:[],
   radio:[],
  },
  {"n":21,"season":3,"title":"港山夜行","place":"大帽山・荃灣山腳","summary":"又一場暴雨，又一個凌晨兩點。今次，德記全員在線。",
   pre:[
    {"shot":1,"id":"sho","who":"阿翔","words":"同七年前一樣，呢條山路，呢場雨。今次企喺起點嘅係我。","bg":"pass4","stage":"-","mode":"旁白","print":"暴雨決戰"},
    {"shot":2,"id":"lei","who":"雷總","words":"陳家細路，你比你老豆更難纏。連沈詠詩、程若琳同鬼手彬都肯出面幫你。","bg":"cg21","stage":"-"},
    {"shot":3,"id":"sho","who":"阿翔","words":"胎壓紀錄、油站菲林、行車卡，佢哋齊晒。張相入面隻金錶，你認得吖？","bg":"pass4","stage":"x"},
    {"shot":4,"id":"lei","who":"雷總","words":"你老豆都信行夜山有規矩。阿翔，喺香港，規矩係贏家寫嘅。","bg":"pass4","stage":"r"},
    {"shot":5,"id":"lei","who":"雷總","words":"借據交咗畀琳姐。大帽山全段，連贏我兩場就退畀嘉雯。我退出，唔再郁德記。","bg":"pass4","stage":"r"},
    {"shot":6,"id":"lei","who":"雷總","words":"過唔到呢場雨，你架廿四號就係廢鐵。輸咗，兩條紅車匙留低。","bg":"pass4","stage":"rx"},
    {"shot":7,"id":"sho","who":"阿翔","words":"我老豆輸畀你，係因為佢信你講規矩；我今晚贏你，係因為我由頭到尾都冇信過你。","bg":"pass4","stage":"x"},
    {"shot":8,"id":"tak","who":"德叔","words":"阿翔，無線電全段接通！放心跑，我哋睇實晒！","bg":"pass4","stage":"~d","mode":"對講機"},
    {"shot":9,"id":"sho","who":"阿翔","words":"德叔、阿婷，幫我留盞門燈，我好快返嚟。","bg":"pass4","stage":"x"},
    {"shot":10,"id":"sho","who":"阿翔","words":"一程上，一程落。每程八點一八公里，為老豆，亦為我自己！","bg":"pass3","stage":"-","mode":"旁白"}
   ],
   post:[
    {"shot":11,"id":"sho","who":"阿翔","words":"衝過終點嗰一刻，雨細咗。後視鏡入面，仲睇到架黑色轎跑。","bg":"set2","stage":"-","mode":"旁白"},
    {"shot":12,"id":"lei","who":"雷總","words":"……八百匹，輸畀架廿年前嘅街跑。老陳，你個仔贏得仲徹底過你。","bg":"set2","stage":"r"},
    {"shot":13,"id":"lei","who":"雷總","words":"願賭服輸。琳姐，張借據交返畀佢。七年前嗰筆數，清喇。","bg":"set2","stage":"wr"},
    {"shot":14,"id":"man","who":"嘉雯","words":"阿哥，張借據喺我手喇。……多謝你，阿翔。","bg":"set2","stage":"w"},
    {"shot":15,"id":"ting","who":"阿婷","words":"贏咗呀！阿翔你真係贏咗呀！！","bg":"set2","stage":"t"},
    {"shot":16,"id":"fish","who":"小魚","words":"等陣返德記，大家企埋一齊呀！今次影張大合照！","bg":"set2","stage":"f"},
    {"shot":17,"id":"sho","who":"阿翔","words":"返到德記，天啱啱光。盞黃燈仲着住，德叔、彬叔同琳姐企喺閘口等我哋。","bg":"set3","stage":"-","mode":"旁白","print":"新一代廿四號"},
    {"shot":18,"id":"tak","who":"德叔","words":"返嚟就好。洗咗手先，開飯喇——今朝我煲咗老火粥。","bg":"set0","stage":"d"},
    {"shot":19,"id":"sho","who":"阿翔","words":"老豆去咗邊，我仲未知。但係手冊嗰兩格，我由細到大都冇填錯。","bg":"ins10","stage":"keys","mode":"旁白"},
    {"shot":20,"id":"sho","who":"阿翔","words":"小魚，少咗你呀！部機擺喺工具櫃，較十秒。中間留咗個位畀你。","bg":"np90/timer","stage":"-"},
    {"shot":21,"id":"fish","who":"小魚","words":"三、二……喂，拉我一把呀，阿婷！","bg":"np90/dash","stage":"countdown"},
    {"shot":22,"id":"sho","who":"阿翔","words":"相機響咗一下。今次，齊人。","bg":"np90/family","stage":"-","mode":"旁白"},
    {"shot":23,"id":"ting","who":"阿婷","words":"喂！新任全港夜山王，今晚唔計輸贏，敢唔敢再同廿五號跑一轉大帽山？","bg":"set2","stage":"~t","mode":"對講機"},
    {"shot":24,"id":"sho","who":"阿翔","words":"奉陪到底。","bg":"cg21end","stage":"-"}
   ],
   radio:[
    {"id":"lei","who":"雷總","words":"八百匹四驅加主動空力，你架老街跑憑咩喺暴雨同我鬥？！","cue":"第一回合起跑"},
    {"id":"bin","who":"鬼手彬","words":"前面白霧反光睇唔清！關高燈，聽胎聲數三秒切內線！","cue":"濃霧盲彎"},
    {"id":"snow","who":"藍雪","words":"水窪比平時深兩吋！阿翔收兩成油穩住車尾，佢後面四驅過重一定推頭！","cue":"暴雨積水危機"},
    {"id":"man","who":"嘉雯","words":"佢推頭喇！就係而家，內線全油門咬過佢！！","cue":"第二回合反超瞬間"},
    {"id":"ting","who":"阿婷","words":"睇到終點燈火喇！！阿翔，踩盡返屋企呀！！","cue":"最後 600m 衝刺"}
   ],
  },
 ];
 // A shot's stage code gives its blocking from left to right. ~ takes the
 // conversation to radio. Album stills are full-bleed, never pasted on actors.
 const cast={x:'sho',t:'ting',w:'man',z:'snow',v:'viv',f:'fish',l:'lam',d:'tak',k:'ken',h:'fire',j:'jason',b:'bin',y:'dad',r:'lei'};
 const colors={sho:'#ff8067',ting:'#ffb084',man:'#f98695',snow:'#aedf9a',viv:'#eb9abb',fish:'#8adbf4',lam:'#e0b3ff',tak:'#efba74',ken:'#a7ccd5',fire:'#fdc977',jason:'#bcd0f9',bin:'#c9c6b4',dad:'#f6cf88',lei:'#ffd382'};
 const debut={
  '0.4':'德記車房・師傅','0.6':'德記車房・廿四號','0.8':'德記車房・廿五號',
  '1.2':'港島黑影・R32','2.2':'昔日同門・K16 銀箭','8.3':'赤柱紅線・車手',
  '8.5':'沈詠詩・赤柱紅線領隊','9.2':'葵涌・改裝技師','10.2':'周芷晴・夜更攝影師',
  '13.2':'張志強・深井宵夜檔','15.2':'程若琳・夜渡主理人','16.2':'何國彬・飛鵝山',
  '18.2':'雷震・地下賽事莊家','19.4':'七年前・老廿四號','21.2':'雷震・地下賽事莊家'
 };
 const clips={
  0:{1:'rain',3:'shutter',5:'garage',8:'gloves',14:'keys',16:'ignition',21:'engine',23:'end'},
  1:{1:'rain',7:'engine',9:'radio',14:'gloves',18:'garage'},
  2:{2:'gloves',7:'ignition',15:'engine'},3:{7:'gloves',8:'ignition',15:'click'},
  4:{1:'engine',16:'ignition'},5:{1:'rain',7:'ignition',11:'shutter',13:'keys'},
  6:{2:'click',7:'gloves',13:'camera',15:'phone'},7:{1:'rain',8:'ignition',15:'shutter',18:'end'},
  8:{1:'engine',6:'keys',9:'engine'},9:{1:'garage',7:'ignition'},10:{1:'rain',2:'camera',9:'click',14:'camera'},
  11:{1:'engine',5:'crowd'},12:{1:'rain',8:'radio'},13:{1:'rain',6:'engine'},
  14:{1:'rain',8:'crowd',11:'keys',18:'end'},15:{1:'shutter',5:'click',16:'engine'},
  16:{1:'gloves',9:'click',15:'phone'},17:{1:'garage',7:'ignition',13:'phone'},
  18:{1:'rain',7:'ignition',12:'phone'},19:{1:'rain',4:'click',7:'ignition',11:'shutter'},
  20:{1:'rain',13:'camera',14:'ignition'},21:{1:'rain',10:'ignition',11:'crowd',19:'keys',20:'click',21:'click',22:'camera',23:'ignition',24:'end'}
 };
 const questions={
  5:{shot:10,part:'post',ask:'阿健望住壞咗嘅轉速錶。你點答佢？',options:[
   ['ken','「健哥，我架車喺前面。你跟住我返去啦。」'],
   ['tak','「我打畀師傅，叫佢唔好落閘住。」']]},
  13:{shot:14,part:'post',ask:'石澳接力，你點安排？',options:[
   ['ting','「阿婷揸第一棒。我要親口話畀佢知。」'],
   ['man','「嘉雯，阿婷揸第一棒。我想你幫手報時。」']]},
  20:{shot:4,part:'pre',ask:'臨上山之前，你想同邊個講幾句？',options:[
   ['ting','阿婷'],['man','嘉雯'],['snow','藍雪'],['viv','Vivienne']]}
 };
 // Stable logical names for bookmarks, with fresh URLs for revised R80 art.
 const art=file=>'./assets/'+file+'.webp'+(/^np80\/cg(?:01|02|04|06|1[0-6]|20ting)$/.test(file)?'?v=80.1':'');
 // All dialogue screens share a single fallback to the same outfit. The
 // costume cutouts are cached independently so an interrupted update is safe.
 globalThis.document?.addEventListener?.('error',e=>{
  const el=e.target,src=el?.tagName==='IMG'&&el.getAttribute('src');
  const mood=src&&src.match(/^\.\/assets\/np85\/(?:mood|icons)\/([a-z]+)-[a-z]+\.webp$/);
  if(mood){
   e.stopPropagation();
   el.src='./assets/np80/dialogue/'+mood[1]+'/hero.webp';
   return
  }
  if(!src||!src.startsWith('./assets/np80/dialogue/'))return;
  e.stopPropagation();
  el.src=src.replace('/dialogue/','/');
 },true);
 const img=(file,cls='')=>'<img alt="" draggable="false" class="'+cls+'" src="'+art(file)+'">';
 const sprite=(id,type='hero')=>'np80/'+id+'/'+type;
 const plate=d=>/^(?:cg|team|core)/.test(d.bg)?'np80/'+d.bg:d.bg;
 const pair=n=>String(n).padStart(2,'0');
 const names=['回程留燈','第二條匙','少咗邊個'];
 const cutaway=(stage,n)=>{
  if(stage==='book'||stage==='book2'){
   const filled=stage==='book2';
   return '<article class="s80book"><small>學生手冊</small><strong>緊急聯絡人</strong><div>01<em>'+(filled?'阿媽':'')+'</em><span>電話</span><small>'+(filled?'••••　••••':'')+'</small></div><div>02<em>'+(filled?'荃灣德記車房':'')+'</em><span>電話</span><small>'+(filled?'••••　0024':'')+'</small></div></article>'
  }
  if(stage==='countdown')return '<div class="timer89" aria-hidden="true"><i>3</i><i>2</i><i>1</i></div>';
  if(stage==='keys')return '<div class="s80keys">'+['24','C T<br>L B'].map(l=>'<div><b>'+l+'</b><i></i></div>').join('')+'</div>';
  const rows={
   old:['德記車房　・　七年前',['dad','tak','lam','bin']],
   mentor:['鹿頸　・　廿四號出師',['tak','sho']]
  };
  if(!rows[stage])return '';
  const [label,actors]=rows[stage];
  return '<figure class="s80photo s80'+stage+'"><div>'+actors.map((id,i)=>
   '<span style="--place:'+((i+.5)*100/actors.length)+'%;--offset:'+(i%3===0?3:i%3===1?0:5)+'%">'+img(sprite(id,stage==='mentor'?'alt':'hero'))+'</span>').join('')+
   '</div><figcaption>'+label+'</figcaption></figure>'
 };
 function pose(id,n,d){
  const day=(n===4&&id!=='man')||n===6||(n===17&&d.shot>=5);
  return day&&['sho','man','tak','ken'].includes(id)?'alt':'hero'
 }
 // Each key is a shot in the script, not a position in the current branch.
 // Unmarked beats use the focused expression. Listeners have a separate score.
 const performance82=[
  {smile:[6,8,9,10,12,18,19,20],angry:[7,11],blink:[13],worry:[21]},
  {worry:[3,12,14,16],smile:[5,8,11],blink:[15]},
  {worry:[3,4,8,10,12,16],angry:[7],blink:[9,15]},
  {smile:[4,8,11,13,14],worry:[3,6,10],angry:[2],blink:[16]},
  {smile:[4,6,16],worry:[8,10,13,14],angry:[12],blink:[9]},
  {worry:[2,4,8,12],angry:[6],blink:[10],smile:[13]},
  {smile:[6,9,10,12],worry:[11]},
  {smile:[2,5,7,10],worry:[11,13,17],blink:[14]},
  {smile:[2,3,5,8,13,15],angry:[9,14],worry:[12]},
  {smile:[3,7,9,11,15],angry:[5],worry:[12,13,14],blink:[8]},
  {smile:[3,4,6,7,8,13,15],angry:[12],worry:[5]},
  {smile:[3,5,9,12,15],angry:[4,7,10],blink:[8]},
  {smile:[4,6,9,12,13,15],worry:[5,7],angry:[14]},
  {worry:[4,9],angry:[5,6,10],smile:[12,13]},
  {smile:[3,4,8,10,17],worry:[6,14,15],angry:[7],blink:[16]},
  {worry:[3,6,10,12,15],smile:[7,9,14],blink:[4]},
  {worry:[4,7,9,10,13],smile:[8,14],blink:[11]},
  {smile:[5,6,7,10,11],worry:[12,13],blink:[14]},
  {smile:[2,9,10,13,14],angry:[3,4,5],worry:[6,8]},
  {smile:[2,4,5,6,8,10,13],worry:[9],blink:[3,11]},
  {smile:[3,13],worry:[2]},
  {smile:[4,9,15,16,18,21],angry:[6,7],worry:[12],blink:[13,14]}
 ];
 const reactions82={
  '0.7':'worry','0.9':'smile','0.10':'worry','0.11':'blink','0.12':'smile','0.20':'smile',
  '1.12':'worry','1.14':'smile','2.4':'worry','2.6':'worry','2.14':'worry',
  '3.8':'smile','3.10':'worry','3.13':'smile','3.14':'blink','3.16':'smile',
  '5.2':'worry','5.5':'worry','5.9':'worry','5.12':'worry','5.13':'blink',
  '7.10':'smile','8.10':'worry','8.14':'smile','9.5':'blink','9.13':'worry',
  '10.3':'smile','10.7':'smile','10.13':'worry','10.15':'smile','11.3':'angry',
  '11.9':'worry','11.14':'smile','12.12':'smile','13.10':'worry','13.13':'smile',
  '14.3':'smile','15.3':'worry','15.14':'smile','16.10':'worry','16.16':'worry',
  '18.9':'smile','18.10':'blink','19.6':'smile','19.11':'blink','20.3':'smile','21.13':'worry'
 };
 function portrait82(id,n,d){
  if(pose(id,n,d)==='alt')return sprite('dialogue/'+id,'alt');
  const cue=Object.entries(performance82[n]||{}).find(([,shots])=>shots.includes(d.shot));
  const mood=(id===d.id?cue?.[0]:reactions82[n+'.'+d.shot])||'serious';
  return 'np85/mood/'+id+'-'+mood
 }
 function blocking(n,d){
  const code=d.stage;
  if(code==='-'||code==='pick')return '';
  const insert=cutaway(code,n);
  if(insert)return insert;
  if(code.startsWith('~'))return '<div class="s80call">'+img(portrait82(d.id,n,d))+
    '<div><b>'+d.who+'</b><small>'+(d.mode==='來訊'?'新訊息':'頻道 24')+'</small><i></i></div></div>';
  const solo=code.length===1;
  return Array.from(code,(letter,i)=>{
   const id=cast[letter],lead=d.id===id||solo;
   const side=solo?'solo':i?'right':'left';
   const turn=['sho','ting','man','bin','fish','jason','lei','viv'].includes(id)?side==='left':side==='right';
   return '<div class="s80person '+side+(lead?' speaking':'')+(turn?' flip':'')+(d.mode==='七年前'?' memory':'')+'">'+img(portrait82(id,n,d))+'</div>'
  }).join('')
 }
 // Scripted cut points are stable even if the player skips, revisits a
 // chapter or returns from a checkpoint in the middle of a farewell.
 function play({container,n,part='pre',choices={},start=0,onChoice=()=>{},onFrame=()=>{},onBack=()=>{},onDone=()=>{},fx=()=>{},lead,photo83=1,result83,results83={},finalLabel}){
  const ch=chapters[n],frames=ch[part];
  if(!frames?.length){onDone();return ()=>{}}
  const q=questions[n]?.part===part?questions[n]:null;
  const qi=q?frames.findIndex(d=>d.shot===q.shot):-1;
  let selected=q?.options.some(o=>o[0]===choices[n])?choices[n]:'';
  const root=document.createElement('section');
  root.className='scene80';
  root.setAttribute('aria-label','第 '+n+' 章 '+ch.title);
  root.tabIndex=-1;
  const b=(key,text,title=text)=>'<button type="button" data-scenecmd="'+key+'" aria-label="'+title+'">'+text+'</button>';
  root.innerHTML='<div class="s80stage"><div class="s80plate"></div><div class="s80actors"></div><div class="s80edge"></div></div>'+
   '<header>'+b('back','<i class="s80arrow"></i>','返回章節')+'<div class="s80head"><small>CH. '+pair(n)+'　／　'+names[ch.season-1]+'</small><strong>'+ch.title+'</strong></div>'+
   '<nav>'+b('prev','上句')+b('log','對白')+b('auto','自動')+b('hide','隱藏','隱藏文字')+b('skip','略過')+'</nav></header>'+
   '<div class="s80dialog"><div class="s80who"><b></b><small></small><i></i><span></span></div><p aria-live="polite"></p>'+
   b('next','<span></span><i class="s80arrow"></i>','下一句')+'</div><div class="s80track"><i></i></div>'+
   '<aside hidden></aside>';
  container.replaceChildren(root);
  const find=s=>root.querySelector(s);
  const button=k=>find('[data-scenecmd="'+k+'"]');
  const bg=find('.s80plate'),actors=find('.s80actors'),speech=find('.s80dialog p'),modal=find('aside');
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let i=0,timer=0,auto=false,closed=false,hidden=false,panel='',typer=0,copy='',resumeFocus;
  const final=finalLabel||(part==='pre'&&n!==20?n===0?'試車':'出發':'繼續');
  const allowed=(d,index)=>!q||n!==20||index<=qi||d.shot>12||d.id===selected;
  function dim(){
   if(!root.isConnected){dispose();return true}
   return closed||document.hidden||hidden||!!panel
  }
  function dispose(){
   if(closed)return;
   closed=true;clearTimeout(timer);clearInterval(typer);
   if(typeof Acting82!=='undefined')Acting82.stop(actors);
   window.removeEventListener('keydown',key,true);
   document.removeEventListener('visibilitychange',visibility);
   root.remove();fx('',0);
  }
  function leave(fn){dispose();fn()}
  function schedule(){
   clearTimeout(timer);
   if(auto&&!dim()&&!typer)timer=setTimeout(()=>{if(auto&&!dim())advance()},Math.max(n===21&&frames[i]?.shot===21?2600:1600,750+copy.length*73))
  }
  function autoplay(v){
   auto=v;button('auto').setAttribute('aria-pressed',String(auto));button('auto').textContent=auto?'手動':'自動';
   schedule()
  }
  function allWords(){clearInterval(typer);typer=0;actors.classList.toggle('talking82',false);speech.textContent=copy;schedule()}
  function visibility(){
   if(document.hidden){autoplay(false);allWords();fx('',0)}
  }
  const still=d=>n===10&&d.shot===14?(photo83===0?'np85/rain':photo83===2?'np85/perfect':plate(d)):plate(d);
  function line(d){
   if(n===1&&d.shot===11&&lead>0)return '啲舊胎喺雨地都可以快過我……德叔知唔知，佢交咗條匙畀咩人？';
   if(n===6&&d.shot===6&&choices[5]==='ken')return '健哥叫我提你，今日唔使等佢，睇住個錶跑。破到紀錄佢請早餐！';
   if(n===6&&d.shot===6&&choices[5]==='tak')return '師傅琴晚等你哋等到天光，仲落手幫你校胎壓。加油呀，廿四號！';
   if(n===10&&d.shot===14&&photo83===0)return '差少少！淨係影到盞尾燈映落雨地。下次你哋並排入彎，我再影過，好唔好？';
   if(n===10&&d.shot===14&&photo83===2)return '睇吓，兩道光由入彎到出彎都黐實！呢張我想貼喺油站。以後跑完，每次留張相畀我吖？';
   if(n===13&&d.shot===15&&choices[13]==='man')return '嘉雯即刻攤開張餐紙，畫咗三個彎，逐個圈低要報時嘅位。';
   if(n===13&&d.shot===15&&choices[13]==='ting')return '電話一通，阿婷劈頭就問：「廿四號，你終於記得我個主頻道喇？」';
   if(n===14&&d.shot===10&&result83?.clean83)return '兩棒，連條欄都冇掂過。條匙係你哋嘅。德記個舖位，聽日我叫律師同業主傾。';
   if(n===21&&d.shot===11&&lead>0&&lead<.5)return '衝線嗰刻，我聽到兩副引擎一齊收油。等到德叔喺耳機嗌我個名，我先知贏咗。';
   if(n===21&&d.shot===11&&lead>=3)return '過咗終點，我望住塊倒後鏡。過咗幾秒，先至見到嗰對白燈。雨細咗。';
   if(n===21&&d.shot===16&&results83[10]?.photo83===2)return '油站嗰張相得兩對尾燈。等陣返德記，今次我要影晒你哋每一個！';
   if(n===6&&d.shot===8)return Number.isFinite(lead)&&lead>=.001?'……快過佢 '+lead.toFixed(3)+' 秒。':'……快過佢喇。';
   if(n===14&&d.shot===1)return choices[13]==='man'?'嘉雯報時。阿婷對 Jason，交棒後到我對 Vivienne。':'阿婷應承跑第一棒，對 Jason。第二棒，我對 Vivienne。';
   if(n===5&&d.shot===11&&choices[n]==='tak')return '電話入面淨係識叫我留門。咁夜拖架爛車返嚟，想我唔使瞓？';
   if(n===5&&d.shot===11&&choices[n]==='ken')return '遠遠見到你哋一前一後。咁夜拖架爛車返嚟，想我唔使瞓？';
   return d.words
  }
  function show(to){
   if(closed)return;
   if(to<0)to=0;
   if(to>=frames.length)return leave(onDone);
   if(q&&to>qi&&(!selected||!allowed(frames[to],to)))to=qi;
   i=to;
   const d=frames[i];
   clearInterval(typer);typer=0;clearTimeout(timer);
   const photo=still(d),isCG=photo.startsWith('np80/')||photo.startsWith('np85/')||photo.startsWith('np90/');
   if(bg.dataset.photo!==photo){
    bg.dataset.photo=photo;
    bg.style.setProperty('--still',isCG?'url("'+art(photo)+'")':'none');
    bg.innerHTML=img(photo);
    bg.querySelector('img').onerror=e=>{
     if(e.target.dataset.fallback)return;
     e.target.dataset.fallback='yes';e.target.src='./assets/set0.webp'
    }
   }
   root.classList.toggle('s80CG',isCG);
   root.classList.toggle('s80insert',['keys','book','book2','mentor','old'].includes(d.stage));
   root.classList.toggle('s80dawn',n===4||n===6||d.mode==='七年前'||n===17&&d.shot>=5);
   root.dataset.shot=d.shot;
   root.style.setProperty('--s80ink',colors[d.id]);
   // Keep listeners mounted across a reverse shot; just shift the pool of light.
   const block=blocking(n,d);
   const pairShot=/^[a-z]{2}$/.test(d.stage)&&d.stage!=='old';
   const stage=pairShot?d.stage+':'+Array.from(d.stage,s=>pose(cast[s],n,d)).join('/')+':'+(d.mode==='七年前'):d.stage;
   if(pairShot&&actors.dataset.stage===stage){
    Array.from(actors.children).forEach((actor,side)=>{
     const id=cast[d.stage[side]],face=actor.querySelector?.('img');
     actor.classList.toggle('speaking',id===d.id);
     const src=art(portrait82(id,n,d));
     if(face&&face.getAttribute('src')!==src)face.src=src
    })
   }else actors.innerHTML=block;
   actors.dataset.stage=stage;
   actors.classList.toggle('talking82',!reduced&&!d.mode?.includes('旁白')&&d.id!==undefined);
   if(typeof Acting82!=='undefined')Acting82.bind(actors,reduced);
   find('.s80who b').textContent=d.who;
   find('.s80who small').textContent=debut[n+'.'+d.shot]||d.mode||'';
   const timeline=n===20&&!selected?frames.filter(d=>d.shot<=6||d.shot>12):frames.filter(allowed);
   const current=timeline.indexOf(d)+1;
   const goingToPick=q&&i===qi;
   find('.s80who span').textContent=pair(current)+' / '+pair(timeline.length);
   find('.s80track i').style.width=current*100/timeline.length+'%';
   button('prev').disabled=!i;
   const nextLabel=goingToPick?'選擇':current===timeline.length?final:'';
   find('[data-scenecmd=next] span').textContent=nextLabel;
   button('next').setAttribute('aria-label',nextLabel||'下一句');
   copy=line(d);
   const chars=Array.from(copy);
   speech.classList.toggle('long',chars.length>54);
   speech.setAttribute('aria-label',copy);
   speech.textContent='';
   if(reduced)allWords();
   else {
    let c=0;
    // Reserve the rest of the line so word wrapping never jumps while typing.
    const visible=document.createTextNode(''),tail=document.createElement('span');
    tail.setAttribute('aria-hidden','true');tail.style.visibility='hidden';
    speech.append(visible,tail);
    typer=setInterval(()=>{
     visible.data=chars.slice(0,++c).join('');tail.textContent=chars.slice(c).join('');
     if(c>=chars.length)allWords()
    },25)
   }
   onFrame(i);
   const cue=clips[n]?.[d.shot]||(d.stage.startsWith('~')?'radio':'');
   if(cue)fx(cue,Math.min(6,Math.max(1.3,chars.length*.105)));
   const upcoming=frames[i+1];
   if(upcoming&&allowed(upcoming,i+1)){
    if(still(upcoming)!==photo){const image=new Image();image.src=art(still(upcoming))}
    if(/^~?[a-z]{1,2}$/.test(upcoming.stage)){
     for(const k of upcoming.stage.replace('~','')){
      const image=new Image();image.src=art(portrait82(cast[k],n,upcoming))
     }
    }
   }
   if(goingToPick&&n===20)open('choice');
  }
  function open(what){
   autoplay(false);allWords();panel=what;
   resumeFocus=document.activeElement;
   modal.hidden=false;
   modal.className='s80'+what;
   modal.setAttribute('role','dialog');
   modal.setAttribute('aria-modal','true');
   let inner='';
   if(what==='log'){
    const entries=frames.slice(0,i+1).flatMap((d,j)=>{
     if(!allowed(d,j)||d.stage==='pick')return [];
     const row='<div><strong style="color:'+colors[d.id]+'">'+d.who+'</strong><p>'+line(d)+'</p></div>';
     return q&&n!==20&&j===qi&&i>j&&selected?[row,'<div><strong>阿翔</strong><p>'+q.options.find(o=>o[0]===selected)[1]+'</p></div>']:[row]
    });
    inner='<h2>對白回顧</h2><div class="s80lines" tabindex="0">'+entries.join('')+'</div>'+b('close','繼續');
   }else if(what==='choice'){
    inner='<h2>'+q.ask+'</h2><div class="s80options'+(n===20?' quartet':'')+'">'+q.options.map(([id,label])=>
     '<button type="button" data-scenecmd="pick" data-s80id="'+id+'" aria-pressed="'+(id===selected)+'">'+img('np85/icons/'+id+'-smile')+'<span>'+label+'</span></button>').join('')+'</div>'+b('close',n===20?'上一句':'再看對白');
   }else{
    const must=q&&i<=qi&&!selected;
    inner='<h2>'+(must?'略過至下一個選擇？':part==='pre'&&n!==20?'略過對白，準備出發？':'略過餘下對白？')+'</h2><div class="s80confirmActs">'+b('close','取消')+b('confirm',must?'前往選擇':'確定略過')+'</div>';
   }
   modal.innerHTML='<div class="s80pane">'+inner+'</div>';
   modal.setAttribute('aria-label',find('aside h2').textContent);
   const log=find('.s80lines');
   if(log)log.scrollTop=log.scrollHeight;
   for(const el of root.querySelectorAll(':scope > header,:scope > .s80dialog'))el.inert=true;
   modal.querySelector('button').focus({preventScroll:true})
  }
  function close(){
   panel='';modal.hidden=true;modal.replaceChildren();
   for(const el of root.querySelectorAll(':scope > header,:scope > .s80dialog'))el.inert=false;
   (root.contains(resumeFocus)?resumeFocus:root).focus({preventScroll:true});
  }
  function advance(){
   if(dim())return;
   if(typer)return allWords();
   if(q&&i===qi)return open('choice');
   let to=i+1;
   while(to<frames.length&&!allowed(frames[to],to))to++;
   show(to)
  }
  function previous(){
   autoplay(false);
   let to=i-1;
   while(to>0&&!allowed(frames[to],to))to--;
   show(to)
  }
  function action(cmd,id){
   if(closed)return;
   if(hidden){hidden=false;root.classList.remove('s80hide');return}
   if(panel){
    if(cmd==='close'){
     const backToLine=panel==='choice'&&n===20;
     close();if(backToLine)previous()
    }else if(cmd==='confirm'&&panel==='skip'){
     close();
     if(q&&i<=qi&&!selected){show(qi);if(n!==20)open('choice')}
     else leave(onDone)
    }else if(cmd==='pick'&&panel==='choice'&&q.options.some(a=>a[0]===id)){
     selected=id;choices={...choices,[n]:id};onChoice(id);close();
     show(n===20?frames.findIndex(d=>d.shot>=5&&d.shot<=12&&d.id===id):qi+1)
    }
    return
   }
   if(cmd==='back')leave(onBack);
   else if(cmd==='next')advance();
   else if(cmd==='auto')autoplay(!auto);
   else if(cmd==='prev')previous();
   else if(cmd==='hide'){autoplay(false);allWords();hidden=true;root.classList.add('s80hide')}
   else if(cmd==='log'||cmd==='skip')open(cmd)
  }
  function key(e){
   if(closed||!root.isConnected||e.ctrlKey||e.altKey||e.metaKey)return;
   if(e.key==='Tab'){
    const focusable=[...root.querySelectorAll('button:enabled,[tabindex="0"]')].filter(el=>!el.closest('[inert],[hidden]'));
    if(focusable.length){
     let j=focusable.indexOf(document.activeElement);
     if(j===-1||e.shiftKey&&j===0||!e.shiftKey&&j===focusable.length-1){
      e.preventDefault();focusable[e.shiftKey?focusable.length-1:0].focus({preventScroll:true})
     }
    }
    return
   }
   const cmd={Escape:panel?'close':'back',ArrowLeft:'prev',ArrowRight:'next',' ':'next',Enter:'next',h:'hide',l:'log',a:'auto'}[e.key];
   if(!cmd)return;
   if((e.key===' '||e.key==='Enter')&&root.contains(e.target)&&e.target?.closest?.('button')){
    e.stopImmediatePropagation();return
   }
   e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)action(cmd)
  }
  root.addEventListener('click',e=>{
   e.stopPropagation();
   const btn=e.target.closest('[data-scenecmd]');
   action(btn?.dataset.scenecmd||'next',btn?.dataset.s80id)
  });
  window.addEventListener('keydown',key,true);
  document.addEventListener('visibilitychange',visibility);
  root.focus({preventScroll:true});
  show(Number.isInteger(start)&&start>=0&&start<frames.length?start:0);
  return dispose
 }
 return {chapters,play,art}
})();
