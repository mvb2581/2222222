const express = require('express');
const app = express();
const PORT = 8081;

app.get('/calculadora', (req, res) => {
    try {
        const { operacao, numUm, numDois } = req.query;

        const numero1 = parseFloat(numUm);
        const numero2 = parseFloat(numDois);

        if (isNaN(numero1) || isNaN(numero2)) {
            return res.status(400).send('Erro: número um e número dois devem ser números válidos.');
        }

        let resultado;
        switch (operacao) {
            case 'soma':
                resultado = numero1 + numero2;  
                break;
            case 'subtracao':
                resultado = numero1 - numero2;
                break;
            case 'multiplicacao':
                resultado = numero1 * numero2;
                break;
            case 'divisao':
                if (numero2 === 0) {
                    return res.status(400).send('Erro: divisão por zero não é permitida.');
                } 
                resultado = numero1 / numero2;
                break;      
            default:
                return res.status(400).send('Erro: operação inválida. Use soma, subtracao, multiplicacao ou divisao.');
        }
        res.send(`O resultado da ${operacao} entre ${numero1} e ${numero2} é: ${resultado}`);
    } catch (error) {
        res.status(500).send('Erro interno do servidor.');
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});