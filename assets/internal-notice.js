/* Thông báo nội bộ, mỗi người chỉ thấy một lần cho mỗi phiên bản. */
window.TQAInternalNotice = function (client, me) {
  'use strict';
  var version = 'internal-20261019-v1';
  if (me.notice_seen === version) return Promise.resolve();
  return new Promise(function (resolve) {
    var box = document.createElement('dialog');
    box.className = 'tqa-dialog'; box.setAttribute('aria-labelledby', 'tqa-notice-title');
    var title = document.createElement('h2'); title.id = 'tqa-notice-title'; title.textContent = 'Web đang thay đổi một chút 🌱';
    var first = document.createElement('p'); first.textContent = 'Nội dung CSAT và dữ liệu IH đã được gỡ khỏi web. Từ giờ web tập trung vào các tiện ích cho công việc nội bộ.';
    var second = document.createElement('p'); second.textContent = 'Có ý tưởng hay góp ý để web hữu ích hơn, bạn để lại ở mục Feedback nhé. Cảm ơn bạn!';
    var status = document.createElement('p'); status.setAttribute('role', 'status'); status.hidden = true;
    var button = document.createElement('button'); button.type = 'button'; button.textContent = 'Mình hiểu rồi';
    box.addEventListener('cancel', function (event) { event.preventDefault(); });
    button.addEventListener('click', async function () {
      button.disabled = true;
      try {
        var saved = await client.auth.updateUser({ data: { internal_notice_seen: version } });
        if (saved.error) throw saved.error;
        box.close(); box.remove(); resolve();
      } catch (_) { status.textContent = 'Chưa lưu được xác nhận. Bạn thử lại nhé.'; status.hidden = false; button.disabled = false; }
    });
    box.append(title, first, second, status, button); document.body.appendChild(box); box.showModal();
  });
};
