const express = require('express');
const router = express.Router();
const { createDepartment, getDepartments, getDepartment, deleteDepartment } = require('../controllers/departmentController');
const auth = require('../middleware/auth');

router.post('/', auth, createDepartment);
router.get('/', auth, getDepartments);
router.get('/:id', auth, getDepartment);
router.delete('/:id', auth, deleteDepartment);

module.exports = router;
