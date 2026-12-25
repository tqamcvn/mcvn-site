/* "Ai đang xem" trong thanh công cụ. Kênh riêng tư: chỉ thành viên đã đăng nhập mới vào được.
   Kênh chỉ mang mã người dùng; tên và ảnh lấy từ database nên không giả mạo được.
   Thay thư viện React + MUI cũ (373 KB) bằng file này. */
window.TQAPresence = (function () {
  'use strict';
  var MAX = 4, channel = null, client = null, host = null, tool = '', turn = 0, cards = new Map();

  function initials(name) {
    var parts = (name || '?').trim().split(/\s+/);
    return (parts[0].charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : '')).toUpperCase();
  }
  function el(tag, className, text) { var node = document.createElement(tag); if (className) node.className = className; if (text != null) node.textContent = text; return node; }
  function face(tag, card) {
    var node = el(tag, 'viewer', initials(card.name));
    if (/^data:image\/(png|jpeg|webp);base64,/.test(card.avatar)) { var img = el('img'); img.alt = ''; img.src = card.avatar; node.replaceChildren(img); }
    return node;
  }
  function english() { return document.documentElement.lang === 'en'; }

  function render(people) {
    if (!host) return;
    host.replaceChildren(); host.hidden = !people.length;
    if (!people.length) return;
    host.append(el('span', 'viewers-label', people.length + (english() ? ' viewing' : ' đang xem')));
    var stack = el('div', 'viewers-stack');
    people.slice(0, MAX).forEach(function (card) {
      var button = face('button', card); button.type = 'button'; button.title = card.name; button.setAttribute('aria-label', card.name);
      button.addEventListener('click', function () { open(people); }); stack.append(button);
    });
    if (people.length > MAX) {
      var more = el('button', 'viewer', '+' + (people.length - MAX)); more.type = 'button';
      more.setAttribute('aria-label', english() ? 'Show everyone viewing' : 'Xem tất cả người đang xem');
      more.addEventListener('click', function () { open(people); }); stack.append(more);
    }
    host.append(stack);
  }
  function open(people) {
    var box = el('dialog', 'viewers-dialog'), head = el('header'), close = el('button', '', english() ? 'Close' : 'Đóng');
    box.setAttribute('aria-label', english() ? 'People viewing' : 'Người đang xem');
    close.type = 'button'; close.addEventListener('click', function () { box.close(); });
    head.append(el('h2', '', english() ? 'Viewing now' : 'Đang xem'), close); box.append(head);
    people.forEach(function (card) {
      var row = el('div', 'viewer-row'), text = el('div');
      text.append(el('strong', '', card.nickname && card.nickname !== card.name ? card.name + ' (' + card.nickname + ')' : card.name), el('small', '', [card.role, card.team].filter(Boolean).join(' · ')));
      row.append(face('span', card), text); box.append(row);
    });
    box.addEventListener('close', function () { box.remove(); });
    box.addEventListener('click', function (event) { if (event.target === box) box.close(); });
    document.body.append(box); box.showModal();
  }

  async function refresh(current) {
    if (!channel) return;
    var ids = Object.keys(channel.presenceState());
    var missing = ids.filter(function (id) { return !cards.has(id); });
    if (missing.length) {
      try {
        var result = await client.rpc('member_cards', { ids: missing.slice(0, 50) });
        (result.data || []).forEach(function (card) { cards.set(card.id, card); });
      } catch (_) {}
    }
    if (current === turn) render(ids.map(function (id) { return cards.get(id); }).filter(Boolean));
  }

  function stop() {
    turn++; tool = '';
    if (channel) { client.removeChannel(channel).catch(function () {}); channel = null; }
    if (host) { host.hidden = true; host.replaceChildren(); }
  }
  async function show(nextClient, myId, nextTool, nextHost) {
    if (channel && tool === nextTool) return;
    stop();
    var current = turn; client = nextClient; host = nextHost; tool = nextTool;
    try {
      await client.realtime.setAuth(); // kênh riêng tư cần phiên đăng nhập
      if (current !== turn) return;
      channel = client.channel('dashboard-viewers:' + nextTool, { config: { private: true, presence: { key: myId } } });
      channel.on('presence', { event: 'sync' }, function () { if (current === turn) refresh(current); })
        .subscribe(function (status) {
          if (current !== turn) return;
          if (status === 'SUBSCRIBED') channel.track({ at: 1 }); // không gửi tên, ảnh hay giờ
          else if (host) host.hidden = true; // tính năng phụ: lỗi thì ẩn, không làm phiền
        });
    } catch (_) { if (host) host.hidden = true; }
  }
  window.addEventListener('pagehide', stop);
  return { show: show, stop: stop, forget: function (id) { cards.delete(id); } };
})();
