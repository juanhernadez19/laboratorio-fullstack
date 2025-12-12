const express = require("express");
const router = express.Router();
const controller = require("../controllers/usuariosController");

// Rutas CRUD
router.get("/usuarios", controller.getUsuarios);        // Obtener todos
router.get("/usuarios/:id", controller.getUsuario);      // Obtener por ID
router.post("/usuarios", controller.createUsuario);     // Crear usuario
router.put("/usuarios/:id", controller.updateUsuario);   // Actualizar usuario
router.delete("/usuarios/:id", controller.deleteUsuario); // Eliminar usuario

module.exports = router;
