const Empleado = require('../../models/punto3/empleado.model');
const empleadoController = {};

empleadoController.createEmpleado = async (req, res) => {
    /*
        #swagger.tags = ['Empleados']
        #swagger.summary = 'Crear un empleado'
        #swagger.parameters['body'] = {
            in: 'body',
            required: true,
            schema: { $ref: '#/definitions/Empleado' }
        }
        #swagger.responses[201] = { description: 'Empleado creado exitosamente' }
        #swagger.responses[400] = { description: 'Error en los datos enviados' }
    */
    try {
        await Empleado.create(req.body);
        res.status(201).json({ message: 'Empleado creado exitosamente' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

empleadoController.getEmpleados = async (req, res) => {
    /*
        #swagger.tags = ['Empleados']
        #swagger.summary = 'Obtener todos los empleados'
        #swagger.responses[200] = { description: 'Lista de empleados' }
        #swagger.responses[400] = { description: 'Error en la solicitud' }
    */
    try {
        const empleados = await Empleado.findAll();
        res.status(200).json(empleados);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

empleadoController.getEmpleadoById = async (req, res) => {
    /*
        #swagger.tags = ['Empleados']
        #swagger.summary = 'Obtener un empleado por ID'
        #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
        #swagger.responses[200] = { description: 'Empleado encontrado' }
        #swagger.responses[404] = { description: 'Empleado no encontrado' }
        #swagger.responses[400] = { description: 'Error en la solicitud' }
    */
    try {
        const empleado = await Empleado.findByPk(req.params.id);
        if (empleado) {
            res.status(200).json(empleado);
        } else {
            res.status(404).json({ error: 'Empleado no encontrado' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = empleadoController;
