const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'TP Backend - Troncoso Adriel LU5593',
        description: 'Documentacion de API con Swagger.'
    },
    host: 'localhost:3000',
    basePath: '/',
    schemes: ['http, https'],
    tags: [
        {
            name: 'Socios',
            description: 'Operaciones relacionadas con los socios'
        }
    ],
    definitions: {
        Socio: {
            nombre: "Juan",
            apellido: "Pérez",
            foto: "https://example.com/foto.jpg",
            dni: "12345678",
            numeroSocio: 1,
            activo: false
        }
    }
};

const outputFile = './swagger_output.json';
const endpointsFiles = ['./index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
    console.log('Documentación generada en ${outputFile}');
    require('./index.js');
});