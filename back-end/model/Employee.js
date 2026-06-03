const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    EmpFirstName: {
        type:String,
        required:true
    },
    EmpLatName:{
        type:String,
        required:true
    },
    EmpGender:{
        type:String,
        required:true,
        enum:['Male','Female','Other']
    },
    EmpDateOfBirth:{
        type:Date,
        required:true
    },
    EmpEmail:{
        type:String,
        required:true,
        unique:true
    },
    EmpTelephone:{
        type:String,
        required:true
    },
    EmpAddress:{
        type:String,
        required:true
    },
    EmpHireDate:{
        type:Date,
        required:true,
        default:Date.now
    },
    EmpStatus:{
        type:String,
        required:true,
        enum:['ACTIVE','ON LEAVE','LEFT','BLACKLISTED','DECEASED','ON MISSION'],
        default:'ACTIVE'
    },
    DepartName:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Department',
        required:true
    },
    posName:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Position',
        required:true
    }


},{timestamps:true});

module.exports = mongoose.model('Employee',employeeSchema);