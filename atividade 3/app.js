const express = require('express');
const app = express();
const PORT = 8081;

app.get('/operacao/:tipo', (req, res) => {
    const { tipo } = req.params;
    const { numUm, numDois } = req.query;

    const numero1 = parseFloat(numUm);
    const numero2 = parseFloat(numDois);


    if (isNaN(numero1) || isNaN(numero2)) {
        return res.status(400).send('Erro: Os parâmetros "numUm" e "numDois" devem ser números válidos.');
    }

    let resultado;

    if (tipo === 'soma') {
        resultado = numero1 + numero2;
    } else if (tipo === 'subtracao') {
        resultado = numero1 - numero2;
    } else if (tipo === 'multiplicacao') {
        resultado = numero1 * numero2;
    } else if (tipo === 'divisao') {
        if (numero2 === 0) {
            return res.status(400).send('Erro: Divisão por zero não é permitida.');
        }
        resultado = numero1 / numero2;
    } else {
        return res.status(400).send('Erro: Operação inválida. Use soma, subtracao, multiplicacao ou divisao.');
    }


    res.send(`Resultado da ${tipo} entre ${numero1} e ${numero2} é: ${resultado}`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
