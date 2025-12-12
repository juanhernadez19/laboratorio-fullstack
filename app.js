const express = require("express");
const cors = require("cors");
require("dotenv").config(); // Importante para leer el PORT y las variables del .env
const sequelize = require("./config/database");
const usuariosRoutes = require("./routes/usuarios");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use("/usuarios", usuariosRoutes);

// Conexión a la DB y arranque del servidor
sequelize.sync().then(() => {
  console.log("✅ Base de datos sincronizada");

  app.listen(process.env.PORT, () => {
    console.log("🚀 Servidor corriendo en el puerto " + process.env.PORT);
  });
});
