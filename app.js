const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const dashboardRoutes = require("./dashboard/dashboardRoutes");

// RUTAS
const userRoutes = require("./routes/userRouters");
const authRoutes = require("./routes/authRouters");

// SQLITE
require("./database/sqliteConnection");

dotenv.config();

const app = express();

// =========================
// MIDDLEWARES
// =========================
app.use(cors());

app.use(express.json());

// =========================
// RUTAS
// =========================
app.use("/users", userRoutes);

app.use("/auth", authRoutes);

app.use("/dashboard", dashboardRoutes);

// =========================
// TEST SERVER
// =========================
app.get("/", (req, res) => {
    res.send("API funcionando 🚀");
});

// =========================
// START SERVER
// =========================
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});