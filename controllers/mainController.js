const statusResponse = (req, res) => {
    res.json({ 
        estado: 'Activo', 
        mensaje: 'Servidor Node.js ejecutándose correctamente' 
    });
};

module.exports = { statusResponse };