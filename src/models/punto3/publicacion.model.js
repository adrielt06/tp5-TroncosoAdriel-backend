const { DataTypes } = require('sequelize');
const sequelize = require('./../../../config/database');
const Empleado = require('./empleado.model');

const Publicacion = sequelize.define('Publicacion', {
    titulo: { type: DataTypes.STRING, allowNull: false },
    contenido: { type: DataTypes.TEXT, allowNull: false },
    imagenAsociada: { type: DataTypes.TEXT, allowNull: true },
    fechaPublicacion: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            is: {
                args: /^\d{4}-\d{2}-\d{2}$/,
                msg: 'La fecha debe tener el formato YYYY-MM-DD'
            },
            isDate: {
                args: true,
                msg: 'La fecha no es válida'
            }
        }
    },
    vigente: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }  

}, {
    tableName: 'publicaciones',
    timestamps: false
});

// Relación: una publicación pertenece a un empleado
Publicacion.belongsTo(Empleado, { as: 'empleado', foreignKey: { name: 'empleadoId', allowNull: false } });
// Relación: un empleado tiene muchas publicaciones
Empleado.hasMany(Publicacion, { as: 'publicaciones', foreignKey: { name: 'empleadoId', allowNull: false } });

module.exports = Publicacion;