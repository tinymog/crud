// index.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para analisar o corpo das requisições
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos da pasta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Simulação de um banco de dados em memória
let users = [];

// Rota para obter usuários
app.get('/users', (req, res) => {
    res.json(users);
});

// Rota para criar um novo usuário
app.post('/users', (req, res) => {
    const { name, email } = req.body;
    const newUser  = { id: users.length + 1, name, email };
    users.push(newUser );
    res.status(201).json(newUser );
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

// Rota para atualizar um usuário
app.put('/users/:id', (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    const user = users.find(u => u.id === parseInt(id));
    if (!user) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    user.name = name;
    user.email = email;
    res.json(user);
});

// Rota para deletar um usuário
app.delete('/users/:id', (req, res) => {
    const { id } = req.params;
    const index = users.findIndex(u => u.id === parseInt(id));
    if (index === -1) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    users.splice(index, 1);
    res.status(204).send();
});
