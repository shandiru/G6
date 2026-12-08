// Defines public lookbook routes and admin project management routes.
import { Router } from 'express';
import {
  createProject,
  deleteProject,
  getProjectBySlug,
  listProjects,
  updateProject,
} from '../controllers/projectController.js';
import { requireAuth } from '../middleware/auth.js';
import { uploadImagesMiddleware } from '../middleware/upload.js';

export function createProjectRoutes(env) {
  const publicRouter = Router();
  publicRouter.get('/', listProjects);
  publicRouter.get('/:slug', getProjectBySlug);

  const adminRouter = Router();
  adminRouter.use(requireAuth(env));
  adminRouter.post('/', uploadImagesMiddleware, createProject);
  adminRouter.put('/:id', uploadImagesMiddleware, updateProject);
  adminRouter.delete('/:id', deleteProject);

  return { publicRouter, adminRouter };
}
