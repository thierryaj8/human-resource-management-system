const mongoose = require('mongoose');

const PositionSchema = new mongoose.Schema({
    posName:{
        type:String,
        required:true
    },
    requiredQualification:{
        type:String,
        required:true
    }
},{timestamps:true});

module.exports = mongoose.model('Position',PositionSchema);