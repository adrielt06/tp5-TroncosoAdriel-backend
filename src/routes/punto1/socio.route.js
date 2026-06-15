const socioController = require('../../controllers/punto1/socio.controller');

const express = require('express');
const router = express.Router();

//Rutas para socio API
router.post('/', socioController.createSocio);
router.get('/', socioController.getAllSocios);
router.delete('/:id', socioController.deleteSocio);
router.put('/:id', socioController.updateSocio);
router.get('/activos', socioController.getActiveSocios);

module.exports = router;