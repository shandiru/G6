// Lookbook archive page styled in Royal Purple, Soft Gold, and Lavender Mist with category filters and pagination.
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import BoutiqueImage from '../components/BoutiqueImage';
import DetailBadge from '../components/DetailBadge';
import PageTitle from '../components/PageTitle';
import { SAMPLE_PROJECTS, SAMPLE_SERVICES } from '../data/sampleShowcase';

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeService = searchParams.get('service') || 'all';
  const currentPage = Math.max(1, Number.parseInt(searchParams.get('page') || '1', 10) || 1);

  const [services, setServices] = useState(SAMPLE_SERVICES);
  const [projects, setProjects] = useState(SAMPLE_PROJECTS);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/services')
      .then(({ data }) => {
        setServices(data?.services?.length ? data.services : SAMPLE_SERVICES);
      })
      .catch(() => setServices(SAMPLE_SERVICES));
  }, []);

  useEffect(() => {
    let active = true;
    setError('');
    const query = new URLSearchParams({
      page: String(currentPage),
      limit: '6',
    });
    if (activeService !== 'all') {
      query.set('service', activeService);
    }

    api
      .get(`/projects?${query.toString()}`)
      .then(({ data }) => {
        if (!active) return;
        const apiProjects = data?.projects || [];
        const sampleProjects = activeService === 'all'
          ? SAMPLE_PROJECTS
          : SAMPLE_PROJECTS.filter((project) => project.service.slug === activeService);
        const visibleProjects = apiProjects.length ? apiProjects : sampleProjects;
        setProjects(visibleProjects);
        setTotalPages(apiProjects.length ? (data?.totalPages || 1) : 1);
      })
      .catch(() => {
        if (!active) return;
        const sampleProjects = activeService === 'all'
          ? SAMPLE_PROJECTS
          : SAMPLE_PROJECTS.filter((project) => project.service.slug === activeService);
        setProjects(sampleProjects);
        setTotalPages(1);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeService, currentPage]);

  function selectFilter(slug) {
    const next = new URLSearchParams();
    if (slug !== 'all') next.set('service', slug);
    next.set('page', '1');
    setSearchParams(next);
  }

  function goToPage(page) {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(page));
    setSearchParams(next);
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full bg-[#FBF3E8] text-[#3F1D38] pt-40 sm:pt-48 pb-24 px-5 sm:px-8"
    >
      <div className="max-w-[1440px] mx-auto">
        <PageTitle title="Lookbook" />

        <div className="max-w-4xl space-y-4 mb-10">
          <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
            02 // STUDIO ARCHIVE
          </p>
          <h1 className="font-display text-6xl sm:text-8xl lg:text-9xl uppercase text-[#3F1D38] leading-[0.85] tracking-tighter">
            LOOKBOOK ARCHIVE
          </h1>
        </div>

        <div
          className="flex flex-wrap items-center gap-2.5 pb-10 mb-12 border-b-2 border-[#3F1D38]"
          role="group"
          aria-label="Filter lookbook by service"
        >
          <button
            type="button"
            onClick={() => selectFilter('all')}
            className={`px-5 py-2.5 border-2 border-[#3F1D38] text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeService === 'all'
                ? 'bg-[#F0A87A] text-[#FBF3E8]'
                : 'bg-[#FBF3E8] text-[#3F1D38] hover:bg-[#3F1D38] hover:text-[#FBF3E8]'
            }`}
          >
            ALL PIECES
          </button>

          {services.map((svc) => (
            <button
              key={svc._id || svc.slug}
              type="button"
              onClick={() => selectFilter(svc.slug)}
              className={`px-5 py-2.5 border-2 border-[#3F1D38] text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeService === svc.slug
                  ? 'bg-[#F0A87A] text-[#FBF3E8]'
                  : 'bg-[#FBF3E8] text-[#3F1D38] hover:bg-[#3F1D38] hover:text-[#FBF3E8]'
              }`}
            >
              {svc.title}
            </button>
          ))}
        </div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="aspect-[4/3] bg-[#3F1D38]/10 animate-pulse" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="border-2 border-[#3F1D38] bg-[#3F1D38] p-8 text-xs font-bold uppercase tracking-widest text-[#FBF3E8]">
            {error}
          </div>
        )}

        {!loading && !error && projects.length === 0 && (
          <div className="bg-[#3F1D38] text-[#FBF3E8] p-10 text-center space-y-4">
            <p className="font-display text-4xl uppercase tracking-tighter">
              NO PIECES UNDER THIS CATEGORY YET
            </p>
            <button
              type="button"
              onClick={() => selectFilter('all')}
              className="px-6 py-3 bg-[#F0A87A] text-[#FBF3E8] text-xs font-bold uppercase tracking-widest hover:bg-[#FBF3E8] hover:text-[#3F1D38] transition-colors cursor-pointer"
            >
              SHOW ALL LOOKBOOK PIECES
            </button>
          </div>
        )}

        {!loading && !error && projects.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {projects.map((project, idx) => (
                <motion.div
                  key={project._id || project.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
                  className={idx % 3 === 1 ? 'lg:mt-10' : ''}
                >
                  <Link to={`/projects/${project.slug}`} className="group block space-y-4">
                    <div className="relative overflow-hidden border-2 border-[#3F1D38]">
                      <BoutiqueImage
                        src={project.images?.[0]}
                        alt={project.title}
                        fallbackTitle={project.title}
                        containerClassName={idx % 2 === 1 ? 'aspect-[4/5] w-full' : 'aspect-[4/3] w-full'}
                      />
                      <DetailBadge
                        label={project.fabric || project.occasion || 'HAND-FINISHED'}
                        position="top-right"
                      />
                    </div>

                    <div className="border-t-2 border-[#3F1D38] pt-3 space-y-1.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="font-display text-3xl uppercase text-[#3F1D38] leading-[0.88] tracking-tighter group-hover:line-through decoration-[#F0A87A] decoration-2">
                          {project.title}
                        </h2>
                        <span className="text-[10px] font-bold uppercase tracking-widest bg-[#F0A87A] text-[#FBF3E8] px-1.5 py-0.5 shrink-0 border border-[#3F1D38]">
                          {project.service?.title || 'BESPOKE'}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest">
                        <span className="line-through text-[#3F1D38]/40 font-mono">XS S M L XL</span>
                        <span className="font-bold bg-[#3F1D38] text-[#FBF3E8] px-1.5 py-0.5">MADE TO MEASURE ONLY</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-16 pt-8 border-t border-[#3F1D38]/15 flex items-center justify-center gap-4">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => goToPage(currentPage - 1)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 border-2 border-[#3F1D38] bg-[#FBF3E8] text-xs font-bold uppercase tracking-widest text-[#3F1D38] hover:bg-[#F0A87A] hover:text-[#FBF3E8] transition-colors disabled:opacity-35 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>PREVIOUS</span>
                </button>
                <span className="text-xs font-bold uppercase tracking-widest text-[#3F1D38] tabular-nums">
                  PAGE {currentPage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => goToPage(currentPage + 1)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 border-2 border-[#3F1D38] bg-[#FBF3E8] text-xs font-bold uppercase tracking-widest text-[#3F1D38] hover:bg-[#F0A87A] hover:text-[#FBF3E8] transition-colors disabled:opacity-35 cursor-pointer"
                >
                  <span>NEXT</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </motion.main>
  );
}
