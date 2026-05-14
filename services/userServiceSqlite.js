const db = require('../database/sqliteConnection');

class UserServiceSqlite {

    getAll() {
        return new Promise((resolve, reject) => {
            db.all("SELECT * FROM users", [], (err, rows) => {
                if (err) reject(err);
                else {
                    console.log("📦 SQLITE DATA:", rows);
                    resolve(rows);
                }
            });
        });
    }

    filterById(id) {
        return new Promise((resolve, reject) => {
            db.get("SELECT * FROM users WHERE id = ?", [id], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    create(data) {
        return new Promise((resolve, reject) => {
            db.run(
                "INSERT INTO users (nombre, apellido, email, telefono) VALUES (?, ?, ?, ?)",
                [data.nombre, data.apellido, data.email, data.telefono],
                function (err) {
                    if (err) reject(err);
                    else resolve(this.lastID);
                }
            );
        });
    }

    update(id, data) {
        return new Promise((resolve, reject) => {
            db.run(
                "UPDATE users SET nombre=?, apellido=?, email=?, telefono=? WHERE id=?",
                [data.nombre, data.apellido, data.email, data.telefono, id],
                function (err) {
                    if (err) reject(err);
                    else resolve(this.changes);
                }
            );
        });
    }

    delete(id) {
        return new Promise((resolve, reject) => {
            db.run("DELETE FROM users WHERE id=?", [id], function (err) {
                if (err) reject(err);
                else resolve(this.changes);
            });
        });
    }
}

module.exports = new UserServiceSqlite();