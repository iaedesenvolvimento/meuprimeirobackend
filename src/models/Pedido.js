const mongoose = require('mongoose');

const PedidoSchema = new mongoose.Schema({
    cliente: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Usuario', 
        required: true 
    },
    itens: [{
        pizza: { type: mongoose.Schema.Types.ObjectId, ref: 'Pizza', required: true },
        quantidade: { type: Number, default: 1 },
        tamanho: { type: String, enum: ['P', 'M', 'G'], required: true }
    }],
    valorTotal: { type: Number, required: true },
    enderecoEntrega: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['Recebido', 'Preparando', 'Em rota', 'Entregue'], 
        default: 'Recebido' 
    },
    dataPedido: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Pedido', PedidoSchema);