// Defines public and admin routes for G6 Creations tailoring services.
import { Router } from 'express';
import {
  createService,
  deleteService,
  getServiceBySlug,
  listServices,
  updateService,
} from '../controllers/serviceController.js';
import { requireAuth } from '../middleware/auth.js';
import { uploadImagesMiddleware } from '../middleware/upload.js';

export function createServiceRoutes(env) {
  const publicRouter = Router();
  publicRouter.get('/', listServices);
  publicRouter.get('/:slug', getServiceBySlug);

  const adminRouter = Router();
  adminRouter.use(requireAuth(env));
  adminRouter.post('/', uploadImagesMiddleware, createService);
  adminRouter.put('/:id', uploadImagesMiddleware, updateService);
  adminRouter.delete('/:id', deleteService);

  return { publicRouter, adminRouter };
}
