const express = require("express");

const router = express.Router();

const dashboardController = require("./dashboardController");

const { verifyToken } = require("../middlewares/authMiddleware");

router.get("/", verifyToken, dashboardController.dashboard);

module.exports = router;