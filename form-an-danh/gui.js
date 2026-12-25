/* Chạy trong khung cách ly (sandbox) của form.js. Nhận báo cáo, gọi Google Apps Script, báo kết quả về form. */
(function () {
  'use strict';
  var ENDPOINT = 'https://script.google.com/a/macros/shopeemobile-external.com/s/AKfycbwBSyVVfbQE1x5ff4DWlMTdISttsRwZjJ9oejHJKQ87dbjYid-zX4I-XA10xLDvKW7xCw/exec';
  var home = new URL(location.href).origin, sent = false;
  function answer(ok, reason) { parent.postMessage({ type: 'result', ok: ok, reason: reason }, home); }
  window.addEventListener('message', function (event) {
    if (sent || event.source !== parent || event.origin !== home || !event.data || event.data.type !== 'send') return;
    sent = true;
    var name = 'bao_cao_' + Date.now(), done = false;
    window[name] = function (result) { done = true; answer(!!result && result.status === 'ok', 'server'); };
    var query = new URLSearchParams(event.data.data); query.set('submit', '1'); query.set('callback', name);
    var script = document.createElement('script'); script.src = ENDPOINT + '?' + query.toString();
    // Tải xong mà không có câu trả lời: Google trả trang đăng nhập thay vì kết quả.
    script.onload = function () { if (!done) answer(false, 'login'); };
    script.onerror = function () { if (!done) answer(false, navigator.onLine ? 'login' : 'network'); };
    document.head.append(script);
  });
  parent.postMessage({ type: 'ready' }, home);
})();
