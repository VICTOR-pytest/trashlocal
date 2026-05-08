const mongoose = require('mongoose');
const Schema = require('mongoose').Schema;

 const reportSchema = new Schema({
    lixeiraId:{
        type: String,
        text: String,
        required: true
    },
})