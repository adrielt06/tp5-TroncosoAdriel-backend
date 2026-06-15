const empleadoController = require('../../controllers/punto3/empleado.controller');

const express = require('express');
const router = express.Router();

//Rutas para empleado API
router.post('/', empleadoController.createEmpleado);
router.get('/', empleadoController.getEmpleados);
router.get('/:id', empleadoController.getEmpleadoById);

module.exports = router;