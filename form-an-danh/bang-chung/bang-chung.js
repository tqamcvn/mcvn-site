/* MNG QA mở bằng chứng của một báo cáo ẩn danh bằng mã trong Google Sheet. */
(function () {
  'use strict';
  var status = document.getElementById('status'), items = document.getElementById('items');
  function bytes(base64) { return Uint8Array.from(atob(base64), function (char) { return char.charCodeAt(0); }); }
  document.addEventListener('DOMContentLoaded', async function () {
    var code = new URLSearchParams(location.search).get('ma') || '';
    try { if (localStorage.getItem('tqa_theme') === 'dark') document.documentElement.classList.add('dark'); } catch (_) {}
    var me = await window.TQA.guard({ managerOnly: true, comeBack: true }); if (!me) return;
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(code)) { status.textContent = 'Link này thiếu mã báo cáo. Bạn mở lại từ cột link trong Google Sheet.'; return; }
    var db = window.TQA.client();
    try {
      var list = await db.rpc('anonymous_evidence_list', { p_report: code }); if (list.error) throw list.error;
      if (!list.data.length) { status.textContent = 'Không tìm thấy bằng chứng với mã này. Bạn kiểm tra lại link trong Google Sheet.'; return; }
      status.textContent = 'Nhận ngày ' + list.data[0].received_on.slice(0, 10).split('-').reverse().join('/') + '. Người gửi không được lưu.';
      for (var item of list.data) {
        var box = document.createElement('section'), title = document.createElement('h2'); box.append(title); items.append(box);
        var pdf = item.mime_type === 'application/pdf'; title.textContent = item.item === 0 ? 'Nội dung đầy đủ' : (pdf ? 'PDF ' : 'Ảnh ') + item.item;
        var file = await db.rpc('anonymous_evidence_read', { p_report: code, p_position: item.item }); if (file.error) throw file.error;
        if (item.item === 0) { var text = document.createElement('p'); text.textContent = new TextDecoder().decode(bytes(file.data)); box.append(text); continue; }
        var url = URL.createObjectURL(new Blob([bytes(file.data)], { type: item.mime_type }));
        if (pdf) { var link = document.createElement('a'); link.href = url; link.download = 'bang-chung-' + item.item + '.pdf'; link.textContent = 'Tải PDF về máy'; box.append(link); }
        else { var image = document.createElement('img'); image.alt = 'Bằng chứng ' + item.item; image.src = url; box.append(image); }
      }
    } catch (_) { status.textContent = 'Chưa mở được bằng chứng. Kiểm tra mạng rồi tải lại trang.'; }
  });
})();
