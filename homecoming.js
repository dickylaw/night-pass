// Chapter 01 · a non-competitive continuation on the full Tai Mo Shan road.
// Distances are in downhill metres, shared with the tour and the actual race.
const NightHomecoming=(()=>{
 const stops=[
  [1976,'荃錦坳'],[3020,'新開田村'],[3490,'川龍'],[4180,'荃錦公路'],
  [5050,'大橋村'],[5800,'光板田'],[6700,'上光板田村'],[7520,'荃灣山腳']
 ];
 const valid=(m,n)=>n===1&&m?.index===0&&m.part==='return43'&&
  Number.isInteger(m.frame)&&m.frame>=0&&m.frame<stops.length;
 const sector=s=>{
  for(let i=stops.length-1;i>0;--i)if(s>=stops[i][0])return i;
  return 0
 };
 // Resolve the old two-way choice only if the player actually made it.
 function radio(pick){
  const tea=pick===1,photo=pick===0;
  return [
   [1980,'嘉雯','二十四號，計時完畢。慢慢落山。'],
   [2390,'阿婷','喂，收唔收到呀？'],
   [2610,'阿翔','收到。你仲留住部對講機？'],
   [2930,'阿婷','啱啱喺德叔個工具箱搵到㗎。'],
   [3300,'阿婷',photo?'你仲記唔記得，德叔次次幫我哋影相……':tea?'就到川龍喇喎。記唔記得坐邊張枱？':'到咗川龍未呀？'],
   [3575,'阿翔',photo?'影到成幅牆都係相，張張都冇佢。':tea?'窗邊張大枱。你話你去搶蝦餃。':'就到。茶樓都熄晒燈喇。'],
   [3890,'阿婷',photo?'我以為得我一個發覺添。':tea?'係第一籠呀。涼咗我唔食㗎。':'以前練完車，天都光埋喇。'],
   [4470,'阿婷','德記真係聽朝就要交舖？'],
   [4750,'阿翔','加一倍租。傾咗三個月，都係唔得。'],
   [5190,'阿翔','今日有人嚟搬走部升降台。'],
   [5570,'阿翔','間舖原來咁大㗎。'],
   [6020,'阿婷','……你等我返嚟先落閘，好唔好？'],
   [6460,'阿翔','好。德叔仲喺度執緊嘢。'],
   [7070,'阿婷','我喺停車場入口，盞黃燈下面。'],
   [7740,'阿翔','見到你喇。']
  ]
 }
 function chapter(ch,index,team){
  if(index===0){
   const post=ch.post.slice();
   post[0]={...post[0],shot43:'meeting43',sec:2.65,stamp:'荃灣山腳　／　停車場'};
   post[1]={...post[1],words:'喂。電話入面仲好哋哋，見到我就唔出聲嘅？'};
   post[2]={...post[2],words:'……我諗住你會鬧我。'};
   post[3]={...post[3],words:'梗係鬧啦。三年都整唔好個窗，仲要我坐條濕毛巾？'};
   return {...ch,post}
  }
  if(index===1){
   const pre=ch.pre.slice();
   pre[0]={image:12,shot43:'ken43',who:'阿健・東峰 23',fx:'garage',
    words:'阿翔！三年前喺起步嗰度等唔到你。聽朝兩架都嚟吖嘛？'};
   pre[1]={...pre[1],words:'阿健，借借。德記二十四、二十五號，埋位喇。仲有兩分鐘。'};
   return {...ch,pre}
  }
  if(index===6&&team&&[team.xiang,team.ting,team.goal].every(Number.isFinite)){
   const post=ch.post.slice(),gap=team.xiang+team.ting-team.goal;
   // The answer is a message back at the garage, after the existing team
   // results. Keep the original timing and all later save indices intact.
   post[7]={image:12,who:'阿健・語音留言',fx:'phone',words:
    gap<0?'阿翔，恭喜晒。張成績表我影低咗喇，下次到我哋追你。':
    gap===0?'阿翔，兩隊嘅時間一毫秒都唔差！你話係咪要再跑過？':
    '阿翔，今次我哋贏。下次都係你同阿婷呀，唔准拆夥㗎。'};
   return {...ch,post}
  }
  return ch
 }
 return {stops,valid,sector,radio,chapter};
})();
