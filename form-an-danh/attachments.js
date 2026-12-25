/* Bằng chứng của Form ẩn danh.
   Ảnh được vẽ lại trước khi gửi nên mất thông tin máy chụp, vị trí, tên file. Chỉ tải lên khi người dùng bấm Gửi. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var MAX_FILES = 3, MAX_LINKS = 5, MAX_BYTES = 5 * 1024 * 1024, MAX_RAW = 30 * 1024 * 1024, MAX_PIXELS = 12e6, MAX_SIDE = 12000;
  var files = [], links = [], code = null, working = 0;

  function fail(text) { $('evidence-error').textContent = text || ''; }
  function toBase64(blob) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(reader.result.split(',')[1]); }; reader.onerror = reject; reader.readAsDataURL(blob);
    });
  }
  async function cleanImage(file) {
    var image = await createImageBitmap(file), canvas = document.createElement('canvas'), context = canvas.getContext('2d');
    var scale = Math.min(1, Math.sqrt(MAX_PIXELS / (image.width * image.height)), MAX_SIDE / Math.max(image.width, image.height));
    for (var attempt = 0; attempt < 6; attempt++, scale *= .7) {
      canvas.width = Math.max(1, Math.round(image.width * scale)); canvas.height = Math.max(1, Math.round(image.height * scale));
      context.fillStyle = '#fff'; context.fillRect(0, 0, canvas.width, canvas.height); context.drawImage(image, 0, 0, canvas.width, canvas.height);
      var blob = await new Promise(function (resolve) { canvas.toBlob(resolve, 'image/jpeg', .88); });
      if (blob && blob.size <= MAX_BYTES) { image.close(); return blob; }
    }
    throw new Error('Ảnh này quá lớn. Bạn cắt bớt rồi chọn lại.');
  }
  async function add(list) {
    fail('');
    for (var file of list) {
      if (files.length + working >= MAX_FILES) { fail('Tối đa ' + MAX_FILES + ' file. Xóa bớt một file nếu muốn thêm file khác.'); return; }
      var pdf = file.type === 'application/pdf';
      if (!pdf && !/^image\/(png|jpeg|webp)$/.test(file.type)) { fail(/^video\//.test(file.type) ? 'Form chưa nhận file video. Bạn dán link video vào ô bên dưới.' : '"' + file.name + '" không phải ảnh PNG, JPG, WebP hoặc PDF.'); continue; }
      if (file.size > (pdf ? MAX_BYTES : MAX_RAW)) { fail('"' + file.name + '" quá nặng. ' + (pdf ? 'PDF tối đa 5 MB.' : 'Bạn cắt bớt ảnh rồi chọn lại.')); continue; }
      working++; render();
      try {
        var blob = pdf ? file : await cleanImage(file);
        files.push({ label: file.name || 'Ảnh đã dán', mime: pdf ? 'application/pdf' : 'image/jpeg', bytes: blob.size, content: await toBase64(blob), sent: false });
        changed();
      } catch (error) { fail(/[À-ỹ]/.test(error.message || '') ? error.message : 'Không đọc được "' + file.name + '". Bạn thử file khác.'); }
      finally { working--; render(); }
    }
  }
  function addLink() {
    var value = $('link').value.trim(), url;
    if (!value) return true;
    try { url = new URL(/^[a-z]+:/i.test(value) ? value : 'https://' + value); } catch (_) {}
    if (!url || !/^https?:$/.test(url.protocol) || url.hostname.indexOf('.') < 0) { fail('Link này chưa đúng. Bạn dán lại link bắt đầu bằng https://'); $('link').focus(); return false; }
    if (links.length >= MAX_LINKS) { fail('Tối đa ' + MAX_LINKS + ' link.'); return false; }
    if (links.indexOf(url.href) < 0) links.push(url.href);
    $('link').value = ''; fail(''); render(); return true;
  }
  // Danh sách file đổi thì dùng mã mới, để không đụng file đã lưu ở lần gửi trước.
  function changed() { code = null; files.forEach(function (file) { file.sent = false; }); }
  function row(text, detail, remove) {
    var li = document.createElement('li'), name = document.createElement('span'); name.textContent = text; li.append(name);
    if (detail) { var small = document.createElement('small'); small.textContent = detail; li.append(small); }
    if (remove) { var button = document.createElement('button'); button.type = 'button'; button.textContent = 'Xóa'; button.setAttribute('aria-label', 'Xóa ' + text); button.addEventListener('click', remove); li.append(button); }
    return li;
  }
  function size(bytes) { return bytes < 1048576 ? Math.max(1, Math.round(bytes / 1024)) + ' KB' : (bytes / 1048576).toFixed(1).replace('.', ',') + ' MB'; }
  function render() {
    var rows = files.map(function (file) { return row(file.label, size(file.bytes), function () { files.splice(files.indexOf(file), 1); changed(); fail(''); render(); }); })
      .concat(links.map(function (link) { return row(link, '', function () { links.splice(links.indexOf(link), 1); fail(''); render(); }); }));
    if (working) rows.push(row('Đang xử lý file…', ''));
    $('attached').replaceChildren.apply($('attached'), rows);
    $('pick').disabled = files.length + working >= MAX_FILES;
  }

  var ERRORS = {
    EVIDENCE_TOO_LARGE: 'Có file vượt 5 MB. Bạn quay lại, xóa file đó hoặc cắt bớt rồi gửi lại.',
    EVIDENCE_INVALID: 'Có file không đúng định dạng. Bạn quay lại, xóa file đó rồi gửi lại.',
    EVIDENCE_QUOTA: 'Kho bằng chứng hôm nay đã đầy. Bạn xóa file đính kèm rồi gửi phần chữ trước, hoặc thử lại vào ngày mai.'
  };
  async function submit(db, position, mime, content) {
    var result; try { result = await db.rpc('anonymous_evidence_submit', { p_report: code, p_position: position, p_mime: mime, p_content: content }); }
    catch (_) { result = { error: {} }; }
    if (result.error) throw new Error(ERRORS[result.error.message] || 'Chưa lưu được bằng chứng. Kiểm tra mạng rồi bấm gửi lại.');
  }
  /* Lưu file (và phần chữ dài nếu có) vào kho riêng. Trả về link cho MNG, hoặc '' nếu không có gì để lưu. */
  async function upload(db, longText) {
    if (!files.length && !longText) return '';
    if (!code) code = crypto.randomUUID();
    if (longText) await submit(db, 0, 'text/plain', await toBase64(new Blob([longText])));
    for (var i = 0; i < files.length; i++) {
      if (files[i].sent) continue;
      await submit(db, i + 1, files[i].mime, files[i].content); files[i].sent = true;
    }
    return location.origin + '/form-an-danh/bang-chung/?ma=' + code;
  }

  window.FormAttachments = {
    addLink: addLink, upload: upload,
    busy: function () { return working > 0; },
    files: function () { return files.map(function (file, i) { return { name: (file.mime === 'application/pdf' ? 'PDF ' : 'Ảnh ') + (i + 1), label: file.label }; }); },
    links: function () { return links.slice(); },
    renew: changed, // phần chữ dài thay đổi cũng cần mã mới
    clear: function () { files = []; links = []; code = null; $('link').value = ''; fail(''); render(); }
  };

  $('pick').addEventListener('click', function () { $('files').click(); });
  $('files').addEventListener('change', function () { var list = Array.from(this.files); this.value = ''; add(list); });
  $('add-link').addEventListener('click', addLink);
  $('link').addEventListener('keydown', function (event) { if (event.key === 'Enter') { event.preventDefault(); addLink(); } });
  document.addEventListener('paste', function (event) {
    if (document.querySelector('dialog[open]')) return;
    var images = Array.from(event.clipboardData ? event.clipboardData.files : []).filter(function (file) { return /^image\//.test(file.type); });
    if (images.length) { event.preventDefault(); add(images); }
  });
})();
