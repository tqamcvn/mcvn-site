/* Quản lý tài khoản (chỉ MNG QA). Quyền thật do database kiểm tra; phần ẩn/mờ nút ở đây chỉ để đỡ bấm nhầm. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var ROLES = ['Member', 'OM', 'Assistant OM', 'Supervisor', 'Teamlead', 'Senior Support', 'Senior', 'TQA', 'Senior TQA', 'TL TQA', 'Acting TL TQA', 'Sup TQA', 'Trainer'];
  var RANK = { 'sup tqa': 30, 'tl tqa': 20, 'acting tl tqa': 20, 'senior tqa': 10 };
  var STATE = { ready: 'Đã có mật khẩu', temporary: 'Đang dùng mật khẩu tạm', must_change: 'Chờ đổi mật khẩu', never_used: 'Chưa vào lần nào', needs_password: 'Chưa có mật khẩu' };
  var EMAIL = /^[a-z0-9._%+\-]+@(shopeemobile-external\.com|shopee\.com)$/;
  var me, db, users = [], selected = new Set(), editing = null, issueFor = [];

  var params = new URLSearchParams(location.search);
  document.documentElement.classList.toggle('dark', params.get('theme') === 'dark');
  window.addEventListener('message', function (event) {
    if (event.origin === location.origin && event.data && event.data.type === 'tqa-theme') document.documentElement.classList.toggle('dark', event.data.theme === 'dark');
  });

  function el(tag, className, text) { var node = document.createElement(tag); if (className) node.className = className; if (text != null) node.textContent = text; return node; }
  function rank(role) { return RANK[(role || '').trim().toLowerCase()] || 0; }
  function say(text, bad) { $('message').textContent = text; $('message').classList.toggle('error', !!bad); }
  function explain(error) {
    var text = (error && error.message) || '';
    if (error && error.code === '42501') return 'Tài khoản của bạn không còn quyền MNG. Tải lại trang để kiểm tra.';
    if (/Email already exists/.test(text)) return 'Email này đã có trong danh sách.';
    if (/own manager access/.test(text)) return 'Bạn không tự gỡ quyền quản lý của mình được.';
    if (/[À-ỹ]/.test(text)) return text; // câu tiếng Việt do database trả về
    return 'Chưa lưu được. Kiểm tra mạng rồi thử lại.';
  }
  async function rpc(name, args) { var result = await db.rpc(name, args); if (result.error) throw result.error; return result.data || []; }

  /* ---- Danh sách ---- */
  function byEmail(rows, key) { return new Map(rows.map(function (row) { return [row.email.toLowerCase(), row[key]]; })); }
  async function load() {
    $('refresh').disabled = true;
    try {
      var data = await Promise.all([rpc('user_setup_list'), rpc('user_setup_account_states'), rpc('user_setup_last_sign_ins'), rpc('user_setup_avatars')]);
      var states = byEmail(data[1], 'state'), signIns = byEmail(data[2], 'last_sign_in_at'), avatars = byEmail(data[3], 'avatar_url');
      users = data[0].map(function (user) {
        var mail = user.email.toLowerCase();
        return Object.assign({}, user, { email: mail, state: states.get(mail) || 'needs_password', last: signIns.get(mail) || null, avatar: avatars.get(mail) || '' });
      }).sort(function (a, b) { return Number(b.active) - Number(a.active) || rank(b.role) - rank(a.role) || (a.full_name || a.email).localeCompare(b.full_name || b.email, 'vi'); });
      selected.forEach(function (mail) { if (!users.some(function (user) { return user.email === mail; })) selected.delete(mail); });
      ['add', 'bulk', 'export'].forEach(function (id) { $(id).disabled = false; });
      $('workspace').hidden = false; render(); return true;
    } catch (error) { say(explain(error), true); return false; }
    finally { $('refresh').disabled = false; }
  }
  function filtered() {
    var term = $('search').value.trim().toLowerCase(), role = $('role-filter').value, status = $('status-filter').value;
    return users.filter(function (user) {
      if (term && (user.email + ' ' + (user.full_name || '')).toLowerCase().indexOf(term) < 0) return false;
      if (role && user.role !== role) return false;
      if (status === 'on') return user.active;
      if (status === 'off') return !user.active;
      return !status || (user.active && user.state === status);
    });
  }
  function whyNoPassword(user) {
    if (user.email === me.email) return 'Đổi mật khẩu của chính bạn trong Cài đặt';
    if (!user.active) return 'Bật tài khoản trước khi cấp mật khẩu';
    if (rank(user.role) >= rank(me.role)) return 'Tài khoản ngang hoặc cao hơn cấp của bạn';
    return '';
  }
  function when(value) { return value ? new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(value)) : 'Chưa đăng nhập'; }
  function render() {
    var list = filtered(), body = $('rows'); body.replaceChildren();
    list.forEach(function (user) {
      var row = el('tr', user.active ? '' : 'off'), name = user.full_name || user.email.split('@')[0];
      var check = el('td', 'check'), box = el('input'); box.type = 'checkbox'; box.checked = selected.has(user.email); box.setAttribute('aria-label', 'Chọn ' + name);
      box.addEventListener('change', function () { if (box.checked) selected.add(user.email); else selected.delete(user.email); renderSelection(); }); check.append(box);
      var account = el('div', 'account'), avatar = el('div', 'avatar', name.split(/\s+/).map(function (word) { return word[0]; }).slice(-2).join('').toUpperCase()), who = el('div', 'who');
      if (/^data:image\/(png|jpeg|webp);base64,/.test(user.avatar)) { var letters = avatar.textContent, img = el('img'); img.alt = ''; img.onerror = function () { avatar.textContent = letters; }; img.src = user.avatar; avatar.replaceChildren(img); }
      who.append(el('strong', '', name), el('span', '', user.email), el('span', '', user.role + ' · ' + (user.team || 'MCVN') + (user.active ? '' : ' · Đã tắt'))); account.append(avatar, who);
      var cell = el('td'); cell.append(account);
      var state = el('td'); state.append(el('span', 'tag ' + (user.active ? user.state : ''), user.active ? STATE[user.state] : 'Đã tắt'));
      var actions = el('td'), group = el('div', 'row-actions'), edit = el('button', 'secondary', 'Sửa'), issue = el('button', 'secondary', 'Cấp mật khẩu tạm'), why = whyNoPassword(user);
      edit.type = issue.type = 'button'; edit.setAttribute('aria-label', 'Sửa ' + name);
      if (rank(user.role) > rank(me.role)) { edit.disabled = true; edit.title = 'Tài khoản này có cấp cao hơn bạn'; }
      if (why) { issue.disabled = true; issue.title = why; }
      edit.addEventListener('click', function () { openEditor(user); }); issue.addEventListener('click', function () { askIssue([user.email]); });
      group.append(edit, issue); actions.append(group);
      row.append(check, cell, state, el('td', 'last', when(user.last)), actions); body.append(row);
    });
    if (!list.length) { var empty = el('tr'), text = el('td', 'empty', users.length ? 'Không có tài khoản nào khớp bộ lọc.' : 'Chưa có tài khoản nào.'); text.colSpan = 5; empty.append(text); body.append(empty); }
    var waiting = users.filter(function (user) { return user.active && user.state === 'needs_password'; }).length;
    say(list.length + ' / ' + users.length + ' tài khoản' + (waiting ? ' · ' + waiting + ' người chưa có mật khẩu nên chưa vào được portal' : ''));
    renderSelection();
  }
  function renderSelection() {
    var list = filtered(), picked = list.filter(function (user) { return selected.has(user.email); }).length;
    $('select-all').checked = list.length > 0 && picked === list.length; $('select-all').indeterminate = picked > 0 && picked < list.length;
    $('selection').hidden = !selected.size; $('selected-count').textContent = 'Đã chọn ' + selected.size;
    $('export').textContent = selected.size ? 'Xuất ' + selected.size + ' đã chọn' : 'Xuất danh sách';
  }

  /* ---- Mật khẩu tạm ---- */
  function askIssue(emails) {
    var allowed = emails.filter(function (mail) { var user = users.find(function (item) { return item.email === mail; }); return user && !whyNoPassword(user); });
    if (!allowed.length) { say('Không có tài khoản nào trong phần đã chọn mà bạn cấp mật khẩu được.', true); return; }
    issueFor = allowed; $('confirm-error').textContent = '';
    var skipped = emails.length - allowed.length;
    $('confirm-text').textContent = (allowed.length === 1 ? 'Cấp mật khẩu tạm cho ' + allowed[0] + '?' : 'Cấp mật khẩu tạm cho ' + allowed.length + ' tài khoản?') + ' Mật khẩu cũ hết hiệu lực ngay và mọi thiết bị đang đăng nhập bị thoát.' + (skipped ? ' Bỏ qua ' + skipped + ' tài khoản đã tắt hoặc ngang/cao cấp hơn bạn.' : '');
    $('confirm').showModal();
  }
  async function issue(emails) {
    var result = await db.functions.invoke('account-admin', { body: { emails: emails } });
    if (result.error) {
      var detail = ''; try { detail = (await result.error.context.json()).error || ''; } catch (_) {}
      throw new Error(detail || 'Chưa cấp được mật khẩu. Kiểm tra mạng rồi thử lại.');
    }
    return result.data.results;
  }
  function showPasswords(results) {
    $('password-list').replaceChildren.apply($('password-list'), results.map(function (item) {
      var row = el('li'); row.append(el('span', '', item.email));
      if (item.password) {
        var copy = el('button', 'secondary', 'Sao chép'); copy.type = 'button'; copy.addEventListener('click', function () { copyText(line(item), copy); });
        row.append(el('code', '', item.password), copy);
      } else row.append(el('span', 'failed', item.error || 'Chưa cấp được.'));
      return row;
    }));
    var good = results.filter(function (item) { return item.password; });
    $('copy-all').hidden = good.length < 2; $('copy-all').onclick = function () { copyText(good.map(function (item) { return item.email + '\t' + item.password; }).join('\n'), $('copy-all')); };
    $('passwords').showModal();
  }
  function line(item) { return 'Portal: https://teamqamcvn.com\nEmail: ' + item.email + '\nMật khẩu tạm: ' + item.password + '\nĐăng nhập xong bạn đặt mật khẩu mới là dùng được.'; }
  async function copyText(text, button) {
    var before = button.textContent;
    try { await navigator.clipboard.writeText(text); button.textContent = 'Đã sao chép'; } catch (_) { button.textContent = 'Bôi đen rồi Ctrl+C'; }
    setTimeout(function () { button.textContent = before; }, 1800);
  }
  $('confirm-go').addEventListener('click', async function () {
    this.disabled = true; this.textContent = 'Đang cấp…'; $('confirm-error').textContent = '';
    try { var results = await issue(issueFor); $('confirm').close(); selected.clear(); showPasswords(results); load(); }
    catch (error) { $('confirm-error').textContent = error.message; }
    finally { this.disabled = false; this.textContent = 'Cấp mật khẩu'; }
  });
  /* Tạo xong thì cấp mật khẩu luôn, vì chưa có mật khẩu là chưa vào được portal. */
  async function afterCreate(emails) {
    await load();
    try { showPasswords(await issue(emails)); await load(); }
    catch (error) { say('Đã thêm tài khoản nhưng chưa cấp được mật khẩu. Bấm "Cấp mật khẩu tạm" ở dòng tài khoản để thử lại.', true); }
  }

  /* ---- Thêm / sửa ---- */
  function fillRoles() {
    var shopee = $('team').value === 'Shopee', mine = rank(me.role), keep = $('role').value;
    $('role').replaceChildren.apply($('role'), (shopee ? ['IH'] : ROLES.filter(function (role) { return rank(role) <= mine; })).map(function (role) { return new Option(role, role); }));
    $('role').disabled = shopee; if (!shopee) $('role').value = ROLES.indexOf(keep) > -1 && rank(keep) <= mine ? keep : 'TQA';
  }
  function openEditor(user) {
    editing = user || null; $('editor-form').reset(); $('editor-error').textContent = '';
    $('editor-title').textContent = user ? 'Sửa tài khoản' : 'Thêm tài khoản';
    $('email').value = user ? user.email : ''; $('email').readOnly = !!user; $('name').value = user && user.full_name || '';
    $('team').value = user && user.team === 'Shopee' ? 'Shopee' : 'MCVN'; fillRoles(); if (user && user.team !== 'Shopee') $('role').value = user.role;
    $('active').checked = user ? user.active : true;
    $('editor-hint').textContent = user ? 'Tắt quyền có hiệu lực ngay. Email không đổi được: cần email khác thì tạo tài khoản mới.' : 'Lưu xong, hệ thống cấp luôn mật khẩu tạm để bạn gửi cho người này.';
    $('editor-save').textContent = user ? 'Lưu' : 'Lưu và cấp mật khẩu'; $('editor').showModal();
  }
  $('team').addEventListener('change', fillRoles);
  $('editor-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    var mail = $('email').value.trim().toLowerCase(), created = !editing;
    if (!EMAIL.test(mail)) { $('editor-error').textContent = 'Dùng email @shopeemobile-external.com hoặc @shopee.com.'; $('email').focus(); return; }
    $('editor-save').disabled = true; $('editor-error').textContent = '';
    try {
      await rpc('user_setup_save', { target_id: editing ? editing.id : null, user_email: mail, user_name: $('name').value.trim(), user_role: $('role').value, user_team: $('team').value, user_active: $('active').checked });
      $('editor').close();
      if (created && $('active').checked) await afterCreate([mail]); else { await load(); say('Đã lưu ' + mail + '. Người này tải lại trang là thấy thay đổi.'); }
    } catch (error) { $('editor-error').textContent = explain(error); }
    finally { $('editor-save').disabled = false; }
  });
  $('bulk-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    var seen = new Set(), batch;
    try {
      var lines = $('bulk-input').value.split(/\r?\n/).filter(function (text) { return text.trim(); });
      if (!lines.length) throw new Error('Dán danh sách vào ô trên trước đã.');
      if (lines.length > 100) throw new Error('Tối đa 100 tài khoản mỗi lần.');
      batch = lines.map(function (text, index) {
        var cells = text.split('\t').map(function (cell) { return cell.trim(); }), at = 'Dòng ' + (index + 1) + ': ';
        var mail = (cells[0] || '').toLowerCase(), team = cells[3] || 'MCVN', role = team === 'Shopee' ? 'IH' : cells[2] || 'TQA';
        if (cells.length > 4) throw new Error(at + 'có nhiều hơn 4 cột.');
        if (!EMAIL.test(mail)) throw new Error(at + 'email chưa đúng.');
        if (seen.has(mail) || users.some(function (user) { return user.email === mail; })) throw new Error(at + 'email đã có hoặc bị trùng.');
        if (['MCVN', 'Shopee'].indexOf(team) < 0) throw new Error(at + 'team phải là MCVN hoặc Shopee.');
        if (team === 'MCVN' && ROLES.indexOf(role) < 0) throw new Error(at + 'không có vai trò "' + role + '".');
        if (rank(role) > rank(me.role)) throw new Error(at + 'vai trò cao hơn vai trò của bạn.');
        seen.add(mail); return { email: mail, full_name: cells[1] || '', role: role, team: team };
      });
    } catch (error) { $('bulk-error').textContent = error.message; return; }
    $('bulk-save').disabled = true; $('bulk-error').textContent = '';
    try { await rpc('user_setup_bulk_create', { accounts: batch }); $('bulk-editor').close(); await afterCreate(batch.map(function (user) { return user.email; })); }
    catch (error) { $('bulk-error').textContent = explain(error); }
    finally { $('bulk-save').disabled = false; }
  });

  function csvCell(value) { var text = String(value == null ? '' : value); if (/^\s*[=+@\-]/.test(text)) text = "'" + text; return '"' + text.replace(/"/g, '""') + '"'; }
  $('export').addEventListener('click', function () {
    var list = selected.size ? users.filter(function (user) { return selected.has(user.email); }) : filtered();
    var rows = [['Email', 'Họ tên', 'Vai trò', 'Team', 'Hoạt động', 'Mật khẩu', 'Đăng nhập gần nhất (giờ VN)']].concat(list.map(function (user) { return [user.email, user.full_name, user.role, user.team, user.active ? 'Có' : 'Không', STATE[user.state], when(user.last)]; }));
    var url = URL.createObjectURL(new Blob(['\uFEFF' + rows.map(function (row) { return row.map(csvCell).join(','); }).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    var link = el('a'); link.href = url; link.download = 'mcvn-tai-khoan.csv'; link.click(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });

  $('add').addEventListener('click', function () { openEditor(); });
  $('bulk').addEventListener('click', function () { $('bulk-form').reset(); $('bulk-error').textContent = ''; $('bulk-editor').showModal(); });
  $('refresh').addEventListener('click', load);
  $('search').addEventListener('input', render); $('role-filter').addEventListener('change', render); $('status-filter').addEventListener('change', render);
  $('select-all').addEventListener('change', function () { var on = this.checked; filtered().forEach(function (user) { if (on) selected.add(user.email); else selected.delete(user.email); }); render(); });
  $('clear-selection').addEventListener('click', function () { selected.clear(); render(); });
  $('issue-selected').addEventListener('click', function () { askIssue(Array.from(selected)); });
  document.querySelectorAll('[data-close]').forEach(function (button) { button.addEventListener('click', function () { $(button.dataset.close).close(); }); });
  $('passwords').addEventListener('cancel', function (event) { event.preventDefault(); }); // mật khẩu chỉ hiện một lần: không đóng nhầm bằng Esc
  $('passwords').addEventListener('close', function () { $('password-list').replaceChildren(); });

  document.addEventListener('DOMContentLoaded', async function () {
    me = await window.TQA.guard({ managerOnly: true }); if (!me) return;
    db = window.TQA.client();
    $('role-filter').replaceChildren.apply($('role-filter'), [new Option('Mọi vai trò', '')].concat(['IH'].concat(ROLES).map(function (role) { return new Option(role, role); })));
    await load();
  });
})();
