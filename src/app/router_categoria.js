const express = require('express');
const router = express.Router();
const { Categorias } = require('./conexiondb'); // Aquí está la línea 3 corregida

router.get('/c', async (req, res) => {
    try {
        const categoria = await Categorias.findAll();
        res.status(201).json(categoria);
    } catch (error) {
        console.error('Error al ejecutar la consulta:', error);
        res.status(500).json({ error: 'Error al obtener las categorías' });
    }
});

module.exports = router;