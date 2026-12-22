# Theo dõi thai kỳ

Trang tĩnh theo dõi thai kỳ: tuổi thai hôm nay, biểu đồ chiều dài phôi và tim thai, mô hình 3D theo tuần, mô hình dựng trên ảnh siêu âm, các lần khám kèm ảnh, lịch khám.

## Đưa lên GitHub Pages
1. Repo Public thì ai cũng xem được, nên không đưa kết quả xét nghiệm lên đây.
2. Tải toàn bộ thư mục này lên repo (giữ nguyên cấu trúc `img/`, `vendor/`, `tuan/`).
3. Vào **Settings → Pages → Source: Deploy from a branch**, chọn nhánh `main`, thư mục `/ (root)`, bấm **Save**.
4. Sau 1–2 phút, trang có ở `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Cập nhật sau mỗi lần khám
1. Bỏ ảnh siêu âm vào `img/`, đặt tên theo ngày, ví dụ `img/2026-12-14.jpg`.
   **Che họ tên, số điện thoại trên ảnh trước khi đưa lên.**
2. Mở `data.js`, thêm một khối vào cuối mảng `visits`:
   ```js
   { date: "2026-12-14", place: "PK Hạnh Phúc, BS CKI Nguyễn Đăng Khoa", title: "Thai 9 tuần",
     gs: null, crl: 23.0, hr: 175, yolk: "Có",
     note: "Ghi chú kết luận của bác sĩ.", img: "img/2026-12-14.jpg" },
   ```
   Ô không có số liệu thì để `null`. Tim thai ghi số (`175`) để hiện lên biểu đồ.
3. Đẩy lên GitHub. Biểu đồ, ô "gần nhất", lịch "Đã qua / Còn x ngày" tự cập nhật theo ngày.

## Cấu trúc
- `index.html`: giao diện
- `data.js`: **toàn bộ số liệu, chỉ cần sửa file này**
- `app.js`: tính tuổi thai, biểu đồ, danh sách khám, lịch
- `model3d.js`, `tuan/`: mô hình 3D theo tuần 7-40, mỗi tuần một file, chỉ tải khi chọn tới
- `be3d.js`, `be-19-12.js`: mô hình 3D của bé dựng theo siêu âm 19/12
- `vendor/three.min.js`: thư viện 3D (three.js r128), để sẵn trong repo nên không cần mạng ngoài
- `vendor/fflate.js`: thư viện giải nén lưới 3D (giấy phép MIT)
- `img/`: ảnh siêu âm đã che thông tin cá nhân
