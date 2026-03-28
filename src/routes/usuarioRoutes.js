const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const authMiddleware = require('../middlewares/authMiddleware'); // O segurança


// Definimos o caminho e qual função do controller deve ser executada
// Rota protegida (Só com Token)
router.delete('/:id', authMiddleware, usuarioController.deletar);
router.get('/', usuarioController.listarTodos);
router.get('/:id', usuarioController.buscarPorId);
router.post('/', usuarioController.criar);
router.put('/:id', usuarioController.atualizar);
router.delete('/:id', usuarioController.deletar);

module.exports = router;