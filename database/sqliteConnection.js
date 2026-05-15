const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, '../database.db');

console.log("📁 USANDO DB:", dbPath);

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.log("❌ SQLite ERROR:", err.message);
    } else {
        console.log("✅ SQLite conectado");
    }
});

// 🔥 CREAR TABLA ANTES DE EXPORTAR
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            apellido TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            telefono TEXT,
            password TEXT NOT NULL
        )
    `, (err) => {
        if (err) {
            console.log("❌ ERROR CREANDO TABLA:", err.message);
        } else {
            console.log("✅ TABLA USERS LISTA");
        }
    });
});

module.exports = db;