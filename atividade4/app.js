const express = require('express')
const app = express()
const PORT = 8081;

app.get('/ano/:ano', (req, res) => {
    const ano = parseInt(req.params.ano, 10)

    if (isNaN(ano)) {
        return res.status(400).send('Erro: o parâmetro deve ser um número válido.')
    }

    const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)

    if (bissexto) {
        res.send(`O ano ${ano} é bissexto.`)
    } else {
        res.send(`O ano ${ano} não é bissexto.`)
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
});






