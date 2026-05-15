const db = require('../database/sqliteConnection');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sqliteService = require("../services/userServiceSqlite");

const { SECRET } = require("../middlewares/authMiddleware");
// REGISTER
exports.register = (req, res) => {
    const { nombre, apellido, email, telefono, password } = req.body;

    db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
        if (err) return res.status(500).json({ error: err.message });

        if (user) {
            return res.status(400).json({ message: "Usuario ya existe" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        db.run(
            `INSERT INTO users (nombre, apellido, email, telefono, password)
             VALUES (?, ?, ?, ?, ?)`,
            [nombre, apellido, email, telefono, hashedPassword],
            function (err) {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }

                res.status(201).json({ message: "Usuario registrado" });
            }
        );
    });
};

// LOGIN

exports.login = (req, res) => {

    const { email, password } = req.body;

    db.get(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async (err, user) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            // usuario no existe
            if (!user) {
                return res.status(401).json({
                    message: "Usuario no encontrado"
                });
            }

            // comparar password bcrypt
            const validPassword = await bcrypt.compare(
                password,
                user.password
            );

            if (!validPassword) {
                return res.status(401).json({
                    message: "Contraseña incorrecta"
                });
            }

            // JWT HS256
            const token = jwt.sign(
                {
                    id: user.id,
                    email: user.email
                },
                SECRET,
                {
                    algorithm: "HS256",
                    expiresIn: "1h"
                }
            );

            res.json({
                ok: true,
                token,
                user: {
                    id: user.id,
                    nombre: user.nombre,
                    apellido: user.apellido,
                    email: user.email
                }
            });
        }
    );
};