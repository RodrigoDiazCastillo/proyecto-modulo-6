const fs = require('fs');

const registrarVisita = (req, res, next) => {
    const fecha = new Date().toLocaleString();
    const ruta = req.url;
    const logMensaje = `[${fecha}] Ruta accedida: ${ruta}\n`;

    // Usamos fs.appendFileSync para agregar contenido sin borrar lo anterior
    fs.appendFileSync('./logs/log.txt', logMensaje);
    
    next();
};

module.exports = { registrarVisita };