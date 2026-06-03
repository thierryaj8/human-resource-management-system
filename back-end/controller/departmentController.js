const Department = require('../model/Department');
const Employee = require('../model/Employee');


const departmentController = {};

departmentController.createDepartment = async (req,res) => {
    const { DepartName } = req.body;

    try {
        const department = await Department.create({ DepartName });
        res.status(201).json(department);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

departmentController.getAllDepartments = async (req,res) => {
    try {
        const departments = await Department.find();
        res.status(200).json(departments);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};
departmentController.getDepartmentById = async (req,res) => {
    try {
        const department = await Department.findById(req.params.id);
        if (!department) {  
            return res.status(404).json({ message: 'Department not found' });
        }
        res.status(200).json({ department });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

departmentController.updateDepartment = async (req,res) => {
    const { DepartName } = req.body;
    try {
        const department = await Department.findByIdAndUpdate(req.params.id, { DepartName }, { new: true });
        if (!department) {
            return res.status(404).json({ message: 'Department not found' });
        }
        res.status(200).json(department);
    }catch(error){
        res.status(500).json({ message: 'Server error' });
    }
};

departmentController.deleteDepartment = async (req,res) => {
    try {
        const department = await Department.findByIdAndDelete(req.params.id);
        if (!department) {
            return res.status(404).json({ message: 'Department not found' });
        }
        res.status(200).json({ message: 'Department deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = departmentController;