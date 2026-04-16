const express = require('express')
const cors = require('cors')
const PORT = 3000;

const { conectar } = require('./config/dbconfig')

const usuariosRoutes = require('./routes/usuarios')

const app = express()

app.use(express.json())
app.use(cors())

// conectar banco
conectar()

// rotas
app.use(usuariosRoutes)



app.listen(PORT, () => {

    console.log(`Servidor rodando em http://localhost:${PORT}`)

})

