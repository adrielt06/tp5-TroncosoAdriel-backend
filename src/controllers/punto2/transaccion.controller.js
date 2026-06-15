const Transaccion = require('../../models/punto2/transaccion.model');
const transaccionController = {};

transaccionController.createTransaccion = async (req, res) => {
    /*
        #swagger.tags = ['Transacciones']
        #swagger.summary = 'Crear una transacción'
        #swagger.parameters['body'] = {
            in: 'body',
            required: true,
            schema: { $ref: '#/definitions/Transaccion' }
        }
        #swagger.responses[201] = { description: 'Transacción creada exitosamente' }
        #swagger.responses[400] = { description: 'Error en los datos enviados' }
    */
    try {
        await Transaccion.create(req.body);
        res.status(201).json({ message: 'Transaccion creada exitosamente' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

transaccionController.getAllTransacciones = async (req, res) => {
    /*
        #swagger.tags = ['Transacciones']
        #swagger.summary = 'Obtener todas las transacciones'
        #swagger.responses[200] = { description: 'Lista de transacciones' }
        #swagger.responses[400] = { description: 'Error en la solicitud' }
    */
    try {
        const transacciones = await Transaccion.findAll({
            attributes: { exclude: ['createdAt', 'updatedAt'] }
        });
        res.status(200).json(transacciones);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

transaccionController.getTransaccionesByEmail = async (req, res) => {
    /*
        #swagger.tags = ['Transacciones']
        #swagger.summary = 'Obtener transacciones por email del cliente'
        #swagger.parameters['email'] = { in: 'path', required: true, type: 'string' }
        #swagger.responses[200] = { description: 'Lista de transacciones del cliente' }
        #swagger.responses[400] = { description: 'Error en la solicitud' }
    */
    try {
        const { email } = req.params;
        const transacciones = await Transaccion.findAll({
            where: { emailCliente: email },
            attributes: { exclude: ['createdAt', 'updatedAt'] }
        });
        res.status(200).json(transacciones);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

transaccionController.getTransaccionesByLanguage = async (req, res) => {
    /*
        #swagger.tags = ['Transacciones']
        #swagger.summary = 'Obtener transacciones por idioma origen y destino'
        #swagger.parameters['idiomaOrigen'] = { in: 'path', required: true, type: 'string' }
        #swagger.parameters['idiomaDestino'] = { in: 'path', required: true, type: 'string' }
        #swagger.responses[200] = { description: 'Lista de transacciones por idioma' }
        #swagger.responses[400] = { description: 'Error en la solicitud' }
    */
    try {
        const { idiomaOrigen, idiomaDestino } = req.params;
        const transacciones = await Transaccion.findAll({
            where: {
                idiomaOrigen: idiomaOrigen,
                idiomaDestino: idiomaDestino
            },
            attributes: { exclude: ['createdAt', 'updatedAt'] }
        });
        res.status(200).json(transacciones);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};


module.exports = transaccionController;
