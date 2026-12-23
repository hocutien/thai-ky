// ===== DỮ LIỆU THEO DÕI THAI KỲ =====
// Sau mỗi lần khám: thêm 1 dòng vào "visits", bỏ ảnh vào thư mục img/, rồi đẩy lên GitHub.
// Không cần ghi tuổi thai: trang tự tính theo dự sinh BS Uyên.
// Ngày ghi dạng "YYYY-MM-DD". Ô nào không có số liệu thì để null.
window.THAI = {
  lmp: "2026-10-14",            // ngày đầu kỳ kinh quy đổi từ dự sinh của BS Uyên; mọi tuổi thai trên trang đều tính từ đây
  edd: "2027-07-21",            // ngày dự sinh dùng để tính
  eddBy: "BS CKII Nguyễn Hà Ngọc Uyên, phiếu 19/12/2026",

  visits: [
    { date: "2026-11-15", place: "Tại nhà", title: "Que thử 2 vạch",
      gs: null, crl: null, hr: null, yolk: null,
      note: "Trễ kinh 9 ngày, que thử lên 2 vạch.", img: null },
    { date: "2026-11-18", place: "Siêu âm (máy Medison)", title: "Siêu âm lần đầu",
      gs: 11.0, crl: null, hr: null, yolk: "Chưa thấy",
      note: "Thấy túi thai, chưa thấy noãn hoàng và phôi. Đồng hồ máy để sai năm nên bỏ qua ngày dự sinh máy in.",
      img: "img/2026-11-18.jpg" },
    { date: "2026-11-19", place: "Tại nhà", title: "Ra máu",
      gs: null, crl: null, hr: null, yolk: null,
      note: "Ra máu đỏ nhiều như hành kinh, đi khám ngay.", img: null, alert: true },
    { date: "2026-11-20", place: "PK BS CKII Nguyễn Hà Ngọc Uyên", title: "Khám sau ra máu",
      gs: 13, crl: null, hr: null, yolk: "Chưa ghi",
      note: "1 túi thai trong lòng tử cung. Bóc tách nhẹ túi thai. Hai buồng trứng bình thường. Số đo túi thai đọc từ ảnh phiếu bị mờ.",
      img: "img/2026-11-20.jpg" },
    { date: "2026-11-25", place: "PK Hạnh Phúc, BS CKI Nguyễn Đăng Khoa", title: "Thấy tim thai",
      gs: 19.9, crl: 2.9, hr: "Có", yolk: "Có",
      note: "Có phôi, có tim thai. Còn tụ dịch quanh túi thai. Dịch túi cùng (-). Buồng trứng phải 22×18 mm, trái 20×16 mm.",
      img: "img/2026-11-25.jpg" },
    { date: "2026-11-30", place: "PK Hạnh Phúc, BS CKI Nguyễn Đăng Khoa", title: "Tim thai 130 lần/phút",
      gs: 25, crl: 9.2, hr: 130, yolk: "Có",
      note: "Thai đang phát triển. Còn tụ dịch quanh túi thai. Mạch mẹ 80, huyết áp 110/70.",
      img: "img/2026-11-30.jpg" },
    { date: "2026-12-05", place: "PK BS CKII Nguyễn Hà Ngọc Uyên", title: "Đo được xoang dịch",
      gs: null, crl: 12.2, hr: 161, yolk: "Có",
      note: "Quanh túi thai có 2 xoang dịch 17×15 mm và 6,6×6,6 mm. Phiếu ghi \"Túi thai, Dap 45,52 mm\", chưa rõ là túi thai hay tử cung. Dự sinh 21/07/2027.",
      img: "img/2026-12-05.jpg" },
    { date: "2026-12-13", place: "PK BS CKII Nguyễn Hà Ngọc Uyên", title: "Bóc tách còn khoảng 5%",
      gs: null, crl: 20.3, hr: 184, yolk: "Có",
      note: "Bóc tách túi thai khoảng 5%, mức nhẹ. Số 80,72 mm trên phiếu là chiều ngang tử cung (màn hình ghi Ut-W). Dự sinh 21/07/2027.",
      img: "img/2026-12-13.jpg" },
    { date: "2026-12-19", place: "PK BS CKII Nguyễn Hà Ngọc Uyên", title: "Siêu âm 9 tuần 3 ngày",
      gs: null, crl: 26.7, hr: 175, yolk: "Có",
      note: "CRL 26,7 mm (bách phân vị 50%), tim thai 175 lần/phút. Còn bóc tách nhẹ túi thai. Hai buồng trứng bình thường.",
      img: "img/2026-12-19.jpg" }
  ],

  schedule: [
    { title: "Tái khám BS Uyên: đo độ mờ da gáy, hỏi sàng lọc tiền sản giật", from: "2027-01-09", to: "2027-01-09", ga: "12 tuần 3 ngày", note: "Khung đo da gáy đến hết 19/01/2027" },
    { title: "Khám định kỳ", from: "2027-02-03", to: "2027-02-03", ga: "16 tuần", note: "" },
    { title: "Siêu âm hình thái", from: "2027-03-03", to: "2027-03-17", ga: "20–22 tuần", note: "Sớm nhất từ 17/02" },
    { title: "Tầm soát đường huyết thai kỳ", from: "2027-03-31", to: "2027-04-28", ga: "24–28 tuần", note: "Nhịn ăn trước" },
    { title: "Siêu âm 3 tháng cuối", from: "2027-05-12", to: "2027-05-26", ga: "30–32 tuần", note: "" },
    { title: "Cấy liên cầu nhóm B (GBS)", from: "2027-06-16", to: "2027-06-30", ga: "35–37 tuần", note: "" },
    { title: "Ngày dự sinh", from: "2027-07-21", to: "2027-07-21", ga: "40 tuần", note: "Theo BS Uyên" }
  ]
};
