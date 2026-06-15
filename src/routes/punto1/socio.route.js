const socioController = require('../../controllers/punto1/socio.controller');

const express = require('express');
const router = express.Router();

//Rutas para socio API
router.post('/', socioController.createSocio);

module.exports = router;