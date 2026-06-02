const Employee = require('../models/Employee');

exports.createEmployee = async (req, res) => {
  try {
    const { employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentId } = req.body;
    if (!employeeNumber || !firstName || !lastName || !address || !position || !telephone || !gender || !departmentId) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const existing = await Employee.findOne({ employeeNumber });
    if (existing) {
      return res.status(400).json({ message: 'Employee number already exists' });
    }
    const employee = await Employee.create({ employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentId });
    res.status(201).json({ employee, message: 'Employee created successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().populate('departmentId', 'departmentCode departmentName');
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate('departmentId', 'departmentCode departmentName');
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
