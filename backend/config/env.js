// Validates required environment variables at startup and stops the server if any are missing.
import dotenv from 'dotenv';

dotenv.config();

const REQUIRED_VARS = [
  'NODE_ENV',
  'PORT',
  'MONGO_URI',
  'JWT_SECRET',
  'CLIENT_URL',
  'ADMIN_EMAIL',
  'ADMIN_PASSWORD',
];

export function loadEnv() {
  const missing = REQUIRED_VARS.filter((key) => !process.env[key] || !String(process.env[key]).trim());
  if (missing.length > 0) {
    console.error(`Startup aborted. Missing required environment variables: ${missing.join(', ')}`);
    process.exit(1);
  }

  if (process.env.JWT_SECRET.length < 32) {
    console.error('Startup aborted. JWT_SECRET must be at least 32 characters long.');
    process.exit(1);
  }

  return {
    nodeEnv: process.env.NODE_ENV,
    isProd: process.env.NODE_ENV === 'production',
    port: Number(process.env.PORT) || 5000,
    mongoUri: process.env.MONGO_URI,
    jwtSecret: process.env.JWT_SECRET,
    clientUrl: process.env.CLIENT_URL.replace(/\/+$/, ''),
    adminEmail: process.env.ADMIN_EMAIL.trim().toLowerCase(),
    adminPassword: process.env.ADMIN_PASSWORD,
  };
}
