(() => {
 'use strict';
 // Restrict the document picker to the game's own two export types.
 if(location.origin!=='https://appassets.androidplatform.net'||!window.NightFiles)return;
 const original=HTMLAnchorElement.prototype.click;
 async function save(anchor){
  const isSave=anchor.download.endsWith('.json');
  const data=isSave?await (await fetch(anchor.href)).blob():null;
  const kind=isSave?'application/json':'image/jpeg';
  if(isSave&&(data.size>12000000||!data.size))throw Error();
  const url=isSave?await new Promise((resolve,reject)=>{
   const reader=new FileReader();
   reader.onerror=reject;reader.onload=()=>resolve(reader.result);reader.readAsDataURL(data)
  }):anchor.href;
  if(!url.startsWith('data:'+kind+';base64,'))throw Error();
  const body=url.slice(url.indexOf(',')+1);
  if(!NightFiles.begin(anchor.download,body.length))throw Error();
  for(let i=0;i<body.length;i+=131072){
   if(!NightFiles.append(body.slice(i,i+131072)))throw Error()
  }
  NightFiles.choose()
 }
 HTMLAnchorElement.prototype.click=function(){
  if(/^NightPass-[-0-9a-z]+\.(json|jpg)$/i.test(this.download)&&
    (this.href.startsWith('blob:'+location.origin+'/')||this.href.startsWith('data:image/jpeg;base64,'))){
   save(this).catch(()=>NightFiles.failed());return
  }
  return original.call(this)
 };
})();
