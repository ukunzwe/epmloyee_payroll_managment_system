const Department = require('../models/Department');

exports.createDepartment = async (req, res) => {
  try {
    const { departmentCode, departmentName } = req.body;
    if (!departmentCode || !departmentName) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const existing = await Department.findOne({ departmentCode });
    if (existing) {
      return res.status(400).json({ message: 'Department code already exists' });
    }
    const department = await Department.create({ departmentCode, departmentName });
    res.status(201).json({ department, message: 'Department created successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.find();
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }
    res.json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);
    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }
    res.json({ message: 'Department deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
