// Padroniza a saída JSON: _id -> id, remove __v e password_hash
module.exports = function applyJson(schema) {
  schema.set('toJSON', {
    transform: (doc, ret) => {
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
      delete ret.password_hash;
      return ret;
    },
  });
};
