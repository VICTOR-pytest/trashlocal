const mongoose = require('mongoose');
const Schema = require('mongoose').Schema;



const lixeiraSchema = new Schema({

    name:{
        type: String,
        required: true

    }, 
    tipo:{
        type: String,
        required: true
    },

    lagura:{
        type:String,
        required:true
    },

    comprimento:{
        type: String,
        required: true
    }, 

    altura:{
        type: String,
        required: true
    }, 

    status:{
        type: String,
        default: "disponivel"
    }, 

    Id:{
        type:String,
        required: true,
        unique: true
    },




});


const lixeira = mongoose.model('lixeira', lixeiraSchema);

module.exports = lixeira;
