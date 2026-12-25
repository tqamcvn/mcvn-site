/* Dashboard: điều hướng, khung công cụ, cài đặt cá nhân, thông báo Feedback. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var LANG_KEY = 'tqa_lang', THEME_KEY = 'tqa_theme', SIDEBAR_KEY = 'tqa_sb_collapsed', MINI_POS_KEY = 'tqa_myspace_mini_pos';
  // Công cụ có hiện "ai đang xem". Form ẩn danh KHÔNG được có trong danh sách này.
  var SHOW_VIEWERS = ['my-space', 'shortlink', 'feedback', 'user-setup'];
  var me = null;

  function read(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function write(key, value) { try { localStorage.setItem(key, value); } catch (_) {} }

  /* ---- Ngôn ngữ ---- */
  var TEXT = {
    vi: {
      home: 'Trang chủ', tools: 'Công cụ', userSetup: 'Quản lý tài khoản', anonymousForm: 'Form ẩn danh', sendFeedback: 'Gửi feedback', personalSettings: 'Cài đặt cá nhân',
      settings: 'Cài đặt', accountSettings: 'Cài đặt tài khoản', interface: 'Giao diện', interfaceDesc: 'Chọn ngôn ngữ và chế độ hiển thị phù hợp với bạn.',
      language: 'Ngôn ngữ', languageDesc: 'Áp dụng cho dashboard và thanh menu.', appearance: 'Chế độ hiển thị', appearanceDesc: 'Đồng bộ giao diện sáng/tối với các tool.', light: 'Sáng', dark: 'Tối',
      companion: 'Bạn đồng hành', companionDesc: 'Chọn người bạn nhỏ bên cạnh bạn. Đổi ngay khi chọn và tự lưu trên trình duyệt này.',
      mascot_lantern: 'Đèn nhỏ', mascot_raccoon: 'Gấu mèo', mascot_fox: 'Cáo nhỏ', mascot_sloth: 'Bạn lười', mascot_bunny: 'Thỏ nhỏ', mascot_sheep: 'Cừu nhỏ', mascot_wizard: 'Phù thủy', mascot_cube: 'Robot Cube', mascot_pug: 'Cún Pug', mascot_glasses: 'Bạn kính', mascot_ballerina: 'Ballerina', mascot_cap: 'Bạn mũ đỏ', mascot_kamran: 'Kamran', mascot_hamster: 'Hamster', mascot_skater: 'Skater',
      profile: 'Hồ sơ', profileDesc: 'Đổi ảnh đại diện và tên hiển thị của bạn.', changeAvatar: 'Đổi ảnh đại diện', squareImage: 'Ảnh vuông là đẹp nhất.', displayName: 'Tên hiển thị', saveProfile: 'Lưu hồ sơ',
      changePassword: 'Đổi mật khẩu', passwordDesc: 'Mật khẩu của riêng bạn, ít nhất 8 ký tự, có cả chữ và số. Đổi xong, các thiết bị khác tự đăng xuất.', passwordHint: 'Ít nhất 8 ký tự, có chữ và số', newPassword: 'Mật khẩu mới', confirmPassword: 'Nhập lại mật khẩu', savePassword: 'Lưu mật khẩu',
      reload: 'Tải lại', openNewTab: 'Mở tab mới', openSettings: 'Mở cài đặt tài khoản', logout: 'Đăng xuất', collapse: 'Thu gọn thanh menu', expand: 'Mở rộng thanh menu',
      passwordMismatch: 'Hai ô mật khẩu chưa khớp.', saving: 'Đang lưu…', passwordSaved: 'Đã đổi mật khẩu.', enterName: 'Nhập tên hiển thị.', profileSaved: 'Đã lưu hồ sơ.',
      chooseImage: 'Chọn ảnh PNG, JPG hoặc WebP.', processingImage: 'Đang xử lý ảnh…', avatarSaved: 'Đã cập nhật ảnh đại diện.', imageUnreadable: 'Không đọc được ảnh này. Bạn thử ảnh khác nhé.', saveFailed: 'Chưa lưu được. Kiểm tra mạng rồi thử lại.', unread: ' thông báo Feedback chưa đọc',
      hintMySpace: 'Ghi chú, bảng vẽ, hẹn giờ tập trung', hintFeedback: 'Báo lỗi hoặc góp ý cho portal', hintForm: 'Kể chuyện chưa ổn, không cần để tên', hintShortlink: 'Rút gọn link, tạo mã QR', hintSettings: 'Ảnh, mật khẩu, giao diện', hintUnread: '{n} thông báo mới dành cho bạn'
    },
    en: {
      home: 'Home', tools: 'Tools', userSetup: 'Accounts', anonymousForm: 'Anonymous Form', sendFeedback: 'Send feedback', personalSettings: 'Personal settings',
      settings: 'Settings', accountSettings: 'Account Settings', interface: 'Appearance', interfaceDesc: 'Choose your preferred language and display mode.',
      language: 'Language', languageDesc: 'Applies to the dashboard and sidebar.', appearance: 'Display mode', appearanceDesc: 'Sync light/dark mode with embedded tools.', light: 'Light', dark: 'Dark',
      companion: 'Companion', companionDesc: 'Choose your little companion. Changes apply instantly and are saved in this browser.',
      mascot_lantern: 'Lantern', mascot_raccoon: 'Raccoon', mascot_fox: 'Fox', mascot_sloth: 'Sloth', mascot_bunny: 'Bunny', mascot_sheep: 'Sheep', mascot_wizard: 'Wizard', mascot_cube: 'Cube Robot', mascot_pug: 'Pug', mascot_glasses: 'Glasses', mascot_ballerina: 'Ballerina', mascot_cap: 'Red Cap', mascot_kamran: 'Kamran', mascot_hamster: 'Hamster', mascot_skater: 'Skater',
      profile: 'Profile', profileDesc: 'Change your avatar and display name.', changeAvatar: 'Change avatar', squareImage: 'Square images work best.', displayName: 'Display name', saveProfile: 'Save profile',
      changePassword: 'Change password', passwordDesc: 'Your own password: at least 8 characters with letters and numbers. Other devices are signed out after the change.', passwordHint: 'At least 8 characters, letters and numbers', newPassword: 'New password', confirmPassword: 'Confirm password', savePassword: 'Save password',
      reload: 'Reload', openNewTab: 'Open in new tab', openSettings: 'Open account settings', logout: 'Sign out', collapse: 'Collapse sidebar', expand: 'Expand sidebar',
      passwordMismatch: 'The passwords do not match.', saving: 'Saving…', passwordSaved: 'Password changed.', enterName: 'Enter a display name.', profileSaved: 'Profile saved.',
      chooseImage: 'Choose a PNG, JPG or WebP image.', processingImage: 'Processing image…', avatarSaved: 'Avatar updated.', imageUnreadable: 'This image could not be read. Try another one.', saveFailed: 'Not saved. Check your connection and try again.', unread: ' unread Feedback notifications',
      hintMySpace: 'Notes, boards, focus timer', hintFeedback: 'Report a bug or share an idea', hintForm: 'Speak up without giving your name', hintShortlink: 'Shorten links, make QR codes', hintSettings: 'Photo, password, appearance', hintUnread: 'New for you: {n}'
    }
  };
  function lang() { return read(LANG_KEY) === 'en' ? 'en' : 'vi'; }
  function t(key) { return TEXT[lang()][key] || TEXT.vi[key] || key; }
  function applyLanguage() {
    var current = lang();
    if (window.TQAI18N) window.TQAI18N.apply(current);
    document.documentElement.lang = current;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) { el.title = t(el.dataset.i18nTitle); });
    $('lang-vn').classList.toggle('active', current === 'vi');
    $('lang-en').classList.toggle('active', current === 'en');
    label(document.querySelector('.user-chip'), 'openSettings'); label($('logout-btn'), 'logout'); syncSidebarLabel();
    $('home-nav').title = t('home');
    [['form-nav', 'anonymousForm'], ['user-setup-nav', 'userSetup']].forEach(function (pair) { $(pair[0]).dataset.title = $(pair[0]).title = t(pair[1]); });
    setTitle(); renderQuote(); if (me) { renderPerson(); renderUnread(unread); }
    tellTool({ type: 'tqa-language', lang: current });
  }
  function label(el, key) { el.title = t(key); el.setAttribute('aria-label', t(key)); }

  /* ---- Người dùng ---- */
  function initials(name) {
    var parts = (name || '?').trim().split(/\s+/);
    return (parts[0].charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : '')).toUpperCase();
  }
  function fillAvatar(el) {
    el.textContent = initials(me.name);
    if (!me.avatar) return;
    var img = document.createElement('img');
    img.alt = ''; img.src = me.avatar;
    img.onerror = function () { el.textContent = initials(me.name); };
    el.replaceChildren(img);
  }
  function renderPerson() {
    $('hero-greeting').textContent = greeting();
    $('hero-name').textContent = me.name + (lang() === 'vi' ? ' ơi!' : '!');
    $('sidebar-name').textContent = me.name;
    ['hero-av', 'sidebar-av', 'profile-preview'].forEach(function (id) { fillAvatar($(id)); });
    if (document.activeElement !== $('profile-name')) $('profile-name').value = me.name;
  }
  function greeting() {
    var h = new Date().getHours(), en = lang() === 'en', pool;
    if (h >= 5 && h < 11) pool = en ? ['Good morning! Ready to crush today’s tasks?', 'A productive new day is waiting 💪', 'Coffee first, then let’s make it happen ☕'] : ['Sáng rồi nha, đã sẵn sàng "crush" mọi task chưa?', 'Chào buổi sáng! Một ngày năng suất đang chờ 💪', 'Sáng tươi rồi, nhâm nhi ly cà phê rồi chiến nào ☕'];
    else if (h >= 11 && h < 14) pool = en ? ['It’s lunchtime: recharge and keep going!', 'Take a short break and refuel 🍜'] : ['Trưa rồi, nạp năng lượng rồi chiến tiếp nha!', 'Giữa ngày rồi, nghỉ tay chút cho khỏe nhé 🍜'];
    else if (h >= 14 && h < 18) pool = en ? ['Keep the momentum going this afternoon!', 'Stay energized, you’ve got this 🔥'] : ['Chiều rồi, giữ nhịp chiến nốt nào!', 'Buổi chiều nhiều năng lượng nha 🔥'];
    else pool = en ? ['Wrap things up and get some well-earned rest 🌙', 'Good evening! Remember to take care of yourself ✨'] : ['Tối rồi, xong nốt rồi nghỉ ngơi nha 🌙', 'Chào buổi tối! Nhớ chăm sóc bản thân nữa nhé ✨'];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  var QUOTES = [
    ['Một mình chúng ta làm được rất ít; cùng nhau, chúng ta có thể làm được rất nhiều.', 'Alone we can do so little; together we can do so much.', 'Helen Keller'],
    ['Đến với nhau là khởi đầu, ở bên nhau là tiến bộ, làm việc cùng nhau là thành công.', 'Coming together is a beginning; keeping together is progress; working together is success.', 'Henry Ford'],
    ['Tài năng giúp thắng trận, nhưng tinh thần đồng đội và trí tuệ giúp giành chức vô địch.', 'Talent wins games, but teamwork and intelligence win championships.', 'Michael Jordan'],
    ['Những điều tuyệt vời trong công việc không do một người tạo nên, mà do cả một đội ngũ.', 'Great things in business are never done by one person. They are done by a team of people.', 'Steve Jobs'],
    ['Không ai trong chúng ta thông minh bằng tất cả chúng ta cộng lại.', 'None of us is as smart as all of us.', 'Ken Blanchard'],
    ['Sức mạnh của đội nằm ở mỗi thành viên; sức mạnh của mỗi thành viên nằm ở cả đội.', 'The strength of the team is each individual member. The strength of each member is the team.', 'Phil Jackson'],
    ['Đội ngũ không chỉ là những người làm việc cùng nhau, mà là những người tin tưởng nhau.', 'A team is not a group of people who work together. A team is a group of people who trust each other.', 'Simon Sinek'],
    ['Làm việc nhóm biến ước mơ thành hiện thực.', 'Teamwork makes the dream work.', 'John C. Maxwell'],
    ['Dù năng lực hiện tại ra sao, chính nỗ lực đánh thức năng lực ấy và biến nó thành thành tựu.', 'No matter what your ability is, effort is what ignites that ability and turns it into accomplishment.', 'Carol S. Dweck'],
    ['Không điều gì tự vận hành nếu bạn không bắt tay vào làm.', 'Nothing will work unless you do.', 'Maya Angelou'],
    ['Cách để bắt đầu là ngừng nói và bắt tay vào hành động.', 'The way to get started is to quit talking and begin doing.', 'Walt Disney'],
    ['Năng lượng và sự bền bỉ có thể chinh phục mọi thứ.', 'Energy and persistence conquer all things.', 'Benjamin Franklin'],
    ['Nơi sự tập trung hướng đến, năng lượng chảy về đó.', 'Where focus goes, energy flows.', 'Tony Robbins'],
    ['Hãy hành động như thể việc bạn làm tạo ra khác biệt, vì đúng là như vậy.', 'Act as if what you do makes a difference. It does.', 'William James'],
    ['Tư duy tích cực giúp bạn làm mọi việc tốt hơn tư duy tiêu cực.', 'Positive thinking will let you do everything better than negative thinking will.', 'Zig Ziglar'],
    ['Thành công là tổng của những nỗ lực nhỏ được lặp lại mỗi ngày.', 'Success is the sum of small efforts, repeated day in and day out.', 'Robert Collier'],
    ['Điều khó nhất là quyết định hành động; phần còn lại chỉ là sự bền bỉ.', 'The most difficult thing is the decision to act; the rest is merely tenacity.', 'Amelia Earhart'],
    ['Ta là những gì mình lặp lại mỗi ngày. Vì thế, sự xuất sắc là một thói quen.', 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', 'Will Durant']
  ];
  var quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  function renderQuote() { $('qt').textContent = '“' + quote[lang() === 'en' ? 1 : 0] + '”'; $('qa').textContent = '— ' + quote[2]; }

  /* ---- Điều hướng ---- */
  var hero = document.querySelector('.hero'), toolView = $('tool-view'), toolFrame = $('tool-frame'), spaceFrame = $('my-space-frame'), spaceSlot = $('my-space-slot'), settingsView = $('settings-view');
  var navItems = Array.from(document.querySelectorAll('.nav-item'));
  document.body.appendChild(spaceFrame); // ở ngay dưới body để khung nhạc nổi không bị ẩn theo màn hình cha

  function keyOf(el) { return el.dataset.tool || el.dataset.view; }
  function active() { return document.querySelector('.nav-item.active'); }
  function allowed(el) { return !el.hidden && !(el.classList.contains('qa-only') && document.body.classList.contains('ops-view')); }
  function setTitle() {
    var item = active(), name = !item || item.dataset.view === 'home' ? t('home') : item.dataset.title;
    document.title = 'TQA MCVN — ' + name;
    if (item && item.dataset.tool) $('tool-title').textContent = name;
  }
  function withPreferences(src) {
    return src + (src.indexOf('?') > -1 ? '&' : '?') + 'theme=' + theme() + '&lang=' + lang() + '&v=' + window.TQA_CONFIG.version;
  }
  // location.replace: đổi trang trong khung mà không thêm bước vào lịch sử, để nút Back quay đúng mục trước đó.
  function load(frame, url) {
    frame.dataset.url = url;
    try { frame.contentWindow.location.replace(url); } catch (_) { frame.src = url; }
  }
  function tellTool(message) {
    var url = toolFrame.dataset.url;
    if (url && url !== 'about:blank') { try { toolFrame.contentWindow.postMessage(message, new URL(url, location.href).origin); } catch (_) {} }
    if (message.type === 'tqa-theme' && spaceFrame.dataset.url) { try { spaceFrame.contentWindow.postMessage(message, location.origin); } catch (_) {} }
  }
  function route() {
    var key; try { key = decodeURIComponent(location.hash.slice(1)) || 'home'; } catch (_) { key = 'home'; }
    if (key === 'settings') { history.replaceState(null, '', location.pathname); route(); openSettings(); return; }
    var target = navItems.find(function (el) { return keyOf(el) === key; });
    if (!target || !allowed(target)) target = $('home-nav');
    navItems.forEach(function (el) { el.classList.toggle('active', el === target); });
    closeSettings();
    if (target.dataset.tool) openTool(target); else openHome();
    setTitle();
  }
  function openHome() {
    window.TQAPresence.stop();
    toolView.classList.remove('visible'); load(toolFrame, 'about:blank');
    hero.style.display = ''; syncSpaceSidebar();
  }
  function openTool(item) {
    var key = item.dataset.tool, src = item.dataset.src;
    if (SHOW_VIEWERS.indexOf(key) > -1) window.TQAPresence.show(window.TQA.client(), me.id, key, $('tool-viewers')); else window.TQAPresence.stop();
    hero.style.display = 'none';
    if (key === 'my-space') {
      toolFrame.style.display = 'none'; load(toolFrame, 'about:blank');
      if (!spaceFrame.dataset.url) load(spaceFrame, new URL(withPreferences(src), location.href).href);
    } else {
      toolFrame.style.display = 'block'; toolFrame.title = item.dataset.title; load(toolFrame, new URL(withPreferences(src), location.href).href);
    }
    $('tool-newtab').href = withPreferences(src);
    toolView.classList.add('visible'); syncSpaceSidebar();
  }
  navItems.forEach(function (el) {
    el.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (location.hash === el.getAttribute('href')) { event.preventDefault(); route(); }
    });
  });
  window.addEventListener('hashchange', route);
  $('tool-reload').addEventListener('click', function () {
    var frame = inMySpace() ? spaceFrame : toolFrame, src = active().dataset.src;
    if (src) load(frame, new URL(withPreferences(src), location.href).href);
  });

  /* ---- Cài đặt ---- */
  var returnFocus = null;
  function openSettings() {
    if (settingsView.classList.contains('visible')) return;
    returnFocus = document.activeElement;
    settingsView.classList.add('visible'); document.body.classList.add('modal-open');
    setTimeout(function () { $('stg-close').focus(); }, 0);
  }
  function closeSettings() {
    if (!settingsView.classList.contains('visible')) return;
    settingsView.classList.remove('visible'); document.body.classList.remove('modal-open');
    if (returnFocus && returnFocus.focus) returnFocus.focus();
  }
  $('stg-close').addEventListener('click', closeSettings);
  $('home-settings').addEventListener('click', openSettings);
  settingsView.addEventListener('mousedown', function (event) { if (event.target === settingsView) closeSettings(); });
  settingsView.addEventListener('keydown', function (event) {
    if (event.key !== 'Tab') return; // giữ phím Tab trong hộp cài đặt
    var items = Array.from(settingsView.querySelectorAll('button, a[href], input, select, textarea')).filter(function (el) { return !el.disabled && el.getClientRects().length; });
    var first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape') closeSettings(); });
  var chip = document.querySelector('.user-chip');
  chip.addEventListener('click', openSettings);
  chip.addEventListener('keydown', function (event) { if (event.target === chip && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openSettings(); } });
  $('logout-btn').addEventListener('click', function (event) { event.stopPropagation(); logout(); });
  function logout() { window.TQAPresence.stop(); window.TQA.signOut(); }

  function note(id, text, kind) { var el = $(id); el.textContent = text; el.className = 'stg-msg' + (kind ? ' ' + kind : ''); }
  $('profile-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    var name = $('profile-name').value.trim();
    if (!name) { note('profile-msg', t('enterName'), 'err'); return; }
    note('profile-msg', t('saving'));
    var failed; try { failed = (await window.TQA.client().auth.updateUser({ data: { display_name: name } })).error; } catch (error) { failed = error; }
    if (failed) { note('profile-msg', t('saveFailed'), 'err'); return; }
    me.name = name; renderPerson(); note('profile-msg', t('profileSaved'), 'ok');
  });
  $('profile-file').addEventListener('change', async function () {
    var file = this.files[0]; this.value = '';
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { note('profile-msg', t('chooseImage'), 'err'); return; }
    note('profile-msg', t('processingImage'));
    var avatar; try { avatar = await squareJpeg(file, 160); } catch (_) { note('profile-msg', t('imageUnreadable'), 'err'); return; }
    var failed; try { failed = (await window.TQA.client().from('user_profiles').upsert({ user_id: me.id, avatar: avatar, updated_at: new Date().toISOString() })).error; } catch (error) { failed = error; }
    if (failed) { note('profile-msg', t('saveFailed'), 'err'); return; }
    me.avatar = avatar; renderPerson(); window.TQAPresence.forget(me.id); note('profile-msg', t('avatarSaved'), 'ok');
  });
  async function squareJpeg(file, size) {
    var image = await createImageBitmap(file), side = Math.min(image.width, image.height), canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    var context = canvas.getContext('2d'); context.fillStyle = '#fff'; context.fillRect(0, 0, size, size);
    context.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size);
    return canvas.toDataURL('image/jpeg', .85);
  }
  $('account-password-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    var value = $('set-np').value, problem = window.TQA.passwordProblem(value);
    if (problem) { note('set-msg', problem, 'err'); return; }
    if (value !== $('set-np2').value) { note('set-msg', t('passwordMismatch'), 'err'); return; }
    note('set-msg', t('saving'));
    var failed; try { failed = (await window.TQA.client().auth.updateUser({ password: value, data: { password_set: true } })).error; } catch (error) { failed = error; }
    if (failed) { note('set-msg', window.TQA.passwordError(failed), 'err'); return; }
    $('set-np').value = $('set-np2').value = ''; note('set-msg', t('passwordSaved'), 'ok');
  });

  /* ---- Sáng / tối ---- */
  function theme() { return read(THEME_KEY) === 'dark' ? 'dark' : 'light'; }
  function applyTheme() {
    var dark = theme() === 'dark';
    document.documentElement.classList.toggle('theme-dark', dark); document.body.classList.toggle('theme-dark', dark);
    $('theme-light').classList.toggle('active', !dark); $('theme-dark').classList.toggle('active', dark);
    tellTool({ type: 'tqa-theme', theme: theme() });
  }
  [['theme-light', 'light'], ['theme-dark', 'dark']].forEach(function (pair) { $(pair[0]).addEventListener('click', function () { write(THEME_KEY, pair[1]); applyTheme(); }); });
  [['lang-vn', 'vi'], ['lang-en', 'en']].forEach(function (pair) { $(pair[0]).addEventListener('click', function () { write(LANG_KEY, pair[1]); applyLanguage(); }); });

  /* ---- Thanh menu thu gọn ---- */
  var toggle = $('sb-toggle');
  function collapsed() { return document.body.classList.contains('sb-collapsed'); }
  function syncSidebarLabel() { label(toggle, collapsed() ? 'expand' : 'collapse'); }
  if (read(SIDEBAR_KEY) === '1') document.body.classList.add('sb-collapsed');
  toggle.addEventListener('click', function () {
    document.body.classList.toggle('sb-collapsed'); write(SIDEBAR_KEY, collapsed() ? '1' : '0'); syncSidebarLabel();
    if (!inMySpace()) return;
    sidebarBefore = null; // người dùng tự chọn thì giữ nguyên khi rời My Space
    if (!collapsed()) { try { spaceFrame.contentWindow.postMessage({ type: 'mcvn-sidebar', collapsed: false }, location.origin); } catch (_) {} }
  });

  /* ---- My Space: thanh của My Space và menu portal luân phiên; nhạc phát tiếp khi sang mục khác ---- */
  window.MCVN_MY_SPACE_API = 3; // My Space đọc số này để biết dashboard có hỗ trợ khung nhạc nổi không
  var sidebarBefore = null, music = false, mini = null, miniPlace = null, layoutQueued = false;
  function inMySpace() { var item = active(); return !!item && item.dataset.tool === 'my-space'; }
  function syncSpaceSidebar() {
    layoutSpace();
    if (inMySpace() && sidebarBefore == null) { sidebarBefore = collapsed(); document.body.classList.add('sb-collapsed'); }
    else if (!inMySpace() && sidebarBefore != null) { document.body.classList.toggle('sb-collapsed', sidebarBefore); sidebarBefore = null; }
    else return;
    syncSidebarLabel();
  }
  function miniSize() { return innerWidth <= 540 ? { w: 240, h: 172 } : { w: 300, h: 206 }; }
  function clampMini(x, y) { var s = miniSize(); return { x: Math.max(8, Math.min(innerWidth - s.w - 8, x)), y: Math.max(8, Math.min(innerHeight - s.h - 8, y)) }; }
  function miniPosition() {
    if (!miniPlace) { try { miniPlace = JSON.parse(read(MINI_POS_KEY) || 'null'); } catch (_) { miniPlace = null; } }
    var s = miniSize(), small = innerWidth <= 540;
    if (miniPlace && isFinite(miniPlace.x) && isFinite(miniPlace.y)) return clampMini(miniPlace.x, miniPlace.y);
    return clampMini(innerWidth - s.w - (small ? 10 : 170), innerHeight - s.h - (small ? 160 : 110));
  }
  function layoutSpace() {
    var open = inMySpace() && toolView.classList.contains('visible');
    spaceSlot.hidden = !open;
    var floating = !open && music && !!spaceFrame.dataset.url, css = '';
    if (open) { var box = spaceSlot.getBoundingClientRect(); css = 'left:' + box.left + 'px;top:' + box.top + 'px;width:' + box.width + 'px;height:' + box.height + 'px'; }
    else if (floating) { var place = miniPosition(); css = 'left:' + place.x + 'px;top:' + place.y + 'px'; }
    spaceFrame.classList.toggle('mini', floating); spaceFrame.hidden = !open && !floating;
    if (spaceFrame.dataset.layout !== css) { spaceFrame.dataset.layout = css; spaceFrame.style.cssText = css; }
    if (floating !== mini) { mini = floating; try { spaceFrame.contentWindow.postMessage({ type: 'mcvn-mini', on: floating }, location.origin); } catch (_) {} }
  }
  function queueLayout() { if (layoutQueued) return; layoutQueued = true; requestAnimationFrame(function () { layoutQueued = false; layoutSpace(); }); }
  if (window.ResizeObserver) new ResizeObserver(queueLayout).observe(spaceSlot);
  window.addEventListener('resize', queueLayout);
  document.addEventListener('transitionend', function (event) { if (event.target.matches && event.target.matches('.main, .sidebar')) queueLayout(); });
  spaceFrame.addEventListener('load', function () { mini = null; layoutSpace(); });

  window.addEventListener('message', function (event) {
    if (event.origin !== location.origin) return;
    var data = event.data || {};
    if (event.source === toolFrame.contentWindow && data.type === 'feedback-notifications-changed') { refreshUnread(); return; }
    if (event.source !== spaceFrame.contentWindow) return;
    if (data.type === 'my-space-rail' && data.expanded && !collapsed()) { document.body.classList.add('sb-collapsed'); syncSidebarLabel(); }
    if (data.type === 'my-space-focus') { showFocus(data); if (!!data.music !== music) { music = !!data.music; layoutSpace(); } }
    if (data.type === 'my-space-open') location.hash = 'my-space';
    if (data.type === 'my-space-drag' && spaceFrame.classList.contains('mini')) {
      if (data.reset) { try { localStorage.removeItem(MINI_POS_KEY); } catch (_) {} miniPlace = null; }
      else { var now = miniPosition(); miniPlace = clampMini(now.x + (+data.dx || 0), now.y + (+data.dy || 0)); if (data.end) write(MINI_POS_KEY, JSON.stringify(miniPlace)); }
      layoutSpace();
    }
  });
  function showFocus(data) {
    var badge = $('my-space-timer');
    if (data.running && typeof data.time === 'string') {
      if (!badge) { badge = document.createElement('span'); badge.id = 'my-space-timer'; badge.className = 'my-space-timer'; $('my-space-nav').appendChild(badge); }
      badge.textContent = data.time; badge.title = typeof data.mode === 'string' ? data.mode : '';
    } else if (badge) badge.remove();
    if (typeof data.notice !== 'string' || !data.notice) return;
    var old = $('my-space-toast'); if (old) old.remove();
    if (window.LanternCompanion && window.LanternCompanion.remind(data.notice)) return; // bạn đồng hành đã nhắc rồi
    if (inMySpace()) return;
    var toast = document.createElement('button'); toast.type = 'button'; toast.id = 'my-space-toast'; toast.className = 'my-space-toast';
    toast.textContent = 'My Space · ' + data.notice;
    toast.addEventListener('click', function () { location.hash = 'my-space'; toast.remove(); });
    document.body.appendChild(toast); setTimeout(function () { toast.remove(); }, 8000);
  }

  /* ---- Thông báo Feedback: một nguồn duy nhất, hỏi mỗi phút khi tab đang mở ---- */
  var unread = 0;
  function renderUnread(count) {
    var badge = $('feedback-unread');
    badge.hidden = !count; badge.textContent = count > 9 ? '9+' : String(count || '');
    if (count) badge.setAttribute('aria-label', count + t('unread')); else badge.removeAttribute('aria-label');
    unread = count; $('hint-feedback').textContent = count ? t('hintUnread').replace('{n}', count) : t('hintFeedback'); $('hint-feedback').classList.toggle('has-news', !!count);
  }
  async function refreshUnread() {
    if (document.hidden || !me) return;
    try {
      var result = await window.TQA.client().from('feedback_notifications').select('id', { count: 'exact', head: true }).is('read_at', null);
      if (!result.error) renderUnread(result.count || 0);
    } catch (_) {}
  }

  document.addEventListener('DOMContentLoaded', async function () {
    applyTheme(); applyLanguage();
    me = await window.TQA.guard();
    if (!me) return;
    if (!window.TQA.isQa(me)) document.body.classList.add('ops-view');
    $('user-setup-nav').hidden = !me.is_manager;
    $('password-user').value = me.email;
    renderPerson(); renderUnread(me.unread); route();
    setInterval(refreshUnread, 60000);
    document.addEventListener('visibilitychange', refreshUnread);
    window.TQADashboard = { logout: logout };
    try { await window.TQAInternalNotice(window.TQA.client(), me); } catch (error) { console.error(error); }
    document.documentElement.dataset.tqaReady = '1';
    window.dispatchEvent(new Event('tqa:ready'));
  });
})();
