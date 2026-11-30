const Booking = require('../models/Booking');
const crudRouter = require('../utils/crudRouter');

/**
 * @swagger
 * tags:
 *   name: Bookings
 *   description: Solicitações e reservas de espaços
 * components:
 *   schemas:
 *     BookingInput:
 *       type: object
 *       required: [space_id, user_id, start_datetime, end_datetime]
 *       properties:
 *         space_id: { type: string, example: 665f1c2e8f1b2c0012345678 }
 *         user_id: { type: string, example: 665f1c2e8f1b2c0012345679 }
 *         start_datetime: { type: string, format: date-time, example: "2026-11-20T14:00:00Z" }
 *         end_datetime: { type: string, format: date-time, example: "2026-11-20T16:00:00Z" }
 *         status: { type: string, enum: [PENDING, APPROVED, REJECTED, CANCELLED], example: PENDING }
 *         rejection_reason: { type: string, example: "" }
 *     Booking:
 *       allOf:
 *         - $ref: '#/components/schemas/BookingInput'
 *         - type: object
 *           properties:
 *             id: { type: string }
 *             created_at: { type: string, format: date-time }
 * /bookings:
 *   get:
 *     summary: Lista reservas (filtros por espaço, usuário, status e data de início)
 *     tags: [Bookings]
 *     parameters:
 *       - { in: query, name: space_id, schema: { type: string } }
 *       - { in: query, name: user_id, schema: { type: string } }
 *       - { in: query, name: status, schema: { type: string, enum: [PENDING, APPROVED, REJECTED, CANCELLED] } }
 *       - { in: query, name: date, schema: { type: string, format: date }, description: Dia de início da reserva (YYYY-MM-DD) }
 *     responses:
 *       200:
 *         description: Lista de reservas
 *         content:
 *           application/json:
 *             schema: { type: array, items: { $ref: '#/components/schemas/Booking' } }
 *   post:
 *     summary: Cria uma reserva
 *     tags: [Bookings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/BookingInput' }
 *     responses:
 *       201: { description: Reserva criada, content: { application/json: { schema: { $ref: '#/components/schemas/Booking' } } } }
 *       400: { description: Dados inválidos }
 * /bookings/{id}:
 *   get:
 *     summary: Busca reserva por ID
 *     tags: [Bookings]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     responses:
 *       200: { description: Reserva encontrada, content: { application/json: { schema: { $ref: '#/components/schemas/Booking' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   put:
 *     summary: "Atualiza uma reserva (aprovar, rejeitar ou cancelar)"
 *     tags: [Bookings]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/BookingInput' }
 *     responses:
 *       200: { description: Reserva atualizada, content: { application/json: { schema: { $ref: '#/components/schemas/Booking' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   delete:
 *     summary: Remove uma reserva
 *     tags: [Bookings]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     responses:
 *       200: { description: Reserva removida }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
module.exports = crudRouter(Booking, {
  searchField: null,
  dateField: 'start_datetime',
  exactFilters: ['space_id', 'user_id', 'status'],
  prepare: async (body) => {
    if (body.start_datetime && body.end_datetime && new Date(body.end_datetime) <= new Date(body.start_datetime)) {
      throw Object.assign(new Error('end_datetime deve ser maior que start_datetime'), { status: 400 });
    }
    if (body.status === 'REJECTED' && !body.rejection_reason) {
      throw Object.assign(new Error('Informe rejection_reason ao rejeitar uma reserva'), { status: 400 });
    }
    return body;
  },
});
