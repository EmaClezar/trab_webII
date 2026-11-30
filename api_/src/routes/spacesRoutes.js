const Space = require('../models/Space');
const crudRouter = require('../utils/crudRouter');

/**
 * @swagger
 * tags:
 *   name: Spaces
 *   description: Locais e salas alocáveis
 * components:
 *   schemas:
 *     SpaceInput:
 *       type: object
 *       required: [name, type, capacity]
 *       properties:
 *         name: { type: string, example: Sala de Reunião 1 }
 *         type: { type: string, enum: [COWORKING, LAB, MEETING_ROOM], example: MEETING_ROOM }
 *         capacity: { type: integer, example: 10 }
 *         description: { type: string, example: Sala com projetor e ar-condicionado }
 *         is_active: { type: boolean, example: true }
 *     Space:
 *       allOf:
 *         - $ref: '#/components/schemas/SpaceInput'
 *         - type: object
 *           properties:
 *             id: { type: string }
 * /spaces:
 *   get:
 *     summary: Lista espaços (filtros por nome, tipo e ativo)
 *     tags: [Spaces]
 *     parameters:
 *       - { in: query, name: name, schema: { type: string }, description: Busca parcial por nome }
 *       - { in: query, name: type, schema: { type: string, enum: [COWORKING, LAB, MEETING_ROOM] } }
 *       - { in: query, name: is_active, schema: { type: boolean } }
 *     responses:
 *       200:
 *         description: Lista de espaços
 *         content:
 *           application/json:
 *             schema: { type: array, items: { $ref: '#/components/schemas/Space' } }
 *   post:
 *     summary: Cria um espaço
 *     tags: [Spaces]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/SpaceInput' }
 *     responses:
 *       201: { description: Espaço criado, content: { application/json: { schema: { $ref: '#/components/schemas/Space' } } } }
 *       400: { description: Dados inválidos }
 * /spaces/{id}:
 *   get:
 *     summary: Busca espaço por ID
 *     tags: [Spaces]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     responses:
 *       200: { description: Espaço encontrado, content: { application/json: { schema: { $ref: '#/components/schemas/Space' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   put:
 *     summary: Atualiza um espaço
 *     tags: [Spaces]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/SpaceInput' }
 *     responses:
 *       200: { description: Espaço atualizado, content: { application/json: { schema: { $ref: '#/components/schemas/Space' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   delete:
 *     summary: Remove um espaço
 *     tags: [Spaces]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     responses:
 *       200: { description: Espaço removido }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
module.exports = crudRouter(Space, { searchField: 'name', exactFilters: ['type', 'is_active'] });
