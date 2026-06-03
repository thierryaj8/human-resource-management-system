const router = require('express').Router();
const employeeController = require('../controller/employeeController');
const auth = require('../middleware/auth');

const { createEmployee, getAllEmployees, getEmployeeById, updateEmployee, deleteEmployee } = employeeController;    
router.post('/employees', auth, createEmployee);
router.get('/employees', auth, getAllEmployees);
router.get('/employees/:id', auth, getEmployeeById);
router.put('/employees/:id', auth, updateEmployee);
router.delete('/employees/:id', auth, deleteEmployee);

module.exports = router;