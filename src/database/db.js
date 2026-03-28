const mongoose = require('mongoose');
require('dotenv').config();

const conectarBanco = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, { 
            serverSelectionTimeoutMS: 5000, 
            family: 4 
        });
        console.log("✅ Conectado ao MongoDB com sucesso!");
    } catch (erro) {
        console.error("❌ Erro ao conectar ao banco:", erro);
        process.exit(1); // Fecha o app se não conseguir conectar
    }
};

module.exports = conectarBanco; // Certifique-se de que o nome aqui é igual ao da função