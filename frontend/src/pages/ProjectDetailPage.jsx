// Lookbook piece detail page styled in Royal Purple, Soft Gold, and Lavender Mist with gallery, Fitting Bag toggle, and lightbox.
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Expand, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, resolveImageUrl } from '../api/client';
import BoutiqueImage from '../components/BoutiqueImage';
import DetailBadge from '../components/DetailBadge';
import PageTitle from '../components/PageTitle';
import { useFittingBag } from '../context/FittingBagContext';
import { SAMPLE_PROJECTS } from '../data/sampleShowcase';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const sampleProject = SAMPLE_PROJECTS.find((entry) => entry.slug === slug) || null;
  const [project, setProject] = useState(sampleProject);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [loading, setLoading] = useState(!sampleProject);
  const [error, setError] = useState('');
  const { items, addItem, removeItem } = useFittingBag();

  useEffect(() => {
    let active = true;
    setLoading(!sampleProject);
    setError('');
    setSelectedIndex(0);

    api
      .get(`/projects/${slug}`)
      .then(({ data }) => {
        const sampleProject = SAMPLE_PROJECTS.find((entry) => entry.slug === slug);
        const projectData = data?.project || sampleProject || null;
        setProject(projectData);
        if (!projectData) setError('Lookbook piece could not be found.');
      })
      .catch(() => {
        if (!active) return;
        const sampleProject = SAMPLE_PROJECTS.find((entry) => entry.slug === slug);
        setProject(sampleProject || null);
        if (!sampleProject) setError('Lookbook piece could not be found.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  if (loading) {
    return (
      <main className="w-full bg-[#FBF3E8] pt-40 sm:pt-48 pb-20 px-5 sm:px-8">
        <div className="max-w-[1440px] mx-auto h-96 bg-[#3F1D38]/10 animate-pulse" />
      </main>
    );
  }

  if (error || !project) {
    return (
      <main className="w-full bg-[#3F1D38] pt-44 pb-24 px-5 sm:px-8 text-center space-y-6 text-[#FBF3E8]">
        <PageTitle title="Lookbook Piece Not Found" />
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="font-display text-6xl sm:text-7xl uppercase leading-[0.85] tracking-tighter">
            PIECE NOT FOUND
          </h1>
          <p className="text-xs uppercase tracking-widest text-[#FBF3E8]/75">{error}</p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F0A87A] text-[#FBF3E8] text-xs font-bold uppercase tracking-widest hover:bg-[#FBF3E8] hover:text-[#3F1D38] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO LOOKBOOK</span>
          </Link>
        </div>
      </main>
    );
  }

  const images = project.images?.length ? project.images : [''];
  const activeImage = images[selectedIndex] || images[0];
  const bagId = `prj-${project.slug}`;
  const inBag = items.some((entry) => entry.id === bagId);

  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full bg-[#FBF3E8] text-[#3F1D38] pt-40 sm:pt-48 pb-24 px-5 sm:px-8"
    >
      <div className="max-w-[1440px] mx-auto">
        <PageTitle title={project.title} />

        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#3F1D38] hover:line-through decoration-[#F0A87A] decoration-2 mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>BACK TO LOOKBOOK</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative group border-2 border-[#3F1D38] bg-[#3F1D38]"
            >
              <BoutiqueImage
                src={activeImage}
                alt={project.title}
                fallbackTitle={project.title}
                priority
                containerClassName="aspect-[4/3] w-full"
              />
              <DetailBadge
                label={project.fabric || project.occasion || 'HAND-FINISHED'}
                position="top-right"
              />
              {activeImage && (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open full-size photo"
                  className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 px-4 py-2 bg-[#3F1D38] text-[#FBF3E8] border border-[#F0A87A] text-[10px] font-bold uppercase tracking-widest hover:bg-[#F0A87A] transition-colors cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>INSPECT FULL SCALE</span>
                </button>
              )}
            </motion.div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`group border-2 transition-all cursor-pointer ${
                      selectedIndex === idx
                        ? 'border-[#3F1D38] bg-[#F0A87A] p-1'
                        : 'border-[#3F1D38]/25 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <BoutiqueImage
                      src={img}
                      alt={`${project.title} gallery thumbnail ${idx + 1}`}
                      fallbackTitle={project.title}
                      containerClassName="aspect-square w-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="space-y-4 border-b-2 border-[#3F1D38] pb-6">
              {project.service && (
                <Link
                  to={`/services/${project.service.slug}`}
                  className="inline-block px-3 py-1 bg-[#F0A87A] text-[#FBF3E8] text-[10px] font-bold uppercase tracking-widest hover:bg-[#3F1D38] transition-colors"
                >
                  {project.service.title}
                </Link>
              )}
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase text-[#3F1D38] leading-[0.86] tracking-tighter">
                {project.title}
              </h1>
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest">
                <span className="line-through text-[#3F1D38]/40 font-mono">XS S M L XL</span>
                <span className="font-bold bg-[#3F1D38] text-[#FBF3E8] px-2 py-0.5">
                  MADE TO MEASURE ONLY
                </span>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FBF3E8] border-2 border-[#3F1D38] p-5 text-sm">
              {project.fabric && (
                <div>
                  <dt className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
                    FABRIC
                  </dt>
                  <dd className="mt-1 font-medium text-[#3F1D38] tracking-wide">{project.fabric}</dd>
                </div>
              )}
              {project.occasion && (
                <div>
                  <dt className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
                    OCCASION
                  </dt>
                  <dd className="mt-1 font-medium text-[#3F1D38] tracking-wide">{project.occasion}</dd>
                </div>
              )}
            </dl>

            <div className="space-y-2 border-l-2 border-[#F0A87A] pl-5">
              <h2 className="font-display text-2xl uppercase text-[#3F1D38] tracking-tighter">
                STITCHING &amp; CUT NOTES
              </h2>
              <p className="text-sm sm:text-base text-[#3F1D38]/85 leading-relaxed whitespace-pre-line tracking-wide">
                {project.stitchingNotes}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() =>
                  inBag
                    ? removeItem(bagId)
                    : addItem({
                        id: bagId,
                        title: project.title,
                        category: project.service?.title || 'LOOKBOOK PIECE',
                        slug: project.slug,
                        type: 'project',
                        meta: project.fabric || project.occasion || 'Custom Fit',
                      })
                }
                className={`inline-flex items-center gap-2.5 px-7 py-4 text-xs font-bold uppercase tracking-widest border-2 border-[#3F1D38] transition-colors cursor-pointer ${
                  inBag
                    ? 'bg-[#F0A87A] text-[#FBF3E8]'
                    : 'bg-[#FBF3E8] text-[#3F1D38] hover:bg-[#3F1D38] hover:text-[#FBF3E8]'
                }`}
              >
                {inBag ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>IN FITTING BAG</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>REFERENCE IN BAG</span>
                  </>
                )}
              </button>

              <a
                href="/#contact"
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#F0A87A] text-[#FBF3E8] border-2 border-[#3F1D38] text-xs font-bold uppercase tracking-widest hover:bg-[#3F1D38] hover:text-[#FBF3E8] transition-colors"
              >
                <span>COMMISSION SIMILAR PIECE</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {lightboxOpen && activeImage && (
          <div
            className="fixed inset-0 z-50 bg-[#3F1D38]/95 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image lightbox"
              className="absolute top-6 right-6 w-12 h-12 bg-[#F0A87A] text-[#FBF3E8] hover:bg-[#FBF3E8] hover:text-[#3F1D38] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={resolveImageUrl(activeImage)}
              alt={project.title}
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-full object-contain border border-[#FBF3E8]/30"
            />
          </div>
        )}
      </div>
    </motion.main>
  );
}
