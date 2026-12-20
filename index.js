const express = require('express');
const app = express();
const port = 3000;

let tarefas = [
    {
        id: 0,
        tarefa: "Passear com o cachorro",
        concluida: false,
    },
    {
        id: 1,
        tarefa: "Comprar coisas importantes",
        concluida: false,
    },
];

app.get('/', (req, res) => {
    res.send("");
});

app.get('/tarefas', (req, res) => {
    res.json(tarefas);
});

app.listen(port, () => {
    console.log(`Porta ${port}`);
});