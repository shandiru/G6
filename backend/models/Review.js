// Mongoose schema for client reviews moderated by the boutique administrator.
import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true, maxlength: 80 },
    serviceName: { type: String, trim: true, maxlength: 100, default: 'Custom Stitching' },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 600 },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Review = mongoose.model('Review', reviewSchema);
