const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    cargo: { type: String, required: true },
    // VERIFIQUE SE ESTAS DUAS LINHAS ABAIXO ESTÃO AQUI:
    email: { type: String, required: true, unique: true }, 
    senha: { type: String, required: true },
    dataCriacao: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Usuario', UsuarioSchema);