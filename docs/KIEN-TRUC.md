# Kiến trúc portal

Cập nhật: 25/12/2026, bản 2.0.1.

```
Trình duyệt ── GitHub Pages (file tĩnh trong repo này)
     │
     ├── Supabase: đăng nhập, dữ liệu, file, "ai đang xem", hàm cấp mật khẩu
     ├── Google Apps Script: nhận báo cáo của Form ẩn danh, ghi vào Google Sheet
     └── link.teamqamcvn.com: Short Link (dự án riêng)
```

## Một lần mở portal

1. `assets/core/session.js` đọc phiên đăng nhập trong trình duyệt.
2. Gọi `portal_me` một lần: trả về tên, vai trò, có phải MNG không, có phải đổi mật khẩu không, số thông báo.
3. Theo kết quả: mở trang, đưa về đăng nhập, bắt đặt mật khẩu, hoặc hiện nút Thử lại khi mất mạng.
4. Trang bị khóa (không hiện nội dung) cho tới khi xong bước 3.

## Các quyết định và lý do

| Quyết định | Lý do | Khi nào xem lại |
|---|---|---|
| Web tĩnh, không có máy chủ riêng | Ít phần để hỏng, không phải bảo trì máy chủ | Khi cần xử lý dữ liệu nặng phía máy chủ |
| Quyền nằm trong database | Sửa web trên trình duyệt không lấy thêm được dữ liệu | Không đổi |
| Mỗi công cụ là một trang riêng trong khung | Một công cụ hỏng không kéo sập cả portal; gỡ hoặc thêm dễ | Khi các công cụ cần dùng chung dữ liệu trên màn hình |
| Không dùng thư viện giao diện cho khung chính | Portal ít màn hình; bỏ bước build để ai cũng sửa được | Khi khung chính vượt khoảng 1.000 dòng |
| Bằng chứng ẩn danh không lưu người gửi, chỉ lưu ngày | Không có dữ liệu thì không thể lộ | Không đổi |
| Mã trả lời của Google chạy trong khung cách ly (`gui.html`) | Mã từ bên ngoài không chạm được phiên đăng nhập | Khi form không còn dùng Google Sheet |
| Không ghi giờ gửi của báo cáo ẩn danh (luôn là 00:00:00) | Giờ gửi có thể đối chiếu ra người gửi | Không đổi |

## Giới hạn đã biết

- GitHub Pages không cho đặt HTTP header, nên chính sách bảo mật nằm trong thẻ `<meta>` của từng trang.
- Mật khẩu quên thì MNG cấp lại; portal không gửi email khôi phục.
- My Space lưu dữ liệu trên trình duyệt của từng người, đổi máy là không có. Người dùng tự bấm Backup.
