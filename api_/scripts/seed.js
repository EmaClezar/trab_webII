require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('../src/db/db');
const User = require('../src/models/User');

(async () => {
  await connectDB();
  const email = process.env.ADMIN_EMAIL;
  if (!email || !process.env.ADMIN_PASSWORD) throw new Error('Configure ADMIN_EMAIL and ADMIN_PASSWORD before running the seed.');
  if (await User.findOne({ email })) {
    console.log('Admin já existe:', email);
  } else {
    await User.create({ name: 'Administrador', email, password_hash: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10), role: 'ADMIN' });
    console.log('Admin criado:', email);
  }
  process.exit(0);
})();
