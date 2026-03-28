const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTRO DE NOVO USUÁRIO (Com senha protegida)
exports.registrar = async (req, res, next) => {
    try {
        const { nome, cargo, email, senha } = req.body;

        // 1. Criptografar a senha
        const salt = await bcrypt.genSalt(10);
        const senhaCriptografada = await bcrypt.hash(senha, salt);

        // 2. Criar o usuário no banco
        const novoUsuario = new Usuario({
            nome,
            cargo,
            email,
            senha: senhaCriptografada
        });

        await novoUsuario.save();
        res.status(201).json({ mensagem: "Usuário registrado com sucesso!" });
    } catch (erro) {
        next(erro);
    }
};

// LOGIN (Geração do Token)
exports.login = async (req, res, next) => {
    try {
        const { email, senha } = req.body; // Verifique se "senha" está escrito exatamente assim

        // 1. Procurar o usuário
        const usuario = await Usuario.findOne({ email });
        
        // Se não encontrar o usuário, paramos aqui com um erro 400
        if (!usuario) {
            return res.status(400).json({ mensagem: "E-mail ou senha incorretos" });
        }

        // 2. Se o usuário existe, agora comparamos a senha
        // O "usuario.senha" vem do banco (criptografado)
        // O "senha" vem do req.body (texto puro)
        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        
        if (!senhaValida) {
            return res.status(400).json({ mensagem: "E-mail ou senha incorretos" });
        }

        // 3. Gerar o Token
        const token = jwt.sign(
            { id: usuario._id }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1d' }
        );

        res.json({ token });

    } catch (erro) {
        console.log("ERRO REAL:", erro);
        next(erro);
    }
};