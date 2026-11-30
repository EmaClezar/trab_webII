const swaggerJsdoc = require('swagger-jsdoc');
const path = require('path');

module.exports = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Gestão de Espaços',
      version: '1.0.0',
      description: 'API REST do projeto Gestão de Espaços (UNESC - Desenvolvimento de Aplicações II)',
    },
    servers: [{ url: `http://localhost:${process.env.PORT || 3001}/api` }],
    security: [{ bearerAuth: [] }],
    components: {
      securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
      parameters: {
        Id: { in: 'path', name: 'id', required: true, schema: { type: 'string' }, description: 'ID do registro (ObjectId)' },
      },
      responses: {
        NotFound: { description: 'Registro não encontrado' },
      },
    },
  },
  apis: [path.join(__dirname, 'routes', '*.js')],
});
