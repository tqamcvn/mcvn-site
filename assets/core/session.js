/* Phiên đăng nhập và quyền truy cập, dùng chung cho mọi trang.
   Trang cần bảo vệ: thêm class "tqa-locked" vào <html>, rồi gọi TQA.guard({...}). */
(function () {
  'use strict';
  var config = window.TQA_CONFIG;
  var SIGNAL = 'tqa_dataset_signout', RETURN = 'tqa_return_to';

  // Không cho trang lạ nhúng portal vào khung để lừa bấm nút.
  var embedded = window.top !== window.self;
  if (embedded) {
    var trusted = false;
    try { trusted = window.top.location.origin === window.location.origin; } catch (_) {}
    if (!trusted) {
      document.documentElement.style.setProperty('display', 'none', 'important');
      throw new Error('TQA: trang không được phép hiển thị trong khung của website khác.');
    }
  }

  var client = null;
  function getClient() {
    if (client) return client;
    if (!window.supabase || !window.supabase.createClient) throw new Error('Chưa tải được dịch vụ đăng nhập.');
    client = window.supabase.createClient(config.supabaseUrl, config.supabaseKey, {
      // detectSessionInUrl: tắt để không ai gài phiên đăng nhập của họ qua đường link.
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: config.storageKey }
    });
    return client;
  }

  /* Trả về { state, me }:
     signed_out | denied | change_password | ok | offline */
  async function whoami() {
    var session;
    try {
      var result = await getClient().auth.getSession();
      if (result.error) return { state: isTemporary(result.error) ? 'offline' : 'signed_out' };
      session = result.data.session;
    } catch (_) { return { state: 'offline' }; }
    if (!session) return { state: 'signed_out' };
    var response;
    try { response = await getClient().rpc('portal_me'); }
    catch (_) { return { state: 'offline' }; }
    if (response.error) return { state: response.status === 401 ? 'signed_out' : 'offline' };
    var me = response.data;
    if (!me) { await clearSession(); return { state: 'signed_out' }; }  // phiên đã bị thu hồi
    if (!me.active) return { state: 'denied', me: me };
    if (me.must_change_password) return { state: 'change_password', me: me };
    return { state: 'ok', me: me };
  }
  function isTemporary(error) {
    return error.name === 'AuthRetryableFetchError' || !error.status || error.status >= 500 || error.status === 429;
  }

  async function clearSession() {
    try { await getClient().auth.signOut({ scope: 'local' }); } catch (_) {}
    try { localStorage.removeItem(config.storageKey); } catch (_) {}
  }
  async function signOut() {
    purge();
    await clearSession();
    try { localStorage.setItem(SIGNAL, Date.now() + ':' + Math.random()); } catch (_) {}
    leave('/');
  }
  function leave(path) {
    var target = embedded ? window.top : window;
    target.location.replace(path);
  }

  /* Mở khóa trang khi đủ quyền; nếu không thì đưa về đúng chỗ. Trả về thông tin người dùng hoặc null. */
  async function guard(options) {
    options = options || {};
    var result = await whoami();
    if (result.state === 'offline') { unlock(); retryDialog(); return null; }
    if (result.state === 'signed_out' || result.state === 'change_password') {
      if (options.comeBack) { try { sessionStorage.setItem(RETURN, location.pathname + location.search); } catch (_) {} }
      leave('/'); return null;
    }
    if (result.state === 'denied') { leave('/?access=error'); return null; }
    if ((options.managerOnly && !result.me.is_manager) || (options.qaOnly && !isQa(result.me))) {
      unlock(); notAllowed(); return null;
    }
    unlock();
    return result.me;
  }
  // Chỉ nhận đường dẫn trong chính portal, để không ai lợi dụng trang đăng nhập mà chuyển người dùng đi nơi khác.
  function returnPath() {
    var path = null;
    try { path = sessionStorage.getItem(RETURN); sessionStorage.removeItem(RETURN); } catch (_) {}
    return path && /^\/form-an-danh\/bang-chung\/\?ma=[0-9a-f-]{36}$/i.test(path) ? path : '/dashboard.html';
  }
  function unlock() { document.documentElement.classList.remove('tqa-locked'); }
  function isQa(me) { return /qa/i.test(me.role) || me.role === 'Trainer'; }

  function dialog(id, title, text, action, run) {
    var old = document.getElementById(id);
    if (old) return old;
    var box = document.createElement('dialog');
    box.id = id; box.className = 'tqa-dialog'; box.setAttribute('aria-labelledby', id + '-title');
    var h = document.createElement('h2'); h.id = id + '-title'; h.textContent = title;
    var p = document.createElement('p'); p.textContent = text;
    var b = document.createElement('button'); b.type = 'button'; b.textContent = action; b.addEventListener('click', run);
    box.addEventListener('cancel', function (event) { event.preventDefault(); });
    box.append(h, p, b); document.body.appendChild(box); box.showModal();
    return box;
  }
  function retryDialog() {
    dialog('tqa-retry', 'Mất kết nối', 'Chưa kiểm tra được phiên đăng nhập. Bạn vẫn đang đăng nhập, chỉ cần thử lại khi mạng ổn định.', 'Thử lại', function () { location.reload(); });
  }
  function notAllowed() {
    dialog('tqa-forbidden', 'Trang này dành cho nhóm khác', 'Tài khoản của bạn không có quyền mở trang này. Nếu cần dùng, bạn nhắn MNG QA để được cấp quyền.', 'Về trang chủ', function () { leave('/dashboard.html'); });
  }

  function passwordProblem(value) {
    if (value.length < config.passwordMin) return 'Mật khẩu cần ít nhất ' + config.passwordMin + ' ký tự.';
    if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) return 'Mật khẩu cần có cả chữ và số.';
    return '';
  }
  function passwordError(error) {
    var code = (error && error.code) || '';
    if (code === 'same_password') return 'Mật khẩu mới phải khác mật khẩu đang dùng.';
    if (code === 'weak_password') return 'Mật khẩu dễ đoán. Bạn dùng ít nhất ' + config.passwordMin + ' ký tự, có cả chữ và số.';
    if (code === 'session_not_found' || code === 'session_expired') return 'Phiên đăng nhập đã hết. Bạn đăng nhập lại rồi đổi mật khẩu.';
    if (error && error.status === 429) return 'Bạn thao tác hơi nhanh. Đợi một phút rồi thử lại.';
    return 'Chưa lưu được mật khẩu. Kiểm tra mạng rồi thử lại.';
  }

  /* Xóa dữ liệu của các báo cáo đã gỡ còn sót trong trình duyệt. Giữ tùy chọn và bản nháp. */
  function purge() {
    var stale = /^(hc-data|tqa_csat|csat_dashboard_cache_v2|repeat_data_cache_v1|tqa_my_csat.*|csp:filters:.*|tqa\.fb\.seen\..*)$/;
    ['localStorage', 'sessionStorage'].forEach(function (kind) {
      try {
        var storage = window[kind], keys = [];
        for (var i = 0; i < storage.length; i++) keys.push(storage.key(i));
        keys.forEach(function (key) { if (stale.test(key || '')) storage.removeItem(key); });
      } catch (_) {}
    });
    try { indexedDB.deleteDatabase('csat_dashboard'); } catch (_) {}
  }

  // Đăng xuất ở một tab thì mọi tab cùng thoát.
  window.addEventListener('storage', function (event) {
    if (location.pathname === '/') return;
    if (event.key === SIGNAL || (event.key === config.storageKey && !event.newValue)) leave('/');
  });
  // Nút Back không được hiện lại trang của người vừa đăng xuất.
  window.addEventListener('pageshow', function (event) { if (event.persisted) location.reload(); });

  purge();
  window.TQA = {
    config: config, embedded: embedded, client: getClient, whoami: whoami, guard: guard, unlock: unlock, isQa: isQa,
    clearSession: clearSession, signOut: signOut, leave: leave, returnPath: returnPath, retryDialog: retryDialog,
    passwordProblem: passwordProblem, passwordError: passwordError
  };
})();
