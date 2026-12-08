// Seeds the single G6 Creations admin account from environment variables without creating duplicates.
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { loadEnv } from './config/env.js';
import { Admin } from './models/Admin.js';

async function seedAdmin() {
  const env = loadEnv();
  await connectDB(env.mongoUri);

  const existingCount = await Admin.countDocuments();
  if (existingCount > 0) {
    console.log('Admin account already exists. Only one admin is permitted.');
    await mongoose.disconnect();
    return;
  }

  const passwordHash = await bcrypt.hash(env.adminPassword, 12);
  await Admin.create({
    email: env.adminEmail,
    passwordHash,
    tokenVersion: 0,
  });

  console.log(`Single admin created for ${env.adminEmail}`);
  await mongoose.disconnect();
}

seedAdmin().catch((err) => {
  console.error('Failed to seed admin:', err.message);
  process.exit(1);
});
