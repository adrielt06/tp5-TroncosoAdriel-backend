const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

const app = express();

// Middleware

app.use(express.json());
app.use(cors({origin: 'http://localhost:4200'}));

// Setear el puerto
app.set('port', process.env.PORT || 3000);

// Rutas
const socioRoutes = require('./src/routes/punto1/socio.route');
app.use('/api/socios', socioRoutes);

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