const Socio = require('../../models/punto1/socio.model');
const socioController = {};

// Dar de alta un SOCIO
socioController.createSocio = async (req, res) => {
    try {
        await Socio.create(req.body);
        res.status(201).json({ message: 'Socio creado exitosamente' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

// Recuperar todos los SOCIOS
socioController.getAllSocios = async (req, res) => {
    try {
        const socios = await Socio.findAll({ 
            attributes: { exclude: ['createdAt', 'updatedAt'] } 
        });
        res.status(200).json(socios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Eliminar un SOCIO (baja fisica)
socioController.deleteSocio = async (req, res) => {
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

// Modificar un SOCIO
socioController.updateSocio = async (req, res) => {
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

// Recuperar SOCIOS activos
socioController.getActiveSocios = async (req, res) => {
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