const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware); // Proteção total

router.post('/', pedidoController.finalizarPedido);
router.get('/meus-pedidos', pedidoController.listarMeusPedidos);

module.exports = router;