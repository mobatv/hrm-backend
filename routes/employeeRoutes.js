const express = require('express');
const router = express.Router();
// Đảm bảo đường dẫn đến file model là chính xác
const Employee = require('../models/employeeModel'); 

// Lấy danh sách tất cả nhân viên
router.get('/', async (req, res) => {
  try {
    const employees = await Employee.find(); // Bây giờ Employee sẽ là một function hợp lệ
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: "Lỗi khi lấy danh sách" });
  }
});

// Thêm nhân viên mới
router.post('/add', async (req, res) => {
  try {
    const newEmp = new Employee(req.body);
    await newEmp.save();
    res.json({ message: "✅ Thêm nhân viên thành công!" });
  } catch (err) {
    res.status(500).json({ error: "Lỗi khi thêm nhân viên" });
  }
});

// Cập nhật lịch làm việc
router.put('/update-availability/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { availability } = req.body;
    await Employee.findByIdAndUpdate(id, { availability });
    res.json({ message: "✅ Đã cập nhật lịch làm việc!" });
  } catch (err) {
    res.status(500).json({ error: "Lỗi cập nhật dữ liệu" });
  }
});

module.exports = router;
