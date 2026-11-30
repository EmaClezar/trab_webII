const express = require('express');
const mongoose = require('mongoose');

const escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function handleError(res, err) {
  if (err.status) return res.status(err.status).json({ error: err.message });
  if (err.name === 'ValidationError') return res.status(400).json({ error: err.message });
  if (err.code === 11000) return res.status(409).json({ error: 'Registro duplicado', detalhes: err.keyValue });
  console.error(err);
  res.status(500).json({ error: 'Erro interno do servidor' });
}

/**
 * Gera um CRUD completo para um Model.
 * options.searchField  -> campo usado em ?name= (busca parcial, sem case)
 * options.dateField    -> campo Date usado em ?date=YYYY-MM-DD
 * options.exactFilters -> campos filtráveis por igualdade (ex.: ['status'])
 * options.prepare      -> async (body, req) => body   (validações/transformações)
 */
module.exports = function crudRouter(Model, options = {}) {
  const { searchField = 'name', dateField = null, exactFilters = [], prepare = async (b) => b } = options;
  const router = express.Router();

  const validId = (req, res, next) =>
    mongoose.isValidObjectId(req.params.id) ? next() : res.status(400).json({ error: 'ID inválido' });

  // LISTAR (com filtros opcionais)
  router.get('/', async (req, res) => {
    try {
      const filter = {};
      if (searchField && req.query.name) filter[searchField] = new RegExp(escapeRegex(req.query.name), 'i');
      exactFilters.forEach((f) => { if (req.query[f] !== undefined) filter[f] = req.query[f]; });
      if (dateField && req.query.date) {
        const start = new Date(`${req.query.date}T00:00:00.000Z`);
        if (isNaN(start)) return res.status(400).json({ error: 'Data inválida (use YYYY-MM-DD)' });
        filter[dateField] = { $gte: start, $lt: new Date(start.getTime() + 24 * 60 * 60 * 1000) };
      }
      res.json(await Model.find(filter).sort({ _id: -1 }));
    } catch (err) { handleError(res, err); }
  });

  // BUSCAR POR ID
  router.get('/:id', validId, async (req, res) => {
    try {
      const doc = await Model.findById(req.params.id);
      if (!doc) return res.status(404).json({ error: 'Registro não encontrado' });
      res.json(doc);
    } catch (err) { handleError(res, err); }
  });

  // CRIAR
  router.post('/', async (req, res) => {
    try {
      const body = await prepare({ ...req.body }, req);
      res.status(201).json(await Model.create(body));
    } catch (err) { handleError(res, err); }
  });

  // ATUALIZAR
  router.put('/:id', validId, async (req, res) => {
    try {
      const body = await prepare({ ...req.body }, req);
      const doc = await Model.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
      if (!doc) return res.status(404).json({ error: 'Registro não encontrado' });
      res.json(doc);
    } catch (err) { handleError(res, err); }
  });

  // APAGAR
  router.delete('/:id', validId, async (req, res) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return res.status(404).json({ error: 'Registro não encontrado' });
      res.json({ message: 'Registro removido com sucesso' });
    } catch (err) { handleError(res, err); }
  });

  return router;
};
