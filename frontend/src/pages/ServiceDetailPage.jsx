// Service detail page styled in Royal Purple, Soft Gold, and Lavender Mist displaying tailoring specs and lookbook pieces.
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import BoutiqueImage from '../components/BoutiqueImage';
import DetailBadge from '../components/DetailBadge';
import PageTitle from '../components/PageTitle';
import { useFittingBag } from '../context/FittingBagContext';
import { SAMPLE_PROJECTS, SAMPLE_SERVICES } from '../data/sampleShowcase';
import ScrollReveal from '../components/ScrollReveal';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const sampleService = SAMPLE_SERVICES.find((entry) => entry.slug === slug) || null;
  const [service, setService] = useState(sampleService);
  const [relatedProjects, setRelatedProjects] = useState(
    SAMPLE_PROJECTS.filter((project) => project.service.slug === slug)
  );
  const [loading, setLoading] = useState(!sampleService);
  const [error, setError] = useState('');
  const { items, addItem, removeItem } = useFittingBag();

  useEffect(() => {
    let active = true;
    setLoading(!sampleService);
    setError('');
    api
      .get(`/services/${slug}`)
      .then(({ data }) => {
        if (!active) return;
        const sampleService = SAMPLE_SERVICES.find((entry) => entry.slug === slug);
        const serviceData = data?.service || sampleService || null;
        setService(serviceData);
        if (!serviceData) setError('Service could not be found.');
        setRelatedProjects(
          data?.relatedProjects?.length
            ? data.relatedProjects
            : SAMPLE_PROJECTS.filter((project) => project.service.slug === slug)
        );
      })
      .catch(() => {
        if (!active) return;
        const sampleService = SAMPLE_SERVICES.find((entry) => entry.slug === slug);
        setService(sampleService || null);
        setRelatedProjects(SAMPLE_PROJECTS.filter((project) => project.service.slug === slug));
        if (!sampleService) setError('Service could not be found.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="w-full bg-[#FBF3E8] pt-40 sm:pt-48 pb-20 px-5 sm:px-8">
        <div className="max-w-[1440px] mx-auto h-96 bg-[#3F1D38]/10 animate-pulse" />
      </main>
    );
  }

  if (error || !service) {
    return (
      <main className="w-full bg-[#3F1D38] pt-44 pb-24 px-5 sm:px-8 text-center space-y-6 text-[#FBF3E8]">
        <PageTitle title="Service Not Found" />
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="font-display text-6xl sm:text-7xl uppercase leading-[0.85] tracking-tighter">
            SERVICE NOT FOUND
          </h1>
          <p className="text-xs uppercase tracking-widest text-[#FBF3E8]/75">{error}</p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F0A87A] text-[#FBF3E8] text-xs font-bold uppercase tracking-widest hover:bg-[#FBF3E8] hover:text-[#3F1D38] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO SERVICES</span>
          </Link>
        </div>
      </main>
    );
  }

  const bagId = `svc-${service.slug}`;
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
        <PageTitle title={service.title} />

        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#3F1D38] hover:line-through decoration-[#F0A87A] decoration-2 mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>ALL SERVICES</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="group relative border-2 border-[#3F1D38] bg-[#3F1D38]">
              <BoutiqueImage
                src={service.images?.[0]}
                alt={service.title}
                fallbackTitle={service.title}
                priority
                containerClassName="aspect-[3/4] w-full"
              />
              <DetailBadge label={service.turnaround || 'BESPOKE CUT'} position="top-right" />
            </div>
            {service.images?.length > 1 && (
              <div className="grid grid-cols-2 gap-4">
                {service.images.slice(1).map((img, i) => (
                  <div
                    key={img + i}
                    className="group relative border-2 border-[#3F1D38] bg-[#3F1D38]"
                  >
                    <BoutiqueImage
                      src={img}
                      alt={`${service.title} detail ${i + 2}`}
                      fallbackTitle={service.title}
                      containerClassName="aspect-[4/3] w-full"
                    />
                    <DetailBadge label={`DETAIL 0${i + 2}`} position="bottom-left" />
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          <div className="lg:col-span-6 space-y-7 lg:sticky lg:top-28">
            <div className="space-y-4 border-b-2 border-[#3F1D38] pb-6">
              <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest">
                {service.turnaround} · {service.fittingRounds}
              </p>
              <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl uppercase text-[#3F1D38] leading-[0.85] tracking-tighter">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#3F1D38]/85 leading-snug tracking-wide">
                {service.tagline}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#3F1D38]/85 leading-relaxed whitespace-pre-line tracking-wide">
              {service.description}
            </p>

            {service.features?.length > 0 && (
              <div className="bg-[#3F1D38] text-[#FBF3E8] p-6 sm:p-8 space-y-4 border-2 border-[#3F1D38]">
                <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#FBF3E8] tracking-tighter leading-[0.9]">
                  CONSTRUCTION SPECIFICATIONS
                </h2>
                <ul className="space-y-3 text-xs sm:text-sm text-[#FBF3E8]/90 tracking-wide">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-[10px] font-bold bg-[#F0A87A] text-[#FBF3E8] px-1.5 py-0.5 mt-0.5 tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() =>
                  inBag
                    ? removeItem(bagId)
                    : addItem({
                        id: bagId,
                        title: service.title,
                        category: 'TAILORING SERVICE',
                        slug: service.slug,
                        type: 'service',
                        meta: `${service.turnaround} · ${service.fittingRounds}`,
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
                    <span>ADDED TO FITTING BAG</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>ADD TO FITTING BAG</span>
                  </>
                )}
              </button>

              <a
                href="/#contact"
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#F0A87A] text-[#FBF3E8] border-2 border-[#3F1D38] text-xs font-bold uppercase tracking-widest hover:bg-[#3F1D38] hover:text-[#FBF3E8] transition-colors"
              >
                <span>BOOK A FITTING</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {relatedProjects.length > 0 && (
          <ScrollReveal as="section" className="mt-20 pt-14 border-t-2 border-[#3F1D38]">
            <div className="flex items-baseline justify-between gap-4 mb-8">
              <h2 className="font-display text-4xl sm:text-6xl uppercase text-[#3F1D38] leading-[0.88] tracking-tighter">
                RELATED LOOKBOOK PIECES
              </h2>
              <span className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-xs font-bold uppercase tracking-widest">
                {relatedProjects.length} PIECES
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProjects.map((project) => (
                <Link
                  key={project._id || project.slug}
                  to={`/projects/${project.slug}`}
                  className="group block border-2 border-[#3F1D38] bg-[#FBF3E8] text-[#3F1D38]"
                >
                  <div className="relative overflow-hidden">
                    <BoutiqueImage
                      src={project.images?.[0]}
                      alt={project.title}
                      fallbackTitle={project.title}
                      containerClassName="aspect-[4/3] w-full"
                    />
                    <DetailBadge
                      label={project.fabric || project.occasion || 'HAND-FINISHED'}
                      position="top-right"
                    />
                  </div>
                  <div className="p-5 border-t-2 border-[#3F1D38] flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl uppercase text-[#3F1D38] leading-[0.9] tracking-tighter group-hover:line-through decoration-[#F0A87A] decoration-2">
                        {project.title}
                      </h3>
                      {project.occasion && (
                        <p className="text-[11px] font-bold uppercase tracking-widest text-[#3F1D38]/65 mt-1.5">
                          {project.occasion}
                        </p>
                      )}
                    </div>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#3F1D38] shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        )}
      </div>
    </motion.main>
  );
}
