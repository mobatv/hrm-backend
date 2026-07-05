const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
// Thay thế app.use(cors()) cũ bằng đoạn này:
const corsOptions = {
  origin: '*', // Cho phép TẤT CẢ các nguồn truy cập
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  preflightContinue: false,
  optionsSuccessStatus: 204,
};
app.use(cors(corsOptions));

app.use(express.json());

// Kết nối MongoDB (Hào dùng MongoDB Atlas hoặc cài local)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Kết nối Database thành công!"))
  .catch(err => console.error("❌ Lỗi kết nối DB:", err));

// Import Routes
const employeeRoutes = require('./routes/employeeRoutes');
app.use('/api/employees', employeeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server chạy tại: http://localhost:${PORT}`));
