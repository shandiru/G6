// Mongoose schema for bespoke tailoring services offered by G6 Creations.
import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    tagline: { type: String, required: true, trim: true, maxlength: 180 },
    description: { type: String, required: true, trim: true, maxlength: 3000 },
    features: [{ type: String, trim: true, maxlength: 200 }],
    turnaround: { type: String, trim: true, maxlength: 120, default: '2 to 4 weeks' },
    fittingRounds: { type: String, trim: true, maxlength: 120, default: 'Two personal fittings' },
    images: [{ type: String, trim: true }],
    displayOrder: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: true },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Service = mongoose.model('Service', serviceSchema);
