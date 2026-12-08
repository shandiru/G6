// Handles public and admin CRUD operations for tailoring services and their uploaded images.
import { deleteUploadedFiles, processAndSaveImages } from '../middleware/upload.js';
import { makeSlug, serviceSchema } from '../middleware/validate.js';
import { Project } from '../models/Project.js';
import { Service } from '../models/Service.js';

function parseArrayField(val) {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
    return trimmed
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  }
  return [];
}

async function generateUniqueSlug(title, excludeId = null) {
  const base = makeSlug(title) || 'service';
  let candidate = base;
  let counter = 2;
  while (true) {
    const query = excludeId ? { slug: candidate, _id: { $ne: excludeId } } : { slug: candidate };
    const existing = await Service.findOne(query).select('_id');
    if (!existing) return candidate;
    candidate = `${base}-${counter}`;
    counter += 1;
  }
}

export async function listServices(req, res, next) {
  try {
    const featuredOnly = req.query.featured === 'true';
    const filter = featuredOnly ? { isFeatured: true } : {};
    const services = await Service.find(filter).sort({ displayOrder: 1, createdAt: 1 });
    res.json({ services });
  } catch (err) {
    next(err);
  }
}

export async function getServiceBySlug(req, res, next) {
  try {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    const service = await Service.findOne({ slug });
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    const relatedProjects = await Project.find({ service: service._id })
      .populate('service', 'title slug')
      .sort({ displayOrder: 1, createdAt: -1 })
      .limit(6);
    res.json({ service, relatedProjects });
  } catch (err) {
    next(err);
  }
}

export async function createService(req, res, next) {
  let savedImages = [];
  try {
    const payload = {
      title: req.body.title,
      tagline: req.body.tagline,
      description: req.body.description,
      features: parseArrayField(req.body.features),
      turnaround: req.body.turnaround,
      fittingRounds: req.body.fittingRounds,
      displayOrder: req.body.displayOrder,
      isFeatured: req.body.isFeatured,
    };

    const data = serviceSchema.parse(payload);
    savedImages = await processAndSaveImages(req.files, 'services');
    const slug = await generateUniqueSlug(data.title);

    const service = await Service.create({
      title: data.title,
      slug,
      tagline: data.tagline,
      description: data.description,
      features: data.features,
      turnaround: data.turnaround,
      fittingRounds: data.fittingRounds,
      displayOrder: data.displayOrder,
      isFeatured: data.isFeatured,
      images: savedImages,
      isSample: false,
    });

    res.status(201).json({ service });
  } catch (err) {
    await deleteUploadedFiles(savedImages);
    next(err);
  }
}

export async function updateService(req, res, next) {
  let newlySaved = [];
  try {
    const existing = await Service.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Service not found' });
    }

    const payload = {
      title: req.body.title,
      tagline: req.body.tagline,
      description: req.body.description,
      features: parseArrayField(req.body.features),
      turnaround: req.body.turnaround,
      fittingRounds: req.body.fittingRounds,
      displayOrder: req.body.displayOrder,
      isFeatured: req.body.isFeatured,
      keepImages: parseArrayField(req.body.keepImages),
    };

    const data = serviceSchema.parse(payload);
    const existingSet = new Set(existing.images);
    const retainedImages = (data.keepImages || existing.images).filter((img) =>
      existingSet.has(img)
    );
    const removedImages = existing.images.filter((img) => !retainedImages.includes(img));

    newlySaved = await processAndSaveImages(req.files, 'services');
    const updatedImages = [...retainedImages, ...newlySaved].slice(0, 10);

    const nextSlug =
      data.title !== existing.title
        ? await generateUniqueSlug(data.title, existing._id)
        : existing.slug;

    existing.title = data.title;
    existing.slug = nextSlug;
    existing.tagline = data.tagline;
    existing.description = data.description;
    existing.features = data.features;
    existing.turnaround = data.turnaround;
    existing.fittingRounds = data.fittingRounds;
    existing.displayOrder = data.displayOrder;
    existing.isFeatured = data.isFeatured;
    existing.images = updatedImages;
    existing.isSample = false;

    await existing.save();
    await deleteUploadedFiles(removedImages);

    res.json({ service: existing });
  } catch (err) {
    await deleteUploadedFiles(newlySaved);
    next(err);
  }
}

export async function deleteService(req, res, next) {
  try {
    const existing = await Service.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Service not found' });
    }
    const imagesToDelete = [...existing.images];
    await existing.deleteOne();
    await deleteUploadedFiles(imagesToDelete);
    res.json({ message: 'Service deleted' });
  } catch (err) {
    next(err);
  }
}
