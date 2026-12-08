// Defines authentication, CSRF token, and single-admin session routes.
import { Router } from 'express';
import { createAuthController } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';
import { issueCsrfToken } from '../middleware/csrf.js';
import { authLimiter } from '../middleware/rateLimiters.js';

export function createAuthRoutes(env) {
  const router = Router();
  const ctrl = createAuthController(env);
  const auth = requireAuth(env);

  router.get('/csrf-token', issueCsrfToken(env));
  router.post('/login', authLimiter, ctrl.login);
  router.post('/logout', ctrl.logout);
  router.get('/me', auth, ctrl.me);
  router.post('/change-password', auth, ctrl.changePassword);

  return router;
}
