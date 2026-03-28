const mongoose = require('mongoose');

const TarefaSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    descricao: { type: String },
    concluida: { type: Boolean, default: false },
    // Aqui esta o segredo: o ID do usuário que criou a tarefa
    usuario: { type: mongoose.Schema.Types.ObjectId, 
        ref: 'Usuario', 
        required: true 
    },
    dataCriacao: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Tarefa', TarefaSchema);
