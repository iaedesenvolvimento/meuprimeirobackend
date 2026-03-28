const Tarefa = require('../models/Tarefa');

exports.criarTarefa = async (req, res, next) => {
    try {
        const novaTarefa = new Tarefa({
            titulo: req.body.titulo,
            descricao: req.body.descricao,
            usuario: req.usuarioId // Pego automaticamente do Token!
        });

        await novaTarefa.save();
        res.status(201).json(novaTarefa);
    } catch (erro) {
        next(erro);
    }
};

exports.listarMinhasTarefas = async (req, res, next) => {
    try {
        // Buscamos apenas as tarefas que pertencem ao usuário logado
        const tarefas = await Tarefa.find({ usuario: req.usuarioId });
        res.json(tarefas);
    } catch (erro) {
        next(erro);
    }
};

exports.atualizarTarefa = async (req, res, next) => {
    try {
        const tarefaAtualizada = await Tarefa.findOneAndUpdate(
            { _id: req.params.id, usuario: req.usuarioId },
            req.body,
            { new: true }
        );

        if (!tarefaAtualizada) {
            return res.status(404).json({ mensagem: "Tarefa não encontrada ou não pertence a você." });
        }

        res.json(tarefaAtualizada);
    } catch (erro) {
        next(erro);
    }
};

exports.deletarTarefa = async (req, res, next) => {
    try {
        const tarefaDeletada = await Tarefa.findOneAndDelete({
            _id: req.params.id,
            usuario: req.usuarioId
        });

        if (!tarefaDeletada) {
            return res.status(404).json({ mensagem: "Tarefa não encontrada ou não pertence a você." });
        }

        res.json({ mensagem: "Tarefa removida com sucesso!" });
    } catch (erro) {
        next(erro);
    }
};