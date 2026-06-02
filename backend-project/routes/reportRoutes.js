const express = require('express');
const router = express.Router();
const { dailyPayroll, weeklyPayroll, monthlyPayroll, employeeReport, departmentReport, salaryReport } = require('../controllers/reportController');
const auth = require('../middleware/auth');

router.get('/daily', auth, dailyPayroll);
router.get('/weekly', auth, weeklyPayroll);
router.get('/monthly', auth, monthlyPayroll);
router.get('/employees', auth, employeeReport);
router.get('/departments', auth, departmentReport);
router.get('/salaries', auth, salaryReport);

module.exports = router;
