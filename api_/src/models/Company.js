const mongoose = require('mongoose');
const applyJson = require('../utils/jsonPlugin');

const companySchema = new mongoose.Schema(
  {
    corporate_name: { type: String, required: true, trim: true },
    trade_name: { type: String, trim: true },
    cnpj: { type: String, required: true, unique: true, trim: true },
    phone: { type: String, trim: true },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: false }, collection: 'empresas' }
);
applyJson(companySchema);

module.exports = mongoose.model('Company', companySchema);
