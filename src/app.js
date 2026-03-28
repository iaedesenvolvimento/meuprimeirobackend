const express = require('express');
const cors = require('cors');
const conectarBanco = require('./database/db');
const usuarioRoutes = require('./routes/usuarioRoutes');
const authRoutes = require('./routes/authRoutes');
const tarefaRoutes = require('./routes/tarefaRoutes');
const pizzaRoutes = require('./routes/pizzaRoutes'); // Nova rota da Pizzaria
const pedidoRoutes = require('./routes/pedidoRoutes');

const app = express();

// 1. Configurações Iniciais
app.use(cors());
app.use(express.json());

// 2. Middleware de Log (Registra o horário e o método de cada requisição)
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
});

// 3. Função Principal de Inicialização
const iniciarApp = async () => {
    try {
        // Tenta conectar ao banco primeiro para evitar erros de buffering
        await conectarBanco();

        // 4. DEFINIÇÃO DAS ROTAS (Carregadas apenas após conexão com o Banco)
        app.use('/auth', authRoutes);         // Registro e Login
        app.use('/usuarios', usuarioRoutes); // CRUD de Usuários
        app.use('/tarefas', tarefaRoutes);   // Sistema de To-do
        app.use('/pizzas', pizzaRoutes);     // Cardápio da Pizzaria 🍕
        app.use('/pedidos', pedidoRoutes);

        // 5. Middleware de Erro Global (Captura falhas nas rotas acima)
        app.use((err, req, res, next) => {
            console.error("❌ Erro Capturado:", err.message);
            res.status(500).json({ 
                erro: "Algo deu errado!", 
                mensagem: err.message 
            });
        });

        // 6. Inicia o Servidor
        const PORTA = process.env.PORT || 3000;
        app.listen(PORTA, () => {
            console.log(`🚀 Banco Conectado com Sucesso!`);
            console.log(`📡 Servidor da Pizzaria rodando na porta ${PORTA}`);
        });

    } catch (erro) {
        console.error("💥 Falha fatal: O servidor não pôde iniciar.");
        console.error(erro.message);
        process.exit(1); // Encerra o app se não houver conexão com o banco
    }
};

// Executa o motor da aplicação
iniciarApp();