// Connects to MongoDB via Mongoose with query filter sanitization enabled.
import mongoose from 'mongoose';

export async function connectDB(mongoUri) {
  mongoose.set('sanitizeFilter', true);
  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB');
}
