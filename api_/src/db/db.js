const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gestao_espacos';
  await mongoose.connect(uri);
  console.log('MongoDB conectado:', uri);
}

module.exports = connectDB;
