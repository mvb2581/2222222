const express = require('express')
const app = express()
const PORT = 8081

app.get('/imc', (req, res) => {
    const peso = parseFloat(req.query.peso)
    const altura = parseFloat(req.query.altura)

  
    if (isNaN(peso) || peso <= 0) {
        return res.status(400).send('Parâmetro "peso" inválido ou ausente. Informe um número positivo.')
    }
    if (isNaN(altura) || altura <= 0) {
        return res.status(400).send('Parâmetro "altura" inválido ou ausente. Informe um número positivo.')
    }

    
    const imc = peso / (altura * altura)
    const imcFixed = imc.toFixed(2)

 
    let classificacao = ''
    if (imc < 18.5) {
        classificacao = 'baixo peso'
    } else if (imc < 25) {
        classificacao = 'peso normal'
    } else if (imc < 30) {
        classificacao = 'sobrepeso'
    } else {
        classificacao = 'obesidade'
    }

    
    res.send(`IMC: ${imcFixed} - ${classificacao}`)
})
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
});
