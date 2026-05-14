const mongoose = require('mongoose');
const config = require('../config');

const db = config.db;

mongoose.connect(`mongodb://127.0.0.1:27017/mydb4`)
.then(() => {
    console.log('✅ conexion exitosa');
})
.catch((err) => {
    console.log('❌ error real al conectarse:');
    console.log(err);
});

module.exports = mongoose;