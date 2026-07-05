const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  availability: {
    monday: { type: [String], default: [] }, // Lưu mảng các ca: ['Ca 1', 'Ca 2']
    tuesday: { type: [String], default: [] },
    wednesday: { type: [String], default: [] },
    thursday: { type: [String], default: [] },
    friday: { type: [String], default: [] },
    saturday: { type: [String], default: [] },
    sunday: { type: [String], default: [] },
  }
});

module.exports = mongoose.model('Employee', employeeSchema);
