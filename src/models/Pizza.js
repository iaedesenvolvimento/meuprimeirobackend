const mongoose = require('mongoose');

const PizzaSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    descricao: { type: String, required: true },
    ingredientes: [{ type: String }], // Array de strings: ["Queijo", "Calabresa", "Cebola"]
    categoria: { 
        type: String, 
        enum: ['Salgada', 'Doce', 'Bebida'], 
        default: 'Salgada' 
    },
    precos: {
        P: { type: Number, required: true },
        M: { type: Number, required: true },
        G: { type: Number, required: true }
    },
    imagemUrl: { type: String }, // Link para uma foto da pizza
    disponivel: { type: Boolean, default: true },
    dataCriacao: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Pizza', PizzaSchema);