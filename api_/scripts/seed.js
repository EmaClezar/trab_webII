require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('../src/db/db');
const User = require('../src/models/User');

(async () => {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    throw new Error('Configure ADMIN_EMAIL e ADMIN_PASSWORD em api_/.env antes de executar o seed.');
  }

  await connectDB();
  if (await User.findOne({ email })) {
    console.log('Admin já existe:', email);
  } else {
    await User.create({ name: 'Administrador', email, password_hash: await bcrypt.hash(password, 10), role: 'ADMIN' });
    console.log('Admin criado:', email);
  }
  process.exit(0);
})().catch((err) => {
  console.error('Falha ao criar o administrador:', err.message);
  process.exit(1);
});
