const Socio = require('../../models/punto1/socio.model');
const socioController = {};

socioController.createSocio = async (req, res) => {
    /*
        #swagger.tags = ['Socios']
        #swagger.summary = 'Crear un socio'
        #swagger.parameters['body'] = {
            in: 'body',
            required: true,
            schema: { $ref: '#/definitions/Socio' }
        }
        #swagger.responses[201] = { description: 'Socio creado exitosamente' }
        #swagger.responses[400] = { description: 'Error en los datos enviados' }
    */
    try {
        await Socio.create(req.body);
        res.status(201).json({ message: 'Socio creado exitosamente' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

socioController.getAllSocios = async (req, res) => {
    /*
        #swagger.tags = ['Socios']
        #swagger.summary = 'Obtener todos los socios'
        #swagger.responses[200] = { description: 'Lista de socios' }
        #swagger.responses[500] = { description: 'Error interno del servidor' }
    */
    try {
        const socios = await Socio.findAll({
            attributes: { exclude: ['createdAt', 'updatedAt'] }
        });
        res.status(200).json(socios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

socioController.deleteSocio = async (req, res) => {
    /*
        #swagger.tags = ['Socios']
        #swagger.summary = 'Eliminar un socio'
        #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
        #swagger.responses[200] = { description: 'Socio eliminado exitosamente' }
        #swagger.responses[404] = { description: 'Socio no encontrado' }
        #swagger.responses[500] = { description: 'Error interno del servidor' }
    */
    try {
        const { id } = req.params;
        const socio = await Socio.findByPk(id);
        if (!socio) {
            return res.status(404).json({ error: 'Socio no encontrado' });
        }
        await socio.destroy();
        res.status(200).json({ message: 'Socio eliminado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

socioController.updateSocio = async (req, res) => {
    /*
        #swagger.tags = ['Socios']
        #swagger.summary = 'Actualizar un socio'
        #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
        #swagger.parameters['body'] = {
            in: 'body',
            required: true,
            schema: { $ref: '#/definitions/Socio' }
        }
        #swagger.responses[200] = { description: 'Socio actualizado exitosamente' }
        #swagger.responses[404] = { description: 'Socio no encontrado' }
        #swagger.responses[500] = { description: 'Error interno del servidor' }
    */
    try {
        const { id } = req.params;
        const socio = await Socio.findByPk(id);
        if (!socio) {
            return res.status(404).json({ error: 'Socio no encontrado' });
        }
        await socio.update(req.body);
        res.status(200).json({ message: 'Socio actualizado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

socioController.getActiveSocios = async (req, res) => {
    /*
        #swagger.tags = ['Socios']
        #swagger.summary = 'Obtener socios activos'
        #swagger.responses[200] = { description: 'Lista de socios activos' }
        #swagger.responses[500] = { description: 'Error interno del servidor' }
    */
    try {
        const sociosActivos = await Socio.findAll({
            where: { activo: true },
            attributes: { exclude: ['createdAt', 'updatedAt'] }
        });
        res.status(200).json(sociosActivos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = socioController;
