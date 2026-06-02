const express = require('express');
const router = express.Router();
const { createSalary, getSalaries, getSalary, updateSalary, deleteSalary } = require('../controllers/salaryController');
const auth = require('../middleware/auth');

router.post('/', auth, createSalary);
router.get('/', auth, getSalaries);
router.get('/:id', auth, getSalary);
router.put('/:id', auth, updateSalary);
router.delete('/:id', auth, deleteSalary);

module.exports = router;
