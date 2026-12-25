/* Form ẩn danh: kể → xem lại → gửi vào Google Sheet của MNG QA.
   Không gửi tên, email hay giờ gửi khi đang bật ẩn danh. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SEND_TIMEOUT = 30000, URL_ROOM = 6500; // Google nhận báo cáo qua đường link nên phần chữ phải có trần
  var evidence = window.FormAttachments, db, sending = false, lastLongText = '';

  function applyTheme(theme) { document.documentElement.classList.toggle('dark', theme === 'dark'); }
  applyTheme(new URLSearchParams(location.search).get('theme'));
  window.addEventListener('message', function (event) { if (event.origin === location.origin && event.data && event.data.type === 'tqa-theme') applyTheme(event.data.theme); });

  function chosen(name) { var input = document.querySelector('input[name="' + name + '"]:checked'); return input ? input.value : ''; }

  /* ---- Các lựa chọn ---- */
  function syncAnon() {
    var on = $('anon').checked;
    $('name').hidden = on; $('anon-note').textContent = on ? 'Form không gửi tên hay email của bạn.' : 'MNG thấy tên bạn ghi bên dưới.';
  }
  function syncKind() {
    var manual = chosen('mode') === 'manual';
    $('kind-field').hidden = !manual; $('kind-other').hidden = !(manual && $('kind').value === 'Khác');
  }
  $('anon').addEventListener('change', function () { syncAnon(); if (!this.checked) $('name').focus(); });
  $('kind').addEventListener('change', function () { syncKind(); $('form-error').textContent = ''; });
  $('story').addEventListener('input', function () { $('form-error').textContent = ''; });
  document.querySelectorAll('input[name="mode"]').forEach(function (input) { input.addEventListener('change', syncKind); });
  document.querySelectorAll('input[name="team"]').forEach(function (input) { input.addEventListener('change', function () { $('team-error').textContent = ''; }); });

  /* ---- Nói thay vì gõ ---- */
  var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition, listening = null;
  if (!Recognition) { $('voice').hidden = true; $('voice-note').hidden = true; }
  $('voice').addEventListener('click', function () {
    if (listening) { listening.stop(); return; }
    var button = this, story = $('story'), committed = story.value.trim() ? story.value.trim() + ' ' : '';
    listening = new Recognition(); listening.lang = 'vi-VN'; listening.continuous = true; listening.interimResults = true;
    listening.onstart = function () { button.textContent = 'Đang nghe, bấm để dừng'; button.classList.add('on'); };
    listening.onresult = function (event) {
      var draft = '';
      for (var i = event.resultIndex; i < event.results.length; i++) { if (event.results[i].isFinal) committed += event.results[i][0].transcript.trim() + ' '; else draft = event.results[i][0].transcript; }
      story.value = committed + draft;
    };
    listening.onerror = function (event) {
      var text = { 'not-allowed': 'Trình duyệt đang chặn micro. Bấm biểu tượng micro trên thanh địa chỉ để cho phép, hoặc bạn gõ tay.', 'no-speech': 'Mình chưa nghe thấy gì. Bạn nói lại gần micro hơn nhé.', 'audio-capture': 'Không tìm thấy micro trên máy này.', network: 'Mất mạng nên chưa nhận được giọng nói.' };
      if (event.error !== 'aborted') $('form-error').textContent = text[event.error] || text[event.error === 'service-not-allowed' ? 'not-allowed' : ''] || 'Chưa nhận được giọng nói. Bạn gõ tay nhé.';
    };
    listening.onend = function () { listening = null; button.textContent = 'Nói thay vì gõ'; button.classList.remove('on'); story.value = story.value.trim(); };
    $('form-error').textContent = ''; listening.start();
  });

  /* ---- Bé Lửa gợi ý từng mục từ câu chuyện; người dùng sửa được hết ---- */
  function find(text, pattern) {
    var seen = [];
    for (var match of text.matchAll(pattern)) { var value = (match[1] || match[0]).trim(); if (!seen.some(function (item) { return item.toLowerCase() === value.toLowerCase(); })) seen.push(value); }
    return seen.slice(0, 4).join(', ');
  }
  function word(list) { return new RegExp('(?<![\\p{L}\\p{N}])(' + list + ')(?![\\p{L}\\p{N}])', 'giu'); }
  function suggest(text) {
    var people = /(?<![\p{L}\p{N}])((?:[Aa]nh|[Cc]hị|[Ee]m|[Bb]ạn|[Cc]ô|[Cc]hú|[Ss]ếp|TL|SUP|Sup|QA|CS|Senior|MNG)\s+\p{Lu}\p{L}*(?:\s+\p{Lu}\p{L}*){0,3})/gu;
    var askedToChange = /(nhờ|yêu cầu|bảo|ép|kêu)/i.test(text) && /(chỉnh|sửa|đổi|bỏ)/i.test(text) && /(kết quả|điểm|lỗi|CQM|CSAT|case)/i.test(text);
    return {
      kind: askedToChange ? 'Có người nhờ chỉnh kết quả chấm' : '',
      who: find(text, people),
      when: find(text, word('hôm nay|hôm qua|hôm kia|hôm trước|tuần này|tuần trước|tháng này|tháng trước|sáng nay|trưa nay|chiều nay|tối nay|tối qua|cuối tuần|chủ nhật|thứ (?:hai|ba|tư|năm|sáu|bảy|[2-7])|\\d{1,2}(?:h\\d{0,2}| giờ)|\\d{1,2}\\/\\d{1,2}(?:\\/\\d{2,4})?|W\\d{1,2}')),
      actions: find(text, word('chỉnh điểm|sửa điểm|đổi kết quả|sửa kết quả|bỏ lỗi|giấu lỗi|chấm sai|bỏ qua|can thiệp|nói xấu|la mắng|đe dọa|ép|nhờ sửa|nhờ chỉnh|xóa case|chia case')),
      proof: find(text, word('tin nhắn|ảnh|screenshot|chụp màn hình|ghi âm|email|video|file|link'))
    };
  }

  /* ---- Xem lại ---- */
  var FIELDS = [['kind', 'Loại vấn đề'], ['who', 'Người liên quan'], ['when', 'Thời điểm'], ['actions', 'Hành vi'], ['proof', 'Bằng chứng được nhắc tới'], ['detail', 'Nội dung đầy đủ']];
  function field(key, label, value) {
    var box = document.createElement('label'), title = document.createElement('span'), input = document.createElement(key === 'detail' ? 'textarea' : 'input');
    title.textContent = label; input.id = 'rv-' + key; input.className = 'text'; input.value = value || '';
    if (key === 'detail') { input.rows = 7; input.maxLength = 30000; } else { input.maxLength = 200; input.placeholder = 'Để trống nếu không rõ'; }
    box.append(title, input); return box;
  }
  $('report').addEventListener('submit', function (event) {
    event.preventDefault(); $('form-error').textContent = ''; $('team-error').textContent = '';
    if (listening) listening.stop();
    var team = chosen('team'), manual = chosen('mode') === 'manual', story = $('story').value.trim(), kind = $('kind').value;
    if (!team) { $('team-error').textContent = 'Chọn team, hoặc chọn "Không muốn nói".'; document.querySelector('input[name="team"]').focus(); return; }
    if (manual && !kind) { $('form-error').textContent = 'Chọn loại vấn đề, hoặc chuyển sang "Kể tự nhiên".'; $('kind').focus(); return; }
    if (story.length < 10) { $('form-error').textContent = 'Kể thêm vài dòng để MNG hiểu chuyện gì đã xảy ra.'; $('story').focus(); return; }
    if (evidence.busy()) { $('form-error').textContent = 'File đính kèm đang được xử lý. Đợi vài giây rồi bấm lại.'; return; }
    if (!evidence.addLink()) return;
    var hint = suggest(story), attached = evidence.files().map(function (file) { return file.label; }).concat(evidence.links());
    var other = $('kind-other').value.trim();
    if (manual) hint.kind = kind === 'Khác' && other ? 'Khác: ' + other : kind;
    hint.detail = story;
    var facts = document.createElement('dl');
    [['Người gửi', $('anon').checked ? 'Ẩn danh' : $('name').value.trim() || 'Không ghi tên'], ['Team', team === 'Secret' ? 'Không muốn nói' : team], ['Đính kèm', attached.length ? attached.join(', ') : 'Không có']].forEach(function (pair) {
      var term = document.createElement('dt'), value = document.createElement('dd'); term.textContent = pair[0]; value.textContent = pair[1]; facts.append(term, value);
    });
    $('review-body').replaceChildren.apply($('review-body'), [facts].concat(FIELDS.map(function (item) { return field(item[0], item[1], hint[item[0]]); })));
    $('review-error').textContent = ''; $('send').textContent = 'Gửi cho MNG QA'; $('review').showModal(); $('review-body').scrollTop = 0;
  });
  function closeReview() {
    if (sending) return;
    var detail = $('rv-detail'); if (detail) $('story').value = detail.value; // giữ phần đã sửa
    $('review').close();
  }
  $('review-close').addEventListener('click', closeReview); $('review-back').addEventListener('click', closeReview);
  $('review').addEventListener('cancel', function (event) { event.preventDefault(); closeReview(); });

  /* ---- Gửi ---- */
  function encoded(value) { return new URLSearchParams({ a: value }).toString().length - 2; }
  /* Báo cáo dài: cắt vừa đường link của Google, bản đầy đủ nằm trong kho bằng chứng. */
  function shorten(text, room) {
    var low = 0, high = text.length;
    while (low < high) { var middle = Math.ceil((low + high) / 2); if (encoded(text.slice(0, middle)) <= room) low = middle; else high = middle - 1; }
    return text.slice(0, low).replace(/[\uD800-\uDBFF]$/, '');
  }
  function relay(data) {
    return new Promise(function (resolve) {
      var frame = document.createElement('iframe'), timer;
      frame.hidden = true; frame.title = 'Gửi báo cáo'; frame.setAttribute('sandbox', 'allow-scripts'); frame.src = 'gui.html?v=2.0.0';
      function finish(result) { clearTimeout(timer); window.removeEventListener('message', receive); frame.remove(); resolve(result); }
      function receive(event) {
        if (event.source !== frame.contentWindow || !event.data) return;
        if (event.data.type === 'ready') frame.contentWindow.postMessage({ type: 'send', data: data }, '*'); // khung cách ly không có địa chỉ riêng nên phải dùng '*'
        if (event.data.type === 'result') finish(event.data);
      }
      window.addEventListener('message', receive);
      timer = setTimeout(function () { finish({ ok: false, reason: 'timeout' }); }, SEND_TIMEOUT);
      document.body.append(frame);
    });
  }
  var REASONS = {
    timeout: 'Google chưa trả lời sau 30 giây. Có thể báo cáo đã tới nơi, nên gửi lại có thể tạo hai bản.',
    login: 'Google chưa nhận ra tài khoản công ty trên trình duyệt này. Bạn mở Gmail công ty để đăng nhập, rồi quay lại bấm gửi.',
    network: 'Chưa nối được tới Google. Kiểm tra mạng rồi bấm gửi lại.'
  };
  function value(key) { return $('rv-' + key).value.trim(); }
  function stamp(anonymous) {
    var now = new Date(), two = function (n) { return String(n).padStart(2, '0'); };
    var time = anonymous ? '00:00:00' : two(now.getHours()) + ':' + two(now.getMinutes()) + ':' + two(now.getSeconds());
    return time + ' ' + now.getDate() + '/' + (now.getMonth() + 1) + '/' + now.getFullYear();
  }
  $('review-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    if (sending) return;
    var detail = value('detail');
    if (detail.length < 10) { $('review-error').textContent = 'Phần nội dung đang trống.'; $('rv-detail').focus(); return; }
    sending = true; $('send').disabled = $('review-back').disabled = $('review-close').disabled = true; $('send').textContent = 'Đang gửi…'; $('review-error').textContent = '';
    try {
      var anonymous = $('anon').checked;
      var data = {
        timestamp: stamp(anonymous), name: anonymous ? 'Ẩn danh' : $('name').value.trim() || 'Không cung cấp', isAnon: String(anonymous), team: chosen('team'), mode: chosen('mode'),
        issueType: value('kind') || 'Chưa xác định', who: value('who'), when: value('when'), actions: value('actions'), evidence: value('proof'),
        links: evidence.links().join(', '), fileNames: evidence.files().map(function (file) { return file.name; }).join(', ')
      };
      var room = Math.max(600, URL_ROOM - new URLSearchParams(data).toString().length), longText = encoded(detail) > room ? detail : '';
      if (longText !== lastLongText) { evidence.renew(); lastLongText = longText; }
      var link = await evidence.upload(db, longText);
      if (link) data.links = [link].concat(evidence.links()).join(', ');
      data.detail = longText ? shorten(detail, room - 400) + '… (còn tiếp, mở link bằng chứng để đọc đủ)' : detail;
      var result = await relay(data);
      if (!result.ok) throw new Error(REASONS[result.reason] || 'Google chưa lưu được báo cáo. Bạn bấm gửi lại; nếu vẫn chưa được, nhắn trực tiếp một MNG QA.');
      sending = false; $('review').close(); clear(); $('form-card').hidden = true; $('done-card').hidden = false; $('done-title').focus(); scrollTo(0, 0);
    } catch (error) { $('review-error').textContent = error.message; $('send').textContent = 'Gửi lại'; }
    finally { sending = false; $('send').disabled = $('review-back').disabled = $('review-close').disabled = false; }
  });
  function clear() { $('report').reset(); evidence.clear(); lastLongText = ''; $('review-body').replaceChildren(); syncAnon(); syncKind(); }
  $('again').addEventListener('click', function () { $('done-card').hidden = true; $('form-card').hidden = false; scrollTo(0, 0); });
  // Đang kể dở mà bấm nhầm sang mục khác thì trình duyệt hỏi lại, vì form không lưu nháp trên máy.
  window.addEventListener('beforeunload', function (event) { if ($('story').value.trim().length > 20) event.preventDefault(); });

  document.addEventListener('DOMContentLoaded', async function () {
    syncAnon(); syncKind();
    var me = await window.TQA.guard({ qaOnly: true }); if (!me) return;
    db = window.TQA.client(); window.FormFlame.start();
  });
})();
