const express = require('express');
const app = express();
const port = 3000;

let tarefas = [
    {
        ID: 0,
        TAREFA: "Passear com o cachorro",
        CONCLUIR: false,
    },
];

app.get('/', (req, res) => {
    res.json();
});

app.listen(port, () => {
    console.log(`Porta ${port}`);
    console.log("Hello World")
});