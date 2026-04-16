const express = require('express')
const { ObjectId } = require('mongodb')

const router = express.Router()

const { getDB } = require('../config/dbconfig')


// POST
router.post('/usuarios', async (req, res) => {

    const { usuario, senha } = req.body

    try {

        const db = getDB()

        const resultado = await db.collection("usuarios").insertOne({

            usuario,
            senha

        })

        res.json(resultado)

    } catch (erro) {

        res.status(500).json({
            erro: "Erro ao cadastrar"
        })

    }

})


// GET TODOS
router.get('/usuarios', async (req, res) => {

    try {

        const db = getDB()

        const usuarios = await db
            .collection("usuarios")
            .find()
            .toArray()

        res.json(usuarios)

    } catch (erro) {

        res.status(500).json({
            erro: "Erro ao buscar"
        })

    }

})


// GET POR ID
router.get('/usuarios/:id', async (req, res) => {

    const { id } = req.params

    try {

        const db = getDB()

        const usuario = await db
            .collection("usuarios")
            .findOne({ _id: new ObjectId(id) })

        res.json(usuario)

    } catch (erro) {

        res.status(500).json({
            erro: "Erro ao buscar usuário"
        })

    }

})


// =======================
// POST - login
// =======================

router.post('/login', async (req, res) => {

    const { usuario, senha } = req.body

    try {

        const db = getDB()

        const user = await db
            .collection("usuarios")
            .findOne({ usuario, senha })

        if (user) {

            res.json({
                mensagem: "Login realizado",
                usuario: user
            })

        } else {

            res.status(401).json({
                mensagem: "Usuário ou senha inválidos"
            })

        }

    } catch (erro) {

        res.status(500).json({
            erro: "Erro no login"
        })

    }

})


module.exports = router



