const Socio = require('../../models/punto1/socio.model');
const socioController = {};

socioController.createSocio = async (req, res) => {
    try {
        await Socio.create(req.body);
        res.status(201).json({ message: 'Socio creado exitosamente' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

module.exports = socioController;