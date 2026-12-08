// All-services directory page with staggered high/low editorial rhythm in Royal Purple, Soft Gold, and Lavender Mist.
import { motion } from 'framer-motion';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import BoutiqueImage from '../components/BoutiqueImage';
import DetailBadge from '../components/DetailBadge';
import PageTitle from '../components/PageTitle';
import { useFittingBag } from '../context/FittingBagContext';
import { SAMPLE_SERVICES } from '../data/sampleShowcase';

export default function ServicesPage() {
  const [services, setServices] = useState(SAMPLE_SERVICES);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { items, addItem, removeItem } = useFittingBag();

  useEffect(() => {
    let active = true;
    api
      .get('/services')
      .then(({ data }) => {
        if (active) setServices(data?.services?.length ? data.services : SAMPLE_SERVICES);
      })
      .catch(() => {
        if (active) setServices(SAMPLE_SERVICES);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full bg-[#FBF3E8] text-[#3F1D38] pt-40 sm:pt-48 pb-24 px-5 sm:px-8"
    >
      <div className="max-w-[1440px] mx-auto">
        <PageTitle title="Tailoring Services" />

        <div className="max-w-4xl space-y-5 pb-12 border-b-2 border-[#3F1D38] mb-12">
          <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
            01 // TAILORING DISCIPLINES
          </p>
          <h1 className="font-display text-6xl sm:text-8xl lg:text-9xl uppercase text-[#3F1D38] leading-[0.85] tracking-tighter">
            BESPOKE STITCHING SERVICES
          </h1>
          <p className="text-sm sm:text-base text-[#3F1D38]/80 tracking-wide max-w-2xl leading-relaxed">
            Select a discipline below to inspect our pattern trials, lining specifications, and recent
            garments cut and stitched at the G6 Creations studio.
          </p>
        </div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`bg-[#3F1D38]/10 animate-pulse ${
                  n % 2 === 0 ? 'aspect-[4/5] md:mt-14' : 'aspect-[3/4]'
                }`}
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="border-2 border-[#3F1D38] bg-[#3F1D38] p-8 text-xs font-bold uppercase tracking-widest text-[#FBF3E8]">
            {error}
          </div>
        )}

        {!loading && !error && services.length === 0 && (
          <div className="border border-[#3F1D38] bg-[#FBF3E8] p-8 text-xs font-bold uppercase tracking-widest text-[#3F1D38]">
            No services available yet.
          </div>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-start">
            {services.map((service, idx) => {
              const bagId = `svc-${service.slug}`;
              const inBag = items.some((entry) => entry.id === bagId);
              const isLowered = idx % 2 === 1;

              return (
                <motion.article
                  key={service._id || service.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
                  className={`group flex flex-col justify-between border-2 border-[#3F1D38] ${
                    isLowered
                      ? 'md:mt-14 lg:mt-16 bg-[#3F1D38] text-[#FBF3E8]'
                      : 'mt-0 bg-[#F0A87A] text-[#FBF3E8]'
                  }`}
                >
                  <div>
                    <Link
                      to={`/services/${service.slug}`}
                      className={`relative block overflow-hidden border-b-2 ${
                        isLowered ? 'border-[#F0A87A]' : 'border-[#3F1D38]'
                      }`}
                      aria-label={service.title}
                    >
                      <BoutiqueImage
                        src={service.images?.[0]}
                        alt={service.title}
                        fallbackTitle={service.title}
                        containerClassName={`${
                          isLowered ? 'aspect-[4/5]' : 'aspect-[3/4]'
                        } w-full`}
                      />
                      <DetailBadge
                        label={service.turnaround || 'BESPOKE CUT'}
                        position={isLowered ? 'bottom-left' : 'top-right'}
                      />
                    </Link>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-widest text-[#FBF3E8]">
                        <span
                          className={`tabular-nums px-1.5 py-0.5 ${
                            isLowered
                              ? 'bg-[#F0A87A] text-[#FBF3E8]'
                              : 'bg-[#3F1D38] text-[#FBF3E8]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate">{service.fittingRounds || '2 TRIALS'}</span>
                      </div>

                      <Link
                        to={`/services/${service.slug}`}
                        className="block font-display text-3xl sm:text-4xl uppercase leading-[0.88] tracking-tighter text-[#FBF3E8] hover:line-through decoration-2"
                      >
                        {service.title}
                      </Link>

                      <p className="text-xs sm:text-sm tracking-wide leading-relaxed text-[#FBF3E8]/85">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`px-6 py-4 border-t flex items-center justify-between gap-3 ${
                      isLowered ? 'border-[#FBF3E8]/15' : 'border-[#FBF3E8]/25'
                    }`}
                  >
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
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest cursor-pointer transition-colors whitespace-nowrap px-2.5 py-1 ${
                        isLowered
                          ? inBag
                            ? 'bg-[#FBF3E8] text-[#3F1D38]'
                            : 'bg-[#F0A87A] text-[#FBF3E8] hover:bg-[#FBF3E8] hover:text-[#3F1D38]'
                          : inBag
                            ? 'bg-[#3F1D38] text-[#FBF3E8]'
                            : 'bg-[#FBF3E8] text-[#3F1D38] hover:bg-[#3F1D38] hover:text-[#FBF3E8]'
                      }`}
                    >
                      {inBag ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>IN FITTING BAG</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>ADD TO FITTING BAG</span>
                        </>
                      )}
                    </button>

                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#FBF3E8] hover:line-through decoration-2"
                    >
                      <span>INSPECT</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </motion.main>
  );
}
