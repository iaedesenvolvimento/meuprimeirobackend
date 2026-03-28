const Pizza = require('../models/Pizza');

// LISTAR CARDÁPIO (Público)
exports.listarCardapio = async (req, res, next) => {
    try {
        const pizzas = await Pizza.find({ disponivel: true });
        res.json(pizzas);
    } catch (erro) {
        next(erro);
    }
};

// CADASTRAR NOVA PIZZA (Só Admin)
exports.criar = async (req, res, next) => {
    try {
        const novaPizza = new Pizza(req.body);
        await novaPizza.save();
        res.status(201).json(novaPizza);
    } catch (erro) {
        next(erro);
    }
};