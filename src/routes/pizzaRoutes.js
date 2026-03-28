const express = require('express');
const router = express.Router();
const pizzaController = require('../controllers/pizzaController');
const authMiddleware = require('../middlewares/authMiddleware');

// Rota pública: qualquer um vê o cardápio
router.get('/', pizzaController.listarCardapio);

// Rota protegida: só quem tem TOKEN pode cadastrar pizzas
router.post('/', authMiddleware, pizzaController.criar);

module.exports = router;