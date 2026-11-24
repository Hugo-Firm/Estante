const express = require('express');
const cors = require('cors');
const path = require('path');
const sequelize = require('./config/database');

const livroRoutes = require('./routes/livroRoutes');

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Serve o front (pasta "public" na raiz do projeto, fora de src)
app.use(express.static(path.join(__dirname, '..', 'public')));

// Rota principal dos livros
app.use('/api/livros', livroRoutes);

// Rota de teste da API
app.get('/api', (req, res) => {
    res.json({
        mensagem: 'API de Livros funcionando!'
    });
});

async function iniciarServidor() {
    try {
        await sequelize.authenticate();
        console.log('Conectado ao PostgreSQL com sucesso!');

        await sequelize.sync();
        console.log('Tabelas sincronizadas!');

        const porta = process.env.PORT || 3000;
        app.listen(porta, () => {
            console.log(`Servidor rodando na porta ${porta}`);
        });

    } catch (error) {
        console.error('Erro ao iniciar aplicação:', error);
    }
}

iniciarServidor();