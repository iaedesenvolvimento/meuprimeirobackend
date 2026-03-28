const express = require('express');
const router = express.Router();
const tarefaController = require('../controllers/tarefaController');
const authMiddleware = require('../middlewares/authMiddleware');

// Aplicamos o middleware em todas as rotas deste arquivo
router.use(authMiddleware);

router.post('/', tarefaController.criarTarefa);
router.get('/', tarefaController.listarMinhasTarefas);
router.put('/:id', tarefaController.atualizarTarefa);
router.delete('/:id', tarefaController.deletarTarefa);

module.exports = router;