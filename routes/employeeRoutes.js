const express = require('express');
const router = express.Router();
const Employee = require('../models/employeeModel');

// 1. Lấy danh sách nhân viên
router.get('/', async (req, res) => {
  try {
    const employees = await Employee.find().lean();
    res.json(employees);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// 2. Đăng nhập
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await Employee.findOne({ username, password });
    if (user) {
      res.json({ message: "Thành công", user: { id: user._id, role: user.role, fullName: user.fullName } });
    } else {
      res.status(401).json({ error: "Sai tài khoản hoặc mật khẩu!" });
    }
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// 3. Thêm nhân viên mới
router.post('/add', async (req, res) => {
  try {
    const newEmp = new Employee(req.body);
    await newEmp.save();
    res.json({ message: "✅ Thêm thành công!" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// 4. Cập nhật lịch làm việc
router.put('/update-availability/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { availability } = req.body;
    await Employee.findByIdAndUpdate(id, { availability });
    res.json({ message: "✅ Cập nhật thành công!" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// 5. Xóa nhân viên
router.delete('/delete/:id', async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: "🗑️ Đã xóa thành công!" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
