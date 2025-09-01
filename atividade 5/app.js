const express = require('express');
const app = express();
const PORT = 8081;  

function getSaudacao(hora) {
    if (hora >= 0 && hora < 12) {
        return 'Bom dia'
    } else if (hora >= 12 && hora < 18) {
        return 'Boa tarde'
    } else if (hora >= 18 && hora <= 23) {
        return 'Boa noite'
    } else {
        return null;
    }
}

app.get('/saudacao/:nome', (req, res) => {
    const nome = req.params.nome
    const hora = parseInt(req.query.hora)

    if (isNaN(hora)) {
        return res.status(400).send('Parâmetro "hora" inválido ou ausente. Envie um número de 0 a 23.');
    }

    const saudacao = getSaudacao(hora)

    if (!saudacao) {
        return res.status(400).send('Hora fora do intervalo válido (0-23).')
    }

    res.send(`${saudacao}, ${nome}!`)
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});

