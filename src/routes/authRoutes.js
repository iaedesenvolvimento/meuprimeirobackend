const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Rota para cadastrar um novo usuário com senha
router.post('/registrar', authController.registrar);

// Rota para fazer login e receber o Token JWT
router.post('/login', authController.login);

module.exports = router;