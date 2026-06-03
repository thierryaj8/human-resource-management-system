const Employee = require('../model/Employee');
const Position = require('../model/Position');
const Department = require('../model/Department');

const employeeController = {};

employeeController.createEmployee = async (req, res) => {
    const { EmpFirstName, EmpLatName, EmpGender, EmpDateOfBirth, EmpEmail, EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DepartName, posName } = req.body;
    try{
        const position = await Position.findById(posName);
        if (!position) {
            return res.status(404).json({ message: 'Position not found' });
        }
        const department = await Department.findById(DepartName);
        if (!department) {
            return res.status(404).json({ message: 'Department not found' });
        }
        const employee = await Employee.create({ EmpFirstName, EmpLatName, EmpGender, EmpDateOfBirth, EmpEmail, EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DepartName, posName });
        res.status(201).json(employee);
    } catch (err) { 
        res.status(500).json({ message: 'Server error' });

    }};

employeeController.getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find().populate('DepartName').populate('posName');
        res.status(200).json(employees);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }};

employeeController.getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id).populate('DepartName').populate('posName');
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json(employee);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

employeeController.updateEmployee = async (req, res) => {
    const { EmpFirstName, EmpLatName, EmpGender, EmpDateOfBirth, EmpEmail, EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DepartName, posName } = req.body;
    try {
        const position = await Position.findById(posName);
        if (!position) {
            return res.status(404).json({ message: 'Position not found' });
        }
        const department = await Department.findById(DepartName);
        if (!department) {
            return res.status(404).json({ message: 'Department not found' });
        }
        const employee = await Employee.findByIdAndUpdate(req.params.id, { EmpFirstName, EmpLatName, EmpGender, EmpDateOfBirth, EmpEmail, EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DepartName, posName }, { new: true });
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json(employee);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

employeeController.deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json({ message: 'Employee deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = employeeController;