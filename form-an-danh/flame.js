/* Bé Lửa: hướng dẫn lần đầu và lời nhắn nhỏ ở góc trái (góc phải dành cho bạn đồng hành của portal). */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var KEY = 'qa_onboard_done_v1', step = 0, timer = null, before = null;
  var STEPS = [
    ['', 'Chào bạn, mình là Bé Lửa.', 'Form này để làm gì?', 'Để kể những chuyện chưa ổn trong công việc QA. Báo cáo gửi thẳng cho MNG QA.', 'Xem cách dùng'],
    ['anon-field', 'Mặc định là ẩn danh.', 'Ẩn danh hay để tên', 'Đang bật ẩn danh thì form không gửi tên hay email của bạn. Tắt đi nếu bạn muốn MNG hỏi lại được.', 'Tiếp'],
    ['mode-field', 'Ngại gõ nhiều thì chọn "Kể tự nhiên".', 'Chọn cách kể', 'Kể tự nhiên: viết như nhắn tin, mình xếp lại thành từng mục. Chọn loại trước: khi bạn đã biết đây là chuyện gì.', 'Tiếp'],
    ['story', 'Ô này quan trọng nhất.', 'Kể chuyện', 'Khi nào, ai, chuyện gì. Nhớ tới đâu kể tới đó, chưa chắc chắn cũng được.', 'Tiếp'],
    ['review-open', 'Bấm vào đây chưa gửi ngay đâu.', 'Xem lại rồi mới gửi', 'Bạn đọc lại, sửa từng mục, thấy ổn thì bấm gửi.', 'Bắt đầu kể']
  ];
  var QUOTES = [
    'Không cần chắc chắn 100% mới kể. Thấy lạ cũng là lý do đủ.',
    'Kể ra là để team làm đúng hơn, không phải để tố cáo ai.',
    'Ẩn danh hay để tên đều được trân trọng như nhau.',
    'Cứ kể theo cách bạn nhớ, mình xếp lại giúp bạn.',
    'Chuyện nhỏ cũng đáng kể.',
    'Kể xong bạn còn được xem lại, không lo bấm nhầm.'
  ], quote = Math.floor(Math.random() * QUOTES.length);

  function place() {
    var target = STEPS[step][0] ? $(STEPS[step][0]) : null, hole = $('guide-hole'), card = $('guide-card');
    $('guide').classList.toggle('center', !target);
    if (!target) { card.style.top = card.style.left = ''; return; }
    var r = target.getBoundingClientRect(), pad = 8, h = card.offsetHeight, w = card.offsetWidth;
    hole.style.cssText = 'top:' + (r.top - pad) + 'px;left:' + (r.left - pad) + 'px;width:' + (r.width + pad * 2) + 'px;height:' + (r.height + pad * 2) + 'px';
    var below = r.bottom + pad + 12, above = r.top - pad - 12 - h;
    card.style.top = Math.max(8, below + h <= innerHeight - 8 ? below : above >= 8 ? above : innerHeight - h - 8) + 'px';
    card.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, document.documentElement.clientWidth - w - 8)) + 'px';
  }
  function render() {
    var item = STEPS[step], target = item[0] && $(item[0]);
    $('guide-says').textContent = item[1]; $('guide-title').textContent = item[2]; $('guide-text').textContent = item[3]; $('guide-next').textContent = item[4];
    $('guide-count').textContent = (step + 1) + '/' + STEPS.length; $('guide-skip').hidden = step === STEPS.length - 1;
    if (target) target.scrollIntoView({ block: 'center' });
    place(); $('guide-next').focus({ preventScroll: true });
  }
  function open() { before = document.activeElement; step = 0; hideBubble(); $('guide').hidden = false; $('flame-button').hidden = true; render(); }
  function close() {
    $('guide').hidden = true; $('flame-button').hidden = false;
    try { localStorage.setItem(KEY, '1'); } catch (_) {}
    if (before && before !== document.body) before.focus({ preventScroll: true }); else scrollTo(0, 0);
  }
  $('guide-next').addEventListener('click', function () { if (step < STEPS.length - 1) { step++; render(); } else close(); });
  $('guide-skip').addEventListener('click', close);
  $('help').addEventListener('click', open);
  $('guide').addEventListener('click', function (event) { if (event.target.id === 'guide' || event.target.id === 'guide-hole') close(); });
  document.addEventListener('keydown', function (event) {
    if ($('guide').hidden) return;
    if (event.key === 'Escape') close();
    if (event.key === 'Tab') { event.preventDefault(); (document.activeElement === $('guide-next') && !$('guide-skip').hidden ? $('guide-skip') : $('guide-next')).focus(); }
  });
  window.addEventListener('resize', function () { if (!$('guide').hidden) place(); });
  window.addEventListener('scroll', function () { if (!$('guide').hidden) place(); }, { passive: true });

  function hideBubble() { clearTimeout(timer); $('flame-bubble').hidden = true; }
  $('flame-button').addEventListener('click', function () {
    if (!$('flame-bubble').hidden) { hideBubble(); return; }
    $('flame-bubble').textContent = QUOTES[quote++ % QUOTES.length]; $('flame-bubble').hidden = false;
    clearTimeout(timer); timer = setTimeout(hideBubble, 8000);
  });
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.addEventListener('mousemove', function (event) {
    document.querySelectorAll('.flame').forEach(function (flame) {
      var r = flame.getBoundingClientRect(); if (!r.width) return;
      var x = event.clientX - r.left - r.width / 2, y = event.clientY - r.top - r.height * .7, far = Math.hypot(x, y) || 1, move = Math.min(4.5, far / 20);
      flame.style.setProperty('--look-x', (x / far * move).toFixed(1) + 'px'); flame.style.setProperty('--look-y', (y / far * move).toFixed(1) + 'px');
    });
  });

  window.FormFlame = { start: function () {
    var seen = '1'; try { seen = localStorage.getItem(KEY); } catch (_) {}
    if (seen) $('flame-button').hidden = false; else open();
  } };
})();
