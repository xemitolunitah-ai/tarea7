const express = require('express');
const router = express.Router();

const {
    getAllUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
} = require('../controllers/userController');

// obtener usuarios
router.get('/', getAllUsers);

// obtener uno
router.get('/:id', getUser);

// crear usuario
router.post('/', createUser);

// actualizar usuario
router.put('/:id', updateUser);

// eliminar usuario
router.delete('/:id', deleteUser);

module.exports = router;