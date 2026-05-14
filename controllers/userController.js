const mongoService = require('../services/userService');
const sqliteService = require('../services/userServiceSqlite');
// para sql o mongo

const useMongo = false; // 👈 cambia aquí: true = Mongo / false = SQLite

// GET ALL
exports.getAllUsers = async (req, res) => {
    try {
        const service = useMongo ? mongoService : sqliteService;
        const users = await service.getAll();
        res.json({ users });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET BY ID
exports.getUser = async (req, res) => {
    try {
        const service = useMongo ? mongoService : sqliteService;
        const user = await service.filterById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CREATE
exports.createUser = async (req, res) => {
    try {
        const service = useMongo ? mongoService : sqliteService;
        await service.create(req.body);

        res.status(201).send("Usuario Registrado");
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// UPDATE
exports.updateUser = async (req, res) => {
    try {
        const service = useMongo ? mongoService : sqliteService;

        const user = await service.filterById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }

        await service.update(req.params.id, req.body);
        res.send("Usuario actualizado");
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE
exports.deleteUser = async (req, res) => {
    try {
        const service = useMongo ? mongoService : sqliteService;

        const user = await service.filterById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }

        await service.delete(req.params.id);
        res.send("Usuario eliminado");
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};