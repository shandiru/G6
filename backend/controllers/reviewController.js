// Handles public review submissions (with honeypot) and admin moderation actions.
import { reviewStatusSchema, reviewSubmitSchema } from '../middleware/validate.js';
import { Review } from '../models/Review.js';

export async function listApprovedReviews(_req, res, next) {
  try {
    const reviews = await Review.find({ status: 'approved' }).sort({ createdAt: -1 }).limit(20);
    res.json({ reviews });
  } catch (err) {
    next(err);
  }
}

export async function submitReview(req, res, next) {
  try {
    const data = reviewSubmitSchema.parse(req.body);
    if (data.website && data.website.trim().length > 0) {
      return res.status(201).json({ message: 'Thank you for your note.' });
    }

    await Review.create({
      customerName: data.customerName,
      serviceName: data.serviceName,
      rating: data.rating,
      comment: data.comment,
      status: 'pending',
      isSample: false,
    });

    res.status(201).json({
      message: 'Thank you. Your fitting note has been received and will appear once approved.',
    });
  } catch (err) {
    next(err);
  }
}

export async function listAllReviews(_req, res, next) {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json({ reviews });
  } catch (err) {
    next(err);
  }
}

export async function updateReviewStatus(req, res, next) {
  try {
    const data = reviewStatusSchema.parse(req.body);
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status: data.status },
      { new: true }
    );
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }
    res.json({ review });
  } catch (err) {
    next(err);
  }
}

export async function deleteReview(req, res, next) {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }
    res.json({ message: 'Review deleted' });
  } catch (err) {
    next(err);
  }
}
