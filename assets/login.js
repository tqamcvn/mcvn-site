/* Trang đăng nhập: đăng nhập bằng mật khẩu và đặt mật khẩu riêng khi đang dùng mật khẩu được cấp. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var PANELS = ['busy', 'login-form', 'password-form'];

  function show(id, label) {
    PANELS.forEach(function (panel) { $(panel).hidden = panel !== id; });
    if (label) $('busy-label').textContent = label;
  }
  function fail(id, text) { $(id).textContent = text; }

  function decorate() {
    var palettes = [
      ['#c94c46', '#fff5dc', '#11263d', '#eeeee5', '#c4453f'],
      ['#2f6d61', '#f5f0d8', '#142f35', '#e8ede5', '#287465'],
      ['#75599b', '#fff3df', '#26243e', '#eeeaf0', '#785794'],
      ['#a94f36', '#fff5de', '#262d3b', '#f2ece2', '#b04f36'],
      ['#3a6694', '#f5f1d9', '#172b44', '#e9edf2', '#3e6c9f'],
      ['#90495f', '#fff1df', '#302638', '#f2e9e9', '#a14e6b']
    ];
    var messages = [
      ['Cùng một team, cùng nhau tỏa sáng.', 'Một chút tập trung, một chút niềm vui. Mình cùng bắt đầu ngày mới nhé!'],
      ['Sẵn sàng cất cánh cùng team chưa?', 'Thắt dây an toàn, mang theo nụ cười. Hôm nay mình cùng làm thật tốt nhé!'],
      ['Việc khó có team. Ngày vui có bạn.', 'Thêm một người đồng đội, thêm một lý do để hôm nay thật tuyệt.'],
      ['Một chút chỉn chu. Một ngày rực rỡ.', 'Từng chi tiết nhỏ làm nên trải nghiệm lớn. Cùng nhau chăm chút nhé!'],
      ['Chào đồng đội, lên chuyến thôi!', 'Hành trình hôm nay vui hơn khi có bạn. Team mình cùng tiến nhé!'],
      ['Mang năng lượng tốt, đón điều thật vui.', 'Hít thở một chút, mỉm cười một chút. Bạn đã sẵn sàng rồi đó!'],
      ['Mỗi ngày một bước, cả team tiến xa.', 'Không cần hoàn hảo ngay. Chỉ cần mình cùng nhau tốt hơn mỗi ngày.'],
      ['Cà phê đã có. Đồng đội đã đây.', 'Nạp một chút năng lượng, thêm một chút yêu nghề. Bắt đầu thôi nào!']
    ];
    var palette = palettes[Math.floor(Math.random() * palettes.length)];
    ['--scene', '--scene-ink', '--panel', '--page', '--button'].forEach(function (key, i) { document.documentElement.style.setProperty(key, palette[i]); });
    var message = messages[Math.floor(Math.random() * messages.length)];
    $('welcome-title').textContent = message[0];
    $('welcome-caption').textContent = message[1];
  }

  /* Đưa người dùng tới đúng màn theo trạng thái tài khoản. */
  async function route(afterLogin) {
    var result = await window.TQA.whoami();
    if (result.state === 'ok') { show('busy', 'Đã đăng nhập. Đang mở portal…'); location.replace(window.TQA.returnPath()); return; }
    if (result.state === 'change_password') { $('password-user').value = result.me.email; show('password-form'); $('new-password').focus(); return; }
    if (result.state === 'denied') { await window.TQA.clearSession(); showLogin('Tài khoản này chưa được cấp quyền hoặc đã tắt. Bạn nhắn MNG QA để được hỗ trợ.'); return; }
    if (result.state === 'offline') { showLogin(''); window.TQA.retryDialog(); return; }
    showLogin(afterLogin ? 'Chưa mở được phiên đăng nhập. Bạn thử lại nhé.' : '');
  }
  function showLogin(text) {
    show('login-form'); fail('login-error', text || '');
    if (window.matchMedia('(min-width: 681px)').matches) $($('email').value ? 'password' : 'email').focus();
  }

  function loginError(error) {
    if (error.status === 429) return 'Bạn đã thử quá nhiều lần. Đợi 5 phút rồi thử lại.';
    if (error.code === 'invalid_credentials' || error.status === 400) return 'Email hoặc mật khẩu chưa đúng. Nếu quên mật khẩu, bạn nhắn MNG QA để nhận mật khẩu tạm.';
    if (error.code === 'user_banned' || error.status === 403) return 'Tài khoản này đang bị khóa. Bạn nhắn MNG QA để được hỗ trợ.';
    return 'Chưa kết nối được dịch vụ đăng nhập. Kiểm tra mạng rồi thử lại.';
  }

  async function login(event) {
    event.preventDefault();
    var email = $('email').value.trim().toLowerCase(), password = $('password').value;
    fail('login-error', '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { fail('login-error', 'Nhập email công ty của bạn, ví dụ ten.ban@shopeemobile-external.com.'); $('email').focus(); return; }
    if (!password) { fail('login-error', 'Nhập mật khẩu để tiếp tục.'); $('password').focus(); return; }
    show('busy', 'Đang đăng nhập…');
    var result;
    try { result = await window.TQA.client().auth.signInWithPassword({ email: email, password: password }); }
    catch (error) { result = { error: error }; }
    if (result.error) { showLogin(loginError(result.error)); $('password').select(); return; }
    $('password').value = '';
    await route(true);
  }

  function checkRules() {
    var value = $('new-password').value;
    document.querySelector('[data-rule="length"]').classList.toggle('met', value.length >= window.TQA_CONFIG.passwordMin);
    document.querySelector('[data-rule="mix"]').classList.toggle('met', /[A-Za-z]/.test(value) && /[0-9]/.test(value));
  }
  async function savePassword(event) {
    event.preventDefault();
    var value = $('new-password').value, problem = window.TQA.passwordProblem(value);
    fail('password-error', '');
    if (problem) { fail('password-error', problem); $('new-password').focus(); return; }
    if (value !== $('confirm-password').value) { fail('password-error', 'Hai ô mật khẩu chưa khớp.'); $('confirm-password').focus(); return; }
    $('password-btn').disabled = true; $('password-btn').textContent = 'Đang lưu…';
    var result;
    try { result = await window.TQA.client().auth.updateUser({ password: value, data: { password_set: true } }); }
    catch (error) { result = { error: error }; }
    $('password-btn').disabled = false; $('password-btn').textContent = 'Lưu và vào portal';
    if (result.error) { fail('password-error', window.TQA.passwordError(result.error)); return; }
    $('new-password').value = $('confirm-password').value = '';
    show('busy', 'Đã lưu. Đang mở portal…');
    await route(true);
  }

  document.addEventListener('DOMContentLoaded', async function () {
    decorate();
    $('login-form').addEventListener('submit', login);
    $('password-form').addEventListener('submit', savePassword);
    $('new-password').addEventListener('input', checkRules);
    $('password-cancel').addEventListener('click', async function () { await window.TQA.clearSession(); showLogin(''); });
    document.querySelectorAll('[data-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        var input = $(button.dataset.toggle), reveal = input.type === 'password';
        input.type = reveal ? 'text' : 'password';
        button.textContent = reveal ? 'Ẩn' : 'Hiện';
        button.setAttribute('aria-pressed', String(reveal));
        input.focus();
      });
    });
    var blocked = new URLSearchParams(location.search).get('access') === 'error';
    if (location.search || location.hash) history.replaceState(null, '', location.pathname);
    if (blocked) { await window.TQA.clearSession(); showLogin('Tài khoản này chưa được cấp quyền hoặc đã tắt. Bạn nhắn MNG QA để được hỗ trợ.'); return; }
    await route(false);
  });
})();
