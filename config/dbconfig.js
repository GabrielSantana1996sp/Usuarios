const { MongoClient } = require('mongodb')
const url = "mongodb+srv://gsm1996sp_db_user:<JGHZMpCpF3VtMw9j>@cluster.bmadklc.mongodb.net/"
const client = new MongoClient(url)

let db

async function conectar() {

    try {

        await client.connect()
        console.log("MongoDB conectado")

        db = client.db("bancoUsuarios")

    } catch (erro) {

        console.log("Erro ao conectar no MongoDB", erro)

    }
}

function getDB() {
    return db
}

module.exports = {
    conectar,
    getDB
}
