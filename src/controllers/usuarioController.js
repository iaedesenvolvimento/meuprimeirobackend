const Usuario = require('../models/Usuario');

// 1. LISTAR TODOS (Busca no MongoDB)
exports.listarTodos = async (req, res, next) => {
    try {
        // .find() sem argumentos traz tudo do banco
        const usuarios = await Usuario.find();
        res.json(usuarios);
    } catch (erro) {
        next(erro);
    }
};

// 2. BUSCAR POR ID
exports.buscarPorId = async (req, res, next) => {
    try {
        // O MongoDB usa _id por padrão (um código de letras e números)
        const usuario = await Usuario.findById(req.params.id);
        
        if (!usuario) {
            return res.status(404).json({ mensagem: "Usuário não encontrado." });
        }
        res.json(usuario);
    } catch (erro) {
        next(erro);
    }
};

// 3. CRIAR (Salvar na Nuvem)
exports.criar = async (req, res, next) => {
    try {
        // Criamos uma nova instância do modelo com os dados do corpo (req.body)
        const novoUsuario = new Usuario(req.body);
        
        // Salvamos no banco de dados
        await novoUsuario.save();
        
        res.status(201).json(novoUsuario);
    } catch (erro) {
        next(erro);
    }
};

// 4. ATUALIZAR (PUT)
exports.atualizar = async (req, res, next) => {
    try {
        // { new: true } serve para retornar o usuário já atualizado
        const usuarioAtualizado = await Usuario.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );

        if (!usuarioAtualizado) {
            return res.status(404).json({ mensagem: "Usuário não encontrado." });
        }
        res.json(usuarioAtualizado);
    } catch (erro) {
        next(erro);
    }
};

// 5. DELETAR
exports.deletar = async (req, res, next) => {
    try {
        const usuarioDeletado = await Usuario.findByIdAndDelete(req.params.id);
        
        if (!usuarioDeletado) {
            return res.status(404).json({ mensagem: "Usuário não encontrado." });
        }
        
        res.json({ mensagem: "Usuário removido com sucesso do MongoDB!" });
    } catch (erro) {
        next(erro);
    }
};