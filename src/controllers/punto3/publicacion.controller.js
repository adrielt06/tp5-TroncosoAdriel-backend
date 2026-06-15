const { Op } = require('sequelize');
const Publicaciones = require('../../models/punto3/publicacion.model');
const Empleado = require('../../models/punto3/empleado.model');
const publicacionesController = {};

publicacionesController.createPublicacion = async (req, res) => {
    /*
        #swagger.tags = ['Publicaciones']
        #swagger.summary = 'Crear una publicación'
        #swagger.parameters['body'] = {
            in: 'body',
            required: true,
            schema: { $ref: '#/definitions/Publicacion' }
        }
        #swagger.responses[201] = { description: 'Publicacion creada exitosamente' }
        #swagger.responses[400] = { description: 'Error en los datos enviados' }
    */
    try {
        await Publicaciones.create(req.body);
        res.status(201).json({ message: 'Publicacion creada exitosamente' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

publicacionesController.getPublicaciones = async (req, res) => {
    /*
        #swagger.tags = ['Publicaciones']
        #swagger.summary = 'Obtener todas las publicaciones (incluye el empleado)'
        #swagger.responses[200] = { description: 'Lista de publicaciones' }
        #swagger.responses[500] = { description: 'Error interno del servidor' }
    */
    try {
        const publicaciones = await Publicaciones.findAll({
            attributes: { exclude: ['empleadoId'] },
            include: [{
                model: Empleado,
                as: 'empleado',
                attributes: { exclude: ['createdAt', 'updatedAt'] }
            }]
        });
        res.json(publicaciones);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

publicacionesController.deletePublicacion = async (req, res) => {
    /*
        #swagger.tags = ['Publicaciones']
        #swagger.summary = 'Eliminar una publicación'
        #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
        #swagger.responses[200] = { description: 'Publicacion eliminada exitosamente' }
        #swagger.responses[404] = { description: 'Publicacion no encontrada' }
        #swagger.responses[500] = { description: 'Error interno del servidor' }
    */
    try {
        const { id } = req.params;
        const publicacion = await Publicaciones.findByPk(id);
        if (!publicacion) {
            return res.status(404).json({ error: 'Publicacion no encontrada' });
        }
        await publicacion.destroy({ where: { id } });
        res.json({ message: 'Publicacion eliminada exitosamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

publicacionesController.updatePublicacion = async (req, res) => {
    /*
        #swagger.tags = ['Publicaciones']
        #swagger.summary = 'Actualizar una publicación'
        #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
        #swagger.parameters['body'] = {
            in: 'body',
            required: true,
            schema: { $ref: '#/definitions/Publicacion' }
        }
        #swagger.responses[200] = { description: 'Publicacion actualizada exitosamente' }
        #swagger.responses[404] = { description: 'Publicacion no encontrada' }
        #swagger.responses[500] = { description: 'Error interno del servidor' }
    */
    try {
        const { id } = req.params;
        const publicacion = await Publicaciones.findByPk(id);
        if (!publicacion) {
            return res.status(404).json({ error: 'Publicacion no encontrada' });
        }
        await publicacion.update(req.body, { where: { id } });
        res.json({ message: 'Publicacion actualizada exitosamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

publicacionesController.getPublicacionesByTituloAndVigente = async (req, res) => {
    /*
        #swagger.tags = ['Publicaciones']
        #swagger.summary = 'Buscar publicaciones por titulo y/o vigencia'
        #swagger.parameters['titulo'] = { in: 'query', required: false, type: 'string' }
        #swagger.parameters['vigente'] = { in: 'query', required: false, type: 'boolean' }
        #swagger.responses[200] = { description: 'Lista de publicaciones filtradas' }
        #swagger.responses[500] = { description: 'Error interno del servidor' }
    */
    try {
        const { titulo, vigente } = req.query;
        const where = {};
        if (titulo) where.titulo = { [Op.like]: `%${titulo}%` };
        if (vigente !== undefined) where.vigente = vigente === 'true';

        const publicaciones = await Publicaciones.findAll({
            where,
            attributes: { exclude: ['empleadoId'] },
            include: [{
                model: Empleado,
                as: 'empleado',
                attributes: { exclude: ['createdAt', 'updatedAt'] }
            }]
        });
        res.json(publicaciones);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = publicacionesController;