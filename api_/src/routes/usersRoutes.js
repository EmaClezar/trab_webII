const bcrypt = require('bcryptjs');
const User = require('../models/User');
const crudRouter = require('../utils/crudRouter');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Usuários do sistema (internos e externos)
 * components:
 *   schemas:
 *     UserInput:
 *       type: object
 *       required: [name, email, password]
 *       properties:
 *         name: { type: string, example: Maria Silva }
 *         email: { type: string, example: maria@email.com }
 *         password: { type: string, example: "123456", description: Senha em texto (vira password_hash) }
 *         role: { type: string, enum: [ADMIN, CLIENT, RECEPTION], example: CLIENT }
 *         cpf_cnpj: { type: string, example: "123.456.789-00" }
 *         company_id: { type: string, nullable: true, example: 665f1c2e8f1b2c0012345678 }
 *     User:
 *       type: object
 *       properties:
 *         id: { type: string }
 *         name: { type: string }
 *         email: { type: string }
 *         role: { type: string, enum: [ADMIN, CLIENT, RECEPTION] }
 *         cpf_cnpj: { type: string }
 *         company_id: { type: string, nullable: true }
 *         created_at: { type: string, format: date-time }
 * /users:
 *   get:
 *     summary: Lista usuários (filtros opcionais por nome, perfil e data de criação)
 *     tags: [Users]
 *     parameters:
 *       - { in: query, name: name, schema: { type: string }, description: Busca parcial por nome }
 *       - { in: query, name: role, schema: { type: string, enum: [ADMIN, CLIENT, RECEPTION] } }
 *       - { in: query, name: date, schema: { type: string, format: date }, description: Data de criação (YYYY-MM-DD) }
 *     responses:
 *       200:
 *         description: Lista de usuários
 *         content:
 *           application/json:
 *             schema: { type: array, items: { $ref: '#/components/schemas/User' } }
 *   post:
 *     summary: Cria um usuário
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/UserInput' }
 *     responses:
 *       201: { description: Usuário criado, content: { application/json: { schema: { $ref: '#/components/schemas/User' } } } }
 *       400: { description: Dados inválidos }
 *       409: { description: E-mail já cadastrado }
 * /users/{id}:
 *   get:
 *     summary: Busca usuário por ID
 *     tags: [Users]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     responses:
 *       200: { description: Usuário encontrado, content: { application/json: { schema: { $ref: '#/components/schemas/User' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   put:
 *     summary: Atualiza um usuário (envie "password" apenas para trocar a senha)
 *     tags: [Users]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/UserInput' }
 *     responses:
 *       200: { description: Usuário atualizado, content: { application/json: { schema: { $ref: '#/components/schemas/User' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   delete:
 *     summary: Remove um usuário
 *     tags: [Users]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     responses:
 *       200: { description: Usuário removido }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
module.exports = crudRouter(User, {
  searchField: 'name',
  dateField: 'created_at',
  exactFilters: ['role'],
  prepare: async (body, req) => {
    if (body.password) {
      body.password_hash = await bcrypt.hash(body.password, 10);
      delete body.password;
    } else if (req.method === 'POST') {
      throw Object.assign(new Error('O campo "password" é obrigatório'), { status: 400 });
    }
    return body;
  },
});
