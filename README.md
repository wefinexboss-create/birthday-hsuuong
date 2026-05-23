# 🎂 Thiệp Mời Sinh Nhật Cao Cấp

Trang web thiệp mời sinh nhật sang trọng với thiết kế modern, hiệu ứng bong bóng, countdown, gallery slider và nhạc nền.

## ✨ Tính Năng

- 🎈 **Bong bóng bay** động tự động
- ⏳ **Countdown** đếm ngược đến sự kiện
- 🖼️ **Gallery Slider** ảnh đẹp mắt
- 🎵 **Nhạc nền** tự động phát (có nút bật/tắt)
- 🎊 **Hiệu ứng Confetti** khi mở trang
- 📱 **Responsive** hoàn toàn (mobile/desktop)
- ✍️ **AOS Animation** scroll mượt
- 🌟 **Premium UI** với vàng gold + đen luxury

## 📂 Cấu Trúc Files

```
sinh-nhat/
├── index.html     (HTML chính)
├── style.css      (CSS thiết kế)
├── script.js      (JavaScript logic)
├── vercel.json    (Cấu hình Vercel)
└── README.md      (Hướng dẫn này)
```

## 🚀 Deploy lên Vercel (Miễn Phí)

### Cách 1: Deploy qua GitHub (Dễ nhất)

**Bước 1:** Tạo GitHub Repo
- Truy cập https://github.com/new
- Đặt tên repo (ví dụ: `birthday-invitation`)
- Chọn "Public"
- Click "Create repository"

**Bước 2:** Push code lên GitHub
```powershell
cd c:\Users\Bi\Desktop\tool\sinh-nhat
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git branch -M main
git push -u origin main
```
*(Thay `YOUR-USERNAME` và `YOUR-REPO-NAME`)*

**Bước 3:** Deploy trên Vercel
- Truy cập https://vercel.com/new
- Đăng nhập bằng GitHub
- Click "Import Project"
- Chọn repo vừa tạo
- Chọn "HTML" framework (nếu được hỏi)
- Click "Deploy"

**Done!** 🎉 Site sẽ lên online trong 30s-2 phút.

---

### Cách 2: Upload trực tiếp (Nếu không có GitHub)

- Truy cập https://vercel.com/new
- Drag & drop toàn bộ folder `sinh-nhat` vào upload
- Hoặc connect GitHub account rồi follow Cách 1

---

## 🎨 Tùy Chỉnh

Chỉnh sửa thông tin trong `index.html`:

```html
<!-- Tên chủ tiệc -->
<h2 class="host-name">Nguyễn Minh - Sinh nhật lần thứ 30</h2>

<!-- Ngày giờ -->
<p class="meta"><i class="fa-regular fa-calendar"></i> 15 Tháng 9, 2026 &nbsp; • &nbsp; <i class="fa-regular fa-clock"></i> 19:00</p>

<!-- Địa điểm -->
<p class="meta"><i class="fa-solid fa-location-dot"></i> Khách sạn Grand Hà Nội</p>

<!-- Ngày countdown trong script.js -->
const target = new Date('2026-09-15T19:00:00');
```

Chỉnh màu bong bóng trong `script.js`:
```javascript
const balloonColors = ["#d4af37","#ffd27a","#ffe9b3","#c9a16b"];
// Thêm/thay màu hex theo ý thích
```

---

## 💻 Chạy Locally

```powershell
cd c:\Users\Bi\Desktop\tool\sinh-nhat
python -m http.server 5500
# Mở http://localhost:5500
```

---

## 📋 Yêu Cầu

- **Modern Browser** (Chrome, Edge, Firefox, Safari)
- **JavaScript enabled**
- **Internet** (để load Google Fonts, Unsplash images, CDN)

---

## 🔧 Công Nghệ

- **HTML5** - Semantic
- **CSS3** - Grid, Flexbox, Gradients
- **Vanilla JavaScript** - Canvas particles (balloons)
- **CDN Libraries:**
  - Google Fonts (Playfair Display, Poppins)
  - Font Awesome 6 (Icons)
  - AOS (Scroll animations)
  - Canvas Confetti (Hiệu ứng pháo hoa)

---

## 📞 Support

Nếu cần chỉnh sửa thêm, edit files và push lên GitHub:
```powershell
git add .
git commit -m "Update: description"
git push
```
Vercel sẽ auto-redeploy 🔄

---

**Made with ❤️ for Birthday Celebrations** 🎂✨
