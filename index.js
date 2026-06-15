const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

const app = express();

// Middleware

app.use(express.json());
app.use(cors({origin: 'http://localhost:4200'}));

//Cargar documentación de Swagger
const swaggerUi = require('swagger-ui-express');
const swaggerFile = require('./swagger_output.json');

// Setear el puerto
app.set('port', process.env.PORT || 3000);

// Rutas
const socioRoutes = require('./src/routes/punto1/socio.route');
app.use('/api/socios', socioRoutes);

const transaccionRoutes = require('./src/routes/punto2/transaccion.route');
app.use('/api/transacciones', transaccionRoutes);

const empleadoRoutes = require('./src/routes/punto3/empleado.route');
app.use('/api/empleados', empleadoRoutes);

const publicacionRoutes = require('./src/routes/punto3/publicacion.route');
app.use('/api/publicaciones', publicacionRoutes);

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));

//Sincronizar la base de datos
sequelize.sync({ force:false })
    .then(() => {
        console.log('Tablas de la base de datos sincronizadas');

        // Iniciar el servidor después de sincronizar la base de datos
        app.listen(app.get('port'), () => {
            console.log(`Servidor escuchando en puerto ${app.get('port')}`);
        });
    })
    .catch((err) => {
        console.error('Error al sincronizar la base de datos:', err);
    })