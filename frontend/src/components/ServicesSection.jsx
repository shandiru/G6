// Alternating up/down staggered tailoring essentials strip on Alabaster Silk with Midnight Ink and Royal Peacock Teal cards.
import { Check, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { resolveImageUrl } from '../api/client';
import { useFittingBag } from '../context/FittingBagContext';
import DetailBadge from './DetailBadge';
import ScrollReveal from './ScrollReveal';
import ScrollItem from './ScrollItem';

export default function ServicesSection({ services, loading, error }) {
  const { items, addItem, removeItem } = useFittingBag();

  return (
    <ScrollReveal as="section" className="py-16 sm:py-24 px-5 sm:px-8 border-b-2 border-[#3F1D38] bg-[#FBF3E8] text-[#3F1D38]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <ScrollItem as="div" depth={28} tilt="left">
        <div>
          <span className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
            01 // CORE DISCIPLINES
          </span>
          <h2 className="font-display text-5xl sm:text-7xl uppercase text-[#3F1D38] tracking-tighter leading-[0.85] mt-3">
            TAILORING ESSENTIALS
          </h2>
        </div>
        </ScrollItem>

        <ScrollItem as="div" delay={0.14} depth={24} tilt="right" className="self-start sm:self-auto">
        <Link
          to="/services"
          className="text-xs font-bold uppercase tracking-widest text-[#3F1D38] border-b-2 border-[#F0A87A] pb-0.5 hover:bg-[#F0A87A] hover:text-[#FBF3E8] hover:px-2 hover:line-through decoration-2 self-start sm:self-auto transition-all"
        >
          VIEW ALL SERVICES
        </Link>
        </ScrollItem>
      </div>

      {loading && (
        <div className="flex items-start gap-6 overflow-hidden">
          {[1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className={`w-[76vw] sm:w-[44vw] lg:w-[23.2%] shrink-0 bg-[#3F1D38]/10 animate-pulse ${
                idx % 2 === 0 ? 'aspect-[4/5] sm:mt-14 lg:mt-20' : 'aspect-[3/4]'
              }`}
            />
          ))}
        </div>
      )}

      {!loading && error && (
        <p className="inline-block bg-[#3F1D38] text-[#FBF3E8] px-3 py-1.5 text-xs font-bold uppercase tracking-widest my-6">
          {error}
        </p>
      )}

      {!loading && !error && services.length === 0 && (
        <p className="text-xs uppercase tracking-widest text-[#3F1D38]/65 py-8">
          No tailoring services published yet.
        </p>
      )}

      {!loading && !error && services.length > 0 && (
        <div className="flex items-start overflow-x-auto snap-x snap-mandatory gap-6 lg:gap-7 no-scrollbar pb-6">
          {services.map((service, index) => {
            const primaryImg = resolveImageUrl(service.images?.[0]);
            const secondaryImg = resolveImageUrl(service.images?.[1]);
            const bagId = `svc-${service.slug}`;
            const inBag = items.some((entry) => entry.id === bagId);
            const isLoweredCard = index % 2 === 1;

            return (
              <ScrollItem
                as="article"
                key={service._id || service.slug}
                delay={(index % 4) * 0.1}
                depth={72}
                tilt={index % 2 === 0 ? 'left' : 'right'}
                className={`w-[78vw] sm:w-[45vw] lg:w-[23.2%] shrink-0 snap-start group transition-transform duration-300 p-3.5 sm:p-4 border-2 border-[#3F1D38] ${
                  isLoweredCard
                    ? 'mt-10 sm:mt-14 lg:mt-20 bg-[#F0A87A] text-[#FBF3E8]'
                    : 'mt-0 bg-[#3F1D38] text-[#FBF3E8]'
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden border ${
                    isLoweredCard
                      ? 'aspect-[4/5] bg-[#3F1D38]/20 border-[#FBF3E8]/35'
                      : 'aspect-[3/4] bg-[#FBF3E8]/10 border-[#F0A87A]'
                  }`}
                >
                  <Link
                    to={`/services/${service.slug}`}
                    className="block w-full h-full relative"
                    aria-label={service.title}
                  >
                    {primaryImg ? (
                      <img
                        src={primaryImg}
                        alt={service.title}
                        referrerPolicy="no-referrer"
                        loading={index < 2 ? 'eager' : 'lazy'}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#F0A87A] text-[#FBF3E8] flex items-center justify-center p-6 text-center font-display text-2xl">
                        {service.title}
                      </div>
                    )}

                    {secondaryImg && (
                      <img
                        src={secondaryImg}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                      />
                    )}
                  </Link>

                  <DetailBadge
                    label={service.turnaround || 'BESPOKE CUT'}
                    position={isLoweredCard ? 'bottom-left' : 'top-right'}
                  />
                </div>

                <div
                  className={`pt-4 space-y-2.5 mt-3.5 border-t-2 ${
                    isLoweredCard ? 'border-[#FBF3E8]/35' : 'border-[#F0A87A]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest tabular-nums text-[#FBF3E8]/80">
                      DISCIPLINE {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest shrink-0 tabular-nums ${
                        isLoweredCard
                          ? 'bg-[#FBF3E8] text-[#3F1D38]'
                          : 'bg-[#F0A87A] text-[#FBF3E8]'
                      }`}
                    >
                      {service.fittingRounds || '2 TRIALS'}
                    </span>
                  </div>

                  <Link
                    to={`/services/${service.slug}`}
                    className="block font-display text-2xl sm:text-3xl uppercase tracking-tighter leading-[0.88] text-[#FBF3E8] hover:line-through decoration-2"
                  >
                    {service.title}
                  </Link>

                  <p className="text-xs tracking-wide line-clamp-2 text-[#FBF3E8]/85">
                    {service.tagline}
                  </p>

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
                    className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-3 py-2 mt-1 cursor-pointer transition-colors whitespace-nowrap ${
                      isLoweredCard
                        ? inBag
                          ? 'bg-[#3F1D38] text-[#FBF3E8]'
                          : 'bg-[#FBF3E8] text-[#3F1D38] border border-[#3F1D38] hover:bg-[#3F1D38] hover:text-[#FBF3E8]'
                        : inBag
                          ? 'bg-[#FBF3E8] text-[#3F1D38]'
                          : 'bg-[#F0A87A] text-[#FBF3E8] hover:bg-[#FBF3E8] hover:text-[#3F1D38]'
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
                </div>
              </ScrollItem>
            );
          })}
        </div>
      )}
    </ScrollReveal>
  );
}
