const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
    DepartName:{
        type:String,
        required:true
    }
},{timestamps:true});

module.exports = mongoose.model('Department',departmentSchema);