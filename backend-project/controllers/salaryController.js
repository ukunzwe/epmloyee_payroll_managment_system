const Salary = require('../models/Salary');
const Employee = require('../models/Employee');

exports.createSalary = async (req, res) => {
  try {
    const { employeeId, grossSalary, totalDeduction, monthOfPayment } = req.body;
    if (!employeeId || grossSalary === undefined || monthOfPayment === undefined) {
      return res.status(400).json({ message: 'Employee, gross salary, and month of payment are required' });
    }
    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    const netSalary = Number(grossSalary) - Number(totalDeduction || 0);
    const salary = await Salary.create({ employeeId, grossSalary, totalDeduction: totalDeduction || 0, netSalary, monthOfPayment });
    res.status(201).json({ salary, message: 'Salary record created successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSalaries = async (req, res) => {
  try {
    const salaries = await Salary.find().populate('employeeId', 'employeeNumber firstName lastName position');
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSalary = async (req, res) => {
  try {
    const salary = await Salary.findById(req.params.id).populate('employeeId', 'employeeNumber firstName lastName position');
    if (!salary) {
      return res.status(404).json({ message: 'Salary record not found' });
    }
    res.json(salary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateSalary = async (req, res) => {
  try {
    const { grossSalary, totalDeduction, monthOfPayment } = req.body;
    const salary = await Salary.findById(req.params.id);
    if (!salary) {
      return res.status(404).json({ message: 'Salary record not found' });
    }
    if (grossSalary !== undefined) salary.grossSalary = grossSalary;
    if (totalDeduction !== undefined) salary.totalDeduction = totalDeduction;
    if (monthOfPayment !== undefined) salary.monthOfPayment = monthOfPayment;
    salary.netSalary = salary.grossSalary - salary.totalDeduction;
    await salary.save();
    res.json({ salary, message: 'Salary record updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteSalary = async (req, res) => {
  try {
    const salary = await Salary.findByIdAndDelete(req.params.id);
    if (!salary) {
      return res.status(404).json({ message: 'Salary record not found' });
    }
    res.json({ message: 'Salary record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
