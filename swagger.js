const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Temple API',
    description:
      'A RESTful API for browsing and managing LDS Temple records. ' +
      'Most routes require an apiKey header — see individual route descriptions for details.',
    version: '1.0.0',
  },
  host: 'localhost:8080',
  schemes: ['http'],
};

const outputFile = './swagger.json';
const endpointsFiles = ['./routes/index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);