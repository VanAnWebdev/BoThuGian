// Trang menu in (PDF 24 trang của quán) dùng cho mỗi nhóm món — ảnh ở public/images/thuc-don/trang-XX.webp
// ⚠️ Menu in còn logo cũ ở góc trang và chữ "A Phệ" ở trang 6, 17, 22: cần quán thay bản thiết kế mới
export const menuPages = {
  'khai-vi': [3, 4],
  goi: [5, 6],
  hap: [7, 8],
  nuong: [9, 10],
  suon: [11, 12, 13],
  'chien-xao': [14, 15],
  'ham-um': [16],
  nhung: [17, 18, 19],
  lau: [20, 21],
  'ga-vit': [22],
  com: [23],
  'do-uong': [24],
}

export const pageImg = (n) => `/images/thuc-don/trang-${String(n).padStart(2, '0')}.webp`
