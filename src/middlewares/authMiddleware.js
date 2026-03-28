const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // 1. Pegar o token que vem no cabeçalho (Header) da requisição
    const token = req.header('Authorization');

    if (!token) return res.status(401).json({ mensagem: "Acesso negado. Faça login!" });

    try {
        // 2. Verificar se o token é válido
        const verificado = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
        req.usuarioId = verificado.id;
        next(); // Pode passar!
    } catch (erro) {
        res.status(400).json({ mensagem: "Token inválido!" });
    }
};