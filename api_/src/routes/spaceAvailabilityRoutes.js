const SpaceAvailability = require('../models/SpaceAvailability');
const crudRouter = require('../utils/crudRouter');

/**
 * @swagger
 * tags:
 *   name: Availability
 *   description: Regras de disponibilidade semanal dos espaços
 * components:
 *   schemas:
 *     AvailabilityInput:
 *       type: object
 *       required: [space_id, day_of_week, start_time, end_time]
 *       properties:
 *         space_id: { type: string, example: 665f1c2e8f1b2c0012345678 }
 *         day_of_week: { type: integer, minimum: 0, maximum: 6, example: 1, description: "0 = domingo ... 6 = sábado" }
 *         start_time: { type: string, example: "08:00" }
 *         end_time: { type: string, example: "18:00" }
 *         is_external_allowed: { type: boolean, example: false }
 *     Availability:
 *       allOf:
 *         - $ref: '#/components/schemas/AvailabilityInput'
 *         - type: object
 *           properties:
 *             id: { type: string }
 * /availability:
 *   get:
 *     summary: Lista disponibilidades (filtros por espaço e dia da semana)
 *     tags: [Availability]
 *     parameters:
 *       - { in: query, name: space_id, schema: { type: string } }
 *       - { in: query, name: day_of_week, schema: { type: integer, minimum: 0, maximum: 6 } }
 *       - { in: query, name: is_external_allowed, schema: { type: boolean } }
 *     responses:
 *       200:
 *         description: Lista de disponibilidades
 *         content:
 *           application/json:
 *             schema: { type: array, items: { $ref: '#/components/schemas/Availability' } }
 *   post:
 *     summary: Cria uma regra de disponibilidade
 *     tags: [Availability]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/AvailabilityInput' }
 *     responses:
 *       201: { description: Disponibilidade criada, content: { application/json: { schema: { $ref: '#/components/schemas/Availability' } } } }
 *       400: { description: Dados inválidos }
 * /availability/{id}:
 *   get:
 *     summary: Busca disponibilidade por ID
 *     tags: [Availability]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     responses:
 *       200: { description: Disponibilidade encontrada, content: { application/json: { schema: { $ref: '#/components/schemas/Availability' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   put:
 *     summary: Atualiza uma disponibilidade
 *     tags: [Availability]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/AvailabilityInput' }
 *     responses:
 *       200: { description: Disponibilidade atualizada, content: { application/json: { schema: { $ref: '#/components/schemas/Availability' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   delete:
 *     summary: Remove uma disponibilidade
 *     tags: [Availability]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     responses:
 *       200: { description: Disponibilidade removida }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
module.exports = crudRouter(SpaceAvailability, {
  searchField: null,
  exactFilters: ['space_id', 'day_of_week', 'is_external_allowed'],
  prepare: async (body) => {
    if (body.start_time && body.end_time && body.end_time <= body.start_time) {
      throw Object.assign(new Error('end_time deve ser maior que start_time'), { status: 400 });
    }
    return body;
  },
});
