const express = require('express');
require('dotenv').config();
const rutas = require('./routes/index');
const { registrarVisita } = require('./middlewares/logger');

const app = express();
const port = process.env.PORT || 3000;

// Middleware de registro de visitas
app.use(registrarVisita);

// Middleware para servir la carpeta public (Contenido estático)
app.use(express.static('public'));

// Uso de las rutas modulares
app.use('/', rutas);

app.listen(port, () => {
    console.log(`Servidor iniciado en http://localhost:${port}`);
});