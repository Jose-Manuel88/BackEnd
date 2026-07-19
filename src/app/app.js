const express = require('express');
const app = express();

// 1. Importamos todos los routers
const routerCategoria = require('./router_categoria');
const routerMotivos = require('./router_motivos');
const routerProducto = require('./router_producto');
const routerPaquete = require('./router_paquete');

// Rutas de prueba
app.get('/home/departamento', (req, res) => {
    res.send('Hello World!');
});
app.get('/home/producto', (req, res) => {
    res.send('Hola, tu producto es supervisado por Jorge');
});

// 2. Le decimos a la app que use todos los routers
app.use('/', routerCategoria);
app.use('/', routerMotivos);
app.use('/', routerProducto);
app.use('/', routerPaquete);

module.exports = app;