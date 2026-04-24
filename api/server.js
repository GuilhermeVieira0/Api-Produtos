const express = require('express')
const app = express()

app.use(express.json())

const produtosRoutes = require('./routes/produtos')

app.get('/', (req, res) => {
  res.send('API funcionando com sucesso')
})

app.use('/produtos', produtosRoutes)

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000')
})

app.get('/mensagem', (req, res) => {
  res.json({
    mensagem: 'Minha API esta respondendo corretamente'
  })
})
