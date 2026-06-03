const router = require('express').Router();
const auth = require('../middleware/auth');
const reportController = require('../controller/reportController');

router.get('/employees-on-leave', auth, reportController.getEmployeesOnLeaveByDepartment);
router.get('/employees', auth, reportController.getEmployeeStatusReport);
router.get('/employees/download', auth, reportController.downloadEmployeeStatusReport);

module.exports = router;
