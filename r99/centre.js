'use strict';
window.NightRC99=(()=>{
 const api=()=>window.NightGuest;
 
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const a=(href,label)=>'<a target="_blank" rel="noreferrer noopener" href="'+esc(href)+'">'+esc(label)+'</a>';
 const action=(id,label,kind='')=>'<button type="button" class="'+kind+'" data-rc="'+id+'">'+label+'</button>';
 const field=(id,label,kind='text',mode='off',len=64)=>'<label>'+label+'<input required autocapitalize="none" autocorrect="off" spellcheck="false" type="'+kind+'" name="'+id+'" maxlength="'+len+'" autocomplete="'+mode+'"></label>';
 const ack=label=>'<label class="rcCheck"><input required type="checkbox" name="understood">'+label+'</label>';
 const submit=(label,type='')=>'<button class="rcOK '+type+'" type="submit">'+label+'</button>';
 const headings={centre:'私隱及支援',security:'帳戶安全',reset:'重設密碼',recovery:'更換復原碼',secret:'保存復原碼',privacy:'私隱政策',support:'玩家支援',rights:'製作與授權',delete:'刪除帳戶',visitor:'清除訪客身分',done:'操作完成'};
 const paragraph=(name,content)=>'<section><h3>'+name+'</h3><p>'+content+'</p></section>';
 const publicSite=()=>!!document.querySelector('[data-rc-public]');
 let host,layer,form,screen,from,busy=false,previous,owner,confirming=false,seed;
 function bits(k){
  const name=api().account()?.name;
  const newPass=field('newpass','新密碼 ・ 8–64 字元','password','new-password')+field('again','確認新密碼','password','new-password');
  const username=field('login','登入名稱','text','username',24);
  const password=field('password','現有密碼','password','current-password');
  const back=action('centre','返回支援中心');
  switch(k){
   case 'centre':return '<p>《港山夜行》　／　NIGHT PASS</p><div class="rcChoices">'+action('privacy','私隱政策')+action('support','玩家支援')+action('rights','製作與授權')+(name&&!publicSite()?action('security','帳戶安全'):action('reset','忘記密碼'))+action('delete','刪除帳戶','rcWarn')+(!name?action('visitor','清除訪客身分'):'')+'</div>';
   case 'security':return '<p>已登入　<b>'+esc(name||'')+'</b></p>'+paragraph('密碼及復原','復原碼只顯示一次。忘記密碼時可用它重設。更改密碼或產生新碼後，舊碼即時失效。')+action('recovery','領取新復原碼','rcOK')+action('privacy','查閱私隱政策')+action('delete','刪除帳戶','rcWarn');
   case 'reset':return '<p>使用已保存的復原碼。成功後所有裝置需重新登入，請再領取新碼。</p>'+username+field('code','一次性復原碼','password','off',48)+newPass+submit('確認重設密碼');
   case 'recovery':return '<p>確認密碼後會產生一組新復原碼。之前保存的復原碼將即時失效。</p>'+password+submit('產生新復原碼');
   case 'delete':return '<p class="rcAlert">此操作無法復原。完成後所有裝置將登出。</p>'+paragraph('會刪除','登入資料、復原碼、雲端存檔、已合併的世界排名、公開暱稱、地區和走線。')+paragraph('不受影響','各裝置上的本機存檔、已匯出的備份及未合併的訪客紀錄。只想移除排名，請到世界計時榜的「車手資料」。')+(publicSite()||!name?username:'<p>即將刪除　<b>'+esc(name)+'</b></p>')+password+ack('我明白刪除的資料無法復原')+submit('繼續確認','rcDanger')+action('reset','忘記密碼')+action('privacy','私隱政策');
   case 'visitor':return '<p>請在使用訪客模式的原裝置操作。將刪除此訪客的世界排名、走線及本機訪客識別，保留單機遊戲進度。已合併到帳戶的成績須在該帳戶另行處理。</p>'+ack('我明白訪客紀錄將無法復原')+submit('刪除此訪客資料','rcDanger');
   case 'privacy':return '<p>《港山夜行》　／　dickylaw<br>版本 R99.1　・　2026 年 12 月 23 日</p>'+
    paragraph('本機遊戲','無須註冊即可進行單機賽事。本機會保留進度、設定、重播和匯入的好友紀錄。登出不會清除這些資料。共用裝置請先匯出必要備份，再清除本站或應用程式資料。')+
    paragraph('帳戶與同步','登入名稱及密碼以加密連線送至驗證服務。伺服器保留帳戶識別、密碼及復原碼的驗證值。登入憑證存放於裝置，伺服器登入期限最長 30 天。登入後可跨裝置同步可攜存檔，包括故事、車房、個人及好友圈速和本機走線。存檔只供該帳戶取回。')+
    paragraph('訪客與世界計時','訪客以本機產生的隨機識別參賽。儲存公開暱稱及地區後，所有組別的舊成績及追影會即時更新。暱稱留空會使用系統代號，地區可選「不公開」。登入名稱不會自動公開。請勿使用真名或私人資料。')+
    paragraph('比賽紀錄','出發時送出賽道、場次和所選地區，場次票有效 30 分鐘。提交成績時會傳送油門、煞車、轉向和手掣紀錄供重演核實。榜上顯示車手暱稱或代號、所選地區、時間和碰撞次數。未有上榜紀錄的車手資料可於儲存 30 天後清理。')+
    paragraph('追影與好友連線','選擇分享且刷新最佳成績時，其他車手可以取得追影走線。可在車手資料撤回全部公開走線。舊最佳的分享不會因較慢一場的選擇改變。撤回無法收回他人已下載的副本。好友直連會交換網絡位址，跨網開房使用 Cloudflare STUN，請只邀請信任的朋友。')+
    paragraph('處理和保存','網頁由 GitHub Pages 託管，帳戶、存檔及排名透過 Supabase 處理。網絡服務需處理 IP 及連線資料，登入服務以 IP 摘要限制濫用。服務商的安全日誌及輪替備份依各自保留設定管理。遊戲沒有廣告追蹤功能。')+
    paragraph('查閱及刪除','本區只供 R99 測試，未移入舊版帳戶。帳戶和存檔保留至刪除或結束測試。世界最佳及公開走線可另行移除。確認刪帳後系統即時處理主資料庫資料及所有登入。未合併的訪客請在原裝置清除。對已匯出檔案、服務商輪替備份及安全記錄，處理範圍不同。遭封鎖的訪客會保留阻止再次濫用所需的識別及封鎖狀態，直至解除封鎖。')+
    paragraph('聯絡及查詢','可在「玩家支援」查找操作說明及聯絡方法。請勿在公開頁面提供個人或帳戶資料。')+action('support','玩家支援')+action('delete','刪除帳戶','rcWarn')+back;
   case 'support':return paragraph('無法進入遊戲','請關閉其他高耗記憶體的分頁，確認網絡後重試。刪除本機資料或重裝前請先備份。Safari 可從分享選單加入主畫面。')+
    paragraph('跨裝置與復原','換機前請先確認進度已同步。訪客可在原機登入後合併成績。忘記密碼須用一次性復原碼，未保存者如仍在原機登入並記得原密碼，可先到帳戶安全領取。無法驗證身分時，客服不能代為重設密碼。')+
    paragraph('聯絡開發者','一般技術故障可到 '+a('https://github.com/dickylaw/night-pass/issues','GitHub 公開問題頁')+' 提供機型、遊戲版本及重現步驟。請勿貼出登入名稱、密碼、復原碼、備份或任何私人資料。刪帳請用下方自助功能，不要在公開頁提出。')+action('reset','使用復原碼')+action('delete','刪除帳戶','rcWarn')+back;
   case 'rights':return paragraph('港山夜行　／　NIGHT PASS','企劃與製作　dickylaw<br>遊戲程式、劇情與視覺素材採用 AI 輔助製作。人物及賽事屬虛構。遊戲模擬封路比賽，切勿在公共道路模仿。')+
    paragraph('配樂','Full Speed、Run It To The Edge、Ride the Silver Line　／　由 dickylaw 使用 Suno AI 製作。歌曲僅供遊戲內播放，請勿擅自另行發行。')+
    paragraph('香港道路及地形','© '+a('https://www.openstreetmap.org/copyright','OpenStreetMap contributors')+'，Geofabrik 香港摘錄。處理後的道路、水塘及代表建築群資料依 ODbL 1.0 提供，見 '+a('https://github.com/dickylaw/night-pass#地圖及參考資料','地圖資料與下載')+'。地形採用香港特別行政區政府地政總署數碼地形模型。巴士站及路線資料參考運輸署、九巴、城巴及專線小巴資料，來源包括 DATA.GOV.HK。香港特別行政區政府及相關機構保留所提供資料的知識產權。地形及路線經遊戲化調整，不能用作導航。')+
    paragraph('軟件及字型','Three.js　／　MIT<br>Barlow Condensed　／　SIL Open Font License 1.1')+'<details><summary>查看完整授權文字</summary><pre>The MIT License\n\nCopyright © 2010-2025 three.js authors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the &quot;Software&quot;), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in\nall copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN\nTHE SOFTWARE.\n\n\nCopyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttp://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n&quot;Font Software&quot; refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n&quot;Reserved Font Name&quot; refers to any names specified as such after the\ncopyright statement(s).\n\n&quot;Original Version&quot; refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n&quot;Modified Version&quot; refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n&quot;Author&quot; refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION &amp; CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n</pre></details>'+back;
  }
 }
 function current(){return api().account()?.id||null}
 function close(){
  if(busy||!host)return false;
  const node=host; host=null;seed=null;screen=null;owner=null;form=null;layer=null;
  if(node.open)node.close();node.remove();
  if(previous?.isConnected)previous.focus({preventScroll:true});previous=null;return true
 }
 function back(){
  if(!host)return false;
  if(busy)return true;
  if(confirming){paint('delete');return true}
  if(screen==='secret'){form.querySelector('[data-rc=finish]').focus();return true}
  if(from&&screen!==from&&!['done','secret'].includes(screen)){paint(from);return true}
  if(publicSite()){if(screen!=='centre')paint('centre');else location.href='./index.html';return true}
  return close()
 }
 function announce(text,bad=false){const x=host.querySelector('[role=status]');x.classList.toggle('rcAlert',bad);x.textContent=text;x.scrollIntoView({block:'nearest'})}
 function paint(k,custom){
  screen=k;confirming=false;
  host.querySelector('h2').textContent=headings[k];
  host.querySelector('.rcClose').hidden=k==='secret';
  form.innerHTML=custom??bits(k);
  form.insertAdjacentHTML('beforeend','<div role="status" aria-live="polite"></div>');
  form.scrollTop=0;host.querySelector('h2').focus({preventScroll:true})
 }
 function open(k){
  if(busy)return;
  if(host){paint(k);return}
  from=k;owner=current();previous=document.activeElement;
  host=document.createElement(publicSite()?'main':'dialog');host.id='rc99';host.setAttribute('aria-labelledby','rc99Heading');
  host.innerHTML='<div class="rcFrame"><header><div><div class="rcMark">NIGHT PASS　 /　 R99</div><h2 tabindex="-1" id="rc99Heading"></h2></div><button class="rcClose" type="button" data-rc="back">返回</button></header><form method="post" novalidate></form></div>';
  document.body.append(host);
  form=host.querySelector('form');
  host.addEventListener('click',e=>{
   e.stopPropagation();const item=e.target.closest('[data-rc]'); if(!item||busy)return;
   const k=item.dataset.rc;
   if(k==='back')back();
   else if(k==='finish'){if(publicSite())paint('centre');else close()}
   else if(k==='copy'){
    const n=form.querySelector('code');if(!n)return;
    const sel=getSelection(),rng=document.createRange();rng.selectNodeContents(n);sel.removeAllRanges();sel.addRange(rng);
    if(navigator.clipboard?.writeText)navigator.clipboard.writeText(n.textContent).then(()=>{if(screen==='secret')announce('已複製。請存入安全位置並清除剪貼簿。')}).catch(()=>{if(screen==='secret')announce('請長按選取並複製。')});else announce('請長按選取並複製。')
   }else if(Object.hasOwn(headings,k))paint(k);
  });
  host.addEventListener('cancel',e=>{e.preventDefault();back()});
  for(const key of ['pointerdown','pointerup','touchstart','touchmove','touchend','keydown','keyup'])host.addEventListener(key,e=>e.stopPropagation());
  form.onsubmit=submitForm;
  if(host.showModal)host.showModal();else host.setAttribute('open','');
  paint(k)
 }
 function showCode(code){
  if(!host)open('secret');
  paint('secret','<p>只顯示一次。忘記密碼時需要登入名稱及這組復原碼。請另存於安全位置，勿分享或傳給客服。</p><code>'+esc(code)+'</code>'+action('copy','複製復原碼')+action('finish','已妥善保存','rcOK'))
 }
 function success(note){paint('done','<p>'+esc(note)+'</p>'+action('finish',publicSite()?'返回支援中心':'完成','rcOK'))}
 async function submitForm(e){
  e.preventDefault();if(busy||!form.reportValidity())return;
  const read=n=>form.elements.namedItem(n)?.value||'';
  if(!publicSite()&&current()!==owner){announce('登入狀態已改變，請關閉後重試。',true);return}
  const login=read('login').trim().toLowerCase(),pwd=read('password'),np=read('newpass'),code=read('code').trim();
  if(form.elements.namedItem('login')&&!/^[a-z0-9_]{3,24}$/.test(login)){announce('請輸入正確登入名稱。',true);return}
  if(screen==='reset'&&(np.length<8||np.length>64||!np.trim()||np!==read('again'))){announce('請輸入兩次相同的新密碼，長度為 8 至 64 個字元。',true);return}
  if(screen==='delete'&&!confirming){
    confirming=true;
    for(const el of form.querySelectorAll('input'))el.readOnly=true;
    form.elements.namedItem('understood').disabled=true;
    const b=form.querySelector('[type=submit]');b.textContent='永久刪除 '+(login||api().account()?.name||'此帳戶');
    b.insertAdjacentHTML('beforebegin',action('delete','取消並重新輸入'));announce('最後確認。此操作會永久移除所選帳戶。',true);return
  }
  busy=true;const node=host;
  for(const el of host.querySelectorAll('button,input'))el.disabled=true;
  announce('正在處理，請稍候…');
  try{
   if(screen==='reset'){
    const r=await api().resetPassword(login,code,np);if(!r.ok)throw Error('重設未完成。');
    window.NightDriver93?.close();success('已重設密碼。請重新登入，再領取新復原碼。')
   }else if(screen==='recovery'){
    const r=await api().auth('recovery',{password:pwd});
    if(!r.recoveryCode)throw Error('請稍後再試。');showCode(r.recoveryCode)
   }else if(screen==='visitor'){
    await api().forgetGuest();success('已清除此訪客的身分及排名。本機單機存檔已保留。')
   }else if(screen==='delete'){
    const r=publicSite()||!owner?await api().removeRemote(login,pwd):await api().auth('delete',{password:pwd,confirm:true});
    if(!r.deleted)throw Error('未收到刪除確認。');
    try{window.rc99local.setItem('np99.detached','1')}catch{}
    window.NightDriver93?.close();success('帳戶、雲端存檔及已合併排名已刪除。所有登入已失效，本機存檔保留。')
   }
  }catch(x){
   if(host!==node)return;
   if(screen==='delete')paint('delete');
   for(const f of form.querySelectorAll('input[type=password]'))f.value='';
   announce(x.status===429?'請求過多，請稍後再試。':x.status===401?'驗證失敗，請檢查資料或重新登入。':x.status===404?'服務尚未更新，操作未完成。':x.message||'未能確認結果，請稍後再試。',true)
  }finally{busy=false;if(node===host)for(const el of host.querySelectorAll('button,input'))el.disabled=false}
 }
 window.addEventListener('storage',e=>{if(host&&!publicSite()&&!busy&&e.key==='night-pass.99.session')close()});
 if(publicSite())open(document.querySelector('[data-rc-public]').dataset.rcPublic);
 return Object.freeze({open,back,showCode,isOpen:()=>!!host})
})();
