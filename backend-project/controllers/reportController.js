const Salary = require('../models/Salary');
const Employee = require('../models/Employee');
const Department = require('../models/Department');

exports.dailyPayroll = async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    const salaries = await Salary.find({ createdAt: { $gte: start, $lte: end } })
      .populate('employeeId', 'employeeNumber firstName lastName position');
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.weeklyPayroll = async (req, res) => {
  try {
    const end = new Date();
    const start = new Date(end);
    start.setDate(start.getDate() - 7);
    const salaries = await Salary.find({ createdAt: { $gte: start, $lte: end } })
      .populate('employeeId', 'employeeNumber firstName lastName position');
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.monthlyPayroll = async (req, res) => {
  try {
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const month = parseInt(req.query.month) || (new Date().getMonth() + 1);
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59, 999);
    const salaries = await Salary.find({ monthOfPayment: { $gte: start, $lte: end } })
      .populate('employeeId', 'employeeNumber firstName lastName position');
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.employeeReport = async (req, res) => {
  try {
    const employees = await Employee.find().populate('departmentId', 'departmentCode departmentName');
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.departmentReport = async (req, res) => {
  try {
    const departments = await Department.find();
    const report = [];
    for (const dept of departments) {
      const count = await Employee.countDocuments({ departmentId: dept._id });
      report.push({
        department: dept,
        employeeCount: count,
      });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.salaryReport = async (req, res) => {
  try {
    const salaries = await Salary.find()
      .populate('employeeId', 'employeeNumber firstName lastName position departmentId')
      .sort({ monthOfPayment: -1 });
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
