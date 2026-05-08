const mongoose = require('mongoose');
const Schema = require('mongoose').Schema;

const bycrypt = require('bcryptjs');




const nomesSchema = new Schema({
    name:{
        type:String,
        required: true 
    },
    email:{
        type: String,
        required:true,
        lowercase: true,
        unique: true

    },
    
    password:{
        type: String,
        required: true,
        minlength: 6,
        lowercase: true
    }, 
    cpf:{
        type: String, 
        required: true, 
        unique: true,
        select: false
    },
})


module.exports = mongoose.model('nomes', nomesSchema);
module.exports = mongoose;
