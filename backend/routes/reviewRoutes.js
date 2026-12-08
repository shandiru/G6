// Defines public review routes and admin review moderation routes.
import { Router } from 'express';
import {
  deleteReview,
  listAllReviews,
  listApprovedReviews,
  submitReview,
  updateReviewStatus,
} from '../controllers/reviewController.js';
import { requireAuth } from '../middleware/auth.js';
import { publicFormLimiter } from '../middleware/rateLimiters.js';

export function createReviewRoutes(env) {
  const publicRouter = Router();
  publicRouter.get('/', listApprovedReviews);
  publicRouter.post('/', publicFormLimiter, submitReview);

  const adminRouter = Router();
  adminRouter.use(requireAuth(env));
  adminRouter.get('/', listAllReviews);
  adminRouter.patch('/:id', updateReviewStatus);
  adminRouter.delete('/:id', deleteReview);

  return { publicRouter, adminRouter };
}
