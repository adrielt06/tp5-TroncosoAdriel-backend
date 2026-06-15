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
        },
        {
            name: 'Transacciones',
            description: 'Operaciones relacionadas con las transacciones'
        },
        {
            name: 'Empleados',
            description: 'Operaciones relacionadas con los empleados'
        },
        {
            name: 'Publicaciones',
            description: 'Operaciones relacionadas con las publicaciones'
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
        },
        Transaccion: {
            idiomaOrigen: "es",
            textoOrigen: "Hola mundo",
            idiomaDestino: "en",
            textoDestino: "Hello world",
            emailCliente: "cliente@ejemplo.com"
        },
        Empleado: {
            apellido: "Gómez",
            nombre: "María",
            dni: "30123456",
            email: "maria.gomez@ejemplo.com"
        },
        Publicacion: {
            titulo: "Nueva sede inaugurada",
            contenido: "Hoy abrimos nuestra nueva sede en el centro.",
            imagenAsociada: "data:image/png;base64,...",
            fechaPublicacion: "2026-06-15",
            vigente: true,
            empleadoId: 1
        }
    }
};

const outputFile = './swagger_output.json';
const endpointsFiles = ['./index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
    console.log('Documentación generada en ${outputFile}');
    require('./index.js');
});