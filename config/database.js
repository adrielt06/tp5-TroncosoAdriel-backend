const { Sequelize } = require('sequelize');

//Configuración de la conexión a la base de datos
const sequelize = new Sequelize('tp5-db', 'postgres', 'admin123', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false,
});


sequelize.authenticate()
    .then(() => console.log('Conexión a la base de datos establecida exitosamente.'))
    .catch((err) => console.error('Error al conectar a la base de datos:', err));

module.exports = sequelize;
