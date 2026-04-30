const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

router.get('/usuarios', usuarioController.obtenerUsuarios);
router.post('/login', usuarioController.login);

// NUEVA RUTA para el registro
router.post('/registro', usuarioController.registro);

module.exports = router;