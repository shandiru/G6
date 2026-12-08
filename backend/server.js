// Express application entry point configuring security headers, CORS, routes, and static uploads.
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import { loadEnv } from './config/env.js';
import { verifyCsrf } from './middleware/csrf.js';
import { errorHandler } from './middleware/errorHandler.js';
import { apiLimiter } from './middleware/rateLimiters.js';
import { sanitizeMiddleware } from './middleware/sanitize.js';
import { UPLOADS_ROOT } from './middleware/upload.js';
import { createAuthRoutes } from './routes/authRoutes.js';
import { createEnquiryRoutes } from './routes/enquiryRoutes.js';
import { createProjectRoutes } from './routes/projectRoutes.js';
import { createReviewRoutes } from './routes/reviewRoutes.js';
import { createServiceRoutes } from './routes/serviceRoutes.js';

export function createApp(env) {
  const app = express();
  app.disable('x-powered-by');
  if (env.isProd) {
    app.set('trust proxy', 1);
  }

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          imgSrc: ["'self'", 'data:', env.clientUrl],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com'],
          connectSrc: ["'self'", env.clientUrl],
        },
      },
    })
  );

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || origin === env.clientUrl) {
          return callback(null, true);
        }
        const err = new Error('Origin not allowed by CORS');
        err.statusCode = 403;
        return callback(err);
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'X-CSRF-Token'],
    })
  );

  app.use(cookieParser());
  app.use(express.json({ limit: '100kb' }));
  app.use(express.urlencoded({ extended: true, limit: '100kb' }));
  app.use(sanitizeMiddleware);
  app.use('/api', apiLimiter);
  app.use('/api', verifyCsrf(env));

  app.use(
    '/uploads',
    express.static(UPLOADS_ROOT, {
      index: false,
      dotfiles: 'deny',
      maxAge: '7d',
    })
  );

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  const serviceRoutes = createServiceRoutes(env);
  const projectRoutes = createProjectRoutes(env);
  const reviewRoutes = createReviewRoutes(env);
  const enquiryRoutes = createEnquiryRoutes(env);

  app.use('/api/auth', createAuthRoutes(env));
  app.use('/api/services', serviceRoutes.publicRouter);
  app.use('/api/admin/services', serviceRoutes.adminRouter);
  app.use('/api/projects', projectRoutes.publicRouter);
  app.use('/api/admin/projects', projectRoutes.adminRouter);
  app.use('/api/reviews', reviewRoutes.publicRouter);
  app.use('/api/admin/reviews', reviewRoutes.adminRouter);
  app.use('/api/enquiries', enquiryRoutes.publicRouter);
  app.use('/api/admin/enquiries', enquiryRoutes.adminRouter);

  app.use('/api/*', (_req, res) => {
    res.status(404).json({ message: 'API endpoint not found' });
  });

  app.use(errorHandler);
  return app;
}

const isMainModule = process.argv[1] === fileURLToPath(import.meta.url);
export function startServer() {
  const env = loadEnv();
  const app = createApp(env);
  const server = app.listen(env.port, () => {
    console.log(`G6 Creations API listening on port ${env.port}`);
  });

  connectDB(env.mongoUri).catch((err) => {
    console.error('MongoDB connection failed after the API started:', err);
  });

  return server;
}

if (isMainModule) {
  try {
    startServer();
  } catch (err) {
    console.error('Failed to start G6 Creations API:', err);
    process.exit(1);
  }
}
