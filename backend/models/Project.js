// Mongoose schema for boutique lookbook projects linked to a tailoring service.
import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    fabric: { type: String, trim: true, maxlength: 160, default: '' },
    stitchingNotes: { type: String, required: true, trim: true, maxlength: 3000 },
    occasion: { type: String, trim: true, maxlength: 120, default: '' },
    images: [{ type: String, trim: true }],
    isFeatured: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
