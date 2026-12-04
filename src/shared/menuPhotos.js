// Ảnh đúng của quán trong menu PDF đã cung cấp. Toạ độ theo trang 1100 × 1557.
// Menu dùng chung một ảnh cho combo nướng 1 và 2.
const comboPage = '/images/thuc-don/trang-10.webp'
const local = (file, replaces) => ({ src: `/images/menu-items/${file}.webp`, fit: 'contain', ...(replaces ? { replaces } : {}) })
const printed = (page, viewBox, caption) => ({ src: `/images/thuc-don/trang-${String(page).padStart(2, '0')}.webp`, viewBox, ...(caption ? { caption } : {}) })
const riceGroup = printed(23, '30 265 420 380', 'Ảnh nhóm cơm trong menu')
const hotpotGroup = printed(20, '0 380 590 470', 'Ảnh nhóm lẩu trong menu')
export const menuPhotos = {
  'Ba chỉ bò tơ xào nén': local('ba-chi-xao-nen'),
  'Bò nướng lá lốt': local('bo-nuong-la-lot'),
  'Bò sốt lá lốt xúc bánh tráng': local('bo-sot-la-lot'),
  'Bò tái chanh lá é': local('bo-tai-chanh'),
  'Bò tơ um nén': local('bo-to-um-nen'),
  'Đậu khuôn chiên xốc mắm ớt': local('dau-khuon'),
  'Gân đuôi bò um': local('gan-duoi-um'),
  'Khoai tây nướng sốt bò phô mai': local('khoai-tay-pho-mai'),
  'Lá sách bao tử trộn': local('la-sach-tron'),
  'Lá sách, bao tử xào khế': local('la-sach-xao-khe'),
  'Lạp xưởng bò nướng chấm chẩm chéo': local('lap-xuong'),
  'Larb bò': local('larb-bo'),
  'Lưỡi bò xào măng cay': local('luoi-bo-xao-mang'),
  'Lườn ngang sốt tiêu đen chanh dây': local('luon-ngang'),
  'Salad rong nho': local('salad-rong-nho'),
  'Sườn bò núi lửa': local('suon-nui-lua', '/images/mon/suon-nui-lua.webp'),
  'Sườn tảng nướng sốt tiêu': local('suon-tang'),
  'Xáo bò viên bắp bò trụng': local('xao-bo-vien'),
  'Xáo huyết bò tơ': local('xao-huyet'),
  'Bò một nắng muối kiến': printed(4, '0 1130 640 420'),
  'Salad rau má bò tơ': printed(6, '0 200 600 530'),
  'Gỏi rau muống bắp bò': printed(6, '570 770 530 770'),
  'Hấp thập cẩm': printed(8, '0 785 1090 580'),
  'Bò cuộn cuốn rau rừng': printed(7, '30 145 510 540'),
  'Tai heo cuộn bắp bò ủ muối thảo mộc': printed(7, '0 850 540 500'),
  'Tủy ốc bò hấp tiêu xanh': printed(7, '570 150 500 510'),
  'Dồi tiết mỡ bò hấp hành': printed(7, '565 840 520 520'),
  'Lòng bò nướng hoa tiêu': printed(9, '0 830 530 460'),
  'Bò nướng mỡ chài': printed(10, '475 90 620 715', 'Ảnh mâm bò cuốn trong menu'),
  'Nội tâm xào xạc hương quê': printed(14, '580 960 520 580'),
  'Bò tơ cháy riềng lá chanh': printed(14, '480 190 620 310'),
  'Bò kéo pháo': printed(14, '0 650 600 330'),
  'Tủy ốc bò chiên trứng': printed(15, '15 210 330 360'),
  'Ram bò lá lốt': printed(15, '600 200 450 270'),
  'Bò dùm sốt pate': printed(16, '80 1160 300 190'),
  'Bò nhúng mẻ': printed(18, '0 650 400 300'),
  'Bò nhúng ruốc': printed(18, '380 555 390 300'),
  'Bò nhúng ớt': printed(18, '755 485 345 260'),
  'Lẩu bò vẫy đuôi thập cẩm': hotpotGroup,
  'Lẩu riêu cua bắp bò': hotpotGroup,
  'Lẩu sườn bò nấu khế': hotpotGroup,
  'Gà đen hấp mướp': printed(22, '495 300 570 350'),
  'Lẩu gà H’Mông lá é': printed(22, '540 970 560 560'),
  'Vịt cháy tỏi': printed(22, '15 890 510 445'),
  'Cơm chiên bò kim chi': riceGroup,
  'Cơm chiên thịt ruốc': riceGroup,
  'Cơm chiên bò dưa cải': riceGroup,
  'Cơm chiên bò bơ tỏi': riceGroup,
  'Cơm chiên trứng': riceGroup,
  'Bò tơ xông hơi': { src: '/images/google-maps/bo-to-xong-hoi.jpg', replaces: '/images/mon/xong-hoi.webp' },
  'Combo bò cuốn': { src: comboPage, viewBox: '475 90 620 715' },
  'Combo bò nướng 1': { src: comboPage, viewBox: '0 800 500 730' },
  'Combo bò nướng 2': { src: comboPage, viewBox: '0 800 500 730' },
}

export function dishPhoto(item) {
  const photo = menuPhotos[item.name]
  // Ảnh do quản lý tự thay luôn được ưu tiên.
  return item.img && item.img !== photo?.src && item.img !== photo?.replaces ? { src: item.img } : photo
}
