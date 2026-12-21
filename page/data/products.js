/* ==========================================================================
   DỮ LIỆU TRANG — chỉ cần sửa file này để thêm / bớt sản phẩm.
   Ảnh: đặt vào games/<id>/cover.jpg và games/<id>/shots/1.jpg, 2.jpg, 3.jpg ...
   (hỗ trợ .jpg .png .webp .jpeg — tên file viết thường, đánh số liên tục)
   ========================================================================== */

window.SITE = {
  name: { vi: 'Bảng Tin Game', en: 'Game Bulletin' },
  tagline: {
    vi: 'Game tự làm — cập nhật trên tường nhà',
    en: 'Home-made games — pinned on the wall'
  },
  issue: '01',
  /*
    Phương thức donate — mỗi phương thức 1 thư mục: donate/<id>/qr.png
    Chỉ 1 phương thức → popup hiện QR luôn. Từ 2 trở lên → hiện danh sách để chọn.
    info: các dòng có nút "Chép"; để trống value thì dòng đó bị ẩn.
  */
  donate: {
    methods: [
      {
        id: 'tpbank',
        name: 'TPBank',
        color: '#5f2c82',
        qr: 'donate/tpbank/qr.png',
        info: [
          { label: { vi: 'Số tài khoản', en: 'Account no.' }, value: '' },
          { label: { vi: 'Chủ tài khoản', en: 'Account name' }, value: '' }
        ]
      }
      // Thêm phương thức khác, ví dụ:
      // { id: 'momo', name: 'MoMo', color: '#a50064', qr: 'donate/momo/qr.png', info: [] }
    ]
  }
};

/* Thứ tự ở đây = thứ tự các khu trên trang */
window.CATEGORIES = [
  { id: 'mobile', icon: '📱', name: { vi: 'Game di động', en: 'Mobile games' } }
  // Thêm khu mới khi cần, ví dụ:
  // { id: 'mod', icon: '🛠️', name: { vi: 'Mod', en: 'Mods' } }
];

/*
  Trường của mỗi sản phẩm:
  id        : trùng tên thư mục trong games/
  category  : id trong CATEGORIES
  badge     : nhãn nhỏ góc ảnh (Android, PSP...)
  color     : yellow | pink | blue | green | white (tùy chọn)
  isNew     : true → đóng dấu "MỚI"
  status    : { vi, en } tình trạng
  version   : chuỗi phiên bản (tùy chọn)
  links     : play (Google Play), web, video — để '' là ẩn.
              Riêng khu 'mobile': play = '' → hiện nút "Sắp có trên Google Play"
              download: badge 'PSP' (hoặc có khai báo key download) → luôn có nút "Tải về";
              bấm vào mở popup donate, đếm 3 giây rồi hiện link. Để '' → báo "đang cập nhật".
  images    : (tùy chọn) liệt kê tên ảnh cụ thể trong shots/ thay vì tự dò 1,2,3...
*/
window.PRODUCTS = [
  {
    id: 'tank',
    category: 'mobile',
    badge: 'Android',
    color: 'yellow',
    isNew: true,
    title: { vi: 'Game Tank', en: 'Tank Game' },
    desc: {
      vi: 'Điều khiển xe tăng, phá tường, hạ địch qua từng màn.',
      en: 'Drive your tank, break walls and take down enemies level by level.'
    },
    tags: ['tank', 'arcade', 'android'],
    status: { vi: 'Sắp lên Google Play', en: 'Coming to Google Play' },
    links: { play: '', web: '' }
  },
  {
    id: 'gold-grabber',
    category: 'mobile',
    badge: 'Android',
    color: 'green',
    isNew: true,
    title: { vi: 'Game Gắp Vàng', en: 'Gold Grabber' },
    desc: {
      vi: 'Thả móc gắp vàng, kim cương, đạt mục tiêu trước khi hết giờ.',
      en: 'Swing the hook, grab gold and diamonds, hit the target before time runs out.'
    },
    tags: ['gold grabber', 'gap vang', 'casual', 'android'],
    status: { vi: 'Sắp lên Google Play', en: 'Coming to Google Play' },
    links: { play: '', web: '' }
  }
];
