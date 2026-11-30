const Company = require('../models/Company');
const crudRouter = require('../utils/crudRouter');

/**
 * @swagger
 * tags:
 *   name: Companies
 *   description: Empresas parceiras/solicitantes
 * components:
 *   schemas:
 *     CompanyInput:
 *       type: object
 *       required: [corporate_name, cnpj]
 *       properties:
 *         corporate_name: { type: string, example: Tech Solutions LTDA }
 *         trade_name: { type: string, example: TechSol }
 *         cnpj: { type: string, example: "12.345.678/0001-90" }
 *         phone: { type: string, example: "(48) 99999-0000" }
 *     Company:
 *       allOf:
 *         - $ref: '#/components/schemas/CompanyInput'
 *         - type: object
 *           properties:
 *             id: { type: string }
 *             created_at: { type: string, format: date-time }
 * /companies:
 *   get:
 *     summary: Lista empresas (filtros por nome fantasia e data de criação)
 *     tags: [Companies]
 *     parameters:
 *       - { in: query, name: name, schema: { type: string }, description: Busca parcial pela razão social }
 *       - { in: query, name: date, schema: { type: string, format: date }, description: Data de criação (YYYY-MM-DD) }
 *     responses:
 *       200:
 *         description: Lista de empresas
 *         content:
 *           application/json:
 *             schema: { type: array, items: { $ref: '#/components/schemas/Company' } }
 *   post:
 *     summary: Cria uma empresa
 *     tags: [Companies]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CompanyInput' }
 *     responses:
 *       201: { description: Empresa criada, content: { application/json: { schema: { $ref: '#/components/schemas/Company' } } } }
 *       400: { description: Dados inválidos }
 *       409: { description: CNPJ já cadastrado }
 * /companies/{id}:
 *   get:
 *     summary: Busca empresa por ID
 *     tags: [Companies]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     responses:
 *       200: { description: Empresa encontrada, content: { application/json: { schema: { $ref: '#/components/schemas/Company' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   put:
 *     summary: Atualiza uma empresa
 *     tags: [Companies]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CompanyInput' }
 *     responses:
 *       200: { description: Empresa atualizada, content: { application/json: { schema: { $ref: '#/components/schemas/Company' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   delete:
 *     summary: Remove uma empresa
 *     tags: [Companies]
 *     parameters: [ { $ref: '#/components/parameters/Id' } ]
 *     responses:
 *       200: { description: Empresa removida }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
module.exports = crudRouter(Company, { searchField: 'corporate_name', dateField: 'created_at' });
