const express = require('express');
const router = express.Router();
const { Paquete } = require('./conexiondb'); 

router.get('/paq', async (req, res) => {
    try {
        const paquetes = await Paquete.findAll();
        res.status(201).json(paquetes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener los paquetes' });
    }
});

module.exports = router;