const express = require('express');
const router = express.Router();
const mainController = require('../controllers/mainController');

// Definición de la ruta de estado
router.get('/status', mainController.statusResponse);

module.exports = router;