const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.db', (err) => {
    if (err) {
        console.log("❌ Error SQLite:", err.message);
    } else {
        console.log("✅ SQLite conectado");
    }
});

db.run(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    apellido TEXT,
    email TEXT,
    telefono TEXT,
    password TEXT
)
`);

module.exports = db;