// Frontend-only showcase content for previews when the API has no published records.
import bridalImage from '../assets/samples/service_bridal_lehenga.jpg';
import blouseImage from '../assets/samples/service_custom_blouses.jpg';
import anarkaliImage from '../assets/samples/project_festive_anarkali.jpg';
import kurtaImage from '../assets/samples/project_linen_kurta_set.jpg';
import atelierImage from '../assets/samples/hero_boutique_atelier.jpg';
import handsImage from '../assets/samples/about_tailoring_hands.jpg';

export const SAMPLE_SERVICES = [
  {
    title: 'Bridal Lehengas & Trousseau',
    slug: 'bridal-lehengas-trousseau',
    tagline: 'Thoughtful bridal tailoring for every celebration.',
    description:
      'Made to measure with a muslin trial, considered structure, and careful hand finishing for a comfortable fit throughout your celebrations.',
    features: ['Personal muslin trial', 'Custom bodice structure', 'Hand-finished hems and lining'],
    turnaround: '4 to 6 weeks',
    fittingRounds: 'Three personal fittings',
    images: [bridalImage],
    isSample: true,
  },
  {
    title: 'Custom Saree Blouses',
    slug: 'custom-saree-blouses',
    tagline: 'A considered fit, finished to complement your saree.',
    description:
      'Custom blouse tailoring shaped to your measurements, with your choice of neckline, sleeve, piping, and breathable lining.',
    features: ['Personal pattern drafting', 'Cotton or silk-cotton lining', 'Fabric-covered buttons on request'],
    turnaround: '10 to 14 days',
    fittingRounds: 'Two personal fittings',
    images: [blouseImage],
    isSample: true,
  },
  {
    title: 'Festive & Ethnic Ensembles',
    slug: 'festive-ethnic-ensembles',
    tagline: 'Easy-moving silhouettes for days worth celebrating.',
    description:
      'Anarkalis, kurta sets, and occasion wear tailored in your fabric with polished seams and a balanced drape.',
    features: ['Made-to-measure silhouettes', 'Clean seam finishing', 'Dupatta edging on request'],
    turnaround: '2 to 3 weeks',
    fittingRounds: 'Two personal fittings',
    images: [atelierImage],
    isSample: true,
  },
  {
    title: 'Heirloom Alterations & Restyling',
    slug: 'heirloom-alterations-restyling',
    tagline: 'A gentle refresh for garments worth keeping.',
    description:
      'Thoughtful alterations for cherished garments, from replacing worn linings to adjusting the fit while preserving original details.',
    features: ['Lining replacement', 'Careful fit adjustments', 'Hand repair for delicate details'],
    turnaround: '5 to 10 days',
    fittingRounds: 'One to two fittings',
    images: [handsImage],
    isSample: true,
  },
];

export const SAMPLE_PROJECTS = [
  {
    title: 'Courtyard Ivory Anarkali',
    slug: 'courtyard-ivory-anarkali',
    service: SAMPLE_SERVICES[2],
    fabric: 'Chanderi silk with a soft cotton lining',
    occasion: 'Evening Celebration',
    stitchingNotes:
      'A flowing panelled Anarkali with a softly shaped yoke, finished with narrow hand-worked piping and a balanced flare.',
    images: [anarkaliImage],
    isSample: true,
  },
  {
    title: 'Pin-Tuck Kurta Set',
    slug: 'pin-tuck-kurta-set',
    service: SAMPLE_SERVICES[2],
    fabric: 'Handloom cotton and lightweight voile',
    occasion: 'Daytime Gathering',
    stitchingNotes:
      'A clean kurta and trouser set with hand-pressed pin-tucks, comfortable ease through the shoulder, and neat blind-hemmed edges.',
    images: [kurtaImage],
    isSample: true,
  },
  {
    title: 'Velvet Bridal Choli',
    slug: 'velvet-bridal-choli',
    service: SAMPLE_SERVICES[0],
    fabric: 'Silk velvet with an antique zari border',
    occasion: 'Bridal Ceremony',
    stitchingNotes:
      'A structured choli shaped over a muslin trial, lined in breathable cotton and finished with reinforced hook closures.',
    images: [bridalImage],
    isSample: true,
  },
  {
    title: 'Piped Silk Saree Blouse',
    slug: 'piped-silk-saree-blouse',
    service: SAMPLE_SERVICES[1],
    fabric: 'Raw silk with cotton-silk lining',
    occasion: 'Festive Saree Pairing',
    stitchingNotes:
      'A custom-fit blouse with turned bias piping, fabric-covered buttons, and a neckline shaped to sit neatly with a draped saree.',
    images: [blouseImage],
    isSample: true,
  },
];

export const SAMPLE_REVIEWS = [
  {
    customerName: 'Meera R. (Sample)',
    serviceName: 'Custom Saree Blouses',
    rating: 5,
    comment:
      'The shoulder fit stayed comfortable all evening, and the cotton lining felt lovely even in warm weather.',
    isSample: true,
  },
  {
    customerName: 'Ananya K. (Sample)',
    serviceName: 'Bridal Lehengas & Trousseau',
    rating: 5,
    comment:
      'The muslin trial made me feel at ease before my fabric was cut. The final fitting needed only a tiny sleeve adjustment.',
    isSample: true,
  },
  {
    customerName: 'Nethmi S. (Sample)',
    serviceName: 'Festive & Ethnic Ensembles',
    rating: 5,
    comment:
      'My kurta set felt light and comfortable through a full day of celebrations. Every detail was checked at the fitting.',
    isSample: true,
  },
  {
    customerName: 'Ishara P. (Sample)',
    serviceName: 'Heirloom Alterations & Restyling',
    rating: 5,
    comment:
      'They refreshed my mother’s old blouse with such care. The original border was preserved and the new fit feels just right.',
    isSample: true,
  },
];
