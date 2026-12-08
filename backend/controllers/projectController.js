// Handles public lookbook queries (with service filter and pagination) and admin project CRUD.
import { deleteUploadedFiles, processAndSaveImages } from '../middleware/upload.js';
import { makeSlug, projectSchema } from '../middleware/validate.js';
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
    return [trimmed];
  }
  return [];
}

async function generateUniqueSlug(title, excludeId = null) {
  const base = makeSlug(title) || 'project';
  let candidate = base;
  let counter = 2;
  while (true) {
    const query = excludeId ? { slug: candidate, _id: { $ne: excludeId } } : { slug: candidate };
    const existing = await Project.findOne(query).select('_id');
    if (!existing) return candidate;
    candidate = `${base}-${counter}`;
    counter += 1;
  }
}

export async function listProjects(req, res, next) {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(24, Math.max(1, Number.parseInt(req.query.limit, 10) || 6));
    const serviceSlug = typeof req.query.service === 'string' ? req.query.service.trim() : '';

    const filter = {};
    if (req.query.featured === 'true') {
      filter.isFeatured = true;
    }

    if (serviceSlug && serviceSlug !== 'all') {
      const matchedService = await Service.findOne({ slug: serviceSlug }).select('_id');
      if (!matchedService) {
        return res.json({ projects: [], total: 0, page, totalPages: 1 });
      }
      filter.service = matchedService._id;
    }

    const [projects, total] = await Promise.all([
      Project.find(filter)
        .populate('service', 'title slug')
        .sort({ displayOrder: 1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Project.countDocuments(filter),
    ]);

    res.json({
      projects,
      total,
      page,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (err) {
    next(err);
  }
}

export async function getProjectBySlug(req, res, next) {
  try {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    const project = await Project.findOne({ slug }).populate('service', 'title slug');
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json({ project });
  } catch (err) {
    next(err);
  }
}

export async function createProject(req, res, next) {
  let savedImages = [];
  try {
    const data = projectSchema.parse({
      title: req.body.title,
      service: req.body.service,
      fabric: req.body.fabric,
      stitchingNotes: req.body.stitchingNotes,
      occasion: req.body.occasion,
      displayOrder: req.body.displayOrder,
      isFeatured: req.body.isFeatured,
    });

    const serviceExists = await Service.findById(data.service).select('_id');
    if (!serviceExists) {
      return res.status(400).json({ message: 'Selected service does not exist' });
    }

    savedImages = await processAndSaveImages(req.files, 'projects');
    const slug = await generateUniqueSlug(data.title);

    const project = await Project.create({
      title: data.title,
      slug,
      service: data.service,
      fabric: data.fabric,
      stitchingNotes: data.stitchingNotes,
      occasion: data.occasion,
      displayOrder: data.displayOrder,
      isFeatured: data.isFeatured,
      images: savedImages,
      isSample: false,
    });

    const populated = await project.populate('service', 'title slug');
    res.status(201).json({ project: populated });
  } catch (err) {
    await deleteUploadedFiles(savedImages);
    next(err);
  }
}

export async function updateProject(req, res, next) {
  let newlySaved = [];
  try {
    const existing = await Project.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const data = projectSchema.parse({
      title: req.body.title,
      service: req.body.service,
      fabric: req.body.fabric,
      stitchingNotes: req.body.stitchingNotes,
      occasion: req.body.occasion,
      displayOrder: req.body.displayOrder,
      isFeatured: req.body.isFeatured,
      keepImages: parseArrayField(req.body.keepImages),
    });

    const serviceExists = await Service.findById(data.service).select('_id');
    if (!serviceExists) {
      return res.status(400).json({ message: 'Selected service does not exist' });
    }

    const existingSet = new Set(existing.images);
    const retainedImages = (data.keepImages || existing.images).filter((img) =>
      existingSet.has(img)
    );
    const removedImages = existing.images.filter((img) => !retainedImages.includes(img));

    newlySaved = await processAndSaveImages(req.files, 'projects');
    const updatedImages = [...retainedImages, ...newlySaved].slice(0, 10);

    const nextSlug =
      data.title !== existing.title
        ? await generateUniqueSlug(data.title, existing._id)
        : existing.slug;

    existing.title = data.title;
    existing.slug = nextSlug;
    existing.service = data.service;
    existing.fabric = data.fabric;
    existing.stitchingNotes = data.stitchingNotes;
    existing.occasion = data.occasion;
    existing.displayOrder = data.displayOrder;
    existing.isFeatured = data.isFeatured;
    existing.images = updatedImages;
    existing.isSample = false;

    await existing.save();
    await deleteUploadedFiles(removedImages);

    const populated = await existing.populate('service', 'title slug');
    res.json({ project: populated });
  } catch (err) {
    await deleteUploadedFiles(newlySaved);
    next(err);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const existing = await Project.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Project not found' });
    }
    const imagesToDelete = [...existing.images];
    await existing.deleteOne();
    await deleteUploadedFiles(imagesToDelete);
    res.json({ message: 'Project deleted' });
  } catch (err) {
    next(err);
  }
}
