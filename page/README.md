# page

Bảng tin game kiểu báo tường (VI/EN) — tĩnh, chạy thẳng trên GitHub Pages, không cần build.

## Cấu trúc

```
index.html
assets/css/style.css
assets/js/app.js
data/products.js          ← sửa nội dung, link, thêm sản phẩm ở đây
donate/<phương thức>/qr.png ← ảnh QR donate (vd: donate/tpbank/qr.png)
games/<id>/cover.jpg      ← ảnh bìa thẻ (tùy chọn, thiếu thì dùng shots/1)
games/<id>/shots/1.jpg    ← ảnh preview gameplay, đánh số 1, 2, 3...
```

Thư mục có sẵn: `tank`, `gold-grabber`.

## Thêm ảnh

- Đuôi hỗ trợ: `.jpg` `.png` `.webp` `.jpeg` — **viết thường** (GitHub Pages phân biệt hoa/thường).
- Đánh số liên tục: `1.jpg, 2.jpg, 3.jpg...` (tối đa 30). Thiếu một số là dừng dò.
- Muốn tên tùy ý: thêm `images: ['a.png', 'b.png']` vào sản phẩm trong `data/products.js`.

## Thêm sản phẩm

1. Tạo `games/<id>/shots/`.
2. Thêm object vào `window.PRODUCTS` trong `data/products.js` (`id` trùng tên thư mục).
3. Link Google Play: `links.play`. Để trống ở khu `mobile` → hiện nút "Sắp có".

## Xem thử

```bash
python -m http.server 8000   # mở http://localhost:8000
```

## Bật GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
