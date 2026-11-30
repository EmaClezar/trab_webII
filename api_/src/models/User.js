const mongoose = require('mongoose');
const applyJson = require('../utils/jsonPlugin');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password_hash: { type: String, required: true, select: false },
    role: { type: String, enum: ['ADMIN', 'CLIENT', 'RECEPTION'], default: 'CLIENT' },
    cpf_cnpj: { type: String, trim: true },
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', default: null },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: false }, collection: 'usuarios' }
);
applyJson(userSchema);

module.exports = mongoose.model('User', userSchema);
