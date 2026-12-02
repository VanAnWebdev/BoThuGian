# Bò Thư Giãn — Website (Frontend)

One-page site cho quán bò tơ Bò Thư Giãn, 128 Tố Hữu, Đà Nẵng. Thông tin thương hiệu: [profile.md](profile.md).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # xuất ra dist/
npm test         # test logic giờ mở cửa / đặt bàn (node:test, không cần thư viện)
```

## Cấu trúc

```
├── index.html              # meta SEO, Comfortaa (Google Fonts), preload Lucky Chunks
├── profile.md              # brand profile
├── nguon/                  # file gốc khách gửi (ảnh to, font, logo gốc) — KHÔNG đưa lên git
│   ├── anh/nem-chua/       # ảnh gốc đã đặt tên theo nội dung
│   ├── font/               # lucky-chunks/, comfortaa/
│   └── logo/
├── scripts/build-lucky-chunks-vn.py  # dựng lại font tiếng Việt từ nguon/font/lucky-chunks
├── public/
│   ├── favicon-v3.png      # icon tab: logo đầu bò (đổi tên file mỗi lần thay để trình duyệt bỏ cache)
│   ├── fonts/lucky-chunks-vn.woff2  # Lucky Chunks đã bổ sung dấu tiếng Việt (tiêu đề)
│   └── images/
│       ├── logo.png        # logo gốc đã tách nền (dùng cho in ấn / og:image)
│       ├── logo.webp       # bản nhẹ cho thanh điều hướng
│       ├── dau-bep.webp    # chân dung đầu bếp (trang 11 menu)
│       ├── nem-chua/       # ảnh section Nem chua (xuất từ nguon/, WebP)
│       ├── thuc-don/       # trang menu in (PDF) cho trang /thuc-don/
│       ├── mascot/         # 8 tư thế mascot bò đầu bếp
│       ├── khong-gian/     # ảnh không gian (cắt từ TVC + ảnh quán gửi)
│       └── mon/            # ảnh món cắt nền + khói (trích từ menu PDF)
└── src/
    ├── main.jsx · App.jsx  # ghép các section theo thứ tự trang
    ├── thucdon/            # trang /thuc-don/: menu in theo nhóm + bảng giá (MenuPage.jsx)
    ├── data/
    │   ├── brand.js        # địa chỉ, giờ, hotline, link — sửa 1 chỗ dùng mọi nơi
    │   └── menu.js         # 12 nhóm, 75 món + 3 món "phải thử"
    ├── lib/
    │   ├── motion.js       # GSAP + ScrollTrigger + Lenis (cuộn mượt), intro, nút hút chuột, đếm số
    │   ├── hours.js        # trạng thái mở/đóng theo giờ VN, khung giờ đặt bàn
    │   └── hours.test.js
    ├── styles/base.css     # token màu, cỡ chữ, nút pill, chữ tách từ
    └── components/         # mỗi section 1 cặp .jsx + .css
        ├── ui.jsx          # Btn (magnetic), Split (tách từ), Sticker (tem xoay)
        ├── Intro           # rót bia vào logo → kéo màn mở trang (1 lần / phiên)
        ├── Cursor          # con trỏ tuỳ biến, nhãn theo vùng data-cursor
        ├── Nav             # pill trượt theo mục đang xem, ẩn/hiện khi cuộn, menu mobile
        ├── Hero            # chữ trồi từng từ, ảnh + món cắt nền parallax theo chuột
        ├── Marquee         # băng chữ chạy theo vận tốc cuộn
        ├── Story           # Ba chữ vàng: ghim + lật Tươi → Chill → Tâm
        ├── NemChua         # nem chua bò tơ: cách làm, đóng gói mang về, bài báo Travel+
        ├── Signature       # món phải thử so le, xoay theo cuộn, nghiêng 3D theo chuột
        ├── Space           # ảnh polaroid bay vào xếp lại, số đếm đánh giá
        ├── Menu            # khối giới thiệu thực đơn, dẫn sang trang /thuc-don/
        ├── Booking         # form đặt bàn + bản đồ + trạng thái mở cửa
        └── Footer          # tên quán trồi từng chữ
```

Thêm `?nointro` vào URL để bỏ qua màn intro khi test. Thêm `?static` để tắt mọi hiệu ứng và hiện đủ nội dung ở trạng thái cuối — dùng khi nhập trang vào Figma (plugin html.to.design) hoặc chụp màn hình. Hiệu ứng tự tắt khi máy bật "giảm chuyển động".

## Thay tư liệu thật

- **Video quán (TVC):** đã có ở `public/media/` — `tvc-hero.mp4` chạy nền khung ảnh hero (không tiếng), `tvc.mp4` phát có tiếng khi bấm "Xem TVC". Khai báo trong `video` của [src/data/brand.js](src/data/brand.js); để `null` thì hero quay về ảnh. File gốc 4K nằm ở `feeback/` (không đưa lên git).
- **Ảnh chất lượng cao:** thay file cùng tên trong `public/images/` (ảnh hiện tại trích từ menu PDF, 300–800px).

## Nối backend sau này

- **Đặt bàn:** `submit()` trong [src/components/Visit.jsx](src/components/Visit.jsx) hiện gom form thành tin nhắn SMS gửi hotline. Khi có API, thay `setMessage(...)` bằng `fetch('/api/bookings', …)`.
- **Thực đơn:** [src/data/menu.js](src/data/menu.js) đã ở dạng JSON-friendly (`{ name, price, tag, note, unit }`) — đổi sang fetch từ API là đủ.
