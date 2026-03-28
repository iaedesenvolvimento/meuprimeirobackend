const Pedido = require('../models/Pedido');

exports.finalizarPedido = async (req, res, next) => {
    try {
        const novoPedido = new Pedido({
            cliente: req.usuarioId, // Pego automaticamente do Token!
            itens: req.body.itens,
            valorTotal: req.body.valorTotal,
            enderecoEntrega: req.body.enderecoEntrega
        });

        await novoPedido.save();
        res.status(201).json({ mensagem: "Pedido realizado com sucesso!", pedido: novoPedido });
    } catch (erro) {
        next(erro);
    }
};

exports.listarMeusPedidos = async (req, res, next) => {
    try {
        // O .populate('itens.pizza') traz os dados da pizza em vez de só o ID
        const pedidos = await Pedido.find({ cliente: req.usuarioId }).populate('itens.pizza');
        res.json(pedidos);
    } catch (erro) {
        next(erro);
    }
};