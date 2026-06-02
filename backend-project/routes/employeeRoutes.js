const express = require('express');
const router = express.Router();
const { createEmployee, getEmployees, getEmployee, deleteEmployee } = require('../controllers/employeeController');
const auth = require('../middleware/auth');

router.post('/', auth, createEmployee);
router.get('/', auth, getEmployees);
router.get('/:id', auth, getEmployee);
router.delete('/:id', auth, deleteEmployee);

module.exports = router;
