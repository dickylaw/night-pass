/* Injected at document start into the signed app's local main frame only. */
(() => {
  'use strict';
  if (location.protocol !== 'nightpass:' || location.hostname !== 'localhost' || window !== top) return;
  const port = window.webkit?.messageHandlers?.nightPass;
  if (!port) return;
  const send = obj => port.postMessage(obj);

  // WKWebView can withhold SubtleCrypto from local custom schemes.
  // Only the digest the shared guest ID / save revision code needs is exposed.
  const asBase64 = blob => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.readAsDataURL(blob);
  });
  if (!crypto.subtle) {
    const subtle = Object.freeze({
      async digest(algorithm, bytes) {
        if ((algorithm?.name || algorithm) !== 'SHA-256') throw new Error('Unsupported digest');
        const result = await send({type:'sha256', data:await asBase64(new Blob([bytes]))});
        return Uint8Array.from(atob(result), c => c.charCodeAt(0)).buffer;
      }
    });
    Object.defineProperty(crypto, 'subtle', {value:subtle});
  }

  // WKWebView can send "null" for a custom scheme. Use a confined URLSession
  // with a fixed origin, no cookies, no redirects and no open-ended URL input.
  const original = window.fetch.bind(window);
  const base = 'https://ioorldngfyihbylocaok.supabase.co/functions/v1/';
  const pageID = Array.from(crypto.getRandomValues(new Uint8Array(12)), x=>x.toString(16).padStart(2,'0')).join('');
  let seq = 0;
  window.fetch = async (input, init = {}) => {
    const url = new URL(input instanceof Request ? input.url : input, location.href);
    if (url.protocol === 'blob:' || url.protocol === 'data:' || url.protocol === 'nightpass:') return original(input, init);
    if (!url.href.startsWith(base) || init.method !== 'POST' || typeof init.body !== 'string') {
      throw new TypeError('Blocked remote request');
    }
    const ticket = pageID + '-' + (++seq);
    const abort = () => { send({type:'cancel', ticket}).catch(()=>{}); };
    const signal = init.signal;
    if (signal?.aborted) throw new DOMException('Cancelled','AbortError');
    signal?.addEventListener('abort', abort, {once:true});
    try {
      const r = await send({type:'post', ticket, path:url.href.slice(base.length),
        body:init.body, auth:new Headers(init.headers).get('authorization') || ''});
      if (signal?.aborted) throw new DOMException('Cancelled','AbortError');
      return new Response(r.text, {status:r.status, headers:{'Content-Type':'application/json'}});
    } finally { signal?.removeEventListener('abort', abort); }
  };

  const click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function() {
    const name = this.download;
    if (!/^NightPass-[A-Za-z0-9-]+\.(json|jpg)$/.test(name)) return click.call(this);
    const href = this.href;
    (async () => {
      let data;
      if (name.endsWith('.json') && href.startsWith('blob:')) {
        const blob = await (await original(href)).blob();
        if (blob.type !== 'application/json' || blob.size > 12000000) throw Error('Invalid backup');
        data = await asBase64(blob);
      } else if (name.endsWith('.jpg') && href.startsWith('data:image/jpeg;base64,')) {
        data = href.split(',')[1];
      } else throw Error('Unexpected file type');
      await send({type:'share', name, data});
    })().catch(() => alert('無法匯出檔案。請確認儲存空間，稍後再試。'));
  };
  document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = '[data-a="full"]{display:none!important}';
    // Chapter numbers must clear either landscape cutout, even on WebKit
    // versions that initially report zero for a safe-area inset.
    style.textContent += '@media (orientation:landscape){#game .book80 .spread80{'+
      'left:max(6.5vw,env(safe-area-inset-left,0px));'+
      'right:max(6.5vw,env(safe-area-inset-right,0px))}}';
    document.head.append(style);
  }, {once:true});
  document.addEventListener('click', e => {
    if (e.isTrusted && e.target.closest?.('[data-a="world92"],[data-a="account93"],#start,#manage')) {
      send({type:'haptic'}).catch(()=>{});
    }
  }, true);
})();
