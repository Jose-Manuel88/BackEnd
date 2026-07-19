const express = require('express');
const router = express.Router();
const { Producto } = require('./conexiondb'); 

router.get('/p', async (req, res) => {
    try {
        const productos = await Producto.findAll();
        res.status(201).json(productos);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener los productos' });
    }
});

module.exports = router;