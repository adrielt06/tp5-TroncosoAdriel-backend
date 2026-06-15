const publicacionService = require('../../controllers/punto3/publicacion.controller');

const express = require('express');
const router = express.Router();

//Rutas para publicaciones API
router.post('/', publicacionService.createPublicacion);
router.get('/', publicacionService.getPublicaciones);
router.delete('/:id', publicacionService.deletePublicacion);
router.put('/:id', publicacionService.updatePublicacion);
router.get('/buscar', publicacionService.getPublicacionesByTituloAndVigente);

module.exports = router;