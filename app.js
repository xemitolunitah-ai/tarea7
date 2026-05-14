const express = require('express');
const app = express();

const userRouters = require('./routes/userRouters');
const connection = require('./database/connection');

// IMPORTANTE para leer json
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Servidor creado con Express.js');
});

app.use('/users', userRouters);

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000');
});