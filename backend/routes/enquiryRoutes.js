// Defines public fitting enquiry submission and admin inbox routes.
import { Router } from 'express';
import {
  deleteEnquiry,
  listEnquiries,
  submitEnquiry,
  updateEnquiryStatus,
} from '../controllers/enquiryController.js';
import { requireAuth } from '../middleware/auth.js';
import { publicFormLimiter } from '../middleware/rateLimiters.js';

export function createEnquiryRoutes(env) {
  const publicRouter = Router();
  publicRouter.post('/', publicFormLimiter, submitEnquiry);

  const adminRouter = Router();
  adminRouter.use(requireAuth(env));
  adminRouter.get('/', listEnquiries);
  adminRouter.patch('/:id', updateEnquiryStatus);
  adminRouter.delete('/:id', deleteEnquiry);

  return { publicRouter, adminRouter };
}
