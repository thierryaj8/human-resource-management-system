const departmentController = require('../controller/departmentController');
const auth = require('../middleware/auth');
const router = require('express').Router();

const { createDepartment, getAllDepartments, getDepartmentById, updateDepartment, deleteDepartment } = departmentController;

router.post('/departments', auth, createDepartment);
router.get('/departments', auth, getAllDepartments);
router.get('/departments/:id', auth, getDepartmentById);
router.put('/departments/:id', auth, updateDepartment);
router.delete('/departments/:id', auth, deleteDepartment);

module.exports = router;