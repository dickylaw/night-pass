// A player's closing reel. Only use normalized story results and earned memories.
// The picture track keeps its own time if the optional score is offline.
const NightEnding89=(()=>{
 'use strict';
 const beat=.38539, bar=beat*4, cue=161.84, length=32*bar;
 let live;
 function reel({story,people=[],dates={}}){
  const {results:r={},choices:c={}}=story;
  if(story.done!==21)return [];
  const shot=r[10]?.photo83??1,clean=Object.values(r).filter(x=>x.won&&x.clean83).length;
  const group=people.filter(x=>x.id!=='sho'&&x.master81),count=Object.keys(dates).length;
  const goodbyes={
   ting:['阿婷','一張宵夜單，十隻燒鵝髀。佢喺總數隔籬寫低「慢慢還」。'],
   man:['嘉雯','佢收好張借據，指住副駕。下場得我同佢，唔關任何人事。'],
   snow:['藍雪','驗完最後一粒螺絲，佢除低手套，坐咗上車。「兜個圈先？」'],
   viv:['Vivienne','中環嗰張枱留到天光。咖啡兩杯，第一次冇人提紅線。']
  };
  const fare=goodbyes[c[20]],gap=r[21]?.lastLead86;
  const margin=Number.isFinite(gap)&&gap>0?'末回合領先 '+(gap<.001?'不足 0.001':gap.toFixed(3))+' 秒':'兩程勝出';
  return [
   [0,'CH. 00     /     荃灣','第二格','當年填落手冊嗰個號碼，隔咗七年，我仲係識背。','np80/cg00','德記車房'],
   [4,'CH. 05     /     大埔滘',c[5]==='ken'?'我帶頭，你跟住':'留一盞燈',c[5]==='ken'?'健哥收車嗰陣，我第一次覺得，倒後鏡可以用嚟等人。':'師傅話淨係幫我留門。到埗嗰陣，佢連粥都煲埋。','np80/cg05','阿健　／　德叔'],
   [8,'CH. 10     /     新娘潭',['雨地倒影','雙燈入鏡','完美合照'][shot],['嗰晚影唔到我哋，但小魚留低咗雨地上面嗰兩道紅光。','小魚話，兩盞尾燈都入到鏡，張相先有意思。','油站牆上多咗張相。由入彎到出彎，兩道光一直冇分開。'][shot],['np85/rain','np80/cg10gift','np85/perfect'][shot],'小魚攝影'],
   [12,'CH. 14     /     石澳',c[13]==='man'?'一把熟悉嘅聲':'兩條紅車匙',c[13]==='man'?'嘉雯喺耳機數住秒。見到廿五號，先知我一直屏住呼吸。':'阿婷交棒嗰陣，隻手仲攬實條匙。到我接住，佢先肯放。','np80/cg14',r[14]?.clean83?'兩棒零碰撞':'阿婷　／　阿翔'],
   [16,'CH. 20     /     出發之前',fare?.[0]||'半個鐘',fare?.[1]||'臨上山之前，德記道閘一直開住。','np80/cg20'+(fare?c[20]:''),'記住嗰晚嘅約定'],
   [20,'CH. 21     /     大帽山','兩程山路','上到山頂，仲有一程要跑。落到山腳，屋企盞燈仲着住。','np80/cg21end',margin],
   [24,'05:45     /     德記車房','返嚟就好。','今朝趁師傅入廚房，我喺張相背面寫低咗十個名。','np90/family','零碰撞 '+clean+' 場　·　羈絆Ⅴ '+group.length+' 人　·　約會 '+count+' 次']
  ]
 }
 function open(root,host){
  live?.dispose();
  const rows=reel(host);
  if(!rows.length)return ()=>{};
  const song=new Audio(),level=Math.min(1,Math.max(0,host.volume??1));
  let silent=Boolean(host.muted||!level),dead=false,playing=true,frame=0,index=-1,at=0,last=performance.now(),serial=0,failed=false;
  const button=(id,label)=>'<button type="button" data-end89="'+id+'">'+label+'</button>';
  root.tabIndex=-1;
  root.innerHTML='<div class="film89"><div class="base89"></div><figure></figure><article aria-live="polite"><small></small><h1></h1><p></p><b></b></article></div>'+
   '<header><strong>NIGHT PASS　<i>第一部完</i></strong><nav>'+button('sound','靜音')+button('pause','暫停')+button('skip','略過片尾　›')+'</nav></header>'+
   '<footer><div class="track89"><span></span><strong>Ride the Silver Line</strong></div><nav>'+button('prev','上一幕')+button('next','下一幕')+'</nav></footer>'+
   '<div class="after89" hidden>'+button('again','重播片尾')+button('book','選章')+button('home','主頁')+button('photo','看合照')+button('journal','完成度　›')+'</div><div class="bar89"><i></i></div>';
  const find=k=>root.querySelector(k),btn=k=>find('[data-end89="'+k+'"]');
  function label(){
   btn('pause').textContent=playing?'暫停':'繼續';
   btn('sound').textContent=failed?'重試音樂':silent?'開聲':'靜音';
   find('.track89 span').textContent=failed?'音樂未能載入':silent?'音樂已關閉':'片尾曲';
   root.classList.toggle('paused89',!playing)
  }
  function stopSound(){serial++;song.pause()}
  function music(){
   if(!playing||dead||silent||failed||document.hidden){stopSound();return}
   const token=++serial;
   if(!song.getAttribute('src'))song.src='./assets/music/ride-the-silver-line.mp3';
   try{song.currentTime=cue+at;song.volume=level*.62;song.play()?.catch(()=>{if(token===serial&&!dead){failed=true;label()}})}catch{failed=true;label()}
  }
  function render(){
   let k=rows.length-1;
   while(k>0&&at<rows[k][0]*bar)k--;
   if(index!==k){
    index=k;root.dataset.frame=k;
    const [,tag,title,text,photo,note]=rows[k],url=Scenes80.art(photo);
    const pic=document.createElement('img');
    pic.alt=title;pic.src=url;pic.draggable=false;
    pic.onerror=()=>{pic.onerror=null;pic.src='./assets/set0.webp'};
    find('figure').replaceChildren(pic);
    find('.base89').style.backgroundImage='url("'+url+'")';
    find('article small').textContent=tag;find('article h1').textContent=title;
    find('article p').textContent=text;find('article b').textContent=note;
    btn('prev').disabled=!k;btn('next').textContent=k===rows.length-1?'結束':'下一幕';
    if(rows[k+1]){const img=new Image();img.src=Scenes80.art(rows[k+1][4])}
   }
   find('.bar89 i').style.transform='scaleX('+at/length+')';
   if(!silent&&playing)song.volume=level*.62*Math.max(0,Math.min(1,(length-at)/2.2))
  }
  function tick(now){
   if(!playing||dead)return;
   at+=Math.max(0,now-last)/1000;last=now;
   if(at>=length)return finish();
   render();frame=requestAnimationFrame(tick)
  }
  function pause(){
   playing=false;cancelAnimationFrame(frame);stopSound();label()
  }
  function resume(){
   if(playing||dead)return;
   playing=true;last=performance.now();label();music();frame=requestAnimationFrame(tick)
  }
  function seek(k){
   if(k>=rows.length)return finish();
   at=rows[Math.max(0,k)][0]*bar;last=performance.now();render();music()
  }
  function finish(){
   pause();at=length;render();root.classList.add('finished89');
   find('.after89').hidden=false;btn('journal').focus({preventScroll:true})
  }
  function visibility(){if(document.hidden&&playing)pause()}
  function dispose(){
   if(dead)return;dead=true;cancelAnimationFrame(frame);stopSound();live=null;
   document.removeEventListener('visibilitychange',visibility);
   song.removeAttribute('src');song.load();root.onclick=root.onkeydown=null;host.restore()
  }
  function act(k){
   if(dead)return;
   switch(k){
    case 'pause':return playing?pause():resume();
    case 'prev':return seek(index-1);
    case 'next':return seek(index+1);
    case 'skip':return finish();
    case 'again':root.classList.remove('finished89');find('.after89').hidden=true;seek(0);resume();return root.focus();
    case 'sound':
     if(failed){failed=false;silent=false;song.removeAttribute('src');song.load()}
     else silent=!silent;
     music();label();return;
    case 'photo':dispose();return host.journal('family');
    case 'book':case 'home':case 'journal':dispose();return host[k]()
   }
  }
  const back=()=>act(find('.after89').hidden?'skip':'home');
  root.onclick=e=>{const b=e.target.closest('[data-end89]');if(b){e.stopPropagation();act(b.dataset.end89)}};
  root.onkeydown=e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();if(!e.repeat)back()}
   else if(find('.after89').hidden&&['ArrowRight','ArrowLeft',' '].includes(e.key)&&e.target===root){
    e.preventDefault();e.stopPropagation();if(!e.repeat)act(e.key===' '?'pause':e.key==='ArrowRight'?'next':'prev')
   }
  };
  live={root,back,dispose,pause};document.addEventListener('visibilitychange',visibility);
  label();render();music();frame=requestAnimationFrame(tick);root.focus({preventScroll:true});
  return dispose
 }
 return {reel,open,active:()=>!!live?.root.isConnected,pause:()=>live?.pause(),back:()=>live?.back()}
})();
