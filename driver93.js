// R93 · Driver account. The controller owns sessions and save data.
(() => {
  'use strict';
  const screens = {auth: 'login', connected: 'connected', conflict: 'conflict', expired: 'expired'};
  const titles = {
    login: '車手帳戶', register: '建立帳戶', connected: '車手帳戶', expired: '重新登入',
    change: '更改密碼', conflict: '選擇存檔', local: '上載本機存檔', remote: '下載雲端存檔',
    link: '合併訪客紀錄', logout: '登出帳戶'
  };
  const warnings = {
    link: '本機的訪客計時紀錄會併入此帳戶。每條賽道保留較快的成績。合併後不能再轉到其他帳戶。',
    local: '本機進度會取代雲端存檔。其他裝置再同步時，亦會使用這份進度。',
    remote: '雲端進度會取代本機存檔，未同步的進度將會遺失。下載後會重新載入遊戲。',
    logout: '登出後，存檔仍會留在這部裝置。其他使用這部裝置的人亦可繼續遊戲。'
  };
  const confirmText = {link: '確定合併', local: '覆蓋雲端存檔', remote: '覆蓋本機並重載', logout: '確定登出'};
  const paths = {
    user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 5 0 0 1 16 0v2"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    close: '<path d="m5 5 14 14M5 19 19 5"/>',
    sync: '<path d="M21 4v6h-6M3 20v-6h6M4 9a8.5 8.5 0 0 1 16-1m0 7a8.5 8.5 0 0 1-16 1"/>',
    arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
    eye: '<path d="M2 12Q12-4 22 12 12 28 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="d93Slash" d="m3 3 18 18"/>'
  };
  const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + paths[key] + '</svg>';
  const escape = value => String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  let root, view, model, action, pending, oldFocus;
  let draftName = '', draftLink = false;

  function button(key, label, style = '', attrs = '') {
    return '<button type="button" data-d93="' + key + '" class="' + style + '" ' + attrs + '>' + label + '</button>';
  }
  function field(name, label, hint, autocomplete) {
    const login = name === 'name';
    return '<div class="d93Field d93-' + name + '"><label for="d93-' + name + '">' + icon(login ? 'user' : 'lock') + label + '</label>' +
      '<input id="d93-' + name + '" name="' + name + '" type="' + (login ? 'text' : 'password') + '" placeholder="' + hint +
      '" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="' + autocomplete + '" enterkeyhint="' +
      (name === 'confirm' || (name === 'password' && autocomplete === 'current-password') ? 'go' : 'next') + '">' +
      (login ? '' : button('reveal', icon('eye'), 'd93Eye', 'aria-label="顯示' + label + '" aria-pressed="false" aria-controls="d93-' + name + '"')) + '</div>';
  }
  function header(label) {
    return '<div class="d93Head">' + label + button('close', icon('close'), 'd93Close', 'aria-label="返回"') + '</div>';
  }
  function submit(key, label) {
    return '<button type="submit" class="d93Primary" data-d93="' + key + '">' + label + icon('arrow') + '</button>';
  }
  function credentials() {
    const change = view === 'change', expired = view === 'expired', register = view === 'register';
    const title = change || expired ? '<strong>' + titles[view] + '</strong>' :
      button('loginTab', '登入', 'd93Tab', 'aria-pressed="' + !register + '"') +
      button('registerTab', '註冊', 'd93Tab', 'aria-pressed="' + register + '"');
    return header(title) +
      (change ? field('oldPassword', '舊密碼', '輸入現有密碼', 'current-password') :
        field('name', '登入名稱', '3–24 個英文字母、數字或 _', 'username')) +
      field('password', change ? '新密碼' : '密碼', register || change ? '8–64 個字元' : '輸入密碼', register || change ? 'new-password' : 'current-password') +
      (register || change ? field('confirm', '確認密碼', '再次輸入密碼', 'new-password') : '') +
      (register && model.canLink ? '<label class="d93Check"><input type="checkbox" name="link">將本機訪客的計時紀錄轉入帳戶</label>' : '') +
      (expired ? '<div class="d93Row">' + button('logout', '登出') + submit('login', '重新登入') + '</div>' :
       change ? '<div class="d93Row">' + button('cancel', '取消') + submit('change', '更改密碼') + '</div>' :
       submit(view, register ? '建立帳戶' : '登入'));
  }
  function identity() {
    return '<div class="d93Name">' + icon('user') + '<b dir="ltr">' + escape(model.account?.name) + '</b></div>';
  }
  function progress(place, text) {
    return '<div class="d93Save"><b>' + place + '</b><span>' + escape(text || '未有存檔') + '</span></div>';
  }
  function account() {
    const choice = ['local', 'remote', 'conflict'].includes(view);
    const head = header(view === 'connected' ? '<strong>存檔同步</strong>' : identity() +
      (view === 'conflict' ? button('logout','登出') : ''));
    if (view === 'connected') return head +
      '<div class="d93Status"><b>' + escape(model.status) + '</b><span>' + escape(model.stamp) + '</span></div>' +
      progress('本機', model.local) +
      button('sync', icon('sync') + '立即同步', 'd93Primary') +
      '<div class="d93Row">' +
      (model.canLink ? button('link', '合併訪客紀錄') : '') +
      button('changeTab', '更改密碼') + button('logout', '登出') + '</div>';
    const saves = choice ? progress('本機', model.local) + progress('雲端', model.remote) : '';
    if (view === 'conflict') return head + saves +
      '<div class="d93Row">' + button('local', model.remote ? '保留本機存檔' : '將本機進度上載至此帳戶') + (model.remote ? button('remote', '使用雲端存檔') : '') + '</div>';
    return head + saves + '<p class="d93Warn">' +
      (view === 'logout' && model.dirty ? '<b>部分進度可能尚未同步。 </b>' : '') + warnings[view] + '</p>' +
      '<div class="d93Row">' + button('cancel', '取消') + button('confirm', confirmText[view], 'd93Primary') + '</div>';
  }
  function caption() {
    switch (view) {
      case 'login': return '網頁版及 Android 版登入同一帳戶，即可共用存檔和世界排名。';
      case 'register': return '登入名稱不公開。請勿重用密碼。測試版無法透過電郵重設密碼。' +
        (model.canLink ? '訪客紀錄只可轉入一次。' : '');
      case 'connected': return '登入同一帳戶即可沿用世界排名。更換裝置前，請確認存檔已完成同步。';
      case 'expired': return '登入已失效。請重新登入以繼續同步。如要轉換帳戶，請先登出。';
      case 'change': return '密碼更改後，其他裝置須重新登入。請勿重用其他帳戶的密碼。';
      case 'conflict': return model.remote ? '兩份進度不同。請比較存檔，選擇要保留的一份。' : '本機曾使用其他帳戶，請先確認這份進度屬於你。';
      case 'link': return '請確認這些計時成績屬於你。';
      case 'logout': return '登出後，這部裝置會停止同步。';
      default: return '請確認要保留哪一份進度。被覆蓋的存檔將無法復原。';
    }
  }
  function status(text, error) {
    const line = root.querySelector('[role=status]');
    line.textContent = text || '';
    line.classList.toggle('d93Error', !!error);
  }
  function paint(showMessage) {
    const auth = ['login', 'register', 'expired', 'change'].includes(view);
    root.dataset.screen = view;
    root.classList.toggle('d93Dirty', !!model.dirty);
    root.setAttribute('aria-busy', String(!!model.busy));
    root.innerHTML = '<div class="d93Pass"><div class="d93Art"><div class="d93Code" lang="en">NIGHT PASS　/　DRIVER ID</div>' +
      '<h2 id="d93Title">' + titles[view] + '</h2>' +
      (view === 'connected' || view === 'change' ? identity() : '') +
      '<p class="d93Note">' + caption() + '</p><div role="status" aria-live="polite"></div></div>' +
      '<form class="d93Body" method="post" novalidate>' + (auth ? credentials() : account()) + '</form></div>';
    const fields = root.querySelector('form').elements;
    if (fields.namedItem('name')) {
      fields.namedItem('name').value = view === 'expired' ? model.account?.name || '' : draftName;
      fields.namedItem('name').readOnly = view === 'expired';
    }
    if (fields.namedItem('link')) fields.namedItem('link').checked = draftLink;
    if (model.busy) root.querySelectorAll('button,input').forEach(el => el.disabled = true);
    if (showMessage) status(model.message || (model.busy ? '處理中…' : ''), model.error);
    root.focus({preventScroll: true});
  }
  function go(next) {
    view = next;
    paint(false);
  }
  function send(type, data = {}) {
    pending = type;
    root.querySelectorAll('input[autocomplete$="-password"]').forEach(el => el.value = '');
    action(type, data);
  }
  function onSubmit(event) {
    event.preventDefault();
    if (model.busy || !['login', 'register', 'expired', 'change'].includes(view)) return;
    const fields = event.target.elements;
    const read = key => fields.namedItem(key)?.value || '';
    function invalid(key, message) {
      status(message, true);
      fields.namedItem(key).setAttribute('aria-invalid', 'true');
      fields.namedItem(key).focus();
    }
    const name = read('name').trim(), password = read('password'), oldPassword = read('oldPassword');
    if (view !== 'change' && !/^[a-zA-Z0-9_]{3,24}$/.test(name))
      return invalid('name', '登入名稱須有 3–24 個字元，只限英文字母、數字及底線。');
    if (view === 'change' && !oldPassword) return invalid('oldPassword', '請輸入現有密碼。');
    if (password.length < 8 || password.length > 64 || !password.trim()) return invalid('password', '密碼須有 8–64 個字元。');
    if (!password.trim() || /[\u0000-\u001f]/.test(password))
      return invalid('password', '密碼不可只含空格，亦不可含有控制字元。');
    if ((view === 'change' || view === 'register') && read('confirm') !== password)
      return invalid('confirm', '兩次輸入的密碼不相同。');
    if (view === 'change') return send('change', {oldPassword, password});
    draftName = name;
    if (view === 'register') return send('register', {name, password, link: !!fields.namedItem('link')?.checked});
    send('login', {name, password});
  }
  function onClick(event) {
    event.stopPropagation();
    const button = event.target.closest('button[data-d93]');
    if (!button || model.busy) return;
    const key = button.dataset.d93;
    if (button.type === 'submit') return;
    switch (key) {
      case 'reveal': {
        const input = button.previousElementSibling;
        const visible = input.type === 'text';
        input.type = visible ? 'password' : 'text';
        button.setAttribute('aria-pressed', String(!visible));
        button.setAttribute('aria-label', (visible ? '顯示' : '隱藏') + input.labels[0].textContent);
        return;
      }
      case 'close': action('close'); return;
      case 'cancel': back(); return;
      case 'confirm': send(view); return;
      case 'sync': send(key); return;
      case 'loginTab': case 'registerTab': case 'changeTab':
        if (view !== key.slice(0, -3)) go(key.slice(0, -3));
        return;
      case 'logout': case 'link': case 'local': case 'remote': go(key);
    }
  }
  function onKey(event) {
    event.stopPropagation();
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      back();
    }
    if (event.key === 'Tab') {
      const focusable = root.querySelectorAll('button:enabled,input:enabled');
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (!first || (event.shiftKey ? [root, first] : [last]).includes(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }
  }
  // Safari's keyboard reduces the visual viewport. On the rotated stage
  // this clips the right edge rather than the bottom of the form.
  function fit() {
    if (!root) return;
    const game = root.parentElement, box = game.getBoundingClientRect(), vp = window.visualViewport;
    const turn = game.classList.contains('turn');
    const x = Math.max(0, (vp?.offsetLeft || 0) - box.left), y = Math.max(0, (vp?.offsetTop || 0) - box.top);
    const w = Math.min(box.width - x, vp?.width || box.width), h = Math.min(box.height - y, vp?.height || box.height);
    const width = turn ? h : w, height = turn ? w : h;
    Object.assign(root.style, {
      left: (turn ? y : x) + 'px', top: (turn ? Math.max(0, box.width - x - w) : y) + 'px',
      width: width + 'px', height: height + 'px'
    });
    root.classList.toggle('d93Narrow', width < 540);
    root.classList.toggle('d93Short', height < 342);
    root.classList.toggle('d93Typing', height < 275 || (width < 540 && height < 405));
    root.classList.toggle('d93WideKeys', height < 275 && width >= 680);
    if (root.contains(document.activeElement) && document.activeElement.nodeName === 'INPUT')
      document.activeElement.scrollIntoView({block: 'nearest', inline: 'nearest'});
  }
  function mount() {
    window.NightSaveBridge93?.setOpen(true);
    oldFocus = document.activeElement;
    root = document.createElement('section');
    root.id = 'driver93';
    root.tabIndex = -1;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'd93Title');
    document.getElementById('game').appendChild(root);
    root.addEventListener('click', onClick);
    root.addEventListener('submit', onSubmit);
    root.addEventListener('keydown', onKey);
    root.addEventListener('input', event => {
      const field = event.target;
      if (field.name === 'name') draftName = field.value;
      if (field.name === 'link') draftLink = field.checked;
      field.removeAttribute('aria-invalid');
      status('', false);
    });
    for (const type of ['pointerdown', 'pointerup', 'touchstart', 'touchmove', 'touchend', 'keyup'])
      root.addEventListener(type, event => event.stopPropagation());
    window.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('scroll', fit);
    fit();
  }
  function render(data, callback) {
    if (!root) mount();
    if (data.mode !== model?.mode || !view || (!data.busy && !data.error && pending)) {
      view = screens[data.mode] || 'login';
      draftLink = false;
    }
    if (data.mode !== 'auth') draftName = '';
    if (!data.busy) pending = '';
    model = data;
    action = callback;
    paint(true);
  }
  function close() {
    if (!root) return;
    window.removeEventListener('resize', fit);
    window.visualViewport?.removeEventListener('resize', fit);
    window.visualViewport?.removeEventListener('scroll', fit);
    root.remove();
    window.NightSaveBridge93?.setOpen(false);
    root = model = view = action = pending = null;
    draftName = '';
    draftLink = false;
    if (oldFocus?.isConnected) oldFocus.focus({preventScroll: true});
    oldFocus = null;
  }
  function back() {
    if (!root) return false;
    if (model.busy) return true;
    const main = screens[model.mode] || 'login';
    if (view !== main) go(main);
    else action('close');
    return true;
  }
  window.NightDriver93 = {render, close, isOpen: () => !!root, back};
})();
