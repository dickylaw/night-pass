// R99.0 APK. Artwork, circuits and soundtrack are bundled at the same secure origin.
window.NightLocal75=Object.freeze(Object.fromEntries(["full-speed.mp3","ride-the-silver-line.mp3","run-it-to-the-edge.mp3"].map(f=>['./assets/music/'+f,'./assets/music/'+f])));
window.NightPWA55={
 version:'99.0',supported:false,registration:null,
 checkOffline:async()=>{
  const label=document.getElementById('mxOffline63');
  if(!label)return;
  label.dataset.state='ready';
  label.textContent='遊戲及音樂已內置'
 }
};
