/* Link cũ tới các công cụ đã gỡ thì nói rõ là đã gỡ, thay vì báo sai link. */
(function () {
  'use strict';
  var REMOVED = ['cqm', 'csatteamcall', 'newbie', 'headcount', 'chat-log-part-time', 'treatment-monthly', 'cs-performance', 'repeatagent'];
  if (REMOVED.indexOf(location.pathname.split('/')[1]) < 0) return;
  document.title = 'Tính năng đã được gỡ · TQA MCVN';
  document.getElementById('title').textContent = 'Tính năng đã được gỡ';
  document.getElementById('text').textContent = 'Công cụ này không còn trên portal. Nếu bạn vẫn cần số liệu, nhắn MNG QA.';
})();
