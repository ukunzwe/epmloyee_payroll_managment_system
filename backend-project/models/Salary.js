const mongoose = require('mongoose');

const salarySchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: [true, 'Employee is required'],
  },
  grossSalary: {
    type: Number,
    required: [true, 'Gross salary is required'],
    min: [0, 'Gross salary cannot be negative'],
  },
  totalDeduction: {
    type: Number,
    required: [true, 'Total deduction is required'],
    min: [0, 'Total deduction cannot be negative'],
    default: 0,
  },
  netSalary: {
    type: Number,
    default: 0,
  },
  monthOfPayment: {
    type: Date,
    required: [true, 'Month of payment is required'],
  },
}, { timestamps: true });

salarySchema.pre('save', function (next) {
  this.netSalary = this.grossSalary - this.totalDeduction;
  next();
});

module.exports = mongoose.model('Salary', salarySchema);
