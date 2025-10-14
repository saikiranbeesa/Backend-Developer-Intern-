require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../src/models/User');

async function run(){
  const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/scalable_api';
  await mongoose.connect(MONGO);
  const existing = await User.findOne({ email: 'admin@example.com' });
  if (existing) { console.log('Admin already exists'); process.exit(0); }
  const hash = await bcrypt.hash('admin123', 10);
  const u = await User.create({ name: 'Admin', email: 'admin@example.com', password: hash, role: 'admin' });
  console.log('Created admin:', u.email);
  process.exit(0);
}

run().catch(err=>{ console.error(err); process.exit(1); });
