const express = require('express')
const mongoose = require('mongoose');
const path = require('path');

require('dotenv').config();
const app = express();


const lixeiraroutes = require('./routes/lixeiraroutes');
const reportroutes = require('./routes/reportroutes');
const nomeroutes = require('./routes/nomeroutes');



//// midleware/////

app.use(express.json());

// CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'views')));

// Rota raiz
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.use('/lixeira', lixeiraroutes);
app.use('/report', reportroutes);
app.use('/nomes', nomeroutes);

app.listen(process.env.PORT,() =>{
    console.log(`Servidor rodando na localhost ${process.env.PORT}`);
})
///conexao com o banco de dados ////
mongoose.connect(process.env.mongoUri).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});