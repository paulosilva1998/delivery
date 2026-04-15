// 1) Importando o Express
const express = require("express");

// 2) Criando a aplicação
const app = express();

// 3) Definindo a porta
const PORT = 3000;

// 4) Rota inicial
app.get("/", (req, res) => {
    res.json({ message: "Bem-vindo à API de Delivery!" });
});

// 5) Rota GET /delivery/:distancia
app.get("/delivery/:distancia", (req, res) => {
    const distancia = parseFloat(req.params.distancia);
    let tempoEstimado = 0;

    if (distancia <= 5) {
        tempoEstimado = 20;
    } else if (distancia > 5 && distancia <= 10) {
        tempoEstimado = 40;
    } else {
        tempoEstimado = 60;
    }
    
    res.json({
        distancia: distancia,
        tempoEstimado: tempoEstimado
    });
});

// 6) Iniciando o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});