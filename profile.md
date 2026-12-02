# Bò Thư Giãn — Brand Profile

> Tổng hợp ngày 23/10/2026 từ: logo + bảng màu (khách gửi), menu PDF 24 trang (Google Drive), Google Maps, Figma tham khảo.
> Facebook `Bothugian128ToHuu` **không đọc được** (chặn scrape) — mọi thông tin dưới đây chưa đối chiếu với fanpage.

---

## 1. Nhận diện

| Mục | Nội dung |
| --- | --- |
| Tên | **Bò Thư Giãn** (chơi chữ: *bò* — món bò / con bò, *thư giãn* — chill, lai rai) |
| Slogan | **Nguyên liệu tử tế, Chế biến tử tế** (chốt 24/10/2026; slogan cũ trên menu in: "Vị riêng – Thư giãn chất") |
| Tagline (bìa menu) | *Bò ngon từ thịt, ngọt từ xương* · *Ăn vào một miếng… hết vương vấn sầu!* |
| Cam kết | **100% bò tươi tuyển chọn** — bí quyết mềm mọng, đậm đà trong từng thớ thịt |
| Loại hình | Quán nhậu / nhà hàng chuyên bò tơ (Google: *Meat dish restaurant*) |
| Phân khúc giá | Món lẻ 59.000 – 349.000đ · lẩu 189.000 – 449.000đ · bia 22.000 – 27.000đ |

### Ba chữ "Vàng" (giá trị cốt lõi, trang 2 menu)
- **TƯƠI** (True Taste) — nói không với đông lạnh dài ngày; chỉ dùng bò tươi rói mỗi ngày.
- **CHILL** (Relaxed Mind) — không gian, nhạc, phục vụ đều để khách "rũ bỏ áp lực", sống trong khoảnh khắc.
- **TÂM** (Pure Heart) — sạch, an toàn, tử tế; nước chấm độc quyền, nấu như cho người thân.

## 2. Thông tin liên hệ (nguồn: Google Maps + bìa menu)

| | |
| --- | --- |
| Địa chỉ | 128 Tố Hữu, P. Hòa Cường, Đà Nẵng (Plus code 26M8+PW) |
| Toạ độ | 16.0343683, 108.2172805 |
| Giờ mở cửa | **16:00 – 23:00, tất cả các ngày** |
| Hotline | 0935 000 828 |
| Facebook | facebook.com/Bothugian128ToHuu |
| Google | **4,6★ / 459 đánh giá** · 785 ảnh |
| Ghi chú giá | *Giá chưa bao gồm VAT* (trang 11 menu) |

## 3. Bộ nhận diện hình ảnh

### Logo (chốt 16/11/2026)
- **Logo chính:** mascot **bò đầu bếp** (mũ trắng, khăn xanh, giơ ngón cái) + chữ "Bò Thư Giãn" xanh rêu viền kem. File gốc PNG nền trong suốt → `public/images/logo.png`.
- Logo cũ (không dùng nữa): cốc bia bọt trào; mascot người đàn ông cầm bảng gỗ trên menu in.

### Màu thương hiệu (chốt 16/11/2026)

| Tên | HEX | Vai trò trên web |
| --- | --- | --- |
| Moss Green | `#09321D` | Header, section tối, chữ chính |
| Radiate Orange | `#EB860D` | Nút hành động, băng chữ chạy, giá trên nền tối |
| Kem | `#F5F1D8` | Nền chính, chữ trên nền tối |

Phụ (chỉ dùng trong web, không thuộc bảng màu): cam đậm `#9C4F00` cho chữ nhỏ/giá trên nền kem (đủ tương phản), xanh lá non `#8FC49A` cho nhãn, đĩa món.

### Typography (chốt 16/11/2026)
- **Lucky Chunks** — tiêu đề. Bản gốc thiếu 93/134 ký tự có dấu tiếng Việt → đã **tự dựng bổ sung** (dấu hỏi, dấu nặng, móc ơ/ư vẽ mới theo nét font; ghép với dấu sẵn có): `nguon/font/lucky-chunks/Lucky Chunks VN.ttf`, web dùng `public/fonts/lucky-chunks-vn.woff2`, dựng lại bằng `scripts/build-lucky-chunks-vn.py`. ⚠️ Cần xác nhận bản quyền cho phép chỉnh sửa và dùng trên web.
- **Comfortaa** — chữ thường (đủ dấu tiếng Việt; web tải từ Google Fonts, file gốc trong `nguon/font/comfortaa/`).

### Ngôn ngữ hình ảnh
- Ảnh món trong menu: **cutout nền trong suốt** trên nền đá xám tối, ánh sáng ấm → hợp nền tối.
- Ảnh "đinh": đầu bếp cầm nguyên giàn **xương sườn bò tươi**, thớt bò **"1 mét"**, khói bốc từ nồi.

## 4. Giọng nói thương hiệu (tone of voice)
- Thân mật, vui, chất "nhậu Đà Nẵng": *"Ăn vào một miếng… hết vương vấn sầu!"*, *"càng lai rai càng thấm vị"*.
- Nhấn **độ tươi + tay nghề**: "tươi rói", "hầm xương suốt 12 giờ", "nước chấm độc quyền", "quán tự tay chế biến".
- Dùng nhãn **BEST SELLER / MUST TRY / Đặc sản Gia Lai** để dẫn khách gọi món.

## 5. Thực đơn (12 nhóm, 75 món)

Dữ liệu chi tiết: [src/data/menu.js](src/data/menu.js). Món chủ lực:

| Món | Giá | Nhãn |
| --- | --- | --- |
| Set nhúng lẩu 2 ngăn — thớt bò "1 mét" 5 loại (bắp, nạm, gù, gầu, phile) + 6 loại rau + 2 nước lẩu | 379.000 | Must try |
| Ống tủy nhất dương (hút tủy bằng ống hút) | 199.000 | Best seller |
| Sườn bò núi lửa | 299.000 | Best seller |
| Sườn tảng nướng sốt tiêu | 349.000 | Best seller |
| Bò tơ nướng (tối thiểu 200gr) | 75.000/100gr | Best seller |
| Bò tơ xông hơi tại bàn bằng đá nóng | 165.000 | Must try |
| Nem chua bò tơ (da bò Duy Xuyên, ủ vỏ bắp) | 109.000 | Best seller |
| Hấp thập cẩm | 199.000 | Best seller |
| Gà đen hấp mướp | 529.000/con | Must try |

Nhóm: Khai vị · Gỏi · Hấp · Nướng · Sườn bò nướng · Chiên xào · Hầm & um · Bò nhúng · Lẩu · Gà & vịt · Cơm & mì · Đồ uống (nước, bia, rượu).

## 6. Khách hàng & cảm nhận (Google Maps, 23/10/2026)

- Từ khoá khách nhắc nhiều: **nhân viên nhiệt tình (80)**, không gian thoáng (34), lẩu (25), nhân viên dễ thương (9), không gian ấm cúng (5), sườn bò núi lửa (4), bò mềm (3), lẩu sườn nấu khế (2), lòng bò (2), bò tơ (2).
- Khen: món ngon, trình bày đẹp, không gian mở, nhân viên.
- Chê (cần lưu ý): 1 review gần đây phàn nàn mang nhầm món; 1 review cho rằng ống tủy ít so với giá.
- Chân dung khách: nhóm bạn / đồng nghiệp đi nhậu tối, gia đình ăn lẩu cuối tuần, khách du lịch tìm món bò địa phương.

## 7. Vấn đề phát hiện khi kiểm tra dữ liệu ⚠️

1. **"A Phệ" / "2 Phệ" là tên cũ của quán** (chủ quán xác nhận 16/11/2026); tên hiện tại duy nhất: **Bò Thư Giãn**. Bài Travel+ số 01/2022 (tr. 140–141) viết về nem chua bò tơ của Chef Phạm Tuấn Hải tại 128 Tố Hữu, khi quán còn tên 2 Phệ. Menu in nên đổi các câu "A Phệ" thành "Bò Thư Giãn". Ảnh mâm nem có watermark logo "A Phệ" → không dùng trên web.
2. **Lỗi chính tả trong menu:** "Heneiken lùn" (→ Heineken), "Bơ tơ có da / không da" (→ Bò tơ).
3. **Hai logo** (mascot vs cốc bia) — xem mục 3.
4. **Figma tham khảo** là mẫu của thương hiệu khác ("Ngọc Di – Bánh tôm Hồ Tây") và có comment góp ý "đổi mới khác đi" → web chỉ lấy tinh thần (xanh rêu + cam + kem), không sao chép bố cục.

## 8. Mục tiêu website (giai đoạn FE)

- **Hành động chính:** đặt bàn (form → SMS/gọi hotline; nối API khi có BE).
- Cho khách xem **thực đơn đầy đủ có giá** trước khi đến.
- Truyền tải "tươi – chill – tâm" bằng ảnh món thật.
- Hiển thị đường đi (Google Maps), giờ mở cửa, trạng thái mở/đóng theo giờ Việt Nam.

### Sitemap (one-page)
`Hero (#top)` → `Câu chuyện (#cau-chuyen)` → `Món phải thử (#mon-ngon)` → `Thực đơn (#thuc-don)` → `Đánh giá (#danh-gia)` → `Đặt bàn & bản đồ (#dat-ban)` → `Footer`

### Cần quán cung cấp / xác nhận
- Ảnh không gian quán (hiện chưa có — web dùng bản đồ thay ảnh địa điểm).
- Chọn logo chính thức; file logo vector (SVG/AI).
- Xác nhận giá + tên món sau khi sửa lỗi menu.
- Zalo OA / số Zalo đặt bàn (nếu có).


## 9. Góp ý của quán về website (03/12/2026 — `feeback/Feedback website.docx`)

| # | Góp ý | Đã làm |
| --- | --- | --- |
| 1 | Thay logo | Logo mới chỉ có đầu bò + chữ (`nguon/logo/logo-dau-bo.png`) ở header, intro, footer, favicon, trang gọi món, quản lý |
| 2 | Hero thành GIF cắt từ TVC, như Tian Long | Video TVC tràn toàn màn hình, chữ giữa; tạm dùng mp4 cắt từ TVC, quán gửi GIF thì thay file |
| 3 | Đổi ảnh & chữ "Ba chữ vàng" (nghe như chỉ bán lẩu) | Bỏ True taste / Relaxed mind / Pure heart; Tươi: ảnh bò trên thớt + câu mới (**chờ quán duyệt**); Chill: ảnh khách quây quần + câu của quán; Tâm: ảnh bàn món (đã cắt bỏ watermark "Quán Ngon Đà Thành") |
| 4 | Bỏ "Thớt bò dài 1 mét" | Đã bỏ |
| 5 | Thêm tiêu đề cho Nem chua | "Đặc sản xứ Quảng" |
| 6 | Bỏ khối đóng gói/giỏ quà và khối tạp chí | Đã bỏ |
| 7 | Thực đơn sang trang riêng, có hình món | Trang `/thuc-don/`: trang menu in theo nhóm (bấm phóng to) + bảng giá dạng chữ |
| 8 | "Chill đúng nghĩa" phải là ảnh không gian | 4 ảnh cắt từ TVC: biển hiệu, sân vườn, lẩu ra bàn, bếp ra món |
| 9 | Lồng mascot | 8 mascot ở `public/images/mascot/` (file gốc `nguon/mascot/`): cầm nem (Nem chua), viết món (khối thực đơn, cuối trang thực đơn), bưng món (đầu trang thực đơn), mời vào (đặt bàn), like (footer) |
| 10 | Tham khảo Tian Long, Madame Lân | Hero video, trang thực đơn kiểu menu in + thanh nhóm món cam dính trên |

⚠️ Còn phải quán xử lý:
- Menu in (dùng trên trang thực đơn) còn **logo mascot cũ** ở góc mọi trang và chữ **"A Phệ"** ở trang 6, 17, 22 → cần bản menu thiết kế mới.
- TVC có cảnh neon **"LOVE BBQ – LOVE 2PHE"** (giây 32–33): video nền đã cắt bỏ đoạn này, nhưng bản TVC đầy đủ (nút "Xem TVC") vẫn còn.
- Ảnh "Tâm" lấy từ trang Quán Ngon Đà Thành → xin ảnh gốc của quán.
