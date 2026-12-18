# 港山夜行　｜　NIGHT PASS　·　R68.1

[開始遊戲](https://dickylaw.github.io/night-pass/?v=68.1)　·　[00 選章頁](https://dickylaw.github.io/night-pass/?v=68.1&chapter=00)　·　[直接播放序章](https://dickylaw.github.io/night-pass/?v=68.1&prologue=1)　·　[故事模式](https://dickylaw.github.io/night-pass/?v=68.1&hub=story)　·　[人物羈絆](https://dickylaw.github.io/night-pass/?v=68.1&hub=bonds)　·　[大帽山雙回合](https://dickylaw.github.io/night-pass/?v=68.1&drive=mo&relay=1)　·　[駕駛席](https://dickylaw.github.io/night-pass/?v=68.1&hub=seat)

## R68.1　簷下人家

[路邊建築精修前後對照](https://dickylaw.github.io/night-pass/compare.html)　·　[紅磚站亭雨夜](https://dickylaw.github.io/night-pass/compare.html?view=2&mode=slide)　·　[試乘南涌士多](https://dickylaw.github.io/night-pass/?v=68.1&drive=luk&ride=4&tour=1&view=bonnet&spot=2&time=day)

在對照頁選「拖動比較」移動分界線，或並排細看。手機直屏時兩張圖會上下排列。預設比較 R68.0 和 R68.1，選 R67.0 可回看七組地標加入之前的路段。11 組畫面均取自遊戲，三個版本採用相同路程位置、方向、天氣和車頭視角，當中九組使用 WebGL，兩組使用省電模式。按「試乘」會從景點前一小段路起步，畫質隨裝置而定。

- **地標**　南涌士多加上冷氣機、喉管和貨架，紅磚站亭加上通風窗和售票窗。另有長沙滑浪屋、伯公坳涼亭、大潭水塘石屋、高塘艇屋及海濱更衣亭。建築按各段道路的特色設計，並非實地測繪。
- **商舖**　九款店面有伸出外牆的招牌、簷篷和窗框。省電模式下也能從側面看到立體外牆。
- **效能與離線**　省電模式按距離簡化七組地標。每組近景不超過 1,450 個四邊面，遠景少於 800 個。對照圖按所選場景載入，不納入遊戲的離線安裝清單。更新時先連網開啟遊戲。
- **驗證**　Chromium 測試涵蓋軟件 WebGL、Canvas 省電畫面、手機比例的觸控操作、R68.0 升級、存檔保留與離線試乘。未量度實體手機幀率。

## R68.0　山海街景

[嶼南道景點選單](https://dickylaw.github.io/night-pass/?v=68.0&drive=lantau&ride=1&tour=1&view=bonnet&places=1)　·　[伯公坳日景](https://dickylaw.github.io/night-pass/?v=68.0&drive=tung&ride=4&tour=1&view=bonnet&spot=2&time=day)　·　[大埔滘雨夜](https://dickylaw.github.io/night-pass/?v=68.0&drive=taipo&ride=3&tour=1&view=bonnet&spot=2&time=night&wet=1)　·　[鹿頸路慢遊](https://dickylaw.github.io/night-pass/?v=68.0&drive=luk&ride=4&tour=1&view=bonnet&spot=2&time=day)

在「山路對決」選路後按「試乘」，輕觸畫面選「沿途景點」。各條路都可選日間、清晨、夜晚、乾地或落雨，亦可在「原位試看」直接轉換方向或天氣。切換行車方向後，選單會依沿途先後次序重新排列，里數從該方向的起點起計。

- **路邊建築**　東涌道伯公坳涼亭、嶼南道長沙滑浪屋、大潭道水塘石屋、淺水灣海濱更衣亭、大埔滘紅磚站亭、北潭路高塘艇屋及鹿頸路南涌士多均有獨立立體模型。場景以香港環境為創作參考，建築、店名和擺位經遊戲化設計，並非實地導航資料。
- **沿途景點**　12 條主路線及大帽山上段合共 56 個試乘位置，保留原有大帽山 8 個位置，另加 48 個。新縮圖取自日間遊戲畫面。選擇一個位置後，車輛會由地標前方開始慢遊，試乘不計成績。
- **兩種畫質**　新建築使用同一套模型。精簡模式按距離略去細節，沿用道路資料補上沿路站牌、店舖、郊遊徑及貝澳油站。已清理油站頂棚內的樹木和山坡。精簡模式的雨夜車頭和追車鏡頭亦可看見路燈、尾燈在濕地上的倒影。保留道路寬度、碰撞、AI、物理及原有存檔格式。
- **離線**　48 張縮圖共用一張約 1.21 MiB 的 WebP 圖集，隨離線版本一併安裝。更新後首次啟動請保持網絡連線，讓快取完成。

### 驗證範圍

使用遊戲本身的道路及試乘駕駛程式，逐一測試 56 個位置的雙向進場。另以 Chromium 測試橫向手機與接近方形的視窗、R67 升級、離線景點、車隊進度及車手來信。WebGL 畫面在軟件模擬 GPU 下核對。尚待實體手機長時間測試。

在專案根目錄執行 `node --test --test-concurrency=4 tests/*.test.cjs` 可重跑測試。

## R67.0　車手來信

[打開來信](https://dickylaw.github.io/night-pass/?v=67.0&hub=mail)　·　[人物羈絆](https://dickylaw.github.io/night-pass/?v=67.0&hub=bonds)

- **收信**　第一季 01 完賽後，德叔先問你一件小事。其後按三季實際完賽和分支逐步收到 13 位角色的信。首頁「人物羈絆」會提示有多少封待回覆或未讀的回信，進入後按「車手來信」。每位角色有兩個回覆選項，作答後可回看原信。
- **約定**　回覆後，下一場故事正賽、山路對決、車手挑戰或車隊生涯會接續約定。一次覆了幾個人，最後回覆的角色會在對講機有空檔時開咪，其他人也會在完賽後回信。帶風、報彎等提示優先。試車、練習、600 米衝刺、私人連線、計時及回程不會消耗約定。
- **賽果**　勝出、落敗、雙人賽平手及單人完賽有不同回信。每人首次取得回信時羈絆加 2 分，上限 100。可按結算畫面的「新回信」直接查看。已完成的信件保留當時的問答及賽果，重賽不重複加分。
- **進度**　舊存檔可直接收到已解鎖的來信，未跑過的支線路口不會推定為相遇。來信與回覆隨故事存檔匯出及還原。遊戲內信件只存在本機。

### 驗證範圍

- 逐項驗證 26 個回覆選擇及四種後續賽果。單人章節不會誤判為勝出。第一季 07 用模擬時間核對剛好追平和落後一毫秒的差異。
- Chromium 測試包括賽後讀信再回到劇情、車隊入帳、跨頁還原、R66 升級與離線重開。尚未量度實體手機長時間運作的表現。
- 在專案目錄執行 `node --test --test-concurrency=4 tests/*.test.cjs` 可重跑自動測試。

## R66.0　全季目標

[車隊生涯](https://dickylaw.github.io/night-pass/?v=66.0&hub=career)

- **賽程**　每站可選一個額外挑戰。對決站可選限時，其餘站可選率先衝線，所有站均可選零碰撞。達成原有目標和所選挑戰，領一枚徽章及 1,000 CR。首次達標另有 4,000 CR，即使額外挑戰失手，照樣可以晉級。從賽程重跑時自動選取未領的一枚。賽後的「原條件重賽」保留剛才選擇的條件。
- **賽季**　14 站共 28 枚，集齊 7、14、21、28 枚時分別加發 2,000、3,000、4,000、6,000 CR。點站號可回到該站。轉隊、讀檔和重賽保留已領紀錄。舊存檔保留原來的成績和車庫，挑戰徽章由本版開始計算。
- **合約**　推薦已開放的賽站，列明下次合約獎金和目前安裝費優惠。雨線車隊可重跑雨站累積合約。邀請賽、宿敵和巡迴維持各自的獎勵。
- **改裝**　車隊車房可先核對各車 A、B 方案的差價、優惠及安裝後餘額，也可先試車。確認安裝才會扣款。
- **存檔**　若另一分頁已還原較早的進度，結算前會重新核對該場的參賽資格。
- **購車目標**　在車行點車款，再選「設為目標」。賽季頁顯示現時尚欠金額，改裝明細會估算安裝後還差多少。購車優惠按聲望更新，系統不會自動購買。
- **賽中提示**　計時器下方顯示本站目標和所選挑戰，超時或碰撞超標會劃去失敗的條件。暫停時可查閱完整條件與碰撞次數。

### 測試紀錄

- 以 120 Hz 物理模擬及改裝 T24 跑 14 站，每站各跑兩次，共 28 場。兩套方案的引擎皆為渦輪，乾地用半熱熔胎及競賽煞車，雨地用雨胎及運動煞車。測試共獲 28 枚徽章及 43,000 CR 額外獎金。另重跑尾站，確認不會重發。
- 在專案目錄執行 `node --test --test-concurrency=4 tests/*.test.cjs`，可重驗賽季入帳、跨分頁還原、改裝收費及其他既有功能。

## R65.0　出車之前

[駕駛練習](https://dickylaw.github.io/night-pass/?v=65.0&hub=practice)　·　[大帽山上段對決](https://dickylaw.github.io/night-pass/?v=65.0&hub=duel&route=5&level=1&time=day)　·　[車隊生涯](https://dickylaw.github.io/night-pass/?v=65.0&hub=career)

### 第一次開車

- **先練習**　首頁按「駕駛練習」，可以先練油門、煞車、入彎、超車。練習用手動油門，不寫入成績或推進故事。四項完成後可重練、回首頁或接續故事，新玩家由序章開始。
- **接回進度**　紅色按鈕直達目前故事進度。第一季對話中斷時會顯示章名與對白位置。「故事選章」可先選季，再看第一季已解鎖的章節。三季完成後，紅色按鈕可重溫故事，旁邊改為「人物支線」。
- **首戰出發**　第一章大帽山單人下山不限時。賽前可選手動或自動油門，與設定頁共用同一選項，往後比賽沿用。練習完畢會回到原來的賽前畫面，保留比賽用的油門設定。
- **找其他玩法**　底欄可進入山路對決、計時挑戰或車隊生涯。生涯按鈕會顯示已簽約的車隊與下一場。「更多賽事」集合車手挑戰、宿敵約戰、川龍拍檔和好友競速。「我的車房」可選車改裝、進入 3D 駕駛席、看車歷和山路經典。人物羈絆、存檔、片頭及設定仍在首頁。

### 賽後知道練哪一段

- 一般山路對決和計時挑戰的全程賽事，會顯示本場碰撞最多的分段。次數相同時先列較早遇到的一段。按「練這段」先預覽同一路線及方向，再決定是否起跑。驟雨、600 米衝刺和好友對戰不套用這項捷徑。
- 零碰撞且有可比較的舊紀錄時，會比較本場與上一次個人最佳的前、中、尾三段用時。計時挑戰會列出距離下一面獎牌的秒數。首場故事賽後也會提示回程不限時，可在暫停選單直達山腳。
- 支援系統關閉手勢的瀏覽器可從首頁進入的部分選單逐層退回。沒有插入瀏覽紀錄。若瀏覽器不支援，請使用遊戲內的返回按鈕。

### 驗證範圍

已在 Chromium 測試手機尺寸、旋轉畫面、首次離線練習、R64.0 舊存檔升級與故事接續。大帽山上段 1.98 公里實時測試錄得 12 次碰撞，第 03 段佔 3 次，從賽後頁成功進入該段 448 米練習。完整賽事採用簡化繪圖。Fold 7 實機效能、Samsung Internet 返回手勢及跨網好友對戰仍待實機確認。

## R64.0　一線之差

[飛鵝山雨夜對決](https://dickylaw.github.io/night-pass/?v=64.0&hub=duel&route=2&level=1&time=night&wet=1)　·　[車手存檔](https://dickylaw.github.io/night-pass/?v=64.0&hub=save)　·　[大帽山分段計時](https://dickylaw.github.io/night-pass/?v=64.0&drive=mo&sector=1)

### 同一條路，換個畫面更新率再跑

- **操控**　比賽物理固定每秒計算 120 次。短按方向、收油、煞車會按每一步內的實際按壓時間計算，手煞輕點也會生效。起步燈熄滅前的時間不計入加速。分段計時及拍檔賽會在每一步檢查過線。
- **護欄**　輕擦沿用原有碰撞反應。連續壓住護欄超過 0.75 秒才開始增加阻力，之後 0.4 秒逐步加重。車速很低時阻力會減輕，方便離開護欄。玩家和對手採用同一套規則。
- **雨戰**　窄路上，若前車持續貼欄，後車在相距 8 至 18 米時會先看另一側有沒有空位。兩車並排後不會因這個判斷突然換線。

### 想重選對白，可以保留車隊生涯

有上一次故事備份時，選「存檔 → 自動備份 → 只回溯故事」。三季進度、選項、章節解鎖及人物支線會一同回到備份時點。車隊生涯、現金、車房、個人最佳和操控設定會保留。「撤銷還原」可撤銷一次，期間新買的車和刷新的紀錄也保留。需要連生涯一起回復時，另選「查看整檔還原」並核對預覽。

### 離線與驗證

- **離線包**　加入 26 張雙向分段預覽、10 張對手座駕、8 張大帽山景點及 6 張人物圖片。核心檔案未壓縮共約 28.85 MB，增加約 6.73 MB。首次連網開啟後，到「設定 → 音量及效能」確認「離線包已備妥」。片頭與賽前影片繼續按需載入，離線時可略過。
- **飛鵝山下山**　T24 對 T24 S、新手、雨天、開啟輔助。只用自動油門而不打方向，模擬 30、50、60、90、120 Hz 均為 238.012 秒，落後 10.542 秒。按路線轉向及煞車的模擬車手以 214.615 秒完成，雙方零碰撞。
- **全線對照**　以相同的每秒 120 步單獨比較護欄及對手調整。13 條路線（包括短段）各跑雙向及乾濕地，直駛不轉向在新手組由 52 場勝 1 場降至 0 場。正常跟線及全油門配合轉向兩組各 52 場，完成時間均與調整前相同。四級難度共 104 場雨戰中，對手遇上直駛車的碰撞由 84 次減至 52 次，遇上全油門轉向車維持 99 次，後者仍有改善空間。
- **測試範圍**　瀏覽器驗證包括 R63.0 升級、離線由序章進入第一章起跑、三季回溯及撤銷、分段暫停再開和本機雙瀏覽器私人連線。畫面更新率對照屬模擬測試，Fold 7 的 Samsung Internet 長跑與兩部手機跨網對戰仍待實測。

## R63.0　雨夜試車

[效能試跑](https://dickylaw.github.io/night-pass/?v=63.0&hub=performance)　·　[大帽山雨夜衝刺](https://dickylaw.github.io/night-pass/?v=63.0&drive=upper&dash=1&time=night&wet=1)　·　[石澳日間衝刺](https://dickylaw.github.io/night-pass/?v=63.0&drive=shek&dash=1&time=day)　·　[私人好友競速](https://dickylaw.github.io/night-pass/?v=63.0&hub=online)

### 在自己的手機試跑

在主頁或賽前按齒輪，選「音量及效能」→「效能試跑」。選擇畫質後，T24 會沿大帽山自動行駛，無須按油門。

- **60 秒三段比較**　日間追車、雨夜車廂、雨夜車廂開鏡各 20 秒。每段回到相同起點，後兩段採用同一條行車線，方便直接比較開鏡的影響。
- **5 分鐘雨夜長跑**　車廂開鏡從山上出發，每分鐘分開列出平均 FPS、P95 幀時間和逾 50 毫秒的畫格數。P95 是涵蓋 95% 畫格的幀時間上限。沿途景物不同，單靠五段數字不能判斷是否因發熱而降速。
- **量度方法**　試跑鎖定繪圖解像度，物理以每秒 120 步推進。幀時間取自瀏覽器的動畫回呼間隔，包含長幀，略過載入、預熱和暫停。切換程式後可繼續。改變畫面尺寸或繪圖中斷需重跑。正式賽事仍沿用玩家的解像度設定。
- **私隱及進度**　結果只保留在本頁，重新載入後清除。「複製結果」只複製版本、繪圖方式、畫質、解像度、路段數字和建議。試跑不記車手成績、不派獎、不改進度或畫質設定。

### 修正及驗證

- **後視鏡**　WebGL 車廂保留主鏡與側鏡使用的像素、邊緣餘量及更新頻率。五條賽道共六組對照，鏡面複製像素合計由 244,694 減至 206,578，減少約 15.6%。這是鏡面複製工作量的變化，整場幀率仍視乎裝置。
- **離線**　首次連網開啟後，可在「音量及效能」確認「離線包已備妥」。補齊序章、主線及行車所需圖片。核心檔案未壓縮合計約 22.1 MB，較上版多約 11.3 MB。片頭與簡化版賽前影片仍按需載入，離線缺片時略過或改用遊戲畫面。
- **好友**　暫停退出連線時，兩端會關閉實際通道，仍可單人續跑。從瀏覽器歷史返回時清除已失效的房間。私人邀請及好友走線連結沿用目前遊戲版本。沒有新增公開配對或排行榜。
- **測試範圍**　Chromium 已驗證 WebGL 三段試跑、簡化畫面五分鐘長跑、R62.0 升級接回存檔、首次斷網由序章至第一章起跑，以及兩個瀏覽器透過本機 WebRTC 配對與重連。Fold 7 真機的幀率、發熱和兩部手機跨網直連仍待實測。

## R62.0　決勝一格

[石澳 600 米衝刺](https://dickylaw.github.io/night-pass/?v=62.0&drive=shek&dash=1&time=day)　·　[大帽山雨夜衝刺](https://dickylaw.github.io/night-pass/?v=62.0&drive=upper&dash=1&time=night&wet=1)　·　[龍脊入口](https://dickylaw.github.io/night-pass/?v=62.0&drive=shek&ride=5&tour=1&view=bonnet&at=3945&time=day)　·　[土地灣雨夜](https://dickylaw.github.io/night-pass/?v=62.0&drive=shek&ride=1&tour=1&view=bonnet&at=74&reverse=1&time=night&wet=1)　·　[序章的約定](https://dickylaw.github.io/night-pass/?v=62.0&prologue=1)

- **終段重播**　跑完衝刺，在成績頁按「終段重播」。拖動時間軸或按左右鍵逐格查看車速、檔位、油門、煞車和餘下距離。若出現金色菱形，按旁邊的事件名稱可跳至超前、被超前、碰撞、並排或重煞的一刻。只標出這段錄影中實際發生的一件事。
- **取景**　按「導播」輪換追車、迎面及俯瞰。按「漸慢」切換原速、半速或四分之一速度。相機鍵暫停並下載一張無介面的 JPG。按四角圖示隱藏介面，再輕觸畫面即可還原。鍵盤可用空格播放或暫停，C 換鏡，H 隱藏介面，Home 和 End 直達頭尾。
- **賽果**　自動衝線片段保持 4 秒。手動重播最多保留衝線前 4.8 秒，預設漸慢播放 6.2 秒後定格，可重播至按「看成績」離開。錄影只留在本場記憶內，重看不會再次派獎、記錄成績或推進劇情。分段練習、人物支線及專用挑戰保留各自的結算方式。
- **土地灣**　沿用遊戲中的巴士站和龍脊路牌，增添 13 級石階、木扶手、候車座椅、班次牌和晚間照明。日間有五名新增行人，夜間保留兩名。簡化畫面也有兩側行人路和巴士站標記。站牌及人物為遊戲場景設計。
- **車身與山路**　WebGL 夜間兩車互換位置時，後車頭燈會跟着行車方向掃過前車，受距離、彎位和坡頂遮擋影響。手動重播按四條輪胎各自的滑移及煞車碟溫度補間。地形按主鏡頭及後視鏡分區繪製，原有地形面數和法線不變。
- **人物**　三季共 35 處表情跟隨對白關鍵字切換。補回第一季 01 至 06 章六個聽者特寫。序章兩個約定會影響第一章的表情，第六章播放錄音帶時可看到阿翔與德叔的反應。另一分頁儲存無關進度時，正在看的支線會留在原頁。
- **驗證**　R61.4 舊存檔、斷網重開、跨分頁及手機尺寸已用 Chromium 測試。地形裁切獨立比較五個 WebGL 視角，畫面一致，提交三角形減少約 21% 至 29%，繪圖呼叫增加 5 至 11 次。實際幀率及發熱仍須在 Fold 7 量度。比賽操控、電腦對手設定、三季解鎖和私人好友邀請維持原有規則。

## R61.4　散場之後

[散場之後](https://dickylaw.github.io/night-pass/?v=61.4&hub=after)　·　[人物支線](https://dickylaw.github.io/night-pass/?v=61.4&hub=side)　·　[川龍茶樓](https://dickylaw.github.io/night-pass/?v=61.4&drive=mo&tour=1&ride=6&at=4482&reverse=1&time=day&view=bonnet)

- **赴約**　從「人物羈絆 → 人物支線 → 散場之後」進入。第一季 03 完賽後可先找嘉雯。跑完該角色任一場 600 米支線就能赴約，未達標也有後續。已有同行手記可直接進入。阿婷原有的《星期日，九點》仍在手記內。
- **兩種回答**　嘉雯、阿婷、卓仔、小喬、家琪和培叔各有一段故事。開場按所選手記的目標和最佳賽果分成四種。看完收下信物，下一次跑同一角色的支線，起步對講機會回應最近一次完成的選擇。換個回答後可以翻看兩頁留言。
- **進度**　每人首次收下信物增加 2 點羈絆，上限 100。兩張手記各自保留閱讀位置，與比賽斷點分開保存。舊檔沿用原有手記、相片及進度。補回支線離線快取缺少的四幅場景圖。好友連線維持私人邀請。
- **川龍**　簡化畫面參考[旅發局彩龍茶樓照片](https://www.discoverhongkong.com/content/dam/dhk/data/poi/media/c/choi-lung-restaurant/choi-lung-teahouse-1200x630.jpg)重畫招牌、燈籠、窗框及階磚。日間可見蒸籠，晚間落閘。保留原有彎道和巴士站。

## R61.3　彎道光影

[山頂廣場的士站](https://dickylaw.github.io/night-pass/?v=61.3&drive=victoria&ride=1&tour=1&view=bonnet&time=day&at=24)　·　[飛鵝山道住宅](https://dickylaw.github.io/night-pass/?v=61.3&drive=fei&ride=5&tour=1&at=3274&reverse=0&view=bonnet&time=day)　·　[飛鵝山雨夜回程](https://dickylaw.github.io/night-pass/?v=61.3&drive=fei&ride=2&tour=1&at=476&reverse=1&view=bonnet&time=night&wet=1)　·　[影灣園拱廊](https://dickylaw.github.io/night-pass/?v=61.3&drive=repulse&ride=4&tour=1&view=bonnet&at=3480&time=day)　·　[淺水灣雨夜回程](https://dickylaw.github.io/night-pass/?v=61.3&drive=repulse&ride=2&tour=1&reverse=1&at=2116&wet=1&time=night)

- **第一身**　對講機頭像移到方向鍵上方，保留中央轉數錶視線。超車區距離與分段時間分行顯示。檔位旁三盞燈按車款、波箱齒比和當前檔位逐步亮起，提示即將自動升檔。收油、煞車或升至五檔時熄滅。轉數條按各車引擎上限顯示。
- **車身**　修正 15 款車沒有跟隨天空反射及後車頭燈變化的問題，原廠和改裝車均適用。保留煞車燈、車身包膜和雨天效果。
- **街景**　山頂廣場的士站清走穿入站台的山坡和樹叢，補上兩部紅銀的士。飛鵝山道補回簡化畫面缺少的七組住宅，立體場景加上門廊、格柵和露台植栽。淺水灣道補回簡化畫面的影灣園，立體場景細化拱廊、綠白簷篷、花槽和夜間櫥窗。
- **取景**　參考[山頂廣場停車場照片](https://commons.wikimedia.org/wiki/File:HK_Peak_Galleria_%E5%B1%B1%E9%A0%82%E5%BB%A3%E5%A0%B4_Car_park_floor_TOYOTA_V6.JPG)、[飛鵝山道住宅](https://www.house730.com/en-us/new-property-73/3-Fei-Ngo-Shan-Road/)和[影灣園商場](https://www.therepulsebay.com/en/the-arcade)。建築按賽道視距重構，位置及數量經遊戲化調整。沿用原有路線、操控、對手設定、故事進度及私人邀請。

## R61.2　山城入鏡

[大帽山草坡](https://dickylaw.github.io/night-pass/?v=61.2&drive=mo&tour=1&ride=1&at=265&reverse=0&view=bonnet)　·　[川龍茶樓](https://dickylaw.github.io/night-pass/?v=61.2&drive=mo&tour=1&ride=6&at=4482&reverse=1&view=bonnet)　·　[荃灣山腳](https://dickylaw.github.io/night-pass/?v=61.2&drive=mo&tour=1&ride=10&at=7877&reverse=0&view=bonnet)　·　[川龍雨夜](https://dickylaw.github.io/night-pass/?v=61.2&drive=mo&tour=1&ride=6&at=3675&reverse=0&time=night&wet=1)

- **大帽山上段**　草坡交錯分布芒草、矮叢與裸岩。簡化畫面的遠山沿地形取樣，減少一層層的色帶。上下山共用相同地貌。
- **川龍**　茶樓正門保留九盞燈籠，轉角改用另一幅側牆。日間能看見摺閘後的竹蒸籠，夜間收舖。
- **芙蓉山路口**　簡化畫面的隔音屏後移，露出紅磚行人路、低欄杆和屋苑基座。85 號小巴補上車廂、窗框及門縫，WebGL 車輪改為圓形輪胎和輪轂。
- **取景**　參考[漁護署大帽山郊野公園](https://www.afcd.gov.hk/tc_chi/country/cou_vis/cou_vis_cou/cou_vis_cou_tms/cou_vis_cou_tms.html)、[旅發局彩龍茶樓照片](https://www.discoverhongkong.com/content/dam/dhk/data/poi/media/c/choi-lung-restaurant/choi-lung-teahouse-1200x630.jpg)、[康文署芙蓉山路照片](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a2/17.1.jpg)及[運輸署 85 號小巴路線](https://h2-app-rr.hkemobility.gov.hk/ris_page/get_gmb_detail.php?lang=TC&route_id=2008589)。路旁建築及植被經遊戲化取捨，未作逐棟測繪。原有賽道、操控、三季進度和私人邀請設定不變。

## R61.1　並肩攻防

[宿敵約戰](https://dickylaw.github.io/night-pass/?v=61.1&hub=rivals)　·　[大帽山上段・日間下山](https://dickylaw.github.io/night-pass/?v=61.1&hub=duel&route=5&level=3&time=day)　·　[雨夜上山](https://dickylaw.github.io/night-pass/?v=61.1&hub=duel&route=5&level=3&reverse=1&time=night&wet=1)

- 兩車並排時，對手會按車身角度、橫移速度和前方路闊調整走線。走內線遇上急彎，會預先收油或煞車。外線收窄時，確認側面有空位才回軚。
- 超車後對手追返上嚟，左右方位提示會優先顯示。十位宿敵都有新的並排和反超對白。每場最多一次並排對話，急煞、碰撞或接近終點時暫停觸發。
- 保留車輛性能、碰撞判定、三季進度、相片、羈絆、第七章帶風及私人邀請設定。

## R61.0　收放有度

[大帽山上段・日間下山](https://dickylaw.github.io/night-pass/?v=61.0&hub=duel&route=5&level=3&time=day)　·　[雨夜上山](https://dickylaw.github.io/night-pass/?v=61.0&hub=duel&route=5&level=3&reverse=1&time=night&wet=1)

- 入彎前先減速，開始扭軚時逐步鬆煞車，讓前輪留住抓地力。前驅車太早踩盡油門會較易推頭，四驅和後驅車的反應也有分別。
- 護欄按撞入的速度和角度消耗車速。輕擦時反彈較小，重撞後回軚有助恢復速度。保持接觸只計一次撞擊，油門和煞車全程可用。
- 進階或以上的對手會預留空間避開衝向護欄的車。若前車撞欄後有機會橫移回跑線，對手會提早煞車。
- 抓地錶會短暫顯示「推頭」「煞滑」「空轉」「擦欄」或「撞欄」。可在設定關閉抓地錶。
- 保留第七章帶風、雙車默契賽、私人邀請及原有存檔。

## R60.9　穩住彎線

[大帽山上段・日間下山](https://dickylaw.github.io/night-pass/?v=60.9&hub=duel&route=5&level=3&time=day)　·　[雨夜上山](https://dickylaw.github.io/night-pass/?v=60.9&hub=duel&route=5&level=3&reverse=1&time=night&wet=1)

- 持續轉向時，輪胎會按同一彎道前後最多十米的彎勢逐步承受橫向負荷。直路和反向彎分開計算，過快入彎仍會推頭。
- 接近抓地極限時，路邊輔助逐步減弱。高速長按轉向時限制橫移速度的突變，回軚、反打和拉手掣時逐步解除限制。
- 保留原有路線、對手設定、碰撞判定和存檔。第七章帶風、計時、個人支線和私人邀請沿用原有規則。

## R60.8　出彎再鬥

[大帽山上段・進階](https://dickylaw.github.io/night-pass/?v=60.8&hub=duel&route=5&level=2)　·　[高手](https://dickylaw.github.io/night-pass/?v=60.8&hub=duel&route=5&level=3)　·　[王牌](https://dickylaw.github.io/night-pass/?v=60.8&hub=duel&route=5&level=4)　·　[雨夜上山](https://dickylaw.github.io/night-pass/?v=60.8&hub=duel&route=0&level=3&reverse=1&time=night&wet=1)

- 山路對決、車手挑戰及三季單人對戰調整起步反應、入彎煞車和出彎時機。進階以上的對手會預視前方彎勢，在外線跟車時會預留護欄空間。四級難度仍可在山路對決選擇。
- 對手在起步前按模式、級別和天氣訂好目標。沒有按玩家的油門、改裝或領先距離偷偷加速，輸贏依然以實際過線時間計算。
- 保留玩家馬力及油門、煞車、碰撞和損耗設定。第 7 章雙車帶風、教學、個人支線、雙回合攻防和宿敵三局兩勝沿用既有設定。沒有更改存檔鍵、相簿、羈絆或私人邀請。

## R60.7　星期日，九點

[人物衣櫥](https://dickylaw.github.io/night-pass/?v=60.7&hub=wardrobe)　·　[人物支線](https://dickylaw.github.io/night-pass/?v=60.7&hub=side)　·　[故事模式](https://dickylaw.github.io/night-pass/?v=60.7&hub=story)

- **人物羈絆 → 人物衣櫥**　14 位角色各有便服，阿婷和阿翔另有約會造型。揀已相識的人，按人物切換表情，「看全圖」收起介紹。「設為羈絆人物照」會記住這個瀏覽器的選擇。原有存檔、相簿及羈絆分數保持不變。
- **支線後篇**　第一季 07 完賽後，在人物支線玩阿婷的《星期日得唔得閒》。完成任何一個選擇的賽事，即可從該張同行手記按「星期日，九點」赴約，也可在兩人的衣櫥重看。兩條路線分開開放，對白沿用該次選擇的最佳賽果及序章約定。已有手記的玩家毋須重跑。同一分頁會暫記後篇讀到的句子。
- **場景換裝**　車房、雨天、賽前及對講機沿用合適的裝備。部分主線、人物支線及羈絆片段配合上堂、拍照、收工和飲茶的場合換裝。衣櫥的選擇只改人物照，保留劇情中的動作與道具。
- 新增 40 張透明立繪及一張荃灣茶餐廳背景，使用 ImageGen 參照遊戲原創角色製作。新圖納入網頁離線快取。只更新網頁版，好友連線維持私人邀請，沒有公開配對或排行榜。

### 開發計劃與發佈記錄

R68.1 已精修七組地標和九款商舖，加入同機位版本對照。下列版本為建議次序，封閉測試與發行評估安排在整體驗證階段。

| 計劃 | 工作 | 目前進度 |
| --- | --- | --- |
| R56 | 新手、離線缺圖、介面及羈絆 | 已推出。三季缺圖復原及第 07 章帶風繼續列入回歸。 |
| R57 | 雙車默契賽、與自己組隊 | 已推出「川龍拍檔」。 |
| R58 | 動態天氣、輪胎及路面變化 | 網頁 R60.1 已在山路對決和計時挑戰推出。 |
| R59 | 宿敵 AI、人物記憶及主動約戰 | 網頁 R60.2 已推出十位車手的跨場記憶與三局兩勝約戰。 |
| R60 | 德記車房、車輛歷史及生涯整合 | 網頁 R60.3 已推出自由與車隊分帳、賽後工單及紀念配色。 |
| R61 | 羈絆深化及角色個人支線 | 網頁 R60.4 已推出六人支線、賽果分支和同行手記。 |
| R62 | 香港街景、車輛、人物及電影演出精修 | R62.0 已推出互動終段重播、龍脊入口、雙向車燈、對白反應和地形裁切。 |
| R63 | 實機效能及完整回歸 | R63.0 已推出試跑、後視鏡優化、離線及連線修正。待 Fold 7 及雙手機實測。 |
| R64 | 比賽公平性、故事回溯及離線圖片 | 已推出「一線之差」。 |
| R65 | 初次遊玩與手機介面 | 已推出「出車之前」，包括獨立練習、首頁分組、首戰簡報及賽後分段練習。 |
| R66 | 車隊生涯 | 已加入每站挑戰、賽季徽章、車隊合約導引與改裝報價。 |
| R67 | 人物羈絆 | 13 位車手會記住回覆，在賽中開咪，按下一場賽果寫回信。 |
| R68 | 香港街景 | 七組地標、九款沿路商舖、56 個試乘位置及同機位精修對照。 |
| R69 | 車輛與聲音 | 計劃區分車款手感與聲效。 |
| R70 | 整體驗證、封閉測試及商業發行評估 | 待真機長跑、跨網對戰及完整回歸。 |

## R60.6　賽道對講機

[川龍對阿婷](https://dickylaw.github.io/night-pass/?v=60.6&hub=radio)　·　[故事模式](https://dickylaw.github.io/night-pass/?v=60.6&hub=story)　·　[宿敵約戰](https://dickylaw.github.io/night-pass/?v=60.6&hub=rivals)

- 川龍選「追擊」或「守位」開始 400 米練習。超車、被過、甩開距離和再次追近時，對手會用廣東話回應。並排、碰撞和倒數期間不會反覆報超車。大幅拉開距離並維持一段時間，會有特別表情。頭像與車房相簿分開，不會提早展示未解鎖的收藏。
- 三季故事跟實際出場人物和劇情走。01 回程沿用逐段通訊和原有斷點。07 與阿婷同隊時，她會同你交棒、報彎、帶風。兩車相距幾多米，跟德記對東峰的總時間分開計算。
- 賽中暫停按「對講機紀錄」可重看最近 16 句或暫時關閉行車對白。重新整理網頁後恢復顯示。01 回程的故事對白仍會播放，紀錄按路段排列。私人好友連線不會代其他玩家發言。
- 12 張賽道特寫以遊戲原創人物立繪為參考，由 ImageGen 製作。阿婷有四個表情，晴姐、小喬、家琪及嘉雯各兩個。其他反應沿用角色立繪。沒有更改物理、賽果、羈絆點數或相片解鎖條件。

## R60.5　山路光影　｜　開發計劃 R62

[荃灣山腳](https://dickylaw.github.io/night-pass/?v=60.5&drive=mo&ride=10&tour=1&view=bonnet&at=7842&time=day)　·　[川龍站](https://dickylaw.github.io/night-pass/?v=60.5&drive=mo&ride=6&tour=1&view=bonnet&at=3646&time=day)　·　[車房輪圈](https://dickylaw.github.io/night-pass/?v=60.5&car=T24&view=3)　·　[序章](https://dickylaw.github.io/night-pass/?v=60.5&prologue=1)

- **荃灣**　駛近芙蓉山路時，留意綠瓦紅柱的門亭、石階和燈籠。WebGL 與簡化畫面共用同一組屋簷曲線。參考康文署[芙蓉山路口照片](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a2/17.1.jpg)，把門亭移近遊戲內的路口，支路只供觀賞。
- **簡化畫面**　參考康文署[川龍站照片](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a11/01.1.jpg)，在兩側站亭前加上巴士站路面字樣。候車的行山客有不同裝束，下雨時站外有人撐傘。大帽山修正每兩米重複的草紋，飛鵝山修正斜坡切走樹冠的三角缺口。
- **車房**　輪圈特寫按配置顯示 ROAD、TRACK 或 RAIN 胎壁、胎紋、氣嘴、煞車碟和卡鉗。賽事車模、抓地和賽道走線維持原有設定。
- **故事**　三季部分對話加入正反打，按一下顯示整句也能等到角色反應。00 的笑位、04 雨夜兩個回答和 07 出發前的約定都有各自的表情。沿用原有斷點、季別解鎖、羈絆和相片。

## R60.4　人物支線　｜　開發計劃 R61

[人物支線](https://dickylaw.github.io/night-pass/?v=60.4&hub=side)　·　[人物羈絆](https://dickylaw.github.io/night-pass/?v=60.4&hub=bonds)　·　[三季故事](https://dickylaw.github.io/night-pass/?v=60.4&hub=story)

首頁按「人物羈絆」，再按「人物支線」。完成第一季 03 可赴嘉雯的約，07 後阿婷會問起星期日。車會盃首戰後可找卓仔。小喬在《開門嗰個》或《失焦》完賽後出現，家琪和培叔分別要跑完第三季《水壩嗰邊》和《唔好郁》。舊進度與過往路線記錄同樣有效。尚未過關時，卡片列出取得條件。

- 每人兩個選擇。用自由車房的座駕，在五段 600 米封路練習中追越、領跑、跟車、零碰撞或拍合照。跟車要落後 3 至 32 米累積 5 秒。合照在首車過線時記下距離，兩車相差最多 20 米。全部都要自己完賽。
- 兩個選擇各有達標和未達標的結尾。每項初次完賽留下「同行手記」及 3 點羈絆，達標共 6 點，最多每人加 12 點，羈絆上限仍為 100。重跑只保留較好的成績。原來的 47 張相片和羈絆片段繼續保留。
- 支線在台詞、起跑前與賽後各有斷點。途中離場可由起跑前重新出發。返回支線頁按「續看」「待出發」或「賽後」繼續。支線隨原有存檔一起匯出、匯入和回復，獨立於主線章節、車房工單、宿敵比分及車隊收支。
- 第 07 章重跑後，阿婷和阿健的片段會分辨最新一次的雙人賽勝負與平手，同時保留曾經取得的點數和相片。家琪的羈絆介紹、片段和相簿統一為替阿翔保管工具箱，與大潭主線一致。

## R60.3　德記車歷　｜　開發計劃 R60

[查看車歷](https://dickylaw.github.io/night-pass/?v=60.3&hub=garage)　·　[車隊車歷](https://dickylaw.github.io/night-pass/?v=60.3&hub=garage&team=1)　·　[車隊生涯](https://dickylaw.github.io/night-pass/?v=60.3&hub=career)

從首頁或改裝頁按「車歷」，在「車隊生涯」也有入口。開啟車歷後用左右箭嘴轉車。左邊展示車款原圖、方案和車牌，試配色會進入可旋轉的實車預覽。自由車房與車隊分開記錄，同款車可以有不同經歷。

- **三張工單**。第一次完賽解鎖「爐火紅」。兩次零碰撞完賽解鎖「川龍青」。再以同一部車累計跑過三條山路，並至少一次在雨天或驟雨零碰撞完賽，可解鎖「山霧金」。大帽山上段和全段算同一條山路。每款配色包括車漆、拉花和輪圈，保留原有性能設定。按「試配色」可預覽，確認儲存或安裝才套用。車隊沿用原有安裝收費與工場折扣。
- **車歷紀錄**。列出最近十二筆簽約配車、購車、改裝和賽事。點開一筆可查實際零件或路線、路況、時間和碰撞次數。車隊的支出按實際改動的車與 A／B 方案分攤。里程碑另保留首次完賽、首場勝仗和累計收支。德叔會按這架車的經歷留言。
- **出賽歸屬**。計入自己的山路對決、計時、車手挑戰、故事自選車，以及車隊正賽、邀請盃、宿敵戰和山海巡迴。單人計時只計完賽。故事借車、教學、試車、短賽、分段、私人好友和未完成賽事均不計入。重播不會重複結算。
- **存檔**。沿用四個存檔欄位，車歷隨自由車房及車隊生涯一起匯出、匯入和撤銷。舊存檔保留原有成績和獎勵。無法確認用車的舊賽果不會倒填，車歷從本版開始累計。

## R60.2　宿敵約戰　｜　開發計劃 R59

[直接看約戰](https://dickylaw.github.io/night-pass/?v=60.2&hub=rivals)　·　[到山路對決揀對手](https://dickylaw.github.io/night-pass/?v=60.2&hub=tactics)　·　[練習虛招](https://dickylaw.github.io/night-pass/?v=60.2&hub=feint)

第一次開「宿敵約戰」，卓仔會約你在川龍跑一場。用車房目前的座駕和改裝，第一局由你追，第二局換你領放。每局 600 米，先過線得一分。若打成一比一，兩車並排起步，雨勢會逐漸加大。先取兩分勝出，另一位車手會接力來訊。

- **十位車手各有記憶**。遇上同一對手，他會留意你曾經成功超車的一邊，或試用你跟車帶風的做法。記得你上次的虛招，也會因應路況選擇等一等才守線。先試一次假動作，下次在相同路段和天氣改從另一邊進攻。這些判斷只影響走線和出手時機。
- **接續約戰**。完成有指定車手的山路對決或車手挑戰，可在賽果接他的約戰。首頁「宿敵約戰」可選另一位車手，標有「續」的會保留局分。中途退出或重試不計分，完成一局才記錄。短賽獨立計分，不改故事章節、羈絆、生涯獎勵和全程最佳。
- **只存本機**。車手交手紀錄與未完系列的比分獨立存於同一瀏覽器，不隨故事存檔匯出或匯入。若瀏覽器不允許寫入，戰績只暫存於本頁。約戰對象全是遊戲角色，好友競速維持私人邀請。

## R60.1　山路驟雨　｜　開發計劃 R58

[大帽山全段對決](https://dickylaw.github.io/night-pass/?v=60.1&hub=shower)　·　[上段 1.98 km 計時](https://dickylaw.github.io/night-pass/?v=60.1&hub=shower&route=5&mode=clock)　·　[夜間上山對決](https://dickylaw.github.io/night-pass/?v=60.1&hub=shower&reverse=1&time=night)

在「山路對決」或「計時挑戰」的天氣欄選 **驟雨**。建議先用半熱熔胎跑大帽山上段，記住第一個重煞彎的位置。再換雨胎重跑，看看雨停後還能把煞車點推遲多少。三款胎都可借用，重試沿用原配搭，回到車房仍是自己的設定。

- **看天，也看路**。起步 4 秒後開始落雨，約 14 秒達到最大雨勢，路面到第 22 秒才完全濕透。上段約第 37 秒雨停，全段約第 153 秒雨停。雨刷停下來後仍可能有積水。留意左上方的路濕百分比和橙色積水提示。
- **選胎**。街胎兼顧乾濕，半熱熔胎在乾路抓地較強，雨胎在濕地有制動優勢。高速駛過積水會進一步減低抓地。擬真模式同時模擬四輪胎溫和磨耗。對手按自己的位置、速度、輪胎和前方積水調節入彎速度。
- **同場比較**。12 條山路和大帽山上段均支援兩個方向及夜間、清晨、日間。為方便比較不同輪胎，同一路線每次都用相同的比賽時間表，暫停時雨勢也會停在當刻。水窪位置由遊戲模擬，兩個方向共用同一地點。濕地里程按路濕達五成計算，當中經過的積水距離另列於賽果。
- **紀錄**。驟雨的個人最佳、分段及對手讀線紀錄分開保存。乾地和固定雨天原有的衝刺、試乘、分段練習、獎牌和雙回合仍可從原來的天氣選項進入。故事、生涯、雙車默契賽和私人邀請沿用各自的天氣和規則。

## R60.0　再戰川龍

[川龍對卓仔](https://dickylaw.github.io/night-pass/?v=60.0&hub=feint)　·　[故事模式](https://dickylaw.github.io/night-pass/?v=60.0&hub=story)

**試試連跑兩局**　點「試招」，倒數時按住油門。起步輕按右，等卓仔守右，從左邊過車。入急左彎前記得減速。成功後點「再戰卓仔」，再向右探位。若他提早守左，便沿右線過車，順着右彎補一下方向。阿婷則會等多一拍才守，別急着轉線。你也可以試試從另一邊探位。

- **十位車手的反應**　對手會在闊直路觀察你從哪邊靠近。上次成功的招式可能被識破。對手若猜錯，你沿原線乾淨超越亦可得分。仍須在 45 秒內零碰撞勝出。賽果「先到未得分」代表你先過終點，但未完成指定動作。
- **慢鏡拆招**　在「虛招超車」賽果點左下角，以半速回看起步八秒的雙車位置示意。滑動時間軸，或點探位、守線、過車等關鍵時刻看車手反應。車距較遠時畫面會壓縮前後距離。
- **重賽記憶**　每位車手只在本次開啟網頁期間，記住最多兩次在不同位置或不同方向成功的超車。指定車手的山路對決按賽道、方向和乾濕地分開，與川龍試招的記憶獨立。重開網頁即清除這份短期記憶。既有的讀線記錄、故事進度、羈絆與相片均保留。私人邀請及第 07 章隊友賽沿用原有規則。
- **劇情載入**　三季遇上演員或背景缺圖，可原鏡重試、返回章節或選擇以文字繼續本段。影像可用時會恢復。新玩家仍要先完成 00。
- **荃灣山腳**　簡化畫面補回芙蓉山路支路的綠瓦牆、紅檐、石欄及草帶，修正坡面遮擋 85 號小巴車輪，加入車頭細節及車底陰影。[康文署路景參考](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a2/17.1.jpg)

## R59.0　虛招超車

[川龍對卓仔](https://dickylaw.github.io/night-pass/?v=59.0&hub=feint)　·　[讀懂對手](https://dickylaw.github.io/night-pass/?v=59.0&hub=tactics)　·　[故事模式](https://dickylaw.github.io/night-pass/?v=59.0&hub=story)

**川龍 400 米**　從「車手挑戰」或「山路對決」進入「讀懂對手」，可向十位車手挑戰「虛招超車」。你在對手後方 31 米以較高車速起步。倒數時按定油門，起步後輕按右，見到「卓仔守右」就按左約半秒，待車身拉開再回線。亦可調轉方向。記得在急左彎前減速。

- **完成條件**　先讓對手看到你從一邊追上，引他守線，再轉到另一邊並排、完整超越。要在 45 秒內零碰撞勝出。跟着路彎自然偏移、直接過車或只擺方向都不算。賽後可比對頭八秒兩車走線和全段車距。三種試招分開記錄，只保留在當前頁面。
- **對手反應**　直路有足夠空間才會提早守線，快慢視乎車手。原本落後 14 米的追擊亦會看起步時的橫移，兩車並排時保留行車空間。貼車後才切入對手已選的線，仍然可能碰撞。
- **故事**　第一季的單挑和第二、三季賽事沿用車手戰術。阿婷等人會按實際超車、互換位置、尾流、碰撞或接近的衝線時間作出反應。第 07 章仍是隊友賽，按誰帶風回應，沿用車隊成績、飯局選擇和約定。每場只在原本的賽果內保留一個事件代號，沒有逐幀存檔。第二、三季重試沿用保留的較佳賽果。舊檔沒有代號時沿用原有對白，鏡頭編號不變。
- **試乘**　「沿途景點」移近返回鍵，橫屏時避開後鏡。好友仍只限私人邀請。
- **離線更新**　安裝時核對首頁與遊戲版本。若首頁仍指向上一版，會保留原有離線版本，下次連線再試。

## R58.0　讀懂對手

[十人川龍試招](https://dickylaw.github.io/night-pass/?v=58.0&hub=tactics)　·　[川龍拍檔](https://dickylaw.github.io/night-pass/?v=58.0&hub=tandem)　·　[第一季 07 選章](https://dickylaw.github.io/night-pass/?v=58.0&chapter=07)

從「車手挑戰」或「山路對決」上方進入「讀懂對手」。選擇車手後，可先在川龍試招，也可以把他帶到山路對決，另選對手的車款、賽道、天氣與難度。按頂部車手名字再選「還原預設對手」，即可回到原有按車款決定風格的玩法。

- **試招**　川龍下山的闊路至急左彎共 400 米。固定日間乾地、高手難度，玩家駕駛 T24，對手駕駛 T24 S。守位由領先 18 米開始，追擊由落後 14 米開始。行進間起步，45 秒內零碰撞勝出。賽後可即時互換攻守。
- **戰術**　晴姐有空間才佯攻變線，卓仔提早守彎，培叔等接近再出手，阿熙直接搶位，阿婷伺機在出彎反擊。森哥和小喬改變尾段節奏，家琪會因應濕地選線。阿洛擅長連彎，阿謙會讀取之前一局的走線。車手挑戰與指定車手對決沿用這些性格。
- **攻防回顧**　車距圖以先行車的位置取樣，記錄到第一架車衝線。上半領先，下半落後。闊路和左彎前兩個標記顯示當時的米數，終點顯示秒差。按實際超車、轉攻、守位和碰撞情況提示。
- **進度**　川龍試招只在本次開啟遊戲時保留分角色、分攻守的成績及重賽記憶。不計入主賽、星章、車款解鎖或故事。正式山路對決的指定車手記憶與原有車款記憶分開。第 07 章阿婷仍用隊友邏輯，舊存檔及私人邀請不變。

## R57.0　川龍拍檔

[直接入場](https://dickylaw.github.io/night-pass/?v=57.0&hub=tandem)　·　[第 07 章選關](https://dickylaw.github.io/night-pass/?v=57.0&chapter=07)

首頁「川龍拍檔」是單人雙車賽。第一轉揸阿翔的緋紅 T24，第二轉換阿婷的曜黑 T24 S，追住自己第一轉留下的車影。每轉 1 公里，行進間起步。車影先行 1.2 秒，兩車獨立計時，車影不會碰撞、推車或額外加速。

- **一前一後**　阿婷要在入村、茶樓、闊路三道計時門各遲 0.2 至 2.2 秒通過。
- **交換領放**　頭兩道門照跟。第一轉過茶樓右彎後靠左，直路收油約三秒。第二轉靠右，在 582 至 800 米的闊路分線超車，兩車中心橫距至少 1.8 米。阿婷在第三道門要領先 0.1 至 2.2 秒。
- **評級**　兩轉用時相加，每次碰撞加 2 秒。金牌須 80 秒內、三門全中、零碰撞。銀牌 90 秒內至少兩門，銅牌 105 秒內至少一門。每轉限時 120 秒。
- **本機紀錄**　可重跑第二轉。第一轉跑完才替換上次車影，兩種戰術各按獎牌、再按時間記錄最佳成績。只寫入獨立的 `np.tandem57.` 資料。儲存空間不足仍可即場完成兩轉。沿用故事、人物羈絆、相片、私人邀請及第 07 章帶風設定。
- **街景**　參考康文署[川龍巴士站](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a11/01.1.jpg)和[芙蓉山路口](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a2/17.1.jpg)照片。川龍兩邊站牌移到上蓋外，保留路面標記。芙蓉山路兩面路牌分別指向支路，落山向左，上山向右。

## R56.0　跟住尾燈

[第一季 07・留盞燈](https://dickylaw.github.io/night-pass/?v=56.0&chapter=07)　·　[00・兩格空白](https://dickylaw.github.io/night-pass/?v=56.0&prologue=1)

- **茶寮坳起步**　第一季 07 解鎖「直路帶風」後，起步首 15 秒內，阿婷領先時會在玩家加速跟車時調節油門，嘗試保留約 12 米距離，最後 2.5 秒逐步回復原本節奏。前車只收油，兩車馬力、尾流物理及東峰合計目標維持原樣。玩家先過頭亦可領放。停車、煞車或碰撞時不會要求阿婷停低等候。
- **各自選擇**　羈絆 Ⅱ 解鎖直路帶風，Ⅲ 加入提早報彎。兩者分開控制，解鎖後預設開啟。同一次開啟遊戲內保留手動選擇。第 07 章連結只會打開進度容許的選章頁，不會跳過未完成的章節。
- **油門**　手動踏板上方 35% 為全油，按住時顯示實際輸入百分比，向下滑仍可收油和煞車。第一身和外部視角共用相同手勢。首頁和劇情小螢幕按鈕加大。
- **賽前練習**　00 第 7 鏡，德叔遞車匙時可選「同阿婷試車」，飛鵝山以行進間起步，累積 3 秒有效尾流。練習可以重來或隨時返回劇情，不寫入正式賽果，原有 23 鏡及約定保留。01 的駕駛練習仍在。
- **離線保護**　首次觀看仍需連線下載未快取的影像。序章缺圖會提示重新載入或返回章節，不再把未顯示的影像當成已看。保留原有本機進度、相片和羈絆，好友只限私人邀請。

## R55.1　離線首屏

修正安裝版首次完整載入後斷網冷啟動時，首頁遊戲標誌、阿翔及阿婷頭像仍嘗試連線而留白的問題。三項首屏素材合共約 252 KB，現在跟必要程式一同保留；沒有把全套約 38 MB 圖像強制預載，賽道和相簿仍按玩家實際使用逐項快取。

720×336 觸控橫屏以獨立瀏覽器資料重新測試：斷網冷啟動約 150 ms 完成，00 開始故事、本機進度和私人邀請邊界不變，首屏沒有缺圖或遊戲來源的載入錯誤。這是 Chromium／SwiftShader 模擬，不當作 Samsung Fold 7 實機結果。

## R55.0　隨身車庫

遊戲現在是可安裝網頁版：Android Chrome、Samsung Internet 及支援的桌面瀏覽器可由瀏覽器選單加到主畫面，以獨立橫屏視窗啟動；iPhone／iPad 可用 Safari 的「加至主畫面」。新增 192、512 像素及安全裁切圖示、iOS 圖示、香港繁中名稱與深色啟動畫面，不製作 APK。

首次完整載入後，必要程式、介面、字型及首頁背景會保留在裝置，短暫斷網仍可冷啟動並讀取原有本機進度。賽道、人物圖與片頭等較大素材會在實際使用後逐項保留，避免第一次進入就下載全遊戲。每版使用獨立快取；偵測新版本時不會在比賽途中強制重新載入，下次開啟即接新版本。

離線快取只接管同來源的靜態 GET 檔案，不攔截外站、STUN 或寫入請求。存檔、羈絆、相片及私人邀請仍只留在玩家瀏覽器；沒有加入公開配對、排行榜、伺服器或分析追蹤。

## R54.1　決勝聲場

賽事進入最後 500 米時新增一次性的四音升調提示和短促氣流聲，讓玩家不必移開視線看距離，也能聽出已進入決勝段。提示綁定當前賽事物件，同一場只會響一次；暫停、切換分頁或播放終段重播都不會重複觸發。關閉「最後 500 米音樂」後，提示與原有節拍加速會一併停用。

勝出或落敗旋律開始後，背景音樂會在 1.12 秒內降至 24%，再平滑回復；引擎、輪胎、雨聲和碰撞屬於獨立行車聲道，不會被一同壓低。這讓賽果旋律更清楚，同時保留車仍在運轉的臨場感。沒有增加音訊檔案、網絡流量或存檔欄位，所有聲音仍由 Web Audio 即時合成。

## R54.0　終段重播

賽後結果頁的「終段重播」現在是玩家主動選看的較完整版本：記錄上限由約 186 幀提高至 360 幀，最多回看衝線前 4.8 秒，播放時間由 4 秒延長至 6.2 秒。最後攻防、切線和兩車衝線不再只剩約兩秒；雙車接近時仍保留原有高角度鏡頭及兩副引擎的相對聲浪。

每場完賽自動播放的結算鏡頭維持原來 4 秒及最多 2.27 秒行車歷史，避免拖慢故事和重試節奏。延長版只在玩家按「終段重播」時啟用；它仍是即時記憶內的演出，不寫入存檔，也不會再次計分、派獎或改動章節及羈絆。

## R53.0　川龍限定收藏

[直接打開人物羈絆](https://dickylaw.github.io/night-pass/?v=53.0&hub=bonds)

阿婷羈絆達到 IV 階後新增真人風格限定相片《雨後頭啖茶》：雨後清晨的川龍茶樓、窗外濕地與山霧、紅色座駕及兩人約好的窗邊位置，形成獨立於石澳黃昏和車房對話的新構圖。角色沿用既有臉型、紅髮帶與衣著色系，圖鑑與人物頁會以「限定」標籤辨識。

圖鑑由 46 格擴充至 47 格；沒有取代原圖，也沒有新增存檔欄位。已有阿婷 IV 階的舊存檔會直接補上新收藏，其餘進度、羈絆點數、相片門檻、章節、賽果和私人好友資料全部不變。

## R52.1　阿婷羈絆分支

[直接打開人物羈絆](https://dickylaw.github.io/night-pass/?v=52.1&hub=bonds)

阿婷的「羈絆片段」不再只沿用序章約定。完成石澳雨戰後，她會記得玩家當時是解釋三年前的決定，還是坦白說出害怕；第一季雙人決賽勝出或一起完賽，也會改變阿翔在片段最後的回答。片段頂部以「選擇／賽果」回聲標籤說明分支來源，讓關係變化不只停留在加分數字。

分支由既有故事選項及賽果即時計算，沒有新增存檔欄位，也沒有改動羈絆點數、相片門檻、章節解鎖、比賽結果或私人好友資料；舊存檔會直接看到相符片段。

## R52.0　羈絆里程

[直接打開人物羈絆](https://dickylaw.github.io/night-pass/?v=52.0&hub=bonds)

「羈絆足跡」加入 I–IV 四階里程碑：1 點結識、30 點解鎖片段、60 點進入信任、90 點開放珍藏；阿翔使用對應的啟程、重返、並肩與旅程名稱。每筆紀錄現在標示「選擇／賽果／相遇／故事」，能直接理解廣東話對白選項、比賽結果與同行事件怎樣影響關係，並保留下一步解鎖提示。

沒有改寫羈絆點數、門檻、相片條件、故事選擇、賽果、存檔鍵或已取得內容；舊存檔會用原有資料即時重建同一進度。

## R51.2　煞車燈反應

AI 現在會讀取前車煞車狀態，在同線追車時提早建立安全距離；只影響前車明確煞車而且仍在碰撞路徑上的情況，不會把一般並排攻防改成無故收油。

以正式物理進行 48 組緊急煞停對照：舊版在乾／濕地、70–90 km/h 前車及 90–110 km/h 後車的組合中有 31 次接觸；修正後降至 12 次，剩餘個案全部是僅餘 12–16 m、同時有 20–40 km/h 速度差的物理不可避免距離。另跑 384 場六路線、雙方向、乾雨及四級節奏，全部完賽，原有 1 次由後方玩家追撞的接觸及 8 次玩家撞欄沒有增加，AI 撞欄仍為零。

沒有更改存檔鍵、故事進度、羈絆、相片、車庫、賽事成績或私人好友邀請資料。

## R51.1　夜鏡曝光

[荃灣山腳日間駕駛席](https://dickylaw.github.io/night-pass/?v=51.1&drive=mo&ride=1&tour=1&reverse=1)　·　[川龍雨夜駕駛席](https://dickylaw.github.io/night-pass/?v=51.1&drive=mo&ride=6&tour=1&reverse=1&wet=1&time=night)　·　[大帽山閘口雨夜駕駛席](https://dickylaw.github.io/night-pass/?v=51.1&drive=mo&ride=1&tour=1&wet=1&time=night)

- **後鏡暗部**　移動中的 720×336 駕駛席核對顯示，川龍雨夜中央後鏡的平均亮度只有前路約一半，樓宇、車燈和路邊輪廓容易沉黑。現在中央及右側鏡加入只作用於低亮度像素的自適應曝光；亮部接近原值，保留夜色、雨珠和鏡面暗角。
- **第一身核對**　同一位置、同一日夜及雨況重新截圖和量度，並檢查中央鏡、右側鏡、雨撥、儀表和前路。日間不作全畫面增亮，夜間前方路景、濕地反光和車燈亦沒有改動。
- **進度邊界**　改動只在 WebGL 鏡面合成器及靜態快取版本；AI、操控、碰撞、賽事時間、改裝數值、故事、00 解鎖、羈絆、相片、存檔和私人邀請均不變。

## R51　高速定舵

[大帽山上段日間駕駛席](https://dickylaw.github.io/night-pass/?v=51.0&drive=upper&race=1&time=day)　·　[大帽山雨夜駕駛席](https://dickylaw.github.io/night-pass/?v=51.0&drive=summit&race=1&time=night&wet=1)

- **手機高速轉向**　觸控左右鍵原本在 50、80、120 及 160 km/h 都以同一速度升到滿舵，120 km/h 只點約 80 ms，半秒後已橫移約 0.38 米。現在只減慢高速時的入舵速度：同一測試降至約 0.29 米；50 km/h 低速反應不變，長按仍可到完整舵角。
- **回正及其他車手**　放手後仍沿用原有較快回正速度，AI 保留原有反應和走線，沒有暗中降低難度。油門、煞車、手掣、碰撞、輪胎模型與改裝數值不變。
- **第一身與香港路景核對**　以 640×360、720×336 及 844×390 橫屏，檢查大帽山上段日間、大帽山雨夜及反向路段。右軚駕駛席、實體側鏡、雨撥、觸控區和建築路景均沒有裁切或 WebGL 錯誤；這是瀏覽器模擬結果，不當作實機幀率。
- **進度邊界**　未更改任何存檔鍵名、故事章節、羈絆、相片、賽果或好友邀請資料。R47–R50 功能及舊進度保持相容。

## R50　紅磚校門

[三育書院日間正向](https://dickylaw.github.io/night-pass/?v=50.0&drive=clear&ride=4&tour=1&view=bonnet&places=1&at=2740)　·　[三育書院雨夜反向](https://dickylaw.github.io/night-pass/?v=50.0&drive=clear&ride=2&tour=1&view=bonnet&places=1&reverse=1&at=1490&wet=1&time=night)

- **三育書院路段**　原本只有一小截通用紅牆，正向接近時幾乎看不到校園。現沿清水灣道補成行政樓、原入口及教學樓三段連續的低層紅磚校園，加入米色橫帶、門柱、鐵閘、窗格及雙語校名，兩個方向都能在行車速度下辨認。
- **實景依據**　古物古蹟辦事處資料顯示校園仍保存行政樓、教學大樓、學生宿舍、教員宿舍及五家教員宿舍五座早期建築；電影服務統籌科亦記錄其低層紅磚建築特徵。遊戲重構臨路輪廓，不複製第三方模型或貼圖，位置與尺度按行車視線調整。
- **手機與舊進度**　新增校舍沿用原有靜態批次和共用材質；省電畫面另補紅磚牆、米色橫帶、窗格和校名，不增加圖檔下載。賽道、碰撞、計時、存檔鍵名、序章及羈絆資料均未改動。

參考：[古物古蹟辦事處：香港三育書院](https://www.amo.gov.hk/tc/heritage-trails/greater-bay-area-education-trail/theme-c/hkac/index.html)　·　[電影服務統籌科：香港三育書院](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=1581)

## R49　灣岸白樓

[淺水灣日間正向](https://dickylaw.github.io/night-pass/?v=49.0&drive=repulse&ride=4&tour=1&view=bonnet&places=1&at=3480)　·　[淺水灣雨夜反向](https://dickylaw.github.io/night-pass/?v=49.0&drive=repulse&ride=2&tour=1&view=bonnet&places=1&reverse=1&at=2046&wet=1&time=night)

- 依照 [The Repulse Bay 官方歷史資料](https://www.therepulsebay.com/en/about/repulse-bay-hotel-history)所示淺水灣道 109 號地標的白色雙翼、中央通風開口、層疊露台及臨路裙樓輪廓，重建淺水灣海灘路段；為原創低面數近似模型，沒有複製第三方模型或貼圖。
- 正向、反向採用同一組實景地標；雨夜亦保留輪廓、窗光與濕地反射，沿路不再只剩通用住宅方塊。
- 新建築併入既有靜態路景批次，沒有增加貼圖下載或獨立動畫；保留 R47 存檔救援、00 序章及 R48 電影式開場。

## R48　半秒

[播放片頭](https://dickylaw.github.io/night-pass/?v=48.0&hub=opening)　·　[川龍茶樓夜景](https://dickylaw.github.io/night-pass/?v=48.0&drive=mo&ride=6&tour=1&view=bonnet&at=3676&time=night)　·　[雨夜反向試乘](https://dickylaw.github.io/night-pass/?v=48.0&drive=mo&ride=6&tour=1&view=bonnet&at=4482&reverse=1&wet=1&time=night)

- **片頭《半秒》**　德記錄音帶上的 24、25，正好對應序章成績表的兩格空白。新進度從首頁「開始故事」進入，片頭播完或略過都會接回 00。序章的選擇及 01 解鎖條件不變。已玩到一半可直接續玩，想重播可按首頁標誌旁的「片頭」。
- **聲音與流量**　16 秒片頭配原創樂曲，首次播放約 3 MB，進入首頁不會預載。開啟減少動態效果或瀏覽器提供的省流量模式，會直接進入故事。片頭沿用音效開關及背景音樂音量，片內調整只影響本次播放。切換分頁會暫停。載入失敗時仍能開始故事。
- **選單**　統一返回鍵及主要操作的樣式。窄橫屏設定改成兩欄，調整摺機比例下的對決標題、車隊卡和頁籤距離。
- **川龍**　參考[香港旅遊發展局彩龍茶樓照片](https://www.discoverhongkong.cn/content/dam/dhk/data/poi/media/c/choi-lung-restaurant/choi-lung-teahouse-01.jpg)，補上紅布篷、白磚簷口與九盞燈籠，按光線調整夜景。遊戲路線為實景改編，片尾俯瞰鏡頭為原創城市景觀。

## R47　回到路上

[開始或繼續故事](https://dickylaw.github.io/night-pass/?v=47.0)　·　[人物羈絆](https://dickylaw.github.io/night-pass/?v=47.0&hub=bonds)　·　[車手存檔](https://dickylaw.github.io/night-pass/?v=47.0&hub=save)　·　[荃灣山腳下山](https://dickylaw.github.io/night-pass/?v=47.0&drive=mo&ride=10&tour=1&view=bonnet&at=7874)　·　[雨夜上山](https://dickylaw.github.io/night-pass/?v=47.0&drive=mo&ride=1&tour=1&view=bonnet&at=263&reverse=1&time=night&wet=1)

- **一按續玩**　首頁紅色按鈕可由 00 開始，或按進度接續故事、起點、回程、選路及結局。兩個後續賽季都留有未完成進度時優先第三季。三季全破後可進入重溫。原有「故事模式」保留選季及選章功能。
- **駕駛練習**　第一季第 01 章「出發前」可選日間封閉練習，跟畫面提示踩油、下拉煞車、入彎和超車。使用獨立的 T24 手動油門練習車。可重練或直接返回，不計入正式成績、損耗或獎勵，不改變油門設定。
- **進度未儲存**　三季故事與車隊生涯寫入後會重新讀取核對。如有警告，請保留該分頁，先按「匯出進度」下載含未寫入選擇的 JSON，儲存空間恢復後按「重試」。如另一分頁已有新進度，本頁不會強行覆寫。兩邊選擇有別時，請先各自匯出再選擇要保留的版本。讀寫權限被完全封鎖時，無法取回瀏覽器拒絕讀取的舊資料。
- **自動備份**　儲存空間許可時，切換故事場景、選項或賽果會額外保留一份先前的本機進度。由「存檔 → 自動備份」核對後再還原。會一併還原備份中的車房、紀錄、三季故事和生涯，可用「撤銷匯入」返回。換機、清理網站資料或換瀏覽器前，請另行匯出檔案。
- **下載中斷**　必要的程式或樣式未能載入時可按「重新載入」。慢連線停頓 14 秒也會顯示按鈕。保留當前網址，包括私人邀請。
- **荃灣山腳**　芙蓉山路口補上綠瓦、紅簷、石基和雙語箭嘴路牌。簡化畫面修正上山時樓角穿入車道的黑影。參考[康文署芙蓉山路照片](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a2/17.1.jpg)，支路細節集中到路口供行車時辨認，原有賽道距離及走線不變。

自動測試可在專案目錄以 `node --test tests/*.test.cjs` 執行。

## R46　同行默契

[直接打開人物羈絆](https://dickylaw.github.io/night-pass/?v=46.0&hub=bonds)　·　[石澳道土地灣](https://dickylaw.github.io/night-pass/?v=46.0&drive=shek&ride=5&tour=1&view=bonnet&at=3930)　·　[清水灣道大坳門](https://dickylaw.github.io/night-pass/?v=46.0&drive=clear&ride=5&tour=1&view=bonnet&at=4304)

- **人物羈絆**　首頁右上方「存檔」左邊，找阿翔和阿婷的雙人頭像。三季選章頁都能進入，故事賽後點羈絆提示可直接查看該角色。退出時保留原本選章或賽果，方便繼續故事。
- **相片圖鑑**　在人物羈絆右上角進入，跨季翻看已收藏的相片，亦可只看第四階珍藏。首次遊玩只有阿翔的第一張相，從 00 開始逐步遇見車友。用原來的瀏覽器開啟遊戲即可讀取本機進度。
- **第 07 章《留盞燈》**　阿婷羈絆達 Ⅱ 階，可在「出發前」選擇「直路帶風」，Ⅲ 階會按車速和彎位提示急彎。當時預設關閉，R56 起兩項分開選擇並預設開啟，按實際跟車情況計算尾流時間。兩架車的完賽時間仍按原規則相加。賽前對話回應石澳的選擇，賽後阿健的留言會因配合和勝負而變化。舊賽果沒有尾流紀錄時保留原留言。
- **路邊地標**　石澳道加入龍脊入口、站亭、路線牌及地圖。大坳門補上士多轉角招牌、櫥窗及巴士站。兩種畫面模式均保留原有路線。建築按遊戲比例重構，位置和距離有取捨。
- **街景參考**　[漁護署龍脊照片](https://www.hiking.gov.hk/console/public/uploads/trail/watermark/65a7759c20ab3.jpg)、[港島環島徑照片](https://www.roundislandtrail.gov.hk/images/routes/route-28/5dc159b264a39.jpg)、[大坳門士多照片](https://static.hkhl.hk/prod/image/2023/1/f7afaaf7295848b0a64e8b83297b397f.jpg?x-oss-process=image%2Fresize%2Ch_2160%2Cm_lfit)、[九巴路線資料](https://www.kmb.hk/storage/files/91A%20Leaflet.pdf#page=2)。相片只供參考。

## R45　同行者

[人物羈絆](https://dickylaw.github.io/night-pass/?v=45.0&hub=bonds)　·　[由 00 開始](https://dickylaw.github.io/night-pass/?v=45.0&chapter=00)　·　[飛鵝山觀景台](https://dickylaw.github.io/night-pass/?v=45.0&drive=fei&ride=5&tour=1&view=bonnet&at=3770)　·　[山頂廣場](https://dickylaw.github.io/night-pass/?v=45.0&drive=victoria&ride=1&tour=1&view=bonnet&at=0)

「你又走去揸機？」
「我影完你哋，即刻企返埋嚟。」
「咁我數到二就撳㗎喇。」

在「故事模式」右上角打開「人物羈絆」，點選連在阿翔身邊的人。三季共有 14 位人物和 47 個圖鑑欄位。尚未遇到的人物可查看相遇提示。打開「羈絆足跡」可查每次加分的原因和下一步。賽果有影響，落敗也可以留下回憶。

- **角色片段**　Ⅰ、Ⅱ、Ⅲ、Ⅳ 階分別要 1、30、60、90 點。除阿翔本人外，每位角色到第二階都有一段可以重溫的雙人短劇。阿婷會記住你在序章的約定，阿健會記住決賽的較量。第四階短劇尾接一張珍藏圖。全螢幕看相時輕觸照片可收起或顯示文字。
- **相簿**　五張新番外照分別是阿婷在石澳、嘉雯收工後、小喬買宵夜、家琪坐渡輪及晴姐相約看戲。以原有成年虛構角色造型為參考生成，隨各自的第四階開放。未解鎖照片不在圖鑑載入。圖鑑的進度限制在遊戲端執行，公開靜態網站沒有伺服器端素材存取限制。
- **存檔**　從原有章節、選項、有效賽果和已看結局還原。重溫不覆寫，重跑同一事件不重複加分。第一季保留勝出紀錄，第二、三季完成後開新一輪會帶走已選路線的紀錄。舊版本已覆蓋的分支無法憑空還原。測試指令為 `node --test tests/*.test.cjs`。
- **實景**　飛鵝山觀景亭補上斜頂、石凳、綠色欄杆和木牌。山頂道補總站入口、的士站指示和站內細節，簡化畫面同時補上商場和雙層巴士。保留原有路線和比賽距離。觀景亭在遊戲終點前約 14 米，位置按視線調整。飛鵝山試乘預設上山，也可用[雨夜反向入口](https://dickylaw.github.io/night-pass/?v=45.0&drive=fei&ride=1&tour=1&view=bonnet&at=1&reverse=0&time=night&wet=1)下山。
- **街景參考**　[飛鵝山觀景亭照片](https://resource02.ulifestyle.com.hk/place/65c43b69a1c7b.webp)、[山頂總站](https://commons.wikimedia.org/wiki/File:The_Peak_Terminus_06-11-2021%284%29.jpg)、[山頂的士站](https://commons.wikimedia.org/wiki/File:The_Peak_Terminus_Taxi_Stand_27-08-2022.jpg)。遊戲以程式繪製這些場景，未嵌入參考照片。

## R44　三年前的約定

[00 序章](https://dickylaw.github.io/night-pass/?v=44.0&chapter=00)　·　[01 回程](https://dickylaw.github.io/night-pass/?v=44.0&chapter=01)　·　[第一季通關後重溫約定](https://dickylaw.github.io/night-pass/?v=44.0&memories=1)　·　[川龍村口](https://dickylaw.github.io/night-pass/?v=44.0&drive=mo&ride=6&tour=1&view=bonnet&at=3715)　·　[芙蓉山路口](https://dickylaw.github.io/night-pass/?v=44.0&drive=mo&ride=10&tour=1&view=bonnet&at=7882)

「我今日逐張睇過。張張都冇佢。」

你在 00 跟阿婷約好的那件事，兩人都記了三年。01 駛過川龍時，留意她提起甚麼。到 07 決賽結束，交舖前還有一個鐘。回到德記，記得親手按下快門，或者揭開籠蓋。

- **回程對講機**　各站從完整的一段對話開始。阿婷回話的時間會顧及車速和讀字時間。按暫停可查閱已駛過路段的「對講機紀錄」。回到賽道後，路名和當前字幕會接續顯示。
- **兩段回憶**　通關後，第一季第 07 章右上角有「重溫約定」，可以單獨看兩種演出。舊玩家即使當年沒有看過序章，也可在通關後重溫。原有選項、車隊賽果和存檔都會保留。
- **舊存檔**　第二、三季舊賽果只要有有效時間和勝負，缺少碰撞詳情也能續玩。未知碰撞次數不計零碰撞。起步前重溫沿用已選答案，匯入後會返回目前的網頁版本。
- **觸控**　兩指同時按住油門和煞車時優先煞車，鬆開煞車後會讀取仍按着的油門。轉屏時清除已錯位的觸點。
- **街景**　川龍村屋加上信箱、簷篷和天台上蓋。簡化畫面補上 80 線小巴、石牆、樹叢和站前設施。荃灣山腳重構芙蓉山路口，加入雙語路牌、支路及綠頂小巴。支路只供觀賞，賽道路線不變。參考康文署的[川龍](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a11/01.1.jpg)及[芙蓉山路](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a2/17.1.jpg)照片、運輸署的[專線小巴路線資料](https://h2-app-rr.hkemobility.gov.hk/ris_page/get_gmb_detail.php?lang=TC&route_id=2008589)。街景按路段特徵重構，並非逐棟實測。

<details>
<summary>演出素材與測試</summary>

[朝早的德記](assets/garage44.webp)、[全家福](assets/family44.webp)和[頭啖茶](assets/tea44.webp)為新增原創寫實風格劇照。以遊戲中的阿翔、阿婷、德叔及車房為參照，使用 ImageGen 製作並轉成 WebP。角色對白、聽者反應和按鍵提示分層顯示。回程對講機以字幕演出。

在專案根目錄執行 `node --test tests/*.test.cjs` 可檢查賽事、演出、兩種約定、回程訊息、觸控、舊存檔及生涯紀錄。

</details>

## R43　由大帽山駛到那盞燈下

[第一季 01](https://dickylaw.github.io/night-pass/?v=43.0&chapter=01)　·　[山海巡迴](https://dickylaw.github.io/night-pass/?v=43.0&hub=career&series=1)　·　[川龍茶樓](https://dickylaw.github.io/night-pass/?v=43.0&drive=mo&ride=6&tour=1&view=bonnet&at=3675)　·　[荃灣雨夜上山](https://dickylaw.github.io/night-pass/?v=43.0&drive=rain&ride=1&tour=1&view=chase&at=185&reverse=1&wet=1&time=night)

「……你等我返嚟先落閘，好唔好？」

初次遊玩先看 00《兩格空白》。在 01 跑完大帽山上段 1.976 公里，選「經川龍落山」，親自駛完餘下 6.202 公里。茶樓、村口、山腳的燈，沿途都有對講機字幕。當年約好影全家福，還是約好上川龍飲茶，阿婷都記得。

- **回程存檔**　計時在上段終點結束。回程設八個續玩位置，離開後在「繼續回程」由最近一站出發。想先看劇情，可在暫停選單按「直接到山腳」。看完重逢才開放 02。
- **舊進度**　已跑過 01 的玩家可在 01 選章頁按「重走回程」。重溫保留原有故事進度。沒選過序章約定的存檔會看到另一段對話。
- **人物與賽果**　東峰 23 號阿健在 02 露面。07 飛鵝山決賽，阿婷會跟車、讓線或找機會超前。第二段落後、終點反先時，結算會標明。賽後留言隨兩車合計成績改變。第二、三季加上聽者表情和反應特寫，培叔會按實際參賽車款及賽果回應。
- **街景**　彩龍茶樓加入露台和上蓋，光板田村有鋅板外牆、晾衣架和高低不同的屋基。荃灣石圍角一帶補上屋苑平台通風口和冷氣機。參考[彩龍茶樓照片](https://www.discoverhongkong.cn/content/dam/dhk/data/poi/media/c/choi-lung-restaurant/choi-lung-teahouse-01.jpg)、[香港電影服務統籌科場景資料](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=1462)及[石圍角邨照片](https://commons.wikimedia.org/wiki/File:Shek_Wai_Kok_Estate_201806.jpg)。建築按路段特徵重構，位置及比例經遊戲化調整。
- **駕駛席與車身**　T24 和 T24 S 分別用隆起進氣口和分層百葉，調整側裙及尾擴散器。3D 駕駛席新增八段油門和煞車顯示。簡化畫面重用路面取樣、保留每幀投影，修正近處路面偶爾露底。
- **山海巡迴**　車隊生涯新增六站，由鹿頸起步，經大埔滘、淺水灣、大潭及北潭，最後在大帽山迎戰阿婷。各站有不同過關條件。零碰撞勝出可獲金章，集齊六枚再得 8,000 CR 和 50 聲望。巡迴進度隨生涯存檔匯出。A/B 試車最佳紀錄只在本機保留最近 240 組。

<details>
<summary>新增鏡頭與測試</summary>

[重逢](assets/meeting43.webp)及[阿健](assets/ken43.webp)是此版新增的原創寫實風格靜態劇照，以 ImageGen 製作並轉為 WebP。重逢參照遊戲中阿翔和阿婷的造型，兩人在荃灣山腳停車場隔着街燈對望。阿健穿深藍白色賽車服，靠在銀色 23 號車旁。其餘人物反應沿用獨立角色、背景與對白圖層。

在專案根目錄執行 `node --test tests/*.test.cjs`，涵蓋序章與選章、分支台詞、演出、回程保存、車隊計時、山海巡迴及試車紀錄。

</details>

## R35　第一季從 00 開始

- 第一季新增 00《兩格空白》選章頁。首次遊玩要看完序章才會進入 01。中途可離開、回看和逐句續玩。最後一幕顯示「進入 01」。
- 已進入 01 或之後章節的存檔保留原有位置。選擇 00 即可獨立重溫，選項不會覆蓋主線。01 的預覽和重新開始只播放該章。
- 00 不計入七場主線賽事。第一季與第二季分別完成後，才會開放下一季。
- 簡化畫面的川龍 51 巴士站加上白色拱頂、紅欄與雙語站名，80 小巴站仍沿用綠牌。造型參考[康文署的川龍照片](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a11/01.1.jpg)。
- 可用 `node tests/chapters.test.cjs`、`node tests/prologue.test.cjs` 和 `node tests/story-script.test.cjs` 檢查選章、分鏡和對白。

## R34　序章《兩格空白》

「細個填手冊，屋企電話嗰欄，我填咗德記個號碼。」

三年前，荃灣。阿翔和阿婷準備代表德記參加飛鵝山的雙人計時賽。兩架車都驗好，兩人連比賽後去哪裏也約好。到了公布賽果那一刻，成績表上卻有兩格空白。

- 首次開始第一季，會先播放這段 23 鏡的互動序章。選擇會在第一章和第七章的賽後對話中再出現，賽果與解鎖條件不變。
- 可在序章逐句續玩、回看，重溫時亦可略過。已有第一季進度可按「重溫序章」獨立播放，重溫期間的選擇不寫入主線。
- 本作的車會、車房與封路賽事均屬虛構。美術以香港為背景，屬戲劇創作。
- 劇本與分鏡測試可在專案根目錄執行 `node tests/story-script.test.cjs` 及 `node tests/prologue.test.cjs`。

<a id="art34"></a>
<details>
<summary>序章原創鏡頭與製作提示</summary>

三張靜態劇照以 ImageGen 製作並轉為 WebP。遊戲以獨立圖層呈現角色、字幕、選項及成績表。

**[荃灣的黃昏](assets/prologue34-0.webp)**　文字生成

Photoreal wide cinematic 2.15:1 HK film still for a fictional racing drama's prologue. A wistful working-class Hong Kong street at dusk, Tsuen Wan old industrial neighbourhood. Street-level wide shot along narrow road: on the RIGHT a worn, open, one-bay corner auto workshop with a prominent short amber backlit yellowed cream sign with exactly these four deep red traditional Chinese characters '德記車房' in a single horizontal row reading left to right. Sign must be accurate, in the middle-right of the image, not near top. Inside a RED 1990s curvy Japanese sports coupe (rear wing, four round tail lights, yellow rear plate) is being repaired, angle from rear. Warm tungsten pool of light, car lift and tools. Worn concrete and metal shutter, old projecting air conditioners and external conduits above. LEFT looking down the street: one classic Hong Kong red taxi in the middle distance, silhouette of dense high-rise housing, a forested mountain ridge, apricot twilight sky, dark foreground. Locals as small silhouettes. Night-blue shade, light on the shop, reflections on slightly wet asphalt. Quiet lifelike moment on 35mm anamorphic film, lush, subtle film grain. Frame for 2.15:1 wide, no bars or titles, no other readable text or logos, no overlays. Genuine muted HK film colour, no cyberpunk, no cartoon.

**[二十五號](assets/prologue34-1.webp)**　參照遊戲人物及車房圖生成

Make a new original cinematic memory for the prologue of this fictional Hong Kong racing game. Photoreal, very wide 2.15:1 landscape, full bleed. Reference 1 defines the faces, distinctive hair and clothes of the two Chinese young adult protagonists in their mid twenties. Reference 2 defines the face and blue mechanic coveralls of their older mentor, the authentic cramped repair shop, red coupe and colours. One new spontaneous candid photo, a lovely believable moment: in their cluttered old family garage at golden hour in Tsuen Wan. The young adult woman on the RIGHT, ponytail with red band, red racing jacket with white stripes, is grinning proudly as she holds up a white square racing number sticker with bold black '25' against the black car's door. On the LEFT the messy-haired young man leans on the open car door with grease on his cheek and is genuinely laughing, looking at her. In soft focus behind them, the recognisable older man, relaxed, watching them with a little affectionate smile. A partial view of a red 1990s sports coupe in background. The 25 on one piece of paper is the ONLY writing. Warm sun cutting through the garage door, deep blue shadows and beautiful tungsten practicals, distinctive Hong Kong 35mm film still, dust in light, real imperfections. Medium-wide waist-up framing. Keep faces in middle-height band of picture and leave some headroom. No other characters or text. No captions, no borders, no watermarks. Beautiful specific personality, not a poster, not posed.

**[飛鵝山驗車區](assets/prologue34-2.webp)**　文字生成

Photoreal very wide 2.15:1 cinematic still from a Hong Kong motorsport drama. Deep blue hour, tiny grassroots car club time trial staging paddock in an asphalt turnout beside a lush hillside of Fei Ngo Shan in Hong Kong, cloud and Kowloon city lights very far below. Looking from road level, foreground sharply detailed: on left and center a curvy red Japanese 1990s sports coupe with big rear spoiler and 4 round tail lights, yellow Hong Kong rear plate, white race number panel '24' on its door, just beyond on right its teammate's glossy black Japanese sports coupe with small white number panel '25' on the front door. Both seen from rear three quarter, parked facing away in the SAME direction toward the right in a little scrutineering queue. The feeling of a lived-in local club, folding red marquee overlooking mountains, few dim work lamps, a couple Hong Kong Chinese adult volunteer marshals in yellow vests with clipboards chatting, one orange cone, white metal guardrail. No sponsor logos, no text other than car numbers, no headline, no watermark. Rich detailed darks, soft mist background, 35mm film, naturalistic, intimate, quiet, amber practical lights against indigo sky, no sci-fi, no city in foreground, no exaggerated supercars, no motion blur. Balanced and emotionally evocative. Wide landscape edge to edge, no letterbox.

</details>

## R33　故事劇本重修

- 三季合共 347 組廣東話台詞、選項及分支文字重寫。第一季補足阿翔與阿婷的三年心結，第二季加深卓仔和各學徒對工位的需要，第三季將尋找舊相與畢業紀念連成一條完整情感線。
- 保留逐句演出、原鏡頭編號、舊存檔、三季解鎖以及比賽勝負分支；配對/公開排行榜無新增。
- 原來的真人風格分層美術與道路資產保持不變。新版可由故事模式重溫已完成章節。

德記車房交舖前一晚，德叔將一條舊車匙推到阿翔面前。車一撻着，電話就響起。三年冇打嚟嘅阿婷，仲留住當年嗰張卡片。

## R32　荃錦交匯處

[日間落山](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=1&tour=1&spot=4&view=chase)　·　[雨夜上山](https://dickylaw.github.io/night-pass/?v=32.0&drive=rain&reverse=1&ride=1&tour=1&spot=4&view=chase&time=night&wet=1)　·　[三季故事](https://dickylaw.github.io/night-pass/?v=32.0&hub=story)

- 荃錦交匯處加入雙向交通燈組、行人燈、按鈕箱及黃色觸覺地磚。新設施併入原有分段街景批次，不另開材質或貼圖。
- 交通燈兩面均有燈號；日間、夜雨及反向試乘共用同一組幾何，避免換方向後只看見空殼。
- 重跑全新、第一季舊存檔、只完成第一季及完成首兩季四種狀態；三季仍依次解鎖，既有進度可繼續。

![荃錦交匯處日間及反向雨夜試乘](assets/road32.webp)

## R31　沿途取景

[八個試乘點](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=1&tour=1&places=1&view=chase)　·　[山腰草坡](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=1&tour=1&spot=5&view=chase)　·　[光板田村](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=1&tour=1&spot=7&view=chase)　·　[川龍雨夜取景](https://dickylaw.github.io/night-pass/?v=32.0&drive=rain&ride=1&tour=1&spot=1&reverse=1&photo=1&view=chase)

由山腰望落荃灣，路旁的芒草漸漸換成林蔭。駛過郊野公園木牌，沿路找找川龍的綠頂小巴、光板田的鋅頂村屋，還有站在路邊舉機拍車的人。

![大帽山、川龍、光板田和荃灣的遊戲畫面](assets/road31.webp)

### 試乘時換方向、天氣和鏡頭

- 大帽山全段試乘中，輕觸畫面打開「沿途景點」。選落山或上山，景點和公里數會跟着調整。選一張相片，會在到達該處之前開始慢遊。
- 選擇時段和乾濕路面，按「原位試看」可以在同一段路比較景色。暫停時切換會保持暫停。更改會沿用到返回後的對決設定。
- 任何路線的 WebGL 試乘都可按「取景」或鍵盤 F。街景可環視四周，車頭和車尾可拖動機位。按 ＋ 或 − 拉近拉遠，按「儲存相片」下載沒有介面的 JPEG。相片在瀏覽器內製作，下載方式視乎裝置。按「返回試乘」或 Esc 繼續。
- 簡化模式保留景點跳轉及時段選擇，省略部分立體街景和自由取景功能。

### 其他更新

- 下雨時，前車的水花會隨車速、路面積水和車身角度改變，近距離時逐漸淡出。沿路有候車、看手機、提袋和打傘的行人。
- 重溫第一季時會配合已記錄的勝負。第二季決賽前的比分只計頭四場，已完成的第二、三季重播會沿用原有回應，並保留賽事鏡頭。
- 故事進度沿用原本的瀏覽器存檔。連線仍限好友邀請。

場景參考 [大帽山郊野公園入口](https://www.getreadyhk.com/leisure-and-fun/hong-kong-outdoor-activity/outing-spot/item/2814-tai-mo-shan) 和 [香港電影推廣服務科的光板田村外景相片](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=1462)。遊戲內的里程、屋宇位置及道路均有調整。選單縮圖來自遊戲畫面，切換時段和方向後以實際試乘畫面為準。


## R30　川龍到荃灣

[大帽山沿途景點](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=1&tour=1&places=1&view=chase)　·　[雨夜第一身](https://dickylaw.github.io/night-pass/?v=32.0&drive=rain&ride=6&tour=1&at=3651)　·　[荃灣街段](https://dickylaw.github.io/night-pass/?v=32.0&drive=rain&ride=10&tour=1&at=7888&view=chase)

在大帽山全段試乘中，點一下畫面，再按「沿途景點」。選大帽山閘口、彩龍茶樓、川龍村口、荃灣街段或荃錦交匯處，就會在附近開始慢遊。沿途景點會跟上山與落山方向排序。仍可隨時換鏡頭及挑戰本段。

![川龍和荃灣的日夜實際遊戲畫面](assets/road30.webp)

- **沿線街景**　川龍站亭的白色彎架、矮石牆和紅欄，茶樓的瓷磚、茶牌和趟閘，村屋的竹簾、天線和晾衫架，荃灣的屋苑天台、校舍和沿街舖面。主要建築更新在 WebGL 版本顯示，簡化模式會減少細節。
- **路面與車廂**　加入新舊瀝青交接、補路痕、疏水坑及濕地反光，駕駛席視線隨煞車、轉向、轉波與避震變化。行車聲加入胎輪掠過坑渠蓋的前後兩下聲響。
- **出車前**　德記車房的「外觀」新增「維港」及「山脊」拉花。十位具名車手會按個人習慣攻彎或留力，出發前留意車手提示。

參考 [康文署川龍巴士站照片](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a11/01.1.jpg)、[旅發局彩龍茶樓照片](https://www.discoverhongkong.cn/content/dam/dhk/data/poi/media/c/choi-lung-restaurant/choi-lung-teahouse-01.jpg) 和 [石圍角邨外觀](https://commons.wikimedia.org/wiki/File:Shek_Wai_Kok_Estate_201806.jpg)。場景按遊戲路線和可視距離重構，建築位置與比例有取捨。

## 故事模式

![阿婷、毛巾與錄音帶的遊戲畫面](assets/story30.webp)

三季增加十二個劇情特寫。第一季的毛巾、尾燈和錄音帶，第二季的工具箱，第三季的相機各有專屬鏡頭。對話中途離開，回到原來一季就能接續。賽道中斷後由起點再跑。已完成的賽事可由賽後劇情接回。舊存檔沒有逐鏡記錄，保留原有進度。

飛鵝山雙人組決賽中，阿翔和阿婷同時落場。沿途以兩車各自駛到的位置對照東峰兩名車手的分段紀錄。兩人跑完各段才會報正式分段差距。東峰的兩筆參考時間來自本機 AI 模擬，合計 06:29.934。德記用時較短便奪冠，同時間並列第一。賽前講好輸家請食飯，就只用兩人的個人時間決定邊個請。

從主選單進入「故事模式」。三季共用同一個入口，鎖上的卡片會列出解鎖條件。

1. **回程留燈**　從第一章開始，逐場解鎖七章。每章跑完後看完或略過賽後故事才會開放下一章。
2. **第二條匙**　第一季完結後開放，選路完成五場車會盃，再看完其中一個結局。
3. **少咗邊個**　第二季完結後開放。沿畢業賽五站尋找一張相，選路、勝場和零碰撞次數會影響相簿。

舊版存檔仍保留在本機。以前曾經直入後季而未完成前季的玩家，完成前季後就可以接回舊進度。通關後重開第二季，第三季依然開放。「預覽本章」和「只看劇情」不會增加進度。

- **手動**　點畫面一次顯示整句，再點一下繼續。也可以用左右箭嘴逐鏡重溫，選項直接點選。物件會出現互動提示。
- **自動**　按右上角「手動」切換，自動播放會在選項及互動位置停低。按「回看」可以翻閱本段已出現的對白。
- **分層演出**　24 歲的阿婷換上紅白車褸。阿婷和阿翔各有 15 款表情和動作，另有 11 位配角。人物、背景與道具按對白分開編排，穿插電話分屏、無線電、劇情特寫與 3D 追車。角色採用真人風格相片立繪，未有逐字口型或真人配音。若瀏覽器提供本機粵語語音，可在「回看」開啟「粵語朗讀」，預設關閉，語音效果視裝置而定。

## 香港山路

沿川龍茶樓落山，穿過荃灣屋苑，最後 500 米聽住音樂追前車。12 條香港山路均可雙向行駛，另設大帽山上段短程。遊戲有 30 款原創座駕、140 項分段計時、三季故事與 14 場車隊正賽。支援手機橫屏觸控和電腦鍵盤。


## 今晚先跑邊一段？

- **雙回合攻防**　由「山路對決」按「雙回合」，選最後 1.60 公里或全程。第一局落後 12 米追車，第二局由你領放。兩局合計用時較短的一方勝出。可選固定難度，或讓對手在賽前參考近期成績，兩局沿用同一步速設定。也可試[飛鵝山上山](https://dickylaw.github.io/night-pass/?v=32.0&drive=fei&relay=1)。
- **超車練習**　各條路都有練習段，可先試[大潭道](https://dickylaw.github.io/night-pass/?v=32.0&drive=taitam&practice=1)。前車會在彎前守位，並排後留出空間，狹窄路段仍有碰撞風險。
- **慢遊**　直接試乘[川龍茶樓](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=6&tour=1&at=3656)或[荃灣雨夜](https://dickylaw.github.io/night-pass/?v=32.0&drive=rain&ride=10&tour=1&at=7891)。沿路新增招牌、茶客、的士、小巴、屋苑平台及雨夜反光。建築按路段特徵重構，街旁車輛與人物以場景陳設為主。
- **第一身**　進入 3D 駕駛席，開啟「內裝配件」可換軚環、波棍和副錶。按「看細節」檢視，返回車房儲存。車內油溫、水溫及動力房數值均為遊戲模擬。
- **動力房**　從車房「調校」進入。更換 ECU、終傳和煞車碟，對照 A、B 方案的輪上功率、加速、煞停距離和連續重煞後碟溫。套用到車房後再儲存，亦可先試車。
- **音量及效能**　在設定獨立調整背景音樂及行車聲效，亦可關閉最後 500 米的音樂加速。自動模式在幀率持續偏低時降低 3D 解像度，儀錶文字維持原有解像度。



## 車隊、相簿和存檔

[車隊生涯](https://dickylaw.github.io/night-pass/?v=32.0&hub=career)　·　[故事模式](https://dickylaw.github.io/night-pass/?v=32.0&hub=story)　·　[車手存檔](https://dickylaw.github.io/night-pass/?v=32.0&hub=save)　·　[好友競速](https://dickylaw.github.io/night-pass/?v=32.0&hub=online)

- **生涯**　完成車隊合約和正賽提升聲望，從見習車手升到山路傳奇。六場邀請賽各有獎盃和拉花，另可約十位對手再戰。同隊達標三次或聲望達 275 可解鎖工場版 ECU。
- **第三季《少咗邊個》**　第一班學員畢業，翻開相簿才發現每次合照都少了一個人。每輪五場，途中兩次選路。勝出三場可選年刊封面，三場零碰撞可選彩色跨頁，亦可以將照片留在冰室。第二、三季重賽失手都會保留上一場勝局。只看劇情不會改寫進度。
- **轉機或備份**　主頁按「存檔」匯出 JSON，包含車房、全程紀錄、車隊生涯和三季故事。匯入前可核對內容，取代後可撤銷一次。另可單獨還原上一筆車隊生涯。好友資料、幽靈車和分段挑戰紀錄只存於原瀏覽器。清除網站資料前請先匯出。

## 同朋友約一場

只接受邀請，沒有公開房間、隨機配對或公開排行。好友榜只在本機保存最多 100 筆紀錄，按路線、方向、乾濕地、轉向輔助和損耗設定分組，每個組別保留自己每款車的最佳成績。好友成績由對方提供，沒有伺服器核證。

- **各自有空才跑**　在「好友競速」完成一次全程計時，按「分享走線」，將連結私下交給朋友。對方可用自己的車跟跑，雙方車輛不會碰撞。連結包含車款、路況、時間和走線，收到連結的人都可重播。
- **即時雙人計時**　在「即時對戰」選好路線，按「同一 Wi-Fi 開房」或「跨網開房」。複製邀請並保留原頁。朋友接受邀請後，把回覆碼交回房主。房主五分鐘內貼回原頁，按「完成配對」，雙方就緒後由房主起步。
- **連線私隱**　只與信任的人交換連結和回覆碼，WebRTC 配對會交換網絡位址。同網配對毋須外部配對服務，跨網模式會使用 Cloudflare STUN 尋找可連線位址。沒有 TURN 中繼，網絡不容許直連時可改用好友走線。即時功能已用模擬通訊測試，兩部實機的連線仍待驗證。

## 車隊生涯與第二季

從三支車隊選一支，獲配 T24 和 8,000 CR。德記車房獎勵零碰撞，雨線車隊有雨戰津貼，海岸工場按勝仗加獎金。達標後解鎖下一場，結算列明出賽費、獎金和維修費。可轉隊、重賽和購車。自由模式可以直接揀齊 30 款，車庫和生涯分開儲存。

第一季《回程留燈》有七章。第二季《第二條匙》由交舖後第三個月開始。阿婷搵到一個地方教人整車，但要贏到星期三的車會盃，先可以用個工位。每輪賽季跑五場，兩次選路，勝負和最後的決定會影響三個結局。已完成的回合可重溫，通關後亦可連續欣賞這一季。



## 車房與操控

- 30 款原創車沿用多個共用底盤，按車款改動比例、軸距、頭尾燈、輪圈、儀錶、聲浪和操控。每車有 A、B 兩個方案，可交替比較。懸掛、車高、輪距、外傾角及差速鎖影響操控，排氣可切換原廠、低沉和高亢。
- 「設定」內可選「街機」或「擬真」車輛損耗。擬真會按四輪胎溫、磨耗、煞車熱衰減及車身損傷調整手感。暫停時可檢查車況。自由賽後可修復換胎，生涯按損傷扣維修費。WebGL 版有撞凹、刮痕、破燈、煞車碟熱光、胎煙和水霧。
- 對手分進攻、技術、防守、雨戰和宿敵五型。宿敵會根據本機保存的賽事走線及煞車習慣，調整下次同路段的應對。

## 新增七條山路

| 路線 | 正向起點 | 正向終點 | 單程 |
|---|---|---|---:|
| [東涌道](https://dickylaw.github.io/night-pass/?v=32.0&drive=tung&ride=4&tour=1&at=5300) | 松仁路 | 嶼南道 | 7.146 km |
| [嶼南道](https://dickylaw.github.io/night-pass/?v=32.0&drive=lantau&ride=3&tour=1&at=4100) | 梅窩碼頭路 | 長沙大橋 | 8.408 km |
| [大潭道](https://dickylaw.github.io/night-pass/?v=32.0&drive=taitam&ride=3&tour=1&at=1800) | 石澳道 | 赤柱峽道 | 4.698 km |
| [淺水灣道](https://dickylaw.github.io/night-pass/?v=32.0&drive=repulse&ride=4&tour=1&at=3480) | 黃泥涌峽 | 赫蘭道 | 5.646 km |
| [大埔公路大埔滘段](https://dickylaw.github.io/night-pass/?v=32.0&drive=taipo&ride=3&tour=1&at=2140) | 赤泥坪 | 雍宜路 | 4.338 km |
| [北潭路](https://dickylaw.github.io/night-pass/?v=32.0&drive=paktam&ride=3&tour=1&at=2635) | 鯽魚湖 | 黃石碼頭 | 5.552 km |
| [鹿頸路](https://dickylaw.github.io/night-pass/?v=32.0&drive=luk&ride=5&tour=1&at=2180) | 石涌凹 | 新娘潭路 | 2.388 km |

新增路段共 38.176 公里，沿用 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 的 [Geofabrik 香港摘錄](https://download.geofabrik.de/asia/china/hong-kong.html) 和香港特別行政區政府[地政總署 5 米數碼地形模型](https://data.gov.hk/tc-data/dataset/hk-landsd-openmap-5m-grid-dtm)。衍生路網資料 [road19.json](assets/road19.json) 按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。以約兩米間距取樣，平滑坡度並推算橋面及水壩高度。路闊、植被、建築和店名按遊戲調整，並非逐棟實測。遊戲設定為封閉賽道，請勿用作導航。

## 歷次更新與操作說明

下列版本紀錄保留當時的內容和截圖，連結均指向目前版本。

## R13　沿路街景與慢遊

[川龍茶樓](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=6&at=3635&tour=1)　·　[荃灣山腳](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=10&at=7850&tour=1)　·　[荃灣夜雨](https://dickylaw.github.io/night-pass/?v=32.0&drive=rain&ride=10&at=8040&tour=1)　·　[大帽山遊客中心](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=3&at=1815&tour=1)　·　[銀線灣](https://dickylaw.github.io/night-pass/?v=32.0&drive=clear&ride=2&at=326&tour=1)

[山頂廣場](https://dickylaw.github.io/night-pass/?v=32.0&drive=victoria&ride=1&tour=1)　·　[川龍夜雨](https://dickylaw.github.io/night-pass/?v=32.0&drive=rain&ride=6&at=3635&tour=1)　·　[清晨上山](https://dickylaw.github.io/night-pass/?v=32.0&drive=dawn&reverse=1&ride=6&at=4410&tour=1)　·　[山頂道夜雨](https://dickylaw.github.io/night-pass/?v=32.0&drive=peak&ride=5&at=2536&tour=1)

試乘時輕觸畫面，按右上角「慢遊」即可切換車速。開啟後直路約每小時 38 公里，過急彎時會再減速。按相機可依次切換駕駛席、車頭及車尾追拍。按暫停可停低看街景，按「挑戰本段」就由這一段的起點開始計時。慢遊只影響試乘。

![川龍、荃灣、山頂及清水灣的遊戲畫面](assets/r13.webp)

- **大帽山及荃錦公路**　閘口更亭、郊野公園資訊亭及小食亭加上門窗和陳設。沿路村屋添了露台、冷氣機、去水喉、電線和天台水缸。川龍茶樓早上開舖，晚上落閘，簷下留燈。
- **荃灣**　近路的村屋和圍牆、巴士站加上立體細節。遠處屋苑有不同外牆、窗格、樓頂和夜間燈光。
- **山頂、石澳、飛鵝山及清水灣**　加深巴士總站、商場、警署、住宅大閘、沿路店舖、學校和油站等場景的細節。
- **畫面對照**　下圖左邊為 R12，右邊為 R13。上下三組分別為川龍、清水灣及荃灣。兩版均使用相同位置、鏡頭和天氣的 WebGL 遊戲畫面。硬件未能使用 WebGL 時，會顯示簡化的街景。

![兩版沿線街景對照](assets/compare13.webp)

川龍村口的配色、街道設施與架空電線參考康文署行山樂 A11 的[川龍巴士站](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a11/01.1.jpg)及[入川龍](https://www.lcsd.gov.hk/en/healthy/hiking/common/hiking/graphics/photos/a11/02.1.jpg)照片。建築及舖面由程式重建，部分佈局和佈置按遊戲視角設計，未作逐幢實地測繪。賽道中心線、路闊、超車區、正式賽事及計時設定沿用 R12。

## R12　山路攻防與 600 米衝刺

[大帽山 600 米衝刺](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&dash=1)　·　[夜雨衝刺](https://dickylaw.github.io/night-pass/?v=32.0&drive=rain&dash=1)　·　[清晨上山](https://dickylaw.github.io/night-pass/?v=32.0&drive=dawn&reverse=1&dash=1)　·　[由閘口直落荃灣](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&race=1)

![大帽山山路對決，遊戲畫面](assets/drive12.webp)

在「山路對決」揀好座駕、對手、難度、路線與天氣，按「600 m 衝刺」，兩架車就會在終點前 600 米並排起步。衝刺個人最佳獨立保存在目前瀏覽器，過線差距在成績頁顯示。衝刺不會改動全程時間、勝場、分段獎牌或劇情進度。

### 試車時可以留意

- **煞車與過彎**　重煞時車頭下沉，出彎加速時車重向後移。突然左右轉向時，懸掛會在回正後逐漸穩定。WebGL 畫面中，車身俯仰、四輪轉動、車廂與後視鏡都會隨行車狀態變化。
- **抓地錶**　右邊的百分比代表當刻加速、煞車及轉向所需的抓地力，相對輪胎可提供的抓地力。85% 轉黃，100% 起轉紅。入彎前可先減速，轉向時逐步鬆開煞車，回軚時再加油。圓點表示車重偏向，正上方為車頭。雨天打滑後需要較長時間恢復抓地。車輛參數按遊戲手感調校，並非實車測量值。
- **對手走線**　對手會按車速差、彎向、路闊及你的位置選擇攻擊空位、守內線或跟車。並排後會留在同一側，避免突然橫切。留意「右側有車追上」、「對手守左線」等提示。路窄時仍有機會擦撞。大帽山的超車練習保留指定走線。
- **聲音**　引擎負荷、收油、輪胎磨擦和煞車聲會跟車況改變。手機瀏覽器從直達連結進入後，首次觸控畫面才可播放聲音。

### 起步與衝線

正式賽事及 600 米衝刺的起步特寫在倒數前播放。按「略過」可直接進入倒數，「再跑一次」自動略過特寫。衝線後，遊戲先結算成績，再慢播最後約兩秒的行車記錄。兩車接近同時衝線會改用高角度。若對手先到，過線後會按當刻速度繼續滑行，只供鏡頭演出。按「看成績」可跳過，在結果頁按「衝線重播」可再看。重播不會再次計分，離開後不會保存影片。

「駕駛設定」及暫停選單可以分別關閉「抓地錶」與「賽事鏡頭」。鍵盤可用 Enter、空白鍵或 Esc 跳過賽事鏡頭。分段計時、超車練習和車房試車維持直接倒數。

![起步、攻防、抓地錶與衝線回放](assets/r12.webp)

## R11　分段計時與重播

[挑戰大帽山山腰草坡](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&sector=2)　·　[川龍村](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&sector=6)　·　[清晨上山試乘](https://dickylaw.github.io/night-pass/?v=32.0&drive=dawn&reverse=1&ride=9&at=7390)　·　[荃灣夜雨試乘](https://dickylaw.github.io/night-pass/?v=32.0&drive=rain&ride=10)

![大帽山晨光，遊戲第一身畫面](assets/drive11.webp)

在「山路對決」或「計時挑戰」選路線、方向、時段與路面，按「分段計時」即可單人練習。試乘途中也可以按「挑戰本段」，從當前路段的起點開始計時。賽段預覽圖取自遊戲的日間畫面。

- 大帽山全段每個方向有 10 段，上段短程和其餘 11 條路線每個方向各 5 段，兩個方向合計 140 項挑戰（R20）。大帽山長短程共用部分道路，分段界線有所不同。
- 每段飛馳起步。目標時間按原裝 T24 的性能、路線坡度、乾濕地抓地力和彎度估算。每次碰撞加 2 秒，以連罰時總成績頒發金、銀、銅牌。
- 個人最佳按路線、方向、路段、乾濕地、座駕、性能改裝和轉向輔助分開保存。重跑時，綠色負數表示比個人最佳快，橙色正數表示落後。獎牌在同一路段、方向和乾濕地下跨座駕共用，原有整段比賽紀錄和故事進度不受影響。
- 完成後可查看車速曲線及碰撞位置。按「重播」切換運鏡、車廂和追車視角，速度可選 0.5 倍、1 倍或 2 倍。點按或拖曳時間軸可重看某個彎位，按「看碰撞」會跳到碰撞前慢播。只保留這次分段成績畫面的重播，離開後不會寫入存檔。
- 重播也可按 C 切換鏡頭、P 或空白鍵暫停、左右鍵移動 2 秒、H 收起控制列、Esc 返回成績。

![上山與夜雨、彎前提示和重播](assets/r11.webp)

### 駕駛與場景

- 彎前提示預設開啟，黃箭嘴提示收油，紅箭嘴提示煞車，可在駕駛設定或暫停時關閉。提示隨車速、彎度、坡度、天氣和車輛配置而變。
- 短按方向掣、油門及煞車依輸入時間處理。用耳機可聽見對手靠近及超越時的聲音方位。
- 大帽山沿線的薄霧會隨地勢變化。天空依行車方向轉動，日月方位屬美術設定。WebGL 外觀視角可透過擋風玻璃看見戴頭盔的車手。

## R10　大帽山道至荃灣

[親自落山](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo)　·　[超車練習](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&practice=1)　·　[川龍試乘](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=6)　·　[荃灣山腳試乘](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=10)　·　[由荃灣上山](https://dickylaw.github.io/night-pass/?v=32.0&drive=summit&ride=1)

![大帽山道超車練習，遊戲第一身畫面](assets/drive10.webp)

在「山路對決」選大帽山，即可切換全段和上段。兩段均可選擇上山、落山、日間、清晨、夜間和雨天。全段由大帽山道閘口起步，接荃錦公路，經川龍、光板田，於荃錦交匯處入口衝線。迴旋處和支路僅作景觀。

- 位置圖和進度條以薄荷綠標出 12 段較闊路面，每段長 114 至 310 米。上段包含其中 3 段。遊戲為封閉賽事，路闊和標線按玩法調整，並非實地超車指引。
- 點「超車練習」揀路段，倒數後已在行駛。可先試下山第 1 段，按油門並輕按右掣，切出後跟彎修正方向。無碰撞超前一個車身即過關。練習不改變個人紀錄、勝率或故事進度。
- 按「試乘」可以跟車遊覽，輕觸畫面顯示或收起選單。全段底部有十個分段按鈕。按「由起點出賽」可親自駕駛。鍵盤可按 H 收起選單，P 暫停，C 切鏡，右方向鍵跳至下一段，Esc 返回。

下表為遊戲正向賽段，距離與高度均是模型估算。點路名可直接試乘。

| 賽段 | 起點 | 終點 | 里程 | 起終點高度 |
| --- | --- | --- | ---: | ---: |
| [大帽山全段](https://dickylaw.github.io/night-pass/?v=32.0&drive=mo&ride=1) | 大帽山道閘口 | 荃錦交匯處 | 8.18 km | 707 → 32 m |
| [大帽山上段](https://dickylaw.github.io/night-pass/?v=32.0&drive=upper&ride=1) | 大帽山道閘口 | 荃錦公路 | 1.98 km | 707 → 466 m |
| [石澳道](https://dickylaw.github.io/night-pass/?v=32.0&drive=shek&ride=1) | 歌連臣角 | 土地灣 | 4.05 km | 152 → 131 m |
| [飛鵝山道](https://dickylaw.github.io/night-pass/?v=32.0&drive=fei&ride=1) | 飛鵝山觀景台 | 茶寮坳 | 3.81 km | 531 → 175 m |
| [山頂道](https://dickylaw.github.io/night-pass/?v=32.0&drive=victoria&ride=1) | 山頂廣場 | 司徒拔道迴旋處 | 3.77 km | 399 → 244 m |
| [清水灣道](https://dickylaw.github.io/night-pass/?v=32.0&drive=clear&ride=1) | 坑口迴旋處 | 大坳門迴旋處 | 4.34 km | 72 → 107 m |

飛鵝山試乘連結以茶寮坳往觀景台的上山方向開始。遊戲採用虛構封閉賽事設定，為兩車並排加闊了部分狹路，提供現實單向路段的反向遊玩。請勿以遊戲作導航或駕駛參考。

![日間與夜雨，四個遊戲內場景](assets/r10.webp)

### 地圖及參考資料

- 香港路網、部分建築和水塘範圍取自 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，使用 [Geofabrik 香港摘錄](https://download.geofabrik.de/asia/china/hong-kong.html)。經處理的道路走線、水塘及接駁路資料 [road9.json](assets/road9.json) 和代表性建築群資料 [clusters9.json](assets/clusters9.json) 按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。
- 地形採用[香港特別行政區政府地政總署數碼地形模型](https://data.gov.hk/tc-data/dataset/hk-landsd-openmap-5m-grid-dtm)。原始 5 米網格源於 2014 及 2015 年航攝資料。[產品規格](https://www.landsd.gov.hk/en/spatial-data/open-data/kf_dtm.html)說明高度精度及限制。遊戲將道路按約兩米間距取樣並平滑坡度，大帽山沿線另加密地形，遠景依距離簡化。站點參考[城巴 15 號](https://rt.data.gov.hk/v2/transport/citybus/route-stop/CTB/15/inbound)、[城巴 9 號](https://rt.data.gov.hk/v2/transport/citybus/route-stop/CTB/9/outbound)及[九巴 91 號](https://data.etabus.gov.hk/v1/transport/kmb/route-stop/91/outbound/1)。政府和相關機構保留其資料的權利，詳見 [DATA.GOV.HK 使用條款](https://data.gov.hk/tc/terms-and-conditions)。
- 大帽山沿途景物對照了 [iPlayHK 行山相片](https://www.iplayhk.com/荃灣-輕鬆行上全港最高峰－大帽山/) 和 [Fitz 路口及閘口照片](https://fitz.hk/sports/hiking/一招解決大帽山塞車問題/)。山頂巴士總站參考[山頂廣場](https://www.hanglung.com/en-us/properties/hong-kong-properties/the-peak/peak-galleria)及站位。路面、樓宇、路牌和植被以程式重建，尺寸及個別擺位經估算。網頁未收錄第三方實景相片。
- 荃錦公路沿線另參考[九巴 51 線站序](https://data.etabus.gov.hk/v1/transport/kmb/route-stop/51/outbound/1)、[專線小巴 80 號路線](https://h2-app-rr.hkemobility.gov.hk/ris_page/get_gmb_detail.php?lang=TC&route_id=2007999)、[荃錦交匯處](https://commons.wikimedia.org/wiki/File:Tsuen_Kam_Interchange_overview.JPG)和[石圍角邨](https://commons.wikimedia.org/wiki/File:Shek_Wai_Kok_Estate_201806.jpg)照片。村屋與茶樓、站牌、行車橋、隔音屏和樓宇高度均作近似重建。
- 大帽山全段與上段各有獨立紀錄、分段時間和計時目標。舊記錄保留在原瀏覽器，車房、故事進度及獎勵沿用。相容模式採用簡化地形與車廂，部分 3D 地標只在 WebGL 2 顯示。

## 駕駛席與車房

[坐進 T24](https://dickylaw.github.io/night-pass/?v=32.0&car=T24&view=5)　·　[試坐 H16](https://dickylaw.github.io/night-pass/?v=32.0&car=H16&view=5)　·　[試坐 M20](https://dickylaw.github.io/night-pass/?v=32.0&car=M20&view=5)



- 在主選單按「駕駛席」或在「賞車」選「車廂」。拖動環顧，按「看座椅」檢視內飾，按「試聽」可見轉數錶隨引擎聲上落。
- 「內飾」有原裝、朱紅、冰藍、琥珀、松綠和鈦灰。每部車的 A、B 方案可分開設定。按「車房」返回，再按「儲存並使用」保留變更。
- 在車廂按「試車」，可直接以駕駛席鏡頭試跑，離開後保留原本的預設視角。比賽中點右上角相機或按 C 切換追車、車廂、車頭、遠景。在「駕駛設定」可開關後視鏡。
- 所有賽段的雨天均有雙雨撥及水珠，WebGL 另有濕地反光和彎前標記。相容模式使用固定角度的儀錶台，保留動態儀錶、轉向及雨撥。

![T24 原裝中控及冰藍座椅，車房實機畫面](assets/cabin.webp)

## R5 德記賞車

[直接賞車 · H16](https://dickylaw.github.io/night-pass/?v=32.0&car=H16&view=1)

十款車均更新了車身接縫、窗框、立體燈組、輪圈、煞車及排氣細節。R6 的車房在平衡和細緻畫質會透過車窗顯示立體內裝，省電模式、相容模式及賽事外部鏡頭沿用視差模擬。

在「我的車房」按「賞車」，拖動全車可環繞 360°，或用 1 至 5 鍵切換全車、車頭、輪圈、車尾及車廂。按「上一款」或「下一款」以相同鏡頭比較其他車款。返回車房後按「儲存並使用」才會更換出賽座駕。

![R4 及 R5 車模相同角度比較](assets/compare.webp)

![山路經典五款遊戲車模](assets/classics.webp)

## R4 山路經典

[直接到車房看 H16](https://dickylaw.github.io/night-pass/?v=32.0&car=H16)

登場車型包括輕量後驅 H16、雙轉子跑車 V13、四驅房車 X20、中置雙座 M20 和高轉掀背 F18。每架車的引擎聲在瀏覽器中合成。按「試聽」聽引擎拉轉，或在山路對決按右上「對手」揀車。

「車手挑戰」設有街跑車系和山路經典兩組，共十位對手、三十顆星和十款車隊拉花。

## 德記車房

- 從「我的車房」揀車，每款車可分別保存 A、B 兩個方案。獨立調校引擎、輪胎、齒比及煞車。性能欄反映遊戲內的設定值，實際加速會隨車速、轉速及坡度改變。
- 「外觀」可改車漆、拉花、輪圈、尾翼及包圍，按「＋」自訂色彩。「車牌」可輸入最多八個英文字母、數字或空格。拖動車身或用方向鍵檢視。
- 「試車」可用草稿直接出賽，完賽後可換另一方案試同一賽段。相同賽段、方向、天氣、時段、轉向輔助及車款可比較兩方案各自當前性能設定的最佳時間，本機會保留最近 240 組設定的最佳試車時間。「儲存並使用」保存所有方案，返回箭頭則捨棄尚未儲存的變更。
- 「車手挑戰」可分次完成勝出、限時、零碰撞三個目標。勝出後到對應車款的「外觀」，按車手名字套用專屬車隊款式。可繼續自訂車漆、車牌及零件。
- 山路對決、計時挑戰及試車支援十二條路線、兩個方向、日間、清晨及夜間、乾地及雨天。故事預設駕駛紅色 T24，出發前可改用自己的車。

鍵盤使用方向鍵或 WASD 駕駛，空白鍵手煞，C 切鏡，P 暫停。

賽事及人物均為虛構。人物採用 AI 生成的真人風格劇照。3D 車輛及賽段在瀏覽器內即時繪製。當裝置無法使用 WebGL 2 時，遊戲會自動改用相容畫面，採用相同的操控、物理和對手模擬，開場第一鏡會優先播放預先錄製的賽車短片。

Three.js 使用 MIT 授權，見 Three-LICENSE.txt。Barlow Condensed 採用 SIL Open Font License，見 assets/Barlow-OFL.txt。
