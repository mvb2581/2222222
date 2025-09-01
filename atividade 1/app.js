const express = require('express');
const app = express();
const PORT = 8081;

app.get('/soma/:numeroUm/:numeroDois', (req, res) => {
    try {
        const numeroUm = Number(req.params.numeroUm);
        const numeroDois = Number(req.params.numeroDois);

        if (isNaN(numeroUm) || isNaN(numeroDois)) {
            return res.status(400).send("Os parametros 'numeroUm' e 'numeroDois' devem ser números válidos.");
        }

        const resultadoConta = numeroUm + numeroDois;

        res.status(200).send(`Número ${numeroUm} somado com ${numeroDois} é igual a: ${resultadoConta}`);
    } catch (error) {
        console.error('Erro no servidor ao processar a soma:', error);
        res.status(500).send("Erro interno ao processar a conta.");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor está rodando em http://localhost:${PORT}`);
});
