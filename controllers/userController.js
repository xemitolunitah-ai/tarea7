const sqliteService = require('../services/userServiceSqlite');


// GET ALL
exports.getAllUsers = async (req, res) => {
    try {
        const users = await sqliteService.getAll();
        res.json({ users });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET ONE
exports.getUser = async (req, res) => {
    try {
        const user = await sqliteService.filterById(req.params.id);
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CREATE
exports.createUser = async (req, res) => {
    const { nombre, apellido, email, telefono, password } = req.body;

    // VALIDACIÓN TELÉFONO
    if (!/^\d{9}$/.test(telefono)) {
        return res.status(400).json({
            message: "El teléfono debe tener exactamente 9 dígitos"
        });
    }

    try {
        const result = await sqliteService.create({
            nombre,
            apellido,
            email,
            telefono,
            password
        });

        res.status(201).json({
            message: "Usuario registrado",
            id: result
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// UPDATE
exports.updateUser = async (req, res) => {
    const { telefono } = req.body;

    // 🔥 VALIDACIÓN TAMBIÉN AQUÍ
    if (!/^\d{9}$/.test(telefono)) {
        return res.status(400).json({
            message: "El teléfono debe tener exactamente 9 dígitos"
        });
    }

    try {
        await sqliteService.update(req.params.id, req.body);
        res.json({ message: "Usuario actualizado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE
exports.deleteUser = async (req, res) => {
    try {
        await sqliteService.delete(req.params.id);
        res.json({ message: "Usuario eliminado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};