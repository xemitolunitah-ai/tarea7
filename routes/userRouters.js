const express = require('express');
const router = express.Router();

const { verifyToken } = require('../middlewares/authMiddleware');
const controller = require('../controllers/userController');

// 🔓 register sin token
router.post('/', controller.createUser);

// 🔐 protegidas
router.get("/", verifyToken, controller.getAllUsers);
router.get("/:id", verifyToken, controller.getUser);
router.put("/:id", verifyToken, controller.updateUser);
router.delete("/:id", verifyToken, controller.deleteUser);

module.exports = router;