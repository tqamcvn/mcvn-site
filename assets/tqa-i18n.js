/* Bản tiếng Anh của portal. Chữ gốc trong mọi trang là tiếng Việt; file này chỉ chạy khi người dùng chọn ENG.
   Thêm câu mới: thêm một dòng 'câu tiếng Việt': 'English' vào EN. Câu có phần thay đổi (số, tên) thì thêm vào PATTERNS.
   Chỉ dịch khi khớp nguyên câu, nên nội dung người dùng viết không bị đổi chữ. */
(function () {
  'use strict';
  var KEY = 'tqa_lang', ATTRS = ['placeholder', 'title', 'aria-label'];

  var EN = {
    /* Chung */
    'Đóng': 'Close', 'Hủy': 'Cancel', 'Lưu': 'Save', 'Xóa': 'Remove', 'Sửa': 'Edit', 'Tiếp': 'Next', 'Bỏ qua': 'Skip', 'Thử lại': 'Try again', 'Gửi lại': 'Send again',
    'Đang lưu…': 'Saving…', 'Đang gửi…': 'Sending…', 'Không có': 'None', 'Về trang chủ': 'Back to home', 'Tải lại': 'Reload', 'Mở tab mới': 'Open in new tab',
    'Mất kết nối': 'Connection lost',
    'Chưa kiểm tra được phiên đăng nhập. Bạn vẫn đang đăng nhập, chỉ cần thử lại khi mạng ổn định.': 'Your session could not be checked. You are still signed in; try again when the connection is stable.',
    'Trang này dành cho nhóm khác': 'This page is for another group',
    'Tài khoản của bạn không có quyền mở trang này. Nếu cần dùng, bạn nhắn MNG QA để được cấp quyền.': 'Your account cannot open this page. If you need it, ask QA management for access.',
    'Không có trang này': 'Page not found', 'Tính năng đã được gỡ': 'This tool has been removed',

    /* Đăng nhập */
    'TQA MCVN — Đăng nhập': 'TQA MCVN — Sign in', 'Đăng nhập Team QA MCVN': 'Team QA MCVN sign-in', 'Đang kiểm tra phiên đăng nhập…': 'Checking your session…', 'Đăng nhập': 'Sign in',
    'Dùng email công ty và mật khẩu của bạn.': 'Use your company email and password.', 'Mật khẩu': 'Password', 'Hiện': 'Show', 'Ẩn': 'Hide',
    'Quên hoặc chưa có mật khẩu?': 'Forgot it, or never had one?', 'Nhắn MNG QA (TL hoặc Senior) để nhận mật khẩu tạm.': 'Message QA management (TL or Senior) for a temporary password.',
    'Đặt mật khẩu riêng': 'Set your own password', 'Bạn đang dùng mật khẩu được cấp sẵn. Đặt mật khẩu của riêng bạn để vào portal.': 'You are using an issued password. Set your own to enter the portal.',
    'Mật khẩu mới': 'New password', 'Nhập lại mật khẩu': 'Confirm password', 'Ít nhất 8 ký tự': 'At least 8 characters', 'Có cả chữ và số': 'Letters and numbers', 'Lưu và vào portal': 'Save and enter', 'Đăng nhập bằng tài khoản khác': 'Use another account',
    'Đang đăng nhập…': 'Signing in…', 'Đã đăng nhập. Đang mở portal…': 'Signed in. Opening the portal…', 'Đã lưu. Đang mở portal…': 'Saved. Opening the portal…',
    'Nhập email công ty của bạn, ví dụ ten.ban@shopeemobile-external.com.': 'Enter your company email, for example your.name@shopeemobile-external.com.', 'Nhập mật khẩu để tiếp tục.': 'Enter your password to continue.',
    'Email hoặc mật khẩu chưa đúng. Nếu quên mật khẩu, bạn nhắn MNG QA để nhận mật khẩu tạm.': 'Email or password is incorrect. If you forgot it, ask QA management for a temporary password.',
    'Tài khoản này chưa được cấp quyền hoặc đã tắt. Bạn nhắn MNG QA để được hỗ trợ.': 'This account has no access or has been turned off. Message QA management for help.',
    'Tài khoản này đang bị khóa. Bạn nhắn MNG QA để được hỗ trợ.': 'This account is locked. Message QA management for help.',
    'Bạn đã thử quá nhiều lần. Đợi 5 phút rồi thử lại.': 'Too many attempts. Wait 5 minutes and try again.', 'Chưa mở được phiên đăng nhập. Bạn thử lại nhé.': 'The session could not be opened. Please try again.',
    'Chưa kết nối được dịch vụ đăng nhập. Kiểm tra mạng rồi thử lại.': 'The sign-in service is unreachable. Check your connection and try again.',
    'Hai ô mật khẩu chưa khớp.': 'The passwords do not match.', 'Mật khẩu cần có cả chữ và số.': 'The password needs both letters and numbers.', 'Mật khẩu mới phải khác mật khẩu đang dùng.': 'The new password must differ from the current one.',
    'Phiên đăng nhập đã hết. Bạn đăng nhập lại rồi đổi mật khẩu.': 'Your session has ended. Sign in again, then change your password.', 'Bạn thao tác hơi nhanh. Đợi một phút rồi thử lại.': 'That was a bit fast. Wait a minute and try again.',
    'Chưa lưu được mật khẩu. Kiểm tra mạng rồi thử lại.': 'The password was not saved. Check your connection and try again.',
    'Cùng một team, cùng nhau tỏa sáng.': 'One team, shining together.', 'Một chút tập trung, một chút niềm vui. Mình cùng bắt đầu ngày mới nhé!': 'A little focus, a little joy. Let’s start the day!',
    'Sẵn sàng cất cánh cùng team chưa?': 'Ready to take off with the team?', 'Thắt dây an toàn, mang theo nụ cười. Hôm nay mình cùng làm thật tốt nhé!': 'Buckle up and bring a smile. Let’s do great work today!',
    'Việc khó có team. Ngày vui có bạn.': 'Hard work has a team. Good days have you.', 'Thêm một người đồng đội, thêm một lý do để hôm nay thật tuyệt.': 'One more teammate, one more reason for a great day.',
    'Một chút chỉn chu. Một ngày rực rỡ.': 'A little care. A brilliant day.', 'Từng chi tiết nhỏ làm nên trải nghiệm lớn. Cùng nhau chăm chút nhé!': 'Small details make great experiences. Let’s take care of them together!',
    'Chào đồng đội, lên chuyến thôi!': 'Hello teammate, all aboard!', 'Hành trình hôm nay vui hơn khi có bạn. Team mình cùng tiến nhé!': 'Today’s journey is better with you. Onward, team!',
    'Mang năng lượng tốt, đón điều thật vui.': 'Bring good energy, welcome good things.', 'Hít thở một chút, mỉm cười một chút. Bạn đã sẵn sàng rồi đó!': 'Breathe a little, smile a little. You are ready!',
    'Mỗi ngày một bước, cả team tiến xa.': 'One step a day takes the team far.', 'Không cần hoàn hảo ngay. Chỉ cần mình cùng nhau tốt hơn mỗi ngày.': 'No need to be perfect right away. Just a bit better together every day.',
    'Cà phê đã có. Đồng đội đã đây.': 'Coffee is here. So is the team.', 'Nạp một chút năng lượng, thêm một chút yêu nghề. Bắt đầu thôi nào!': 'A bit of energy, a bit more love for the craft. Let’s begin!',

    /* Khung portal */
    'Công cụ': 'Tools', 'Ngôn ngữ': 'Language', 'Chế độ hiển thị': 'Display mode', 'Đèn nhỏ': 'Lantern', 'Gấu mèo': 'Raccoon', 'Cáo nhỏ': 'Fox', 'Bạn lười': 'Sloth', 'Thỏ nhỏ': 'Bunny', 'Cừu nhỏ': 'Sheep', 'Phù thủy': 'Wizard', 'Cún Pug': 'Pug', 'Bạn kính': 'Glasses', 'Bạn mũ đỏ': 'Red Cap',
    'Thu gọn / mở rộng thanh menu': 'Collapse or expand the sidebar', 'Điều hướng chính': 'Main navigation', 'Truy cập nhanh': 'Quick access', 'Danh mục cài đặt': 'Settings sections',
    'Hiển thị bạn đồng hành': 'Show companion', 'Tắt để ẩn nhân vật và lời nhắc nổi trên màn hình.': 'Turn off to hide the character and its reminders.', 'Tên bạn đồng hành': 'Companion name', 'Đặt tên riêng, tối đa 40 ký tự. Tên được giữ khi đổi nhân vật.': 'Give it a name, up to 40 characters. The name stays when you change characters.',
    'Nhập tên bạn thích': 'Enter a name', 'Lưu tên': 'Save name', 'Mặc định': 'Default', 'Đã khôi phục tên mặc định của nhân vật.': 'The default name is back.',
    'Web đang thay đổi một chút 🌱': 'The portal is changing a little 🌱', 'Nội dung CSAT và dữ liệu IH đã được gỡ khỏi web. Từ giờ web tập trung vào các tiện ích cho công việc nội bộ.': 'CSAT content and IH data have been removed. The portal now focuses on tools for internal work.',
    'Có ý tưởng hay góp ý để web hữu ích hơn, bạn để lại ở mục Feedback nhé. Cảm ơn bạn!': 'Have an idea to make it more useful? Leave it in Feedback. Thank you!', 'Mình hiểu rồi': 'Got it', 'Chưa lưu được xác nhận. Bạn thử lại nhé.': 'Not saved yet. Please try again.',

    /* Form ẩn danh */
    'Form ẩn danh · TQA MCVN': 'Anonymous form · TQA MCVN', 'Thấy gì thì kể đi': 'Tell us what you saw', 'Xem hướng dẫn': 'Show the guide', 'Báo cáo gửi thẳng cho MNG QA. Kể theo cách bạn nhớ, chưa chắc chắn cũng kể được.': 'Reports go straight to QA management. Tell it as you remember it; you do not need to be certain.',
    'Bạn thuộc team nào?': 'Which team are you on?', 'Không muốn nói': 'Rather not say', 'Gửi ẩn danh': 'Send anonymously', 'Form không gửi tên hay email của bạn.': 'The form does not send your name or email.', 'MNG thấy tên bạn ghi bên dưới.': 'QA management sees the name you write below.',
    'Tên của bạn, để MNG hỏi lại khi cần': 'Your name, so management can follow up', 'Tên của bạn': 'Your name', 'Bạn muốn kể kiểu nào?': 'How would you like to tell it?', 'Kể tự nhiên': 'Just talk', 'Gõ hoặc nói như nhắn tin. Bé Lửa xếp lại thành từng mục cho bạn xem.': 'Type or speak as if you were chatting. Little Flame sorts it into fields for you to check.',
    'Chọn loại trước': 'Pick a type first', 'Bạn đã biết đây là chuyện gì và muốn phân loại sẵn.': 'You already know what kind of issue this is.', 'Loại vấn đề': 'Issue type', 'Chọn một loại': 'Choose a type', 'Hành vi': 'Behavior', 'Kỹ năng': 'Skills', 'Khác': 'Other', 'Ghi ngắn loại vấn đề': 'Describe the type briefly', 'Loại vấn đề khác': 'Other issue type',
    'Chuyện gì đã xảy ra?': 'What happened?', 'Khi nào, ở đâu, ai làm gì. Nhớ tới đâu kể tới đó.': 'When, where, who did what. Share as much as you remember.', 'Nói thay vì gõ': 'Speak instead of typing', 'Đang nghe, bấm để dừng': 'Listening, click to stop', 'Chrome gửi giọng nói tới Google để đổi thành chữ.': 'Chrome sends your voice to Google to turn it into text.',
    'Bằng chứng (nếu có)': 'Evidence (optional)', 'Chọn ảnh hoặc PDF': 'Choose images or PDF', 'Tối đa 3 file, mỗi file 5 MB. Dán ảnh bằng Ctrl+V cũng được.': 'Up to 3 files, 5 MB each. You can also paste images with Ctrl+V.', 'Dán link video hoặc Drive': 'Paste a video or Drive link', 'Link bằng chứng': 'Evidence link', 'Thêm link': 'Add link',
    'Ảnh được xóa thông tin máy chụp trước khi gửi. PDF và link Drive có thể hiện tên chủ file; muốn kín hơn, bạn chụp màn hình.': 'Camera details are removed from images before sending. PDFs and Drive links can show the file owner; a screenshot is more private.',
    'Xem lại trước khi gửi': 'Review before sending', 'Đã gửi tới MNG QA': 'Sent to QA management', 'Cảm ơn bạn đã lên tiếng. Báo cáo đã lưu, bạn đóng trang này được rồi.': 'Thank you for speaking up. The report is saved and you can close this page.', 'Kể thêm chuyện khác': 'Report something else',
    'Quay lại sửa': 'Back to edit', 'Gửi cho MNG QA': 'Send to QA management', 'Người gửi': 'From', 'Ẩn danh': 'Anonymous', 'Không ghi tên': 'No name given', 'Đính kèm': 'Attached', 'Người liên quan': 'People involved', 'Thời điểm': 'When', 'Bằng chứng được nhắc tới': 'Evidence mentioned', 'Nội dung đầy đủ': 'Full story', 'Để trống nếu không rõ': 'Leave blank if unsure',
    'Chọn team, hoặc chọn "Không muốn nói".': 'Choose a team, or "Rather not say".', 'Chọn loại vấn đề, hoặc chuyển sang "Kể tự nhiên".': 'Choose an issue type, or switch to "Just talk".', 'Kể thêm vài dòng để MNG hiểu chuyện gì đã xảy ra.': 'Add a few lines so management can understand what happened.', 'File đính kèm đang được xử lý. Đợi vài giây rồi bấm lại.': 'The attachment is still being processed. Wait a few seconds and try again.', 'Phần nội dung đang trống.': 'The story is empty.',
    'Trình duyệt đang chặn micro. Bấm biểu tượng micro trên thanh địa chỉ để cho phép, hoặc bạn gõ tay.': 'The browser is blocking the microphone. Allow it from the address bar, or type instead.', 'Mình chưa nghe thấy gì. Bạn nói lại gần micro hơn nhé.': 'I could not hear anything. Try again closer to the microphone.', 'Không tìm thấy micro trên máy này.': 'No microphone was found.', 'Mất mạng nên chưa nhận được giọng nói.': 'No connection, so your voice was not received.', 'Chưa nhận được giọng nói. Bạn gõ tay nhé.': 'Your voice was not received. Please type instead.',
    'Google chưa trả lời sau 30 giây. Có thể báo cáo đã tới nơi, nên gửi lại có thể tạo hai bản.': 'Google did not reply within 30 seconds. The report may have arrived, so sending again could create a duplicate.', 'Google chưa nhận ra tài khoản công ty trên trình duyệt này. Bạn mở Gmail công ty để đăng nhập, rồi quay lại bấm gửi.': 'Google does not recognize a company account in this browser. Open your company Gmail to sign in, then come back and send.',
    'Chưa nối được tới Google. Kiểm tra mạng rồi bấm gửi lại.': 'Google is unreachable. Check your connection and send again.', 'Google chưa lưu được báo cáo. Bạn bấm gửi lại; nếu vẫn chưa được, nhắn trực tiếp một MNG QA.': 'Google did not save the report. Send again; if it still fails, message a QA manager directly.',
    'Tối đa 3 file. Xóa bớt một file nếu muốn thêm file khác.': 'Up to 3 files. Remove one to add another.', 'Tối đa 5 link.': 'Up to 5 links.', 'Form chưa nhận file video. Bạn dán link video vào ô bên dưới.': 'Video files are not supported. Paste a video link below.', 'Link này chưa đúng. Bạn dán lại link bắt đầu bằng https://': 'This link is not valid. Paste one that starts with https://', 'Ảnh này quá lớn. Bạn cắt bớt rồi chọn lại.': 'This image is too large. Crop it and try again.', 'Đang xử lý file…': 'Processing file…', 'Ảnh đã dán': 'Pasted image',
    'Có file vượt 5 MB. Bạn quay lại, xóa file đó hoặc cắt bớt rồi gửi lại.': 'A file is over 5 MB. Go back, remove or crop it, then send again.', 'Có file không đúng định dạng. Bạn quay lại, xóa file đó rồi gửi lại.': 'A file has the wrong format. Go back, remove it, then send again.', 'Kho bằng chứng hôm nay đã đầy. Bạn xóa file đính kèm rồi gửi phần chữ trước, hoặc thử lại vào ngày mai.': 'Evidence storage is full for today. Remove the attachments and send the text first, or try again tomorrow.', 'Chưa lưu được bằng chứng. Kiểm tra mạng rồi bấm gửi lại.': 'The evidence was not saved. Check your connection and send again.',
    'Bé Lửa: bấm để nghe một lời nhắn': 'Little Flame: click for a note', 'Chào bạn, mình là Bé Lửa.': 'Hi, I’m Little Flame.', 'Form này để làm gì?': 'What is this form for?', 'Để kể những chuyện chưa ổn trong công việc QA. Báo cáo gửi thẳng cho MNG QA.': 'To report what is not right in QA work. Reports go straight to QA management.', 'Xem cách dùng': 'Show me how',
    'Mặc định là ẩn danh.': 'Anonymous by default.', 'Ẩn danh hay để tên': 'Anonymous or named', 'Đang bật ẩn danh thì form không gửi tên hay email của bạn. Tắt đi nếu bạn muốn MNG hỏi lại được.': 'While this is on, the form does not send your name or email. Turn it off if you want management to be able to follow up.', 'Ngại gõ nhiều thì chọn "Kể tự nhiên".': 'Not keen on typing? Choose "Just talk".', 'Chọn cách kể': 'Choose how to tell it', 'Kể tự nhiên: viết như nhắn tin, mình xếp lại thành từng mục. Chọn loại trước: khi bạn đã biết đây là chuyện gì.': 'Just talk: write as if you were chatting and I sort it into fields. Pick a type first: when you already know what it is.',
    'Ô này quan trọng nhất.': 'This box matters most.', 'Kể chuyện': 'Tell the story', 'Khi nào, ai, chuyện gì. Nhớ tới đâu kể tới đó, chưa chắc chắn cũng được.': 'When, who, what. Share what you remember; you do not need to be certain.', 'Bấm vào đây chưa gửi ngay đâu.': 'This does not send right away.', 'Xem lại rồi mới gửi': 'Review first, then send', 'Bạn đọc lại, sửa từng mục, thấy ổn thì bấm gửi.': 'Read it again, edit any field, and send when you are happy.', 'Bắt đầu kể': 'Start',
    'Không cần chắc chắn 100% mới kể. Thấy lạ cũng là lý do đủ.': 'You do not need to be 100% certain. Something feeling off is reason enough.', 'Kể ra là để team làm đúng hơn, không phải để tố cáo ai.': 'Speaking up helps the team do better. It is not about accusing anyone.', 'Ẩn danh hay để tên đều được trân trọng như nhau.': 'Anonymous or named, every report is valued equally.', 'Cứ kể theo cách bạn nhớ, mình xếp lại giúp bạn.': 'Tell it as you remember it. I sort it for you.', 'Chuyện nhỏ cũng đáng kể.': 'Small things are worth telling too.', 'Kể xong bạn còn được xem lại, không lo bấm nhầm.': 'You get to review it first, so there is no accidental sending.',

    /* Feedback */
    'CÙNG XÂY DỰNG CÔNG CỤ TỐT HƠN': 'BUILDING BETTER TOOLS TOGETHER', 'Góp ý của bạn, thay đổi cho cả đội.': 'Your ideas, better tools for everyone.', '＋ Viết phản hồi': '＋ Write feedback', 'Thông báo của bạn': 'Your notifications', 'Tìm kiếm và lọc': 'Search and filter', 'Tìm tiêu đề hoặc nội dung…': 'Search titles or content…', 'Tìm phản hồi': 'Search feedback', '☷ Bộ lọc': '☷ Filters',
    'Loại': 'Type', 'Tất cả loại': 'All types', 'Lỗi': 'Bug', 'Đề xuất': 'Suggestion', 'Cải tiến': 'Improvement', 'Tính năng': 'Feature', 'Trạng thái': 'Status', 'Tất cả trạng thái': 'All statuses', 'Đang xem xét': 'In review', 'Đã nhận': 'Accepted', 'Đã lên kế hoạch': 'Planned', 'Đang thực hiện': 'In progress', 'Hoàn thành': 'Done', 'Chưa thực hiện': 'Not planned',
    '✓ Đang xem xét': '✓ In review', '✓ Đã nhận': '✓ Accepted', '✓ Đang thực hiện': '✓ In progress', '✓ Hoàn thành': '✓ Done',
    'Người gửi:': 'From:', 'Mọi người': 'Everyone', 'Của tôi': 'Mine', 'Sắp xếp': 'Sort', 'Mới nhất': 'Newest', 'Nhiều bình chọn': 'Most voted', 'Cũ nhất': 'Oldest', 'Đặt lại': 'Reset', 'Danh sách feedback': 'Feedback list', 'Đang tải phản hồi…': 'Loading feedback…',
    'CHIA SẺ VỚI ĐỘI NGŨ': 'SHARE WITH THE TEAM', 'Viết phản hồi': 'Write feedback', 'Đóng và lưu nháp': 'Close and keep draft', 'Bạn muốn phản hồi điều gì?': 'What is this about?', 'Báo lỗi': 'Report a bug', 'Công cụ hoạt động không đúng': 'Something is not working', 'Cải tiến hoặc thêm tính năng mới': 'An improvement or a new feature', 'Tiêu đề': 'Title', 'Tóm tắt điều bạn muốn phản hồi': 'Summarize your feedback', 'Nội dung': 'Details',
    'Bạn gặp vấn đề gì, hoặc muốn thay đổi điều gì? Với lỗi: bạn đã bấm những gì, màn hình đang hiện gì, và lẽ ra phải hiện gì.': 'What went wrong, or what would you change? For a bug: what you clicked, what the screen shows, and what it should show.', 'Gõ @ để chọn người trong dashboard và gửi thông báo cho họ.': 'Type @ to pick someone and notify them.', 'Dán ảnh bằng Ctrl+V (Mac: ⌘V). Tối đa 3 ảnh, mỗi ảnh 5 MB. Khi mở lại bản nháp, cần dán lại ảnh.': 'Paste images with Ctrl+V (Mac: ⌘V). Up to 3 images, 5 MB each. Images must be pasted again when you reopen a draft.',
    'Đóng, giữ bản nháp': 'Close, keep draft', 'Gửi phản hồi': 'Send feedback', 'Ảnh đã dán:': 'Pasted image:', 'Tiến độ xử lý': 'Progress', 'Trạng thái task': 'Task status', 'Chọn trạng thái': 'Choose a status', 'Phản hồi': 'Replies', 'File đính kèm': 'Attachments', 'Đính kèm file': 'Attach a file', 'Gửi tin nhắn': 'Write a message', 'Gõ @ để nhắc tên · Tối đa 3 file, mỗi file 5 MB': 'Type @ to mention · Up to 3 files, 5 MB each', 'Xem ảnh đính kèm': 'View attached image', 'Đóng ảnh': 'Close image', 'Đang gửi phản hồi': 'Sending',
    'Chọn tối đa 3 file được hỗ trợ, mỗi file không quá 5 MB.': 'Choose up to 3 supported files, 5 MB each.', 'Không tải được file. Vui lòng thử lại.': 'The file did not download. Please try again.', 'Không lưu được bản nháp trên thiết bị. Hãy sao chép nội dung trước khi rời trang.': 'The draft could not be saved on this device. Copy your text before leaving.', 'Nội dung vượt 10.000 ký tự. Bản nháp vẫn được giữ nguyên.': 'The text is over 10,000 characters. Your draft is kept.', 'Đã khôi phục bản nháp.': 'Draft restored.', 'Không đọc được bản nháp đã lưu. Hãy giữ trang này mở khi soạn phản hồi.': 'The saved draft could not be read. Keep this page open while writing.', 'Đang lưu bản nháp…': 'Saving draft…',
    'Không có phản hồi phù hợp với bộ lọc.': 'No feedback matches the filters.', 'Chưa có phản hồi. Chia sẻ góp ý đầu tiên của bạn.': 'No feedback yet. Be the first to share.', 'Chưa lưu được bình chọn. Vui lòng thử lại.': 'Your vote was not saved. Please try again.', 'Thành viên': 'Member', 'Đang tải ảnh…': 'Loading image…', 'Không tải được ảnh. Đóng và thử lại.': 'The image did not load. Close it and try again.', 'Chưa có phản hồi.': 'No replies yet.', 'Không tải được phản hồi. Đóng và mở lại để thử lại.': 'Replies did not load. Close and reopen to try again.',
    'Chưa cập nhật được trạng thái. Vui lòng thử lại.': 'The status was not updated. Please try again.', 'Đã gửi phản hồi. Mở lại để cập nhật.': 'Reply sent. Reopen to refresh.', 'Chưa gửi được phản hồi. Nội dung và file vẫn được giữ lại.': 'The reply was not sent. Your text and files are kept.', 'Chọn tối đa 3 ảnh PNG, JPG hoặc WebP, mỗi ảnh không quá 5 MB.': 'Choose up to 3 PNG, JPG or WebP images, 5 MB each.', 'Vui lòng nhập tiêu đề và nội dung.': 'Enter a title and details.', 'Đã gửi phản hồi. Cảm ơn bạn đã đóng góp!': 'Feedback sent. Thank you for contributing!', 'Đã gửi thành công. Tải lại trang để cập nhật danh sách.': 'Sent. Reload the page to refresh the list.', 'Chưa gửi được phản hồi. Nội dung và bản nháp vẫn được giữ lại. Vui lòng thử lại.': 'The feedback was not sent. Your text and draft are kept. Please try again.', 'Chưa tải được danh sách phản hồi. Kiểm tra mạng rồi bấm Tải lại.': 'Feedback did not load. Check your connection and press Reload.',
    'Không mở được thông báo. Vui lòng thử lại.': 'The notification did not open. Please try again.', 'Chưa lưu được trạng thái đã đọc. Hãy mở lại feedback khi có kết nối.': 'Could not mark it as read. Reopen the feedback when you are online.', 'Ảnh đính kèm': 'Attached images', 'Bấm để xem ảnh': 'Click to view the image', 'Thông tin thành viên': 'Member details', 'Đóng thông tin thành viên': 'Close member details', 'Đang tải thông tin…': 'Loading details…', 'Không còn thông tin thành viên này.': 'This member is no longer available.', 'Biệt danh': 'Nickname', 'Chưa đặt': 'Not set', 'Chưa cập nhật': 'Not provided', 'Chưa tải được thông tin. Đóng và bấm vào tên để thử lại.': 'Details did not load. Close and click the name to try again.', 'Người dùng dashboard': 'Dashboard members', 'Đang tải người dùng…': 'Loading members…', 'Không tìm thấy người dùng phù hợp.': 'No matching member.', 'Không tải được danh sách. Gõ lại @ để thử lại.': 'The list did not load. Type @ again to retry.',

    /* Quản lý tài khoản */
    'ten.ban@shopeemobile-external.com Họ tên TQA MCVN': 'your.name@shopeemobile-external.com\tFull name\tTQA\tMCVN',
    'Quản lý tài khoản · TQA MCVN': 'Accounts · TQA MCVN', 'Quản lý tài khoản': 'Accounts', 'Thêm người, đổi vai trò, tắt quyền và cấp mật khẩu tạm.': 'Add people, change roles, turn off access and issue temporary passwords.', 'Xuất danh sách': 'Export list', 'Thêm nhiều': 'Add several', 'Thêm tài khoản': 'Add account', 'Tìm và lọc': 'Search and filter', 'Tìm tài khoản': 'Search accounts', 'Tìm theo tên, email…': 'Search by name or email…', 'Lọc vai trò': 'Filter by role', 'Mọi vai trò': 'All roles', 'Lọc trạng thái': 'Filter by status', 'Mọi trạng thái': 'All statuses', 'Đang hoạt động': 'Active', 'Đã tắt': 'Off', 'Chưa có mật khẩu': 'No password yet', 'Đang dùng mật khẩu tạm': 'Temporary password', 'Đã có mật khẩu': 'Has a password', 'Chưa vào lần nào': 'Never signed in', 'Chờ đổi mật khẩu': 'Must change password', 'Làm mới': 'Refresh', 'Đang tải danh sách…': 'Loading…',
    'Cấp mật khẩu tạm': 'Issue temporary password', 'Bỏ chọn': 'Clear selection', 'Chọn tất cả kết quả đang lọc': 'Select all filtered results', 'Tài khoản': 'Account', 'Đăng nhập gần nhất': 'Last sign-in', 'Thao tác': 'Actions', 'Email công ty': 'Company email', 'Họ tên': 'Full name', 'Vai trò': 'Role', 'Cho phép vào portal': 'Allow portal access', 'Thêm nhiều tài khoản': 'Add several accounts', 'Dán từ Excel, mỗi dòng 4 cột: email, họ tên, vai trò, team (MCVN hoặc Shopee). Tối đa 100 dòng, không kèm dòng tiêu đề.': 'Paste from Excel, 4 columns per row: email, full name, role, team (MCVN or Shopee). Up to 100 rows, no header row.', 'Danh sách tài khoản': 'Account list', 'Một dòng sai thì cả danh sách chưa được lưu, để bạn sửa rồi gửi lại.': 'If one row is wrong, nothing is saved, so you can fix it and submit again.', 'Tạo tài khoản': 'Create accounts', 'Cấp mật khẩu': 'Issue password', 'Mật khẩu tạm': 'Temporary password', 'Danh sách này chỉ hiện một lần. Gửi riêng cho từng người, không gửi vào nhóm chung. Người nhận phải đặt mật khẩu mới ngay lần đăng nhập đầu.': 'This list is shown only once. Send each password privately, never in a group chat. Each person must set a new password at first sign-in.', 'Sao chép tất cả': 'Copy all', 'Tôi đã lưu lại': 'I have saved them', 'Sao chép': 'Copy', 'Đã sao chép': 'Copied', 'Bôi đen rồi Ctrl+C': 'Select it, then Ctrl+C', 'Đang cấp…': 'Issuing…', 'Chưa đăng nhập': 'Never signed in',
    'Tài khoản của bạn không còn quyền MNG. Tải lại trang để kiểm tra.': 'Your account is no longer a manager. Reload to check.', 'Email này đã có trong danh sách.': 'This email is already on the list.', 'Bạn không tự gỡ quyền quản lý của mình được.': 'You cannot remove your own manager access.', 'Chưa lưu được. Kiểm tra mạng rồi thử lại.': 'Not saved. Check your connection and try again.', 'Đổi mật khẩu của chính bạn trong Cài đặt': 'Change your own password in Settings', 'Bật tài khoản trước khi cấp mật khẩu': 'Turn the account on before issuing a password', 'Tài khoản ngang hoặc cao hơn cấp của bạn': 'This account is at or above your level', 'Tài khoản này có cấp cao hơn bạn': 'This account is above your level', 'Không có tài khoản nào khớp bộ lọc.': 'No account matches the filters.', 'Chưa có tài khoản nào.': 'No accounts yet.', 'Không có tài khoản nào trong phần đã chọn mà bạn cấp mật khẩu được.': 'You cannot issue a password for any of the selected accounts.', 'Chưa cấp được mật khẩu. Kiểm tra mạng rồi thử lại.': 'The password was not issued. Check your connection and try again.', 'Chưa cấp được.': 'Not issued.',
    'Đã thêm tài khoản nhưng chưa cấp được mật khẩu. Bấm "Cấp mật khẩu tạm" ở dòng tài khoản để thử lại.': 'The account was added but no password was issued. Press "Issue temporary password" on its row to try again.', 'Sửa tài khoản': 'Edit account', 'Tắt quyền có hiệu lực ngay. Email không đổi được: cần email khác thì tạo tài khoản mới.': 'Turning access off applies immediately. The email cannot be changed; create a new account for a different one.', 'Lưu xong, hệ thống cấp luôn mật khẩu tạm để bạn gửi cho người này.': 'Saving also issues a temporary password for you to send.', 'Lưu và cấp mật khẩu': 'Save and issue password', 'Dùng email @shopeemobile-external.com hoặc @shopee.com.': 'Use an @shopeemobile-external.com or @shopee.com email.', 'Dán danh sách vào ô trên trước đã.': 'Paste the list into the box first.', 'Tối đa 100 tài khoản mỗi lần.': 'Up to 100 accounts at a time.'
  };

  var PATTERNS = [
    [/^Mật khẩu cần ít nhất (\d+) ký tự\.$/, 'The password needs at least $1 characters.'],
    [/^Mật khẩu dễ đoán\. Bạn dùng ít nhất (\d+) ký tự, có cả chữ và số\.$/, 'This password is easy to guess. Use at least $1 characters with letters and numbers.'],
    [/^Đã lưu tên: (.*)$/, 'Name saved: $1'],
    [/^Xóa (.+)$/, 'Remove $1'], [/^Bỏ (.+)$/, 'Remove $1'],
    [/^"(.+)" không phải ảnh PNG, JPG, WebP hoặc PDF\.$/, '"$1" is not a PNG, JPG, WebP or PDF file.'],
    [/^"(.+)" quá nặng\. PDF tối đa 5 MB\.$/, '"$1" is too large. PDFs can be up to 5 MB.'], [/^"(.+)" quá nặng\. Bạn cắt bớt ảnh rồi chọn lại\.$/, '"$1" is too large. Crop the image and try again.'],
    [/^Không đọc được "(.+)"\. Bạn thử file khác\.$/, '"$1" could not be read. Try another file.'],
    [/^([\d.]+) \/ 10\.000 ký tự$/, '$1 / 10,000 characters'], [/^(\d+) phản hồi$/, '$1 feedback items'], [/^(\d+) chưa đọc$/, '$1 unread'],
    [/^(Nhiều bình chọn|Cũ nhất|Lỗi|Đề xuất|Của tôi|Đang xem xét|Đã nhận|Đang thực hiện|Hoàn thành) ×$/, function (all, name) { return EN[name] + ' ×'; }],
    [/^· (Lỗi|Đề xuất|Cải tiến|Tính năng) ·$/, function (all, name) { return '· ' + EN[name] + ' ·'; }],
    [/^Bỏ bình chọn: (.*)$/, 'Remove vote: $1'], [/^Bình chọn: (.*)$/, 'Vote: $1'], [/^Xem thông tin (.*)$/, 'View $1'], [/^Xem ảnh (.*)$/, 'View image $1'], [/^Ảnh đã dán: (.*)$/, 'Pasted image: $1'],
    [/^Đã lưu bản nháp trên thiết bị này · (.*)$/, 'Draft saved on this device · $1'], [/^Đã khôi phục bản nháp\. Vui lòng dán lại ảnh: (.*)$/, 'Draft restored. Please paste the images again: $1'],
    [/^Đã cập nhật: (.*)$/, function (all, status) { return 'Updated: ' + (EN[status] || status); }],
    [/^(.+) đã nhắc đến bạn trong feedback$/, '$1 mentioned you in feedback'], [/^(.+) đã phản hồi$/, '$1 replied'], [/^(.+) đã hoàn thành yêu cầu$/, '$1 completed the request'], [/^(.+) đã cập nhật: (.+)$/, function (all, who, status) { return who + ' updated: ' + (EN[status] || status); }],
    [/^(\d+) \/ (\d+) tài khoản$/, '$1 / $2 accounts'], [/^(\d+) \/ (\d+) tài khoản · (\d+) người chưa có mật khẩu nên chưa vào được portal$/, '$1 / $2 accounts · $3 without a password, so they cannot sign in yet'],
    [/^(.+) · Đã tắt$/, '$1 · Off'], [/^Chọn (.+)$/, 'Select $1'], [/^Sửa (.+)$/, 'Edit $1'], [/^Đã chọn (\d+)$/, '$1 selected'], [/^Xuất (\d+) đã chọn$/, 'Export $1 selected'],
    [/^Cấp mật khẩu tạm cho (\d+) tài khoản\? Mật khẩu cũ hết hiệu lực ngay và mọi thiết bị đang đăng nhập bị thoát\.$/, 'Issue temporary passwords for $1 accounts? Old passwords stop working now and all their devices are signed out.'],
    [/^Cấp mật khẩu tạm cho (\d+) tài khoản\? Mật khẩu cũ hết hiệu lực ngay và mọi thiết bị đang đăng nhập bị thoát\. Bỏ qua (\d+) tài khoản đã tắt hoặc ngang\/cao cấp hơn bạn\.$/, 'Issue temporary passwords for $1 accounts? Old passwords stop working now and all their devices are signed out. Skipping $2 accounts that are off or at/above your level.'],
    [/^Cấp mật khẩu tạm cho (\S+)\? Mật khẩu cũ hết hiệu lực ngay và mọi thiết bị đang đăng nhập bị thoát\.(?: Bỏ qua \d+ tài khoản đã tắt hoặc ngang\/cao cấp hơn bạn\.)?$/, 'Issue a temporary password for $1? The old password stops working now and all their devices are signed out.'],
    [/^Đã lưu (\S+)\. Người này tải lại trang là thấy thay đổi\.$/, 'Saved $1. They see the change after reloading.'],
    [/^Dòng (\d+): có nhiều hơn 4 cột\.$/, 'Row $1: more than 4 columns.'], [/^Dòng (\d+): email chưa đúng\.$/, 'Row $1: invalid email.'], [/^Dòng (\d+): email đã có hoặc bị trùng\.$/, 'Row $1: the email already exists or is repeated.'], [/^Dòng (\d+): team phải là MCVN hoặc Shopee\.$/, 'Row $1: team must be MCVN or Shopee.'], [/^Dòng (\d+): không có vai trò "(.*)"\.$/, 'Row $1: there is no role "$2".'], [/^Dòng (\d+): vai trò cao hơn vai trò của bạn\.$/, 'Row $1: this role is above yours.']
  ];

  function read() {
    try {
      var asked = new URLSearchParams(location.search).get('lang');
      if (asked === 'en' || asked === 'vi') { localStorage.setItem(KEY, asked); return asked; }
      return localStorage.getItem(KEY) === 'en' ? 'en' : 'vi';
    } catch (_) { return 'vi'; }
  }
  function english(text) {
    var clean = text.trim().replace(/\s+/g, ' ');
    if (!clean) return text;
    var found = Object.prototype.hasOwnProperty.call(EN, clean) ? EN[clean] : null;
    for (var i = 0; found === null && i < PATTERNS.length; i++) if (PATTERNS[i][0].test(clean)) found = clean.replace(PATTERNS[i][0], PATTERNS[i][1]);
    return found === null ? text : text.match(/^\s*/)[0] + found + text.match(/\s*$/)[0];
  }

  var language = read(), memory = new WeakMap(), observer = null;
  /* Nhớ chữ gốc của từng chỗ. Nếu trang vừa đổi chữ thì lấy chữ mới làm gốc. */
  function swap(owner, slot, current, write) {
    var saved = memory.get(owner); if (!saved) memory.set(owner, saved = {});
    if (!saved[slot] || saved[slot].shown !== current) saved[slot] = { source: current };
    var next = language === 'en' ? english(saved[slot].source) : saved[slot].source;
    saved[slot].shown = next;
    if (next !== current) write(next);
  }
  function visitText(node) {
    var parent = node.parentElement;
    if (!parent || parent.closest('script,style,noscript,textarea,[contenteditable="true"],[data-no-i18n]')) return;
    if (parent.tagName === 'OPTION' && !parent.hasAttribute('value')) parent.setAttribute('value', parent.value); // dịch chữ hiển thị, giữ nguyên giá trị gửi đi
    swap(node, 'text', node.nodeValue, function (next) { node.nodeValue = next; });
  }
  function visitElement(element) {
    ATTRS.forEach(function (name) { if (element.hasAttribute(name)) swap(element, name, element.getAttribute(name), function (next) { element.setAttribute(name, next); }); });
  }
  function scan(root) {
    if (root.nodeType === 3) { visitText(root); return; }
    if (root.nodeType !== 1) return;
    visitElement(root);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), node;
    while ((node = walker.nextNode())) { if (node.nodeType === 3) visitText(node); else visitElement(node); }
  }
  function apply(next) {
    var before = language; language = next === 'en' ? 'en' : 'vi';
    try { localStorage.setItem(KEY, language); } catch (_) {}
    document.documentElement.lang = language;
    if (before === 'en' || language === 'en') scan(document.documentElement);
    if (language === 'en' && !observer) {
      observer = new MutationObserver(function (changes) {
        if (language !== 'en') return;
        changes.forEach(function (change) { if (change.type === 'childList') change.addedNodes.forEach(scan); else visitElement(change.target); });
      });
      observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ATTRS });
    }
  }
  window.TQAI18N = { apply: apply, current: function () { return language; } };
  window.addEventListener('message', function (event) { if (event.origin === location.origin && event.data && event.data.type === 'tqa-language') apply(event.data.lang); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { apply(language); }); else apply(language);
})();
