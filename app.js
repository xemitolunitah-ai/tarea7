const express = require('express');
const cors = require('cors');

const app = express();

const userRouters = require('./routes/userRouters');
const connection = require('./database/connection');

// CORS
app.use(cors({
    origin: "http://localhost:5173"
}));
// LEER JSON
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Servidor creado con Express.js');
});

// RUTAS
app.use('/users', userRouters);

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000');
});