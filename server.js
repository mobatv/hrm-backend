const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Kết nối Database thành công!"))
  .catch(err => console.error("❌ Lỗi kết nối DB:", err));

const employeeRoutes = require('./routes/employeeRoutes');
app.use('/api/employees', employeeRoutes);

// Middleware bắt lỗi - PHẢI CÓ ĐỦ 4 THAM SỐ (err, req, res, next)
app.use((err, req, res, next) => {
  console.error("🔥 LỖI SERVER CHI TIẾT:", err.stack); 
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => console.log(`🚀 Server chạy tại: http://localhost:${PORT}`));
