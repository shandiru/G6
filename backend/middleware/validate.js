// Defines strict Zod validation schemas, honeypot protection, and URL-safe slug generation.
import { z } from 'zod';

export function makeSlug(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

export const loginSchema = z
  .object({
    email: z.string().email().max(150),
    password: z.string().min(8).max(128),
  })
  .strict();

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(8).max(128),
    newPassword: z
      .string()
      .min(10, 'New password must be at least 10 characters')
      .max(128),
  })
  .strict();

export const serviceSchema = z
  .object({
    title: z.string().min(2).max(120),
    tagline: z.string().min(4).max(180),
    description: z.string().min(10).max(3000),
    features: z.array(z.string().min(1).max(200)).max(12).optional().default([]),
    turnaround: z.string().max(120).optional().default('2 to 4 weeks'),
    fittingRounds: z.string().max(120).optional().default('Two personal fittings'),
    displayOrder: z.coerce.number().int().min(0).max(999).optional().default(0),
    isFeatured: z.coerce.boolean().optional().default(true),
    keepImages: z.array(z.string()).optional(),
  })
  .strict();

export const projectSchema = z
  .object({
    title: z.string().min(2).max(140),
    service: z.string().regex(/^[a-f\d]{24}$/i, 'Valid service selection is required'),
    fabric: z.string().max(160).optional().default(''),
    stitchingNotes: z.string().min(10).max(3000),
    occasion: z.string().max(120).optional().default(''),
    displayOrder: z.coerce.number().int().min(0).max(999).optional().default(0),
    isFeatured: z.coerce.boolean().optional().default(true),
    keepImages: z.array(z.string()).optional(),
  })
  .strict();

export const reviewSubmitSchema = z
  .object({
    customerName: z.string().min(2).max(80),
    serviceName: z.string().min(2).max(100).optional().default('Custom Stitching'),
    rating: z.coerce.number().int().min(1).max(5),
    comment: z.string().min(10).max(600),
    website: z.string().max(100).optional().default(''),
  })
  .strict();

export const reviewStatusSchema = z
  .object({
    status: z.enum(['pending', 'approved', 'rejected']),
  })
  .strict();

export const enquirySubmitSchema = z
  .object({
    name: z.string().min(2).max(100),
    contact: z.string().min(5).max(140),
    serviceInterest: z.string().max(120).optional().default('General Fitting'),
    preferredDate: z.string().max(60).optional().default(''),
    message: z.string().min(10).max(1500),
    company: z.string().max(100).optional().default(''),
  })
  .strict();

export const enquiryStatusSchema = z
  .object({
    status: z.enum(['new', 'reviewed']),
  })
  .strict();
