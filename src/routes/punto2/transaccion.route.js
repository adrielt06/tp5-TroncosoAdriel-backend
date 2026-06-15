const transaccionController = require('../../controllers/punto2/transaccion.controller');

const express = require('express');
const router = express.Router();

//Rutas para transaccion API
router.post('/', transaccionController.createTransaccion);
router.get('/', transaccionController.getAllTransacciones);
router.get('/email/:email', transaccionController.getTransaccionesByEmail);
router.get('/idioma/:idiomaOrigen/:idiomaDestino', transaccionController.getTransaccionesByLanguage);

module.exports = router;