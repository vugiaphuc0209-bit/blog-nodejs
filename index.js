const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>Đây là trang giới thiệu</h1>
    <p>Thông tin chi tiết về Vũ Gia Phúc sẽ hiển thị ở đây.</p>
    <a href="/gioi-thieu">Bấm vào đây để xem trang Giới thiệu</a>
  `);
});

app.get('/gioi-thieu', (req, res) => {
  res.send(`
    <h1>Chào mừng đến với trang chủ</h1>
    <p>Tôi tên là Vũ Gia Phúc, MSSV: 2606042024, Lớp: 20THL</p>
    <a href="/">Quay lại trang chủ</a>
  `);
});

app.listen(port, () => {
  console.log(`Server đang chạy tại http://localhost:${port}`);
});