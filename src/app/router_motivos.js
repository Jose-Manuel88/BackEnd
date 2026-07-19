const express = require('express');
const router = express.Router();
const { Motivos } = require('./conexiondb'); 

router.get('/m', async (req, res) => {
    try {
        const motivos = await Motivos.findAll();
        res.status(201).json(motivos);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener los motivos' });
    }
});

module.exports = router;