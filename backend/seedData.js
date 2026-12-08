// Seeds clearly labelled sample boutique services, projects, and reviews for initial setup.
import fs from 'fs/promises';
import mongoose from 'mongoose';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import { loadEnv } from './config/env.js';
import { UPLOADS_ROOT } from './middleware/upload.js';
import { Project } from './models/Project.js';
import { Review } from './models/Review.js';
import { Service } from './models/Service.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_SAMPLE_ASSETS = path.resolve(__dirname, '../frontend/src/assets/samples');

async function copySampleUpload(sourceName, destFolder, destFileName) {
  const targetDir = path.resolve(UPLOADS_ROOT, destFolder);
  await fs.mkdir(targetDir, { recursive: true });
  const srcPath = path.resolve(FRONTEND_SAMPLE_ASSETS, sourceName);
  const outPath = path.resolve(targetDir, destFileName);
  try {
    await sharp(srcPath).webp({ quality: 82 }).toFile(outPath);
    return `/uploads/${destFolder}/${destFileName}`;
  } catch {
    return '';
  }
}

async function seedData() {
  const env = loadEnv();
  await connectDB(env.mongoUri);

  const serviceCount = await Service.countDocuments();
  if (serviceCount > 0) {
    console.log('Catalog already contains services. Skipping sample seed.');
    await mongoose.disconnect();
    return;
  }

  const [
    bridalImg,
    blouseImg,
    heroImg,
    handsImg,
    anarkaliImg,
    kurtaImg,
  ] = await Promise.all([
    copySampleUpload('service_bridal_lehenga.jpg', 'services', 'sample-bridal-lehenga.webp'),
    copySampleUpload('service_custom_blouses.jpg', 'services', 'sample-custom-blouses.webp'),
    copySampleUpload('hero_boutique_atelier.jpg', 'services', 'sample-festive-wear.webp'),
    copySampleUpload('about_tailoring_hands.jpg', 'services', 'sample-alterations.webp'),
    copySampleUpload('project_festive_anarkali.jpg', 'projects', 'sample-festive-anarkali.webp'),
    copySampleUpload('project_linen_kurta_set.jpg', 'projects', 'sample-linen-kurta.webp'),
  ]);

  const sampleServices = await Service.insertMany([
    {
      title: 'Bridal Lehengas & Trousseau',
      slug: 'bridal-lehengas-trousseau',
      tagline: 'Personal muslin trials and structured bridal tailoring',
      description:
        'Each bridal piece begins with an individual paper pattern, cotton muslin fitting, and hand-basted lining so the skirt and choli sit comfortably through every ceremony.',
      features: [
        'Custom bodice structure with built-in support',
        'Cotton muslin trial before cutting main fabric',
        'Hand-finished hems, concealed zips, and can-can balance',
      ],
      turnaround: '4 to 6 weeks',
      fittingRounds: 'Three scheduled fittings',
      images: bridalImg ? [bridalImg] : [],
      displayOrder: 1,
      isFeatured: true,
      isSample: true,
    },
    {
      title: 'Custom Saree Blouses',
      slug: 'custom-saree-blouses',
      tagline: 'Balanced necklines, breathable cotton lining, and neat seams',
      description:
        'Drafted to your shoulder slope and posture for a calm, crease-free fit. Choose classic princess cuts, fabric-covered buttons, or hand-worked sleeve borders.',
      features: [
        'Breathable pure cotton or silk-cotton lining',
        'Precision piping and fabric-covered buttons',
        'Generous seam allowances for future ease',
      ],
      turnaround: '10 to 14 days',
      fittingRounds: 'Two personal fittings',
      images: blouseImg ? [blouseImg] : [],
      displayOrder: 2,
      isFeatured: true,
      isSample: true,
    },
    {
      title: 'Festive & Ethnic Ensembles',
      slug: 'festive-ethnic-ensembles',
      tagline: 'Anarkalis, kurta sets, and cleanly draped silhouettes',
      description:
        'Flowing panelled Anarkalis, straight Chanderi kurtas, and tailored trousers cut cleanly from your fabric or curated studio textiles.',
      features: [
        'Bias-cut panels for clean flare and drape',
        'Pin-tuck bodices and tonal thread detailing',
        'Matching potli or dupatta edging on request',
      ],
      turnaround: '2 to 3 weeks',
      fittingRounds: 'Two personal fittings',
      images: heroImg ? [heroImg] : [],
      displayOrder: 3,
      isFeatured: true,
      isSample: true,
    },
    {
      title: 'Heirloom Alterations & Restyling',
      slug: 'heirloom-alterations-restyling',
      tagline: 'Resizing cherished sarees, blouses, and tailored pieces',
      description:
        'Thoughtful garment care for pieces worth keeping. We adjust proportions, replace worn linings, and refresh vintage weaves without disturbing original embroidery.',
      features: [
        'Lining replacement with soft pre-washed cotton',
        'Gentle restyling of inherited silk garments',
        'Fine hand-darning and border reinforcement',
      ],
      turnaround: '5 to 10 days',
      fittingRounds: 'One to two fittings',
      images: handsImg ? [handsImg] : [],
      displayOrder: 4,
      isFeatured: true,
      isSample: true,
    },
  ]);

  const [bridalSvc, blouseSvc, festiveSvc] = sampleServices;

  await Project.insertMany([
    {
      title: 'Courtyard Ivory & Plum Anarkali',
      slug: 'courtyard-ivory-plum-anarkali',
      service: festiveSvc._id,
      fabric: 'Chanderi silk & raw plum yoke',
      stitchingNotes:
        'Sixteen-panel flared skirt joined with French seams, paired with a fitted plum bodice finished with antique rose-gold threadwork.',
      occasion: 'Evening Celebration',
      images: anarkaliImg ? [anarkaliImg, heroImg].filter(Boolean) : [],
      isFeatured: true,
      displayOrder: 1,
      isSample: true,
    },
    {
      title: 'Chanderi Pin-Tuck Kurta Set',
      slug: 'chanderi-pin-tuck-kurta-set',
      service: festiveSvc._id,
      fabric: 'Handloom ivory Chanderi & organza',
      stitchingNotes:
        'Fine hand-pressed pin-tucks along the yoke, narrow cuff sleeves with blind-hemmed edges, and straight cigarette trousers.',
      occasion: 'Daytime Gathering',
      images: kurtaImg ? [kurtaImg] : [],
      isFeatured: true,
      displayOrder: 2,
      isSample: true,
    },
    {
      title: 'Velvet Plum Bridal Choli',
      slug: 'velvet-plum-bridal-choli',
      service: bridalSvc._id,
      fabric: 'Silk velvet & antique zari border',
      stitchingNotes:
        'Structured sweetheart neckline shaped over a cotton muslin trial, lined in soft breathable cotton with reinforced hook closures.',
      occasion: 'Bridal Ceremony',
      images: bridalImg ? [bridalImg] : [],
      isFeatured: true,
      displayOrder: 3,
      isSample: true,
    },
    {
      title: 'Piped Silk Saree Blouse Trio',
      slug: 'piped-silk-saree-blouse-trio',
      service: blouseSvc._id,
      fabric: 'Raw silk & handwoven cotton-silk',
      stitchingNotes:
        'Custom-turned bias piping and hand-covered buttons tailored across emerald, dusty rose, and ivory silk.',
      occasion: 'Festive Saree Pairing',
      images: blouseImg ? [blouseImg] : [],
      isFeatured: true,
      displayOrder: 4,
      isSample: true,
    },
    {
      title: 'Garden Mehndi Sharara Set',
      slug: 'garden-mehndi-sharara-set',
      service: festiveSvc._id,
      fabric: 'Sage georgette & embroidered silk yoke',
      stitchingNotes:
        'A light layered sharara with a softly structured yoke, covered side seams, and an adjustable waist finished for easy movement through a long celebration.',
      occasion: 'Mehndi Celebration',
      images: [heroImg].filter(Boolean),
      isFeatured: true,
      displayOrder: 5,
      isSample: true,
    },
    {
      title: 'Rose Gold Reception Gown',
      slug: 'rose-gold-reception-gown',
      service: bridalSvc._id,
      fabric: 'Rose gold tissue silk & cotton-silk lining',
      stitchingNotes:
        'A softly flared reception silhouette with a fitted waist, discreet support, and hand-finished lining designed to stay comfortable from photographs to the final dance.',
      occasion: 'Wedding Reception',
      images: [bridalImg].filter(Boolean),
      isFeatured: true,
      displayOrder: 6,
      isSample: true,
    },
    {
      title: 'Everyday Indigo Kurta Pair',
      slug: 'everyday-indigo-kurta-pair',
      service: festiveSvc._id,
      fabric: 'Hand block-printed cotton & voile lining',
      stitchingNotes:
        'A breathable straight kurta and tapered trouser set with practical pockets, clean neckline binding, and room through the shoulder for everyday ease.',
      occasion: 'Everyday Wear',
      images: [kurtaImg].filter(Boolean),
      isFeatured: true,
      displayOrder: 7,
      isSample: true,
    },
    {
      title: 'Heirloom Silk Saree Refresh',
      slug: 'heirloom-silk-saree-refresh',
      service: sampleServices[3]._id,
      fabric: 'Family Kanchipuram silk & new cotton lining',
      stitchingNotes:
        'A treasured saree blouse was re-lined and reshaped at the shoulder, with the original zari border carefully preserved and reinforced by hand.',
      occasion: 'Family Heirloom',
      images: [handsImg].filter(Boolean),
      isFeatured: true,
      displayOrder: 8,
      isSample: true,
    },
  ]);

  await Review.insertMany([
    {
      customerName: 'Meera R. (Sample Note)',
      serviceName: 'Custom Saree Blouses',
      rating: 5,
      comment:
        'The shoulder fit stayed comfortable all evening without tugging, and the cotton lining felt cool even in warm weather.',
      status: 'approved',
      isSample: true,
    },
    {
      customerName: 'Ananya K. (Sample Note)',
      serviceName: 'Bridal Lehengas & Trousseau',
      rating: 5,
      comment:
        'Trying the muslin first took away every worry before my silk was cut. The final fitting needed only a tiny sleeve tweak.',
      status: 'approved',
      isSample: true,
    },
    {
      customerName: 'Nethmi S. (Sample Note)',
      serviceName: 'Festive & Ethnic Ensembles',
      rating: 5,
      comment:
        'The kurta set was light, neatly finished, and comfortable through a full day of visits. The team checked every detail at the fitting.',
      status: 'approved',
      isSample: true,
    },
    {
      customerName: 'Ishara P. (Sample Note)',
      serviceName: 'Heirloom Alterations & Restyling',
      rating: 5,
      comment:
        'They repaired my mother’s old blouse with so much care. The original border was kept intact and the new fit feels just right.',
      status: 'approved',
      isSample: true,
    },
    {
      customerName: 'Kavindi D. (Sample Note)',
      serviceName: 'Custom Saree Blouses',
      rating: 5,
      comment:
        'The neckline and sleeve details matched what I had in mind. The fitting was relaxed and the blouse was ready when promised.',
      status: 'approved',
      isSample: true,
    },
    {
      customerName: 'Malini T. (Sample Note)',
      serviceName: 'Bridal Lehengas & Trousseau',
      rating: 5,
      comment:
        'I felt supported throughout the bridal fittings. The finished lehenga moved beautifully and all the hand-finished details were lovely.',
      status: 'approved',
      isSample: true,
    },
  ]);

  console.log('Sample boutique services, lookbook projects, and client notes seeded.');
  await mongoose.disconnect();
}

seedData().catch((err) => {
  console.error('Failed to seed sample data:', err.message);
  process.exit(1);
});
