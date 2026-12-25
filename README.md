# Portal Team QA MCVN

Cổng tiện ích nội bộ của team QA MCVN tại https://teamqamcvn.com: không gian cá nhân, form ẩn danh, feedback, link ngắn và quản lý tài khoản.

## 5 quy tắc không được phá

1. **Repo này công khai.** Không đưa dữ liệu, SQL, mật khẩu, khóa bí mật hay token vào đây. Khóa `sb_publishable_…` trong `assets/core/config.js` là khóa công khai, được phép có.
2. **Quyền do database quyết định.** Ẩn một nút trên web không phải là bảo mật. Dữ liệu mới phải có chính sách quyền (RLS) trước khi web đọc tới.
3. **Trang cần đăng nhập** phải có `<html class="tqa-locked">` và gọi `TQA.guard()` trước khi tải dữ liệu.
4. **Form ẩn danh** không bật "ai đang xem", không gửi tên, email hay giờ gửi.
5. **Sửa file `.js` hoặc `.css` thì tăng số `?v=`** ở nơi gọi file đó, nếu không người dùng còn thấy bản cũ tới 10 phút.

## Thư mục

| Đường dẫn | Dùng để làm gì |
|---|---|
| `index.html`, `assets/login.*` | Đăng nhập và đặt mật khẩu riêng |
| `dashboard.html`, `assets/dashboard.*` | Khung chính: menu, trang chủ, cài đặt, thông báo |
| `assets/core/` | Phần dùng chung: địa chỉ máy chủ, phiên đăng nhập, kiểm tra quyền, hộp thoại |
| `assets/vendor/` | Thư viện bên ngoài, ghim đúng phiên bản |
| `assets/tqa-i18n.js` | Bản tiếng Anh |
| `my-space/` | Bản build của My Space. Sửa ở mã nguồn My Space rồi build lại, không sửa tay ở đây |
| `form-an-danh/` | Form ẩn danh; `bang-chung/` là trang MNG xem bằng chứng |
| `feedback/`, `user-setup/` | Feedback và Quản lý tài khoản |
| `lantern-companion/` | Bạn đồng hành |
| `404.html` | Link sai hoặc công cụ đã gỡ |

Sơ đồ và lý do của các quyết định: [docs/KIEN-TRUC.md](docs/KIEN-TRUC.md). Lịch sử thay đổi: [CHANGELOG.md](CHANGELOG.md).

## Thêm một công cụ mới

1. Tạo thư mục `ten-cong-cu/` có `index.html`. Chép phần `<head>` của `user-setup/index.html` để có sẵn khóa trang và chính sách bảo mật.
2. Trong file js của công cụ: `const me = await TQA.guard({ qaOnly: true }); if (!me) return;` rồi dùng `TQA.client()` để gọi dữ liệu.
3. Thêm một dòng `nav-item` trong `dashboard.html`.
4. Thử bằng 3 tài khoản: QA, MNG và một tài khoản không thuộc QA.

## Thử trên máy

`python3 -m http.server 8080` rồi mở http://localhost:8080. Riêng nút "Cấp mật khẩu tạm" chỉ chạy trên tên miền thật.

## Đưa lên bản thật và quay lại

- Làm trên nhánh riêng, mở pull request, đọc lại thay đổi rồi merge vào `main`. Web cập nhật sau khoảng 1 phút, trình duyệt có thể giữ bản cũ tới 10 phút.
- Có lỗi: bấm **Revert** trên pull request vừa merge. Nếu bản đó có đổi database, chạy file khôi phục trong Sổ tay vận hành (MNG QA giữ).
